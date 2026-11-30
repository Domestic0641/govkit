#!/usr/bin/env node
// The cutover's completion command (change governed-cutover, design D1 step 3). Run once, from the root of the change worktree after
// v1's archive, as the completion worker's last act:
//   node scripts/cutover-complete.mjs [--expect <swap/expect.json>] [--staged <swap/files>] [--local-only] [--main <checkout>]
//        [--operation-id <id>] [--state-dir <folder>] [--swap-script <file>]
// --expect and --staged are found in the archived change folder (`openspec/changes/archive/<date>-governed-cutover/swap/`) when not given,
// else in the active change folder.
// Steps, each stopping the command at the first failure: (1) preflight: clean tree, a branch, the main checkout's origin default branch
// read and the branch built on it; (2) the swap (`cutover-swap.mjs --expect`), committed as the tip with the trailer `Cutover-swap:`;
// (3) the main checkout's `./osgk integration-check run --ref <tip>`; (4) its `./osgk integrate-paths`; (5) the tag `v1-final` on the
// default branch's tip; (6) publication: `./osgk integrate` with the reported paths, or with --local-only (rehearsal, where the origin
// is not a GitHub repository) the merge built the way `integrate` builds it and pushed to the clone's own origin; then the tag push;
// (7) with --local-only, what branch cleanup would decide, asked as `integrate` asks it (protecting the main checkout).
// It never calls `./osgk branch-cleanup` itself: that call protects only the invoking checkout and would fast-forward the main
// checkout onto the swapped tree (evidence 1.4, item 7). Before step 6 nothing is published, so a stop leaves the default branch as it was.
// The JSON result goes to <state-dir>/<operation id>.json (default ~/.local/state/osgk/cutover) and to standard output.
// Exit: 0 done; 1 stopped; 2 bad usage.
import {spawnSync} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {existsSync, mkdirSync, readdirSync, realpathSync, writeFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const TAG = 'v1-final';
const usage = m => { console.error(`cutover-complete: ${m}\nusage: node scripts/cutover-complete.mjs [--expect <file>] [--staged <dir>] [--local-only] [--main <checkout>] [--operation-id <id>] [--state-dir <dir>] [--swap-script <file>]`); process.exit(2); };
const opts = {localOnly: false};
const FLAGS = {'--expect': 'expect', '--staged': 'staged', '--main': 'main', '--operation-id': 'operationId', '--state-dir': 'stateDir', '--swap-script': 'swapScript'};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--local-only') opts.localOnly = true;
  else if (FLAGS[argv[i]]) { const v = argv[++i]; if (!v || v.startsWith('--')) usage(`${argv[i - 1]} needs a value`); opts[FLAGS[argv[i - 1]]] = v; }
  else usage(`unknown argument ${argv[i]}`);
}
if (opts.operationId && !/^[A-Za-z0-9._-]+$/.test(opts.operationId)) usage('--operation-id may hold only letters, digits, . _ -');

const cwd = process.cwd();
const operationId = opts.operationId ?? `${new Date().toISOString().replace(/[:.]/g, '-')}-${randomBytes(3).toString('hex')}`;
const stateDir = resolve(opts.stateDir ?? join(homedir(), '.local/state/osgk/cutover'));
const resultFile = join(stateDir, `${operationId}.json`);
const result = {schema: 'osgk-cutover-complete/v1', operationId, localOnly: opts.localOnly, startedAt: new Date().toISOString(), steps: [], status: 'stopped', stoppedAt: null, reason: null};
const record = (step, status, detail = {}) => { result.steps.push({step, status, ...detail}); };
const save = () => { mkdirSync(stateDir, {recursive: true}); writeFileSync(resultFile, JSON.stringify(result, null, 2) + '\n'); };
class Stop extends Error {}
const stop = (step, why) => { throw Object.assign(new Stop(why), {step}); };
// A file of the change's swap folder: the one archived change folder when it holds it, else the active change folder.
const swapFile = rel => {
  const archive = 'openspec/changes/archive';
  const found = existsSync(archive) ? readdirSync(archive).filter(n => n.endsWith('-governed-cutover')).map(n => `${archive}/${n}/swap/${rel}`).filter(existsSync) : [];
  return found.length === 1 ? found[0] : `openspec/changes/governed-cutover/swap/${rel}`;
};
// What to do by hand after a stop at each step (the worktree is already swapped, so no v1 session can take another turn).
const recovery = (step, r) => {
  const back = r.preSwap ? `git reset --hard ${r.preSwap}` : 'git reset --hard HEAD~1 (when the swap was committed) or git reset --hard HEAD';
  const ahead = `${r.defaultBranch ?? 'main'}`;
  const published = `git ls-remote origin refs/heads/${ahead}: when it prints ${r.merge ?? 'the merge'}, the merge is published; run git push origin refs/tags/${TAG}, then cutover-finish.mjs --operation-id ${r.operationId} in the main checkout. When it prints ${r.defaultTip ?? 'the old tip'}, nothing was published: ${back}, then run this command again`;
  return {
    preflight: 'nothing was changed; fix the named condition and run this command again',
    swap: `the tree may be partly changed: git reset --hard HEAD, fix the named input (a changed input means the rehearsal is rerun and swap/expect.json rewritten, which only the planner does), then run this command again`,
    'integration-check': `nothing is published; the swap commit stays on the branch. To try again: ${back}, then run this command again`,
    'integrate-paths': `nothing is published; the swap commit stays on the branch. To try again: ${back}, then run this command again`,
    tag: `nothing is published; the swap commit stays on the branch. To try again: ${back}, then run this command again`,
    integrate: `publication may or may not have happened. Read ${published}`,
    'tag-push': `the merge is published but the tag is not on the remote: git push origin refs/tags/${TAG}, then cutover-finish.mjs --operation-id ${r.operationId} in the main checkout`,
  }[step] ?? 'read the reason above; nothing further is changed by this command';
};

const run = (cmd, args, at = cwd) => { const r = spawnSync(cmd, args, {cwd: at, encoding: 'utf8', maxBuffer: 1 << 28}); return {ok: r.status === 0, out: (r.stdout ?? '').trim(), err: (r.stderr ?? '').trim(), status: r.status}; };
const git = (args, at = cwd) => run('git', args, at);
const mustGit = (step, args, at = cwd) => { const r = git(args, at); if (!r.ok) stop(step, `git ${args.join(' ')} failed: ${r.err || r.out}`); return r.out; };
const json = (step, r, what) => { try { return JSON.parse(r.out); } catch { return stop(step, `${what} printed no JSON (exit ${r.status}): ${(r.err || r.out).slice(0, 300)}`); } };

try {
  // 1. preflight
  const step = 'preflight';
  const root = mustGit(step, ['rev-parse', '--show-toplevel']);
  if (realpathSync(cwd) !== realpathSync(root)) stop(step, 'run from the root of the change worktree');
  const branch = git(['symbolic-ref', '--short', 'HEAD']).out;
  if (!branch) stop(step, 'HEAD is not on a branch');
  if (mustGit(step, ['status', '--porcelain', '--untracked-files=all'])) stop(step, 'the worktree has uncommitted changes');
  const common = realpathSync(resolve(cwd, mustGit(step, ['rev-parse', '--git-common-dir'])));
  const main = realpathSync(resolve(opts.main ?? dirname(common)));
  if (main === realpathSync(cwd)) stop(step, 'this is the main checkout; run from the change worktree');
  if (!existsSync(join(main, 'osgk'))) stop(step, `the main checkout ${main} has no ./osgk`);
  const remote = 'origin';
  const sym = git(['ls-remote', '--symref', remote, 'HEAD']).out.match(/^ref: refs\/heads\/(\S+)\s+HEAD$/m);
  if (!sym) stop(step, 'the remote default branch could not be read');
  const defaultBranch = sym[1], ref = `refs/heads/${defaultBranch}`;
  mustGit(step, ['fetch', '--no-tags', remote, ref]);
  const T = mustGit(step, ['rev-parse', 'FETCH_HEAD']);
  if (!git(['merge-base', '--is-ancestor', T, 'HEAD']).ok) stop(step, `${defaultBranch} (${T.slice(0, 9)}) is not an ancestor of ${branch}: the branch is not built on the default branch`);
  const tagAt = git(['rev-parse', '--verify', '-q', `refs/tags/${TAG}^{commit}`]);
  if (tagAt.ok && tagAt.out !== T) stop(step, `tag ${TAG} already exists at ${tagAt.out.slice(0, 9)}, not at the default tip`);
  Object.assign(result, {branch, main, defaultBranch, base: T, defaultTip: T});
  record(step, 'passed', {branch, defaultBranch, defaultTip: T, main});

  // 2. the swap, committed as the tip
  const staged = opts.staged ?? swapFile('files');
  const swapScript = opts.swapScript ?? 'scripts/cutover-swap.mjs';
  result.preSwap = mustGit(step, ['rev-parse', 'HEAD']);
  const expectFile = opts.expect ?? swapFile('expect.json');
  const sw = run(process.execPath, [swapScript, '--staged', staged, '--expect', expectFile]);
  if (!sw.ok) stop('swap', `the swap refused or failed (exit ${sw.status}): ${(sw.err || sw.out).slice(0, 600)}${sw.status === 1 ? ' (a failure after the move can leave a partly changed tree: git reset --hard HEAD)' : ''}`);
  const swapOut = json('swap', sw, 'the swap');
  const commit = git(['-c', 'user.name=OpenSpec Governance Kit', '-c', 'user.email=osgk@users.noreply.github.com', 'commit', '-q', '--allow-empty', '-m', `complete: governed-cutover swap to the v2 kit\n\n${swapOut.trailer}`]);
  if (!commit.ok) stop('swap', `committing the swap failed: ${commit.err}`);
  const tip = mustGit('swap', ['rev-parse', 'HEAD']);
  if (mustGit('swap', ['rev-parse', 'HEAD^{tree}']) !== swapOut.tree) stop('swap', 'the committed tree is not the swap\'s reported tree');
  Object.assign(result, {tip, tree: swapOut.tree, trailer: swapOut.trailer});
  record('swap', 'passed', {tip, tree: swapOut.tree, trailer: swapOut.trailer, paths: swapOut.paths.length});

  // 3. the integration check, run by the main checkout's kit on the tip
  const ic = json('integration-check', run('./osgk', ['integration-check', 'run', '--ref', tip, '--json'], main), 'integration-check');
  const icOut = ic['integration-check'] ?? ic;
  if (icOut.status !== 'pass') stop('integration-check', `status ${icOut.status}: ${icOut.reason ?? ''} ${(icOut.outputTail ?? '').slice(-400)}`);
  record('integration-check', 'passed', {treeId: icOut.treeId, durationMs: icOut.durationMs});

  // 4. the literal path list
  const ipRun = run('./osgk', ['integrate-paths', '--tip', tip, '--base', T, '--expected-default', T, '--json'], main);
  const ip = json('integrate-paths', ipRun, 'integrate-paths');
  if (ip.status !== 'ok' || !Array.isArray(ip.paths) || !ip.paths.length) stop('integrate-paths', `status ${ip.status}: ${ip.reason ?? 'no paths'}`);
  record('integrate-paths', 'passed', {count: ip.paths.length});

  // 5. the tag on the default branch's tip (local; pushed with the publication)
  if (!tagAt.ok) mustGit('tag', ['tag', TAG, T]);
  record('tag', 'passed', {tag: TAG, at: T});

  // 6. publication
  let merge;
  if (opts.localOnly) {
    const tree = mustGit('integrate', ['merge-tree', '--write-tree', T, tip]);
    merge = mustGit('integrate', ['-c', 'user.name=OpenSpec Governance Kit', '-c', 'user.email=osgk@users.noreply.github.com', 'commit-tree', tree, '-p', T, '-p', tip, '-m', `Merge ${branch} (local-only cutover rehearsal)`]);
    mustGit('integrate', ['push', remote, `${merge}:${ref}`]);
    if (mustGit('integrate', ['ls-remote', remote, ref]).split('\t')[0] !== merge) stop('integrate', 'the remote default branch is not the merge after the push');
    record('integrate', 'passed', {mode: 'local-only', merge, parents: [T, tip]});
  } else {
    const args = ['integrate', '--branch', branch, '--tip', tip, '--base', T, '--expected-default', T, ...ip.paths.flatMap(p => ['--path', p]), '--target', main, '--json'];
    const it = json('integrate', run('./osgk', args, main), 'integrate');
    if (it.publication !== 'verified' || !it.mergeTip) stop('integrate', `status ${it.status}, publication ${it.publication}: ${it.reason ?? ''}${it.recoverableWorktree ? ` (recoverable worktree ${it.recoverableWorktree})` : ''}`);
    merge = it.mergeTip;
    result.merge = merge;
    result.cleanup = it.cleanup ?? null;
    // A verified publication is published whatever `integrate` says about cleanup or the caller's checkout.
    if (it.status !== 'integrated') result.notes = [...(result.notes ?? []), `integrate reported ${it.status} after a verified publication (${it.reason ?? 'no reason'}); cleanup ${it.cleanup?.status ?? 'unreported'}. The merge is published, so the tag is pushed and the result stays done.`];
    record('integrate', 'passed', {mode: 'osgk integrate', merge, integrateStatus: it.status, changedPaths: it.changedPaths?.length ?? null, cleanup: it.cleanup?.status ?? null});
  }
  result.merge = merge;
  mustGit('tag-push', ['push', remote, `refs/tags/${TAG}`]);
  record('tag-push', 'passed', {tag: TAG});

  // 7. rehearsal only: what cleanup decides, asked the way `integrate` asks (protecting the main checkout)
  if (opts.localOnly) {
    const lib = pathToFileURL(join(main, '.openspec-kit/lib/branch-cleanup.mjs')).href;
    const code = `const {cleanupBranches}=await import(${JSON.stringify(lib)});const r=await cleanupBranches({target:${JSON.stringify(main)},branch:${JSON.stringify(branch)},protectedPaths:[${JSON.stringify(main)}]});console.log(JSON.stringify({status:r.status,defaultTip:r.defaultTip,candidates:r.candidates,localDefault:r.localDefault,reason:r.reason}))`;
    const cl = run(process.execPath, ['--input-type=module', '-e', code], cwd);
    let parsed = null; try { parsed = JSON.parse(cl.out); } catch { /* recorded below */ }
    result.cleanup = parsed;
    record('cleanup-assessment', cl.ok && parsed ? 'recorded' : 'unavailable', parsed ? {decision: parsed.status} : {detail: (cl.err || cl.out).slice(0, 300)});
  }
  result.status = 'done';
} catch (e) {
  if (!(e instanceof Stop)) throw e;
  result.stoppedAt = e.step; result.reason = e.message; result.recovery = recovery(e.step, result);
  record(e.step, 'failed', {reason: e.message});
}
result.finishedAt = new Date().toISOString();
save();
console.log(JSON.stringify({...result, resultFile}, null, 2));
if (result.status !== 'done') console.error(`cutover-complete (stop): ${result.stoppedAt}: ${result.reason}\nrecovery: ${result.recovery}\nresult: ${resultFile}`);
process.exit(result.status === 'done' ? 0 : 1);
