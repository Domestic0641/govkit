import { execFile, execFileSync, spawn as nodeSpawn } from 'node:child_process';
import { open, mkdir, mkdtemp, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolvePaseoLauncher } from '../governed-workspace.mjs';
import { findLabelledAgents, findWorkPlanners, roleLabels, sameDirectory, sendPacket } from './paseo.mjs';

const MODULE = fileURLToPath(import.meta.url);
const BIN = join(dirname(MODULE), '..', '..', 'bin', 'session-handoff.mjs');
const DEFAULT_WAIT_SECONDS = 86_400;
const KEEP_FINAL_MS = 7 * 86_400_000;
const LOCK_RETRY_MS = 5_000;
const sleepFor = ms => new Promise(resolve => setTimeout(resolve, ms));

/** `${XDG_STATE_HOME:-~/.local/state}/osgk/returns`: per-user state that survives a reboot. */
export const stateRoot = (env = process.env) => join(env.XDG_STATE_HOME || join(homedir(), '.local', 'state'), 'osgk', 'returns');

/** The wait limit: 24 h, or a shorter `OSGK_RETURN_WAIT_SECONDS` (for the live check and tests). */
export function waitSeconds(env = process.env) {
  const value = Number(env.OSGK_RETURN_WAIT_SECONDS);
  return Number.isInteger(value) && value > 0 ? Math.min(value, DEFAULT_WAIT_SECONDS) : DEFAULT_WAIT_SECONDS;
}

const writeResult = async (dir, body) => {
  const file = join(dir, 'result.json');
  await writeFile(`${file}.tmp`, `${JSON.stringify(body, null, 2)}\n`, { mode: 0o600 });
  await rename(`${file}.tmp`, file);
};

/** Remove final result directories older than 7 days; a `waiting` one is never removed. */
async function prune(root, now) {
  for (const name of await readdir(root).catch(() => [])) {
    if (name === 'locks') continue;
    try {
      const file = join(root, name, 'result.json');
      const body = JSON.parse(await readFile(file, 'utf8'));
      if (body.status !== 'waiting' && now - (await stat(file)).mtimeMs > KEEP_FINAL_MS) await rm(join(root, name), { recursive: true, force: true });
    } catch { /* unreadable or not ours: leave it */ }
  }
}

/**
 * Write the job, spawn one detached waiter for it and return at once: `{ resultFile, pid }`. Throws when it cannot start.
 * `recheck` and `fallback` are plain data so the separate process can rebuild them.
 */
export async function startDeferredReturn({ plannerId, packet, recheck, fallback = null, timeoutSeconds, spawn = nodeSpawn, env = process.env, launcher, now = Date.now() }) {
  const root = stateRoot(env);
  await mkdir(join(root, 'locks'), { recursive: true, mode: 0o700 });
  await prune(root, now);
  const dir = await mkdtemp(join(root, 'r-'));
  const resultFile = join(dir, 'result.json');
  try {
      const seconds = timeoutSeconds ?? waitSeconds(env);
      const deadline = now + seconds * 1000;
      const executable = launcher?.executable ?? resolvePaseoLauncher({ env }).executable;
      if (!executable) throw new Error('launcher-unavailable');
      await writeFile(join(dir, 'packet.txt'), packet, { mode: 0o600 });
      await writeFile(join(dir, 'job.json'), JSON.stringify({ plannerId, recheck, fallback, deadline, launcher: executable }), { mode: 0o600 });
      await writeResult(dir, { status: 'waiting', plannerId, startedAt: new Date(now).toISOString(), deadline: new Date(deadline).toISOString() });
      const child = spawn(process.execPath, [MODULE, dir], { detached: true, stdio: 'ignore', env });
      child.unref();
      return { resultFile, pid: child.pid };
  } catch (error) {
    await rm(dir, { recursive: true, force: true });
    throw error;
  }
}

const alive = pid => { try { process.kill(pid, 0); return true; } catch (error) { return error.code === 'EPERM'; } };

/** Take the planner's delivery lock; true once held. A lock whose pid is gone is removed. */
async function takeLock(path, { now, deadline, sleep, retryMs }) {
  for (;;) {
    try {
      const handle = await open(path, 'wx', 0o600);
      await handle.writeFile(String(process.pid));
      await handle.close();
      return true;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      const holder = Number.parseInt(await readFile(path, 'utf8').catch(() => ''), 10);
      if (!Number.isInteger(holder) || !alive(holder)) { await rm(path, { force: true }); continue; }
    }
    if (now() + retryMs >= deadline) return false;
    await sleep(retryMs);
  }
}

/** The waiter: wait for the planner to be idle, recheck under the planner lock, send once, write the outcome. */
export async function runDeferredReturn(dir, { run, now = Date.now, sleep = sleepFor, env = process.env, lockRetryMs = LOCK_RETRY_MS, gitCommonDir, runFallback } = {}) {
  const job = JSON.parse(await readFile(join(dir, 'job.json'), 'utf8'));
  let packet; let startedAt;
  const exec = run ?? ((args, timeout = 30_000) => execFileSync(job.launcher, args, { encoding: 'utf8', env, timeout, maxBuffer: 2 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }));
  const { plannerId, recheck, fallback, deadline } = job;
  const lockPath = join(dirname(dir), 'locks', `${plannerId}.lock`);
  const find = () => (recheck.kind === 'work' ? findWorkPlanners(exec, recheck.workId, recheck.repositoryCwd, gitCommonDir)
    : findLabelledAgents(exec, roleLabels(recheck.change, 'planner')));

  const finish = async (status, reason, details = {}) => {
    const body = { status, reason, plannerId, startedAt, finishedAt: new Date(now()).toISOString(), ...details, ...(status === 'returned' || packet === undefined ? {} : { manualHandoff: packet }) };
    await writeResult(dir, body);
    if (fallback?.kind === 'change' && ['planner-wait-timeout', 'planner-wait-failed', 'planner-recheck-failed'].includes(status)) {
      body.fallbackLaunch = await (runFallback ?? defaultFallback)({ fallback, reason: status, env });
      await writeResult(dir, body);
    }
    await rm(join(dir, 'packet.txt'), { force: true });
    await rm(join(dir, 'job.json'), { force: true });
    return body;
  };

  try {
  packet = await readFile(join(dir, 'packet.txt'), 'utf8');
  startedAt = JSON.parse(await readFile(join(dir, 'result.json'), 'utf8')).startedAt;
  for (;;) {
    const remaining = Math.ceil((deadline - now()) / 1000);
    if (remaining <= 0) return finish('planner-wait-timeout', 'planner-idle-deadline-reached');
    let waited;
    try { waited = JSON.parse(await exec(['wait', plannerId, '--timeout', String(remaining), '--json'], (remaining + 60) * 1000)); }
    catch (error) {
      return error?.code === 'ETIMEDOUT' || error?.killed ? finish('planner-wait-timeout', 'planner-idle-deadline-reached')
        : finish('planner-wait-failed', 'planner-wait-command-failed', { diagnostic: String(error?.code ?? error?.message ?? error).slice(0, 200) });
    }
    if (waited?.status === 'timeout') return finish('planner-wait-timeout', 'planner-idle-deadline-reached');
    if (waited?.status !== 'idle') return finish('planner-wait-failed', 'planner-wait-unexpected-status', { observed: String(waited?.status).slice(0, 80) });
    if (!await takeLock(lockPath, { now, deadline, sleep, retryMs: lockRetryMs })) return finish('planner-wait-timeout', 'planner-lock-deadline-reached');
    let outcome = null;
    try {
      let planners;
      try { planners = await find(); } catch { planners = null; }
      const [planner] = planners ?? [];
      if (!planners) outcome = ['planner-recheck-failed', 'planner-lookup-failed'];
      else if (planners.length === 0) outcome = ['planner-recheck-failed', 'planner-gone'];
      else if (planners.length > 1) outcome = ['planner-recheck-failed', 'planner-not-only', { plannerIds: planners.map(item => item.id) }];
      else if (planner.id !== plannerId) outcome = ['planner-recheck-failed', 'planner-id-differs', { observed: planner.id }];
      else if (planner.provider !== 'pi') outcome = ['planner-recheck-failed', 'planner-provider-mismatch', { observed: planner.provider }];
      else if (recheck.kind === 'change' && !await sameDirectory(planner.cwd, recheck.cwd)) outcome = ['planner-recheck-failed', 'planner-wrong-worktree'];
      else if (planner.status === 'idle') {
        try { await sendPacket(exec, plannerId, packet); outcome = ['returned', 'packet-delivered-to-planner']; }
        catch { outcome = ['ambiguous', 'return-send-failed-no-retry']; }
        if (outcome[0] === 'returned') {
          // Hold the lock until the send shows as a running turn, so the next waiter's recheck sees it.
          for (let n = 0; n < 20; n++) {
            try { if (JSON.parse(await exec(['inspect', plannerId, '--json']))?.Status !== 'idle') break; } catch { break; }
            await sleep(500);
          }
        }
      }
    } finally { await rm(lockPath, { force: true }); }
    if (outcome) return finish(...outcome);
    await sleep(1000);
  }
  } catch (error) {
    // A crash after the job is read still gets a complete result: the packet, the planner and times, and the change-route fallback.
    // A library caller that passes no argv has `fallback: null`, so it gets no fallback launch.
    packet ??= await readFile(join(dir, 'packet.txt'), 'utf8').catch(() => undefined);
    startedAt ??= await readFile(join(dir, 'result.json'), 'utf8').then(text => JSON.parse(text).startedAt).catch(() => undefined);
    return finish('planner-wait-failed', 'waiter-crashed', { diagnostic: String(error?.message ?? error).slice(0, 200), deadline: new Date(deadline).toISOString() });
  }
}

/** Rerun the sender's original change-route start once; its start skips the return and launches a fresh planner. */
function defaultFallback({ fallback, reason, env }) {
  return new Promise(resolve => {
    execFile(process.execPath, [BIN, ...fallback.argv], { cwd: fallback.cwd, env: { ...env, OSGK_RETURN_FALLBACK: reason }, encoding: 'utf8', timeout: 300_000, maxBuffer: 4 * 1024 * 1024 }, (error, stdout) => {
      try { resolve(JSON.parse(stdout)); } catch { resolve({ status: 'ambiguous', reason: 'fallback-launch-unreadable', diagnostic: String(error?.message ?? 'no output').slice(0, 200) }); }
    });
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1] && process.argv[2]) {
  await runDeferredReturn(process.argv[2]).catch(async error => {
    await writeResult(process.argv[2], { status: 'planner-wait-failed', reason: 'waiter-crashed', diagnostic: String(error?.message ?? error).slice(0, 200) }).catch(() => {});
  });
}
