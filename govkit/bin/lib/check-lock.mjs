// One project check at a time: a lock file taken before the project's check runs (check.exclusive: `project`, the default, in the repository's git common
// dir; `host`, in ~/.cache/govkit). A holder whose process is gone loses it. The wait is not part of the run's time. Node built-ins only.
import {openSync, writeSync, closeSync, readFileSync, readdirSync, rmSync, mkdirSync, statSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {git, readsChanged, commonDir} from './git-store.mjs';
import {formatFailureInventory} from './proof-results.mjs';

const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const sleep = ms => { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); readsChanged(); };
const read = file => { try { return readFileSync(file, 'utf8'); } catch { return null; } };

// Runs `fn` holding the lock; waits (and says so once) while another live process holds it.
export function withCheckLock(repo, scope, say, fn, pollMs = 2000) {
  const dir = scope === 'host' ? join(homedir(), '.cache', 'govkit') : (commonDir(repo) ?? git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim());
  mkdirSync(dir, {recursive: true});
  const file = join(dir, 'govkit-check.lock'), mine = `${process.pid} ${new Date().toISOString()}\n`;
  let told = false;
  for (;;) {
    try { const fd = openSync(file, 'wx'); writeSync(fd, mine); closeSync(fd); break; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    const held = read(file);
    if (held === null) continue;
    const [pid, since] = held.trim().split(' ');
    if (pid ? !alive(Number(pid)) : Date.now() - (statSync(file, {throwIfNoEntry: false})?.mtimeMs ?? 0) > 10000) { if (read(file) === held) rmSync(file, {force: true}); continue; }
    if (!told) { say?.(`waiting for another check to finish (pid ${pid ?? '?'}, since ${since ?? '?'})`); told = true; }
    sleep(pollMs);
  }
  try { return fn(); } finally { if (read(file) === mine) rmSync(file, {force: true}); }
}

// ---- A child tree that can outlive the process that started it. A dead parent, or a stop that said nothing, does not show that the
// tree stopped: only a tree the host can see to be gone does. `treeState` answers 'live', 'stopped' (proved) or 'unknown', and
// `stopOwnedTree` stops the process group the kit itself started (a detached child is its group's leader), then reports what it sees.
const procInfo = pid => { try { const s = readFileSync(`/proc/${pid}/stat`, 'utf8'), i = s.lastIndexOf(')'); if (i < 0) return null; const f = s.slice(i + 2).split(' '); return {state: f[0], pgrp: Number(f[2])}; } catch { return null; } };
const groupHasLiveLinux = pgid => { try { for (const e of readdirSync('/proc')) { if (!/^\d+$/.test(e)) continue; const p = procInfo(e); if (p && p.pgrp === pgid && p.state !== 'Z') return true; } return false; } catch { return true; } };
const groupAlive = pid => { if (process.platform === 'linux' && procInfo(pid)?.state === 'Z') return groupHasLiveLinux(pid); try { process.kill(-pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
export function treeState(pid) {
  const n = Number(pid);
  if (!Number.isInteger(n) || n <= 0) return 'unknown';
  if (process.platform === 'win32') return alive(n) ? 'live' : 'unknown';
  return groupAlive(n) ? 'live' : 'stopped';
}
// Stops only the group this kit started, and confirms it is gone; a group that cannot be seen to be gone stays 'unknown'.
export function stopOwnedTree(pid) {
  const n = Number(pid);
  if (!Number.isInteger(n) || n <= 0 || process.platform === 'win32') return 'unknown';
  try { process.kill(-n, 'SIGKILL'); } catch { /* already gone, or not ours */ }
  for (let i = 0; i < 100 && groupAlive(n); i++) sleep(10);
  return groupAlive(n) ? 'unknown' : 'stopped';
}

// The project's check `c` (command, timeout = expected seconds, ceiling, exclusive) run in `cwd` for the merge check and the release: waits its turn, stops it
// at the ceiling. Returns {ok, why, out, seconds, exit, truncated}; a pass past the expected time is said, and is a pass.
export function runProjectCheck(repo, c, cwd, say) {
  const [cmd, ...args] = c.command;
  const {r, seconds} = withCheckLock(repo, c.exclusive, say, () => {
    readsChanged();
    const t0 = Date.now(), r = spawnSync(cmd, args, {cwd, timeout: c.ceiling * 1000, killSignal: 'SIGKILL', encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'pipe']});
    readsChanged();
    return {r, seconds: Math.round((Date.now() - t0) / 100) / 10};
  });
  const ok = !r.error && r.status === 0;
  if (ok && seconds > c.timeout) say?.(`the project's check passed · ${seconds} s (expected ${c.timeout} s)`);
  const why = ok ? null : r.error?.code === 'ETIMEDOUT' ? `hang: stopped at ${c.ceiling} s` : r.error ? r.error.message : r.signal ? `killed by ${r.signal}` : `exit ${r.status}`;
  const exit = typeof r.status === 'number' ? r.status : null;
  return {ok, why, out: `${r.stdout ?? ''}${r.stderr ?? ''}`, seconds, exit, truncated: r.error?.code === 'ENOBUFS'};
}

// The full failure report for a failed project check: every failing test the output names, or why the output could not be read in full.
export function formatProjectCheckFailure(result, root = null) {
  return formatFailureInventory(result?.out, {exit: result?.exit ?? null, root, truncated: result?.truncated === true});
}
