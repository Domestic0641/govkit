#!/usr/bin/env node
// The cutover moment (change governed-cutover, design D3). Run once, in the MAIN checkout, after `cutover-complete.mjs` succeeded and on
// the owner's yes:
//   node scripts/cutover-finish.mjs --operation-id <id> [--caller <session id>] [--state-dir <folder>] [--paseo <command>]
// Steps, each stopping at the first failure: (1) refuse when another Paseo session has its folder in this checkout (a leading `~/` in a
// session's folder is the home folder, as the kit's session adapter reads it; a folder that cannot be placed is a refusal), or the checkout
// has uncommitted changes, or it is not on the default branch; (2) `git merge --ff-only` to the fetched default branch; (3) remove v1's ignored
// leftovers (`.openspec-kit/runtime/node_modules/`, `.openspec-kit/.phase-session.json`) and refuse if other ignored files remain under
// `.openspec-kit/`; (4) `./osgk agents-block check`, and the tag `v1-final` exists locally and on the remote at the same commit;
// (5) append the result under `finish` to the completion command's result file. Exit: 0 done; 1 stopped; 2 bad usage.
import {spawnSync} from 'node:child_process';
import {existsSync, readFileSync, realpathSync, rmSync, mkdirSync, writeFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {isAbsolute, join, resolve} from 'node:path';

const usage = m => { console.error(`cutover-finish: ${m}\nusage: node scripts/cutover-finish.mjs --operation-id <id> [--caller <session id>] [--state-dir <dir>] [--paseo <command>]`); process.exit(2); };
const opts = {paseo: 'paseo'};
const FLAGS = {'--operation-id': 'operationId', '--caller': 'caller', '--state-dir': 'stateDir', '--paseo': 'paseo'};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (FLAGS[argv[i]]) { const v = argv[++i]; if (!v || v.startsWith('--')) usage(`${argv[i - 1]} needs a value`); opts[FLAGS[argv[i - 1]]] = v; }
  else usage(`unknown argument ${argv[i]}`);
}
if (!opts.operationId || !/^[A-Za-z0-9._-]+$/.test(opts.operationId)) usage('--operation-id <id> is required (letters, digits, . _ -)');
opts.caller ??= process.env.PASEO_AGENT_ID ?? null;

const cwd = process.cwd();
const stateDir = resolve(opts.stateDir ?? join(homedir(), '.local/state/osgk/cutover'));
const resultFile = join(stateDir, `${opts.operationId}.json`);
const finish = {schema: 'osgk-cutover-finish/v1', startedAt: new Date().toISOString(), steps: [], status: 'stopped', stoppedAt: null, reason: null};
const record = (step, status, detail = {}) => finish.steps.push({step, status, ...detail});
class Stop extends Error {}
const stop = (step, why) => { throw Object.assign(new Stop(why), {step}); };
const run = (cmd, args, at = cwd) => { const r = spawnSync(cmd, args, {cwd: at, encoding: 'utf8', maxBuffer: 1 << 26}); return {ok: r.status === 0, out: (r.stdout ?? '').trim(), err: (r.stderr ?? '').trim(), status: r.status, error: r.error}; };
const must = (step, args) => { const r = run('git', args); if (!r.ok) stop(step, `git ${args.join(' ')} failed: ${r.err || r.out}`); return r.out; };

try {
  const step = 'refuse';
  if (!existsSync(resultFile)) stop(step, `no completion result at ${resultFile}; run cutover-complete first`);
  let prior; try { prior = JSON.parse(readFileSync(resultFile, 'utf8')); } catch { stop(step, `${resultFile} is not JSON`); }
  if (prior.status !== 'done') stop(step, `the completion command did not finish (status ${prior.status})`);
  const root = realpathSync(must(step, ['rev-parse', '--show-toplevel']));
  if (realpathSync(cwd) !== root) stop(step, 'run from the root of the main checkout');
  if (realpathSync(resolve(root, must(step, ['rev-parse', '--git-common-dir']))) !== join(root, '.git')) stop(step, 'this is a linked worktree, not the main checkout');
  const branch = run('git', ['symbolic-ref', '--short', 'HEAD']).out;
  const defaultBranch = prior.defaultBranch ?? 'main';
  if (branch !== defaultBranch) stop(step, `the main checkout is on ${branch || 'no branch'}, not ${defaultBranch}`);
  if (must(step, ['status', '--porcelain', '--untracked-files=all'])) stop(step, 'the main checkout has uncommitted changes');
  const ls = run(opts.paseo, ['ls', '-g', '--json']);
  if (!ls.ok) stop(step, `Paseo sessions could not be listed (${opts.paseo} ls exit ${ls.status ?? ls.error?.code}); no session check, no change`);
  let agents; try { agents = JSON.parse(ls.out); } catch { stop(step, 'Paseo listed no JSON'); }
  // A session's folder as the kit's session adapter reads it: a leading `~/` is the home folder. A folder that cannot be placed (no folder,
  // not absolute after that) is a refusal, never a pass; an absolute folder that no longer exists is compared as written.
  const live = agents.filter(a => a.id !== opts.caller && !['closed', 'archived'].includes(a.status));
  const place = f => {
    const x = typeof f === 'string' ? f.replace(/^~(?=\/|$)/, homedir()) : '';
    if (!x || !isAbsolute(x)) return null;
    try { return realpathSync(x); } catch { return resolve(x); }
  };
  const unplaced = live.filter(a => place(a.cwd) === null);
  if (unplaced.length) stop(step, `a session's folder could not be placed, so the check cannot tell whether it is in the main checkout: ${unplaced.map(a => `${a.id} (${a.cwd ?? 'no folder'})`).join(', ')}; close it or fix its folder, then run again`);
  const others = live.filter(a => { const r = place(a.cwd); return r === root || r.startsWith(root + '/'); });
  if (others.length) stop(step, `other sessions have their folder in the main checkout: ${others.map(a => `${a.id} (${a.status ?? 'open'})`).join(', ')}`);
  record(step, 'passed', {branch, sessionsChecked: agents.length, caller: opts.caller});

  const remote = 'origin', ref = `refs/heads/${defaultBranch}`;
  must('fast-forward', ['fetch', '--no-tags', remote, ref]);
  const target = must('fast-forward', ['rev-parse', 'FETCH_HEAD']);
  if (prior.merge && !run('git', ['merge-base', '--is-ancestor', prior.merge, target]).ok) stop('fast-forward', `the integrated merge ${prior.merge.slice(0, 9)} is not in ${defaultBranch} (${target.slice(0, 9)})`);
  const before = must('fast-forward', ['rev-parse', 'HEAD']);
  must('fast-forward', ['merge', '--ff-only', target]);
  record('fast-forward', 'passed', {from: before, to: target});

  const gone = ['.openspec-kit/runtime/node_modules', '.openspec-kit/.phase-session.json'].filter(p => existsSync(join(root, p)));
  for (const p of gone) rmSync(join(root, p), {recursive: true, force: true});
  const left = run('git', ['ls-files', '-o', '-i', '--exclude-standard', '.openspec-kit']).out.split('\n').filter(Boolean);
  if (left.length) stop('leftovers', `ignored files remain under .openspec-kit/: ${left.slice(0, 5).join(', ')}${left.length > 5 ? ` and ${left.length - 5} more` : ''}`);
  record('leftovers', 'passed', {removed: gone});

  const ab = run('./osgk', ['agents-block', 'check']);
  if (!ab.ok) stop('agents-block', `./osgk agents-block check failed (exit ${ab.status}): ${(ab.err || ab.out).slice(0, 400)}`);
  const local = run('git', ['rev-parse', '--verify', '-q', 'refs/tags/v1-final^{commit}']);
  if (!local.ok) stop('tag', 'the tag v1-final does not exist locally');
  const remoteTag = run('git', ['ls-remote', '--tags', remote, 'refs/tags/v1-final^{}', 'refs/tags/v1-final']).out.split('\n').filter(Boolean).map(l => l.split('\t')[0]);
  if (!remoteTag.length) stop('tag', 'the tag v1-final is not on the remote');
  if (!remoteTag.includes(local.out) && !remoteTag.includes(must('tag', ['rev-parse', 'refs/tags/v1-final']))) stop('tag', 'the remote v1-final differs from the local one');
  record('agents-block-and-tag', 'passed', {tag: 'v1-final', at: local.out});
  finish.status = 'done';
} catch (e) {
  if (!(e instanceof Stop)) throw e;
  finish.stoppedAt = e.step; finish.reason = e.message; record(e.step, 'failed', {reason: e.message});
}
finish.finishedAt = new Date().toISOString();
try {
  let doc = {}; try { doc = JSON.parse(readFileSync(resultFile, 'utf8')); } catch { /* a stop before the file was read */ }
  mkdirSync(stateDir, {recursive: true});
  if (existsSync(resultFile)) writeFileSync(resultFile, JSON.stringify({...doc, finish}, null, 2) + '\n');
} catch (e) { console.error(`cutover-finish: result file not updated: ${e.message}`); }
console.log(JSON.stringify({...finish, resultFile}, null, 2));
if (finish.status !== 'done') console.error(`cutover-finish (stop): ${finish.stoppedAt}: ${finish.reason}`);
process.exit(finish.status === 'done' ? 0 : 1);
