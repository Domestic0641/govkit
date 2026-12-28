// Every Git call of the record layer: read a file or list a folder at a ref, resolve the default branch, and the guarded
// commit. Nothing here reads or changes a working tree, the index or HEAD. Git runs through
// execFileSync with an argument array, never a shell string, and GIT_TERMINAL_PROMPT=0. Node built-ins only.
import {execFileSync} from 'node:child_process';
import {mkdtempSync, rmSync, realpathSync} from 'node:fs';
import {join, isAbsolute, resolve, relative, sep} from 'node:path';
import {tmpdir} from 'node:os';
import {locateBlock} from './install-core.mjs';
import {within} from './paths.mjs';
import {resolveArtifactAt} from './change-artifact.mjs';

export class GitError extends Error {
  constructor(message, {args, status, stderr} = {}) { super(message); this.name = 'GitError'; this.args = args; this.status = status; this.stderr = stderr; }
}
// One command's reads. A command (`inCommand`) holds a memo of the read-only questions it asks Git, so the same question costs one
// process. The memo belongs to that one call: it is made when the outermost command starts and dropped when it returns (a nested
// command shares it). Any call through `git()` that is not on the read-only list below empties it, so a commit, a ref update, a
// worktree, a merge, a checkout or a config write is seen by the next read. A place that changes the repository by another route
// (a child process, a hook, a wait for another process) calls `readsChanged()`. Outside a command nothing is kept in the memo.
// Answers that depend only on a full object id (40-64 hex chars) are kept for the process, by repository, in `immutable` (up to 5,000
// entries, then dropped and started again): `rev-parse`, `cat-file` (not `--batch`) and `ls-tree` for a full id alone or with
// `^{tree}`, `^{commit}` or `:<path>`, and `mktree` by its input. "Not found" (`null` with `{soft: true}`) is kept there only for a
// path in a commit or tree that an earlier answer showed to exist in that same repository. A Buffer is always given out as a copy.
// THE RULE: anything that changes the repository outside `git()` calls `readsChanged()` (the push, the fetch, the project check, the
// launcher, a child kit, the lock wait). Code not yet wrapped in a command (install, sweep, release) must call it once it is wrapped.
// Questions asked by a ref name (`log`, `rev-list`, `merge-base`, `rev-parse` of a name) are kept in the memo only, although the ref
// may move; a caller that must see one commit throughout resolves the name to an id once and asks Git by that id (complete.mjs, acceptedRun).
const FULL_ID = /^[0-9a-f]{40,64}$/;
const OBJECT_SPEC = /^([0-9a-f]{40,64})(?:(\^{tree}|\^{commit})|:([\s\S]*))?$/;
const IMMUTABLE_MAX = 5000;
const immutable = new Map();
const seenObjects = new Set(); // `<repo>\0<full id>`
const markSeen = (repo, id) => { if (FULL_ID.test(id ?? '')) seenObjects.add(`${repo}\0${id}`); };
const keepImmutable = (key, value) => {
  if (immutable.size >= IMMUTABLE_MAX) { immutable.clear(); seenObjects.clear(); }
  immutable.set(key, value);
};
const SPEC_OF = {
  'rev-parse': ([, ...rest]) => {
    const pos = rest.filter(x => !x.startsWith('-'));
    return pos.length === 1 && rest.every(x => x === pos[0] || ['--verify', '--quiet', '-q'].includes(x)) ? pos[0] : null;
  },
  'cat-file': a => (a.length === 3 && !a[1].startsWith('--batch') ? a[2] : null),
  'ls-tree': a => (a.includes('--') ? a.slice(1, a.indexOf('--')) : a.slice(1)).find(x => !x.startsWith('-')) ?? null,
};
function objectSpec(a) {
  if (a[0] === 'mktree') return {id: null, hasPath: false};
  const m = OBJECT_SPEC.exec(SPEC_OF[a[0]]?.(a) ?? '');
  return m ? {id: m[1], hasPath: m[3] !== undefined} : null;
}
let memo = null;
// `fn` as a command of its own. A module exports the result under the name of `fn`; its own calls of `fn` share the command they run in.
export const asCommand = fn => (...a) => inCommand(() => fn(...a));
export function inCommand(fn) {
  if (memo) return fn();
  memo = new Map();
  try { return fn(); } finally { memo = null; }
}
export const readsChanged = () => memo?.clear();
// Only questions about commits, refs and the worktree list are kept: never the index or the files of a working tree.
const askOnly = a => {
  switch (a[0]) {
    case 'rev-parse': case 'cat-file': case 'ls-tree': case 'for-each-ref': case 'show-ref': case 'merge-base': case 'log': case 'rev-list': case 'show': case 'diff-tree': return true;
    case 'symbolic-ref': return a.slice(1).filter(x => !x.startsWith('-')).length === 1 && !a.some(x => x === '-d' || x === '--delete' || x === '-m');
    case 'remote': return a.length === 1;
    case 'worktree': return a[1] === 'list';
    default: return false;
  }
};
// Read the working tree or the index and change no ref, no HEAD, no worktree and no config: they leave the memo as it is.
const looksOnly = a => ['diff', 'status', 'ls-files', 'ls-remote', 'check-ignore'].includes(a[0]);
// Only add objects (a new object changes no ref and no answer about an existing one); they drop the answers "not found".
const addsObjects = (a, env) => ['hash-object', 'mktree', 'write-tree', 'commit-tree'].includes(a[0]) || (['read-tree', 'update-index'].includes(a[0]) && !!env.GIT_INDEX_FILE);
const afterCall = (a, env) => {
  if (!memo || looksOnly(a)) return;
  if (addsObjects(a, env)) { for (const [k, v] of memo) if (v === null) memo.delete(k); } else memo.clear();
};
// Runs `git -C repo …args`. Returns stdout (a string, or a Buffer with {raw: true}). On failure: null with {soft: true}, else a GitError.
export function git(repo, args, {input, env = {}, soft = false, raw = false} = {}) {
  const asks = askOnly(args), keep = memo && asks && input === undefined;
  const spec = objectSpec(args), perm = spec !== null && (args[0] === 'mktree' ? input !== undefined : input === undefined);
  const key = keep || perm ? `${repo}\0${raw}\0${soft}\0${JSON.stringify(env)}\0${args.join('\0')}` : null, permKey = perm ? `${key}\0${input ?? ''}` : null;
  if (perm && immutable.has(permKey)) { const v = immutable.get(permKey); return raw && v !== null ? Buffer.from(v) : v; }
  if (!asks) afterCall(args, env);
  if (keep && memo.has(key)) { const v = memo.get(key); return raw && v !== null ? Buffer.from(v) : v; }
  try {
    const out = execFileSync('git', ['-C', repo, ...args], {input, env: {...process.env, GIT_TERMINAL_PROMPT: '0', ...env}, ...(raw ? {} : {encoding: 'utf8'}), stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 1 << 28});
    const echoed = args[0] === 'rev-parse' && args.includes(String(out).trim());   // a bare full id comes back whether or not its object exists
    if (!echoed) for (const id of [spec?.id, ['rev-parse', 'mktree'].includes(args[0]) ? String(out).trim() : null]) markSeen(repo, id);
    if (perm) keepImmutable(permKey, out);
    if (keep) memo.set(key, out);
    return raw ? Buffer.from(out) : out;
  } catch (e) {
    if (soft) {
      if (perm && spec.hasPath && seenObjects.has(`${repo}\0${spec.id}`)) keepImmutable(permKey, null);
      if (keep) memo.set(key, null);
      return null;
    }
    const stderr = String(e.stderr ?? '').trim();
    throw new GitError(`git ${args.slice(0, 2).join(' ')} failed: ${stderr.split('\n')[0] || e.message}`, {args, status: e.status, stderr});
  }
}
// The tree at a tree-ish as the change's own code: in a project with an install record (govkit/install.json), without the kit's files the record
// names, the record, the launcher (bin/govkit) and the kit's rules block in AGENTS.md, so that an update of the kit changes none of it. Without a
// record it is the tree itself, whole.
export function codeTree(repo, ref) {
  const whole = () => git(repo, ['rev-parse', `${ref}^{tree}`]).trim();
  let rec;
  try { rec = JSON.parse(git(repo, ['cat-file', 'blob', `${ref}:govkit/install.json`], {soft: true}) ?? ''); } catch { return whole(); }
  if (!rec || typeof rec.files !== 'object' || !rec.files) return whole();
  const dir = mkdtempSync(join(tmpdir(), 'code-tree-')), env = {GIT_INDEX_FILE: join(dir, 'index')};
  try {
    git(repo, ['read-tree', ref], {env});
    const gone = [...Object.keys(rec.files), 'govkit/install.json', 'bin/govkit'];
    git(repo, ['update-index', '--force-remove', '-z', '--stdin'], {env, input: gone.map(p => `${p}\0`).join('')});
    const agents = git(repo, ['cat-file', 'blob', `${ref}:AGENTS.md`], {soft: true});
    if (agents !== null) {
      const at = locateBlock(agents);
      if (at.start !== undefined) {
        let after = agents.slice(at.end);
        if (at.start === 0 && after.startsWith('\n')) after = after.slice(1);   // the blank line the install put under the block
        const text = agents.slice(0, at.start) + after;
        if (!text.trim()) git(repo, ['update-index', '--force-remove', '--', 'AGENTS.md'], {env});
        else git(repo, ['update-index', '--add', '--cacheinfo', `100644,${git(repo, ['hash-object', '-w', '--no-filters', '--stdin'], {input: text}).trim()},AGENTS.md`], {env});
      }
    }
    return git(repo, ['write-tree'], {env}).trim();
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
// An id of the code at a tree-ish: its code tree (codeTree) without the plan's own folder (`plans/<name>`), so that it does not change when only the plan's records do.
export function codeId(repo, name, ref) {
  const tree0 = codeTree(repo, ref);
  const rows = tree => (git(repo, ['ls-tree', '-z', tree]) ?? '').split('\0').filter(Boolean), file = r => r.slice(r.indexOf('\t') + 1);
  const make = rs => git(repo, ['mktree', '-z'], {input: rs.map(r => `${r}\0`).join('')}).trim();
  const root = rows(tree0), plans = root.find(r => file(r) === 'plans' && r.split(/\s/)[1] === 'tree');
  if (!plans) return tree0;
  const kept = rows(plans.split(/\s/)[2]).filter(r => file(r) !== name);
  return make([...root.filter(r => r !== plans), ...(kept.length ? [`040000 tree ${make(kept)}\tplans`] : [])]);
}
const ZERO = '0000000000000000000000000000000000000000';

// `git rev-parse --git-common-dir`, as a real absolute path; undefined when `repo` is not in a repository.
export function commonDir(repo) {
  const out = git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir'], {soft: true})?.trim();
  try { return out ? realpathSync(out) : undefined; } catch { return undefined; }
}
// The commit a ref name or HEAD points to, or null.
export function commitOf(repo, ref) {
  return git(repo, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], {soft: true})?.trim() || null;
}
// Resolves a ref to a commit id, or null.
export const revParse = commitOf;
// The branch the remote's HEAD names, as `origin/main` (`git symbolic-ref --short refs/remotes/<remote>/HEAD`), or null.
export function remoteHead(repo, remote) {
  return git(repo, ['symbolic-ref', '--short', `refs/remotes/${remote}/HEAD`], {soft: true})?.trim() || null;
}
// The worktrees [{path, branch}], the main checkout first ([] when Git cannot list them with `soft`).
export function worktreesOf(repo, {soft = true} = {}) {
  const out = git(repo, ['worktree', 'list', '--porcelain'], {soft}) ?? '';
  return out.split('\n\n').filter(Boolean).map(b => ({path: /^worktree (.+)$/m.exec(b)?.[1], branch: /^branch refs\/heads\/(.+)$/m.exec(b)?.[1] ?? null})).filter(w => w.path);
}
// The branch HEAD names in a checkout (`git symbolic-ref --short -q HEAD`), or null when detached.
export function branchNow(repo) {
  return git(repo, ['symbolic-ref', '--short', '-q', 'HEAD'], {soft: true})?.trim() || null;
}

// The file at ref:path, or null when the ref or the path does not exist.
export function readAt(repo, ref, path) {
  const out = git(repo, ['cat-file', 'blob', `${ref}:${path}`], {soft: true, raw: true});
  return out === null ? null : out.toString('utf8');
}

// Parses `git cat-file --batch` output for requested `[{path, oid}]`; throws unless every blob is returned whole with its expected id.
export function blobTexts(buf, items) {
  const out = new Map();
  if (!items.length) return out;
  if (!buf) throw new GitError(`cat-file returned no output for ${items[0].path}`);
  for (let i = 0, off = 0; i < items.length; i++) {
    const {path, oid} = items[i];
    const nl = buf.indexOf(10, off);
    if (nl < 0) throw new GitError(`truncated cat-file header for ${path}`);
    const head = buf.subarray(off, nl).toString('utf8');
    const m = /^([0-9a-f]+) blob (\d+)$/.exec(head);
    if (!m) throw new GitError(`unexpected cat-file header for ${path}: ${head}`);
    if (m[1] !== oid) throw new GitError(`cat-file returned ${m[1]} for ${path}, expected ${oid}`);
    const len = Number(m[2]); off = nl + 1;
    if (off + len > buf.length) throw new GitError(`truncated cat-file body for ${path} (expected ${len} bytes, got ${buf.length - off})`);
    if (off + len >= buf.length || buf[off + len] !== 10) throw new GitError(`missing trailing newline after cat-file body for ${path}`);
    out.set(path, buf.subarray(off, off + len).toString('utf8'));
    off += len + 1;
  }
  return out;
}

// Longest common folder prefix shared by `paths` ('' when any path is at root or they share no folder).
function commonDirOf(paths) {
  const parts = paths.map(p => p.split('/').slice(0, -1));
  let prefix = parts[0];
  for (let i = 1; i < parts.length && prefix.length; i++) {
    let j = 0;
    while (j < prefix.length && j < parts[i].length && prefix[j] === parts[i][j]) j++;
    prefix = prefix.slice(0, j);
  }
  return prefix.join('/');
}

// Parses `git ls-tree -r -z` output into Map<path, {type, oid}>; throws on missing NUL terminators or malformed/partial rows.
export function treeEntries(out) {
  const map = new Map();
  if (!out) return map;
  if (!out.endsWith('\0')) throw new GitError('truncated ls-tree output: missing trailing NUL terminator');
  for (const row of out.slice(0, -1).split('\0')) {
    const m = /^([0-7]+) (blob|tree|commit) ([0-9a-f]{40}|[0-9a-f]{64})\t([\s\S]+)$/.exec(row);
    if (!m) throw new GitError(`malformed ls-tree row: ${row}`);
    map.set(m[4], {type: m[2], oid: m[3]});
  }
  return map;
}

// Every entry under `dir` at `ref` as Map<path, {type, oid}>; returns an empty map only when `ref` does not resolve (or is unborn), else throws.
export function listEntriesAt(repo, ref, dir = '') {
  const clean = dir.replace(/\/+$/, '');
  const args = ['ls-tree', '-r', '-z', ref, ...(clean && clean !== '.' ? ['--', `:(literal)${clean}`] : [])];
  let out;
  try { out = git(repo, args); } catch (e) {
    try {
      git(repo, ['rev-parse', '--verify', '--quiet', ref]);
    } catch (re) {
      if (re instanceof GitError && re.status === 1 && !re.stderr) return new Map();
      throw re;
    }
    throw e;
  }
  return treeEntries(out);
}

// Reads the listed blobs in `paths` by object id in one `cat-file --batch` call; leaves out paths absent from `entries` or non-blobs.
export function readListed(repo, entries, paths) {
  const want = [...new Set(paths.filter(Boolean))];
  const items = [];
  for (const path of want) {
    const e = entries.get(path);
    if (e && e.type === 'blob') items.push({path, oid: e.oid});
  }
  if (!items.length) return new Map();
  const buf = git(repo, ['cat-file', '--batch'], {input: items.map(x => `${x.oid}\n`).join(''), raw: true});
  return blobTexts(buf, items);
}

// The files at ref:path for many paths: one shared tree listing, then one `cat-file --batch` call by object id.
// Takes blobs only (no submodules), leaves out paths absent from the listing, and throws unless every listed blob is returned whole.
export function readMany(repo, ref, paths) {
  const want = [...new Set(paths.filter(Boolean))];
  if (!want.length) return new Map();
  return readListed(repo, listEntriesAt(repo, ref, commonDirOf(want)), want);
}

// Every file under dir at ref (paths from the repository root), or [] when the ref does not resolve.
export function listAt(repo, ref, dir) {
  return [...listEntriesAt(repo, ref, dir).keys()];
}

// The default branch (R2b D2.9): the caller's ref; else refs/remotes/<remote>/HEAD; else the branch the primary checkout has
// checked out, unless that is a change/* branch or a detached HEAD. Otherwise a refusal naming --default <ref>.
// The default ref, its source and its commit. Resolved once per call site: the commit comes from the check the resolution
// already makes, so a caller that needs it does not spend a second process on it.
export function defaultResolution(repo, {defaultRef: given, remote = 'origin'} = {}) {
  if (given) { const commit = revParse(repo, given); if (!commit) throw new GitError(`default branch "${given}" does not resolve to a commit`); return {ref: given, from: '--default', commit}; }
  const head = remoteHead(repo, remote);
  const headCommit = head ? (revParse(repo, `refs/remotes/${head}`) || revParse(repo, head)) : null;   // the full name first: a local branch may be spelled like the remote one
  if (head && headCommit) return {ref: head, from: `refs/remotes/${remote}/HEAD`, commit: headCommit};
  const primary = worktreesOf(repo, {soft: false})[0]?.path;
  const b = primary ? branchNow(primary) : null;
  const commit = b ? revParse(repo, `refs/heads/${b}`) : null;
  if (b && !b.startsWith('change/') && commit) return {ref: b, from: `the primary checkout ${primary}`, commit};
  const why = !primary ? 'no primary checkout was found' : !b ? `the primary checkout ${primary} has a detached HEAD` : b.startsWith('change/') ? `the primary checkout ${primary} is on the change branch ${b}` : `the primary checkout's branch ${b} has no commit`;
  throw new GitError(`default branch unknown (pass --default <ref>; refs/remotes/${remote}/HEAD is not set, and ${why})`);
}
export const defaultRef = (repo, opts) => defaultResolution(repo, opts).ref;

// The local default branch name for `ref`: strips refs/heads/ and any `<remote>/` prefix when that local branch exists.
export function localDefaultName(repo, ref) {
  let name = String(ref).replace(/^refs\/heads\//, '');
  for (const r of (git(repo, ['remote'], {soft: true}) ?? '').split('\n').filter(Boolean))
    if (name.startsWith(`${r}/`) && commitOf(repo, `refs/heads/${name.slice(r.length + 1)}`)) name = name.slice(r.length + 1);
  return name;
}

// The local and published tips of a branch, and which one a reader uses.
// tip/ref/source: the local branch unless it is missing or a strict ancestor of the published one, then the published one.
// diverged: both exist, neither is an ancestor of the other; then the local one is read and `other` is the published tip.
export function branchTip(repo, branch, {remote = 'origin'} = {}) {
  const refs = [`refs/heads/${branch}`, ...(remote ? [`refs/remotes/${remote}/${branch}`] : [])];
  const out = git(repo, ['for-each-ref', '--format=%(refname) %(objectname)', ...refs], {soft: true}) ?? '';
  const t = new Map(out.split('\n').filter(Boolean).map(l => l.split(' ')));
  const local = t.get(`refs/heads/${branch}`) ?? null, published = remote ? (t.get(`refs/remotes/${remote}/${branch}`) ?? null) : null;
  const r = {branch, local, published, tip: null, ref: null, source: null, diverged: false, other: null};
  if (local && published && local !== published) {
    // One `merge-base` answers both ancestry tests: when the merge base is one of the two tips, the other one is its descendant,
    // so the tip that is the merge base is the older one.
    const base = git(repo, ['merge-base', local, published], {soft: true})?.trim() || null;
    if (base === local) Object.assign(r, {tip: published, ref: `refs/remotes/${remote}/${branch}`, source: 'published'});
    else if (base === published) Object.assign(r, {tip: local, ref: `refs/heads/${branch}`, source: 'local'});
    else Object.assign(r, {tip: local, ref: `refs/heads/${branch}`, source: 'local', diverged: true, other: published});
  } else if (local) Object.assign(r, {tip: local, ref: `refs/heads/${branch}`, source: 'local'});
  else if (published) Object.assign(r, {tip: published, ref: `refs/remotes/${remote}/${branch}`, source: 'published'});
  return r;
}

// ---- the guarded commit: B3's checkout-less method with the old-tip guard
export class ConflictError extends GitError {
  constructor(message, paths) { super(message); this.name = 'ConflictError'; this.paths = paths; }
}
const worktreeOf = (repo, branch) => worktreesOf(repo, {soft: false}).findLast(w => w.branch === branch)?.path ?? null;   // the worktree that has `branch` checked out, or null
// The given paths that any commit in `from..to` touched (`from` null: every commit reachable from `to`). This is P's adopted rule
//: rebuild only when the new commits touch none of the paths. A file changed and then changed back still counts.
function touchedSince(repo, from, to, paths) {
  const hit = new Set(git(repo, ['log', '-z', '--format=', '--name-only', '--no-renames', from ? `${from}..${to}` : to, '--', ...paths.map(p => `:(literal)${p}`)]).split('\0').filter(Boolean));
  return paths.filter(p => hit.has(p));
}
// Commits `files` ({path, content}: path relative to the repository root, content a string or null to delete) to `branch` without a checkout.
// Returns {commit, parent, attempts, unchanged}. Throws ConflictError when another session wrote the same path, GitError otherwise.
// beforeUpdate({attempt, old, repo}) runs after the commit object exists and before the ref moves (the check moves the tip with it).
export function commitFiles({repo, branch, files, message, remote = 'origin', tries = 3, beforeUpdate}) {
  if (!files?.length) throw new GitError('commitFiles: no files');
  for (const f of files) if (typeof f?.path !== 'string' || !f.path || isAbsolute(f.path) || !(typeof f.content === 'string' || f.content === null)) throw new GitError(`commitFiles: each file needs a relative path and a string or null content (got ${JSON.stringify(f?.path)})`);
  const rels = files.map(f => f.path);
  const wt = worktreeOf(repo, branch);
  if (wt) throw new GitError(`branch "${branch}" is checked out in the worktree ${wt}; updating its ref would leave that worktree's index out of step`);
  const dir = mkdtempSync(join(tmpdir(), 'commit-files-')), idx = join(dir, 'index');
  try {
    for (let attempt = 1; attempt <= tries; attempt++) {
      const t = branchTip(repo, branch, {remote}), old = t.tip, expected = t.local ?? ZERO;
      if (!old && files.every(f => f.content === null)) throw new GitError('commitFiles: nothing to delete: the branch does not exist');
      const blobs = files.map(f => f.content === null ? null : git(repo, ['hash-object', '-w', '--no-filters', '--stdin'], {input: f.content}).trim());
      const env = {GIT_INDEX_FILE: idx};
      rmSync(idx, {force: true});
      git(repo, old ? ['read-tree', old] : ['read-tree', '--empty'], {env});
      files.forEach((f, i) => git(repo, f.content === null ? ['update-index', '--force-remove', '--', f.path] : ['update-index', '--add', '--cacheinfo', `100644,${blobs[i]},${f.path}`], {env}));
      const tree = git(repo, ['write-tree'], {env}).trim();
      if (old && tree === git(repo, ['rev-parse', `${old}^{tree}`]).trim()) return {commit: old, parent: old, attempts: attempt, unchanged: true};
      const commit = git(repo, ['commit-tree', tree, ...(old ? ['-p', old] : []), '-F', '-'], {input: message}).trim();
      beforeUpdate?.({attempt, old, repo}); readsChanged();
      if (git(repo, ['update-ref', `refs/heads/${branch}`, commit, expected], {soft: true}) !== null) return {commit, parent: old, attempts: attempt, unchanged: false};
      const clash = touchedSince(repo, old, branchTip(repo, branch, {remote}).tip, rels);
      if (clash.length) throw new ConflictError(`another session changed ${clash.join(', ')} on "${branch}" since it was read; nothing was committed`, clash);
    }
    throw new GitError(`"${branch}" moved on each of ${tries} attempts; nothing was committed`);
  } finally { rmSync(dir, {recursive: true, force: true}); }
}

// ---- caller origin classification (distinguishing primary checkout, active worktree, retired child and ambiguous origins)
const PLAN_NAME = /^[a-z0-9][a-z0-9-]*$/;
const normPath = p => p ? resolve(p) : '';
export const realOrResolve = p => { if (!p) return ''; try { return realpathSync(p); } catch { return resolve(p); } };

// Pure classification of a caller's actual origin from its cwd, Git top, primary checkout, branch and registered worktrees.
export function classifyCallerOrigin({cwd, top, primary, branch = null, worktrees = [], worktreeRel = '.govkit/worktrees'}) {
  const c = normPath(cwd), t = normPath(top), p = normPath(primary || top);
  if (!c || !t || !p) return {kind: 'ambiguous', reason: 'missing-path', cwd: c, top: t, primary: p};
  const wtBase = resolve(p, worktreeRel);
  const wts = (worktrees ?? []).map(w => ({path: normPath(w.path), branch: w.branch ?? null}));

  if (within(c, wtBase)) {
    const rel = relative(wtBase, c);
    if (!rel) return {kind: 'ambiguous', reason: 'worktrees-root', cwd: c, top: t, primary: p};
    const child = rel.split(sep)[0];
    if (!PLAN_NAME.test(child)) return {kind: 'ambiguous', reason: 'invalid-worktree-name', name: child, cwd: c, top: t, primary: p};
    const childDir = resolve(wtBase, child);
    const activeWt = wts.find(w => w.path === childDir);
    if (activeWt) {
      const b = branch ?? activeWt.branch;
      if (t === childDir && b === `change/${child}` && activeWt.branch === b) return {kind: 'active', name: child, branch: b, cwd: c, top: t, primary: p};
      return {kind: 'ambiguous', reason: 'unexpected-branch', name: child, branch: b ?? null, cwd: c, top: t, primary: p};
    }
    if (t === p) return {kind: 'retired-child', name: child, cwd: c, top: t, primary: p};
    return {kind: 'ambiguous', reason: 'unregistered-worktree', name: child, cwd: c, top: t, primary: p};
  }

  // On a change branch, in the primary checkout or a linked worktree: that change is active.
  if (typeof branch === 'string' && branch.startsWith('change/')) {
    const name = branch.slice(7);
    if (PLAN_NAME.test(name)) return {kind: 'active', name, branch, cwd: c, top: t, primary: p};
    if (t === p) return {kind: 'ambiguous', reason: 'invalid-change-branch', branch, cwd: c, top: t, primary: p};
  }
  if (t === p) return {kind: 'primary', branch: branch ?? null, cwd: c, top: t, primary: p};
  return {kind: 'ambiguous', reason: 'linked-worktree', branch: branch ?? null, cwd: c, top: t, primary: p};
}

// Pure intake eligibility decision from a classified caller origin, optional target plan name, and verified terminal/branch facts.
export function decideIntakeCaller({origin, target = null, hasBranch = false, hasReceipt = false, verifiedWithdrawal = false}) {
  if (!origin) return {allowed: false, code: 'ambiguous-origin', reason: 'caller origin is unknown', origin: null};
  if (origin.kind === 'primary') return {allowed: true, mode: 'primary', origin};
  if (origin.kind === 'retired-child') {
    if (hasBranch) return {allowed: false, code: 'retired-reused', reason: `this folder belonged to retired change ${origin.name}, whose branch change/${origin.name} is active again`, origin};
    // The empty folder of a change not yet opened, where its planner sits: that change is its own.
    if (!hasReceipt && !verifiedWithdrawal && target === origin.name) return {allowed: true, mode: 'own-change', change: origin.name, origin};
    if (!hasReceipt && !verifiedWithdrawal) return {allowed: false, code: 'retired-unverified', reason: `this folder belonged to ${origin.name}, which has no accepted completion on the default branch`, origin};
    return {allowed: true, mode: 'retired', retiredChange: origin.name, origin};
  }
  if (origin.kind === 'active') {
    if (verifiedWithdrawal) return {allowed: true, mode: 'retired', retiredChange: origin.name, origin};
    if (target !== null && target === origin.name) return {allowed: true, mode: 'own-change', change: origin.name, origin};
    return {allowed: false, code: 'active-change', reason: `this session is in active change ${origin.name} and cannot take unrelated intake`, origin};
  }
  return {allowed: false, code: 'ambiguous-origin', reason: `caller origin is ambiguous (${origin.reason ?? 'unknown'})`, origin};
}

// Inspects the actual caller origin on disk and in Git, distinguishing a retired child from a primary checkout.
export function inspectCallerOrigin(cwd, top) {
  const realCwd = realOrResolve(cwd), realTop = realOrResolve(top);
  const wts = worktreesOf(realTop).map(w => ({path: realOrResolve(w.path), branch: w.branch}));
  const primary = wts[0]?.path ?? realTop;
  const branch = branchNow(realTop);
  return classifyCallerOrigin({cwd: realCwd, top: realTop, primary, branch, worktrees: wts});
}

export const isAncestor = (repo, a, b) => git(repo, ['merge-base', '--is-ancestor', a, b], {soft: true}) !== null;
// The change file of `name` at a commit ({path, text}), or null.
export const changeAt = (repo, ref, name) => resolveArtifactAt((r, path) => readAt(repo, r, path), ref, name);
export const planAt = (repo, ref, name) => changeAt(repo, ref, name)?.text ?? null;
// The working files as a git tree, through a copy of the index, so that neither the index nor the files change.
export function worktreeTree(repo) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-worktree-')), env = {GIT_INDEX_FILE: join(dir, 'index')};
  try { git(repo, ['read-tree', 'HEAD'], {env}); git(repo, ['add', '-A'], {env}); return git(repo, ['write-tree'], {env}).trim(); } finally { rmSync(dir, {recursive: true, force: true}); }
}
