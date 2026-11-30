// integrate (C6 design D4): integrates one change's completion commit into the local default. The guards run before any
// effect; the local-only path builds the merge outside every checkout's working tree (merge-tree, commit-tree with the
// parents default then completion) and moves the default with the old value: `update-ref` when no checkout holds the
// branch, otherwise `merge --ff-only` in that checkout, which must be clean (v1's advanceLocalDefault rule). The publishing path
// (task 10.1) reads the default from the remote under github-repository-policy, and publishes through publishMerge. Node built-ins only.
import {cleanupBranches, renderCleanup} from './branch-cleanup.mjs';
import {existsSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {git, revParse, isAncestor, readAt, listAt} from './git-store.mjs';
import {parseRecord, get, numberOf, body, sectionLines} from './records.mjs';
import {qualifiedDefault, primaryOf, policyLine} from './project.mjs';
import {integratedTree} from './integrated-tree.mjs';
import {isEntryFile} from './entry-files.mjs';
import {remoteTip, githubPolicy, guardedPush} from './publish.mjs';
import {integratePaths} from './integrate-paths.mjs';
import {listFollowUps} from './follow-ups.mjs';

export const SCHEMA = 'osgk-integrate/v2';
const EXACT = /^[0-9a-f]{40}$/;
const NAME = /^[a-z0-9][a-z0-9.-]*$/;
const short = c => (c ?? 'none').slice(0, 9);
const isLedger = p => isEntryFile(p) || /^openspec\/changes\/(?:archive\/\d{4}-\d{2}-\d{2}-)?[a-z0-9][a-z0-9.-]*\/ledger\.md$/.test(p);
const OPERATIONS = ['MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'rebase-merge', 'rebase-apply', 'BISECT_LOG'];
const lines = s => (s ?? '').split('\n').filter(Boolean);

// The checkout that holds `refs/heads/<branch>`, or null.
export function holderOf(repo, branch) {
  let cur = null;
  for (const l of lines(git(repo, ['worktree', 'list', '--porcelain']))) {
    if (l.startsWith('worktree ')) cur = l.slice(9);
    else if (l === `branch refs/heads/${branch}`) return cur;
  }
  return null;
}
// Why the holding checkout cannot be fast-forwarded (uncommitted tracked changes or an operation in progress), or null.
export function holderUnclean(path) {
  if (!existsSync(path)) return `the checkout ${path} that holds the default is missing`;
  if (git(path, ['status', '--porcelain=v1', '--untracked-files=no']).trim()) return `the checkout ${path} that holds the default has uncommitted tracked changes`;
  const dir = resolve(path, git(path, ['rev-parse', '--git-dir']).trim());
  const op = OPERATIONS.find(m => existsSync(join(dir, m)));
  return op ? `the checkout ${path} that holds the default has an operation in progress (${op})` : null;
}
// commit-tree needs an identity: the repository's, else a fixed one.
const identity = repo => git(repo, ['var', 'GIT_COMMITTER_IDENT'], {soft: true}) && git(repo, ['var', 'GIT_AUTHOR_IDENT'], {soft: true}) ? {}
  : {GIT_AUTHOR_NAME: 'osgk', GIT_AUTHOR_EMAIL: 'osgk@localhost', GIT_COMMITTER_NAME: 'osgk', GIT_COMMITTER_EMAIL: 'osgk@localhost'};

// The local-only merge (failing-first case 3). opts: {repo, defaultBranch, completion, expectedDefault?, message?}.
// Returns {status: 'integrated', merge, before, moved: 'update-ref' | 'ff-only', holder} or {status: 'stopped', reason, merge?}.
// Nothing is merged (no ref moves) unless every check passes; the merge object itself is unreferenced until the ref moves.
export function localIntegrate({repo, defaultBranch, completion, expectedDefault = null, message = null}) {
  const ref = `refs/heads/${defaultBranch}`, before = revParse(repo, ref);
  if (!before) return {status: 'stopped', reason: `the default branch ${defaultBranch} does not exist`};
  if (expectedDefault && before !== expectedDefault) return {status: 'stopped', reason: `default-moved: ${defaultBranch} is at ${short(before)}, not the checked ${short(expectedDefault)}`};
  const holder = holderOf(repo, defaultBranch), dirty = holder && holderUnclean(holder);
  if (dirty) return {status: 'stopped', reason: `primary-dirty: ${dirty}; nothing was merged. Run the action again once it is clean.`};
  const probe = git(repo, ['merge-tree', '--write-tree', '--name-only', '-z', '--no-messages', before, completion], {soft: true});
  if (probe === null) return {status: 'stopped', reason: `the merge of ${short(completion)} into ${defaultBranch} has conflicts; nothing was merged`};
  const tree = probe.split('\0')[0];
  const merge = git(repo, ['commit-tree', tree, '-p', before, '-p', completion, '-m', message ?? `Merge ${short(completion)} into ${defaultBranch}`], {env: identity(repo)}).trim();
  if (git(repo, ['show', '-s', '--format=%P', merge]).trim() !== `${before} ${completion}`) return {status: 'stopped', reason: 'unexpected merge parents; nothing was merged', merge};
  if (!holder) git(repo, ['update-ref', '-m', 'osgk integrate (local-only)', ref, merge, before]);
  else {
    const r = git(holder, ['merge', '--ff-only', '--no-overwrite-ignore', '--no-edit', '-q', merge], {soft: true});
    if (r === null) return revParse(repo, ref) === before ? {status: 'stopped', reason: `the fast-forward in ${holder} failed (untracked or ignored files in the way?); nothing was merged`, merge} : {status: 'stopped', reason: `the fast-forward in ${holder} failed and ${defaultBranch} moved; inspect it`, merge};
  }
  if (revParse(repo, ref) !== merge || (holder && revParse(holder, 'HEAD') !== merge)) return {status: 'stopped', reason: `the default was not verified at the merge ${short(merge)} after the move`, merge};
  return {status: 'integrated', merge, before, moved: holder ? 'ff-only' : 'update-ref', holder};
}

// The publishing merge (D4, ported): the merge is built outside every checkout (parents: the remote default, then the completion),
// the policy is re-read and the remote tip rechecked, then v1's guarded push moves the remote default only from oldTip, and the
// remote ref is read back. A push that reports a failure but whose read-back shows the merge is published. The local default
// then follows when it can (the holder rule); when it cannot, that is said, and the publication stands.
export function publishMerge({repo, remote, defaultBranch, completion, oldTip, tree, message}) {
  const ref = `refs/heads/${defaultBranch}`;
  const merge = git(repo, ['commit-tree', tree, '-p', oldTip, '-p', completion, '-m', message], {env: identity(repo)}).trim();
  if (git(repo, ['show', '-s', '--format=%P', merge]).trim() !== `${oldTip} ${completion}`) return {status: 'stopped', code: 'not-merged', publication: 'not-attempted', reason: 'unexpected merge parents; nothing was published'};
  const pol = githubPolicy(repo, remote, defaultBranch);
  if (pol.route !== 'direct-eligible') return {status: 'stopped', code: 'policy', publication: 'not-attempted', merge, reason: `github-repository-policy, re-read before the push: ${pol.route}; nothing was published`};
  if (remoteTip(repo, remote, ref) !== oldTip) return {status: 'stopped', code: 'default-moved', publication: 'not-attempted', merge, reason: `${remote}'s ${defaultBranch} moved past ${short(oldTip)} before the push; nothing was published. Run the action again.`};
  const push = guardedPush(repo, remote, {localRef: merge, remoteRef: ref, oldTip});
  let back = null; try { back = remoteTip(repo, remote, ref); } catch { /* unreadable: not verified */ }
  if (back !== merge) return {status: 'stopped', code: 'not-published', publication: push.status === 0 ? 'uncertain' : 'not-verified', merge,
    reason: `${push.status === 0 ? 'the push reported success but' : `the push failed (${(push.stderr.trim().split('\n').pop() || 'no message')}) and`} the read-back shows ${back ? short(back) : 'no ref'}, not the merge ${short(merge)}`};
  const note = push.status === 0 ? null : 'the push reported a failure; the read-back shows the merge published';
  git(repo, ['fetch', '-q', '--no-tags', remote, `+${ref}:refs/remotes/${remote}/${defaultBranch}`]);
  if (revParse(repo, `refs/remotes/${remote}/${defaultBranch}`) !== merge) return {status: 'stopped', code: 'unverified', publication: 'uncertain', merge, reason: `the fetched ${remote}/${defaultBranch} is not the merge ${short(merge)}`};
  // the local default follows: update-ref when no checkout holds it, else --ff-only in the clean holder
  const local = revParse(repo, ref), holder = holderOf(repo, defaultBranch);
  let moved = null, follow = null;
  if (!local) follow = `no local ${defaultBranch}`;
  else if (!isAncestor(repo, local, merge)) follow = `the local ${defaultBranch} has commits the merge lacks; it was left`;
  else if (!holder) { git(repo, ['update-ref', '-m', 'osgk integrate (published)', ref, merge, local]); moved = 'update-ref'; }
  else { const why = holderUnclean(holder); if (why) follow = `${why}; the local ${defaultBranch} was left`; else if (git(holder, ['merge', '--ff-only', '--no-edit', '-q', merge], {soft: true}) !== null) moved = 'ff-only'; else follow = `the fast-forward in ${holder} failed; the local ${defaultBranch} was left`; }
  return {status: 'integrated', publication: 'verified', merge, moved, holder: moved === 'ff-only' ? holder : null, note: [note, follow].filter(Boolean).join('; ') || null};
}

// The archived ledger at the completion commit, and its last completion entry.
export function completionEntryAt(repo, commit, name) {
  const dirs = [...new Set(listAt(repo, commit, 'openspec/changes/archive').map(p => p.split('/').slice(0, 4).join('/')))].filter(d => /^\d{4}-\d{2}-\d{2}-/.test(d.split('/')[3]) && d.split('/')[3].slice(11) === name);
  if (dirs.length !== 1) return {ok: false, why: dirs.length ? `more than one archive folder of ${name} at ${short(commit)}` : `no archive folder of ${name} at ${short(commit)}`};
  const path = `${dirs[0]}/ledger.md`, text = readAt(repo, commit, path);
  if (text === null) return {ok: false, why: `no ledger at ${path} at ${short(commit)}`};
  let rec; try { rec = parseRecord(text); } catch (e) { return {ok: false, why: `${path}: ${e.message}`}; }
  const e = rec.entries.filter(x => get(x, 'kind') === 'completion').at(-1);
  if (!e) return {ok: false, why: `${path} holds no completion entry at ${short(commit)}`};
  const b = body(e), pic = sectionLines(b, 'Pre-integration check').join('\n'), binding = sectionLines(b, 'Binding and checkpoints').join('\n');
  const it = /Integrated tree ([0-9a-f]{40}) \(checked tree ([0-9a-f]{40})\): ([^\n]*)/.exec(pic), dc = /for the last pre-integration check: ([0-9a-f]{40})/.exec(binding);
  return {ok: true, path, entry: e, number: numberOf(e), route: get(e, 'route'), integratedTree: it?.[1] ?? null, checkedTree: it?.[2] ?? null, record: it?.[3] ?? null,
    checkedDefault: dc?.[1] ?? null, waiver: /\bwaive[rd]\b/i.test(pic)};
}
// Whether the recorded check is a pass, `reused`, none declared, or the owner's waiver.
export const checkPassed = c => !!c.record && (/^pre-integration check: (pass on tree|reused from|none declared)/.test(c.record) || c.waiver);

// Local-only unless a remote and a publishing policy are both present (D4). `manual` and the legacy `local-only` permit no
// remote effect without separate authority, so they integrate locally.
export function integrationMode(repo, remote = 'origin') {
  const remotes = lines(git(repo, ['remote'], {soft: true}));
  if (!remotes.includes(remote)) return {mode: 'local-only', why: `no compatible remote (${remote} is not configured)`};
  const p = policyLine(primaryOf(repo)), v = /^Policy: ([a-z-]+)/.exec(p ?? '')?.[1] ?? null;
  if (!v || ['manual', 'local-only'].includes(v)) return {mode: 'local-only', why: `the publication policy (${p ?? 'none declared'}) permits no remote effect without separate authority`};
  return {mode: 'publishing', why: `remote ${remote} and ${p}`};
}

// The follow-ups that stop a completion (the M3 mark): each follow-up by its id, the draft standing for the committed file
// when there is one (an owner's answer applied with `osgk follow-up` and not yet committed onto ideas).
export function followUpsOpen(repo, name, opts = {}) {
  const by = new Map();
  for (const x of listFollowUps({repo, opts})) if (!by.has(x.id) || x.uncommitted) by.set(x.id, x);
  const all = [...by.values()];
  return {raised: all.filter(x => x.origin === `change ${name}` && x.status === 'unconfirmed'), open: all.filter(x => x.status === 'open' && x.for === `change ${name}`)};
}
// A cleanup that does nothing (a caller that wants integration only, as the integrate checks).
export const cleanupStub = () => ({status: 'not run', reason: 'cleanup not requested', candidates: [], closed: []});
// The operation's cleanup after a verified local-only integration (D5): the operation's own release covers change/<name> and its
// worktree; the completing session's place is protected. A failing or unsure cleanup keeps what it could not remove; it never
// makes the integration fail.
export const operationCleanup = ({repo, name, env, me = null, protectedPaths = [], startup = true, sessions, remote = 'origin'}) => r => {
  try { return cleanupBranches({repo, localOnly: r.mode !== 'publishing', remote, defaultBranch: r.defaultBranch, integrationTip: revParse(repo, `refs/heads/${r.defaultBranch}`), operation: {branch: `change/${name}`}, me, protectedPaths, startup, sessions, env}); }
  catch (e) { return {status: 'partial', reason: `cleanup failed: ${e.message.split('\n')[0]}; nothing was undone`, candidates: [], closed: []}; }
};

const result = (o, extra = {}) => ({schema: SCHEMA, status: 'stopped', name: o.name ?? null, completion: o.completion ?? null, mode: null, defaultBranch: null,
  defaultTip: null, checkedDefault: null, merge: null, paths: [], publication: 'not-attempted', cleanup: null, code: null, reason: null, ...extra});
const stop = (r, code, kind, reason) => Object.assign(r, {status: 'stopped', code: `${code} (${kind})`, reason});

// osgk integrate <name> --completion <commit>. opts: {repo, name, completion, env, remote, cleanup}.
export function integrate({repo, name, completion, localOnlyGrant = null, env = process.env, remote = 'origin', me = null, protectedPaths = [], startup = true, sessions, cleanup = operationCleanup({repo, name, env, me, protectedPaths, startup, sessions, remote})}) {
  const r = result({name, completion});
  // K2 (design D3): the owner's words, whitespace collapsed; empty is no grant. Used only on a not-GitHub remote.
  const grant = typeof localOnlyGrant === 'string' ? localOnlyGrant.replace(/\s+/g, ' ').trim() : '';
  if (grant) r.grant = {words: grant, used: false, why: 'the policy read found a GitHub repository that permits a direct publish'};
  try {
    if (!NAME.test(name ?? '')) return stop(r, 'usage', 'retry-safe', 'a change name is needed');
    if (!EXACT.test(completion ?? '') || revParse(repo, completion) !== completion) return stop(r, 'usage', 'retry-safe', 'the exact 40-character completion commit is needed');
    const source = revParse(repo, `refs/heads/change/${name}`);
    // a repeat after the operation's cleanup removed change/<name>: only a completion already in the default passes (below)
    if (source !== completion && source !== null) return stop(r, 'source-moved', 'stop', `change/${name} is at ${short(source)}, not the completion commit ${short(completion)}; nothing was merged`);
    const md = integrationMode(repo, remote); r.mode = md.mode;
    if (r.grant && md.mode !== 'publishing') r.grant.why = `the mode is local-only (${md.why})`;
    const def = qualifiedDefault(repo, {remote});
    if (md.mode === 'publishing') {   // task 10.1: the default is read from the remote, under the GitHub policy, before any effect
      r.defaultBranch = def.ref.replace(/^refs\/remotes\/[^/]+\/|^refs\/heads\//, '');
      r.defaultTip = remoteTip(repo, remote, `refs/heads/${r.defaultBranch}`);
      if (!r.defaultTip) return stop(r, 'default-unavailable', 'stop', `${remote} has no refs/heads/${r.defaultBranch}; nothing was merged`);
      git(repo, ['fetch', '-q', '--no-tags', remote, `+refs/heads/${r.defaultBranch}:refs/remotes/${remote}/${r.defaultBranch}`]);
      const pol = githubPolicy(repo, remote, r.defaultBranch);
      if (pol.route !== 'direct-eligible') {
        const said = `github-repository-policy: ${pol.route}${pol.problems?.length ? ` (${pol.problems.join('; ')})` : ''}; nothing was merged`;
        if (pol.cause !== 'not-github') { if (r.grant) r.grant.why = `the policy read is ${pol.route}, not a not-GitHub remote`; return stop(r, 'policy', 'stop', said); }
        if (!grant) return stop(r, 'policy', 'stop', `${said}. A local-only integration merges into the local ${r.defaultBranch} and pushes nothing. The acceptance entry records no local-only-grant: asked (with it, the archived route takes the grant from that entry's owner words). Ask the owner the sentence change.complete's start prints, draft a new acceptance entry with local-only-grant: asked and their words in quotes, and run ./osgk change.complete --change ${name} --route archived again, with no --approval; it commits that entry and integrates.`);
        // D4: the grant applies. Every later read uses the local default, before the idempotent-repeat check.
        r.mode = 'local-only'; r.grant.used = true; r.grant.why = `remote ${remote} is not a GitHub repository`;
        r.defaultTip = revParse(repo, `refs/heads/${r.defaultBranch}`);
        if (!r.defaultTip) return stop(r, 'default-unavailable', 'stop', `there is no local ${r.defaultBranch} to merge into; nothing was merged`);
      }
    } else if (!def.ref.startsWith('refs/heads/')) return stop(r, 'default-unavailable', 'stop', `${md.why}, and the default ${def.ref} is not a local branch; nothing was merged`);
    else { r.defaultBranch = def.ref.slice(11); r.defaultTip = revParse(repo, def.ref); }
    // The idempotent repeat: the completion is already in the default.
    if (isAncestor(repo, completion, r.defaultTip)) { Object.assign(r, {status: 'already-integrated', reason: `${short(completion)} is already contained in ${r.defaultBranch} at ${short(r.defaultTip)}`}); r.cleanup = cleanup(r); return r; }
    if (source === null) return stop(r, 'source-moved', 'stop', `change/${name} is gone and ${short(completion)} is not in ${r.defaultBranch}; nothing was merged`);
    const ce = completionEntryAt(repo, completion, name);
    if (!ce.ok) return stop(r, 'no-check-record', 'stop', `${ce.why}; nothing was merged`);
    r.checkedDefault = ce.checkedDefault;
    if (ce.route !== 'archived') return stop(r, 'no-check-record', 'stop', `completion entry ${ce.number} in ${ce.path} has route ${ce.route}, not archived; nothing was merged`);
    if (!ce.integratedTree || !ce.checkedDefault || !checkPassed(ce)) return stop(r, 'no-check-record', 'stop', `completion entry ${ce.number} in ${ce.path} records no pass, reused or waiver for an integrated tree and its default; nothing was merged`);
    const fu = followUpsOpen(repo, name, {defaultRef: def.ref});
    if (fu.raised.length || fu.open.length) return stop(r, 'follow-up-open', 'stop', `follow-ups ${[...fu.raised, ...fu.open].map(x => x.id).join(', ')} are unconfirmed or open; nothing was merged`);
    if (r.defaultTip !== ce.checkedDefault) return stop(r, 'default-moved', 'stop', `${r.defaultBranch} is at ${short(r.defaultTip)}, past the checked default ${short(ce.checkedDefault)}; nothing was merged. Repeat --step links-and-integration-check, then --step record-completion, then the archived route.`);
    const tree = git(repo, ['rev-parse', `${completion}^{tree}`]).trim(), it = integratedTree(repo, {defaultCommit: r.defaultTip, tree, parent: completion});
    if (!it.ok) return stop(r, 'conflict', 'stop', `the integrated tree has conflicts (${it.conflicts.join(', ') || it.detail}); nothing was merged`);
    const outside = git(repo, ['diff', '--name-only', '-z', ce.integratedTree, it.tree]).split('\0').filter(Boolean).filter(p => !isLedger(p));
    if (outside.length) return stop(r, 'scope', 'stop', `the tree about to be produced differs from the checked tree outside the ledger: ${outside.join(', ')}; nothing was merged`);
    const base = lines(git(repo, ['merge-base', completion, r.defaultTip]))[0];
    const ip = integratePaths({repo, tip: completion, base, expectedDefault: r.defaultTip});
    if (ip.status !== 'ok') return stop(r, 'scope', 'stop', `integrate-paths: ${ip.reason}; nothing was merged`);
    r.paths = ip.paths;
    const changedPaths = git(repo, ['diff', '--no-renames', '--name-only', '-z', r.defaultTip, it.tree, '--']).split('\0').filter(Boolean);
    const unlisted = changedPaths.filter(p => !ip.paths.includes(p));   // literal string comparison, never a pathspec
    if (unlisted.length) return stop(r, 'scope', 'stop', `paths the merge changes that integrate-paths does not report: ${unlisted.join(', ')}; nothing was merged`);
    if (r.mode === 'publishing') {
      const pm = publishMerge({repo, remote, defaultBranch: r.defaultBranch, completion, oldTip: r.defaultTip, tree: it.tree, message: `Merge change/${name} (change.complete)\n\nOsgk-From: integrate\nOsgk-Completion: ${completion}`});
      Object.assign(r, {publication: pm.publication, merge: pm.merge ?? null});
      if (pm.status !== 'integrated') return stop(r, pm.code, 'stop', pm.reason);
      Object.assign(r, {status: 'integrated', moved: pm.moved, holder: pm.holder, reason: `merged ${short(completion)} into ${r.defaultBranch} as ${short(pm.merge)} and published it to ${remote} (read back)${pm.note ? `; ${pm.note}` : ''}`});
      r.cleanup = cleanup(r);
      // the remote copy of change/<name> after the cleanup: deleted and read back by branch-cleanup's published mode (D11), or kept with its reason
      let rb; try { rb = remoteTip(repo, remote, `refs/heads/change/${name}`); } catch (e) { rb = `unknown (${e.message.split('\n')[0]})`; }
      const rc = r.cleanup?.candidates?.find(c => c.branch === `change/${name}`)?.remote?.find(x => x.remote === remote);
      if (rb) r.remoteBranch = {remote, branch: `change/${name}`, tip: rb, result: 'kept', reason: rc?.reason ?? (r.cleanup?.schema ? 'the remote copy was not deleted by the cleanup' : 'the cleanup was not requested, so the remote copy was not deleted')};
      else if (rc?.result === 'deleted') r.remoteBranch = {remote, branch: `change/${name}`, tip: null, result: 'deleted', reason: rc.reason};
      return r;
    }
    const li = localIntegrate({repo, defaultBranch: r.defaultBranch, completion, expectedDefault: ce.checkedDefault, message: `Merge change/${name} (change.complete)\n\nOsgk-From: integrate\nOsgk-Completion: ${completion}${r.grant?.used ? `\nOsgk-Local-Only-Grant: ${r.grant.words}` : ''}`});
    if (li.status !== 'integrated') { const code = /^(primary-dirty|default-moved)/.exec(li.reason)?.[1] ?? 'not-merged'; return stop(r, code, 'stop', li.reason); }
    if (git(repo, ['rev-parse', `${li.merge}^{tree}`]).trim() !== it.tree) return stop(r, 'unverified', 'stop', `the merge ${short(li.merge)} has a tree other than the checked integrated tree; ${r.defaultBranch} was moved to it: inspect it`);
    Object.assign(r, {status: 'integrated', merge: li.merge, moved: li.moved, holder: li.holder, publication: r.grant?.used ? 'none (local-only, owner grant)' : 'none (local-only)',
      reason: `merged ${short(completion)} into ${r.defaultBranch} as ${short(li.merge)} (parents ${short(li.before)} then ${short(completion)}); ${r.grant?.used ? `the owner's local-only grant (${r.grant.words}) on ${r.grant.why}` : md.why}; no remote verification is claimed`});
    r.cleanup = cleanup(r);
    return r;
  } catch (e) { return stop(r, 'error', 'stop', e.message.split('\n')[0]); }
}
export function renderIntegrate(r) {
  const head = r.status === 'stopped' ? `${r.code}: ${r.reason}` : `integrate: ${r.status} · ${r.reason}`;
  return [head, `change ${r.name ?? '?'} · completion ${r.completion ?? '?'} · mode ${r.mode ?? 'not settled'}`,
    ...(r.defaultBranch ? [`default ${r.defaultBranch} at ${r.defaultTip}${r.checkedDefault ? ` (checked ${r.checkedDefault})` : ''}`] : []),
    ...(r.merge ? [`merge ${r.merge}${r.moved ? `, moved by ${r.moved}${r.holder ? ` in ${r.holder}` : ''}` : ''}`] : []),
    ...(r.paths.length ? [`paths (${r.paths.length}): ${r.paths.join(', ')}`] : []),
    `publication: ${r.publication}`, ...(r.grant ? [`local-only grant: ${r.grant.used ? `used (${r.grant.why})` : `not used (${r.grant.why})`}`] : []), ...(r.remoteBranch ? [`remote ${r.remoteBranch.remote} ${r.remoteBranch.branch}${r.remoteBranch.tip ? ` at ${r.remoteBranch.tip}` : ''}: ${r.remoteBranch.result}; ${r.remoteBranch.reason}`] : []), ...(r.cleanup ? [r.cleanup.schema ? renderCleanup(r.cleanup) : `branch-cleanup: ${r.cleanup.status}${r.cleanup.reason ? ` (${r.cleanup.reason})` : ''}`] : [])].join('\n');
}
