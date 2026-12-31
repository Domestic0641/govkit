// One project check at a time: a lock file taken in the repository's git common dir before the project's check runs.
// A holder whose process is gone loses it. The wait is not part of the run's time. Node built-ins only.
import {openSync, writeSync, closeSync, readFileSync, rmSync, mkdirSync, statSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {git, readsChanged, commonDir} from './git-store.mjs';
import {formatFailureInventory} from './proof-results.mjs';

const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const sleep = ms => { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); readsChanged(); };
const read = file => { try { return readFileSync(file, 'utf8'); } catch { return null; } };

// Takes the lock file `file` for this process and returns its release. A holder whose process is gone loses it (one that wrote no pid,
// after ten seconds); while a live one holds it, `waiting(pid, since)` is called before each pause, and may throw to give up.
export function takeLockFile(file, {pollMs = 50, waiting = () => {}} = {}) {
  mkdirSync(dirname(file), {recursive: true});
  const mine = `${process.pid} ${new Date().toISOString()}\n`;
  for (;;) {
    try { const fd = openSync(file, 'wx'); writeSync(fd, mine); closeSync(fd); break; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    const held = read(file);
    if (held === null) continue;
    const [pid, since] = held.trim().split(' ');
    if (Number(pid) ? !alive(Number(pid)) : Date.now() - (statSync(file, {throwIfNoEntry: false})?.mtimeMs ?? 0) > 10000) { if (read(file) === held) rmSync(file, {force: true}); continue; }
    waiting(pid, since);
    sleep(pollMs);
  }
  let done = false;
  return () => { if (done) return; done = true; if (read(file) === mine) rmSync(file, {force: true}); };
}

// Runs `fn` holding the project's check lock; waits (and says so once) while another live process holds it.
export function withCheckLock(repo, _scope, say, fn, pollMs = 2000) {
  const dir = commonDir(repo) ?? git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim();
  let told = false;
  const release = takeLockFile(join(dir, 'govkit-check.lock'), {pollMs, waiting: (pid, since) => { if (!told) say?.(`waiting for another check to finish (pid ${pid ?? '?'}, since ${since ?? '?'})`); told = true; }});
  try { return fn(); } finally { release(); }
}

// Runs each chosen feature set as its own command, one after another, the first failure ending them: `run(command)` returns a result with `ok`.
export function runSets(feature, keys, run) {
  const done = [];
  for (const key of keys) {
    const command = [...feature.command, key], r = run(command);
    done.push({command: command.join(' '), r});
    if (!r.ok) break;
  }
  return done;
}

const saySlow = (say, label, r, timeout) => { if (r.ok && r.seconds > timeout) say?.(`${label} passed · ${r.seconds} s (expected ${timeout} s)`); };
// The project's check `c` (command, timeout = expected seconds, ceiling, feature) run in `cwd` for the merge check and the release: waits its turn, then
// runs the check and, when it passes, the feature sets `sets`, each stopped at its ceiling. Returns the check's result, or a failed set's:
// {ok, why, out, seconds, exit, truncated, command}; a pass past the expected time is said, and is a pass.
export function runProjectCheck(repo, c, cwd, say, {sets = [], clock = Date.now, spawn = spawnSync} = {}) {
  const one = (command, ceiling) => {
    readsChanged();
    const [cmd, ...args] = command, t0 = clock(), r = spawn(cmd, args, {cwd, timeout: ceiling * 1000, killSignal: 'SIGKILL', encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'pipe']});
    readsChanged();
    const ok = !r.error && r.status === 0;
    const why = ok ? null : r.error?.code === 'ETIMEDOUT' ? `hang: stopped at ${ceiling} s` : r.error ? r.error.message : r.signal ? `killed by ${r.signal}` : `exit ${r.status}`;
    const exit = typeof r.status === 'number' ? r.status : null;
    return {ok, why, out: `${r.stdout ?? ''}${r.stderr ?? ''}`, seconds: Math.round((clock() - t0) / 100) / 10, exit, truncated: r.error?.code === 'ENOBUFS', command: command.join(' ')};
  };
  const {main, ranSets} = withCheckLock(repo, 'project', say, () => {
    const main = one(c.command, c.ceiling);
    const ranSets = main.ok ? runSets(c.feature, sets, command => one(command, c.feature.ceiling)) : [];
    return {main, ranSets};
  });
  const failed = ranSets.find(x => !x.r.ok)?.r;
  saySlow(say, "the project's check", main, c.timeout);
  for (const x of ranSets) saySlow(say, `feature set \`${x.command}\``, x.r, c.feature.timeout);
  return failed ?? main;
}

// The full failure report for a failed project check: every failing test the output names, or why the output could not be read in full.
export function formatProjectCheckFailure(result, root = null) {
  return formatFailureInventory(result?.out, {exit: result?.exit ?? null, root, truncated: result?.truncated === true});
}
