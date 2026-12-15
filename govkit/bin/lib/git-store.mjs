// Every Git call of the record layer: read a file or list a folder at a ref, resolve the default branch, and the guarded
// commit and the publish with retry. Nothing here reads or changes a working tree, the index or HEAD. Git runs through
// execFileSync with an argument array, never a shell string, and GIT_TERMINAL_PROMPT=0. Node built-ins only.
import {execFileSync, spawnSync} from 'node:child_process';
import {readdirSync, statSync, readFileSync, mkdtempSync, rmSync, realpathSync} from 'node:fs';
import {join, dirname, basename, isAbsolute, resolve, relative, sep} from 'node:path';
import {tmpdir} from 'node:os';
import {locateBlock} from './install-core.mjs';

export class GitError extends Error {
  constructor(message, {args, status, stderr} = {}) { super(message); this.name = 'GitError'; this.args = args; this.status = status; this.stderr = stderr; }
}
// One command's reads. A command (`inCommand`) holds a memo of the read-only questions it asks Git, so the same question costs one
// process. The memo belongs to that one call: it is made when the outermost command starts and dropped when it returns (a nested
// command shares it). Any call through `git()` that is not on the read-only list below empties it, so a commit, a ref update, a
// worktree, a merge, a checkout or a config write is seen by the next read. A place that changes the repository by another route
// (a child process, a hook, a wait for another process) calls `readsChanged()`. Outside a command nothing is kept.
// THE RULE: anything that changes the repository outside `git()` calls `readsChanged()`. Today that is: the push, the fetch and the
// project check (here, complete.mjs, check-lock.mjs, deliver.mjs), the launcher (launch.mjs), a child kit (follow-up.mjs), the lock
// wait (check-lock.mjs) and the test seams. Not yet wrapped in a command, so not yet calling it, and the next person to wrap them must:
// install.mjs `git merge` (:232) and the child kit (:249), sweep.mjs's child kit (:47-48), release.mjs's push (:58), and the waits in
// hand.mjs (:48) and target.mjs (:61).
// Questions asked by a ref name (`log`, `rev-list`, `merge-base`, `rev-parse` of a name) are kept too, although the ref may move; a
// caller that must see one commit throughout resolves the name to an id once and asks Git by that id (complete.mjs, acceptedRun).
let memo = null;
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
  if (!asks) afterCall(args, env);
  const key = keep ? `${repo}\0${raw}\0${soft}\0${JSON.stringify(env)}\0${args.join('\0')}` : null;
  if (keep && memo.has(key)) { const v = memo.get(key); return raw && v !== null ? Buffer.from(v) : v; }
  try {
    const out = execFileSync('git', ['-C', repo, ...args], {input, env: {...process.env, GIT_TERMINAL_PROMPT: '0', ...env}, encoding: raw ? 'buffer' : 'utf8', stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 1 << 28});
    if (keep) memo.set(key, out);
    return raw ? Buffer.from(out) : out;
  } catch (e) {
    if (soft) { if (keep) memo.set(key, null); return null; }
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
export const ZERO = '0000000000000000000000000000000000000000';

// ---- answers read from Git's own files, with no process and nothing kept: each call looks at the files as they are now.
// They answer only the plain cases (a checkout or a linked worktree with files-format refs); any other case gives `undefined`
// and the caller asks Git.
const text = path => { try { return readFileSync(path, 'utf8'); } catch (e) { return e.code === 'ENOENT' || e.code === 'ENOTDIR' ? null : undefined; } };
// {dir, common}: the repository's own folder and the folder it shares with its worktrees; undefined when `repo` is not the top of a checkout.
function gitDirs(repo) {
  if (process.env.GIT_DIR || process.env.GIT_COMMON_DIR || process.env.GIT_WORK_TREE) return undefined;   // Git would answer for another repository than the path
  const dot = join(repo, '.git');
  let st; try { st = statSync(dot); } catch { return undefined; }
  let dir = dot;
  if (st.isFile()) {
    const m = /^gitdir: (.+)$/m.exec(text(dot) ?? '');
    if (!m) return undefined;
    dir = resolve(repo, m[1].trim());
  } else if (!st.isDirectory()) return undefined;
  const c = text(join(dir, 'commondir'));
  if (c === undefined) return undefined;
  const common = c === null ? dir : resolve(dir, c.trim());
  try { if (statSync(join(common, 'reftable')).isDirectory()) return undefined; } catch { /* files format */ }
  const config = text(join(common, 'config'));
  if (config === undefined || /^\s*refstorage\s*=/mi.test(config ?? '')) return undefined;   // another ref storage than files
  return {dir, common, bare: /^\s*bare\s*=\s*true\s*$/mi.test(config ?? '')};
}
// `git rev-parse --git-common-dir`, as an absolute path; undefined when it cannot be read from files.
export function commonDir(repo) {
  const d = gitDirs(repo);
  try { return d && realpathSync(d.common); } catch { return undefined; }
}
// The branch HEAD names (`git symbolic-ref --short -q HEAD`): null when HEAD is detached; undefined when unknown.
export function headBranch(repo) {
  const d = gitDirs(repo), head = d && text(join(d.dir, 'HEAD'));
  if (!head) return undefined;
  const m = /^ref: refs\/heads\/(\S.*)\n?$/.exec(head);
  if (m) return m[1] === '.invalid' ? undefined : m[1];
  return /^[0-9a-f]{40,64}\n?$/.test(head) ? null : undefined;
}
const SHA = /^[0-9a-f]{40,64}$/;
// The id a full ref name holds: a loose file, else packed-refs; null when neither has it; undefined when it cannot say (a symbolic ref, an odd file).
function refValue(common, ref) {
  const loose = text(join(common, ref));
  if (loose === undefined) return undefined;
  if (loose !== null) return SHA.test(loose.trim()) ? loose.trim() : undefined;
  const packed = text(join(common, 'packed-refs'));
  if (packed === undefined) return undefined;
  for (const l of (packed ?? '').split('\n')) { const i = l.indexOf(' '); if (i === 40 || i === 64) if (l.slice(i + 1) === ref) return l.slice(0, i); }
  return null;
}
// `git rev-parse --verify --quiet <name>^{commit}` for a branch: HEAD, refs/heads/…, refs/remotes/…, or a short name that is only a
// branch or a remote-tracking branch. The commit id, null (no such ref), or undefined (not a case this answers).
function commitFromFiles(repo, name) {
  const d = gitDirs(repo);
  if (!d || typeof name !== 'string') return undefined;
  if (name === 'HEAD') {
    const head = text(join(d.dir, 'HEAD'));
    if (!head) return undefined;
    const m = /^ref: (refs\/\S+)\n?$/.exec(head);
    if (m) return m[1].startsWith('refs/heads/') ? refValue(d.common, m[1]) : undefined;
    return SHA.test(head.trim()) ? head.trim() : undefined;
  }
  if (!/^[A-Za-z0-9][A-Za-z0-9._\/-]*$/.test(name) || /\.\.|\.lock$|\/\/|\/$|\.$/.test(name)) return undefined;
  if (name.startsWith('refs/')) return /^refs\/(heads|remotes)\//.test(name) ? refValue(d.common, name) : undefined;
  if (/^[0-9a-f]{4,64}$/.test(name) || /^[A-Z_]+$/.test(name) || /^(heads|tags|remotes)\//.test(name)) return undefined;
  const tag = refValue(d.common, `refs/tags/${name}`);
  if (tag !== null) return undefined;
  for (const prefix of ['refs/heads/', 'refs/remotes/']) {
    const v = refValue(d.common, prefix + name);
    if (v !== null) return v;
  }
  return undefined;   // a name nothing above matched may still be one Git resolves (refs/<name>, a per-worktree ref, capitals): Git decides
}
// The commit a ref name or HEAD points to, or null.
export function commitOf(repo, ref) {
  const fast = commitFromFiles(repo, ref);
  return fast !== undefined ? fast : git(repo, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], {soft: true})?.trim() || null;
}
// The worktrees [{path, branch}]: the main checkout first. Undefined when they cannot be read from files.
export function worktreeEntries(repo) {
  const d = gitDirs(repo);
  if (!d || d.bare || basename(d.common) !== '.git') return undefined;
  const branchOf = file => { const t = text(file); const m = t && /^ref: refs\/heads\/(.+)\n?$/.exec(t); return t === undefined ? undefined : m ? m[1] : null; };
  const main = branchOf(join(d.common, 'HEAD'));
  if (main === undefined) return undefined;
  const out = [{path: dirname(realpathSync(d.common)), branch: main}];
  let names; try { names = readdirSync(join(d.common, 'worktrees')); } catch { names = []; }
  for (const n of names) {
    const where = text(join(d.common, 'worktrees', n, 'gitdir')), branch = branchOf(join(d.common, 'worktrees', n, 'HEAD'));
    if (!where || branch === undefined) return undefined;
    out.push({path: dirname(resolve(join(d.common, 'worktrees', n), where.trim())), branch});
  }
  return out;
}
// Resolves a ref to a commit id, or null.
export const revParse = commitOf;
// The branch the remote's HEAD names, as `origin/main` (`git symbolic-ref --short refs/remotes/<remote>/HEAD`), or null.
export function remoteHead(repo, remote) {
  const d = gitDirs(repo), t = d ? text(join(d.common, 'refs', 'remotes', remote, 'HEAD')) : undefined;
  if (t === null) return null;
  return (t && /^ref: refs\/remotes\/(\S+)\n?$/.exec(t)?.[1]) || git(repo, ['symbolic-ref', '--short', `refs/remotes/${remote}/HEAD`], {soft: true})?.trim() || null;
}
// The worktrees [{path, branch}], the main checkout first ([] when Git cannot list them with `soft`).
export function worktreesOf(repo, {soft = true} = {}) {
  const fast = worktreeEntries(repo);
  if (fast) return fast;
  const out = git(repo, ['worktree', 'list', '--porcelain'], {soft}) ?? '';
  return out.split('\n\n').filter(Boolean).map(b => ({path: /^worktree (.+)$/m.exec(b)?.[1], branch: /^branch refs\/heads\/(.+)$/m.exec(b)?.[1] ?? null})).filter(w => w.path);
}
// The branch HEAD names in a checkout (`git symbolic-ref --short -q HEAD`), or null when detached.
export function branchNow(repo) {
  const fast = headBranch(repo);
  return fast !== undefined ? fast : git(repo, ['symbolic-ref', '--short', '-q', 'HEAD'], {soft: true})?.trim() || null;
}

// ---- batched reads: one Git process per call site instead of one per ref or object
// The refs matching a set of patterns, in one `for-each-ref`: [{ref, sha}]. `soft` gives an empty table where a soft read
// would give null.
function refTable(repo, patterns, {soft = false} = {}) {
  const out = git(repo, ['for-each-ref', '--format=%(refname) %(objectname)', ...patterns], {soft});
  if (out === null) return [];
  return out.split('\n').filter(Boolean).map(l => { const i = l.indexOf(' '); return {ref: l.slice(0, i), sha: l.slice(i + 1)}; });
}
// A read by a full object id answers the same however often it is asked: the object is immutable, so the answer is kept for
// this process. A read by a ref name is never kept: the ref may move. Values that are arrays are handed out as copies.
const OBJ = /^[0-9a-f]{40,64}$/, objectReads = new Map();
function byId(repo, ref, path, read) {
  if (!OBJ.test(ref)) return read();
  const key = `${repo}\0${ref}\0${path}`, copy = v => (Array.isArray(v) ? v.slice() : v);
  if (objectReads.has(key)) return copy(objectReads.get(key));
  const v = read(); objectReads.set(key, v);
  return copy(v);
}

// ---- reads that depend on the ref state, kept while that state is unchanged
// A Git write moves a loose ref (through its folder), rewrites packed-refs, changes HEAD, or changes the worktree list. The
// stamp below covers every one of those files and folders, so a read is reused only while nothing can have moved;
// after any write the next read runs again. The stamp is taken before the read, so a write racing the read only costs a miss.
function commonOf(repo) {
  const fast = commonDir(repo);
  if (fast !== undefined) return fast;
  const out = git(repo, ['rev-parse', '--git-common-dir'], {soft: true})?.trim();
  return out ? realpathSync(isAbsolute(out) ? out : join(repo, out)) : null;
}
const statOf = path => { try { const s = statSync(path, {bigint: true}); return `${s.ino}:${s.size}:${s.mtimeNs}:${s.ctimeNs}`; } catch { return '-'; } };
// The refs: every folder and file under refs/, and packed-refs. A loose ref is written through its folder, so the folder's
// own times change too.
function refsStamp(common) {
  const parts = [`packed-refs=${statOf(join(common, 'packed-refs'))}`, `refs=${statOf(join(common, 'refs'))}`];
  const walk = dir => {
    let entries; try { entries = readdirSync(dir, {withFileTypes: true}); } catch { return; }
    for (const e of entries) {
      const path = join(dir, e.name), at = statOf(path);
      parts.push(`${path}=${at}`);
      if (e.isDirectory()) walk(path);
    }
  };
  walk(join(common, 'refs'));
  return parts.join('\n');
}
// HEAD, and the worktree list with each linked worktree's HEAD: what `git worktree list` and a checkout change.
function worktreeStamp(common) {
  const parts = [`HEAD=${statOf(join(common, 'HEAD'))}`, `worktrees=${statOf(join(common, 'worktrees'))}`];
  let list = []; try { list = readdirSync(join(common, 'worktrees'), {withFileTypes: true}); } catch { /* none */ }
  for (const e of list) if (e.isDirectory()) parts.push(`${e.name}=${statOf(join(common, 'worktrees', e.name, 'HEAD'))}`);
  return parts.join('\n');
}
const derivedReads = new Map();
const derived = (repo, key, read) => {   // an answer that only fixed commit ids decide
  const k = `${repo}\0${key}`;
  if (derivedReads.has(k)) return derivedReads.get(k);
  const v = read(); derivedReads.set(k, v);
  return Array.isArray(v) ? v.slice() : v;
};
const refReads = new Map();
// cache: 'refs' reads depend on the refs; 'worktree' reads on HEAD and the worktree list; 'both' on all of them.
function cachedRefRead(repo, key, read, copy = v => v, cache = 'refs') {
  const common = commonOf(repo);
  if (!common) return read();
  const stamp = cache === 'none' ? null : cache === 'refs' ? refsStamp(common) : cache === 'worktree' ? worktreeStamp(common) : `${refsStamp(common)}\n${worktreeStamp(common)}`;
  if (stamp === null) return read();
  const k = `${repo}\0${key}`, hit = refReads.get(k);
  if (hit && hit.stamp === stamp) return copy(hit.value);
  if (hit) readsChanged();   // the stamp differs: the refs moved, so no kept answer of this command can be trusted
  const value = read();
  refReads.set(k, {stamp, value});
  return copy(value);
}
const optsKey = opts => `${opts?.remote ?? 'origin'}\0${opts?.defaultRef ?? ''}\0${opts?.defaultCommit ?? ''}`;

// The file at ref:path, or null when the ref or the path does not exist.
export function readAt(repo, ref, path) {
  if (!OBJ.test(ref)) { const id = commitFromFiles(repo, ref); if (id === null) return null; if (id) return readAt(repo, id, path); }
  const read = () => {
    const out = git(repo, ['cat-file', 'blob', `${ref}:${path}`], {soft: true, raw: true});
    return out === null ? null : out.toString('utf8');
  };
  return byId(repo, ref, `file\0${path}`, () => (OBJ.test(ref) ? read() : cachedRefRead(repo, `readAt\0${ref}\0${path}`, read)));
}

// Every file under dir at ref (paths from the repository root), or [].
export function listAt(repo, ref, dir) {
  if (!OBJ.test(ref)) { const id = commitFromFiles(repo, ref); if (id === null) return []; if (id) return listAt(repo, id, dir); }
  const read = () => {
    const out = git(repo, ['ls-tree', '-r', '-z', '--name-only', ref, '--', dir], {soft: true});
    return out ? out.split('\0').filter(Boolean) : [];
  };
  return byId(repo, ref, `list\0${dir}`, () => (OBJ.test(ref) ? read() : cachedRefRead(repo, `listAt\0${ref}\0${dir}`, read, v => v.slice())));
}

// The default branch (R2b D2.9): the caller's ref; else refs/remotes/<remote>/HEAD; else the branch the primary checkout has
// checked out, as session-ops.mjs takes it, unless that is a change/* branch or a detached HEAD. `defaultRefFrom` also names
// where the branch came from. Otherwise a refusal naming --default <ref>.
// The default ref, its source and its commit. Resolved once per call site: the commit comes from the check the resolution
// already makes, so a caller that needs it does not spend a second process on it.
export function defaultResolution(repo, opts = {}) {
  return cachedRefRead(repo, `default\0${optsKey(opts)}`, () => resolveDefault(repo, opts), v => ({...v}), 'both');
}
function resolveDefault(repo, {defaultRef: given, remote = 'origin'} = {}) {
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
export function defaultRefFrom(repo, opts) { const {ref, from} = defaultResolution(repo, opts); return {ref, from}; }
export const defaultRef = (repo, opts) => defaultRefFrom(repo, opts).ref;

// The local and published tips of a branch, and which one a reader uses.
// tip/ref/source: the local branch unless it is missing or a strict ancestor of the published one, then the published one.
// diverged: both exist, neither is an ancestor of the other; then the local one is read and `other` is the published tip.
export function branchTip(repo, branch, {remote = 'origin'} = {}) {
  return cachedRefRead(repo, `branchTip\0${branch}\0${remote}`, () => branchTipRead(repo, branch, {remote}), v => ({...v}));
}
function branchTipRead(repo, branch, {remote = 'origin'}) {
  const t = new Map(refTable(repo, [`refs/heads/${branch}`, `refs/remotes/${remote}/${branch}`], {soft: true}).map(x => [x.ref, x.sha]));
  const local = t.get(`refs/heads/${branch}`) ?? null, published = t.get(`refs/remotes/${remote}/${branch}`) ?? null;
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
const touchedSince = (repo, from, to, paths) => derived(repo, `touched\0${from ?? ''}\0${to}\0${paths.join('\0')}`, () => {
  const hit = new Set(git(repo, ['log', '-z', '--format=', '--name-only', '--no-renames', from ? `${from}..${to}` : to, '--', ...paths.map(p => `:(literal)${p}`)]).split('\0').filter(Boolean));
  return paths.filter(p => hit.has(p));
});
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

// ---- the publish with retry: never forced; retried only on a [rejected] fetch-first or non-fast-forward line
// Reads `git push --porcelain` (stable machine output) with LC_ALL=C. Returns {pushed, attempts, rebuilt}.
// beforePush({repo, remote, branch}) runs before each `git push` (the check uses it to refuse a remote outside its temporary folder).
const pushLine = out => {   // the status line of the pushed ref: {flag, summary}
  const l = out.split('\n').find(x => /^[ +\-*=!]\t[^\t]*:[^\t]*\t/.test(x));
  if (!l) return null;
  const [flag, , ...rest] = l.split('\t');
  return {flag, summary: rest.join('\t')};
};
const commitParts = (repo, c) => derived(repo, `parts\0${c}`, () => {   // exact message, author name, email and date of a commit
  const raw = git(repo, ['cat-file', 'commit', c]), at = raw.indexOf('\n\n');
  const [name, email, date] = git(repo, ['show', '-s', '--format=%an%x00%ae%x00%ad', '--date=raw', c]).trim().split('\0');
  return {message: at < 0 ? '' : raw.slice(at + 2), name, email, date};
});
const changedPaths = (repo, c) => derived(repo, `changed\0${c}`, () => {   // [{path, mode, blob, status}] for one commit against its first parent (root commits against nothing)
  const out = git(repo, ['diff-tree', '-r', '-z', '--no-commit-id', '--no-renames', '--root', c]).split('\0').filter(Boolean), r = [];
  for (let i = 0; i < out.length; i += 2) { const m = out[i].match(/^:(\d+) (\d+) ([0-9a-f]+) ([0-9a-f]+) ([A-Z])/); r.push({path: out[i + 1], mode: m[2], blob: m[4], status: m[5]}); }
  return r;
});
export function publishBranch({repo, branch, remote, tries = 3, beforePush}) {
  if (!branch) throw new GitError('publishBranch: a branch name is required');
  if (!remote) throw new GitError('publishBranch: a remote name is required');
  if (!revParse(repo, `refs/heads/${branch}`)) throw new GitError(`no local branch "${branch}" to publish`);
  const dir = mkdtempSync(join(tmpdir(), 'publish-')), idx = join(dir, 'index'), env = {GIT_INDEX_FILE: idx};
  let rebuilt = 0;
  try {
    for (let attempt = 1; attempt <= tries; attempt++) {
      beforePush?.({repo, remote, branch}); readsChanged();
      const r = spawnSync('git', ['-C', repo, 'push', '--porcelain', remote, `refs/heads/${branch}:refs/heads/${branch}`], {encoding: 'utf8', env: {...process.env, GIT_TERMINAL_PROMPT: '0', LC_ALL: 'C'}});
      readsChanged();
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

// ---- caller origin classification (distinguishing primary checkout, active worktree, retired child and ambiguous origins)
const PLAN_NAME = /^[a-z0-9][a-z0-9-]*$/;
const normPath = p => p ? resolve(p) : '';
const realOrResolve = p => { if (!p) return ''; try { return realpathSync(p); } catch { return resolve(p); } };
const isUnder = (path, dir) => !!path && !!dir && (path === dir || path.startsWith(dir.endsWith(sep) ? dir : dir + sep));

// Pure classification of a caller's actual origin from its cwd, Git top, primary checkout, branch and registered worktrees.
export function classifyCallerOrigin({cwd, top, primary, branch = null, worktrees = [], worktreeRel = '.govkit/worktrees'}) {
  const c = normPath(cwd), t = normPath(top), p = normPath(primary || top);
  if (!c || !t || !p) return {kind: 'ambiguous', reason: 'missing-path', cwd: c, top: t, primary: p};
  const wtBase = resolve(p, worktreeRel);
  const wts = (worktrees ?? []).map(w => ({path: normPath(w.path), branch: w.branch ?? null}));

  if (isUnder(c, wtBase)) {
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

  if (t === p) {
    if (typeof branch === 'string' && branch.startsWith('change/')) {
      const name = branch.slice(7);
      if (PLAN_NAME.test(name)) return {kind: 'active', name, branch, cwd: c, top: t, primary: p};
      return {kind: 'ambiguous', reason: 'invalid-change-branch', branch, cwd: c, top: t, primary: p};
    }
    return {kind: 'primary', branch: branch ?? null, cwd: c, top: t, primary: p};
  }

  if (typeof branch === 'string' && branch.startsWith('change/')) {
    const name = branch.slice(7);
    if (PLAN_NAME.test(name)) return {kind: 'active', name, branch, cwd: c, top: t, primary: p};
  }
  return {kind: 'ambiguous', reason: 'linked-worktree', branch: branch ?? null, cwd: c, top: t, primary: p};
}

// Pure intake eligibility decision from a classified caller origin, optional target plan name, and verified terminal/branch facts.
export function decideIntakeCaller({origin, target = null, hasBranch = false, hasReceipt = false, verifiedWithdrawal = false}) {
  if (!origin) return {allowed: false, code: 'ambiguous-origin', reason: 'caller origin is unknown', origin: null};
  if (origin.kind === 'primary') return {allowed: true, mode: 'primary', origin};
  if (origin.kind === 'retired-child') {
    if (hasBranch) return {allowed: false, code: 'retired-reused', reason: `this folder belonged to retired change ${origin.name}, whose branch change/${origin.name} is active again`, origin};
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
