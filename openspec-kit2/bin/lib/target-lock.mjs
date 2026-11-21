// The target lock (design D3): at most one planner session per target, also when the three claimants act at once. One
// directory per target, made with one `mkdir`, holding `owner.json` (process id, session reference, time, token). A claimant
// takes it before it looks for the target's planner session and releases it once its claim is visible to `find`.
// Re-entrant: the holder puts `OSGK_TARGET_LOCK=<lock path>:<token>` in the environment of everything it runs, and a
// caller whose environment holds the token of the lock it needs goes on without waiting and without releasing.
// Names no harness. Node built-ins only.
import {mkdirSync, rmSync, writeFileSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {createHash, randomBytes} from 'node:crypto';
import {requestRoot, commonDir, sleepMs, caller} from './session-adapter.mjs';

export const POLL_MS = 100, WAIT_MS = 30000, STALE_MS = 60000;
export class TargetBusy extends Error {
  constructor(target, owner) {
    super(`target-busy (retry-safe): another call holds the lock of ${target}${owner ? ` (process ${owner.pid}, session ${owner.reference ?? 'none'}, since ${owner.time})` : ''}; nothing was started or written. Run the command again.`);
    this.code = 'target-busy';
  }
}
export const targetKey = target => String(target).toLowerCase().replace(/[^a-z0-9-]/g, '-');
export function lockPath(repo, target, env = process.env) {
  const key = createHash('sha256').update(commonDir(repo) ?? repo).digest('hex').slice(0, 12);
  return join(requestRoot(env), 'locks', key, targetKey(target));
}
const readOwner = dir => { try { return JSON.parse(readFileSync(join(dir, 'owner.json'), 'utf8')); } catch { return null; } };
const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
// The lock is stale when its owner process is gone and it is older than STALE_MS.
function stale(dir, now, staleMs) {
  const o = readOwner(dir);
  let born; try { born = o?.time ? Date.parse(o.time) : statSync(dir).mtimeMs; } catch { return false; }
  if (now - born <= staleMs) return false;
  return !(o?.pid && alive(o.pid));
}

// Runs fn(env) holding the lock of `target` in `repo`. opts: {env, waitMs, pollMs, staleMs, log}. Throws TargetBusy after
// the wait. The environment object is given the lock's variable while fn runs, so that nested calls and the processes they
// start see the token.
export function withTargetLock(repo, target, fn, {env = process.env, waitMs = Number(env.OSGK_LOCK_WAIT_MS) || WAIT_MS, pollMs = POLL_MS,
  staleMs = Number(env.OSGK_LOCK_STALE_MS) || STALE_MS, log = line => process.stderr.write(line + '\n')} = {}) {
  const dir = lockPath(repo, target, env);
  const held = String(env.OSGK_TARGET_LOCK ?? '');
  if (held) {
    const i = held.lastIndexOf(':'), path = held.slice(0, i), token = held.slice(i + 1);
    if (path === dir && readOwner(dir)?.token === token) return fn(env);
  }
  mkdirSync(join(dir, '..'), {recursive: true, mode: 0o700});
  const end = Date.now() + waitMs;
  for (;;) {
    try { mkdirSync(dir, {mode: 0o700}); break; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    if (stale(dir, Date.now(), staleMs)) {
      const o = readOwner(dir);
      rmSync(dir, {recursive: true, force: true});
      log(`removed a stale lock of ${target}: its owner process ${o?.pid ?? 'unknown'} is gone and it was made at ${o?.time ?? 'an unknown time'}`);
      continue;
    }
    if (Date.now() >= end) throw new TargetBusy(target, readOwner(dir));
    sleepMs(pollMs);
  }
  const token = randomBytes(8).toString('hex');
  writeFileSync(join(dir, 'owner.json'), JSON.stringify({pid: process.pid, reference: caller(env).reference, time: new Date().toISOString(), token}), {mode: 0o600});
  const before = env.OSGK_TARGET_LOCK;
  env.OSGK_TARGET_LOCK = `${dir}:${token}`;
  try { return fn(env); }
  finally {
    if (before === undefined) delete env.OSGK_TARGET_LOCK; else env.OSGK_TARGET_LOCK = before;
    rmSync(dir, {recursive: true, force: true});
  }
}
