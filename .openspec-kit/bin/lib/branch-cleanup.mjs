// branch-cleanup (C6 design D5): v1's Git guards ported; the two releases (the operation's own, passed by `integrate`, and
// the owner's words naming a branch exactly) and the session guard rebuilt on K's session interface. Every git call runs
// with `-C <primary checkout>` except the read-only status of a worktree under assessment. Published mode (C7a D11): the remote
// copy of a merged change/<name> is deleted when its tip is in the remote default and read back; a withdrawn change's
// archive/change/<name> is published and read back first. `--local-only` and `--dry-run` touch no remote. Node built-ins only.
import {existsSync, realpathSync} from 'node:fs';
import {resolve, sep, join} from 'node:path';
import {git, listDrafts, listAt} from './git-store.mjs';
import {findSessions, doClose} from '../session.mjs';
import {caller, askedOwner, ownerTurnAfterAsk} from './session-adapter.mjs';

export const SCHEMA = 'osgk-branch-cleanup/v2';
const OPERATIONS = ['MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'BISECT_LOG', 'rebase-merge', 'rebase-apply'];
const lines = t => String(t ?? '').split('\n').filter(Boolean);
const real = p => { try { return realpathSync(p); } catch { return resolve(p); } };
const short = c => (c ?? 'none').slice(0, 9);

export function validateEligiblePrefix(prefix) {
  const segments = typeof prefix === 'string' && prefix.endsWith('/') ? prefix.slice(0, -1).split('/') : [];
  if (!segments.length || segments[0] === 'archive' || prefix.includes('..') || prefix.includes('@{') || /[\x00-\x20~^:?*[\]\\]/u.test(prefix) || segments.some(p => !p || p.startsWith('-') || p.startsWith('.') || p.endsWith('.lock')))
    throw new Error(`usage (retry-safe): the eligible prefix "${prefix}" is unsafe (archive/ is refused)`);
  return prefix;
}
export const eligibleBranch = (b, extra = []) => !b.startsWith('archive/') && (/^(?:(?:improvement|roadmap|change)\/.+|osgk\/(?:upgrade|install)-.+)$/u.test(b) || extra.some(p => b.length > p.length && b.startsWith(p)));

export function worktrees(primary) {
  return git(primary, ['worktree', 'list', '--porcelain', '-z']).split('\0\0').filter(Boolean).map(rec => {
    const f = Object.fromEntries(rec.split('\0').filter(Boolean).map(l => { const n = l.indexOf(' '); return n < 0 ? [l, true] : [l.slice(0, n), l.slice(n + 1)]; }));
    return {path: f.worktree, tip: f.HEAD, branch: f.branch?.replace(/^refs\/heads\//u, '') ?? null, locked: f.locked !== undefined, prunable: f.prunable !== undefined};
  });
}
const contains = (primary, tip, target) => git(primary, ['merge-base', '--is-ancestor', tip, target], {soft: true}) !== null;
const localRefs = primary => new Map(lines(git(primary, ['for-each-ref', '--format=%(refname:lstrip=2) %(objectname)', 'refs/heads'])).map(l => l.split(' ')));

// The owner's release names a branch exactly, by `--release <branch>` (never by matching words), and passes on the owner's turn
// (owner-stops-by-turn): the calling session's latest owner turn when the kit has not asked, else a turn after the list's ask. The
// ask is noted when the branch is named and no turn has answered it. The owner's words are the record, checked for form only.
export function ownerTurnFor(branch, env = process.env) {
  const me = caller(env), key = `release-${branch}`, t = ownerTurnAfterAsk({me, key, env});
  if (!t.pass) askedOwner(me.reference, key, env);
  return t;
}

// The default session interface: the change's sessions (osgk session find), closed through osgk session close.
export function defaultSessions(primary, env = process.env) {
  const S = {findSessions, doClose};
  return {
    inPlace: (path, branch) => { const m = /^change\/(.+)$/.exec(branch ?? ''); if (!m) return []; return S.findSessions(`change ${m[1]}`, primary, undefined, env).sessions.filter(s => s.place && real(s.place) === path); },
    close: ref => S.doClose([ref], {env, cwd: primary}),
  };
}

// Why the worktree at `path` must be kept, judged before removal; null when it may go. sessions: {inPlace, close}.
function worktreeGuard({primary, tree, trees, protectedPaths, drafts, sessions, me, target, closed}) {
  if (tree.locked || tree.prunable || !existsSync(tree.path)) return 'locked, missing or prunable worktree';
  const canon = real(tree.path);
  if (canon === primary) return 'the primary checkout';
  if (protectedPaths.includes(canon)) return `kept: this session runs in it; close it, then answer \`remove worktree ${canon}\``;
  // the primary holds the kit's worktrees (.osgk-worktrees/); nesting among the others is refused
  if (trees.some(o => o !== tree && real(o.path) !== primary && (canon.startsWith(real(o.path) + sep) || real(o.path).startsWith(canon + sep)))) return 'nested or foreign worktree';
  if (real(resolve(canon, git(primary, ['-C', canon, 'rev-parse', '--git-common-dir']).trim())) !== real(resolve(primary, git(primary, ['rev-parse', '--git-common-dir']).trim()))) return 'foreign repository';
  const held = drafts.filter(d => real(d.checkout) === canon);
  if (held.length) return `kept: it holds a draft not committed on ideas: ${held.map(d => d.path).join(', ')}`;
  // the session guard: the change's finished sessions there are closed; a session in a turn, or another's, keeps it
  for (const s of sessions.inPlace(canon, tree.branch)) {
    if (me && s.reference === me) return `kept: this session runs in it; close it, then answer \`remove worktree ${canon}\``;
    if (s.state === 'closed' || s.state === 'missing') continue;
    if (s.state === 'running') return `kept: session ${s.reference} is still in a turn there`;
    if (s.label?.target && s.label.target !== target) return `kept: session ${s.reference} of ${s.label.target} is open there`;
    if (s.profile === 'planner') return `kept: the planner session ${s.reference} runs there`;
    const c = sessions.close(s.reference);
    if (!['closed', 'already-closed'].includes(c?.result)) return `kept: session ${s.reference} could not be closed (${c?.problems?.[0] ?? c?.reason ?? c?.result})`;
    closed.push(s.reference);
  }
  if (git(primary, ['-C', canon, 'status', '--porcelain=v1', '-z', '--untracked-files=all', '--ignored=matching'])) return 'dirty or recovery files present';
  for (const m of OPERATIONS) if (existsSync(resolve(canon, git(primary, ['-C', canon, 'rev-parse', '--git-path', m]).trim()))) return 'active Git operation';
  return null;
}

// The remotes that hold `branch`: a remote-tracking ref, or the remote itself when it answers (a remote that cannot be read
// counts only through its tracking ref).
function publishedCopies(primary, branch) {
  const out = [];
  for (const rm of (git(primary, ['remote'], {soft: true}) ?? '').split('\n').map(x => x.trim()).filter(Boolean)) {
    const tracked = git(primary, ['rev-parse', '-q', '--verify', `refs/remotes/${rm}/${branch}`], {soft: true});
    const ls = tracked ? null : git(primary, ['ls-remote', '--refs', rm, `refs/heads/${branch}`], {soft: true});
    if (tracked || (ls ?? '').trim()) out.push(`remote ${rm}`);
  }
  return out;
}
// ---- published mode (C7a D11). Each Git call on a remote is soft: a failure is reported, and nothing remote is removed on it.
const remotesOf = (primary, o) => o.remote ? [o.remote] : (git(primary, ['remote'], {soft: true}) ?? '').split('\n').map(x => x.trim()).filter(Boolean);
// The remote's own tip of refs/heads/<ref>: {ok: false} when the remote cannot be read, {ok: true, tip: null} when it holds no such branch.
function remoteTip(primary, rm, ref) {
  const out = git(primary, ['ls-remote', '--refs', rm, `refs/heads/${ref}`], {soft: true});
  if (out === null) return {ok: false, tip: null};
  const l = lines(out)[0];
  return {ok: true, tip: l ? l.split(/\s/)[0] : null};
}
// Deletes the remote copy of a merged branch only when its remote tip is an ancestor of the remote's default branch, and reads the deletion back.
function deleteRemoteBranch(primary, rm, branch, def) {
  const st = remoteTip(primary, rm, branch);
  if (!st.ok) return {remote: rm, result: 'unreachable', reason: `${rm} could not be read; nothing remote was removed`};
  if (!st.tip) return {remote: rm, result: 'absent', reason: `${rm} holds no ${branch}`};
  if (git(primary, ['fetch', '-q', '--no-tags', rm, `+refs/heads/${def}:refs/remotes/${rm}/${def}`, `+refs/heads/${branch}:refs/remotes/${rm}/${branch}`], {soft: true}) === null)
    return {remote: rm, result: 'unreachable', reason: `${rm} could not be fetched; nothing remote was removed`};
  const dtip = git(primary, ['rev-parse', '-q', '--verify', `refs/remotes/${rm}/${def}`], {soft: true})?.trim();
  if (!dtip || !contains(primary, st.tip, dtip)) return {remote: rm, result: 'kept', reason: `${rm}/${branch} is at ${short(st.tip)}, which is not in ${rm}/${def}${dtip ? ` (${short(dtip)})` : ''}; the remote branch is kept`};
  if (git(primary, ['push', '-q', `--force-with-lease=refs/heads/${branch}:${st.tip}`, rm, `:refs/heads/${branch}`], {soft: true}) === null)
    return {remote: rm, result: 'kept', reason: `${rm} refused the deletion of ${branch}; the remote branch is kept`};
  const back = remoteTip(primary, rm, branch);
  if (!back.ok || back.tip) return {remote: rm, result: 'uncertain', reason: `the deletion of ${rm}/${branch} was not read back as absent (${back.ok ? short(back.tip) : 'unreadable'})`};
  git(primary, ['update-ref', '-d', `refs/remotes/${rm}/${branch}`], {soft: true});
  return {remote: rm, result: 'deleted', reason: `${rm}/${branch} at ${short(st.tip)} (in ${rm}/${def}) deleted and read back absent with git ls-remote`};
}
// A withdrawn change: publishes archive/change/<name> at the kept tip, reads it back (the same commit), and only then deletes the remote change/<name> and reads that back.
// Returns {ok, steps, reason}; ok false means nothing was deleted, locally or remotely, after the failing step.
function publishWithdrawn(primary, rm, branch, tip) {
  const keep = `archive/${branch}`, st = remoteTip(primary, rm, branch);
  if (!st.ok) return {ok: false, reason: `${rm} could not be read; nothing was removed`};
  if (st.tip && st.tip !== tip) return {ok: false, reason: `${rm}/${branch} is at ${short(st.tip)}, not the kept tip ${short(tip)}; nothing was removed`};
  const have = remoteTip(primary, rm, keep);
  if (!have.ok) return {ok: false, reason: `${rm} could not be read; nothing was removed`};
  if (have.tip && have.tip !== tip) return {ok: false, reason: `${rm}/${keep} is at ${short(have.tip)}, not the kept tip ${short(tip)}; nothing was removed`};
  if (!have.tip && git(primary, ['push', '-q', rm, `${tip}:refs/heads/${keep}`], {soft: true}) === null) return {ok: false, reason: `${rm} refused ${keep}; nothing was removed`};
  const back = remoteTip(primary, rm, keep);
  if (back.tip !== tip) return {ok: false, reason: `${keep} was not read back at ${short(tip)} from ${rm} (${back.ok ? short(back.tip) : 'unreadable'}); nothing was removed`};
  if (!st.tip) return {ok: true, reason: `${rm}/${keep} published and read back at ${short(tip)}; ${rm} held no ${branch}`};
  if (git(primary, ['push', '-q', `--force-with-lease=refs/heads/${branch}:${tip}`, rm, `:refs/heads/${branch}`], {soft: true}) === null) return {ok: false, reason: `${rm} refused the deletion of ${branch}; ${keep} is published, and nothing was removed`};
  const gone = remoteTip(primary, rm, branch);
  if (!gone.ok || gone.tip) return {ok: false, uncertain: true, reason: `the deletion of ${rm}/${branch} was not read back as absent`};
  git(primary, ['update-ref', '-d', `refs/remotes/${rm}/${branch}`], {soft: true});
  return {ok: true, reason: `${rm}/${keep} published and read back at ${short(tip)}; ${rm}/${branch} deleted and read back absent`};
}
// A withdrawn change (D5): the branch is change/<name> and the default holds the change at its archive location
// (openspec/changes/archive/<date>-<name>/). Returns that folder, or null.
function withdrawnOf(primary, branch, target) {
  const m = /^change\/([a-z0-9][a-z0-9.-]*)$/.exec(branch);
  if (!m) return null;
  const dirs = [...new Set(listAt(primary, target, 'openspec/changes/archive').map(p => p.split('/').slice(0, 4).join('/')))].filter(d => /^\d{4}-\d{2}-\d{2}-/.test(d.split('/')[3] ?? '') && d.split('/')[3].slice(11) === m[1]);
  return dirs.length === 1 ? dirs[0] : null;
}
// opts: {repo, localOnly, defaultBranch, integrationTip, operation: {branch} | null, release: [branch], ownerTurn(branch), eligiblePrefixes, dryRun,
// protectedPaths (the completing session's place), startup (false: do not also protect the command's own checkout), me (its
// reference), sessions}. Returns the result object.
export function cleanupBranches(o) {
  const r = {schema: SCHEMA, mode: o.dryRun ? 'inventory' : o.localOnly ? 'local-only' : 'published', status: 'stopped', defaultBranch: o.defaultBranch ?? null, defaultTip: null, candidates: [], closed: [], localDefault: {status: 'not-applicable', reason: o.dryRun ? 'inventory mode' : o.localOnly ? 'local-only: integrate moved the default' : 'published: integrate moved and published the default'}, reason: null};
  try {
    const top = git(o.repo, ['rev-parse', '--show-toplevel']).trim(), all = worktrees(top), primary = real(all[0].path);
    const startup = (() => { try { return real(git(process.cwd(), ['rev-parse', '--show-toplevel']).trim()); } catch { return null; } })();
    // the command's own checkout is protected too, unless the caller names the session's place (o.startup false: change.complete's
    // archived route, D5 safeguard 4, protects the session's place from its session header, not where the command runs)
    const protectedPaths = [...(o.protectedPaths ?? []).map(real), ...(o.startup !== false && startup && startup !== primary ? [startup] : [])];
    const def = o.defaultBranch ?? git(primary, ['symbolic-ref', '--short', 'HEAD'], {soft: true})?.trim();
    if (!def || git(primary, ['check-ref-format', `refs/heads/${def}`], {soft: true}) === null) throw new Error('usage (retry-safe): no qualified default branch');
    const target = git(primary, ['rev-parse', `refs/heads/${def}`]).trim();
    if (o.integrationTip && target !== o.integrationTip) throw new Error(`default-moved (stop): ${def} is at ${short(target)}, not the integration tip ${short(o.integrationTip)}`);
    Object.assign(r, {primary, defaultBranch: def, defaultTip: target, protectedPaths});
    const prefixes = (o.eligiblePrefixes ?? []).map(validateEligiblePrefix);
    const drafts = (() => { const d = listDrafts({repo: primary}); return [...d.drafts, ...d.stale]; })();
    const sessions = o.sessions ?? defaultSessions(primary, o.env);
    const branches = [...localRefs(primary).keys()].filter(b => b !== def && eligibleBranch(b, prefixes)).sort();
    for (const branch of branches) {
      const trees = worktrees(primary), held = trees.filter(t => t.branch === branch), tip = localRefs(primary).get(branch) ?? null;
      const c = {branch, tip, worktree: held[0]?.path ?? null, merged: tip ? contains(primary, tip, target) : false, release: null, result: 'kept', reason: null};
      r.candidates.push(c);
      c.release = o.operation?.branch === branch ? 'operation' : null;
      if (!c.release && (o.release ?? []).includes(branch)) {
        if (o.dryRun || (o.ownerTurn ?? (b => ownerTurnFor(b, o.env ?? process.env)))(branch).pass) c.release = 'owner';
        else c.unanswered = 'kept: the owner has not answered since the kit listed it: ask, then run again';
      }
      if (!c.merged) {
        // the withdrawn-change branch (D5, task 10.2): an unmerged change/<name> on the owner's release, whose change exists at its
        // archive location on the default, is force-deleted only after archive/change/<name> is made and verified at its tip
        const w = c.release === 'owner' ? withdrawnOf(primary, branch, target) : null;
        if (c.release === 'owner' && !w) { c.reason = 'unmerged: the owner named it, but its change is not at its archive location on the default, so it is not withdrawn; kept'; continue; }
        if (!w) { c.reason = c.unanswered ?? 'unmerged: listed, never removed'; continue; }
        c.withdrawn = w;
        // while a remote holds change/<name>, nothing is removed: publishing archive/change/<name> first is C7's (D5)
        const pub = publishedCopies(primary, branch);
        if (pub.length && (o.localOnly || o.dryRun)) { c.reason = `published-branch (stop): ${pub.join(', ')} ${pub.length === 1 ? 'holds' : 'hold'} ${branch}; publishing archive/${branch} before the remote copy is deleted is branch-cleanup's published mode (run without --local-only). Nothing was removed; kept`; continue; }
        if (held.length > 1) { c.reason = 'ambiguous worktree ownership'; continue; }
        if (o.dryRun) { c.reason = 'inventory only (withdrawn change)'; continue; }
        const closed = [];
        const why = held[0] ? worktreeGuard({primary, tree: held[0], trees, protectedPaths, drafts, sessions, me: o.me, target: `change ${branch.slice(7)}`, closed}) : null;
        r.closed.push(...closed);
        if (why) { c.reason = why; continue; }
        const keep = `refs/heads/archive/${branch}`, had = localRefs(primary).get(`archive/${branch}`) ?? null;
        if (had && had !== tip) { c.reason = `archive/${branch} exists at ${short(had)}, not the observed tip ${short(tip)}; kept`; continue; }
        if (!had && git(primary, ['update-ref', '-m', 'osgk branch-cleanup: withdrawn change kept', keep, tip, '0'.repeat(40)], {soft: true}) === null) { c.reason = `archive/${branch} could not be created; kept`; continue; }
        if (localRefs(primary).get(`archive/${branch}`) !== tip) { c.reason = `archive/${branch} was not verified at ${short(tip)}; kept`; continue; }
        c.archive = `archive/${branch}`;
        // published mode: archive/<branch> is published and read back from each remote that holds the branch, and only then is the remote branch deleted; a failure stops before any deletion
        if (pub.length && !o.localOnly) {
          const rms = remotesOf(primary, o).filter(rm => pub.includes(`remote ${rm}`)); c.remote = [];
          let stopped = null;
          for (const rm of rms) { const w = publishWithdrawn(primary, rm, branch, tip); c.remote.push({remote: rm, result: w.ok ? 'published' : w.uncertain ? 'uncertain' : 'kept', reason: w.reason}); if (!w.ok) { stopped = w; break; } }
          if (stopped) { c.reason = `${stopped.reason}; kept locally and remotely`; if (stopped.uncertain) r.status = 'partial'; continue; }
        }
        // the removal boundary: every fact is observed again
        if ((localRefs(primary).get(branch) ?? null) !== tip || worktrees(primary).filter(t => t.branch === branch).length !== held.length) { c.reason = `facts changed before removal; archive/${branch} kept at ${short(tip)}`; continue; }
        try {
          if (held[0]) { git(primary, ['worktree', 'remove', held[0].path]); if (existsSync(held[0].path) || worktrees(primary).some(t => t.path === held[0].path)) throw new Error('worktree absence not verified'); c.worktreeRemoved = true; }
          if (worktrees(primary).some(t => t.branch === branch)) throw new Error('occupancy changed before ref deletion');
          git(primary, ['update-ref', '-d', `refs/heads/${branch}`, tip]);   // with force: the branch is unmerged; its tip is kept on archive/
          if (localRefs(primary).has(branch)) throw new Error('local absence not verified');
          Object.assign(c, {result: 'removed', reason: `removed on the owner's release (withdrawn change; tip kept on archive/${branch} at ${short(tip)}${o.localOnly ? '; local-only, nothing published' : ''})`});
        } catch (e) { Object.assign(c, {result: 'uncertain', reason: e.message.split('\n')[0]}); r.status = 'partial'; }
        continue;
      }
      if (held.length > 1) { c.reason = 'ambiguous worktree ownership'; continue; }
      if (!c.release) { c.reason = c.unanswered ?? (o.dryRun ? 'merged: remove on the owner\'s release' : 'no release names it: listed for the owner'); c.recommend = 'remove'; continue; }
      if (o.dryRun) { c.reason = 'inventory only'; continue; }
      // published mode: the remote copy goes first when its tip is in the remote default branch; an unreachable remote loses nothing
      if (!o.localOnly && /^change\//.test(branch)) {
        c.remote = remotesOf(primary, o).map(rm => deleteRemoteBranch(primary, rm, branch, def)).filter(x => x.result !== 'absent');
        if (c.remote.some(x => x.result === 'uncertain')) r.status = 'partial';
      }
      const closed = [];
      const why = held[0] ? worktreeGuard({primary, tree: held[0], trees, protectedPaths, drafts, sessions, me: o.me, target: /^change\//.test(branch) ? `change ${branch.slice(7)}` : null, closed}) : null;
      r.closed.push(...closed);
      if (why) { c.reason = why; continue; }
      // the removal boundary: every fact is observed again
      const now = worktrees(primary), tip2 = localRefs(primary).get(branch) ?? null;
      if (tip2 !== tip || !contains(primary, tip, git(primary, ['rev-parse', `refs/heads/${def}`]).trim()) || now.filter(t => t.branch === branch).length !== held.length) { c.reason = 'facts changed before removal'; continue; }
      try {
        if (held[0]) { git(primary, ['worktree', 'remove', held[0].path]); if (existsSync(held[0].path) || worktrees(primary).some(t => t.path === held[0].path)) throw new Error('worktree absence not verified'); c.worktreeRemoved = true; }
        if (worktrees(primary).some(t => t.branch === branch)) throw new Error('occupancy changed before ref deletion');
        git(primary, ['update-ref', '-d', `refs/heads/${branch}`, tip]);
        if (localRefs(primary).has(branch)) throw new Error('local absence not verified');
        Object.assign(c, {result: 'removed', reason: `removed on the ${c.release === 'operation' ? 'operation\'s own' : 'owner\'s'} release`});
      } catch (e) { Object.assign(c, {result: 'uncertain', reason: e.message.split('\n')[0]}); r.status = 'partial'; }
    }
    if (r.status !== 'partial') r.status = 'assessed';
    r.reason = o.dryRun ? 'inventory only; nothing removed' : 'cleanup assessed; a kept item is not permission to remove it';
    return r;
  } catch (e) { r.reason = e.message; return r; }
}
export function renderCleanup(r) {
  const out = [`branch-cleanup: ${r.status} (${r.mode}) · ${r.reason ?? ''}`];
  for (const c of r.candidates) out.push(`- ${c.branch} at ${short(c.tip)}${c.worktree ? ` · worktree ${c.worktree}` : ''}: ${c.result}, ${c.reason}${(c.remote ?? []).map(x => `; remote ${x.remote}: ${x.result}, ${x.reason}`).join('')}`);
  if (r.closed?.length) out.push(`closed sessions: ${r.closed.join(', ')}`);
  out.push(`local default: ${r.localDefault.status} (${r.localDefault.reason})`);
  return out.join('\n');
}
