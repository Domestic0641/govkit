// The pre-integration check of change.complete in the background (task 3.1 of change kit-breaking-defect-fixes). A declared check that takes
// minutes would hold the step past the session's tool timeout, so the step starts it detached, records the run in the practice store as
// `check-run`, and a later call reads the finished result. Nothing is decided here that runCheck decides: a tree with no declaration, an
// invalid one, or one the saved practice result stands for goes to runCheck at once.
import {spawn} from 'node:child_process';
import {openSync, closeSync, readFileSync, existsSync, mkdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {runCheck, declaredRuns, decideReuse} from './integration-check.mjs';
import * as Store from './practice-store.mjs';
import {git} from './git-store.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), '..', 'integration-check.mjs');
const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const resultOf = log => { try { const j = JSON.parse(readFileSync(log, 'utf8')); return j && typeof j.status === 'string' ? j : null; } catch { return null; } };
const tailOf = (...files) => files.map(f => { try { return readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(-20).join('\n'); } catch { return ''; } }).filter(Boolean).join('\n') || '(no output)';
const rev = (repo, x) => git(repo, ['rev-parse', '--verify', x], {soft: true})?.trim() ?? null;

// opts as runCheck's, plus `name` (the change, for the store). Returns runCheck's result, or {status: 'running', log} while the run lives.
export async function runCheckBackground({repo, name, tree, defaultCommit, parent, practice, env = process.env, readWait} = {}) {
  const direct = () => runCheck({repo, tree, defaultCommit, parent, practice, env, readWait});
  if (!name || tree === undefined) return direct();
  const treeId = rev(repo, `${tree}^{tree}`), def = rev(repo, `${defaultCommit}^{commit}`);
  const d = declaredRuns(repo, def, treeId);
  if (!d.count || d.invalid) return direct();
  if (practice !== undefined && decideReuse({repo, defaultCommit: def, tree: treeId, practice}).reuse) return direct();
  const prev = Store.load(repo, name, 'check-run');
  if (prev && prev.tree === treeId && prev.defaultCommit === def) {
    const r = resultOf(prev.log);
    if (r) return {...r, log: prev.log};
    if (alive(prev.pid)) return {status: 'running', treeId, defaultCommit: def, log: prev.log, runs: []};
    // task 9.4: the checker ended without a result; stop with its log and error output, and start no new run
    return {status: 'invalid', treeId, defaultCommit: def, log: prev.log, runs: [], reason: `the background checker (pid ${prev.pid}) ended without a result; log ${prev.log}, error output ${prev.log}.err`, outputTail: tailOf(prev.log, `${prev.log}.err`)};
  }
  const dir = dirname(Store.storePath(repo, name, 'check-run')); mkdirSync(dir, {recursive: true});
  const log = join(dir, `check-run-${Date.now()}.log`), fd = openSync(log, 'w'), errFd = openSync(`${log}.err`, 'w');
  const args = [SCRIPT, '--tree', treeId, '--default', def, '--repo', repo, '--json', ...(parent ? ['--parent', parent] : [])];
  const child = spawn(process.execPath, args, {detached: true, stdio: ['ignore', fd, errFd], cwd: repo, env});
  closeSync(fd); closeSync(errFd); child.unref();
  Store.save(repo, name, 'check-run', {tree: treeId, defaultCommit: def, pid: child.pid, log, startedAt: new Date().toISOString()});
  return {status: 'running', treeId, defaultCommit: def, log, runs: []};
}
export const stillRunning = r => r?.status === 'running';
// Whether the change's background check is still running: a run recorded in the store with no result yet whose checker lives.
export function checkRunning(repo, name) {
  const prev = Store.load(repo, name, 'check-run');
  return !!prev && !resultOf(prev.log) && alive(prev.pid);
}
