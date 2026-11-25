// branch-cleanup (C6 design D5): v1's Git guards ported; the two releases (the operation's own, passed by `integrate`, and
// the owner's words naming a branch exactly) and the session guard rebuilt on K's session interface. Every git call runs
// with `-C <primary checkout>` except the read-only status of a worktree under assessment. The local-only path only: the
// remote copy and the published local default are task 10.1's (the publishing route). Node built-ins only.
import {existsSync, realpathSync} from 'node:fs';
import {resolve, sep, join} from 'node:path';
import {git, listDrafts, listAt} from './git-store.mjs';
import {findSessions, doClose} from '../session.mjs';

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

// The owner's release names a branch exactly: the branch name as a whole word of the owner's words.
export const ownerNames = (words, branch) => new RegExp(`(^|[\\s"'\`(,;])${branch.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}($|[\\s"'\`),;.:])`).test(String(words ?? ''));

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
// A withdrawn change (D5): the branch is change/<name> and the default holds the change at its archive location
// (openspec/changes/archive/<date>-<name>/). Returns that folder, or null.
function withdrawnOf(primary, branch, target) {
  const m = /^change\/([a-z0-9][a-z0-9.-]*)$/.exec(branch);
  if (!m) return null;
  const dirs = [...new Set(listAt(primary, target, 'openspec/changes/archive').map(p => p.split('/').slice(0, 4).join('/')))].filter(d => /^\d{4}-\d{2}-\d{2}-/.test(d.split('/')[3] ?? '') && d.split('/')[3].slice(11) === m[1]);
  return dirs.length === 1 ? dirs[0] : null;
}
// opts: {repo, localOnly, defaultBranch, integrationTip, operation: {branch} | null, ownerWords, eligiblePrefixes, dryRun,
// protectedPaths (the completing session's place), startup (false: do not also protect the command's own checkout), me (its
// reference), sessions}. Returns the result object.
export function cleanupBranches(o) {
  const r = {schema: SCHEMA, mode: o.dryRun ? 'inventory' : o.localOnly ? 'local-only' : 'published', status: 'stopped', defaultBranch: o.defaultBranch ?? null, defaultTip: null, candidates: [], closed: [], localDefault: {status: 'not-applicable', reason: o.dryRun ? 'inventory mode' : 'local-only: integrate moved the default'}, reason: null};
  try {
    const top = git(o.repo, ['rev-parse', '--show-toplevel']).trim(), all = worktrees(top), primary = real(all[0].path);
    const startup = (() => { try { return real(git(process.cwd(), ['rev-parse', '--show-toplevel']).trim()); } catch { return null; } })();
    // the command's own checkout is protected too, unless the caller names the session's place (o.startup false: change.complete's
    // archived route, D5 safeguard 4, protects the session's place from its session header, not where the command runs)
    const protectedPaths = [...(o.protectedPaths ?? []).map(real), ...(o.startup !== false && startup && startup !== primary ? [startup] : [])];
    if (!o.localOnly && !o.dryRun) throw new Error('publishing-not-built (stop): branch-cleanup\'s published mode (the remote copy and the local default) is not built: integrate\'s publishing path runs the cleanup local-only (C6 task 10.1); run with --local-only, or --dry-run for the inventory');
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
      c.release = o.operation?.branch === branch ? 'operation' : o.ownerWords && ownerNames(o.ownerWords, branch) ? 'owner' : null;
      if (!c.merged) {
        // the withdrawn-change branch (D5, task 10.2): an unmerged change/<name> on the owner's release, whose change exists at its
        // archive location on the default, is force-deleted only after archive/change/<name> is made and verified at its tip
        const w = c.release === 'owner' ? withdrawnOf(primary, branch, target) : null;
        if (c.release === 'owner' && !w) { c.reason = 'unmerged: the owner named it, but its change is not at its archive location on the default, so it is not withdrawn; kept'; continue; }
        if (!w) { c.reason = 'unmerged: listed, never removed'; continue; }
        c.withdrawn = w;
        // while a remote holds change/<name>, nothing is removed: publishing archive/change/<name> first is C7's (D5)
        const pub = publishedCopies(primary, branch);
        if (pub.length) { c.reason = `published-branch (stop): ${pub.join(', ')} ${pub.length === 1 ? 'holds' : 'hold'} ${branch}; publishing archive/${branch} before the remote copy is deleted is branch-cleanup's published mode, which is not built (C7). Nothing was removed; kept`; continue; }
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
      if (!c.release) { c.reason = o.dryRun ? 'merged: remove on the owner\'s release' : 'no release names it: listed for the owner'; c.recommend = 'remove'; continue; }
      if (o.dryRun) { c.reason = 'inventory only'; continue; }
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
  for (const c of r.candidates) out.push(`- ${c.branch} at ${short(c.tip)}${c.worktree ? ` · worktree ${c.worktree}` : ''}: ${c.result}, ${c.reason}`);
  if (r.closed?.length) out.push(`closed sessions: ${r.closed.join(', ')}`);
  out.push(`local default: ${r.localDefault.status} (${r.localDefault.reason})`);
  return out.join('\n');
}
