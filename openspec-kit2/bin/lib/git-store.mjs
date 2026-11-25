// Every Git call of the record layer (design D5): read a file or list a folder at a ref, resolve the default branch, find
// `change/*` branches, and (added by later tasks) the guarded commit and the publish with retry.
// Nothing here reads or changes a working tree, the index or HEAD. Git runs through execFileSync with an argument array,
// never a shell string, and GIT_TERMINAL_PROMPT=0. Node built-ins only.
import {execFileSync, spawnSync} from 'node:child_process';
import {readFileSync, readdirSync, statSync, existsSync, mkdtempSync, rmSync, realpathSync} from 'node:fs';
import {join, isAbsolute, relative} from 'node:path';
import {tmpdir} from 'node:os';

export class GitError extends Error {
  constructor(message, {args, status, stderr} = {}) { super(message); this.name = 'GitError'; this.args = args; this.status = status; this.stderr = stderr; }
}
// Runs `git -C repo …args`. Returns stdout (a string, or a Buffer with {raw: true}). On failure: null with {soft: true}, else a GitError.
export function git(repo, args, {input, env = {}, soft = false, raw = false} = {}) {
  try {
    return execFileSync('git', ['-C', repo, ...args], {input, env: {...process.env, GIT_TERMINAL_PROMPT: '0', ...env}, encoding: raw ? 'buffer' : 'utf8', stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 1 << 28});
  } catch (e) {
    if (soft) return null;
    const stderr = String(e.stderr ?? '').trim();
    throw new GitError(`git ${args.slice(0, 2).join(' ')} failed: ${stderr.split('\n')[0] || e.message}`, {args, status: e.status, stderr});
  }
}
export const ZERO = '0000000000000000000000000000000000000000';

// Resolves a ref to a commit id, or null.
export const revParse = (repo, ref) => git(repo, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], {soft: true})?.trim() || null;
export const isAncestor = (repo, a, b) => git(repo, ['merge-base', '--is-ancestor', a, b], {soft: true}) !== null;

// The file at ref:path, or null when the ref or the path does not exist.
export function readAt(repo, ref, path) {
  const out = git(repo, ['cat-file', 'blob', `${ref}:${path}`], {soft: true, raw: true});
  return out === null ? null : out.toString('utf8');
}
// The blob id of ref:path, or null.
export const blobAt = (repo, ref, path) => git(repo, ['rev-parse', '--verify', '--quiet', `${ref}:${path}`], {soft: true})?.trim() || null;
// Every file under dir at ref (paths from the repository root), or [].
export function listAt(repo, ref, dir) {
  const out = git(repo, ['ls-tree', '-r', '-z', '--name-only', ref, '--', dir], {soft: true});
  return out ? out.split('\0').filter(Boolean) : [];
}
// The immediate children (names) of dir at ref, or [].
export function childrenAt(repo, ref, dir) {
  const out = git(repo, ['ls-tree', '-z', '--name-only', ref, `${dir.replace(/\/*$/, '')}/`], {soft: true});
  return out ? out.split('\0').filter(Boolean).map(p => p.slice(dir.replace(/\/*$/, '').length + 1)) : [];
}

// The default branch (R2b D2.9): the caller's ref; else refs/remotes/<remote>/HEAD; else the branch the primary checkout has
// checked out, as session-ops.mjs takes it, unless that is a change/* branch or a detached HEAD. `defaultRefFrom` also names
// where the branch came from. Otherwise a refusal naming --default <ref>.
export function defaultRefFrom(repo, {defaultRef: given, remote = 'origin'} = {}) {
  if (given) { if (!revParse(repo, given)) throw new GitError(`default branch "${given}" does not resolve to a commit`); return {ref: given, from: '--default'}; }
  const head = git(repo, ['symbolic-ref', '--short', `refs/remotes/${remote}/HEAD`], {soft: true})?.trim();
  if (head && revParse(repo, head)) return {ref: head, from: `refs/remotes/${remote}/HEAD`};
  const primary = /^worktree (.+)$/m.exec(git(repo, ['worktree', 'list', '--porcelain'], {soft: true}) ?? '')?.[1];
  const b = primary ? git(primary, ['symbolic-ref', '--short', '-q', 'HEAD'], {soft: true})?.trim() : null;
  if (b && !b.startsWith('change/') && revParse(repo, `refs/heads/${b}`)) return {ref: b, from: `the primary checkout ${primary}`};
  const why = !primary ? 'no primary checkout was found' : !b ? `the primary checkout ${primary} has a detached HEAD` : b.startsWith('change/') ? `the primary checkout ${primary} is on the change branch ${b}` : `the primary checkout's branch ${b} has no commit`;
  throw new GitError(`default branch unknown (pass --default <ref>; refs/remotes/${remote}/HEAD is not set, and ${why})`);
}
export const defaultRef = (repo, opts) => defaultRefFrom(repo, opts).ref;

// The local and published tips of a branch, and which one a reader uses (design D5, "Which `ideas` tip is read").
// tip/ref/source: the local branch unless it is missing or a strict ancestor of the published one, then the published one.
// diverged: both exist, neither is an ancestor of the other; then the local one is read and `other` is the published tip.
export function branchTip(repo, branch, {remote = 'origin'} = {}) {
  const local = revParse(repo, `refs/heads/${branch}`), published = revParse(repo, `refs/remotes/${remote}/${branch}`);
  const r = {branch, local, published, tip: null, ref: null, source: null, diverged: false, other: null};
  if (local && published && local !== published) {
    if (isAncestor(repo, local, published)) Object.assign(r, {tip: published, ref: `refs/remotes/${remote}/${branch}`, source: 'published'});
    else if (isAncestor(repo, published, local)) Object.assign(r, {tip: local, ref: `refs/heads/${branch}`, source: 'local'});
    else Object.assign(r, {tip: local, ref: `refs/heads/${branch}`, source: 'local', diverged: true, other: published});
  } else if (local) Object.assign(r, {tip: local, ref: `refs/heads/${branch}`, source: 'local'});
  else if (published) Object.assign(r, {tip: published, ref: `refs/remotes/${remote}/${branch}`, source: 'published'});
  return r;
}

// The change branches, local and published, grouped by change name. `archive/` branches are not matched by these patterns.
// Each: {name, local, published, differ, merged}; merged: every existing tip is an ancestor of the default ref.
// Does not fetch: the caller decides when to fetch.
export function changeBranches(repo, opts = {}) {
  const {remote = 'origin'} = opts, def = defaultRef(repo, opts), byName = new Map();
  const out = git(repo, ['for-each-ref', '--format=%(refname) %(objectname)', 'refs/heads/change/', `refs/remotes/${remote}/change/`]);
  for (const line of out.split('\n').filter(Boolean)) {
    const [ref, sha] = line.split(' '), local = ref.startsWith('refs/heads/change/'), name = ref.slice(local ? 'refs/heads/change/'.length : `refs/remotes/${remote}/change/`.length);
    const c = byName.get(name) ?? {name, local: null, published: null};
    c[local ? 'local' : 'published'] = sha; byName.set(name, c);
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name)).map(c => ({...c, differ: !!(c.local && c.published && c.local !== c.published),
    merged: [c.local, c.published].filter(Boolean).every(t => isAncestor(repo, t, def))}));
}

// The archive branches, local and published, by change name (design D5): `archive/change/<name>`. D6 uses them only to derive
// `withdrawn`. Their records are never read. Each: {name, local, published}. Does not fetch.
export function archiveBranches(repo, {remote = 'origin'} = {}) {
  const byName = new Map(), out = git(repo, ['for-each-ref', '--format=%(refname) %(objectname)', 'refs/heads/archive/change/', `refs/remotes/${remote}/archive/change/`]);
  for (const line of out.split('\n').filter(Boolean)) {
    const [ref, sha] = line.split(' '), local = ref.startsWith('refs/heads/archive/change/'), name = ref.slice(local ? 'refs/heads/archive/change/'.length : `refs/remotes/${remote}/archive/change/`.length);
    const c = byName.get(name) ?? {name, local: null, published: null};
    c[local ? 'local' : 'published'] = sha; byName.set(name, c);
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

// A change's archive folder at the default ref (`openspec/changes/archive/<yyyy-mm-dd>-<name>`), or null.
export function archivedChange(repo, name, opts = {}) {
  const def = defaultRef(repo, opts), re = new RegExp(`^\\d{4}-\\d\\d-\\d\\d-${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);
  const hit = childrenAt(repo, def, 'openspec/changes/archive').find(d => re.test(d));
  return hit ? `openspec/changes/archive/${hit}` : null;
}
// A file of a change, read where the change lives: on its branch (local, published, or both when they differ), else in the
// archive at the default ref. Returns [{source, ref, tip, text}], possibly empty. source: 'local' | 'published' | 'archive'.
// A change folder on the default ref is not read: since P, an active change lives only on its branch. Does not fetch.
export function readChangeFile(repo, name, file, opts = {}) {
  const {remote = 'origin'} = opts, rel = `openspec/changes/${name}/${file}`, out = [];
  const b = changeBranches(repo, opts).find(c => c.name === name);
  if (b) {
    for (const [source, sha] of [['local', b.local], ['published', b.published]]) {
      if (!sha || (source === 'published' && b.local && !b.differ)) continue;
      const text = readAt(repo, sha, rel);
      if (text !== null) out.push({source, ref: source === 'local' ? `refs/heads/change/${name}` : `refs/remotes/${remote}/change/${name}`, tip: sha, text});
    }
    if (out.length) return out;
  }
  const def = defaultRef(repo, opts), tip = revParse(repo, def), arch = archivedChange(repo, name, opts), text = arch ? readAt(repo, def, `${arch}/${file}`) : null;
  return text !== null ? [{source: 'archive', ref: def, tip, text, path: arch}] : [];
}

// ---- drafts (design D5): uncommitted files under ideas/ and follow-ups/ in every registered worktree of this repository
// One line every caller prints so that nobody reads "no drafts" as "no drafts anywhere".
export const DRAFTS_LIMIT = "drafts: this host's registered worktrees were read; a draft on another host, or in a clone that is not a worktree of this repository, is not seen.";
const worktrees = repo => git(repo, ['worktree', 'list', '--porcelain']).split('\n\n').map(b => b.trim()).filter(Boolean).map(block => {
  const lines = block.split('\n'), field = k => lines.find(l => l === k || l.startsWith(`${k} `))?.slice(k.length + 1) ?? null;
  const branch = field('branch');
  return {path: field('worktree'), bare: lines.includes('bare'), prunable: lines.some(l => l === 'prunable' || l.startsWith('prunable ')), branch: branch ? branch.replace(/^refs\/heads\//, '') : lines.includes('detached') ? 'detached' : null};
});
const filesUnder = (top, dir, deep) => {   // file paths below top/dir, relative to top, with / separators; [] when the folder is missing
  const out = [], walk = rel => {
    let entries; try { entries = readdirSync(join(top, rel), {withFileTypes: true}); } catch (e) { if (e.code === 'ENOENT' || e.code === 'ENOTDIR') return; throw e; }
    for (const e of entries) { if (e.isDirectory()) { if (deep) walk(`${rel}/${e.name}`); } else if (e.isFile()) out.push(`${rel}/${e.name}`); }
  };
  walk(dir); return out;
};
// Finds the drafts not yet committed. Reads the working trees and the `ideas` tip; runs no Git command that writes.
// Returns {drafts: [{kind: 'idea'|'follow-up', path, checkout, branch, committed: 'new'|'changed', diverged?}], stale: [{kind, path, checkout, branch}], unreadable: [{checkout, reason}]}.
// A `changed` file whose content equals an earlier committed version of its path on the tip's history is a stale copy (CR1-1): already committed, so not a draft.
export function listDrafts({repo, remote = 'origin'}) {
  const t = branchTip(repo, 'ideas', {remote}), drafts = [], stale = [], unreadable = [];
  const earlier = (path, blob) => git(repo, ['log', '--format=%H', ...[t.tip, t.other].filter(Boolean), '--', `:(literal)${path}`], {soft: true})?.split('\n').filter(Boolean).some(c => blobAt(repo, c, path) === blob);
  for (const wt of worktrees(repo)) {
    if (wt.bare) continue;
    if (wt.prunable || !existsSync(wt.path)) { unreadable.push({checkout: wt.path, reason: 'the folder is missing or prunable'}); continue; }
    const found = [...filesUnder(wt.path, 'ideas', true).map(path => ({kind: 'idea', path})), ...filesUnder(wt.path, 'follow-ups', false).filter(p => p.endsWith('.md')).map(path => ({kind: 'follow-up', path}))];
    for (const f of found) {
      let blob;   // a file that disappears while it is read is reported as not readable, not as an error
      try { blob = git(wt.path, ['hash-object', '--no-filters', '--', join(wt.path, f.path)]).trim(); } catch { unreadable.push({checkout: wt.path, reason: `${f.path} disappeared or could not be read`}); continue; }
      const there = t.ref ? blobAt(repo, t.ref, f.path) : null;
      if (blob === there) continue;
      if (there !== null && earlier(f.path, blob)) { stale.push({...f, checkout: wt.path, branch: wt.branch}); continue; }
      drafts.push({...f, checkout: wt.path, branch: wt.branch, committed: there === null ? 'new' : 'changed', ...(t.diverged ? {diverged: true} : {})});
    }
  }
  return {drafts, stale, unreadable};
}
// The `ideas` files held uncommitted in the checkout `wt` (C6 D1): the namespace listDrafts reads (`ideas/`, `follow-ups/*.md`).
// They go onto `ideas` (or stay as drafts), never into the change branch's commit or its checked tree.
export function draftPaths(wt) {
  return git(wt, ['status', '--porcelain=v1', '-z', '--untracked-files=all', '--', 'ideas', 'follow-ups'], {soft: true})?.split('\0').filter(Boolean).map(l => l.slice(3))
    .filter(p => p.startsWith('ideas/') || /^follow-ups\/[^/]+\.md$/.test(p)) ?? [];
}
export const excludeSpecs = paths => paths.map(p => `:(exclude,literal)${p}`);

// ---- the guarded commit (design D5): B3's checkout-less method with the old-tip guard
export class ConflictError extends GitError {
  constructor(message, paths) { super(message); this.name = 'ConflictError'; this.paths = paths; }
}
const worktreeOf = (repo, branch) => {   // the worktree that has `branch` checked out, or null
  let path = null;
  for (const block of git(repo, ['worktree', 'list', '--porcelain']).split('\n\n')) {
    const lines = block.split('\n');
    if (lines.includes(`branch refs/heads/${branch}`)) path = lines.find(l => l.startsWith('worktree '))?.slice(9) ?? '?';
  }
  return path;
};
// The given paths that any commit in `from..to` touched (`from` null: every commit reachable from `to`). This is P's adopted rule
// (design D5, step 8): rebuild only when the new commits touch none of the paths. A file changed and then changed back still counts.
const touchedSince = (repo, from, to, paths) => {
  const hit = new Set(git(repo, ['log', '-z', '--format=', '--name-only', '--no-renames', from ? `${from}..${to}` : to, '--', ...paths.map(p => `:(literal)${p}`)]).split('\0').filter(Boolean));
  return paths.filter(p => hit.has(p));
};
// Commits the working-tree content of `paths` (relative to the repository root) to `branch` without a checkout.
// Returns {commit, parent, attempts, unchanged}. Throws ConflictError when another session wrote the same path, GitError otherwise.
// beforeUpdate({attempt, old, repo}) runs after the commit object exists and before the ref moves (the check moves the tip with it).
export function commitFiles({repo, branch, paths, message, remote = 'origin', tries = 3, beforeUpdate}) {
  if (!paths?.length) throw new GitError('commitFiles: no paths');
  const top = git(repo, ['rev-parse', '--show-toplevel']).trim(), rels = paths.map(p => isAbsolute(p) ? relative(top, p) : p);
  const wt = worktreeOf(repo, branch);
  if (wt) throw new GitError(`branch "${branch}" is checked out in the worktree ${wt}; updating its ref would leave that worktree's index out of step`);
  for (const p of rels) if (!existsSync(join(top, p))) throw new GitError(`${p}: not in the working tree`);
  const dir = mkdtempSync(join(tmpdir(), 'commit-files-')), idx = join(dir, 'index');
  try {
    for (let attempt = 1; attempt <= tries; attempt++) {
      const t = branchTip(repo, branch, {remote}), old = t.tip, expected = t.local ?? ZERO;
      const blobs = rels.map(p => git(repo, ['hash-object', '-w', '--no-filters', '--', join(top, p)]).trim());
      const env = {GIT_INDEX_FILE: idx};
      rmSync(idx, {force: true});
      git(repo, old ? ['read-tree', old] : ['read-tree', '--empty'], {env});
      rels.forEach((p, i) => git(repo, ['update-index', '--add', '--cacheinfo', `100644,${blobs[i]},${p}`], {env}));
      const tree = git(repo, ['write-tree'], {env}).trim();
      if (old && tree === git(repo, ['rev-parse', `${old}^{tree}`]).trim()) return {commit: old, parent: old, attempts: attempt, unchanged: true};
      const commit = git(repo, ['commit-tree', tree, ...(old ? ['-p', old] : []), '-F', '-'], {input: message}).trim();
      beforeUpdate?.({attempt, old, repo});
      if (git(repo, ['update-ref', `refs/heads/${branch}`, commit, expected], {soft: true}) !== null) return {commit, parent: old, attempts: attempt, unchanged: false};
      const clash = touchedSince(repo, old, branchTip(repo, branch, {remote}).tip, rels);
      if (clash.length) throw new ConflictError(`another session changed ${clash.join(', ')} on "${branch}" since it was read; nothing was committed and the drafts are unchanged`, clash);
    }
    throw new GitError(`"${branch}" moved on each of ${tries} attempts; nothing was committed and the drafts are unchanged`);
  } finally { rmSync(dir, {recursive: true, force: true}); }
}

// ---- the publish with retry (design D5): never forced; retried only on a [rejected] fetch-first or non-fast-forward line
// Reads `git push --porcelain` (stable machine output) with LC_ALL=C. Returns {pushed, attempts, rebuilt}.
// beforePush({repo, remote, branch}) runs before each `git push` (the check uses it to refuse a remote outside its temporary folder).
const pushLine = out => {   // the status line of the pushed ref: {flag, summary}
  const l = out.split('\n').find(x => /^[ +\-*=!]\t[^\t]*:[^\t]*\t/.test(x));
  if (!l) return null;
  const [flag, , ...rest] = l.split('\t');
  return {flag, summary: rest.join('\t')};
};
const commitParts = (repo, c) => {   // exact message, author name, email and date of a commit
  const raw = git(repo, ['cat-file', 'commit', c]), at = raw.indexOf('\n\n');
  const [name, email, date] = git(repo, ['show', '-s', '--format=%an%x00%ae%x00%ad', '--date=raw', c]).trim().split('\0');
  return {message: at < 0 ? '' : raw.slice(at + 2), name, email, date};
};
const changedPaths = (repo, c) => {   // [{path, mode, blob, status}] for one commit against its first parent (root commits against nothing)
  const out = git(repo, ['diff-tree', '-r', '-z', '--no-commit-id', '--no-renames', '--root', c]).split('\0').filter(Boolean), r = [];
  for (let i = 0; i < out.length; i += 2) { const m = out[i].match(/^:(\d+) (\d+) ([0-9a-f]+) ([0-9a-f]+) ([A-Z])/); r.push({path: out[i + 1], mode: m[2], blob: m[4], status: m[5]}); }
  return r;
};
export function publishBranch({repo, remote, branch = 'ideas', tries = 3, beforePush}) {
  if (!remote) throw new GitError('publishBranch: a remote name is required');
  if (!revParse(repo, `refs/heads/${branch}`)) throw new GitError(`no local branch "${branch}" to publish`);
  const dir = mkdtempSync(join(tmpdir(), 'publish-')), idx = join(dir, 'index'), env = {GIT_INDEX_FILE: idx};
  let rebuilt = 0;
  try {
    for (let attempt = 1; attempt <= tries; attempt++) {
      beforePush?.({repo, remote, branch});
      const r = spawnSync('git', ['-C', repo, 'push', '--porcelain', remote, `refs/heads/${branch}:refs/heads/${branch}`], {encoding: 'utf8', env: {...process.env, GIT_TERMINAL_PROMPT: '0', LC_ALL: 'C'}});
      const line = pushLine(r.stdout ?? '');
      if (r.status === 0 && line && ' *='.includes(line.flag)) return {pushed: true, attempts: attempt, rebuilt};
      const fetchFirst = line?.flag === '!' && /^\[rejected\] \((fetch first|non-fast-forward)\)/.test(line.summary);
      if (!fetchFirst) throw new GitError(`push of "${branch}" to ${remote} failed and is not retried: ${(line ? line.summary : (r.stderr ?? '').trim().split('\n').pop() || 'no status line')}`);
      git(repo, ['fetch', '-q', remote, `+refs/heads/${branch}:refs/remotes/${remote}/${branch}`]);
      const remoteRef = `refs/remotes/${remote}/${branch}`, theirs = revParse(repo, remoteRef), mine = revParse(repo, `refs/heads/${branch}`);
      if (git(repo, ['rev-list', '--merges', `${theirs}..${mine}`]).trim()) throw new GitError(`"${branch}" has merge commits the remote lacks; they are not rebuilt`);
      const base = git(repo, ['merge-base', theirs, mine], {soft: true})?.trim() || null;
      let tip = theirs;
      for (const c of git(repo, ['rev-list', '--reverse', `${theirs}..${mine}`]).trim().split('\n').filter(Boolean)) {
        const paths = changedPaths(repo, c);
        // a path conflicts when any remote commit since the merge base touched it (every commit reachable from the remote tip when there is no merge base)
        const clash = touchedSince(repo, base, theirs, paths.map(p => p.path));
        if (clash.length) throw new ConflictError(`${clash.join(', ')} changed on ${remote}/${branch} and in local commit ${c.slice(0, 9)}; nothing was published and the local commits are unchanged`, clash);
        rmSync(idx, {force: true});
        git(repo, ['read-tree', tip], {env});
        for (const p of paths) git(repo, p.status === 'D' ? ['update-index', '--force-remove', '--', p.path] : ['update-index', '--add', '--cacheinfo', `${p.mode},${p.blob},${p.path}`], {env});
        const tree = git(repo, ['write-tree'], {env}).trim();
        if (tree === git(repo, ['rev-parse', `${tip}^{tree}`]).trim()) continue;
        const a = commitParts(repo, c);
        tip = git(repo, ['commit-tree', tree, '-p', tip, '-F', '-'], {input: a.message, env: {GIT_AUTHOR_NAME: a.name, GIT_AUTHOR_EMAIL: a.email, GIT_AUTHOR_DATE: a.date}}).trim();
        rebuilt++;
      }
      // Move the local branch to the rebuilt tip, guarded by the value read above; if it moved meanwhile, go round again.
      if (git(repo, ['update-ref', `refs/heads/${branch}`, tip, mine], {soft: true}) === null) continue;
    }
    throw new GitError(`could not publish "${branch}" in ${tries} attempts; the local commits stay on the local branch`);
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
