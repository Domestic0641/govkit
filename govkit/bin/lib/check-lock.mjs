// One project check at a time: a lock file taken before the project's check runs (check.exclusive: `project`, the default, in the repository's git common
// dir; `host`, in ~/.cache/govkit). A holder whose process is gone loses it. The wait is not part of the run's time. Node built-ins only.
import {openSync, writeSync, closeSync, readFileSync, rmSync, mkdirSync, statSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {git, readsChanged, commonDir} from './git-store.mjs';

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

// The project's check `c` (command, timeout = expected seconds, ceiling, exclusive) run in `cwd` for the merge check and the release: waits its turn, stops it
// at the ceiling. Returns {ok, why, out, seconds}; a pass past the expected time is said, and is a pass.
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
  return {ok, why, out: `${r.stdout ?? ''}${r.stderr ?? ''}`, seconds};
}
