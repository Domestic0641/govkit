// Checks for completion, correction routing and cleanup (C6 design D11): the shared libraries (the integrated-tree builder,
// the practice store), the completion helpers, change.complete's start, steps and routes, cleanup, review.dispose and the
// C5 returns, as each is built. Needs no model, no Paseo daemon and no network: OpenSpec is a fake CLI (OSGK_OPENSPEC_CLI),
// the harness is a fake Paseo (OSGK_PASEO_CLI, check-lib/fake-paseo.mjs) for every group that does not set its own, and every repository
// is made in a temporary folder removed at the end.
// Usage: node bin/check-complete.mjs [--only=<group>[,<group>…]]   (a group by number or name). Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, chmodSync, existsSync, readdirSync, appendFileSync, realpathSync, symlinkSync} from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {qualifiedDefault as QD} from './lib/project.mjs';
import {reviseObjectiveAt} from './lib/action-admission.mjs';
import * as CR from './lib/complete-route.mjs';
import {join, dirname} from 'node:path';
import {fakePaseo} from './check-lib/fake-paseo.mjs';
import {openspecMemo} from './check-lib/openspec-memo.mjs';
import {makeTemplate, copyTemplate} from './check-lib/scratch.mjs';
import {fileURLToPath, pathToFileURL} from 'node:url';

// A fixture CLI runs under the same node as the check, so it needs no `node` on PATH (design D4: every group
// builds what it reads).
const SHEBANG = `#!${process.execPath}`;
const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const onlyArg = process.argv.slice(2).find(a => a.startsWith('--only='));
const only = onlyArg ? onlyArg.slice(7).split(',').filter(Boolean) : [];
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-complete-'));
// A private TMPDIR (R2-4): temporary-folder counts see only this run's folders, never a concurrent rehearsal elsewhere. Removed with TMP.
process.env.TMPDIR = join(TMP, 'tmp'); mkdirSync(process.env.TMPDIR);
// The caller's PI_ and PASEO_ variables never reach a group: the dispose check counts owner turns from the session it runs in (selfRecord), which under Paseo asks the live host and reads the caller's real record.
for (const k of Object.keys(process.env)) if (/^(PI_|PASEO_)/.test(k)) delete process.env[k];
// No group reaches the live Paseo (a live `paseo ls` costs about 1.5 s a call): the checker's default is the fake Paseo, which a group's own OSGK_PASEO_CLI replaces.
const FAKE_PASEO = fakePaseo(join(TMP, 'fake-paseo')).bin; process.env.OSGK_PASEO_CLI = FAKE_PASEO;
// Likewise the real `openspec` (about 1 s a start) answers a repeated read once per run, through the stand-in of check-lib/openspec-memo.mjs; a group's own OSGK_OPENSPEC_CLI replaces it.
const MEMO_OPENSPEC = openspecMemo(join(TMP, 'openspec-memo')).bin; if (MEMO_OPENSPEC) process.env.OSGK_OPENSPEC_CLI = MEMO_OPENSPEC;
// Pi's session files are read from an empty fixture folder, never the real ~/.pi/agent/sessions (thousands of files): the default of every group, which a group's own PI_CODING_AGENT_SESSION_DIR replaces.
const FAKE_SESSIONS = join(TMP, 'pi-sessions'); mkdirSync(FAKE_SESSIONS, {recursive: true}); process.env.PI_CODING_AGENT_SESSION_DIR = FAKE_SESSIONS;
Object.assign(process.env, {GIT_CONFIG_COUNT: '2', GIT_CONFIG_KEY_0: 'gc.auto', GIT_CONFIG_VALUE_0: '0', GIT_CONFIG_KEY_1: 'maintenance.auto', GIT_CONFIG_VALUE_1: 'false'});
const started = Date.now();
let failures = 0, cases = 0;
const pending = [];
async function group(n, name, fn) {
  if (only.length && !only.includes(String(n)) && !only.includes(name)) return;
  const t = Date.now();
  let problems;
  try { problems = (await fn()) ?? []; } catch (e) { problems = [`threw: ${e.stack?.split('\n').slice(0, 3).join(' | ') ?? e.message}`]; }
  failures += problems.length; cases++;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${n}. ${name} (${Date.now() - t} ms)${problems.length ? ` (${problems.length})` : ''}`);
  for (const p of problems) console.log(`       ${p}`);
}
const expect = (problems, ok, what) => { if (!ok) problems.push(what); };
// A K module, or null while it is not built yet (a case against it is then reported pending, not failed).
async function kmod(f) { const p = join(K, f); return existsSync(p) ? import(pathToFileURL(p).href) : null; }
const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k))), OSGK_PASEO_CLI: FAKE_PASEO, ...(MEMO_OPENSPEC ? {OSGK_OPENSPEC_CLI: MEMO_OPENSPEC} : {}), PI_CODING_AGENT_SESSION_DIR: FAKE_SESSIONS, ...env});
const nodeRun = (script, args, {env = {}, cwd = TMP, input} = {}) => { const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env), input}); return {status: r.status, out: r.stdout, err: r.stderr}; };
const GENV = {...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'};
const G = (repo, args, opts = {}) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', env: {...GENV, ...(opts.env ?? {})}, input: opts.input, stdio: ['pipe', 'pipe', 'pipe']});
const Gsoft = (repo, args) => { try { return G(repo, args); } catch { return null; } };

// ---- the fake OpenSpec CLI: answers from a JSON file beside it ({version, status, apply, archive, fail}); each call logged.
export function fakeOpenspec(dir, cfg = {}) {
  mkdirSync(dir, {recursive: true});
  const data = join(dir, 'openspec.json'), bin = join(dir, 'openspec'), log = join(dir, 'calls.log');
  writeFileSync(data, JSON.stringify({version: '1.14.1', status: {}, list: {changes: []}, apply: {}, fail: {}, ...cfg}));
  writeFileSync(bin, `${SHEBANG}
const fs=require('fs');const a=process.argv.slice(2);const d=JSON.parse(fs.readFileSync(${JSON.stringify(data)},'utf8'));
fs.appendFileSync(${JSON.stringify(log)},a.join(' ')+'\\n');
if(d.fail&&d.fail[a[0]]){console.error(d.fail[a[0]]);process.exit(1)}
if(a[0]==='--version'){console.log(d.version);process.exit(0)}
if(a[0]==='list'){console.log(JSON.stringify(d.list));process.exit(0)}
if(a[0]==='status'){const n=a[a.indexOf('--change')+1];const s=d.status[n];if(!s){console.error('Change "'+n+'" not found');process.exit(1)}console.log(JSON.stringify(s));process.exit(0)}
if(a[0]==='instructions'){const n=a[a.indexOf('--change')+1];const s=d.apply[n];if(!s){console.error('Change "'+n+'" not found');process.exit(1)}console.log(JSON.stringify(s));process.exit(0)}
process.exit(2);
`);
  chmodSync(bin, 0o755);
  return {bin, data, log, calls: () => existsSync(log) ? readFileSync(log, 'utf8').split('\n').filter(Boolean) : [],
    set: c => writeFileSync(data, JSON.stringify({...JSON.parse(readFileSync(data, 'utf8')), ...c}))};
}

// ---- scratch repositories
let fixtures = 0;
// A repository on `main` with a declared check, and change/<name> in a worktree under .osgk-worktrees/.
// The repository on `main` is built once for each distinct `files` and copied (check-lib/scratch.mjs); the change's worktree is added to each copy.
const baseRepos = new Map();
function scratch({name = 'alpha', files = {}} = {}) {
  const dir = join(TMP, `fx-${++fixtures}`), repo = join(dir, 'repo');
  const key = JSON.stringify(files);
  if (!baseRepos.has(key)) baseRepos.set(key, makeTemplate(tpl => {
    G(tpl, ['init', '-q', '-b', 'main']);
    const base = {'README.md': 'scratch\n', 'a.txt': 'a\n', '.osgk/integration-check.yaml': 'version: 1\ncommand: [node, -e, "process.exit(0)"]\ntimeout: 30\n', ...files};
    for (const [p, t] of Object.entries(base)) { if (t === null) continue; mkdirSync(dirname(join(tpl, p)), {recursive: true}); writeFileSync(join(tpl, p), t); }
    G(tpl, ['add', '.']); G(tpl, ['commit', '-qm', 'base']);
    writeFileSync(join(tpl, '.git/info/exclude'), '/.osgk-worktrees/\n');
  }));
  copyTemplate(baseRepos.get(key), repo);
  const wt = join(repo, '.osgk-worktrees', name);
  G(repo, ['worktree', 'add', '-q', '-b', `change/${name}`, wt, 'main']);
  const commit = (at, files, message = 'c') => {
    for (const [p, t] of Object.entries(files)) { const abs = join(at, p); if (t === null) { rmSync(abs, {force: true}); continue; } mkdirSync(dirname(abs), {recursive: true}); writeFileSync(abs, t); }
    G(at, ['add', '-A']); G(at, ['commit', '-qm', message, '--allow-empty']); return G(at, ['rev-parse', 'HEAD']).trim();
  };
  return {dir, repo, wt, name, commit};
}
// Every checkout's HEAD, index tree and worktree status, and every ref: what a refusal or a build must leave unchanged.
function snapshot(repo) {
  const list = G(repo, ['worktree', 'list', '--porcelain']).split('\n').filter(l => l.startsWith('worktree ')).map(l => l.slice(9));
  const checkouts = list.map(w => ({w, head: G(w, ['rev-parse', 'HEAD']).trim(), index: G(w, ['write-tree']).trim(), status: G(w, ['status', '--porcelain=v1', '--untracked-files=all'])}));
  return JSON.stringify({checkouts, refs: G(repo, ['for-each-ref', '--format=%(refname) %(objectname)'])});
}
const treeOf = (repo, rev) => G(repo, ['rev-parse', `${rev}^{tree}`]).trim();
// A tree: `rev`'s tree with the files changed (text, or null to delete), built through a temporary index (objects only).
function treeWith(repo, rev, files) {
  const idx = join(TMP, `idx-${++fixtures}`), env = {GIT_INDEX_FILE: idx};
  G(repo, ['read-tree', rev], {env});
  for (const [p, t] of Object.entries(files)) {
    if (t === null) { G(repo, ['update-index', '--force-remove', p], {env}); continue; }
    const blob = G(repo, ['hash-object', '-w', '--stdin'], {input: t}).trim();
    G(repo, ['update-index', '--add', '--cacheinfo', `100644,${blob},${p}`], {env});
  }
  const tree = G(repo, ['write-tree'], {env}).trim(); rmSync(idx, {force: true}); return tree;
}
const listing = (repo, tree) => G(repo, ['ls-tree', '-r', '-z', '--full-tree', tree]).split('\0').filter(Boolean)
  .map(e => { const tab = e.indexOf('\t'); const [mode, , blob] = e.slice(0, tab).split(' '); return {path: e.slice(tab + 1), mode, blob}; });
const declDigest = async (repo, rev) => (await import('node:crypto')).createHash('sha256').update(execFileSync('git', ['-C', repo, 'cat-file', 'blob', `${rev}:.osgk/integration-check.yaml`])).digest('hex');

// ---- The v1-shaped stand-ins (design D3): the v1 code before its adaptation, kept here as test doubles, so that each
// failing-first case shows it tells the two apart. Each is the v1 logic of `.openspec-kit/lib/integration-check.mjs`
// (`decideReuse`) or of v1's in-checkout merge, reduced to what the case reaches.
const V1 = {
  // v1 decideReuse: `ref` must be a merge commit (^1 the target, ^2 the change); the reuse pattern is the archived evidence.
  decideReuse({repo, ref, practice}) {
    const check = practice.integrationCheck;
    const rev = spec => Gsoft(repo, ['rev-parse', '--verify', '--quiet', spec])?.trim() || null;
    if (check.status !== 'pass') return {reuse: false, reason: 'practice-not-passed'};
    if (rev(`${ref}^1`) !== check.targetCommit) return {reuse: false, reason: 'target-changed'};
    const checked = new Map(check.checkedTree.map(r => [r.path, r]));
    const actual = new Map(listing(repo, ref).map(r => [r.path, r]));
    const evidence = new RegExp(`^openspec/changes/archive/\\d{4}-\\d{2}-\\d{2}-${check.change}/(evidence\\.md|evidence/.+)$`);
    const differing = [...new Set([...checked.keys(), ...actual.keys()])].filter(p => checked.get(p)?.blob !== actual.get(p)?.blob || checked.get(p)?.mode !== actual.get(p)?.mode);
    const outside = differing.find(p => !evidence.test(p));
    return outside ? {reuse: false, reason: `tree-differs:${outside}`} : {reuse: true, reason: differing.length ? 'only-evidence-differs' : 'identical-tree'};
  },
  // v1's caller of decideReuse: it makes the merge commit (a real object with a ref) and decides on it.
  reuseViaMerge({repo, defaultCommit, tree, practice}) {
    const change = G(repo, ['commit-tree', tree, '-m', 'change'], {}).trim();
    const merge = G(repo, ['commit-tree', tree, '-p', defaultCommit, '-p', change, '-m', 'merge']).trim();
    G(repo, ['update-ref', 'refs/osgk/v1-merge', merge]);
    return V1.decideReuse({repo, ref: merge, practice});
  },
  // v1-shaped local integration: the merge is made in a working tree (the primary checkout, at the default's tip), and the
  // branch is then moved to it.
  localIntegrate({repo, defaultBranch, completion}) {
    const old = G(repo, ['rev-parse', defaultBranch]).trim();
    G(repo, ['checkout', '-q', '--detach', old]);
    G(repo, ['merge', '-q', '--no-ff', '--no-edit', completion]);
    const merge = G(repo, ['rev-parse', 'HEAD']).trim();
    G(repo, ['update-ref', `refs/heads/${defaultBranch}`, merge, old]);
    return {status: 'integrated', merge};
  },
};

// The archived change of the fixtures: its ledger and its evidence file, at their archived paths.
const ARCH = name => `openspec/changes/archive/2026-11-24-${name}`;
async function practiceFor(fx, tree, defaultCommit) {
  return {integrationCheck: {status: 'pass', treeId: tree, targetCommit: defaultCommit, change: fx.name,
    runs: [{declarationDigest: await declDigest(fx.repo, defaultCommit)}], checkedTree: listing(fx.repo, tree)}};
}
// Failing-first cases 1 to 3 (design D3). Each takes an implementation and returns its problems.
const FIRST = {
  // 1: reuse is refused when a path other than the ledger differs, and allowed when only the ledger differs.
  async pattern(impl) {
    const p = [], fx = scratch({name: 'one'});
    const tip = fx.commit(fx.wt, {[`${ARCH('one')}/ledger.md`]: 'ledger v1\n', [`${ARCH('one')}/evidence.md`]: 'evidence v1\n', 'b.txt': 'b\n'});
    const def = G(fx.repo, ['rev-parse', 'main']).trim(), practiced = treeOf(fx.repo, tip), practice = await practiceFor(fx, practiced, def);
    const ledgerOnly = treeWith(fx.repo, tip, {[`${ARCH('one')}/ledger.md`]: 'ledger v2\n'});
    const evidenceOnly = treeWith(fx.repo, tip, {[`${ARCH('one')}/evidence.md`]: 'evidence v2\n'});
    const a = await impl({repo: fx.repo, defaultCommit: def, tree: ledgerOnly, practice});
    const b = await impl({repo: fx.repo, defaultCommit: def, tree: evidenceOnly, practice});
    expect(p, a.reuse === true, `only the ledger differs, and reuse was refused: ${JSON.stringify(a)}`);
    expect(p, b.reuse === false && /evidence\.md/.test(b.reason ?? ''), `the archived evidence file differs, and reuse was not refused naming it: ${JSON.stringify(b)}`);
    return p;
  },
  // 2: reuse is decided from a default commit and a built tree: no merge commit is needed and no new ref appears.
  async builtTree(impl) {
    const p = [], fx = scratch({name: 'two'});
    const tip = fx.commit(fx.wt, {[`${ARCH('two')}/ledger.md`]: 'ledger\n', 'b.txt': 'b\n'});
    const def = G(fx.repo, ['rev-parse', 'main']).trim(), tree = treeOf(fx.repo, tip), practice = await practiceFor(fx, tree, def);
    const refs = G(fx.repo, ['for-each-ref']);
    const r = await impl({repo: fx.repo, defaultCommit: def, tree, practice});
    expect(p, r.reuse === true, `reuse on a built tree was refused: ${JSON.stringify(r)}`);
    expect(p, G(fx.repo, ['for-each-ref']) === refs, 'a ref was added or moved while deciding reuse');
    return p;
  },
  // 3: building the local-only merge changes no checkout; afterwards only the clean checkout holding the default moved.
  async localMerge(impl) {
    const p = [], fx = scratch({name: 'three'});
    G(fx.repo, ['checkout', '-q', '-b', 'side']); // the primary checkout holds another branch while the merge is built
    const other = join(fx.dir, 'main-wt'); G(fx.repo, ['worktree', 'add', '-q', other, 'main']);
    fx.commit(other, {'m.txt': 'moved\n'}, 'default moves');
    const completion = fx.commit(fx.wt, {[`${ARCH('three')}/ledger.md`]: 'done\n'}, 'completion');
    const before = JSON.parse(snapshot(fx.repo));
    let r; try { r = await impl({repo: fx.repo, defaultBranch: 'main', completion}); } catch (e) { r = {status: 'threw', reason: e.message}; }
    const after = JSON.parse(snapshot(fx.repo));
    const merge = G(fx.repo, ['rev-parse', 'main']).trim(), parents = G(fx.repo, ['rev-list', '--parents', '-n', '1', merge]).trim().split(' ').slice(1);
    expect(p, r.status === 'integrated' && parents.length === 2 && parents[1] === completion, `no merge of default then completion on main: ${JSON.stringify(r)} parents ${parents}`);
    for (const c of before.checkouts) {
      const a = after.checkouts.find(x => x.w === c.w);
      if (c.w === other) expect(p, a.head === merge && a.status === '' , `the clean checkout holding main was not fast-forwarded to the merge (${a.head})`);
      else expect(p, a.head === c.head && a.index === c.index && a.status === c.status, `checkout ${c.w} changed: ${JSON.stringify(c)} -> ${JSON.stringify(a)}`);
    }
    return p;
  },
};
// The K implementations of the cases, null until built.
async function kImpl(which) {
  if (which === 'localMerge') { const m = await kmod('bin/lib/integrate.mjs'); return m?.localIntegrate ? a => m.localIntegrate(a) : null; }
  const m = await kmod('bin/lib/integration-check.mjs');
  return m?.decideReuse ? a => m.decideReuse(a) : null;
}
const STAND_IN = {pattern: a => V1.reuseViaMerge(a), builtTree: a => V1.decideReuse({repo: a.repo, ref: a.tree, practice: a.practice}), localMerge: a => V1.localIntegrate(a)};

await group(1, 'failing-first', async () => {
  const p = [];
  for (const [n, c] of Object.entries(FIRST)) {
    const v1 = await c(STAND_IN[n]);
    expect(p, v1.length > 0, `case ${n} does not fail against the v1-shaped stand-in`);
    if (process.env.CHECK_COMPLETE_SHOW_STANDIN) console.log(`       stand-in ${n}: ${v1.join(' | ')}`);
    const k = await kImpl(n);
    if (!k) { pending.push(`failing-first ${n}: K not built yet`); continue; }
    for (const x of await c(k)) p.push(`K ${n}: ${x}`);
  }
  return p;
});

// ---- 2. The integrated-tree builder and the practice store (design D3).
await group(2, 'integrated-tree', async () => {
  const p = [], T = await kmod('bin/lib/integrated-tree.mjs');
  const fx = scratch({name: 'tree'});
  const tip = fx.commit(fx.wt, {'b.txt': 'b\n'});
  // worktreeTree: the files as they are, through a temporary index; the real index is untouched.
  writeFileSync(join(fx.wt, 'c.txt'), 'c\n'); G(fx.wt, ['add', 'c.txt']); writeFileSync(join(fx.wt, 'd.txt'), 'untracked\n');
  const before = snapshot(fx.repo), objectsBefore = G(fx.repo, ['for-each-ref']);
  const wtTree = T.worktreeTree(fx.wt);
  expect(p, snapshot(fx.repo) === before, 'worktreeTree changed a checkout, its index or a ref');
  expect(p, G(fx.repo, ['ls-tree', '--name-only', wtTree]).split('\n').includes('d.txt'), 'worktreeTree left out an untracked file');
  G(fx.wt, ['reset', '-q', '--hard']); rmSync(join(fx.wt, 'd.txt'));
  // An ancestor default: the tree itself, nothing merged.
  const def = G(fx.repo, ['rev-parse', 'main']).trim();
  const a = T.integratedTree(fx.repo, {defaultCommit: def, tree: treeOf(fx.repo, tip), parent: tip});
  expect(p, a.ok && a.tree === treeOf(fx.repo, tip) && a.merged === false, `an ancestor default did not return the tree: ${JSON.stringify(a)}`);
  // A moved default: the merged tree, holding both sides.
  const moved = fx.commit(fx.repo, {'m.txt': 'm\n'}, 'default moves');
  const b = T.integratedTree(fx.repo, {defaultCommit: moved, tree: treeOf(fx.repo, tip), parent: tip});
  const names = b.ok ? G(fx.repo, ['ls-tree', '--name-only', b.tree]).split('\n') : [];
  expect(p, b.ok && b.merged && names.includes('m.txt') && names.includes('b.txt'), `a moved default did not give the merged tree: ${JSON.stringify(b)}`);
  // A conflict: the conflicted paths are listed.
  const clash = fx.commit(fx.repo, {'a.txt': 'default side\n'}, 'clash');
  const ct = fx.commit(fx.wt, {'a.txt': 'change side\n'});
  const c = T.integratedTree(fx.repo, {defaultCommit: clash, tree: treeOf(fx.repo, ct), parent: ct});
  expect(p, !c.ok && c.conflicts.includes('a.txt'), `a conflict was not listed: ${JSON.stringify(c)}`);
  // No ref names any new object.
  const refNames = x => x.split('\n').map(l => l.split('\t')[1]).filter(Boolean).join(',');
  expect(p, refNames(G(fx.repo, ['for-each-ref'])) === refNames(objectsBefore), `a ref was added: ${refNames(G(fx.repo, ['for-each-ref']))}`);
  const pointed = new Set(G(fx.repo, ['for-each-ref', '--format=%(objectname)']).split('\n'));
  expect(p, ![a.tree, b.tree].some(t => pointed.has(t)) && G(fx.repo, ['rev-parse', 'main']).trim() === clash, 'a ref names a built object, or main moved');
  return p;
});
await group(3, 'practice-store', async () => {
  const p = [], S = await kmod('bin/lib/practice-store.mjs');
  const fx = scratch({name: 'store'});
  const pass = {integrationCheck: {status: 'pass', treeId: 't1'}}, pass2 = {integrationCheck: {status: 'pass', treeId: 't2'}};
  const path = S.save(fx.wt, 'store', 'practice', pass);
  expect(p, JSON.stringify(S.load(fx.repo, 'store', 'practice')) === JSON.stringify(pass), 'the practice result did not round-trip (worktree to primary)');
  S.save(fx.wt, 'store', 'practice', pass2);
  expect(p, S.load(fx.wt, 'store', 'practice')?.integrationCheck.treeId === 't2', 'the later passing result did not replace the earlier');
  S.save(fx.wt, 'store', 'practice', {integrationCheck: {status: 'fail', treeId: 't3'}});
  expect(p, S.load(fx.wt, 'store', 'practice') === null, 'a failing result left an earlier result kept (only the last passing result is kept: a failing one ends it)');
  S.save(fx.wt, 'store', 'links', {links: [1]});
  expect(p, S.load(fx.wt, 'store', 'links')?.links?.[0] === 1, 'the link inventory did not round-trip');
  const common = G(fx.repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim();
  expect(p, path.startsWith(join(common, 'osgk/complete/store')), `the store is not under the common dir: ${path}`);
  expect(p, G(fx.repo, ['status', '--porcelain', '--ignored']).trim() === '!! .osgk-worktrees/' && G(fx.wt, ['status', '--porcelain', '--ignored']) === '', 'the store shows in a checkout');
  expect(p, ![fx.repo, fx.wt].some(w => path.startsWith(w + '/') && !path.startsWith(join(fx.repo, '.git') + '/')), `the store is inside a working tree: ${path}`);
  let refused = ''; try { S.storeDir(fx.repo, '../x'); } catch (e) { refused = e.message; }
  expect(p, /^bad-name \(form\)/.test(refused), 'a bad name was not refused');
  return p;
});

// ---- 4. integrate-paths (design D2): the carried path cases and the two added outputs.
await group(4, 'integrate-paths', async () => {
  const p = [];
  const fx = scratch({name: 'paths', files: {'old.txt': 'old\n', 'gone.txt': 'gone\n', 'openspec/specs/cap/spec.md': '# cap\n', 'openspec/specs/other/spec.md': '# other\n'}});
  const B = G(fx.repo, ['rev-parse', 'main']).trim();
  G(fx.wt, ['mv', 'old.txt', 'new.txt']); G(fx.wt, ['rm', '-q', 'gone.txt']);
  const C = fx.commit(fx.wt, {'jobs/Table[Column].json': '{}\n', 'openspec/changes/paths/specs/cap/spec.md': '## ADDED\n'});
  const run = (args, env) => nodeRun('bin/integrate-paths.mjs', [...args, '--repo', fx.repo, '--json'], {env});
  const r = JSON.parse(run(['--tip', C, '--base', B]).out);
  expect(p, r.status === 'ok' && JSON.stringify(r.paths) === JSON.stringify(['gone.txt', 'jobs/Table[Column].json', 'new.txt', 'old.txt', 'openspec/changes/paths/specs/cap/spec.md']), `paths: ${JSON.stringify(r)}`);
  expect(p, r.defaultTip === B && r.defaultIsAncestor === true, `default tip and ancestry: ${r.defaultTip} ${r.defaultIsAncestor}`);
  // The default moves and touches the capability's accepted spec and another's: the drift names only the touched capability.
  const moved = fx.commit(fx.repo, {'openspec/specs/cap/spec.md': '# cap v2\n', 'openspec/specs/other/spec.md': '# other v2\n'}, 'default moves');
  const before = snapshot(fx.repo);
  const d = JSON.parse(run(['--tip', C, '--base', B, '--since', B, '--name', 'paths']).out);
  expect(p, d.status === 'ok' && d.defaultTip === moved && d.defaultIsAncestor === false, `a moved default: ${JSON.stringify(d)}`);
  expect(p, JSON.stringify(d.specDrift?.paths) === JSON.stringify(['openspec/specs/cap/spec.md']), `spec drift: ${JSON.stringify(d.specDrift)}`);
  const none = JSON.parse(run(['--tip', C, '--base', B, '--since', moved, '--name', 'paths']).out);
  expect(p, none.specDrift?.paths.length === 0, `no drift since the current tip: ${JSON.stringify(none.specDrift)}`);
  // Exact commits only; a stopped result exits 1 and changes nothing.
  const bad = run(['--tip', 'main', '--base', B]);
  expect(p, bad.status === 1 && JSON.parse(bad.out).reason === 'exact tip commit required', `a symbolic tip: ${bad.out}`);
  expect(p, snapshot(fx.repo) === before, 'integrate-paths changed a checkout or a ref');
  // Ambiguous ancestry stops (criss-cross default parents), as in v1.
  const left = fx.commit(fx.repo, {'l.txt': 'l\n'}, 'left'); G(fx.repo, ['checkout', '-q', '-b', 'right', moved]); const right = fx.commit(fx.repo, {'r.txt': 'r\n'}, 'right');
  const tree = treeOf(fx.repo, right);
  const CC = G(fx.repo, ['commit-tree', tree, '-p', left, '-p', right, '-m', 'topic']).trim(), TT = G(fx.repo, ['commit-tree', tree, '-p', right, '-p', left, '-m', 'default']).trim();
  const amb = JSON.parse(run(['--tip', CC, '--base', moved, '--expected-default', TT]).out);
  expect(p, amb.status === 'stopped' && /ambiguous/.test(amb.reason) && amb.paths.length === 0, `ambiguous ancestry: ${JSON.stringify(amb)}`);
  return p;
});

// ---- 5. integration-check (design D2): the carried v1 cases on K fixtures, the timeout mapping and each reuse condition.
await group(5, 'integration-check', async () => {
  const p = [], I = await kmod('bin/lib/integration-check.mjs');
  if (!I) { pending.push('integration-check: not built yet'); return p; }
  const decl = (cmd, extra = '') => `version: 1\ncommand: ${cmd}\ntimeout: 2\n${extra}`;
  // The declaration reader.
  expect(p, I.parseDeclaration('version: 1\ncommand: [node, x.mjs]\n').declaration?.timeoutSeconds === 300, 'the default timeout is not 300');
  for (const [text, reason] of [['version: 2\ncommand: [a]\n', 'bad-version'], ['version: 1\ncommand: []\n', 'empty-command'], ['version: 1\ncommand: [a]\ncolour: red\n', 'unknown-key:colour'],
    ['version: 1\ncommand: [a]\ntimeout: 601\n', 'timeout-above-ceiling'], ['version: 1\ncommand: [a]\nreuse-practice-pass: maybe\n', 'bad-reuse-practice-pass']])
    expect(p, I.parseDeclaration(text).reason?.startsWith(reason), `${JSON.stringify(text)} not refused ${reason}: ${JSON.stringify(I.parseDeclaration(text))}`);
  const fx = scratch({name: 'ic', files: {'.osgk/integration-check.yaml': decl('[node, check.cjs]'), 'check.cjs': "const fs=require('fs');const m=fs.readFileSync('mode.txt','utf8').trim();if(m==='pass')process.exit(0);if(m==='sleep')setTimeout(()=>{},5000);else{console.log('line\\x07 one');process.exit(3)}\n", 'mode.txt': 'pass\n'}});
  const def = G(fx.repo, ['rev-parse', 'main']).trim();
  const tip = fx.commit(fx.wt, {'b.txt': 'b\n'}), tree = treeOf(fx.repo, tip);
  const worktrees = () => G(fx.repo, ['worktree', 'list', '--porcelain']);
  const wtBefore = worktrees(), snap = snapshot(fx.repo);
  const pass = await I.runCheck({repo: fx.repo, tree, defaultCommit: def, parent: tip});
  expect(p, pass.status === 'pass' && pass.treeId === tree && pass.runs.length === 1 && pass.runs[0].exitCode === 0, `a pass: ${JSON.stringify(pass)}`);
  expect(p, worktrees() === wtBefore && snapshot(fx.repo) === snap && !/osgk-integration-check-/.test(G(fx.repo, ['worktree', 'list'])), 'the temporary checkout was not removed, or a checkout or ref changed');
  const failTree = treeWith(fx.repo, tip, {'mode.txt': 'fail\n'});
  const fail = await I.runCheck({repo: fx.repo, tree: failTree, defaultCommit: def});
  expect(p, fail.status === 'fail' && fail.exitCode === 3 && fail.reason === 'exit-code:3' && /line one/.test(fail.outputTail) && !/\x07/.test(fail.outputTail), `a fail with its code and a clean tail: ${JSON.stringify(fail)}`);
  // A timeout is fail, with its reason kept; a reported lock wait covers an overrun; a wait beyond it does not.
  const sleepTree = treeWith(fx.repo, tip, {'mode.txt': 'sleep\n'});
  const t0 = Date.now(), timed = await I.runCheck({repo: fx.repo, tree: sleepTree, defaultCommit: def});
  expect(p, timed.status === 'fail' && timed.reason === 'timeout after 2 s' && Date.now() - t0 < 4500, `a timeout: ${JSON.stringify(timed)}`);
  const covered = await I.runCheck({repo: fx.repo, tree: sleepTree, defaultCommit: def, readWait: () => 4});
  expect(p, covered.status === 'pass' || (covered.status === 'fail' && covered.reason === 'exit-code:0'), `an overrun covered by the lock wait: ${JSON.stringify({s: covered.status, r: covered.reason})}`);
  const beyond = await I.runCheck({repo: fx.repo, tree: sleepTree, defaultCommit: def, readWait: () => 1});
  expect(p, beyond.status === 'fail' && /^timeout after 2 s \(\+1 s lock wait\)$/.test(beyond.reason), `run time beyond the reported waits: ${JSON.stringify(beyond.reason)}`);
  // A start failure is a fail; no declaration is none-declared and runs nothing.
  const noStart = await I.runCheck({repo: fx.repo, tree: treeWith(fx.repo, tip, {'.osgk/integration-check.yaml': decl('[no-such-command-osgk]')}), defaultCommit: def});
  expect(p, noStart.status === 'fail' || noStart.runs.some(r => /start-failure/.test(r.reason ?? '')), `a start failure: ${JSON.stringify(noStart.runs)}`);
  const bare = scratch({name: 'none', files: {'.osgk/integration-check.yaml': null}});
  const nd = await I.runCheck({repo: bare.repo, tree: treeOf(bare.repo, 'HEAD'), defaultCommit: G(bare.repo, ['rev-parse', 'HEAD']).trim()});
  expect(p, nd.status === 'none-declared' && nd.runs.length === 0 && I.exitCodeForStatus(nd.status) === 0, `none declared: ${JSON.stringify(nd)}`);
  // The change's own, different declaration runs too, after the default's; both must pass.
  const twoTree = treeWith(fx.repo, tip, {'.osgk/integration-check.yaml': decl('[node, -e, "process.exit(4)"]')});
  const two = await I.runCheck({repo: fx.repo, tree: twoTree, defaultCommit: def});
  expect(p, two.runs.length === 2 && two.runs[0].declarationFrom === 'default' && two.runs[0].status === 'pass' && two.status === 'fail' && two.exitCode === 4, `two declarations: ${JSON.stringify(two.runs)}`);
  // In place: a dirty checkout fails and runs nothing.
  writeFileSync(join(fx.wt, 'dirt.txt'), 'x\n');
  const dirty = await I.runCheck({repo: fx.wt});
  expect(p, dirty.status === 'fail' && dirty.reason === 'dirty-checkout' && dirty.runs.length === 0, `a dirty checkout: ${JSON.stringify(dirty)}`);
  rmSync(join(fx.wt, 'dirt.txt'));
  // Reuse: each unmet condition names the first failed one and runs the check.
  const good = {integrationCheck: I.practiceCheck(fx.repo, pass, 'ic')};
  const viaCli = nodeRun('bin/integration-check.mjs', ['--tree', tree, '--default', def, '--practice', (() => { const f = join(fx.dir, 'practice.json'); writeFileSync(f, JSON.stringify(good)); return f; })(), '--repo', fx.repo]);
  expect(p, viaCli.status === 0 && /^pre-integration check: reused from /m.test(viaCli.out), `reuse through the command: ${viaCli.status} ${viaCli.out.slice(0, 200)}`);
  const ledgerOnly = treeWith(fx.repo, tip, {'openspec/changes/ic/ledger.md': 'completion entry\n'});
  const lr = await I.runCheck({repo: fx.repo, tree: ledgerOnly, defaultCommit: def, practice: good});
  expect(p, lr.status === 'reused' && lr.reason === 'only-ledger-differs' && I.exitCodeForStatus('reused') === 0, `only the ledger differs: ${JSON.stringify({s: lr.status, r: lr.reason})}`);
  const variants = [
    ['practice-unreadable', {integrationCheck: {status: 'pass'}}, tree, def],
    ['practice-unverified', {integrationCheck: {...good.integrationCheck, treeId: failTree}}, tree, def],
    ['practice-not-passed', {integrationCheck: {...good.integrationCheck, status: 'fail'}}, tree, def],
    ['target-changed', good, tree, tip],
    ['declaration-changed', good, twoTree, def],
    ['tree-differs:b.txt', good, treeWith(fx.repo, tip, {'b.txt': 'other\n'}), def],
  ];
  for (const [reason, practice, t, d] of variants) {
    const r = await I.runCheck({repo: fx.repo, tree: t, defaultCommit: d, practice});
    expect(p, r.status !== 'reused' && r.reuse?.reason === reason && r.runs.length > 0, `${reason}: ${JSON.stringify({s: r.status, reuse: r.reuse, runs: r.runs.length})}`);
  }
  // reuse-practice-pass: false turns reuse off.
  const optFx = scratch({name: 'opt', files: {'.osgk/integration-check.yaml': decl('[node, -e, "process.exit(0)"]', 'reuse-practice-pass: false\n')}});
  const oTip = optFx.commit(optFx.wt, {'b.txt': 'b\n'}), oDef = G(optFx.repo, ['rev-parse', 'main']).trim();
  const oPass = await I.runCheck({repo: optFx.repo, tree: treeOf(optFx.repo, oTip), defaultCommit: oDef});
  const opted = await I.runCheck({repo: optFx.repo, tree: treeOf(optFx.repo, oTip), defaultCommit: oDef, practice: {integrationCheck: I.practiceCheck(optFx.repo, oPass, 'opt')}});
  expect(p, opted.status === 'pass' && opted.reuse?.reason === 'opted-out', `reuse-practice-pass: false: ${JSON.stringify({s: opted.status, reuse: opted.reuse})}`);
  // The store: --name reads the saved practice result; with none saved the check runs and says so.
  const S = await kmod('bin/lib/practice-store.mjs');
  const none = nodeRun('bin/integration-check.mjs', ['--tree', tree, '--default', def, '--name', 'ic', '--repo', fx.repo, '--json']);
  expect(p, JSON.parse(none.out).status === 'pass' && /no saved practice result/.test(JSON.parse(none.out).practice ?? ''), `no saved practice result: ${none.out.slice(0, 200)}`);
  S.save(fx.repo, 'ic', 'practice', good);
  const saved = nodeRun('bin/integration-check.mjs', ['--tree', ledgerOnly, '--default', def, '--name', 'ic', '--repo', fx.repo, '--json']);
  expect(p, JSON.parse(saved.out).status === 'reused', `the saved practice result: ${saved.out.slice(0, 200)}`);
  return p;
});

// ---- 6. the archive rehearsal (design D2, D3): the carried v1 cases on K fixtures, the gate, the store and spec restoration.
// It runs the pinned OpenSpec 1.14.1 from the runtime store, because what is rehearsed is OpenSpec's archive.
let memoRt;
const realOpenspec = () => {
  const store = join(process.env.XDG_DATA_HOME || join(process.env.HOME, '.local/share'), 'osgk', 'rt');
  const gen = existsSync(store) ? readdirSync(store).find(d => d.startsWith('1.14.1-')) : null;
  const real = gen ? join(store, gen, 'node_modules/@fission-ai/openspec/bin/openspec.js') : null;
  // The pinned CLI itself answers `archive` and `validate`; a repeated read (`list`, `status`, `instructions`, `--version`) is answered once per run by the stand-in over it.
  return real && existsSync(real) ? (memoRt ??= openspecMemo(join(TMP, 'openspec-memo-rt'), real).bin ?? real) : null;
};
const SPEC = '# alpha Specification\n\n## Purpose\nAlpha does things for testing purposes here, at enough length to pass validation.\n\n## Requirements\n### Requirement: Alpha works\nThe system SHALL work.\n\n#### Scenario: One\n- **WHEN** a\n- **THEN** b\n\n#### Scenario: Two\n- **WHEN** c\n- **THEN** d\n';
const DELTA = (extra = '') => `## MODIFIED Requirements\n### Requirement: Alpha works\nThe system SHALL work better.${extra}\n\n#### Scenario: One\n- **WHEN** a\n- **THEN** b\n\n#### Scenario: Two\n- **WHEN** c\n- **THEN** d\n`;
function specFixture(name, {delta = DELTA(), decl, files = {}} = {}) {
  const fx = scratch({name, files: {...files, 'openspec/specs/alpha/spec.md': SPEC, 'openspec/config.yaml': 'schema: spec-driven\n', ...(decl ? {'.osgk/integration-check.yaml': decl} : {})}});
  const C = `openspec/changes/${name}`;
  fx.tip = fx.commit(fx.wt, {[`${C}/proposal.md`]: '## Why\nBecause we need to test the archive rehearsal properly here.\n\n## What Changes\n- Alpha changes.\n',
    [`${C}/tasks.md`]: '- [x] 1.1 Done. Proof: here.\n', [`${C}/ledger.md`]: '# ledger\n', [`${C}/specs/alpha/spec.md`]: delta});
  fx.def = G(fx.repo, ['rev-parse', 'main']).trim();
  return fx;
}
await group(6, 'archive rehearsal', async () => {
  const p = [], RH = await kmod('bin/lib/rehearsal.mjs'), S = await kmod('bin/lib/practice-store.mjs'), real = realOpenspec();
  if (!RH) { pending.push('rehearsal: not built yet'); return p; }
  if (!real) return [`OpenSpec 1.14.1 is not in the runtime store; the rehearsal needs the pinned CLI`];
  const env = cleanEnv({OSGK_OPENSPEC_CLI: real});
  const reh = (fx, o = {}) => RH.rehearse({repo: fx.wt, name: fx.name, defaultCommit: fx.def, env, ...o});
  const tmpCount = () => readdirSync(tmpdir()).filter(d => /^osgk-(archive-rehearsal|integration-check|spec-restoration|archive-from-ref)-/.test(d)).length, tmp0 = tmpCount();
  // A clean practice archive passes and changes no spec, change, ref, index or file; no declared check runs without the gate.
  let fx = specFixture('clean'); const snap = snapshot(fx.repo);
  let r = await reh(fx);
  expect(p, r.status === 'passed' && r.specCombination?.status === 'passed' && r.integrationCheck === undefined && /^[a-f0-9]{64}$/.test(r.syncedSpecs?.['openspec/specs/alpha/spec.md'] ?? '') && /^openspec\/changes\/archive\/\d{4}-\d{2}-\d{2}-clean$/.test(r.archivePath), `a clean practice archive: ${JSON.stringify({s: r.status, d: r.detail, c: r.specCombination})}`);
  expect(p, snapshot(fx.repo) === snap, 'the rehearsal changed a checkout or a ref');
  // A mixed-ending change artifact is archive-blocked with its path and the fix, before the practice archive.
  fx = specFixture('mixed', {delta: DELTA().replace('\n\n#### Scenario: One', '\r\n\r\n#### Scenario: One')});
  r = await reh(fx, {gate: true});
  expect(p, r.status === 'archive-blocked' && r.paths[0] === 'openspec/changes/mixed/specs/alpha/spec.md' && r.detail?.reason === 'mixed-line-endings' && !r.integrationCheck, `mixed line endings: ${JSON.stringify(r)}`);
  // The tree whitespace check names the spec path and Git's line diagnostic.
  fx = specFixture('space', {delta: DELTA(' ')});
  r = await reh(fx);
  expect(p, r.status === 'whitespace-failed' && r.paths.includes('openspec/specs/alpha/spec.md') && r.whitespace.findings.some(f => f.message === 'trailing whitespace.' && f.hint?.kind === 'completion-correctable'), `trailing whitespace: ${JSON.stringify({s: r.status, paths: r.paths, f: r.whitespace?.findings})}`);
  // A conflict with the default is reported with its class; nothing is resolved.
  fx = specFixture('clash'); fx.commit(fx.wt, {'a.txt': 'change side\n'}); fx.commit(fx.repo, {'a.txt': 'default side\n'}, 'clash'); fx.def = G(fx.repo, ['rev-parse', 'main']).trim();
  r = await reh(fx);
  expect(p, r.status === 'merge-conflict' && JSON.stringify(r.resolution) === JSON.stringify([{path: 'a.txt', class: 'judgment'}]) && r.mechanical === false, `a merge conflict: ${JSON.stringify(r)}`);
  // A preserved-evidence claim refuses: captured-evidence files are not a K concept.
  r = await reh(specFixture('claim'), {preservedEvidence: ['openspec/changes/claim/evidence/out.txt']});
  expect(p, r.status === 'setup-failed' && /^preserved-evidence-unsupported/.test(r.detail), `a preserved-evidence claim: ${JSON.stringify(r)}`);
  // The gate, with the default ahead: the checked tree is the merged tree; the practice result is saved, then reused.
  fx = specFixture('gate', {decl: 'version: 1\ncommand: [node, -e, "process.exit(require(\'fs\').existsSync(\'m.txt\') ? 0 : 5)"]\ntimeout: 30\n'});
  fx.commit(fx.repo, {'m.txt': 'default moved\n'}, 'default moves'); fx.def = G(fx.repo, ['rev-parse', 'main']).trim();
  r = await reh(fx, {gate: true, save: true});
  const listed = r.integrationCheck ? listing(fx.repo, r.integrationCheck.treeId) : [];
  expect(p, r.status === 'passed' && r.integrationCheck?.status === 'pass' && r.integrationCheck.targetCommit === fx.def && listed.some(x => x.path === 'm.txt') && listed.some(x => x.path.startsWith(`${r.archivePath}/`)) && !listed.some(x => x.path.startsWith('openspec/changes/gate/')), `the gate on the merged tree: ${JSON.stringify({s: r.status, ic: r.integrationCheck && {...r.integrationCheck, checkedTree: undefined, record: undefined}})}`);
  const saved = S.load(fx.wt, 'gate', 'practice');
  expect(p, saved?.integrationCheck?.status === 'pass' && saved.ledger === 'openspec/changes/gate/ledger.md' && r.saved === S.storePath(fx.wt, 'gate', 'practice'), `the saved practice result: ${JSON.stringify(saved && {s: saved.status, l: saved.ledger})}`);
  const I = await kmod('bin/lib/integration-check.mjs');
  const withLedger = treeWith(fx.repo, r.integrationCheck.treeId.length ? G(fx.repo, ['commit-tree', r.integrationCheck.treeId, '-m', 'x'], {}).trim() : 'HEAD', {[`${r.archivePath}/ledger.md`]: '# ledger\n\ncompletion entry\n'});
  const reused = await I.runCheck({repo: fx.wt, tree: withLedger, defaultCommit: fx.def, practice: saved});
  expect(p, reused.status === 'reused' && reused.reason === 'only-ledger-differs', `the saved result reused when only the archived ledger differs: ${JSON.stringify({s: reused.status, r: reused.reason, u: reused.reuse})}`);
  // A failing declared check leaves the change unarchived, reports the exit code and clears the store.
  fx.commit(fx.repo, {'m.txt': null}, 'default drops m'); fx.def = G(fx.repo, ['rev-parse', 'main']).trim();
  r = await reh(fx, {gate: true, save: true});
  expect(p, r.status === 'integration-check-failed' && r.detail?.integrationCheck?.exitCode === 5 && r.saved === null && S.load(fx.wt, 'gate', 'practice') === null && existsSync(join(fx.wt, 'openspec/changes/gate/proposal.md')), `a failing gate: ${JSON.stringify({s: r.status, e: r.detail?.integrationCheck?.exitCode, saved: r.saved})}`);
  // After a real archive: the comparison with the saved result passes; a divergence is restored from the pre-archive source.
  fx = specFixture('restore'); r = await reh(fx, {gate: true, save: true});
  const pre = G(fx.wt, ['rev-parse', 'HEAD']).trim();
  const arch = spawnSync(process.execPath, [real, 'archive', 'restore', '--yes'], {cwd: fx.wt, encoding: 'utf8', env});
  const practice = S.load(fx.wt, 'restore', 'practice');
  expect(p, arch.status === 0 && RH.compareSynced(fx.wt, practice).status === 'passed', `the comparison after a faithful archive: ${arch.stderr} ${JSON.stringify(RH.compareSynced(fx.wt, practice))}`);
  const specPath = join(fx.wt, 'openspec/specs/alpha/spec.md'), good = readFileSync(specPath);
  writeFileSync(specPath, good.toString().replace('work better', 'work differently')); writeFileSync(join(fx.wt, 'openspec/specs/alpha/extra.md'), 'unexpected\n');
  const div = RH.compareSynced(fx.wt, practice);
  expect(p, div.status === 'archive-divergence' && JSON.stringify(div.paths) === JSON.stringify(['openspec/specs/alpha/extra.md', 'openspec/specs/alpha/spec.md']) && div.detail.every(d => d.expected !== d.actual), `a divergence: ${JSON.stringify(div)}`);
  const rs = RH.restoreSpecs(fx.wt, {change: 'restore', sourceRef: pre, practice, env});
  expect(p, rs.status === 'restored' && rs.comparisons.regenerated === 'passed' && rs.comparisons.saved === 'passed' && readFileSync(specPath).equals(good) && !existsSync(join(fx.wt, 'openspec/specs/alpha/extra.md')), `the restoration: ${JSON.stringify(rs)}`);
  expect(p, G(fx.wt, ['status', '--porcelain', '--', 'openspec/specs']).trim() === '' || /spec\.md/.test(G(fx.wt, ['status', '--porcelain', '--', 'openspec/specs'])), 'the restoration touched a path outside openspec/specs');
  // A restoration that cannot regenerate the specs is a blocked stop, and changes nothing.
  writeFileSync(specPath, 'diverged\n');
  const bad = RH.restoreSpecs(fx.wt, {change: 'restore', sourceRef: fx.def, practice, env});
  expect(p, bad.status === 'restoration-failed' && /could not be regenerated/.test(bad.reason) && readFileSync(specPath, 'utf8') === 'diverged\n', `a failed restoration: ${JSON.stringify(bad)}`);
  // The command: --compare-synced reads the store; --restore stops blocked when it cannot restore.
  const cmp = nodeRun('bin/openspec-archive-rehearsal.mjs', ['restore', '--compare-synced', '--repo', fx.wt], {env: {OSGK_OPENSPEC_CLI: real}});
  expect(p, cmp.status === 1 && /^archive comparison: archive-divergence$/m.test(cmp.out) && /openspec\/specs\/alpha\/spec\.md: expected [0-9a-f]{64}, actual [0-9a-f]{64}/.test(cmp.out), `--compare-synced: ${cmp.status} ${cmp.out}`);
  const rcli = nodeRun('bin/openspec-archive-rehearsal.mjs', ['restore', '--restore', '--source-ref', pre, '--repo', fx.wt], {env: {OSGK_OPENSPEC_CLI: real}});
  expect(p, rcli.status === 0 && /^spec restoration: restored$/m.test(rcli.out) && readFileSync(specPath).equals(good), `--restore: ${rcli.status} ${rcli.out}`);
  const none = nodeRun('bin/openspec-archive-rehearsal.mjs', ['nosuch', '--compare-synced', '--repo', fx.wt]);
  expect(p, none.status === 1 && /^no-practice-result \(stop\)/.test(none.err), `no saved result: ${none.err}`);
  expect(p, tmpCount() === tmp0, 'a temporary copy or checkout was left');
  return p;
});

// ---- 7. openspec-archive (design D2): one case per result class, a second archive refused, no retry, flags only when passed.
await group(7, 'openspec-archive', async () => {
  const p = [], A = await kmod('bin/openspec-archive.mjs'), real = realOpenspec();
  if (!A) { pending.push('openspec-archive: not built yet'); return p; }
  if (!real) return ['OpenSpec 1.14.1 is not in the runtime store'];
  // A wrapper CLI: every call is logged; `archive` is the real one unless FAKE_ARCHIVE names a canned answer.
  const dir = join(TMP, 'oa-cli'); mkdirSync(dir, {recursive: true});
  const cli = join(dir, 'openspec'), log = join(dir, 'calls.log');
  writeFileSync(cli, `#!/bin/sh\necho "$*" >> ${JSON.stringify(log)}\nif [ "$1" = archive ] && [ -n "$FAKE_ARCHIVE" ]; then cat "$FAKE_ARCHIVE"; exit "\${FAKE_CODE:-0}"; fi\nexec ${JSON.stringify(process.execPath)} ${JSON.stringify(real)} "$@"\n`); chmodSync(cli, 0o755);
  const calls = () => existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n').filter(l => l.startsWith('archive ')) : [];
  const canned = (n, text) => { const f = join(dir, `${n}.json`); writeFileSync(f, text); return f; };
  const run = (fx, extra = {}, flags = {}) => { rmSync(log, {force: true}); return A.archive({repo: fx.wt, name: fx.name, env: cleanEnv({OSGK_OPENSPEC_CLI: cli, ...extra}), ...flags}); };
  // success: the real transaction, then a second archive is refused already-archived (stop) with no call.
  let fx = specFixture('arch-ok'), a = run(fx);
  expect(p, a.class === 'success' && /^openspec\/changes\/archive\/\d{4}-\d{2}-\d{2}-arch-ok$/.test(a.location) && a.specsUpdated === true && calls().length === 1 && calls()[0] === 'archive arch-ok --json --yes', `success: ${JSON.stringify(a)} ${calls()}`);
  a = run(fx);
  expect(p, a.refused === 'already-archived (stop)' && calls().length === 0, `a second archive: ${JSON.stringify(a)}`);
  const cliRun = nodeRun('bin/openspec-archive.mjs', ['arch-ok', '--repo', fx.wt], {env: {OSGK_OPENSPEC_CLI: cli}});
  expect(p, cliRun.status === 1 && /^already-archived \(stop\): change arch-ok exists only at its archive location/m.test(cliRun.out), `the command's refusal: ${cliRun.status} ${cliRun.out}`);
  // blocked: OpenSpec refuses (a MODIFIED header not in the accepted spec); called once, no retry with wider flags; the change stays active.
  fx = specFixture('arch-blocked', {delta: DELTA().replace('Alpha works', 'Not there')}); a = run(fx);
  expect(p, a.class === 'blocked' && /archive_spec_update_failed/.test(a.reason) && calls().length === 1 && !calls()[0].includes('--skip-specs') && !calls()[0].includes('--no-validate') && existsSync(join(fx.wt, 'openspec/changes/arch-blocked/proposal.md')), `blocked: ${JSON.stringify(a)} ${calls()}`);
  // warnings: a canned success with a warning.
  fx = specFixture('arch-warn');
  a = run(fx, {FAKE_ARCHIVE: canned('warn', JSON.stringify({archive: {change: 'arch-warn', path: join(fx.wt, 'openspec/changes/archive/2026-11-24-arch-warn'), specsUpdated: true}, status: [{severity: 'warning', code: 'w1', message: 'incomplete tasks'}]}))});
  expect(p, a.class === 'warnings' && a.warnings[0]?.code === 'w1' && calls().length === 1, `warnings: ${JSON.stringify(a)}`);
  // error: no JSON at all, exit 3; called once.
  a = run(fx, {FAKE_ARCHIVE: canned('err', 'segfault\n'), FAKE_CODE: '3'});
  expect(p, a.class === 'error' && /printed no JSON/.test(a.reason) && calls().length === 1, `error: ${JSON.stringify(a)}`);
  // The two flags only when passed.
  a = run(fx, {FAKE_ARCHIVE: canned('ok', JSON.stringify({archive: {path: join(fx.wt, 'x')}}))}, {skipSpecs: true, noValidate: true});
  expect(p, calls()[0] === 'archive arch-warn --json --yes --skip-specs --no-validate' && JSON.stringify(a.flags) === JSON.stringify(['--skip-specs', '--no-validate']), `the flags when passed: ${calls()}`);
  // A failing preflight stops before any archive call.
  a = run(fx, {FAKE_ARCHIVE: canned('ok2', '{}')}, {});
  const badCli = join(dir, 'old'); writeFileSync(badCli, '#!/bin/sh\necho 1.0.0\n'); chmodSync(badCli, 0o755);
  a = A.archive({repo: fx.wt, name: fx.name, env: cleanEnv({OSGK_OPENSPEC_CLI: badCli})});
  expect(p, a.refused === 'preflight-failed (stop)' && /pinned to 1\.14\.1/.test(a.text), `the preflight: ${JSON.stringify(a)}`);
  return p;
});

// ---- 8. link-inventory (design D2): one case per class, round-trip splices, code skipped, ambiguity, --archived.
await group(8, 'link-inventory', async () => {
  const p = [], L = await kmod('bin/lib/link-inventory.mjs');
  if (!L) { pending.push('link-inventory: not built yet'); return p; }
  const C = 'openspec/changes/links';
  const doc = [
    '# Links', '', 'See [the design](design.md), [a spec](../../specs/alpha/spec.md#req "The spec"), [up](<../../../docs/a b.md?x=1#f>),',
    '[encoded](../../../docs/a%20b.md), ![img](../../../docs/pic.png \'Pic\'), [here](#top), [web](https://example.com/x), [proto](//cdn.example.com/y),',
    '[root](/README.md), [odd](../../../docs/a(b.md), [esc](../../../docs/a\\_b.md).', '',
    '```', '[fenced](../../../docs/no.md)', '```', '', 'Inline `[code](../../../docs/no.md)` is skipped.', '',
    '[ref]: ../../../docs/a%20b.md "Ref title"', ''].join('\n');
  const fx = scratch({name: 'links', files: {'docs/a b.md': 'a\n', 'docs/pic.png': 'png\n', 'openspec/specs/alpha/spec.md': '# alpha\n',
    [`${C}/proposal.md`]: doc, [`${C}/design.md`]: '# design\n[back](proposal.md)\n',
    'docs/index.md': `[the change](../${C}/proposal.md#why) and [unrelated](a%20b.md)\n`, 'scripts/run.sh': `cat ${C}/tasks.md\n`}});
  const inv = L.inventory(fx.repo, 'links', {date: '2026-11-24'});
  const by = lit => inv.links.find(l => l.literal === lit);
  const want = {'design.md': 'repository-local relative path', '../../specs/alpha/spec.md#req': 'repository-local relative path', '../../../docs/a b.md?x=1#f': 'repository-local relative path',
    '#top': 'fragment-only', 'https://example.com/x': 'external or protocol-relative', '//cdn.example.com/y': 'external or protocol-relative', '/README.md': 'root-relative'};
  for (const [lit, cls] of Object.entries(want)) expect(p, by(lit)?.class === cls, `${lit}: ${JSON.stringify(by(lit))}`);
  const unsup = inv.links.filter(l => l.class === 'unsupported or ambiguous');
  expect(p, unsup.length === 2 && unsup.every(l => l.reason), `the uncertain destinations: ${JSON.stringify(unsup)}`);
  expect(p, !inv.links.some(l => (l.literal ?? '').includes('no.md')), 'fenced or inline code was read');
  expect(p, by('design.md').rewrite === null && by('../../specs/alpha/spec.md#req').rewrite?.destination === '../../../specs/alpha/spec.md#req', `rewrites inside and outside the folder: ${JSON.stringify([by('design.md').rewrite, by('../../specs/alpha/spec.md#req').rewrite])}`);
  expect(p, inv.incoming.length === 1 && inv.incoming[0].source === 'docs/index.md' && inv.incoming[0].rewrite?.destination === '../openspec/changes/archive/2026-11-24-links/proposal.md#why', `incoming: ${JSON.stringify(inv.incoming)}`);
  expect(p, JSON.stringify(inv.dependencies) === JSON.stringify([{path: 'scripts/run.sh', line: 1}]), `dependencies: ${JSON.stringify(inv.dependencies)}`);
  // Round trip: splice the rewrites into the bytes; only the path parts change, and every rewritten link resolves from the archive.
  const bytes = readFileSync(join(fx.repo, C, 'proposal.md')), rw = inv.links.filter(l => l.source === `${C}/proposal.md` && l.rewrite).map(l => l.rewrite);
  const out = L.splice(bytes, rw).toString();
  for (const s of ['[a spec](../../../specs/alpha/spec.md#req "The spec")', '[up](<../../../../docs/a b.md?x=1#f>)', '[encoded](../../../../docs/a%20b.md)', "![img](../../../../docs/pic.png 'Pic')", '[ref]: ../../../../docs/a%20b.md "Ref title"', '[here](#top)', '[root](/README.md)', '[the design](design.md)'])
    expect(p, out.includes(s), `the splice kept the encoding, brackets, title, query and fragment: ${s}`);
  expect(p, out.length - doc.length === rw.length * 3, `only path spans changed: ${out.length - doc.length} bytes for ${rw.length} rewrites`);
  // --archived: archive by hand (move the folder, apply the rewrites), then verify; a broken rewrite fails.
  const S = await kmod('bin/lib/practice-store.mjs');
  const save = nodeRun('bin/link-inventory.mjs', ['links', '--date', '2026-11-24', '--save', '--repo', fx.repo]);
  expect(p, save.status === 0 && S.load(fx.repo, 'links', 'links')?.archived === 'openspec/changes/archive/2026-11-24-links', `--save: ${save.status} ${save.out.slice(-300)}`);
  const A = 'openspec/changes/archive/2026-11-24-links';
  mkdirSync(join(fx.repo, 'openspec/changes/archive'), {recursive: true}); G(fx.repo, ['mv', C, A]);
  writeFileSync(join(fx.repo, A, 'proposal.md'), out);
  writeFileSync(join(fx.repo, 'docs/index.md'), L.splice(readFileSync(join(fx.repo, 'docs/index.md')), inv.incoming.map(l => l.rewrite)));
  let v = nodeRun('bin/link-inventory.mjs', ['links', '--archived', '--repo', fx.repo]);
  expect(p, v.status === 0 && /^link-inventory --archived: verified \(\d+ repository-local links\)/m.test(v.out), `--archived after a faithful move: ${v.status} ${v.out}`);
  writeFileSync(join(fx.repo, A, 'proposal.md'), doc);
  v = nodeRun('bin/link-inventory.mjs', ['links', '--archived', '--repo', fx.repo]);
  expect(p, v.status === 1 && /does not resolve from the archived location/.test(v.out), `--archived with the rewrites not applied: ${v.status} ${v.out}`);
  // No saved inventory: recomputed from HEAD (the pre-archive commit) and said so.
  S.clear(fx.repo, 'links', 'links'); writeFileSync(join(fx.repo, A, 'proposal.md'), out);
  v = nodeRun('bin/link-inventory.mjs', ['links', '--archived', '--repo', fx.repo]);
  expect(p, v.status === 0 && /recomputed from HEAD/.test(v.out), `--archived with no saved inventory: ${v.status} ${v.out}`);
  return p;
});

// A change carried to `delivery passed` (groups 9 and 10).
// A completion step that answers `pre-integration check running` is repeated until it ends (task 3.1: the check runs in the background); the earlier outputs stay in front of the last.
const settle = async one => { const text = x => `${x?.output ?? ''}${x?.out ?? ''}`; let x = await one(), seen = ''; for (let i = 0; i < 240 && /pre-integration check running \(log/.test(text(x)); i++) { seen += `${text(x)}\n`; await new Promise(r => setTimeout(r, 200)); x = await one(); } return seen ? {...x, ...('out' in x ? {out: `${seen}${x.out ?? ''}`} : {output: `${seen}${x.output ?? ''}`})} : x; };
const hd = (n, kind, action, route, extra = '') => `entry: ${n}\nkind: ${kind}\nrecord: change-ledger\nchange: NAME\naction: ${action}\nroute: ${route}\ndate: 2026-11-23\nsession: s-${n}\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: ${kind} ${n}\n${extra}`;
// A drafted blocker entry (the change.complete blocked route needs one: task 2.1 of change kit-breaking-defect-fixes).
const BLOCKER = (nm, n) => `\n---\n\n${hd(n, 'blocker', 'change.complete', 'blocked', 'task: none\nstep: ready-to-archive\nof: none\nsafety: no\nstop: pre-integration check\n').replace('NAME', nm)}\n## What stopped\nthe check failed\n\n## What was tried\nnone\n\n## Best explanation\nunknown\n\n## What would unblock it\nfix it\n\n## Remaining work\nnone\n`;
const ORIGIN = nm => `# Change ledger · change ${nm}\n\n---\n\n${hd(1, 'origin', 'change.propose', 'meaning written', 'idea: one\nitem: none\n').replace('NAME', nm)}\n## Planning only\nnone\n`;
const EVID = (nm, n) => `\n---\n\n${hd(n, 'evidence', 'execute.worker', 'return', 'task: 1.1\noutcome: done\n').replace('NAME', nm)}\n## Claim\ntask 1.1\n`;
const PASSED = (nm, n, reviewed, route = 'delivery passed') => `\n---\n\n${hd(n, 'review', 'review.delivery', route, 'result: pass\nof: 2\n').replace('NAME', nm)}\n## Coverage and rigor\nreviewed commit: ${reviewed}\n\n## Isolation\nnone\n\n## Lines\n\n## Limitations\nnone\n`;
const tr = (from, route, nm) => `${route}\n\nOsgk-From: ${from}\nOsgk-Route: ${route}\nOsgk-Target: change/${nm}\n`;
// A change carried to `delivery passed`: the delivery commit (tasks done), then the review entry.
const build = (nm, {review = true, route, files = {}, branch = {}} = {}) => {
  const fx = specFixture(nm, {files}), C = `openspec/changes/${nm}`, L = join(fx.wt, C, 'ledger.md');
  writeFileSync(L, ORIGIN(nm) + EVID(nm, 2));
  fx.delivery = fx.commit(fx.wt, {'b.txt': 'b\n', ...branch}, tr('change.execute', 'tasks done', nm));
  if (review) { appendFileSync(L, PASSED(nm, 3, fx.delivery, route)); fx.tip = fx.commit(fx.wt, {}, tr('review.delivery', route ?? 'delivery passed', nm)); }
  fx.place = {primary: fx.repo, top: fx.wt, branch: `change/${nm}`};
  return fx;
};
// ---- 9. change.complete: admission in D1's order, the archived-change admission, and the start (reads only, D1's list).
await group(9, 'change.complete admission and start', async () => {
  const p = [], M = await kmod('bin/lib/complete.mjs'), real = realOpenspec();
  if (!M) { pending.push('change.complete: not built yet'); return p; }
  if (!real) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  const env = cleanEnv({OSGK_OPENSPEC_CLI: real});
  const admit = (fx, o = {}) => M.admitComplete({place: fx.place, name: fx.name, env, ...o});
  // each refusal, in order, and that it writes nothing
  let fx = build('cc-ok'), snap = snapshot(fx.repo), a = admit(fx);
  expect(p, a.ok && a.delivery === fx.delivery && a.review.number === 3 && !a.archived && snapshot(fx.repo) === snap, `admitted: ${JSON.stringify(a).slice(0, 300)}`);
  a = M.admitComplete({place: fx.place, name: 'nope', env});
  expect(p, a.code === 'no-change' && /no branch change\/nope/.test(a.message), `no-change: ${a.message}`);
  fx = build('cc-nodp', {review: false}); a = admit(fx);
  expect(p, a.code === 'no-delivery-passed', `no-delivery-passed: ${a.message}`);
  fx = build('cc-find', {route: 'findings'}); a = admit(fx);
  expect(p, a.code === 'no-delivery-passed', `a findings review is no delivery passed: ${a.message}`);
  fx = build('cc-moved'); fx.commit(fx.wt, {'c.txt': 'c\n'}); a = admit(fx);
  expect(p, a.code === 'delivery-moved' && /c\.txt/.test(a.message), `delivery-moved: ${a.message}`);
  fx = build('cc-recs'); fx.commit(fx.wt, {[`openspec/changes/cc-recs/units/u.md`]: 'u\n'}); a = admit(fx);
  expect(p, a.ok, `a records-only commit after the review admits: ${a.message}`);
  fx = build('cc-pf'); a = M.admitComplete({place: fx.place, name: fx.name, env: cleanEnv({OSGK_OPENSPEC_CLI: '/nonexistent/openspec'})});
  expect(p, a.code === 'preflight-failed', `preflight-failed: ${a.message}`);
  fx = build('cc-wc'); a = M.admitComplete({place: {primary: fx.repo, top: fx.repo, branch: 'main'}, name: fx.name, env});
  expect(p, a.code === 'wrong-checkout' && a.message.includes(fx.wt), `wrong-checkout: ${a.message}`);
  // the archived-change admission: only the archive folder, the specs it touched and the records changed after the review
  fx = build('cc-arch');
  const A = 'openspec/changes/archive/2026-11-24-cc-arch';
  mkdirSync(join(fx.wt, 'openspec/changes/archive'), {recursive: true}); G(fx.wt, ['mv', 'openspec/changes/cc-arch', A]);
  writeFileSync(join(fx.wt, 'openspec/specs/alpha/spec.md'), SPEC.replace('SHALL work.', 'SHALL work better.')); fx.commit(fx.wt, {}, 'archive');
  a = admit(fx);
  expect(p, a.ok && a.archived && a.folder === A, `the archived change: ${a.message ?? JSON.stringify(a).slice(0, 200)}`);
  fx.commit(fx.wt, {'d.txt': 'd\n'}); a = admit(fx);
  expect(p, a.code === 'delivery-moved' && /d\.txt/.test(a.message) && /own earlier effects/.test(a.message), `an archived change with another path: ${a.message}`);
  // the start's block: reads only, every item of D1's list
  fx = build('cc-start'); a = admit(fx); snap = snapshot(fx.repo);
  const b = M.completeBlock({repo: fx.repo, wt: fx.wt, name: fx.name, ad: a, defaultRef: 'main', env});
  for (const [what, re] of [['the delivery review', /^delivery review: change ledger entry 3 \(review\.delivery, route delivery passed\)/m], ['evidence per item', /^- entry 2 \(evidence, task 1\.1\)/m],
    ['done items', /^the intent's done items/m], ['success measures', /^the intent's success measures/m], ['ledger-query acceptance', /^ledger-query acceptance:\n(?!default branch unknown)/m], ['the policy', /^project-context \(the publication policy/m],
    ['--origin', /osgk follow-up list --origin "change cc-start"\), recommendation:/], ['--for', /osgk follow-up list --for "change cc-start"\), recommendation:/], ['--orphaned', /osgk follow-up list --orphaned\), recommendation:/], ['the cleanup list', /^cleanup list \(osgk cleanup list --for cc-start\):\ncleanup list \(for change cc-start\): /m]])
    expect(p, re.test(b), `the start prints ${what}: ${b.slice(0, 1500)}`);
  expect(p, snapshot(fx.repo) === snap, 'the start wrote something');
  return p;
});

// ---- 10. change.complete's steps (Automated Evidence 3) and the blocked route before and after the archive.
function fixtureSession(dir, {cwd, reference, states = []}) {
  mkdirSync(dir, {recursive: true});
  const lines = [{type: 'session', version: 3, id: reference, timestamp: '2026-11-24T00:00:00.000Z', cwd}];
  let parent = null, n = 0;
  const add = e => { const i = `e${++n}`; lines.push({...e, id: i, parentId: parent}); parent = i; };
  add({type: 'message', message: {role: 'user', content: 'hello'}});
  for (const st of states) add({type: 'custom', customType: 'osgk.session', data: {schema: 'osgk-session/v1', reference, ...st}});
  const file = join(dir, `2026-11-24T00-00-00-000Z_${reference}.jsonl`);
  writeFileSync(file, lines.map(l => JSON.stringify(l)).join('\n') + '\n');
  return file;
}
let sessionsMade = 0;
async function completeSession(fx, cli, profile = 'planner') {
  const A = await kmod('bin/lib/session-adapter.mjs'), ref = `sess-c-${++sessionsMade}`, dir = join(TMP, `sessions-${sessionsMade}`);
  const env = cleanEnv({OSGK_OPENSPEC_CLI: cli, PI_SESSION_ID: ref, PI_SESSION_FILE: fixtureSession(dir, {cwd: fx.wt, reference: ref, states: [{label: {mode: 'GOVERNED', target: `change ${fx.name}`, action: 'change.complete'}, profile}]}), TMPDIR: join(TMP, 'labelled-tmp')});
  const rd = A.requestDir(ref, env); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/1\n');
  return {env, me: A.caller(env)};
}
async function readCard(s, action) {
  const A = await kmod('bin/lib/session-adapter.mjs'), D = await kmod('bin/lib/delivery.mjs'), dir = A.requestDir(s.me.reference, s.env), m = D.splitBodies(readFileSync(join(dir, D.newestCard(dir)), 'utf8')).length;
  for (let n = 1; n <= m; n++) {
    const file = s.me.file ?? s.env.PI_SESSION_FILE, lines = readFileSync(file, 'utf8').trimEnd().split('\n'), last = JSON.parse(lines.at(-1));
    appendFileSync(file, JSON.stringify({type: 'message', id: `tr${lines.length}`, parentId: last.id ?? null, message: {role: 'toolResult', content: [{type: 'text', text: D.partOf(s.me.reference, n, action, s.env)}]}}) + '\n');
  }
}
await group(10, 'change.complete steps and the blocked route', async () => {
  const p = [], M = await kmod('bin/lib/complete.mjs'), S = await kmod('bin/lib/complete-steps.mjs'), ST = await kmod('bin/lib/practice-store.mjs'), AC = await kmod('bin/action.mjs'), real = realOpenspec();
  if (!S) { pending.push('change.complete steps: not built yet'); return p; }
  if (!real) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  const env = cleanEnv({OSGK_OPENSPEC_CLI: real}), DESIGN = '# Design\n\n## Self-check\nChecked.\n';
  const mk = nm => build(nm, {files: {'docs/index.md': `# Index\n\nSee [the proposal](../openspec/changes/${nm}/proposal.md).\n`}, branch: {[`openspec/changes/${nm}/design.md`]: DESIGN}});
  const step1 = async (fx, id, o = {}) => { const a = M.admitComplete({place: fx.place, name: fx.name, env}); if (!a.ok) return {refused: a.message}; return S.runStep({ad: a, repo: fx.repo, name: fx.name, step: id, defaultRef: 'main', env, ...o}); };
  // the completion steps run a declared check in the background (task 3.1): the cases read the finished result, so a `running` answer is repeated until it ends
  const step = async (fx, id, o = {}) => { return o.raw ? step1(fx, id, o) : settle(() => step1(fx, id, o)); };
  const wtState = fx => JSON.stringify([G(fx.wt, ['rev-parse', 'HEAD']), G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']), G(fx.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), G(fx.wt, ['diff', 'HEAD'])]);
  const twice = async (fx, id, what, ok, o) => { const r1 = await step(fx, id, o), s1 = wtState(fx), r2 = await step(fx, id, o), s2 = wtState(fx);
    expect(p, ok(r1), `${what}: ${r1.message ?? r1.refused ?? r1.output}`); expect(p, s1 === s2 && ok(r2), `${what} rerun changed something or failed: ${r2.message ?? r2.output}`); return r2; };
  const fx = mk('cs-ok'); let snap = snapshot(fx.repo);
  // before ready-to-archive: archive-change refuses step-order naming it
  let r = await step(fx, 'archive-change');
  expect(p, r.code === 'step-order' && /--step ready-to-archive first/.test(r.message) && snapshot(fx.repo) === snap, `archive-change before ready-to-archive: ${r.message ?? r.output}`);
  // ready-to-archive (reads only; saves to the store), twice
  r = await twice(fx, 'ready-to-archive', 'ready-to-archive', x => x.ok && /^\| guard \| result \| from \|$/m.test(x.output) && /no guard failed\./.test(x.output) && /next: \.\/osgk change\.complete cs-ok --step resolve-before-archive$/m.test(x.output));
  expect(p, snapshot(fx.repo) === snap && ST.load(fx.wt, fx.name, 'practice')?.status === 'passed' && ST.load(fx.wt, fx.name, 'links')?.incoming?.length === 1, `ready-to-archive saved the practice result and the links, and changed nothing else: ${r.output?.slice(0, 600)}`);
  // resolve-before-archive: nothing to resolve, twice; the later steps refuse step-order
  await twice(fx, 'resolve-before-archive', 'resolve-before-archive', x => x.ok && /nothing to resolve\./.test(x.output));
  r = await step(fx, 'links-and-integration-check');
  expect(p, r.code === 'step-order' && /--step archive-change first/.test(r.message), `links before the archive: ${r.message ?? r.output}`);
  r = await step(fx, 'record-completion');
  expect(p, r.code === 'step-order' && /--step links-and-integration-check first/.test(r.message), `record-completion before the links step: ${r.message ?? r.output}`);
  expect(p, snapshot(fx.repo) === snap, 'a refused step or a read-only step changed something');
  // the blocked route before the archive: the generic change commit (only the change folder)
  const s = await completeSession(fx, real), st = AC.start({action: 'change.complete', slug: fx.name, cwd: fx.wt, env: s.env, me: s.me, find: () => ({planner: null, sessions: []})});
  await readCard(s, 'change.complete');
  const goRoute = (name, o = {}) => { try { return AC.route({action: 'change.complete', routeName: name, cwd: fx.wt, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), launch: {doReturn: () => ({result: 'delivered'}), startRun: () => ({r: {result: 'refused'}})}, ...o}); } catch (e) { return {error: e.message}; } };
  expect(p, st.output && /start the completion worker: \.\/osgk session start --profile worker --target "change cs-ok" --action change\.complete/.test(readFileSync(join((await kmod('bin/lib/session-adapter.mjs')).requestDir(s.me.reference, s.env), (await kmod('bin/lib/delivery.mjs')).newestCard((await kmod('bin/lib/session-adapter.mjs')).requestDir(s.me.reference, s.env))), 'utf8')), `the planner's start names the hand-on (K2 D9 migration): ${st.output?.slice(0, 300)}`);
  // archive-change, twice (the second establishes it was archived and does not call openspec-archive again)
  r = await step(fx, 'archive-change');
  const arch = S.archiveState(fx.wt, fx.name).archived;
  expect(p, r.ok && /openspec-archive: success/.test(r.output) && /comparison with the saved practice result: passed/.test(r.output) && arch && !existsSync(join(fx.wt, `openspec/changes/${fx.name}`)), `archive-change: ${r.message ?? r.output}`);
  let s1 = wtState(fx); r = await step(fx, 'archive-change');
  expect(p, r.ok && /already archived at .*openspec-archive is not called again/.test(r.output) && /comparison with the saved practice result: passed/.test(r.output) && wtState(fx) === s1, `archive-change rerun: ${r.message ?? r.output}`);
  // the links step: the saved rewrites, the check; rerun skips what is applied
  r = await step(fx, 'links-and-integration-check');
  expect(p, r.ok && /link rewrites: applied docs\/index\.md \(1\)/.test(r.output) && /link-inventory --archived: verified/.test(r.output) && /pre-integration check: (pass|reused)/.test(r.output) && /checked tree: [0-9a-f]{40}/.test(r.output), `links-and-integration-check: ${r.message ?? r.output}`);
  expect(p, readFileSync(join(fx.wt, 'docs/index.md'), 'utf8').includes(`../${arch}/proposal.md`), `docs/index.md was not rewritten to the archive: ${readFileSync(join(fx.wt, 'docs/index.md'), 'utf8')}`);
  s1 = wtState(fx); r = await step(fx, 'links-and-integration-check');
  expect(p, r.ok && /link rewrites: applied none; skipped docs\/index\.md \(1, already applied\)/.test(r.output) && wtState(fx) === s1, `links rerun: ${r.message ?? r.output}`);
  // inventory-changed: a saved inventory that the recomputed one differs from
  const saved = ST.load(fx.wt, fx.name, 'links'); ST.save(fx.wt, fx.name, 'links', {...saved, dependencies: [{path: 'x.sh', line: 1}]});
  r = await step(fx, 'links-and-integration-check');
  expect(p, r.code === 'inventory-changed' && wtState(fx) === s1, `inventory-changed: ${r.message ?? r.output}`);
  // a missing saved inventory: recomputed from HEAD, and said so
  ST.clear(fx.wt, fx.name, 'links'); r = await step(fx, 'links-and-integration-check');
  expect(p, r.ok && /recomputed from HEAD/.test(r.output) && wtState(fx) === s1, `links with no saved inventory: ${r.message ?? r.output}`);
  ST.save(fx.wt, fx.name, 'links', saved);
  // record-completion drafts the entry's facts over an approved: no acceptance entry, which it does not cite (FI3); a rerun
  // drafts no second entry
  const LA = join(fx.wt, S.ledgerPath(fx.wt, fx.name));
  appendFileSync(LA, `\n---\n\n${hd(4, 'acceptance', 'change.complete', 'not accepted', 'of: 3\napproved: no\nrealized: not asked\n').replace('NAME', fx.name)}\n## Accepted\n1. not accepted.\n\n## Delivery commit\n${fx.delivery}, entry 3.\n\n## Approval\nno.\n\n## Realized\nnot asked.\n`);
  r = await step(fx, 'record-completion');
  const L = readFileSync(join(fx.wt, arch, 'ledger.md'), 'utf8');
  expect(p, r.ok && /drafted completion entry 5 in .*\(route pending\)/.test(r.output) && /\n---\n\n# 5 · completion · change\.complete \/ pending\n\nentry: 5\nkind: completion$/m.test(L) && /^authority: <the owner's yes at owner-acceptance>$/m.test(L) && L.includes(`Delivery commit accepted: ${fx.delivery}`) && /^## Pre-integration check\nBefore the archive: pre-integration check: pass on tree [0-9a-f]{40}/m.test(L) && /follow-ups: none unconfirmed or open\./.test(r.output), `record-completion: ${r.message ?? r.output}\n${L.slice(-1500)}`);
  // task 5.1: the success measures and the pending line are drafted from the intent's numbered measures; the fixture's intent has none
  expect(p, /^pending: none$/m.test(L) && /^## Success measures\nnone: the intent names no numbered success measure\./m.test(L), `record-completion: no measures drafted as none: ${L.slice(-900)}`);
  { const CS = await import(pathToFileURL(join(K, 'bin/lib/complete-steps.mjs')).href), m = CS.measuresFrom('## Measures of success\nNumbered. How.\n\n1. Success 1: fewer rounds — confirmed: at completion\n2. Success 2: less time per change, read later\n   across two changes — confirmed: in real use\n\n## Open questions\n1. q\n');
    expect(p, /^1\. Success 1: fewer rounds/m.test(m.text) && /^2\. Success 2: less time per change, read later across two changes/m.test(m.text) && /^   <confirmed, with what confirmed it; or pending/m.test(m.text) && m.pending.startsWith('<') && !/Open questions|\bq\b/.test(m.text), `measuresFrom: ${JSON.stringify(m)}`); }
  s1 = wtState(fx); r = await step(fx, 'record-completion');
  expect(p, r.ok && /already in .*not drafted again/.test(r.output) && wtState(fx) === s1, `record-completion rerun: ${r.message ?? r.output}`);
  // the blocked route after the archive: an unrelated dirty path refuses scope (stop); the action's own effects commit
  const head = G(fx.wt, ['rev-parse', 'HEAD']).trim();
  writeFileSync(join(fx.wt, 'z.txt'), 'z\n');
  // task 2.1: the blocked route with no drafted blocker entry is refused, and nothing is committed
  r = goRoute('blocked');
  expect(p, /^no-blocker-entry \(retry-safe\)/.test(r.error ?? '') && /--kind blocker --step/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']).trim() === head, `blocked with no blocker entry: ${r.error ?? r.output}`);
  appendFileSync(LA, BLOCKER(fx.name, 6));
  r = goRoute('blocked');
  expect(p, /^scope \(stop\): .*z\.txt/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']).trim() === head, `blocked after the archive with z.txt: ${r.error ?? r.output}`);
  rmSync(join(fx.wt, 'z.txt'));
  // the drafted completion entry is not the blocked route's: put the ledger back to its committed state plus nothing
  writeFileSync(join(fx.wt, arch, 'ledger.md'), L.slice(0, L.lastIndexOf('\n---\n\nentry: 4')) + '\n' + BLOCKER(fx.name, 4));
  r = goRoute('blocked');
  const files = r.commit ? G(fx.wt, ['show', '--no-renames', '--name-only', '--format=', r.commit]).trim().split('\n').sort() : [];
  expect(p, r.commit && files.includes('docs/index.md') && files.includes('openspec/specs/alpha/spec.md') && files.some(f => f.startsWith(`${arch}/`)) && files.includes(`openspec/changes/${fx.name}/proposal.md`) && /\nOsgk-From: change\.complete\nOsgk-Route: blocked\n/.test(G(fx.wt, ['log', '-1', '--format=%B', r.commit])) && G(fx.wt, ['status', '--porcelain']).trim() === '', `blocked after the archive: ${r.error ?? r.output} ${files.join(', ')}`);
  // after the blocked commit the change is admitted as archived, and the steps rerun from the committed archive
  const a = M.admitComplete({place: fx.place, name: fx.name, env});
  expect(p, a.ok && a.archived, `admission after the blocked commit: ${a.message ?? 'ok'}`);
  r = await step(fx, 'archive-change');
  expect(p, r.ok && /already archived/.test(r.output), `archive-change after the blocked commit: ${r.message ?? r.output}`);
  // resolve-before-archive with a mechanical correction: listed without --apply (nothing written), applied with it
  const fr = build('cs-fix', {branch: {'openspec/changes/cs-fix/design.md': DESIGN, 'openspec/changes/cs-fix/tasks.md': '- [x] 1.1 Done. Proof: here.\n\n\n'}});
  s1 = wtState(fr); r = await step(fr, 'resolve-before-archive');
  expect(p, r.ok && /correction · formatting: blank lines at the end of a change file · openspec\/changes\/cs-fix\/tasks\.md: remove 2 bytes/.test(r.output) && /--step resolve-before-archive --apply/.test(r.output) && wtState(fr) === s1, `resolve-before-archive lists: ${r.message ?? r.output}`);
  r = await step(fr, 'resolve-before-archive', {apply: true});
  expect(p, r.ok && /applied 1 formatting correction; the rehearsal now: passed/.test(r.output) && readFileSync(join(fr.wt, 'openspec/changes/cs-fix/tasks.md'), 'utf8') === '- [x] 1.1 Done. Proof: here.\n', `resolve-before-archive --apply: ${r.message ?? r.output}`);
  // the blocked route before the archive: the generic change commit of the change folder only
  const fb = mk('cs-pre'), sb = await completeSession(fb, real);
  AC.start({action: 'change.complete', slug: fb.name, cwd: fb.wt, env: sb.env, me: sb.me, find: () => ({planner: null, sessions: []})}); await readCard(sb, 'change.complete');
  writeFileSync(join(fb.wt, `openspec/changes/${fb.name}/notes.md`), 'n\n');
  appendFileSync(join(fb.wt, `openspec/changes/${fb.name}/ledger.md`), BLOCKER(fb.name, 9));
  try { r = AC.route({action: 'change.complete', routeName: 'blocked', cwd: fb.wt, env: sb.env, me: sb.me, find: () => ({planner: null, sessions: []}), launch: {doReturn: () => ({result: 'delivered'}), startRun: () => ({r: {result: 'refused'}})}}); } catch (e) { r = {error: e.message}; }
  const fbFiles = r.commit ? G(fb.wt, ['show', '--name-only', '--format=', r.commit]).trim() : '';
  expect(p, r.commit && fbFiles.split("\n").sort().join(",") === [`openspec/changes/${fb.name}/ledger.md`, `openspec/changes/${fb.name}/notes.md`].join(",") && !/not-built/.test(r.output) && /\nrun: review\.dispose · target change |start review\.dispose once the refusal is cleared/.test(r.output), `blocked before the archive (C6 D7: handed to review.dispose): ${r.error ?? r.output} [${fbFiles}]`);
  // Governed cutover 9.2 (Change Review round 1, findings 3 and 4): a change that edits a rule has the entry files regenerated right after
  // archive-change; the checked tree holds them, and no guard exempts them, so a later hand edit is stopped.
  {
    const E = await kmod('bin/lib/entry-files.mjs'), I = await kmod('bin/install.mjs'), kd = join(TMP, 'ef-kit');
    mkdirSync(kd); G(kd, ['init', '-q', '-b', 'main']); I.install(kd);
    const kit = {}, walkKit = (rel = '') => { for (const e of readdirSync(join(kd, rel), {withFileTypes: true})) { const r = rel ? `${rel}/${e.name}` : e.name; if (e.name === '.git') continue; if (e.isDirectory()) walkKit(r); else kit[r] = readFileSync(join(kd, r)); } };
    walkKit();
    const rule = kit['.openspec-kit/framework.md'].toString().replace('**One default route.**', '**One default route (edited).**');
    const fe = build('cs-ef', {files: kit, branch: {'.openspec-kit/framework.md': rule}});
    expect(p, E.checkEntryFiles({root: fe.wt}).status === 'ok', `the entry-file check before the archive: ${JSON.stringify(E.checkEntryFiles({root: fe.wt}))}`);
    for (const id of ['ready-to-archive', 'resolve-before-archive']) { const x = await step(fe, id); expect(p, x.ok, `cs-ef ${id}: ${x.message ?? x.output}`); }
    r = await step(fe, 'archive-change');
    expect(p, r.ok && /entry files regenerated from the branch's kit: AGENTS\.md\./.test(r.output), `archive-change regenerates the rule block: ${r.message ?? r.output}`);
    expect(p, /\(edited\)/.test(readFileSync(join(fe.wt, 'AGENTS.md'), 'utf8')) && E.checkEntryFiles({root: fe.wt}).status === 'ok', 'the regenerated block is not in the worktree, or the entry-file check refuses it');
    expect(p, !S.ownDirtyPaths(fe.wt, fe.name).other.includes('AGENTS.md'), 'the blocked route counts the regenerated block as outside the action\'s effects');
    r = await step(fe, 'archive-change');
    expect(p, r.ok && /already archived/.test(r.output) && /entry files: already as the branch's kit renders them\./.test(r.output), `archive-change rerun: ${r.message ?? r.output}`);
    r = await step(fe, 'links-and-integration-check');
    expect(p, r.ok && S.checkedRecord(fe.wt, fe.name).ok, `links-and-integration-check on the regenerated tree: ${r.message ?? r.output}`);
    const agents = readFileSync(join(fe.wt, 'AGENTS.md'), 'utf8');
    writeFileSync(join(fe.wt, 'AGENTS.md'), `${agents}\nA hand edit outside the block.\n`);
    const cr = S.checkedRecord(fe.wt, fe.name);
    expect(p, !cr.ok && /AGENTS\.md/.test(cr.why) && S.ownDirtyPaths(fe.wt, fe.name).other.includes('AGENTS.md'), `a hand edit to AGENTS.md outside the block after the check is not stopped: ${JSON.stringify(cr)}`);
    r = await step(fe, 'record-completion');
    expect(p, r.code === 'step-order', `record-completion over a hand edit: ${r.message ?? r.output}`);
    writeFileSync(join(fe.wt, 'AGENTS.md'), agents);
    r = await step(fe, 'record-completion');
    expect(p, r.ok && !/entry files/.test(r.output) && E.regenerateEntryFiles(fe.wt).changed.length === 0, `record-completion after the regeneration: ${r.message ?? r.output}`);
  }
  return p;
});

// ---- 11. integrate: the guards before any effect and the local-only path (design D4; Automated Evidence 1 case 3 and 2).
// A completion commit with its archived ledger: the entry names the integrated tree checked before the ledger was written.
function completionFx(name, {record = 'pre-integration check: pass on tree TREE', route = 'archived', extra = {}} = {}) {
  const fx = scratch({name}), arch = ARCH(name);
  const checkedTip = fx.commit(fx.wt, {[`${arch}/proposal.md`]: 'p\n', 'b.txt': 'b\n', ...extra}, 'archive');
  const def = G(fx.repo, ['rev-parse', 'main']).trim(), checked = treeOf(fx.repo, checkedTip);
  const entry = [`entry: 1`, 'kind: completion', 'record: change-ledger', `change: ${name}`, 'action: change.complete', `route: ${route}`, '', '## Binding and checkpoints',
    `Default tip read for the practice archive: ${def}; for the last pre-integration check: ${def}.`, '', '## Pre-integration check',
    `Integrated tree ${checked} (checked tree ${checked}): ${record.replace('TREE', checked)}`, ''].join('\n');
  const completion = fx.commit(fx.wt, {[`${arch}/ledger.md`]: entry}, 'completion');
  return {...fx, def, checked, completion};
}
await group(11, 'integrate', async () => {
  const p = [], I = await kmod('bin/lib/integrate.mjs');
  const run = (fx, extra = {}) => I.integrate({repo: fx.repo, name: fx.name, completion: fx.completion, ...extra});
  const unchanged = async (what, fx, extra, code) => { const before = snapshot(fx.repo); const r = await run(fx, extra);
    expect(p, r.status === 'stopped' && r.code === code, `${what}: expected ${code}, got ${r.status} ${r.code}: ${r.reason}`);
    expect(p, snapshot(fx.repo) === before, `${what}: a checkout or ref changed on the refusal`); return r; };
  // exact inputs refused before any effect
  let fx = completionFx('in-exact');
  await unchanged('a short completion id', fx, {completion: fx.completion.slice(0, 12)}, 'usage (retry-safe)');
  await unchanged('a bad name', fx, {name: 'Bad Name'}, 'usage (retry-safe)');
  // a moved source
  fx.commit(fx.wt, {'late.txt': 'late\n'}, 'after the completion');
  await unchanged('a source moved past the completion', fx, {}, 'source-moved (stop)');
  // no check record: a failed record, and a route other than archived
  await unchanged('a failed check record', completionFx('in-fail', {record: 'pre-integration check: fail on tree TREE'}), {}, 'no-check-record (stop)');
  await unchanged('a pending route', completionFx('in-pend', {route: 'pending'}), {}, 'no-check-record (stop)');
  // a scope difference: the completion commit changes a path outside the ledger after the check
  fx = completionFx('in-scope');
  fx.completion = fx.commit(fx.wt, {'z.txt': 'z\n'}, 'outside the ledger');
  const sc = await unchanged('a tree differing outside the ledger', fx, {}, 'scope (stop)');
  expect(p, /z\.txt/.test(sc.reason ?? ''), `the scope stop does not name z.txt: ${sc.reason}`);
  // the entry files are not exempt (Change Review round 1, finding 4): a change to any of them after the check is a scope stop
  for (const entryPath of ['AGENTS.md', 'osgk', '.pi/extensions/osgk-session.js']) {
    fx = completionFx(`in-entry-${entryPath.length}`);
    fx.completion = fx.commit(fx.wt, {[entryPath]: 'changed after the check\n'}, 'entry file after the check');
    const es = await unchanged(`${entryPath} changed after the check`, fx, {}, 'scope (stop)');
    expect(p, es.reason?.includes(entryPath), `the scope stop does not name ${entryPath}: ${es.reason}`);
  }
  // a moved default (drift) is not overwritten: nothing merged
  fx = completionFx('in-moved');
  const mainBefore = fx.commit(fx.repo, {'m.txt': 'm\n'}, 'default moves');
  const mv = await unchanged('a moved default', fx, {}, 'default-moved (stop)');
  expect(p, G(fx.repo, ['rev-parse', 'main']).trim() === mainBefore && /links-and-integration-check/.test(mv.reason ?? ''), `the moved default was overwritten, or the steps are not named: ${mv.reason}`);
  // a dirty primary checkout holding the default: stops with nothing merged
  fx = completionFx('in-dirty');
  writeFileSync(join(fx.repo, 'a.txt'), 'dirty\n');
  await unchanged('a dirty primary default', fx, {}, 'primary-dirty (stop)');
  // a publishing policy with an unreachable remote stops with nothing merged (the publishing path is group 19's)
  fx = completionFx('in-pub');
  G(fx.repo, ['remote', 'add', 'origin', join(fx.dir, 'none.git')]); writeFileSync(join(fx.repo, 'AGENTS.md'), '## Repository publication policy\n\nPolicy: balanced\n'); G(fx.repo, ['add', 'AGENTS.md']); G(fx.repo, ['commit', '-qm', 'policy']);
  fx.def = G(fx.repo, ['rev-parse', 'main']).trim();
  await unchanged('a publishing policy with an unreachable remote', fx, {}, 'error (stop)');
  // a clean primary default advanced: the merge has the parents default then completion, the primary is fast-forwarded,
  // every other checkout is unchanged, and branch-cleanup is the stub
  fx = completionFx('in-ok');
  const before = JSON.parse(snapshot(fx.repo)), r = await run(fx, {cleanup: I.cleanupStub}), after = JSON.parse(snapshot(fx.repo));
  const merge = G(fx.repo, ['rev-parse', 'main']).trim(), parents = G(fx.repo, ['rev-list', '--parents', '-n', '1', merge]).trim().split(' ').slice(1);
  expect(p, r.status === 'integrated' && r.merge === merge && parents.join(' ') === `${fx.def} ${fx.completion}` && r.moved === 'ff-only' && r.mode === 'local-only', `local-only integration: ${JSON.stringify(r)}`);
  expect(p, r.cleanup?.status === 'not run' && r.publication === 'none (local-only)', `cleanup stub or publication: ${JSON.stringify(r.cleanup)} ${r.publication}`);
  for (const c of before.checkouts) { const a = after.checkouts.find(x => x.w === c.w);
    if (c.w === fx.repo) expect(p, a.head === merge && a.status === '', `the clean primary was not fast-forwarded: ${a.head}`);
    else expect(p, a.head === c.head && a.index === c.index && a.status === c.status, `checkout ${c.w} changed`); }
  expect(p, r.paths.includes(`${ARCH('in-ok')}/ledger.md`) && r.paths.includes('b.txt'), `integrate-paths' paths not reported: ${r.paths}`);
  // the idempotent repeat: already integrated, nothing moves
  const s2 = snapshot(fx.repo), again = await run(fx, {cleanup: I.cleanupStub});
  expect(p, again.status === 'already-integrated' && snapshot(fx.repo) === s2, `the repeat: ${again.status} ${again.reason}`);
  // the local-only merge when no checkout holds the default: update-ref with the old value
  const fr = completionFx('in-ref'); G(fr.repo, ['checkout', '-q', '--detach']);
  const r3 = I.localIntegrate({repo: fr.repo, defaultBranch: 'main', completion: fr.completion, expectedDefault: fr.def});
  expect(p, r3.status === 'integrated' && r3.moved === 'update-ref' && G(fr.repo, ['rev-parse', 'main']).trim() === r3.merge && G(fr.repo, ['rev-parse', 'HEAD']).trim() === fr.def, `update-ref when no checkout holds the default: ${JSON.stringify(r3)}`);
  // the command: exit codes and the refusal format
  const c = nodeRun('bin/integrate.mjs', ['in-ok', '--completion', fx.completion, '--repo', fx.repo]);
  expect(p, c.status === 0 && /integrate: already-integrated/.test(c.out) && /- change\/in-ok at [0-9a-f]{9} · worktree .*: removed, removed on the operation's own release/.test(c.out) && Gsoft(fx.repo, ['rev-parse', '-q', '--verify', 'refs/heads/change/in-ok']) === null, `the command's repeat, with the operation's cleanup: ${c.status} ${c.out}${c.err}`);
  const c2 = nodeRun('bin/integrate.mjs', ['in-ok', '--completion', fx.completion, '--repo', fx.repo]);
  expect(p, c2.status === 0 && /integrate: already-integrated/.test(c2.out), `a repeat after the branch is gone: ${c2.status} ${c2.out}`);
  const u = nodeRun('bin/integrate.mjs', ['in-ref']);
  expect(p, u.status === 2, `no --completion is a usage error: ${u.status}`);
  return p;
});

// A commit onto `ideas` without a checkout (a temporary index), for the follow-up fixtures.
function commitIdeas(repo, files, message = 'ideas') {
  const idx = join(TMP, `idx-${Date.now()}-${Math.random().toString(36).slice(2)}`), env = {...process.env, GIT_INDEX_FILE: idx};
  let old = null; try { old = execFileSync('git', ['-C', repo, 'rev-parse', '-q', '--verify', 'refs/heads/ideas'], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}).trim(); } catch { /* none */ }
  const g = (args, input) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', env, input}).trim();
  if (old) g(['read-tree', old]); else g(['read-tree', '--empty']);
  for (const [path, text] of Object.entries(files)) g(['update-index', '--add', '--cacheinfo', `100644,${g(['hash-object', '-w', '--stdin'], text)},${path}`]);
  const c = g(['commit-tree', g(['write-tree']), ...(old ? ['-p', old] : []), '-m', message]);
  g(['update-ref', 'refs/heads/ideas', c]); rmSync(idx, {force: true}); return c;
}
const FU = (id, name, status) => `entry: ${id}\nkind: follow-up\nrecord: follow-ups\nchange: ${name}\naction: review.delivery\nroute: findings\ndate: 2026-11-24\nsession: s\nsource: s\npurpose: p\nauthority: the owner said so\nbase: abc1234\nsummary: ${id}\nfor: change ${name}\nstatus: ${status}\nnote: \n\n## Primary target\nx\n`;

// ---- 12. change.complete's archived and not accepted routes (design D1, D3, D4).
await group(12, 'change.complete archived and not accepted routes', async () => {
  const p = [], M = await kmod('bin/lib/complete.mjs'), S = await kmod('bin/lib/complete-steps.mjs'), AC = await kmod('bin/action.mjs'), real = realOpenspec();
  if (!(await kmod('bin/lib/complete-route.mjs'))) { pending.push('change.complete archived route: not built yet'); return p; }
  if (!real) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  const env = cleanEnv({OSGK_OPENSPEC_CLI: real}), DESIGN = '# Design\n\n## Self-check\nChecked.\n';
  const fx = build('ca-ok', {branch: {'openspec/changes/ca-ok/design.md': DESIGN}});
  const step = async id => { const a = M.admitComplete({place: fx.place, name: fx.name, env}); return a.ok ? await settle(() => S.runStep({ad: a, repo: fx.repo, name: fx.name, step: id, defaultRef: 'main', env})) : {refused: a.message}; };
  const s = await completeSession(fx, real);
  AC.start({action: 'change.complete', slug: fx.name, cwd: fx.wt, env: s.env, me: s.me, find: () => ({planner: null, sessions: []})}); await readCard(s, 'change.complete');
  // K2 D9 migration: the archived route runs in a worker session and not accepted in the planner session. The session's card is
  // read as a planner (a worker starts only after the yes, and these cases test the route's own refusals before it), then its
  // stored profile is switched for each route.
  const SAd = await kmod('bin/lib/session-adapter.mjs'), rqd = SAd.requestDir(s.me.reference, s.env);
  const asProfile = pr => { for (const sf of [s.env.PI_SESSION_FILE, ...readdirSync(rqd).filter(x => /^\d+\.json$/.test(x)).map(x => join(rqd, x))]) writeFileSync(sf, readFileSync(sf, 'utf8').replace(/"profile":"(planner|worker)"/g, `"profile":"${pr}"`)); };
  asProfile('worker');
  const go = (name, find = () => ({planner: null, sessions: []})) => { try { return AC.route({action: 'change.complete', routeName: name, cwd: fx.wt, env: s.env, me: s.me, find, launch: {doReturn: () => ({result: 'delivered'}), startRun: () => ({r: {result: 'refused'}})}}); } catch (e) { return {error: e.message}; } };
  // every refusal leaves HEAD, the index, the refs and the session log unchanged (D11; Change Review round 1, RF1)
  const logOf = sx => readFileSync(sx.env.PI_SESSION_FILE, 'utf8');
  const refused = (re, what, {g = go, f = fx, sx = s} = {}) => { const b = snapshot(f.repo), l = logOf(sx), r = g('archived');
    expect(p, re.test(r.error ?? '') && snapshot(f.repo) === b && logOf(sx) === l, `${what}: ${r.error ?? r.output}`); return r; };
  // no-acceptance (FI2): no acceptance entry; an approved: no entry; a yes naming another delivery commit; a yes before a later
  // not accepted. The yes that names the admitted delivery commit, last, admits.
  const L0 = join(fx.wt, 'openspec/changes/ca-ok/ledger.md'), accE = (n, approved, commit) => `\n---\n\n${hd(n, 'acceptance', 'change.complete', approved === 'yes' ? 'archived' : 'not accepted', `of: 3\napproved: ${approved}\nrealized: not asked\n`).replace('NAME', 'ca-ok')}\n## Accepted\n1. ${approved === 'yes' ? 'accepted' : 'not accepted'}.\n\n## Delivery commit\n${commit}, entry 3.\n\n## Approval\n${approved}.\n\n## Realized\nnot asked.\n`;
  refused(/^no-acceptance \(retry-safe\): .*delivery commit/, 'archived with no acceptance entry');
  appendFileSync(L0, accE(4, 'no', fx.delivery)); refused(/^no-acceptance \(retry-safe\)/, 'archived over an approved: no entry');
  appendFileSync(L0, accE(5, 'yes', 'f'.repeat(40))); refused(/^no-acceptance \(retry-safe\)/, 'archived with a yes naming another delivery commit');
  appendFileSync(L0, accE(6, 'yes', fx.delivery) + accE(7, 'no', fx.delivery)); refused(/^no-acceptance \(retry-safe\)/, 'archived with a yes before a later not accepted');
  appendFileSync(L0, accE(8, 'yes', fx.delivery.slice(0, 9))); fx.commit(fx.wt, {}, 'test: the acceptance entries');
  // not accepted with no drafted review entry: no-open-line, nothing committed
  asProfile('planner'); let head = G(fx.wt, ['rev-parse', 'HEAD']).trim(), r = go('not accepted');
  expect(p, /no-open-line \(retry-safe\)/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']).trim() === head, `not accepted without an open line: ${r.error ?? r.output}`);
  asProfile('worker');
  // archived before the archive: step-order
  refused(/^step-order/, 'archived before the archive');
  for (const id of ['ready-to-archive', 'resolve-before-archive', 'archive-change', 'links-and-integration-check']) { const x = await step(id); expect(p, x.ok, `${id}: ${x.message ?? x.refused}`); }
  // no drafted completion entry: no-check-record
  refused(/^no-check-record \(retry-safe\)/, 'archived before record-completion');
  const rc = await step('record-completion'); expect(p, rc.ok && /^authority: the owner's yes recorded in acceptance entry 8$/m.test(rc.output ?? ''), `record-completion cites the yes for the delivery: ${rc.message ?? rc.output}`);
  // scope: a path outside the ledger
  writeFileSync(join(fx.wt, 'z.txt'), 'z\n'); refused(/^scope \(stop\): .*z\.txt/, 'archived with z.txt');
  rmSync(join(fx.wt, 'z.txt'));
  // primary-dirty under local-only
  const tracked = G(fx.repo, ['ls-files']).trim().split('\n')[0], keep = readFileSync(join(fx.repo, tracked), 'utf8');
  writeFileSync(join(fx.repo, tracked), keep + 'dirt\n'); refused(/^primary-dirty \(stop\)/, 'archived with a dirty primary');
  writeFileSync(join(fx.repo, tracked), keep);
  // follow-up-open: an open follow-up for the change, committed on ideas
  const FID = '2026-11-24-ca-fu', FP = `follow-ups/${FID}.md`; commitIdeas(fx.repo, {[FP]: FU(FID, fx.name, 'open')});
  refused(new RegExp(`^follow-up-open \\(stop\\): ${FID} \\(open, for the change\\).*--route blocked`), 'follow-up-open');
  // the owner's answer, drafted in the worktree by this session
  const answer = () => nodeRun('bin/follow-up.mjs', ['done', FID, '--by', `change ${fx.name}`, '--ref', 'entry 4', '--repo', fx.wt], {env: {...s.env, PI_SESSION_ID: s.me.reference}, cwd: fx.wt});
  let a = answer(); expect(p, a.status === 0, `follow-up done: ${a.err}`);
  // target-busy: a live process holds the completion lock
  const TL = await kmod('bin/lib/target-lock.mjs'), lock = TL.lockPath(fx.repo, `change ${fx.name}#complete`, s.env);
  mkdirSync(lock, {recursive: true}); writeFileSync(join(lock, 'owner.json'), JSON.stringify({pid: process.pid, reference: 'other', time: new Date().toISOString(), token: 't'}));
  s.env.OSGK_LOCK_WAIT_MS = '200'; refused(/^target-busy \(retry-safe\)/, 'target-busy'); delete s.env.OSGK_LOCK_WAIT_MS; rmSync(lock, {recursive: true, force: true});
  // follow-up-moved: the file changed on ideas after the draft; the completion commit is kept
  commitIdeas(fx.repo, {[FP]: FU(FID, fx.name, 'open').replace('summary: ', 'summary: moved ')});
  r = go('archived');
  const made = r.commit;
  expect(p, made && r.exit === 1 && /follow-up-moved/.test(r.output ?? '') && /completion commit .* is kept/.test(r.output ?? '') && G(fx.wt, ['rev-parse', 'HEAD']).trim() === made && G(fx.repo, ['rev-parse', 'main']).trim() === fx.def, `follow-up-moved: ${r.error ?? r.output}`);
  refused(/^follow-up-moved \(retry-safe\)/, 'follow-up-moved re-run');
  rmSync(join(fx.wt, FP)); a = answer(); expect(p, a.status === 0, `follow-up done again: ${a.err}`);
  // the re-run: no second commit; the answer onto ideas, then integrate. The planner lookup fails once the change is
  // integrated (as from a worktree the cleanup removed): the route reads the planner before the integration
  const plannerFind = () => { if (Gsoft(fx.repo, ['merge-base', '--is-ancestor', `refs/heads/change/${fx.name}`, 'main']) !== null) throw new Error('the place is gone'); return {planner: 'pl-ca-ok', sessions: []}; };
  r = go('archived', plannerFind);
  const msg = made ? G(fx.wt, ['log', '-1', '--format=%B', made]) : '';
  expect(p, !r.commit && /no second commit/.test(r.output ?? '') && /^status: done$/m.test(G(fx.repo, ['show', `ideas:${FP}`])) && /ideas: committed/.test(r.output ?? ''), `the answer on ideas after the re-run: ${r.error ?? r.output}`);
  r = {...r, commit: made};
  expect(p, r.commit && r.exit === 0 && /\nOsgk-From: change\.complete\nOsgk-Route: archived\n/.test(msg) && /Osgk-Target: change\/ca-ok/.test(msg) && r.integrate?.status === 'integrated' && Gsoft(fx.repo, ['merge-base', '--is-ancestor', r.commit, 'main']) !== null && G(fx.wt, ['status', '--porcelain', '--', '.', ':(exclude)follow-ups']).trim() === '', `archived: ${r.error ?? r.output}`);
  // cleanup after the integration: the change's worktree is the completing session's place, so it is kept with D5's line
  expect(p, /- change\/ca-ok at [0-9a-f]{9} · worktree .*: kept, kept: this session runs in it; close it, then answer `remove worktree / .test(r.output ?? '') && existsSync(fx.wt) && /^sessions closed: none$/m.test(r.output ?? '') && /^the planner session pl-ca-ok: recommendation: close it once this cleanup has reported/m.test(r.output ?? '') && /^cleanup list \(osgk cleanup list --for ca-ok\):$/m.test(r.output ?? ''), `cleanup in the route's report: ${r.output}`);
  // a re-run makes no second commit
  const tip = G(fx.wt, ['rev-parse', 'HEAD']).trim(), r2 = go('archived');
  expect(p, !r2.commit && /no second commit/.test(r2.output ?? '') && /already-integrated/.test(r2.output ?? '') && G(fx.wt, ['rev-parse', 'HEAD']).trim() === tip, `archived re-run: ${r2.error ?? r2.output}`);
  // not accepted: the acceptance entry and a review entry with an open line commit; the route hands to review.dispose
  const fn = build('ca-na', {branch: {'openspec/changes/ca-na/design.md': DESIGN}}), sn = await completeSession(fn, real);
  AC.start({action: 'change.complete', slug: fn.name, cwd: fn.wt, env: sn.env, me: sn.me, find: () => ({planner: null, sessions: []})}); await readCard(sn, 'change.complete');
  const goN = name => { try { return AC.route({action: 'change.complete', routeName: name, cwd: fn.wt, env: sn.env, me: sn.me, find: () => ({planner: null, sessions: []}), launch: {doReturn: () => ({result: 'delivered'}), startRun: () => ({r: {result: 'refused'}})}}); } catch (e) { return {error: e.message}; } };
  const NL = join(fn.wt, 'openspec/changes/ca-na/ledger.md'), hdN = (n, kind, extra) => hd(n, kind, 'change.complete', 'pending', extra).replace('NAME', 'ca-na');
  appendFileSync(NL, `\n---\n\n${hdN(4, 'acceptance', 'of: 3\napproved: no\nrealized: not asked\n')}\n## Accepted\n1. not accepted: b.txt is wrong.\n\n## Delivery commit\n${fn.delivery}, entry 3.\n\n## Approval\nno.\n\n## Realized\nnot asked.\n`);
  const reviewN = result => `\n---\n\n${hdN(5, 'review', `subject: implementation\ncoverage: bounded\nrigor: Verification\nresult: open\nof: 4\n`)}\n## Coverage and rigor\nr\n\n## Isolation\nnone\n\n## Lines\n\n### acceptance · item 1\nof: entry 4\n- **Result**: ${result}\n\n## Limitations\nnone\n`;
  const headN = G(fn.wt, ['rev-parse', 'HEAD']).trim(), withAcc = readFileSync(NL, 'utf8');
  appendFileSync(NL, reviewN('pass')); r = goN('not accepted');
  expect(p, /^no-open-line \(retry-safe\): .*has no line whose Result is open/.test(r.error ?? '') && G(fn.wt, ['rev-parse', 'HEAD']).trim() === headN, `not accepted with no open line: ${r.error ?? r.output}`);
  // a Result line without the leading "- ": review.dispose would see no open line, so the route refuses it (run (d), live)
  writeFileSync(NL, withAcc + reviewN('open: b.txt is wrong.').replace('- **Result**: open', '**Result**: open')); r = goN('not accepted');
  expect(p, /^no-open-line \(retry-safe\): .*has no line whose Result is open/.test(r.error ?? '') && G(fn.wt, ['rev-parse', 'HEAD']).trim() === headN, `not accepted with a Result line review.dispose cannot read: ${r.error ?? r.output}`);
  writeFileSync(NL, withAcc + reviewN('`open`: b.txt is wrong; remedy: fix it.')); r = goN('not accepted');
  const nm = r.commit ? G(fn.wt, ['log', '-1', '--format=%B', r.commit]) : '';
  expect(p, r.commit && /\nOsgk-From: change\.complete\nOsgk-Route: not accepted\n/.test(nm) && /review\.dispose/.test(r.output ?? ''), `not accepted: ${r.error ?? r.output}`);
  // a moved default: the completion commit is made and integrate stops; the re-run names the steps to the successor commit
  const fm = build('ca-mv', {branch: {'openspec/changes/ca-mv/design.md': DESIGN}}), sm = await completeSession(fm, real, 'worker');   // K2 D9 migration: a worker, after the yes
  const stepM = async id => { const a = M.admitComplete({place: fm.place, name: fm.name, env}); return a.ok ? await settle(() => S.runStep({ad: a, repo: fm.repo, name: fm.name, step: id, defaultRef: 'main', env})) : {refused: a.message}; };
  const goM = name => { try { return AC.route({action: 'change.complete', routeName: name, cwd: fm.wt, env: sm.env, me: sm.me, find: () => ({planner: null, sessions: []}), launch: {doReturn: () => ({result: 'delivered'}), startRun: () => ({r: {result: 'refused'}})}}); } catch (e) { return {error: e.message}; } };
  appendFileSync(join(fm.wt, 'openspec/changes/ca-mv/ledger.md'), accE(4, 'yes', fm.delivery).replace(/ca-ok/g, 'ca-mv')); fm.commit(fm.wt, {}, 'test: the owner\'s yes');
  AC.start({action: 'change.complete', slug: fm.name, cwd: fm.wt, env: sm.env, me: sm.me, find: () => ({planner: null, sessions: []})}); await readCard(sm, 'change.complete');
  for (const id of ['ready-to-archive', 'resolve-before-archive', 'archive-change', 'links-and-integration-check', 'record-completion']) { const x = await stepM(id); expect(p, x.ok, `ca-mv ${id}: ${x.message ?? x.refused}`); }
  fm.commit(fm.repo, {'m.txt': 'm\n'}, 'the default moves');
  r = goM('archived'); const first = r.commit;
  expect(p, first && r.exit === 1 && /integration stopped \(default-moved/.test(r.output ?? ''), `archived on a moved default: ${r.error ?? r.output}`);
  refused(/^default-moved \(stop\): .*--step links-and-integration-check.*--step record-completion/, 'the re-run on a moved default', {g: goM, f: fm, sx: sm});
  for (const id of ['links-and-integration-check', 'record-completion']) { const x = await stepM(id); expect(p, x.ok, `ca-mv ${id} again: ${x.message ?? x.refused}`); }
  // the realized disposition for a last sequence item, drafted by this session in the idea ledger, goes onto ideas
  mkdirSync(join(fm.wt, 'ideas/one'), {recursive: true});
  const w = nodeRun('bin/record.mjs', ['write', '--file', join(fm.wt, 'ideas/one/ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', 'the idea is realized', '--outcome', 'realized', '--target', `change ca-mv @ ${first.slice(0, 9)}`, '--source', 's', '--purpose', 'p', '--authority', 'the owner: realized', '--json'], {env: sm.env, cwd: fm.wt});
  const IL = join(fm.wt, 'ideas/one/ledger.md');
  if (existsSync(IL)) writeFileSync(IL, readFileSync(IL, 'utf8').replace(/^## Why\n/m, '## Why\nThe objective is realized.\n').replace(/^## Other open items\n/m, '## Other open items\nnone\n'));
  expect(p, w.status === 0, `the realized disposition draft: ${w.err}${w.out}`);
  r = goM('archived');
  const disp = Gsoft(fm.repo, ['show', 'ideas:ideas/one/ledger.md']) ?? '';
  expect(p, /^outcome: realized$/m.test(disp) && /^action: change\.complete$/m.test(disp) && /^route: archived$/m.test(disp) && /ideas: committed .*ideas\/one\/ledger\.md/.test(r.output ?? ''), `the realized disposition on ideas: ${r.error ?? r.output}\n${disp.slice(0, 600)}`);
  expect(p, r.commit && r.commit !== first && r.exit === 0 && r.integrate?.status === 'integrated' && G(fm.wt, ['rev-parse', `${r.commit}^`]).trim() === first, `the successor completion commit: ${r.error ?? r.output}`);
  // task 7.1 (decision 9): the acceptance carried forward after a correction, by carryAcceptance on a synthetic ledger
  { const CS = await kmod('bin/lib/complete-steps.mjs'), D1 = 'a'.repeat(40), D2 = 'b'.repeat(40);
    const mk = (tag, {inv = 'none', corrected = true, accepted = true, result = 'pass'} = {}) => {
      const wt = join(TMP, `carry-${tag}`), dir = join(wt, 'openspec/changes/cz'); mkdirSync(dir, {recursive: true});
      const e = (n, kind, action, route, extra, bodyText) => `\n---\n\n# ${n} · ${kind} · ${action} / ${route}\n\n${hd(n, kind, action, route, extra).replace('NAME', 'cz')}\n${bodyText}\n`;
      writeFileSync(join(dir, 'ledger.md'), '# Change ledger · change cz\n' + (accepted ? e(1, 'acceptance', 'change.complete', 'archived', 'of: review 1\napproved: yes\nrealized: not asked\n', `## Accepted\n1. the claims\n\n## Delivery commit\n${D1}, review entry 1\n\n## Approval\nThe owner: "yes, accept it"\n`) : '') + (corrected ? e(2, 'review disposition', 'review.dispose', 'rework', 'of: review 1\noutcome: accepted\n', '## Lines\n') : '') + e(3, 'review', 'review.delivery', 'delivery passed', `subject: implementation\ncoverage: new\nrigor: Focused\nresult: ${result}\nof: entries 4\nacceptance-invalidated: ${inv}\n`, `## Coverage and rigor\nreviewed commit: ${D2}\nbaseline: ${D1}\n`));
      return wt; };
    const run = (wt, d = D2) => CS.carryAcceptance({wt, name: 'cz', delivery: d}), led = wt => readFileSync(join(wt, 'openspec/changes/cz/ledger.md'), 'utf8');
    let wt = mk('a'), c = run(wt), L = led(wt);
    expect(p, c && c.carried === 4 && c.from === '1' && c.review === '3' && CS.acceptedYes(wt, 'cz', D2) && /^## Delivery commit\nb{40}, review entry 3$/m.test(L) && /Carried from acceptance entry 1[^\n]*The owner's words there: The owner: "yes, accept it"/.test(L) && /^authority: The owner: "yes, accept it"$/m.test(L.split('# 4 · ')[1] ?? ''), `carry (a): ${JSON.stringify(c)}\n${L.slice(-900)}`);
    expect(p, run(wt) === null, 'carry (a): a second call writes nothing more');
    wt = mk('b', {inv: '1, 3'}); expect(p, run(wt) === null && !CS.acceptedYes(wt, 'cz', D2) && !/# 4 · /.test(led(wt)), 'carry (b): an invalidated accepted claim is not carried');
    wt = mk('c', {accepted: false}); expect(p, run(wt) === null && !CS.acceptedYes(wt, 'cz', D2), 'carry (c): no earlier acceptance');
    wt = mk('e', {inv: '3'}); expect(p, run(wt) === null, 'carry (e): acceptance-invalidated: 3 carries nothing');
    wt = mk('f', {corrected: false}); expect(p, run(wt) === null, 'carry: no correction routed after the acceptance');
    wt = mk('g', {result: 'open'}); expect(p, run(wt) === null, 'carry: a review that did not pass');
    wt = mk('d'); run(wt); const SS = await kmod('bin/lib/complete-steps.mjs'); expect(p, SS.acceptedYes(wt, 'cz', D2) !== null, 'carry (d): the ordinary acceptance check, which the worker start and every other site use, now finds it'); }
  return p;
});

// ---- 13. branch-cleanup: the ported Git guards, the two releases and the session guard (design D5; Automated Evidence 2).
await group(13, 'branch-cleanup', async () => {
  const p = [], B = await kmod('bin/lib/branch-cleanup.mjs');
  if (!B) { pending.push('branch-cleanup: not built yet'); return p; }
  // a merged change branch with its worktree
  const merged = (name, o = {}) => { const fx = scratch({name}); fx.commit(fx.wt, {[`${name}.txt`]: 'x\n'}, 'work'); G(fx.repo, ['merge', '-q', '--ff-only', `change/${name}`]); fx.def = G(fx.repo, ['rev-parse', 'main']).trim(); return fx; };
  const fake = (list = [], closeR = 'closed', onClose = null) => { const closed = []; return {closed, inPlace: () => list, close: ref => { closed.push(ref); onClose?.(); return {result: closeR}; }}; };
  const run = (fx, o = {}) => B.cleanupBranches({repo: fx.repo, localOnly: true, defaultBranch: 'main', operation: {branch: `change/${fx.name}`}, sessions: fake(), ...o});
  const cand = (r, b) => r.candidates.find(c => c.branch === b) ?? {}, yes = () => ({pass: true});
  const exists = (fx, ref) => Gsoft(fx.repo, ['rev-parse', '-q', '--verify', ref]) !== null;
  // the operation's own release: a finished session of the change there is closed, then the worktree and branch go
  let fx = merged('bc-ok'), sess = fake([{reference: 'w1', state: 'idle', profile: 'worker', label: {target: 'change bc-ok'}}]);
  G(fx.repo, ['remote', 'add', 'origin', join(fx.dir, 'nowhere.git')]);
  let r = run(fx, {sessions: sess});
  expect(p, r.status === 'assessed' && cand(r, 'change/bc-ok').result === 'removed' && !existsSync(fx.wt) && !exists(fx, 'refs/heads/change/bc-ok') && sess.closed.join() === 'w1' && r.closed.join() === 'w1', `the operation's release with a remote that local-only never queries: ${JSON.stringify(r).slice(0, 700)}`);
  // a session still in a turn keeps the worktree
  fx = merged('bc-run'); sess = fake([{reference: 'w2', state: 'running', profile: 'worker', label: {target: 'change bc-run'}}]); r = run(fx, {sessions: sess});
  expect(p, cand(r, 'change/bc-run').result === 'kept' && /w2 is still in a turn/.test(cand(r, 'change/bc-run').reason) && existsSync(fx.wt) && !sess.closed.length, `a session in a turn: ${JSON.stringify(cand(r, 'change/bc-run'))}`);
  // a session of another target there keeps it; the planner there keeps it
  fx = merged('bc-oth'); r = run(fx, {sessions: fake([{reference: 'o1', state: 'idle', profile: 'worker', label: {target: 'idea other'}}])});
  expect(p, /o1 of idea other is open there/.test(cand(r, 'change/bc-oth').reason) && existsSync(fx.wt), `another target's session: ${cand(r, 'change/bc-oth').reason}`);
  // the completing session's own place: kept with D5's line
  fx = merged('bc-own'); r = run(fx, {protectedPaths: [fx.wt]});
  expect(p, cand(r, 'change/bc-own').reason === `kept: this session runs in it; close it, then answer \`remove worktree ${realpathSync(fx.wt)}\`` && existsSync(fx.wt) && exists(fx, 'refs/heads/change/bc-own'), `the completing session's place: ${cand(r, 'change/bc-own').reason}`);
  // D5 safeguard 4, run from the worktree: the session's place (its session header, the primary checkout) is what is protected;
  // with startup false the command's own checkout (the worktree) is not, so the operation's worktree goes; with it, it stays
  const back = process.cwd();
  for (const [startup, gone] of [[false, true], [true, false]]) {
    fx = merged(`bc-sp-${startup}`); process.chdir(fx.wt);
    try { r = run(fx, {protectedPaths: [fx.repo], startup}); } finally { process.chdir(back); }
    expect(p, existsSync(fx.wt) === !gone && (cand(r, `change/bc-sp-${startup}`).result === 'removed') === gone, `run from the worktree, startup ${startup}: ${JSON.stringify(cand(r, `change/bc-sp-${startup}`))}`);
  }
  // the session's place comes from its session file header; no readable file gives none
  { const d = join(TMP, 'sp-header'); mkdirSync(d, {recursive: true}); writeFileSync(join(d, 's.jsonl'), JSON.stringify({type: 'session', cwd: '/some/primary'}) + '\n');
    expect(p, CR.sessionPlace({file: join(d, 's.jsonl')}) === '/some/primary' && CR.sessionPlace({file: join(d, 'none.jsonl')}) === null && CR.sessionPlace(null) === null, 'sessionPlace does not read the header cwd'); }
  fx = merged('bc-me'); r = run(fx, {me: 'me1', sessions: fake([{reference: 'me1', state: 'running', profile: 'planner', label: {target: 'change bc-me'}}])});
  expect(p, /^kept: this session runs in it/.test(cand(r, 'change/bc-me').reason), `the completing session found there: ${cand(r, 'change/bc-me').reason}`);
  // an ignored follow-up draft keeps the worktree and is reported by its path
  fx = merged('bc-draft'); appendFileSync(join(fx.repo, '.git/info/exclude'), 'follow-ups/\n');
  mkdirSync(join(fx.wt, 'follow-ups'), {recursive: true}); writeFileSync(join(fx.wt, 'follow-ups/2026-11-24-x.md'), 'draft\n');
  r = run(fx);
  expect(p, cand(r, 'change/bc-draft').reason === 'kept: it holds a draft not committed on ideas: follow-ups/2026-11-24-x.md' && existsSync(join(fx.wt, 'follow-ups/2026-11-24-x.md')), `an ignored draft: ${cand(r, 'change/bc-draft').reason}`);
  // a dirty worktree, and an unmerged branch (listed, never removed)
  fx = merged('bc-dirty'); writeFileSync(join(fx.wt, 'bc-dirty.txt'), 'changed\n'); r = run(fx);
  expect(p, cand(r, 'change/bc-dirty').reason === 'dirty or recovery files present' && existsSync(fx.wt), `a dirty worktree: ${cand(r, 'change/bc-dirty').reason}`);
  fx = scratch({name: 'bc-un'}); fx.commit(fx.wt, {'u.txt': 'u\n'}, 'unmerged'); r = run(fx);
  expect(p, cand(r, 'change/bc-un').reason === 'unmerged: listed, never removed' && exists(fx, 'refs/heads/change/bc-un'), `an unmerged branch: ${cand(r, 'change/bc-un').reason}`);
  // a ref that moves at the removal boundary is kept (it moves while the finished session is closed)
  fx = merged('bc-move'); const tipBefore = G(fx.repo, ['rev-parse', 'change/bc-move']).trim();
  r = run(fx, {sessions: fake([{reference: 'w3', state: 'idle', profile: 'worker', label: {target: 'change bc-move'}}], 'closed', () => G(fx.repo, ['update-ref', 'refs/heads/change/bc-move', G(fx.repo, ['commit-tree', `${tipBefore}^{tree}`, '-p', tipBefore, '-m', 'late'], {env: GENV}).trim()]))});
  expect(p, cand(r, 'change/bc-move').reason === 'facts changed before removal' && existsSync(fx.wt), `a ref moved at the boundary: ${cand(r, 'change/bc-move').reason}`);
  // the owner's release names a branch exactly; another merged branch is only listed; a family adds eligibility only
  fx = merged('bc-owner'); G(fx.repo, ['branch', 'job/one', 'main']); G(fx.repo, ['branch', 'change/bc-owner2', 'main']);
  r = B.cleanupBranches({repo: fx.repo, localOnly: true, defaultBranch: 'main', release: ['change/bc-owner2'], ownerTurn: yes, sessions: fake()});
  expect(p, cand(r, 'change/bc-owner2').result === 'removed' && cand(r, 'change/bc-owner').result === 'kept' && /no release names it/.test(cand(r, 'change/bc-owner').reason) && !cand(r, 'job/one').branch, `the owner's release: ${JSON.stringify(r.candidates)}`);
  r = B.cleanupBranches({repo: fx.repo, localOnly: true, defaultBranch: 'main', eligiblePrefixes: ['job/'], sessions: fake()});
  expect(p, cand(r, 'job/one').result === 'kept' && exists(fx, 'refs/heads/job/one'), `a family adds eligibility only: ${JSON.stringify(cand(r, 'job/one'))}`);
  r = B.cleanupBranches({repo: fx.repo, localOnly: true, defaultBranch: 'main', eligiblePrefixes: ['archive/'], sessions: fake()});
  expect(p, r.status === 'stopped' && /archive\/ is refused/.test(r.reason), `an archive/ family: ${r.reason}`);
  // the inventory changes nothing; the published mode stops until task 10.1; the CLI
  const snap = snapshot(fx.repo); r = B.cleanupBranches({repo: fx.repo, dryRun: true, release: ['change/bc-owner'], sessions: fake()});
  expect(p, r.status === 'assessed' && snapshot(fx.repo) === snap && cand(r, 'change/bc-owner').reason === 'inventory only', `the inventory: ${JSON.stringify(r).slice(0, 400)}`);
  const c = nodeRun('bin/branch-cleanup.mjs', ['--dry-run', '--repo', fx.repo]);
  expect(p, c.status === 0 && /branch-cleanup: assessed \(inventory\)/.test(c.out) && snapshot(fx.repo) === snap, `the command: ${c.status} ${c.out}${c.err}`);
  // the startup checkout is never erased: the command run from inside the released worktree keeps it
  // owner-stops-by-turn, task 3.1: --release <branch> is structured and passes on the owner's turn in the caller's record
  const {writeRecord} = await import(pathToFileURL(join(K, 'bin/check-lib/session-record.mjs')).href), AD = await kmod('bin/lib/session-adapter.mjs');
  const relEnv = (ref, items) => { const file = writeRecord(join(TMP, 'rel', `${ref}.jsonl`), items, {cwd: '/proj', id: ref}); return {PASEO_BIN: '/bin/false', PI_SESSION_ID: ref, PI_SESSION_FILE: file}; };
  const relRun = (fx, env, args) => nodeRun('bin/branch-cleanup.mjs', ['--local-only', '--repo', fx.repo, '--json', ...args], {cwd: TMP, env});
  const old = '2026-12-01T09:00:00.000Z';
  fx = merged('bc-rel'); G(fx.repo, ['branch', 'change/bc-rel-2', 'main']);
  let rr = relRun(fx, relEnv('rel-a', [{user: 'release change/bc-rel', at: old}]), ['--release', 'change/bc-rel', '--owner-words', 'yes']);
  expect(p, rr.status === 0 && exists(fx, 'refs/heads/change/bc-rel') === false && exists(fx, 'refs/heads/change/bc-rel-2'), `3.1 (a) an owner message in the caller's record, no ask outstanding: only the named branch removed: ${rr.out.slice(0, 300)}${rr.err}`);
  fx = merged('bc-rel3'); AD.mark('rel-b', 'owner-asked', {'release-change/bc-rel3': new Date().toISOString()}, {TMPDIR: process.env.TMPDIR});
  rr = relRun(fx, relEnv('rel-b', [{user: 'earlier', at: old}]), ['--release', 'change/bc-rel3', '--owner-words', 'yes']);
  const kept = (() => { try { return JSON.parse(rr.out).candidates.find(c => c.branch === 'change/bc-rel3'); } catch { return {}; } })();
  expect(p, exists(fx, 'refs/heads/change/bc-rel3') && /the owner has not answered since the kit listed it: ask, then run again/.test(kept.reason ?? ''), `3.1 (b) the ask outstanding, no owner message since: ${JSON.stringify(kept)}`);
  rr = relRun(fx, relEnv('rel-b', [{user: 'earlier', at: old}, {user: 'yes, remove it', at: new Date(Date.now() + 60000).toISOString()}]), ['--release', 'change/bc-rel3', '--owner-words', 'yes']);
  expect(p, !exists(fx, 'refs/heads/change/bc-rel3'), `3.1 (b) after an owner message the same release removes it: ${rr.out.slice(0, 300)}${rr.err}`);
  fx = merged('bc-rel4'); G(fx.repo, ['branch', 'change/bc-rel4-2', 'main']);
  relRun(fx, relEnv('rel-c', [{user: 'go', at: old}]), ['--release', 'change/bc-rel4', '--owner-words', 'yes']);
  expect(p, !exists(fx, 'refs/heads/change/bc-rel4') && exists(fx, 'refs/heads/change/bc-rel4-2'), `3.1 (c) --release change/bc-rel4 does not release change/bc-rel4-2`);
  rr = relRun(fx, relEnv('rel-d', [{user: 'go', at: old}]), ['--release', 'change/bc-rel4-2']);
  expect(p, rr.status === 2 && exists(fx, 'refs/heads/change/bc-rel4-2'), `3.1 (d) --release without --owner-words is refused: ${rr.status} ${rr.err.slice(0, 200)}`);
  const su = merged('bc-start'), sc = nodeRun('bin/branch-cleanup.mjs', ['--local-only', '--release', 'change/bc-start', '--owner-words', 'yes', '--json'], {cwd: su.wt, env: relEnv('rel-s', [{user: 'go', at: old}])});
  const sr = (() => { try { return JSON.parse(sc.out); } catch { return {candidates: []}; } })();
  expect(p, /^kept: this session runs in it/.test(cand(sr, 'change/bc-start').reason ?? '') && existsSync(su.wt) && exists(su, 'refs/heads/change/bc-start'), `the startup checkout: ${sc.status} ${sc.out.slice(0, 400)}${sc.err.slice(0, 300)}`);
  // the withdrawn-change branch (task 10.2, D5): force-deleted only with the change archived on the default, and only after
  // archive/change/<name> is made and verified at the observed tip; otherwise kept
  const withdrawn = (name, archived) => { const fx = scratch({name}); const tip = fx.commit(fx.wt, {[`${name}.txt`]: 'unmerged\n'}, 'work');
    if (archived) fx.commit(fx.repo, {[`openspec/changes/archive/2026-11-24-${name}/proposal.md`]: 'withdrawn\n'}, 'withdraw');
    return {...fx, tip}; };
  fx = withdrawn('bc-wd', true);
  r = B.cleanupBranches({repo: fx.repo, localOnly: true, defaultBranch: 'main', release: ['change/bc-wd'], ownerTurn: yes, sessions: fake()});
  expect(p, cand(r, 'change/bc-wd').result === 'removed' && cand(r, 'change/bc-wd').archive === 'archive/change/bc-wd' && !exists(fx, 'refs/heads/change/bc-wd') && G(fx.repo, ['rev-parse', 'refs/heads/archive/change/bc-wd']).trim() === fx.tip && !existsSync(fx.wt),
    `withdrawn: ${JSON.stringify(cand(r, 'change/bc-wd'))}`);
  // FI4: while a remote holds change/<name>, the withdrawn branch refuses published-branch (stop) and removes nothing
  fx = withdrawn('bc-wd-pub', true); { const bare = join(fx.dir, 'remote.git'); execFileSync('git', ['clone', '-q', '--bare', fx.repo, bare]); G(fx.repo, ['remote', 'add', 'origin', bare]);
    const snapP = snapshot(fx.repo); r = B.cleanupBranches({repo: fx.repo, localOnly: true, defaultBranch: 'main', release: ['change/bc-wd-pub'], ownerTurn: yes, sessions: fake()});
    expect(p, cand(r, 'change/bc-wd-pub').result === 'kept' && /^published-branch \(stop\): remote origin holds change\/bc-wd-pub/.test(cand(r, 'change/bc-wd-pub').reason) && snapshot(fx.repo) === snapP && existsSync(fx.wt) && G(bare, ['rev-parse', 'refs/heads/change/bc-wd-pub']).trim() === fx.tip,
      `a published withdrawn branch: ${JSON.stringify(cand(r, 'change/bc-wd-pub'))}`); }
  // C7a D11 (Automated Evidence 11): the published mode with a local bare remote
  const lsr = (bare, ref) => (Gsoft(bare, ['rev-parse', '-q', '--verify', ref]) ?? '').trim();
  const pubRun = (fx, o = {}) => B.cleanupBranches({repo: fx.repo, defaultBranch: 'main', operation: {branch: `change/${fx.name}`}, sessions: fake(), ...o});
  fx = merged('bc-pm'); { const bare = join(fx.dir, 'remote.git'); execFileSync('git', ['clone', '-q', '--bare', fx.repo, bare]); G(fx.repo, ['remote', 'add', 'origin', bare]);
    r = pubRun(fx); const c1 = cand(r, 'change/bc-pm');
    expect(p, r.mode === 'published' && c1.result === 'removed' && c1.remote?.[0]?.result === 'deleted' && lsr(bare, 'refs/heads/change/bc-pm') === '' && !exists(fx, 'refs/heads/change/bc-pm') && /deleted and read back absent with git ls-remote/.test(c1.remote[0].reason), `a merged remote branch is deleted and read back: ${JSON.stringify(c1)}`); }
  fx = merged('bc-pk'); { const bare = join(fx.dir, 'remote.git'); execFileSync('git', ['clone', '-q', '--bare', fx.repo, bare]); G(fx.repo, ['remote', 'add', 'origin', bare]);
    const old = G(bare, ['rev-parse', 'refs/heads/main~1']).trim(); G(bare, ['update-ref', 'refs/heads/main', old]);
    r = pubRun(fx); const c2 = cand(r, 'change/bc-pk');
    expect(p, c2.remote?.[0]?.result === 'kept' && /is not in origin\/main/.test(c2.remote[0].reason) && lsr(bare, 'refs/heads/change/bc-pk') === fx.def, `a remote tip not in the remote default is kept and reported: ${JSON.stringify(c2)}`); }
  fx = merged('bc-pu'); G(fx.repo, ['remote', 'add', 'origin', join(fx.dir, 'nowhere.git')]);
  r = pubRun(fx); { const c3 = cand(r, 'change/bc-pu');
    expect(p, c3.remote?.[0]?.result === 'unreachable' && /nothing remote was removed/.test(c3.remote[0].reason), `an unreachable remote removes nothing remote and is reported: ${JSON.stringify(c3)}`); }
  fx = withdrawn('bc-wd-pb', true); { const bare = join(fx.dir, 'remote.git'); execFileSync('git', ['clone', '-q', '--bare', fx.repo, bare]); G(fx.repo, ['remote', 'add', 'origin', bare]);
    r = B.cleanupBranches({repo: fx.repo, defaultBranch: 'main', release: ['change/bc-wd-pb'], ownerTurn: yes, sessions: fake()}); const c4 = cand(r, 'change/bc-wd-pb');
    expect(p, c4.result === 'removed' && lsr(bare, 'refs/heads/archive/change/bc-wd-pb') === fx.tip && lsr(bare, 'refs/heads/change/bc-wd-pb') === '' && !exists(fx, 'refs/heads/change/bc-wd-pb') && c4.remote?.[0]?.result === 'published', `a withdrawn change's archive branch is published and read back before the remote branch goes: ${JSON.stringify(c4)}`); }
  fx = withdrawn('bc-wd-pf', true); { const bare = join(fx.dir, 'remote.git'); execFileSync('git', ['clone', '-q', '--bare', fx.repo, bare]); G(fx.repo, ['remote', 'add', 'origin', bare]);
    writeFileSync(join(bare, 'hooks', 'pre-receive'), '#!/bin/sh\nwhile read o n r; do case "$r" in refs/heads/archive/*) exit 1;; esac; done\n', {mode: 0o755});
    const snapW = snapshot(fx.repo); r = B.cleanupBranches({repo: fx.repo, defaultBranch: 'main', release: ['change/bc-wd-pf'], ownerTurn: yes, sessions: fake()}); const c5 = cand(r, 'change/bc-wd-pf');
    expect(p, c5.result === 'kept' && lsr(bare, 'refs/heads/change/bc-wd-pf') === fx.tip && lsr(bare, 'refs/heads/archive/change/bc-wd-pf') === '' && exists(fx, 'refs/heads/change/bc-wd-pf') && existsSync(fx.wt), `a failed archive publication stops before any deletion: ${JSON.stringify(c5)}`); }
  fx = withdrawn('bc-wd-no', false);
  r = B.cleanupBranches({repo: fx.repo, localOnly: true, defaultBranch: 'main', release: ['change/bc-wd-no'], ownerTurn: yes, sessions: fake()});
  expect(p, cand(r, 'change/bc-wd-no').result === 'kept' && /not at its archive location/.test(cand(r, 'change/bc-wd-no').reason) && exists(fx, 'refs/heads/change/bc-wd-no') && !exists(fx, 'refs/heads/archive/change/bc-wd-no') && existsSync(fx.wt),
    `not archived: ${JSON.stringify(cand(r, 'change/bc-wd-no'))}`);
  fx = withdrawn('bc-wd-nr', true);
  r = B.cleanupBranches({repo: fx.repo, localOnly: true, defaultBranch: 'main', sessions: fake()});
  expect(p, cand(r, 'change/bc-wd-nr').result === 'kept' && exists(fx, 'refs/heads/change/bc-wd-nr') && !exists(fx, 'refs/heads/archive/change/bc-wd-nr'), `no release: ${JSON.stringify(cand(r, 'change/bc-wd-nr'))}`);
  fx = withdrawn('bc-wd-ex', true); G(fx.repo, ['branch', 'archive/change/bc-wd-ex', 'main']);
  r = B.cleanupBranches({repo: fx.repo, localOnly: true, defaultBranch: 'main', release: ['change/bc-wd-ex'], ownerTurn: yes, sessions: fake()});
  expect(p, cand(r, 'change/bc-wd-ex').result === 'kept' && /exists at .*not the observed tip/.test(cand(r, 'change/bc-wd-ex').reason) && exists(fx, 'refs/heads/change/bc-wd-ex'), `an archive branch at another tip: ${JSON.stringify(cand(r, 'change/bc-wd-ex'))}`);
  return p;
});

// ---- 14. osgk cleanup list: read-only, the four kinds of leftover, each with a recommendation and the applying command
// (design D5; Automated Evidence 5).
await group(14, 'cleanup list', async () => {
  const p = [], L = await kmod('bin/lib/cleanup-list.mjs');
  if (!L) { pending.push('cleanup list: not built yet'); return p; }
  const fx = scratch({name: 'cl-m'}); fx.commit(fx.wt, {'m.txt': 'm\n'}, 'work'); G(fx.repo, ['merge', '-q', '--ff-only', 'change/cl-m']);
  // an archived change, a worktree whose branch is gone, an unmerged branch
  mkdirSync(join(fx.repo, 'openspec/changes/archive/2026-11-20-cl-old'), {recursive: true}); writeFileSync(join(fx.repo, 'openspec/changes/archive/2026-11-20-cl-old/proposal.md'), 'old\n');
  G(fx.repo, ['add', '-A']); G(fx.repo, ['commit', '-qm', 'archive cl-old']);
  G(fx.repo, ['worktree', 'add', '-q', '-b', 'change/cl-gone', join(fx.dir, 'gone'), 'main']); G(fx.repo, ['-C', join(fx.dir, 'gone'), 'checkout', '-q', '--detach']); G(fx.repo, ['branch', '-D', 'change/cl-gone']);
  G(fx.repo, ['branch', 'change/cl-un', 'main']); G(fx.repo, ['commit-tree', 'main^{tree}', '-p', 'main', '-m', 'u'], {env: GENV}); const u = G(fx.repo, ['commit-tree', 'main^{tree}', '-p', 'main', '-m', 'u'], {env: GENV}).trim(); G(fx.repo, ['update-ref', 'refs/heads/change/cl-un', u]);
  // an orphaned follow-up (for an archived change) and a proposed idea whose origin change was archived
  commitIdeas(fx.repo, {'follow-ups/2026-11-24-orph.md': FU('2026-11-24-orph', 'cl-old', 'open'),
    'follow-ups/2026-11-24-prop.md': FU('2026-11-24-prop', 'cl-old', 'open').replace('for: change cl-old', 'for: new idea: cl-next')});
  const sessions = [{reference: 'pl1', state: 'idle', profile: 'planner', label: {target: 'change cl-m'}}, {reference: 'wk1', state: 'idle', profile: 'worker', label: {target: 'change cl-old'}}, {reference: 'ot1', state: 'idle', profile: 'worker', label: {target: 'change cl-un'}}];
  const snap = snapshot(fx.repo), r = L.cleanupList({repo: fx.repo, open: () => sessions});
  const of = k => r.items.filter(x => x.kind === k), text = L.renderCleanupList(r);
  expect(p, snapshot(fx.repo) === snap, 'cleanup list changed a ref or a file');
  const br = of('branch').find(x => /change\/cl-m /.test(x.what)), un = of('branch').find(x => /change\/cl-un /.test(x.what));
  expect(p, br?.recommendation === 'remove' && br.command === 'osgk branch-cleanup --local-only --release change/cl-m --owner-words "<words>"' && un?.command === null && /never removed/.test(un?.recommendation), `branches: ${JSON.stringify(of('branch'))}`);
  expect(p, of('worktree').some(x => /gone/.test(x.what) && /worktree remove/.test(x.command)), `a worktree whose branch is gone: ${JSON.stringify(of('worktree'))}`);
  const ss = of('session');
  expect(p, ss.length === 2 && ss.some(x => /^planner session pl1 of change cl-m/.test(x.what) && /once cleanup has reported/.test(x.recommendation) && x.command === 'osgk session close pl1 --owner-words "<words>"') && ss.some(x => /wk1 of change cl-old/.test(x.what) && /archived/.test(x.why)) && !ss.some(x => /ot1/.test(x.what)), `sessions of closed targets: ${JSON.stringify(ss)}`);
  expect(p, of('follow-up').some(x => /2026-11-24-orph/.test(x.what) && /follow-up point 2026-11-24-orph .*follow-up drop 2026-11-24-orph/.test(x.command)), `an orphaned follow-up: ${JSON.stringify(of('follow-up'))}`);
  expect(p, of('proposed idea').some(x => /cl-next/.test(x.what) && x.command === 'osgk follow-up drop 2026-11-24-prop --owner "<words>"'), `a proposed idea: ${JSON.stringify(of('proposed idea'))}`);
  expect(p, r.items.every(x => x.why && x.recommendation) && /read-only: nothing was changed/.test(text), `every item has why and a recommendation: ${text}`);
  const f = L.cleanupList({repo: fx.repo, for: 'cl-m', open: () => []}).items.find(x => /change\/cl-m /.test(x.what));
  expect(p, /operation's own cleanup/.test(f?.recommendation) && f.command === null, `--for: ${JSON.stringify(f)}`);
  const c = nodeRun('bin/cleanup.mjs', ['list', '--repo', fx.repo, '--json'], {env: {PASEO_BIN: '/bin/false'}});
  expect(p, c.status === 0 && JSON.parse(c.out).schema === 'osgk-cleanup-list/v1' && snapshot(fx.repo) === snap, `the command: ${c.status} ${c.err.slice(0, 300)}`);
  // owner-stops-by-turn, tasks 4.1 and 4.2: the list is the ask, noted once in the calling session; the commands carry no words
  const {writeRecord: wr} = await import(pathToFileURL(join(K, 'bin/check-lib/session-record.mjs')).href), AD14 = await kmod('bin/lib/session-adapter.mjs');
  const listEnv = {PASEO_BIN: '/bin/false', PI_SESSION_ID: 'cl-ask', PI_SESSION_FILE: wr(join(TMP, 'cl-ask.jsonl'), [{user: 'go', at: '2026-12-01T09:00:00.000Z'}], {cwd: '/proj', id: 'cl-ask'})};
  const c2 = nodeRun('bin/cleanup.mjs', ['list', '--repo', fx.repo], {env: listEnv}), asked = AD14.readMark('cl-ask', 'owner-asked', {TMPDIR: process.env.TMPDIR}) ?? {};
  expect(p, c2.status === 0 && 'release-change/cl-m' in asked && !('release-change/cl-un' in asked) && /--release change\/cl-m --owner-words "<words>"/.test(c2.out), `4.1 the list notes its asks: ${JSON.stringify(asked)} ${c2.out.slice(0, 300)}`);
  const first = asked['release-change/cl-m']; nodeRun('bin/cleanup.mjs', ['list', '--repo', fx.repo], {env: listEnv});
  expect(p, AD14.readMark('cl-ask', 'owner-asked', {TMPDIR: process.env.TMPDIR})['release-change/cl-m'] === first, '4.1 printing the list again does not move the ask');
  // fast-state-commands, task 3.1: the list runs in one Paseo cache, so each read-only Paseo call is made once
  const sd = join(TMP, 'cl-paseo'), slog = join(sd, 'calls.log'); mkdirSync(sd, {recursive: true}); writeFileSync(slog, '');
  const inspect = id => `{"Id":"${id}","Name":"s ${id}","Provider":"pi","Model":"m","Thinking":"low","Status":"idle","Archived":false,"Cwd":"${fx.repo}","ParentAgentId":null}`;
  writeFileSync(join(sd, 'paseo'), `#!/bin/sh\necho "$*" >> '${slog}'\ncase "$1" in\n  ls) echo '[{"id":"s1","name":"a","status":"idle","cwd":"${fx.repo}"},{"id":"s2","name":"b","status":"idle","cwd":"${fx.repo}"}]';;\n  inspect) case "$2" in s1) echo '${inspect('s1')}';; *) echo '${inspect('s2')}';; esac;;\n  *) echo '[]';;\nesac\n`); chmodSync(join(sd, 'paseo'), 0o755);
  const c3 = nodeRun('bin/cleanup.mjs', ['list', '--repo', fx.repo], {env: {OSGK_PASEO_CLI: join(sd, 'paseo')}}), calls = readFileSync(slog, 'utf8').split('\n').filter(Boolean), dup = calls.filter((x, i) => calls.indexOf(x) !== i);
  expect(p, c3.status === 0 && calls.length >= 3 && !dup.length, `3.1 the list asks Paseo once per distinct call: ${c3.status} ${c3.err.slice(0, 200)} calls ${JSON.stringify(calls)} repeated ${JSON.stringify(dup)}`);
  const ord = CR.orderFollowUps([{id: '2026-12-01-b', status: 'open', authority: 'take it up next release'}, {id: '2026-11-20-old', status: 'open', authority: 'none'}, {id: '2026-11-01-d', status: 'dropped'}, {id: '2026-11-02-x', status: 'done'}]).map(x => x.id);
  expect(p, ord.join() === '2026-11-20-old,2026-12-01-b,2026-11-02-x,2026-11-01-d', `4.2 open first by id, then done, then dropped: ${ord.join()}`);
  // closed-agents-stay-stopped, task 2.1: an archived agent whose process runs is listed; an open one and one with no process are not
  const ph = join(TMP, 'cl-ph'), pr = join(TMP, 'cl-proc'); mkdirSync(join(ph, 'agents', 'ws'), {recursive: true});
  for (const [id, at] of [['arch-run', '2026-12-01T00:00:00Z'], ['open-run', null], ['arch-gone', '2026-12-01T00:00:00Z']]) writeFileSync(join(ph, 'agents', 'ws', `${id}.json`), JSON.stringify({id, title: `t ${id}`, archivedAt: at}));
  for (const [pid, id] of [['101', 'arch-run'], ['102', 'open-run']]) { mkdirSync(join(pr, pid), {recursive: true}); writeFileSync(join(pr, pid, 'environ'), `HOME=/x\0PASEO_AGENT_ID=${id}\0`); writeFileSync(join(pr, pid, 'status'), 'Name:\tpi\nVmRSS:\t  133120 kB\n'); }
  mkdirSync(join(pr, '103'), {recursive: true});   // unreadable: no environ
  const aa = L.cleanupList({repo: fx.repo, open: () => [], procRoot: pr, env: {...process.env, PASEO_HOME: ph}}).items.filter(x => x.kind === 'archived agent');
  expect(p, aa.length === 1 && aa[0].what === 'arch-run (t arch-run), pid 101, 130 MB' && aa[0].command === null && /still runs/.test(aa[0].why), `2.1 archived agents still running: ${JSON.stringify(aa)}`);
  return p;
});

// ---- 15–17. review.dispose (task 8.2, design D6 and D8; Automated Evidence 6), on the delivered-change fixture builder shared with
// check-execute (bin/check-lib/delivered-fixture.mjs): a change carried to plan passed, delivered and reviewed.
const {deliveredFixtures} = await kmod('bin/check-lib/delivered-fixture.mjs');
const DF = deliveredFixtures(TMP), A = await kmod('bin/lib/session-adapter.mjs'), AC = await kmod('bin/action.mjs');
// Groups 15 and 16: a delivered change with a review.delivery
// review entry holding one open line; a planner session labelled review.dispose (with a unit in its state when `unit`).
const DISP = (name, n, {route, reach, round = '1 of the current count; stopped at the limit: no', of = 'review 3 line 1', coverage = 'bounded', heading = 'review 3 line 1 · the wording is wrong', roundText = 'Round 1.', ownerText = 'none', authority = 'none needed'}) =>
  `\n---\n\n${DF.head(n, 'review disposition', 'review.dispose', route, `of: ${of}\n${reach === null ? '' : `reach: ${reach}\n`}coverage: ${coverage}\n${round === null ? '' : `round: ${round}\n`}`).replace('NAME', name).replace('authority: none needed', `authority: ${authority}`)}\n## Round\n${roundText}\n\n## Lines\n\n### ${heading}\nof: ${of}\n- **Disposition**: accepted, the wording differs from the approved text\n- **Class and reach**: fidelity; ${reach}; bounded\n\n## Owner direction\n${ownerText}\n\n## Route\n${route}.\n`;
const OPEN_REVIEW = (name, n, reviewed) => DF.REVIEW(name, n, 'review.delivery', 'findings', reviewed, '').replace('subject: specs and tasks', 'subject: implementation').replace('result: pass', 'result: findings')
  .replace('## Lines\n', '## Lines\n\n### the wording is wrong\nof: change › tasks v1\n- **Step and product**: the README\n- **Reference**: task 1.3\n- **Result**: open: the README wording differs; evidence: a.txt; smallest remedy: reword it\n');
const ids3 = fx => [...readFileSync(join(fx.F, 'tasks.md'), 'utf8').matchAll(/^- \[ \] (\S+) /gm)].map(m => m[1]);
function disposeFx({unit = null, approved = true, pre = '', reviewNo = 6} = {}) {
  const fx = DF.scratchExecution(), delivery = fx.deliver(ids3(fx));   // entries 3–5: the evidence
  if (!approved) fx.commit({[fx.rel('ledger.md')]: fx.ledger().replace(/execution-approved: yes/g, 'execution-approved: no')}, 'test: no execution approval');
  fx.commit({[fx.rel('ledger.md')]: fx.ledger() + pre + OPEN_REVIEW(fx.name, reviewNo, delivery)}, DF.trailers('review.delivery', 'findings', fx.name));
  const k = DF.nextSession(), ref = `sess-d-${k}`, dir = join(TMP, `delivered-sessions-d-${k}`), label = {mode: 'GOVERNED', target: `change ${fx.name}`, action: 'review.dispose'};
  const env = {OSGK_OPENSPEC_CLI: fx.os.bin, PI_SESSION_ID: ref, PI_SESSION_FILE: DF.fixtureSession(dir, {cwd: fx.wt, reference: ref, states: [{label, profile: 'planner', ...(unit ? {unit} : {})}]}), TMPDIR: join(TMP, 'labelled-tmp')};
  const rd = A.requestDir(ref, env); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/1\n');
  return {fx, s: {env, me: A.caller(env)}, n0: reviewNo};
}
const dgo = (x, routeName, o = {}) => { try { return AC.route({action: 'review.dispose', routeName, cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: DF.none, launch: {doReturn: () => ({result: 'delivered'}), startRun: () => ({r: {result: 'refused', problems: []}}), close: () => ({ok: true})}, ...o}); } catch (e) { return {error: e.message}; } };
const dstart = x => { try { const r = AC.start({action: 'review.dispose', slug: x.fx.name, cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: DF.none}); DF.readAll(x.s, 'review.dispose'); return r; } catch (e) { return {error: e.message}; } };
const draft = (x, o) => appendFileSync(join(x.fx.F, 'ledger.md'), DISP(x.fx.name, 7, o));
const tipOf = x => G(x.fx.wt, ['rev-parse', 'HEAD']).trim();

await group(15, 'review.dispose: the start, no-disposition, the reach, the round count, execution-stop, rework\'s approval and --where, resume', async () => {
  const p = [];
  // the start prints the open lines, their source kept apart, with their records
  let x = disposeFx(), r = dstart(x), card = r.error ? '' : DF.cardOf(x.s);
  expect(p, !r.error && /open lines addressed to review\.dispose for change alpha \(1\), by source:\nreview findings \(1\):\n- change-ledger entry 6 [^\n]*line 1, review\.delivery: the wording is wrong/.test(card) && /owner feedback written as a line \(0\)/.test(card)
    && /the records they concern:/.test(card) && /the approvals: origin entry 1/.test(card) && /ledger-query rounds:/.test(card) && /ledger-query execution-approval:/.test(card), `the start: ${r.error ?? card.slice(0, 600)}`);
  // no-disposition: refused, nothing committed (the reach and the round are the route's, never read from the draft)
  let t0 = tipOf(x); r = dgo(x, 'rework', {where: 'here'});
  expect(p, /^no-disposition \(retry-safe\)/.test(r.error ?? '') && tipOf(x) === t0, `no-disposition: ${r.error ?? r.output}`);
  draft(x, {route: 'rework', reach: 'delivery'});
  // rework needs --where; with it, one commit with its trailers and the handoff to change.execute here, the line pasted as an open item
  r = dgo(x, 'rework');
  expect(p, /^missing-option \(retry-safe\): the route "rework" needs/.test(r.error ?? ''), `rework without --where: ${r.error ?? r.output}`);
  r = dgo(x, 'rework', {where: 'here'});
  const m = r.commit ? G(x.fx.wt, ['log', '-1', '--format=%B', r.commit]) : '';
  expect(p, r.commit && /\nOsgk-From: review\.dispose\nOsgk-Route: rework\n/.test(m) && /review\.dispose: disposition entry 7, reach delivery, round 1/.test(r.output) && r.next?.label?.action === 'change.execute'
    && /routed line: review 3 line 1 · the wording is wrong \(fidelity; delivery; bounded\) from change ledger entry 7/.test(r.output), `rework here: ${r.error ?? r.output?.slice(-800)}`);
  // no-execution-approval: the plan passed with execution-approved: no
  x = disposeFx({approved: false}); dstart(x); draft(x, {route: 'rework', reach: 'delivery'}); t0 = tipOf(x); r = dgo(x, 'rework', {where: 'here'});
  expect(p, /^no-execution-approval \(stop\)/.test(r.error ?? '') && tipOf(x) === t0, `no-execution-approval: ${r.error ?? r.output}`);
  // correct plan: execution-stop first, this session's own unit recorded and not discarded, then change.write here
  x = disposeFx({unit: '1.2'}); dstart(x); draft(x, {route: 'correct plan', reach: 'plan'}); writeFileSync(join(x.fx.wt, 'b.txt'), 'half-done\n'); r = dgo(x, 'correct plan');
  const led = r.commit ? G(x.fx.wt, ['show', `${r.commit}:${x.fx.rel('ledger.md')}`]) : '';
  expect(p, r.commit && /execution-stop/.test(r.output) && /this session's own unit 1\.2 is recorded on entry 7/.test(r.output) && /## Execution stop\n\nthis session's own unit 1\.2 was executing here/.test(led)
    && readFileSync(join(x.fx.wt, 'b.txt'), 'utf8') === 'half-done\n' && /\nOsgk-Route: correct plan\n/.test(G(x.fx.wt, ['log', '-1', '--format=%B', r.commit])) && r.next?.label?.action === 'change.write', `correct plan: ${r.error ?? r.output?.slice(-800)}`);
  // resume: back to the raising action (the drafted of names review entry 6, which review.delivery wrote)
  x = disposeFx(); dstart(x); draft(x, {route: 'resume', reach: 'none', of: 'review 6 line 1', heading: 'review 6 line 1 · the wording is wrong'}); r = dgo(x, 'resume');
  expect(p, r.commit && /\nOsgk-Route: resume\n/.test(G(x.fx.wt, ['log', '-1', '--format=%B', r.commit])) && r.next?.label?.action === 'review.delivery', `resume: ${r.error ?? r.output?.slice(-600)}`);
  // revise objective: execution-stop, then the label moves to the origin idea (idea one) for idea.intent
  x = disposeFx(); dstart(x); draft(x, {route: 'revise objective', reach: 'objective'}); r = dgo(x, 'revise objective');
  expect(p, r.commit && /\nOsgk-Route: revise objective\n/.test(G(x.fx.wt, ['log', '-1', '--format=%B', r.commit])) && /execution-stop/.test(r.output) && r.next?.label?.target === 'idea one' && r.next?.label?.action === 'idea.intent', `revise objective: ${r.error ?? r.output?.slice(-900)}`);
  // C6 D6: the branch tip is the revise objective commit, which reopens a became origin idea for idea.intent
  expect(p, reviseObjectiveAt(x.fx.wt, x.fx.name), 'reviseObjectiveAt does not read the revise objective commit at the change branch tip');
  // RF2: the remaining routes. more research, revise sequence and revise meaning: execution-stop, then the label to the origin
  // idea (their target actions are idea actions); rework --where apart: a session apart is started for change.execute
  const IDEA = `version: 1\nkind: intent\nrecord: idea\nidea: one\naction: idea.intent\nroute: pursue now\ndate: 2026-11-21\nsession: s\nsource: s\npurpose: p\nauthority: approved\nbase: abc1234\nsummary: the intent of one\n\n## Objective\nx\n\n## Definition of done\n1. Done 1 (must-have): claim — observed by: check\n`;
  const SEQ = `entry: 1\nkind: sequencing decision\nrecord: idea-ledger\nidea: one\naction: idea.propose-sequence\nroute: one change\ndate: 2026-11-21\nsession: s\nsource: s\npurpose: p\nauthority: approved\nbase: abc1234\nsummary: one change\n\n## Decision\none change\n`;
  for (const [route, reach, target, action] of [['more research', 'research', 'idea one', 'idea.research'], ['revise sequence', 'sequence', 'idea one', 'idea.propose-sequence'], ['revise meaning', 'meaning', 'idea one', 'change.propose']]) {
    x = disposeFx(); commitIdeas(x.fx.wt, {'ideas/one/idea.md': IDEA, 'ideas/one/ledger.md': SEQ}); dstart(x); draft(x, {route, reach}); r = dgo(x, route);
    const lab = r.next?.label ?? {};
    expect(p, r.commit && new RegExp(`\nOsgk-Route: ${route}\n`).test(G(x.fx.wt, ['log', '-1', '--format=%B', r.commit])) && /execution-stop/.test(r.output) && new RegExp(`review\\.dispose → ${action.replace('.', '\\.')}`).test(r.output) && lab.target === target && lab.action === action, `${route}: ${JSON.stringify(lab)} ${r.error ?? r.output?.slice(-700)}`);
  }
  // rework --where apart: one executor session is started for change.execute; this session's turn ends
  { const started = []; x = disposeFx(); dstart(x); draft(x, {route: 'rework', reach: 'delivery'});
    r = dgo(x, 'rework', {where: 'apart', launch: {doReturn: () => ({result: 'delivered'}), startRun: (...a) => { started.push(a); return {r: {result: 'started', agent: 'ex-1'}}; }, close: () => ({ok: true})}});
    expect(p, r.commit && /\nOsgk-Route: rework\n/.test(G(x.fx.wt, ['log', '-1', '--format=%B', r.commit])) && started.length === 1 && /session start --profile executor --target "change alpha" --action change\.execute/.test(r.output) && /change\.execute continues in the executor session/.test(r.output), `rework --where apart: ${started.length} ${r.error ?? r.output?.slice(-700)}`); }
  // --continue is removed: told so, nothing committed
  r = (() => { try { return AC.main(['review.dispose', '--route', 'rework', '--continue', 'go on'], x.s.env); } catch (e) { return {error: e.message}; } })();
  expect(p, /^bad-option \(retry-safe\): --continue is removed: the owner's reply at the round limit is an owner turn/.test(r.error ?? ''), `--continue is removed: ${r.error ?? r.output}`);
  return p;
});

// Group 17: the round cases (design decision 1 as revised, task 12.3): the kit counts the correction rounds from the committed
// dispositions and writes each disposition's round and reach; the owner's turn alone, read from the times of the session record,
// starts the count again; nothing matches the owner's words.
await group(17, 'review.dispose round count: the kit writes the round and the reach; two rounds run, the third stops until an owner turn; no word matching', async () => {
  const p = [], {appendRecord} = await kmod('bin/check-lib/session-record.mjs');
  const T0 = '2026-12-01T10:00:00Z', AFTER = '2026-12-01T11:00:00Z', MINUTE = k => `2026-12-01T10:0${k}:00Z`;
  // earlier dispositions of the target, committed one minute apart from T0, each naming a review line; then a new open review line
  const withRounds = (rounds, {routes = []} = {}) => {
    const x = disposeFx(); let n = 6, counted = 0;
    DF.GENV.GIT_COMMITTER_DATE = T0;
    try {
      for (let k = 1; k <= rounds; k++) {
        const route = routes[k - 1] ?? 'rework', correction = route !== 'blocked' && route !== 'resume'; if (correction) counted++;
        DF.GENV.GIT_COMMITTER_DATE = MINUTE(k);
        x.fx.commit({[x.fx.rel('ledger.md')]: x.fx.ledger() + DISP(x.fx.name, ++n, {route, reach: correction ? 'delivery' : 'none', round: correction ? `${counted} of the current count` : 'none (not a correction route)', of: `review ${n - 1} line 1`, heading: `review ${n - 1} line 1 · round ${k}`})}, DF.trailers('review.dispose', route, x.fx.name));
      }
      x.fx.commit({[x.fx.rel('ledger.md')]: x.fx.ledger() + OPEN_REVIEW(x.fx.name, ++n, tipOf(x))}, DF.trailers('review.delivery', 'findings', x.fx.name));
    } finally { delete DF.GENV.GIT_COMMITTER_DATE; }
    x.n = n; return x;
  };
  const d = (x, o = {}) => appendFileSync(join(x.fx.F, 'ledger.md'), DISP(x.fx.name, x.n + 1, {route: 'rework', reach: 'delivery', round: null, of: `review ${x.n} line 1`, heading: `review ${x.n} line 1 · a third wording`, ...o}));
  const says = (x, text, at = AFTER) => appendRecord(x.s.me.file, [{user: text, at}]);
  const headerOf = (x, r) => { const t = G(x.fx.wt, ['show', `${r.commit}:${x.fx.rel('ledger.md')}`]); return t.slice(t.lastIndexOf(`entry: ${x.n + 1}\n`)).split('\n## ')[0]; };
  const fresh = (x, o) => { dstart(x); d(x, o); return [tipOf(x), snapshot(x.fx.repo)]; };
  // (a) no earlier disposition: the route writes round 1 and the route's reach, though the draft carried neither
  let x = withRounds(0); fresh(x); let r = dgo(x, 'rework', {where: 'here'}), h = r.commit ? headerOf(x, r) : '';
  expect(p, !!r.commit && /\nround: 1\n/.test(h) && /\nreach: delivery\n/.test(h) && /round 1 \(no counted disposition\)/.test(r.output), `(a) no earlier disposition: ${r.error ?? r.output?.slice(-300)}`);
  // (b) two committed corrections and no owner turn after the second: the third is refused, nothing is committed
  x = withRounds(2); let [t0, b] = fresh(x); r = dgo(x, 'rework', {where: 'here'});
  expect(p, /^round-limit \(owner-action\)/.test(r.error ?? '') && /take the same route again with no other option\. Nothing was committed\.$/.test(r.error ?? '') && /with no owner turn since disposition 8/.test(r.error) && tipOf(x) === t0 && snapshot(x.fx.repo) === b, `(b) the third round: ${r.error ?? r.output}`);
  // (e) only a kit packet after the second correction: still refused
  says(x, '[osgk session ab12cd34 from planner] the owner said: carry on with another round'); r = dgo(x, 'rework', {where: 'here'});
  expect(p, /^round-limit \(owner-action\)/.test(r.error ?? '') && tipOf(x) === t0, `(e) a kit packet is no owner turn: ${r.error ?? r.output}`);
  // (c) then an owner message after it: the same route commits round 1, whatever the message says
  says(x, 'ok'); r = dgo(x, 'rework', {where: 'here'}); h = r.commit ? headerOf(x, r) : '';
  expect(p, !!r.commit && /\nround: 1\n/.test(h) && /round 1 \(an owner turn since disposition 8: the count starts again\)/.test(r.output), `(c) after an owner turn: ${r.error ?? r.output?.slice(-300)}`);
  // (d) a blocked disposition between corrections is not counted: round 2, not 3
  x = withRounds(2, {routes: ['rework', 'blocked']}); fresh(x); r = dgo(x, 'rework', {where: 'here'}); h = r.commit ? headerOf(x, r) : '';
  expect(p, !!r.commit && /\nround: 2\n/.test(h) && /round 2 \(no owner turn since disposition 7\)/.test(r.output), `(d) a blocked disposition is no round: ${r.error ?? r.output?.slice(-300)}`);
  // (f) a hand-written round and reach are replaced by the route's
  x = withRounds(1); fresh(x, {round: '7 of the current count', reach: 'plan'}); r = dgo(x, 'rework', {where: 'here'}); h = r.commit ? headerOf(x, r) : '';
  expect(p, !!r.commit && /\nround: 2\n/.test(h) && /\nreach: delivery\n/.test(h) && !/round: 7|reach: plan/.test(h), `(f) hand-written round and reach: ${r.error ?? r.output?.slice(-300)}\n${h}`);
  // (g) --continue is removed
  r = (() => { try { return AC.main(['review.dispose', '--route', 'rework', '--continue', 'go on'], x.s.env); } catch (e) { return {error: e.message}; } })();
  expect(p, /^bad-option \(retry-safe\): --continue is removed: the owner's reply at the round limit is an owner turn; take the route again without it\. Nothing was committed\.$/.test(r.error ?? ''), `(g) --continue: ${r.error ?? r.output}`);
  // (h) a correction after the first review of the delivery, with no owner turn, continues the count; a plan review needs no reset
  x = withRounds(1); fresh(x); r = dgo(x, 'rework', {where: 'here'});
  expect(p, !!r.commit && /round 2 \(no owner turn since disposition 7\)/.test(r.output), `(h) the count continues past the delivery review: ${r.error ?? r.output?.slice(-300)}`);
  // (i) a line heading that repeats an earlier one at round 2 is not refused
  x = withRounds(1); fresh(x, {heading: 'review 6 line 1 · round 1'}); r = dgo(x, 'rework', {where: 'here'});
  expect(p, !!r.commit, `(i) a returning heading: ${r.error ?? r.output?.slice(-300)}`);
  // (k) an Owner direction that quotes words the authority line lacks is committed
  x = withRounds(0); fresh(x, {ownerText: 'The owner said: "reword it, but keep the first sentence" (message 2026-11-25 09:00).', authority: 'the owner asked for a rewording'}); r = dgo(x, 'rework', {where: 'here'});
  expect(p, !!r.commit, `(k) a quote the authority line lacks: ${r.error ?? r.output?.slice(-300)}`);
  // (j) round 3 with a record of the session that cannot be read: refused, naming it; (l) the blocked route is then not refused
  // (the route's card check refuses an unreadable record first, so disposeCheck is called as the route calls it)
  { const DI = await kmod('bin/lib/dispose.mjs'); x = withRounds(2); [t0, b] = fresh(x); const gone = join(TMP, 'no-such-self.jsonl');
    const chk = (route, self) => DI.disposeCheck({repo: x.fx.repo, route, ledgerText: DI.readFileOr(DI.ledgerFile(x.fx.wt, x.fx.name)), committedText: DI.committedLedger(x.fx.wt, x.fx.name), ol: DI.openLines(x.fx.repo, `change ${x.fx.name}`), self});
    let c = chk('rework', gone);
    expect(p, c.ok === false && /^round-unreadable \(blocked\)/.test(c.message) && c.message.includes(gone) && /Take the blocked route/.test(c.message) && /Nothing was committed\.$/.test(c.message) && tipOf(x) === t0 && snapshot(x.fx.repo) === b, `(j) an unreadable record: ${JSON.stringify(c).slice(0, 300)}`);
    c = chk('blocked', gone);
    expect(p, c.ok === true && c.round === null, `(l) the blocked route with an unreadable record: ${JSON.stringify(c).slice(0, 300)}`);
    r = dgo(x, 'blocked'); h = r.commit ? headerOf(x, r) : '';
    expect(p, !!r.commit && /\nround: none \(not a correction route\)\n/.test(h), `(l) the blocked route commits: ${r.error ?? r.output?.slice(-300)}`); }
  x = withRounds(2); fresh(x, {route: 'resume', reach: 'none', of: 'review 9 line 1'}); r = dgo(x, 'resume'); h = r.commit ? headerOf(x, r) : '';
  expect(p, !!r.commit && /\nround: none \(not a correction route\)\n/.test(h), `(m) resume at the limit: ${r.error ?? r.output?.slice(-300)}`);
  // ledger-query rounds, given the same session record, prints the round the route commits in (b) and (c)
  { const L = await kmod('bin/lib/ledger.mjs'); x = withRounds(2); dstart(x);
    let q = L.ledgerQuery(x.fx.repo, 'rounds', {target: `change ${x.fx.name}`, self: x.s.me.file}); const before = q.round;
    says(x, 'go on'); q = L.ledgerQuery(x.fx.repo, 'rounds', {target: `change ${x.fx.name}`, self: x.s.me.file});
    expect(p, before === 3 && q.round === 1 && q.previous?.number === 8 && /next round 1; previous counted disposition: entry 8 \(round 2\), committed .*; owner turns since: 1/.test(L.renderResult(q)), `ledger-query rounds: ${before} ${JSON.stringify(q).slice(0, 300)}`); }
  return p;
});

// Group 16: the no-model chain of D8 in one planner session: rework --where here → change.execute (the line as an open item;
// rework-lines-open until an evidence entry names the line) → execute.worker's work recorded here → tasks done → review.delivery →
// delivery passed → change.complete's start.
await group(16, 'D8: a delivery wording fix from rework --where here through change.execute, review.delivery and delivery passed to change.complete\'s start, in one session', async () => {
  const p = [], x = disposeFx(); dstart(x); draft(x, {route: 'rework', reach: 'delivery'});
  let r = dgo(x, 'rework', {where: 'here'});
  if (!r.commit) return [`rework: ${r.error ?? r.output}`];
  DF.readAll(x.s, 'change.execute');
  writeFileSync(join(x.fx.wt, 'README.md'), 'reworded\n');
  // task 6.1: neither the tests entry nor the rework line's entry is written: one refusal lists both, each with its complete call
  r = (() => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: DF.none}); } catch (e) { return {error: e.message}; } })();
  expect(p, /^no-tests-entry \(retry-safe\): 2 entries are missing\.\n- the entry of the tests run before the commit[^\n]*\.\/osgk record-header --file openspec\/changes\/alpha\/ledger\.md --kind evidence --task none --outcome done --summary [^\n]*\n- the evidence entry for rework line entry 7 review 3 line 1[^\n]*\.\/osgk record-header --file openspec\/changes\/alpha\/ledger\.md --kind evidence --task <task> --outcome done --source /.test(r.error ?? ''), `two missing entries in one refusal: ${r.error ?? r.output}`);
  appendFileSync(join(x.fx.F, 'ledger.md'), x.fx.evidence('none', {action: 'change.execute', route: 'pending'}).replace(/entry: \d+/, 'entry: 8'));
  r = (() => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: DF.none}); } catch (e) { return {error: e.message}; } })();
  expect(p, /^rework-lines-open \(retry-safe\): one entry is missing\.\n- the evidence entry for rework line entry 7 review 3 line 1,/.test(r.error ?? ''), `rework-lines-open: ${r.error ?? r.output}`);
  appendFileSync(join(x.fx.F, 'ledger.md'), x.fx.evidence('1.3', {action: 'change.execute', route: 'pending'}).replace(/entry: \d+/, 'entry: 9').replace('source: s', 'source: disposition entry 7, review 3 line 1'));
  r = (() => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: DF.none}); } catch (e) { return {error: e.message}; } })();
  expect(p, r.commit && r.next?.label?.action === 'review.delivery', `tasks done: ${r.error ?? r.output?.slice(-500)}`);
  if (!r.commit) return p;
  DF.readAll(x.s, 'review.delivery');
  appendFileSync(join(x.fx.F, 'ledger.md'), DF.REVIEW(x.fx.name, 10, 'review.delivery', 'delivery passed', tipOf(x)).replace('subject: specs and tasks', 'subject: implementation'));
  r = (() => { try { return AC.route({action: 'review.delivery', routeName: 'delivery passed', cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: DF.none}); } catch (e) { return {error: e.message}; } })();
  expect(p, r.commit && /run: change\.complete · target change alpha/.test(r.output ?? ''), `delivery passed → change.complete: ${r.error ?? r.output?.slice(-500)}`);
  return p;
});

// ---- 18. C5 return 3 (task 9.4, design D9; Automated Evidence 8, third item): change.write's start, after `correct plan`, prints
// the latest disposition entry's Owner direction, and says where to carry it; with none, it says none.
await group(18, 'change.write\'s start prints the latest disposition\'s Owner direction', async () => {
  const p = [];
  let x = disposeFx(); dstart(x); draft(x, {route: 'correct plan', reach: 'plan'});
  writeFileSync(join(x.fx.F, 'ledger.md'), x.fx.ledger().replace(/(entry: 7[\s\S]*?## Owner direction\n)none\n/, '$1The owner: "run the tasks with two workers on claude-bridge/claude-sonnet-5-5 low" (message 2026-11-24 11:00).\n').replace(/(entry: 7[\s\S]*?)authority: none needed/, '$1authority: "run the tasks with two workers on claude-bridge/claude-sonnet-5-5 low"'));
  let r = dgo(x, 'correct plan'), card = r.next ? DF.cardOf(x.s) : '';
  expect(p, r.commit && r.next?.label?.action === 'change.write' && /owner direction from the latest disposition entry \(change ledger entry 7, route correct plan\):\nThe owner: "run the tasks with two workers on claude-bridge\/claude-sonnet-5-5 low" \(message 2026-11-24 11:00\)\.\nwrote the owner direction into design\.md's Execution direction \(entry 7\)/.test(card) && !/carry it, in the owner's words/.test(card) && /^## Execution direction\n\nThe owner \(change ledger entry 7\): The owner: "run the tasks with two workers/m.test(readFileSync(join(x.fx.wt, 'openspec/changes', x.fx.name, 'design.md'), 'utf8')),
    `the Owner direction: ${r.error ?? card.slice(card.indexOf('owner direction'), card.indexOf('owner direction') + 400)}`);
  x = disposeFx(); dstart(x); draft(x, {route: 'correct plan', reach: 'plan'}); r = dgo(x, 'correct plan'); card = r.next ? DF.cardOf(x.s) : '';
  expect(p, r.commit && /owner direction from the latest disposition entry \(change ledger entry 7, route correct plan\):\nnone\n/.test(card) && !/carry it, in the owner's words/.test(card), `none: ${r.error ?? card.slice(card.indexOf('owner direction'), card.indexOf('owner direction') + 300)}`);
  return p;
});

// ---- 19. the publishing path (task 10.1, design D2 and D4): github-repository-policy's four routes through a stubbed `gh`,
// integrate's guarded push with the read-back against a local bare repository, a reported failure resolved by reading back, a
// rejected push not published, the old-tip guard, and checkpoint-publish (published, not-published: no remote, a manual policy).
await group(19, 'the publishing path: the policy, the guarded push and its read-back, checkpoint-publish', async () => {
  const p = [], I = await kmod('bin/lib/integrate.mjs'), PB = await kmod('bin/lib/publish.mjs');
  const dir = join(TMP, 'publish'); mkdirSync(dir, {recursive: true});
  const ghState = join(dir, 'gh.json'), gh = join(dir, 'gh');
  writeFileSync(gh, `${SHEBANG}
const s = JSON.parse(require('fs').readFileSync(${JSON.stringify(ghState)}, 'utf8')), a = process.argv.slice(2);
if (a[0] === 'repo' && a[1] === 'view') { if (s.noRepo) { console.error('gh: not a repository'); process.exit(1); } console.log('o/r'); process.exit(0); }
const ep = a[a.length - 1], out = b => { console.log(JSON.stringify(b)); process.exit(0); };
if (s.missing) { console.error('gh: Not Found (HTTP 404)'); process.exit(1); }
if (ep === '/repos/o/r') out({full_name: 'o/r', default_branch: 'main', allow_merge_commit: true, delete_branch_on_merge: false});
if (ep.startsWith('/repos/o/r/rules/branches/')) out(s.rules ?? []);
if (ep.endsWith('/protection')) out(s.protection ?? {});
if (ep.startsWith('/repos/o/r/branches/')) out({name: 'main', protected: !!s.protected});
console.error('gh: unknown (HTTP 404)'); process.exit(1);
`); chmodSync(gh, 0o755);
  const setGh = st => writeFileSync(ghState, JSON.stringify(st));
  const policyRoute = st => { setGh(st); const r = nodeRun('bin/github-repository-policy.mjs', ['--repository', 'o/r', '--branch', 'main'], {env: cleanEnv({OSGK_GH: gh})}); try { return JSON.parse(r.out).route; } catch { return `${r.status} ${r.out}${r.err}`; } };
  // the policy's four routes
  const routes = [policyRoute({}), policyRoute({protected: true, rules: [{type: 'pull_request', parameters: {allowed_merge_methods: ['merge']}}]}),
    policyRoute({protected: true, rules: [{type: 'required_linear_history'}]}), policyRoute({missing: true})];
  expect(p, JSON.stringify(routes) === JSON.stringify(['direct-eligible', 'pull-request', 'incompatible', 'unresolved']), `the four routes: ${JSON.stringify(routes)}`);
  // a completion with a bare remote at the checked default, under a publishing policy (AGENTS.md on disk, untracked)
  const pubFx = name => {
    const fx = completionFx(name), bare = join(fx.dir, 'remote.git');
    execFileSync('git', ['clone', '-q', '--bare', fx.repo, bare]);
    G(fx.repo, ['remote', 'add', 'origin', bare]);
    writeFileSync(join(fx.repo, 'AGENTS.md'), '## Repository publication policy\n\nPolicy: balanced\n');
    return {...fx, bare};
  };
  const remoteMain = fx => G(fx.bare, ['rev-parse', 'refs/heads/main']).trim();
  const withEnv = (env, f) => { const old = {}; for (const k of Object.keys(env)) { old[k] = process.env[k]; process.env[k] = env[k]; } try { return f(); } finally { for (const k of Object.keys(env)) if (old[k] === undefined) delete process.env[k]; else process.env[k] = old[k]; } };
  const run = (fx, env = {}) => withEnv({OSGK_GH: gh, ...env}, () => I.integrate({repo: fx.repo, name: fx.name, completion: fx.completion, cleanup: I.cleanupStub}));
  // published: the merge (parents remote default, then completion) is pushed from the old tip, read back, and the local default follows
  setGh({});
  let fx = pubFx('pb-ok'), r = run(fx);
  const parents = r.merge ? G(fx.repo, ['show', '-s', '--format=%P', r.merge]).trim() : '';
  expect(p, r.status === 'integrated' && r.mode === 'publishing' && r.publication === 'verified' && remoteMain(fx) === r.merge && parents === `${fx.def} ${fx.completion}` && G(fx.repo, ['rev-parse', 'main']).trim() === r.merge,
    `published: ${r.status} ${r.code} ${r.reason} ${r.publication}`);
  // FI4 (C7a D11): with no cleanup requested the remote copy of change/<name> is kept and reported; the published-mode cleanup deletes it (group 13)
  expect(p, r.remoteBranch?.result === 'kept' && r.remoteBranch.tip === G(fx.bare, ['rev-parse', 'refs/heads/change/pb-ok']).trim() && new RegExp(`^remote origin change/pb-ok at [0-9a-f]{40}: kept; the cleanup was not requested`, 'm').test(I.renderIntegrate(r)),
    `the remote change branch kept and reported: ${JSON.stringify(r.remoteBranch)}`);
  // C7a D11: with the operation's cleanup the remote change branch is deleted and read back, and the integrate report says so
  fx = pubFx('pb-del'); r = withEnv({OSGK_GH: gh}, () => I.integrate({repo: fx.repo, name: fx.name, completion: fx.completion, cleanup: I.operationCleanup({repo: fx.repo, name: fx.name, sessions: {inPlace: () => [], close: () => ({result: 'closed'})}})}));
  expect(p, r.status === 'integrated' && r.remoteBranch?.result === 'deleted' && Gsoft(fx.bare, ['rev-parse', '-q', '--verify', 'refs/heads/change/pb-del']) === null && /^remote origin change\/pb-del: deleted; /m.test(I.renderIntegrate(r)), `the remote change branch deleted by the cleanup: ${r.status} ${JSON.stringify(r.remoteBranch)} ${r.cleanup?.reason}`);
  // C7a 8.4 (found in the v2 live run): with origin/HEAD set the qualified default is the full refs/remotes/origin/main, so integrate
  // reads the remote's refs/heads/main and no longer refuses default-unavailable with refs/heads/origin/main
  setGh({});
  fx = pubFx('pb-oh'); G(fx.repo, ['fetch', '-q', 'origin']); G(fx.repo, ['remote', 'set-head', 'origin', 'main']);
  expect(p, QD(fx.repo).ref === 'refs/remotes/origin/main' && QD(fx.repo).how === 'origin/HEAD', `qualifiedDefault with origin/HEAD set: ${JSON.stringify(QD(fx.repo))}`);
  r = run(fx);
  expect(p, r.code !== 'default-unavailable (stop)' && r.status === 'integrated' && r.defaultBranch === 'main' && remoteMain(fx) === r.merge, `integrate with origin/HEAD set reaches the policy read: ${r.status} ${r.code} ${r.reason}`);
  // the policy routes a pull request: nothing merged, nothing pushed
  setGh({protected: true, rules: [{type: 'pull_request', parameters: {allowed_merge_methods: ['merge']}}]});
  fx = pubFx('pb-pr'); r = run(fx);
  expect(p, r.status === 'stopped' && r.code === 'policy (stop)' && /pull-request/.test(r.reason) && remoteMain(fx) === fx.def && G(fx.repo, ['rev-parse', 'main']).trim() === fx.def, `a pull-request policy: ${r.code} ${r.reason}`);
  // a reported failure resolved by reading it back: a git that pushes, then reports a failure
  setGh({});
  const wrap = join(dir, 'gitwrap'); mkdirSync(wrap, {recursive: true});
  const realGit = execFileSync('sh', ['-c', 'command -v git'], {encoding: 'utf8'}).trim();
  writeFileSync(join(wrap, 'git'), `#!/bin/sh\n${realGit} "$@"; s=$?\ncase " $* " in *" push "*) echo "fatal: the connection was reset" >&2; exit 1;; esac\nexit $s\n`); chmodSync(join(wrap, 'git'), 0o755);
  fx = pubFx('pb-fail'); r = run(fx, {PATH: `${wrap}:${process.env.PATH}`});
  expect(p, r.status === 'integrated' && r.publication === 'verified' && remoteMain(fx) === r.merge && /the push reported a failure; the read-back shows the merge published/.test(r.reason), `a reported failure, read back: ${r.status} ${r.code} ${r.reason}`);
  // a rejected push is not published: the remote refuses, the read-back shows the old tip
  fx = pubFx('pb-rej');
  writeFileSync(join(fx.bare, 'hooks/pre-receive'), '#!/bin/sh\necho refused >&2\nexit 1\n'); chmodSync(join(fx.bare, 'hooks/pre-receive'), 0o755);
  r = run(fx);
  expect(p, r.status === 'stopped' && r.code === 'not-published (stop)' && r.publication === 'not-verified' && remoteMain(fx) === fx.def && G(fx.repo, ['rev-parse', 'main']).trim() === fx.def, `a rejected push: ${r.code} ${r.publication} ${r.reason}`);
  // the old-tip guard: a push from a tip other than the remote's is refused by the command-local hook, and the remote is unchanged
  fx = pubFx('pb-guard');
  const other = fx.commit(fx.repo, {'o.txt': 'o\n'}, 'another tip');
  const gp = PB.guardedPush(fx.repo, 'origin', {localRef: other, remoteRef: 'refs/heads/main', oldTip: fx.completion});
  expect(p, gp.status !== 0 && remoteMain(fx) === fx.def, `the old-tip guard: ${gp.status} ${gp.stderr.slice(0, 200)}`);
  // checkpoint-publish: published with the read-back; not-published: no remote; a manual policy pushes nothing
  fx = pubFx('pb-cp'); G(fx.repo, ['branch', 'ideas', 'main']);
  let c = PB.checkpointPublish({repo: fx.repo, ref: 'ideas'});
  expect(p, c.status === 'published' && c.tip === G(fx.bare, ['rev-parse', 'refs/heads/ideas']).trim(), `checkpoint-publish: ${JSON.stringify(c)}`);
  const cl = nodeRun('bin/checkpoint-publish.mjs', ['ideas', '--repo', fx.repo]);
  expect(p, cl.status === 0 && /^published refs\/heads\/ideas to origin at [0-9a-f]{40} \(read back\)/.test(cl.out), `the command: ${cl.status} ${cl.out}${cl.err}`);
  G(fx.repo, ['remote', 'remove', 'origin']);
  c = PB.checkpointPublish({repo: fx.repo, ref: 'ideas'});
  expect(p, c.status === 'not-published' && c.reason === 'no remote', `no remote: ${JSON.stringify(c)}`);
  G(fx.repo, ['remote', 'add', 'origin', fx.bare]); writeFileSync(join(fx.repo, 'AGENTS.md'), '## Repository publication policy\n\nPolicy: manual\n');
  fx.commit(fx.repo, {'i.txt': 'i\n'}, 'later'); G(fx.repo, ['branch', '-f', 'ideas', 'main']);
  const before = G(fx.bare, ['rev-parse', 'refs/heads/ideas']).trim();
  c = PB.checkpointPublish({repo: fx.repo, ref: 'ideas'});
  expect(p, c.status === 'not-published' && /permits no remote effect/.test(c.reason) && G(fx.bare, ['rev-parse', 'refs/heads/ideas']).trim() === before, `a manual policy: ${JSON.stringify(c)}`);
  // ---- K2 (design D5): an origin that is not a GitHub repository. The gh stub names no repository under `noRepo`:
  // D1 needs both the URL and the gh read to say "not GitHub". Cases 1-9 of design D5, then the existing cases above.
  const GRANT = 'yes, merge it locally and push nothing';
  const ngRun = (fx, words, env = {}) => {
    const modes = [], cleanup = r => { modes.push(r.mode); return I.cleanupStub(); };
    const r = withEnv({OSGK_GH: gh, ...env}, () => I.integrate({repo: fx.repo, name: fx.name, completion: fx.completion, localOnlyGrant: words, cleanup}));
    return {...r, cleanupModes: modes};
  };
  // A second change on the same checkout: its completion entry names `defaultTip` as the checked default and the
  // completion's own tree as the checked and integrated tree (the ledger alone differs, as in completionFx).
  const secondChange = (fx, name, defaultTip) => {
    const arch = ARCH(name), wt = join(fx.dir, `wt-${name}`);
    G(fx.repo, ['worktree', 'add', '-q', '-b', `change/${name}`, wt, defaultTip]);
    const put = (p, t) => { mkdirSync(dirname(join(wt, p)), {recursive: true}); writeFileSync(join(wt, p), t); };
    put(`${arch}/proposal.md`, 'p\n'); put(`${arch}/ledger.md`, 'draft\n');
    G(wt, ['add', '-A']); G(wt, ['commit', '-qm', 'archive']);
    const checked = treeOf(fx.repo, G(wt, ['rev-parse', 'HEAD']).trim());
    put(`${arch}/ledger.md`, ['entry: 1', 'kind: completion', 'record: change-ledger', `change: ${name}`, 'action: change.complete', 'route: archived', '',
      '## Binding and checkpoints', `Default tip read for the practice archive: ${defaultTip}; for the last pre-integration check: ${defaultTip}.`, '',
      '## Pre-integration check', `Integrated tree ${checked} (checked tree ${checked}): pre-integration check: pass on tree ${checked}`, ''].join('\n'));
    G(wt, ['add', '-A']); G(wt, ['commit', '-qm', 'completion']);
    return {name, completion: G(wt, ['rev-parse', 'HEAD']).trim(), checked, wt};
  };
  // case 1: no grant — the stop names the cause and the route, and nothing moves (local or remote)
  setGh({noRepo: true});
  let nf = pubFx('pb-ng1'), nr = run(nf);
  expect(p, nr.status === 'stopped' && nr.code === 'policy (stop)' && /is not a GitHub repository/.test(nr.reason) && /--route archived again, with no --approval/.test(nr.reason) && !/local-only grant: not used/.test(I.renderIntegrate(nr))
    && remoteMain(nf) === nf.def && G(nf.repo, ['rev-parse', 'main']).trim() === nf.def, `case 1, not GitHub with no grant: ${nr.code} ${nr.reason}`);
  // case 2: the grant — the local merge with the owner's words in its trailer; nothing pushed; the cleanup ran local-only
  nf = pubFx('pb-ng2'); nr = ngRun(nf, GRANT);
  const ngParents = nr.merge ? G(nf.repo, ['show', '-s', '--format=%P', nr.merge]).trim() : '';
  const ngMsg = nr.merge ? G(nf.repo, ['show', '-s', '--format=%B', nr.merge]) : '';
  expect(p, nr.status === 'integrated' && nr.mode === 'local-only' && nr.publication === 'none (local-only, owner grant)' && ngParents === `${nf.def} ${nf.completion}`
    && new RegExp(`^Osgk-Local-Only-Grant: ${GRANT}$`, 'm').test(ngMsg) && /^Osgk-From: integrate$/m.test(ngMsg) && new RegExp(`^Osgk-Completion: ${nf.completion}$`, 'm').test(ngMsg)
    && remoteMain(nf) === nf.def && G(nf.repo, ['rev-parse', 'main']).trim() === nr.merge && nr.cleanupModes.join() === 'local-only' && /no remote verification is claimed/.test(nr.reason),
    `case 2, the granted local merge: ${nr.status} ${nr.code} ${nr.reason} ${nr.publication} [${nr.cleanupModes}] ${ngParents}`);
  // case 3: a grant that is empty or only whitespace is no grant
  for (const words of ['', ' \t  ']) {
    nf = pubFx(`pb-ng3-${words.trim().length}`); nr = ngRun(nf, words);
    expect(p, nr.status === 'stopped' && nr.code === 'policy (stop)' && /is not a GitHub repository/.test(nr.reason) && G(nf.repo, ['rev-parse', 'main']).trim() === nf.def && remoteMain(nf) === nf.def,
      `case 3, a blank grant ${JSON.stringify(words)}: ${nr.code} ${nr.reason}`);
  }
  // case 4: a grant never bypasses pull-request or incompatible
  for (const [what, rules] of [['pull-request', [{type: 'pull_request', parameters: {allowed_merge_methods: ['merge']}}]], ['incompatible', [{type: 'required_linear_history'}]]]) {
    setGh({protected: true, rules});
    nf = pubFx(`pb-ng4-${what === 'pull-request' ? 'pr' : 'inc'}`); nr = ngRun(nf, GRANT);
    expect(p, nr.status === 'stopped' && nr.code === 'policy (stop)' && new RegExp(what).test(nr.reason) && !/is not a GitHub repository/.test(nr.reason)
      && /local-only grant: not used/.test(I.renderIntegrate(nr)) && G(nf.repo, ['rev-parse', 'main']).trim() === nf.def && remoteMain(nf) === nf.def,
      `case 4, a grant with ${what}: ${nr.code} ${nr.reason} ${I.renderIntegrate(nr)}`);
  }
  // case 5: a github.com URL whose policy read fails is not the not-GitHub cause, grant or no grant. The URL forms
  // D1 must match, and the local path no gh repository names. The remote is a local bare through a git wrapper, so the
  // read and the policy lookup happen without network access.
  setGh({missing: true});
  nf = pubFx('pb-ng5');
  G(nf.repo, ['remote', 'set-url', 'origin', 'https://github.com/o/r.git']);
  const ngWrap = join(dir, 'ngwrap'); mkdirSync(ngWrap, {recursive: true});
  // the network commands reach the local bare through an insteadOf rewrite; `remote get-url` is left alone, so
  // repositoryOf still reads the github.com URL (a rewrite of that read would turn the case into the not-GitHub one)
  writeFileSync(join(ngWrap, 'git'), `${SHEBANG}
const {spawnSync} = require('node:child_process');
const a = process.argv.slice(2), net = a.includes('ls-remote') || a.includes('fetch');
const extra = net ? ['-c', ${JSON.stringify(`url.${nf.bare}.insteadOf=https://github.com/o/r.git`)}] : [];
const r = spawnSync(${JSON.stringify(realGit)}, [...extra, ...a], {stdio: 'inherit'});
process.exit(r.status === null ? 1 : r.status);
`); chmodSync(join(ngWrap, 'git'), 0o755);
  expect(p, PB.repositoryOf(nf.repo, 'origin') === 'o/r', `case 5, the https URL: ${PB.repositoryOf(nf.repo, 'origin')}`);
  nr = ngRun(nf, GRANT, {PATH: `${ngWrap}:${process.env.PATH}`});
  expect(p, nr.status === 'stopped' && nr.code === 'policy (stop)' && /unresolved/.test(nr.reason) && !/is not a GitHub repository/.test(nr.reason)
    && /local-only grant: not used/.test(I.renderIntegrate(nr)) && G(nf.repo, ['rev-parse', 'main']).trim() === nf.def && remoteMain(nf) === nf.def,
    `case 5, a github.com URL with a failing read: ${nr.code} ${nr.reason}`);
  nf = pubFx('pb-ng5f');
  const formSeen = ['https://github.com/o/r.git', 'git@github.com:o/r.git', 'ssh://git@github.com/o/r.git'].map(u => { G(nf.repo, ['remote', 'set-url', 'origin', u]); return PB.repositoryOf(nf.repo, 'origin'); });
  expect(p, JSON.stringify(formSeen) === JSON.stringify(['o/r', 'o/r', 'o/r']), `case 5, the github.com URL forms: ${JSON.stringify(formSeen)}`);
  G(nf.repo, ['remote', 'set-url', 'origin', nf.bare]);
  expect(p, PB.repositoryOf(nf.repo, 'origin') === null && PB.githubPolicy(nf.repo, 'origin', 'main').cause === 'not-github',
    `case 5, a local URL no gh names: ${JSON.stringify(PB.githubPolicy(nf.repo, 'origin', 'main'))}`);
  // case 6: a GitHub repository under direct-eligible publishes as today, and the grant is reported unused
  setGh({});
  nf = pubFx('pb-ng6'); nr = ngRun(nf, GRANT);
  expect(p, nr.status === 'integrated' && nr.mode === 'publishing' && nr.publication === 'verified' && remoteMain(nf) === nr.merge && G(nf.repo, ['rev-parse', 'main']).trim() === nr.merge
    && /local-only grant: not used/.test(I.renderIntegrate(nr)), `case 6, a grant with a GitHub repository: ${nr.status} ${nr.code} ${nr.reason} ${nr.publication}`);
  // case 8: two granted changes in a row, then a repeat of the second (D4a keeps the second from stopping default-moved)
  setGh({noRepo: true});
  const nf8 = pubFx('pb-ng8');
  G(nf8.repo, ['fetch', '-q', 'origin']); G(nf8.repo, ['remote', 'set-head', 'origin', 'main']);
  expect(p, QD(nf8.repo).ref === 'refs/remotes/origin/main', `case 8, the qualified default with origin/HEAD set: ${QD(nf8.repo).ref}`);
  const nr1 = ngRun(nf8, GRANT);
  const CS = await kmod('bin/lib/complete-steps.mjs');
  const rec8 = typeof CS.checkedDefaultOf === 'function' ? CS.checkedDefaultOf(nf8.repo, 'refs/remotes/origin/main') : null;
  expect(p, nr1.status === 'integrated' && G(nf8.repo, ['rev-parse', 'main']).trim() === nr1.merge && remoteMain(nf8) === nf8.def && rec8 === nr1.merge,
    `case 8, the first granted change and the checked default: ${nr1.status} ${nr1.code} ${nr1.reason} / checked ${rec8} not ${nr1.merge}`);
  if (typeof CS.checkedDefaultOf === 'function') {
    const nc2 = secondChange(nf8, 'ng-two', rec8);
    const nr2 = ngRun({...nf8, name: nc2.name, completion: nc2.completion}, GRANT);
    expect(p, nr2.status === 'integrated' && G(nf8.repo, ['rev-parse', 'main']).trim() === nr2.merge && remoteMain(nf8) === nf8.def,
      `case 8, the second granted change: ${nr2.status} ${nr2.code} ${nr2.reason}`);
    const nr3 = ngRun({...nf8, name: nc2.name, completion: nc2.completion}, GRANT);
    expect(p, nr3.status === 'already-integrated' && G(nf8.repo, ['rev-parse', 'main']).trim() === nr2.merge, `case 8, the repeat after the merge: ${nr3.status} ${nr3.code} ${nr3.reason}`);
  }
  // cases 7 and 9 through the archived route: a full change.complete fixture on a not-GitHub origin
  const CP = await kmod('bin/lib/complete.mjs'), ACm = await kmod('bin/action.mjs'), realOpenspecCli = realOpenspec();
  if (!(CP && ACm && realOpenspecCli)) { pending.push('the K2 route cases (7, 9): change.complete needs the pinned OpenSpec 1.14.1 runtime'); return p; }
  const DESIGNC = '# Design\n\n## Self-check\nChecked.\n';
  const routeFixture = async nm => {
    const fx = build(nm, {files: {'docs/index.md': `# Index\n\nSee [the proposal](../openspec/changes/${nm}/proposal.md).\n`}, branch: {[`openspec/changes/${nm}/design.md`]: DESIGNC}});
    const bare = join(fx.dir, 'remote.git');
    execFileSync('git', ['clone', '-q', '--bare', fx.repo, bare]);
    G(fx.repo, ['remote', 'add', 'origin', bare]);
    writeFileSync(join(fx.repo, 'AGENTS.md'), '## Repository publication policy\n\nPolicy: balanced\n');
    appendFileSync(join(fx.wt, `openspec/changes/${nm}/ledger.md`), `\n---\n\n${hd(4, 'acceptance', 'change.complete', 'archived', `of: 3\napproved: yes\nrealized: not asked\nlocal-only-grant: asked\n`).replace('NAME', nm)}\n## Accepted\n1. accepted.\n\n## Delivery commit\n${fx.delivery}, entry 3.\n\n## Approval\n"${GRANT}"\n\n## Realized\nnot asked.\n`);
    fx.commit(fx.wt, {}, "test: the owner's yes");
    const s = await completeSession(fx, realOpenspecCli, 'worker'); s.env.OSGK_GH = gh;   // K2 D9 migration: the archived route runs in a worker
    ACm.start({action: 'change.complete', slug: nm, cwd: fx.wt, env: s.env, me: s.me, find: () => ({planner: null, sessions: []})}); await readCard(s, 'change.complete');
    const step = async id => { const a = CP.admitComplete({place: fx.place, name: nm, env: s.env}); return a.ok ? await settle(async () => (await kmod('bin/lib/complete-steps.mjs')).runStep({ad: a, repo: fx.repo, name: nm, step: id, defaultRef: 'main', env: s.env})) : {refused: a.message}; };
    for (const id of ['ready-to-archive', 'resolve-before-archive', 'archive-change', 'links-and-integration-check', 'record-completion']) { const x = await step(id); expect(p, x.ok, `${nm} ${id}: ${x.message ?? x.refused}`); }
    const goArchived = words => { try { return ACm.route({action: 'change.complete', routeName: 'archived', ownerWords: words ?? null, cwd: fx.wt, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), launch: {doReturn: () => ({result: 'delivered'}), startRun: () => ({r: {result: 'refused'}})}}); } catch (e) { return {error: e.message}; } };
    return {...fx, bare, goArchived};
  };
  // case 7: the acceptance entry records local-only-grant: asked, so the route integrates on its first run with no --approval,
  // taking the grant from the entry's quoted owner words (K2 D12a item 1); a re-run makes no second commit
  setGh({noRepo: true});
  const nf7 = await routeFixture('nl-ok');
  let nr7 = nf7.goArchived();
  const made7 = nr7.commit;
  expect(p, made7 && nr7.exit === 0 && nr7.integrate?.status === 'integrated' && G(nf7.repo, ['rev-parse', 'main']).trim() === nr7.integrate?.merge && G(nf7.bare, ['rev-parse', 'refs/heads/main']).trim() === nf7.def
    && new RegExp(`^Osgk-Local-Only-Grant: ${GRANT}$`, 'm').test(G(nf7.repo, ['show', '-s', '--format=%B', nr7.integrate?.merge ?? made7])),
    `case 7, the grant through the archived route: ${nr7.error ?? nr7.output}`);
  // case 9: a dirty primary with a grant and a not-GitHub remote is refused before the completion commit (D4b); the route takes
  // no --approval, the grant is the entry's words
  const nf9 = await routeFixture('nl-dirty');
  const tracked9 = G(nf9.repo, ['ls-files']).trim().split('\n')[0], keep9 = readFileSync(join(nf9.repo, tracked9), 'utf8'), head9 = G(nf9.wt, ['rev-parse', 'HEAD']).trim(), status9 = G(nf9.wt, ['status', '--porcelain']);   // the steps' uncommitted results stand before the route
  writeFileSync(join(nf9.repo, tracked9), keep9 + 'dirt\n');
  const nr9 = nf9.goArchived();
  expect(p, /^primary-dirty \(stop\)/.test(nr9.error ?? '') && G(nf9.wt, ['rev-parse', 'HEAD']).trim() === head9 && G(nf9.repo, ['rev-parse', 'main']).trim() === nf9.def
    && G(nf9.wt, ['status', '--porcelain']) === status9, `case 9, the grant with a dirty primary: ${nr9.error ?? nr9.output}`);
  writeFileSync(join(nf9.repo, tracked9), keep9);
  return p;
});

// ---- 20. Change Review round 1: the default update before the archive (RF5), the test hook (RF8), the rework line token (RF9).
await group(20, 'the default update, the test hook and the rework line token', async () => {
  const p = [], M = await kmod('bin/lib/complete.mjs'), S = await kmod('bin/lib/complete-steps.mjs'), FW = await kmod('bin/lib/framework.mjs'), AC = await kmod('bin/action.mjs'), real = realOpenspec();
  if (!real) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  const env = cleanEnv({OSGK_OPENSPEC_CLI: real}), DESIGN = '# Design\n\n## Self-check\nChecked.\n';
  const step = async (fx, apply) => { const a = M.admitComplete({place: fx.place, name: fx.name, env}); return a.ok ? await S.runStep({ad: a, repo: fx.repo, name: fx.name, step: 'resolve-before-archive', defaultRef: 'main', env, apply}) : {refused: a.message}; };
  // RF5: conflicts that differ only in whitespace are merged once, with the change's side kept
  let fx = build('du-ws', {branch: {'openspec/changes/du-ws/design.md': DESIGN, 'notes.md': 'Hello world\n'}});
  fx.commit(fx.repo, {'notes.md': 'Hello world \n'}, 'the default adds notes.md with a trailing space');
  let r = await step(fx, false);
  expect(p, r.ok && /correction · the one default update before the archive · .*notes\.md differing only in whitespace/.test(r.output) && /--apply/.test(r.output), `the update listed: ${r.message ?? r.output}`);
  r = await step(fx, true);
  const m = G(fx.wt, ['log', '-1', '--format=%P%n%B']);
  expect(p, r.ok && /applied: the default update/.test(r.output) && m.split('\n')[0].split(' ').length === 2 && /^Osgk-Step: resolve-before-archive default-update$/m.test(m) && G(fx.wt, ['show', 'HEAD:notes.md']) === 'Hello world\n', `the update applied, the change's side kept: ${r.message ?? r.output}\n${m}`);
  // RF5: a non-whitespace conflict on another path refuses the update; nothing is merged
  fx = build('du-mix', {branch: {'openspec/changes/du-mix/design.md': DESIGN, 'notes.md': 'Hello world\n', 'x.txt': 'change side\n'}});
  fx.commit(fx.repo, {'notes.md': 'Hello world \n', 'x.txt': 'default side\n'}, 'the default clashes');
  const snap = snapshot(fx.repo); r = await step(fx, true);
  expect(p, r.code === 'default-update-refused' && /x\.txt/.test(r.message) && snapshot(fx.repo) === snap, `a non-whitespace conflict: ${r.message ?? r.output}`);
  // RF8: the test hook appends only sections whose ids start with test.
  const d = join(TMP, 'hook'); mkdirSync(d, {recursive: true}); writeFileSync(join(d, 'framework.md'), readFileSync(join(K, 'framework.md'), 'utf8'));
  const loadWith = text => { const f = join(d, 'append.md'), was = process.env.OSGK_TEST_FRAMEWORK_APPEND; writeFileSync(f, text); process.env.OSGK_TEST_FRAMEWORK_APPEND = f;
    try { return {doc: FW.load(d)}; } catch (e) { return {error: e.message}; } finally { if (was === undefined) delete process.env.OSGK_TEST_FRAMEWORK_APPEND; else process.env.OSGK_TEST_FRAMEWORK_APPEND = was; } };
  const fwText = readFileSync(join(K, 'framework.md'), 'utf8');
  let h = loadWith(FW.testActionSection(fwText));
  expect(p, h.doc && !h.error, `a test. section: ${h.error}`);
  h = loadWith(FW.testActionSection(fwText).replace(`## ${FW.TEST_NOT_BUILT} · `, '## change.complete · '));
  expect(p, /^test-hook \(stop\): .*change\.complete/.test(h.error ?? ''), `a non-test section: ${h.error ?? 'loaded'}`);
  h = loadWith('Some prose with no section.\n');
  expect(p, /^test-hook \(stop\)/.test(h.error ?? ''), `text outside a section: ${h.error ?? 'loaded'}`);
  // RF9: a rework line matches the evidence source as a whole token: "line 1" is not "line 12"
  const w = join(TMP, 'rework-token'), F = join(w, 'openspec/changes/rt');
  mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'tasks.md'), '- [x] 1.1 Done. Proof: here.\n');
  const H = (n, kind, extra) => `entry: ${n}\nkind: ${kind}\nrecord: change-ledger\nchange: rt\naction: x\nroute: ${kind === 'review disposition' ? 'rework' : 'done'}\ndate: 2026-11-24\nsession: s\nsource: SRC\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: s\n${extra}`;
  const ledger = src => [H(1, 'review disposition', 'reach: delivery\ncoverage: bounded\nround: 1\n') + '\n## Lines\n\n### line 1\nof: line 1\n- **Disposition**: accepted\n',
    H(2, 'evidence', 'task: 1.1\noutcome: done\n').replace('SRC', src) + '\n## Claim\nc\n', H(3, 'evidence', 'task: none\noutcome: done\n') + '\n## Claim\nc\n'].join('\n---\n\n');
  writeFileSync(join(F, 'ledger.md'), ledger('x').split('\n---\n\n')[0]); G(w, ['init', '-q']); G(w, ['add', '-A']); G(w, ['-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'the disposition']);
  writeFileSync(join(F, 'ledger.md'), ledger('entry 1 line 12'));
  let t = AC.tasksDoneCheck(w, 'rt');
  expect(p, /^rework-lines-open \(retry-safe\): [\s\S]*entry 1 line 1 /.test(t ?? ''), `"line 12" taken for "line 1": ${t}`);
  writeFileSync(join(F, 'ledger.md'), ledger('entry 1, line 1'));
  t = AC.tasksDoneCheck(w, 'rt');
  expect(p, t === null, `"line 1" as a whole token: ${t}`);
  return p;
});

// K1 D8: change.complete's ready-to-archive step carries a Blocked-if condition for an added large test the plan does not allow
// (the case reads the parsed Blocked-if field, splits it into conditions and matches words inside one condition:
// it shows the condition is a field of the card, not that the wording is right; the live run L1 proves the behaviour).
await group(21, 'ready-to-archive blocks on an added large test the plan does not allow', async () => {
  const p = [], FW = await kmod('bin/lib/framework.mjs');
  const doc = FW.load(K), act = doc.actions.find(a => a.id === 'change.complete'), st = act?.steps.find(s => s.label === 'ready-to-archive');
  if (!st) { p.push('change.complete has no ready-to-archive step'); return p; }
  const conds = st.blocked.split(';').map(c => c.trim()).filter(Boolean);
  expect(p, conds.some(c => /large test/.test(c) && /plan/.test(c) && /(added|adds)/.test(c)), `no Blocked-if condition names an added large test the plan does not allow; conditions: ${conds.length}`);
  return p;
});

// ---- 22–23. K2 design D9: completion in a fresh worker (shape B). Acceptance stays in the planner session; after the yes a
// worker session runs the steps and the archived route. The sessions are fixture session files placed in the primary checkout
// (where `--place` puts the worker), so the cleanup may remove the change's worktree.
const SA = await kmod('bin/lib/session-adapter.mjs');
const D9 = (() => {
  const dir = join(TMP, 'd9'); mkdirSync(dir, {recursive: true});
  const ghState = join(dir, 'gh.json'), gh = join(dir, 'gh');
  writeFileSync(gh, `${SHEBANG}
const s = JSON.parse(require('fs').readFileSync(${JSON.stringify(ghState)}, 'utf8')), a = process.argv.slice(2);
if (a[0] === 'repo' && a[1] === 'view') { if (s.noRepo) { console.error('gh: not a repository'); process.exit(1); } console.log('o/r'); process.exit(0); }
const ep = a[a.length - 1], out = b => { console.log(JSON.stringify(b)); process.exit(0); };
if (ep === '/repos/o/r') out({full_name: 'o/r', default_branch: 'main', allow_merge_commit: true, delete_branch_on_merge: false});
if (ep.startsWith('/repos/o/r/rules/branches/')) out([]);
if (ep.endsWith('/protection')) out({});
if (ep.startsWith('/repos/o/r/branches/')) out({name: 'main', protected: false});
console.error('gh: unknown (HTTP 404)'); process.exit(1);
`); chmodSync(gh, 0o755);
  const setGh = st => writeFileSync(ghState, JSON.stringify(st));
  const DESIGN = '# Design\n\n## Self-check\nChecked.\n';
  // K2 D12: the entry records the local-only grant as asked unless `grant` is false
  const yes = (nm, n, delivery, grant = true, words = 'yes.') => `\n---\n\n${hd(n, 'acceptance', 'change.complete', 'archived', `of: 3\napproved: yes\nrealized: not asked\n${grant ? 'local-only-grant: asked\n' : ''}`).replace('NAME', nm)}\n## Accepted\n1. accepted.\n\n## Delivery commit\n${delivery}, entry 3.\n\n## Approval\n${words}\n\n## Realized\nnot asked.\n`;
  // remote: 'none' (local-only), 'github' or 'other' (a bare origin no gh names); head: set origin/HEAD
  const fixture = (nm, {remote = 'none', head = false} = {}) => {
    const fx = build(nm, {files: {'docs/index.md': `# Index\n\nSee [the proposal](../openspec/changes/${nm}/proposal.md).\n`}, branch: {[`openspec/changes/${nm}/design.md`]: DESIGN}});
    if (remote !== 'none') {
      fx.bare = join(fx.dir, 'remote.git'); execFileSync('git', ['clone', '-q', '--bare', fx.repo, fx.bare]); G(fx.repo, ['remote', 'add', 'origin', fx.bare]);
      writeFileSync(join(fx.repo, 'AGENTS.md'), '## Repository publication policy\n\nPolicy: balanced\n');
      if (head) { G(fx.repo, ['fetch', '-q', 'origin']); G(fx.repo, ['remote', 'set-head', 'origin', 'main']); }
    }
    return fx;
  };
  // A second change in the same repository, from the local main, carried to delivery passed (2b.1a).
  const addChange = (fx, nm) => {
    const wt = join(fx.repo, '.osgk-worktrees', nm), C = `openspec/changes/${nm}`;
    G(fx.repo, ['worktree', 'add', '-q', '-b', `change/${nm}`, wt, 'main']);
    fx.commit(wt, {[`${C}/proposal.md`]: '## Why\nBecause we need to test the archive rehearsal properly here.\n\n## What Changes\n- Alpha changes.\n', [`${C}/tasks.md`]: '- [x] 1.1 Done. Proof: here.\n', [`${C}/specs/alpha/spec.md`]: DELTA(' Again.'), [`${C}/ledger.md`]: ORIGIN(nm) + EVID(nm, 2)});
    const delivery = fx.commit(wt, {[`c-${nm}.txt`]: 'c\n', [`${C}/design.md`]: DESIGN}, tr('change.execute', 'tasks done', nm));
    appendFileSync(join(wt, C, 'ledger.md'), PASSED(nm, 3, delivery)); fx.commit(wt, {}, tr('review.delivery', 'delivery passed', nm));
    return {...fx, name: nm, wt, delivery, place: {primary: fx.repo, top: wt, branch: `change/${nm}`}};
  };
  const accept = (fx, {grant = true, words} = {}) => { const L = `openspec/changes/${fx.name}/ledger.md`; appendFileSync(join(fx.wt, L), yes(fx.name, 4, fx.delivery, grant, words)); G(fx.wt, ['add', '--', L]); G(fx.wt, ['commit', '-qm', "test: the owner's yes"]); };
  let made = 0;
  // A session of `profile` for the change, placed in the primary checkout (both the planner and the completion worker run there)
  const session = (fx, profile, {gh: ghBin = gh} = {}) => {
    const ref = `d9-${profile}-${++made}`, file = fixtureSession(join(dir, `s-${made}`), {cwd: fx.repo, reference: ref, states: [{label: {mode: 'GOVERNED', target: `change ${fx.name}`, action: 'change.complete'}, profile}]});
    const env = cleanEnv({OSGK_OPENSPEC_CLI: realOpenspec(), PI_SESSION_ID: ref, PI_SESSION_FILE: file, TMPDIR: join(TMP, 'labelled-tmp'), OSGK_GH: ghBin});
    const rd = SA.requestDir(ref, env); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/1\n');
    return {env, ref, profile, me: SA.caller(env)};
  };
  // K2 D12a item 2: the grant-not-asked recovery: a new acceptance entry recording the grant, drafted in the archived ledger
  const regrant = (fx, words) => {
    const lp = G(fx.wt, ['ls-files', '--', 'openspec/changes/archive']).split('\n').find(x => x.endsWith('/ledger.md'));
    const nx = Math.max(...[...readFileSync(join(fx.wt, lp), 'utf8').matchAll(/^entry: (\d+)$/gm)].map(m => Number(m[1]))) + 1;
    appendFileSync(join(fx.wt, lp), yes(fx.name, nx, fx.delivery, true, `"${words}"`)); return {lp, nx};
  };
  return {setGh, gh, fixture, addChange, accept, session, yes, regrant, DESIGN};
})();
// the latest lookup made is the one the scenario uses; --step takes it too (2b.6: the draft override reads the planner sessions)
let d9current;
const d9find = (fx, list) => d9current = () => ({planner: list.find(s => s.profile === 'planner' && s.state !== 'closed')?.ref ?? null,
  sessions: list.map(s => ({reference: s.ref, profile: s.profile, state: s.state ?? 'idle', label: {target: `change ${fx.name}`, action: 'change.complete'}}))});
const d9launch = {doReturn: () => ({result: 'delivered'}), startRun: () => ({r: {result: 'refused'}}), close: () => ({ok: true})};
const d9 = {
  start: async (AC, fx, s, find) => { try { AC.start({action: 'change.complete', slug: fx.name, cwd: fx.wt, env: s.env, me: s.me, find}); await readCard(s, 'change.complete');
    const D = await kmod('bin/lib/delivery.mjs'), dir = SA.requestDir(s.me.reference, s.env); return {output: readFileSync(join(dir, D.newestCard(dir)), 'utf8')}; } catch (e) { return {error: e.message}; } },
  step: async (AC, fx, s, id) => { const one = async () => { try { return await AC.stepCommand({action: 'change.complete', rest: [fx.name, '--step', id], si: 1, env: s.env, cwd: fx.wt, me: s.me, ...(d9current ? {find: d9current} : {})}); } catch (e) { return {error: e.message}; } };
    return settle(one); },
  route: (AC, fx, s, name, find, words = null) => { try { return AC.route({action: 'change.complete', routeName: name, ownerWords: words, cwd: fx.wt, env: s.env, me: s.me, find, launch: d9launch}); } catch (e) { return {error: e.message}; } },
  steps: async (AC, fx, s, ids = ['ready-to-archive', 'resolve-before-archive', 'archive-change', 'links-and-integration-check', 'record-completion']) => {
    const bad = []; for (const id of ids) { const x = await d9.step(AC, fx, s, id); if (x.error || x.exit) bad.push(`${id}: ${x.error ?? x.out}`); } return bad; },
};
const msgOf = (repo, c) => c ? G(repo, ['show', '-s', '--format=%B', c]) : '';

await group(22, 'D9: completion in a fresh worker: the planner keeps acceptance, the worker runs the steps and the route', async () => {
  const p = [], AC = await kmod('bin/action.mjs'), SO = await kmod('bin/lib/session-ops.mjs');
  process.env.OSGK_GH = D9.gh;
  if (!realOpenspec()) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  // ---- a local-only fixture: the planner session's refusals, the worker's admission, not accepted, a guard that blocks
  D9.setGh({noRepo: true});
  let fx = D9.fixture('d9-local'); const P = D9.session(fx, 'planner'), W = D9.session(fx, 'worker');
  let find = d9find(fx, [P, W]);
  let r = await d9.start(AC, fx, P, find);
  expect(p, r.output && /start the completion worker: \.\/osgk session start --profile worker --target "change d9-local" --action change\.complete --place \S+ --covered-by "change\.complete owner-acceptance yes"/.test(r.output), `the planner's start names the hand-on: ${r.error ?? r.output?.slice(-600)}`);
  const snap0 = snapshot(fx.repo);
  r = await d9.step(AC, fx, P, 'ready-to-archive');
  expect(p, /^completion-in-worker \(stop\)/.test(r.error ?? '') && snapshot(fx.repo) === snap0, `a planner --step before the yes: ${r.error ?? r.out}`);
  r = d9.route(AC, fx, P, 'archived', find);
  expect(p, /^completion-in-worker \(stop\)/.test(r.error ?? '') && snapshot(fx.repo) === snap0, `a planner --route archived before the yes: ${r.error ?? r.output}`);
  r = await d9.start(AC, fx, W, find);
  expect(p, /^no-acceptance \(retry-safe\): .*worker/.test(r.error ?? ''), `a worker start before the yes: ${r.error ?? r.output?.slice(-300)}`);
  D9.accept(fx);
  const snap1 = snapshot(fx.repo);
  r = await d9.step(AC, fx, P, 'ready-to-archive');
  expect(p, /^completion-in-worker \(stop\)/.test(r.error ?? '') && snapshot(fx.repo) === snap1, `a planner --step after the yes: ${r.error ?? r.out}`);
  r = d9.route(AC, fx, P, 'archived', find);
  expect(p, /^completion-in-worker \(stop\)/.test(r.error ?? '') && snapshot(fx.repo) === snap1, `a planner --route archived after the yes: ${r.error ?? r.output}`);
  r = await d9.start(AC, fx, W, find);
  expect(p, r.output && /acceptance stop skipped in this worker session/.test(r.output) && /next: \.\/osgk change\.complete d9-local --step ready-to-archive/.test(r.output), `a worker start after the yes skips the acceptance stop: ${r.error ?? r.output?.slice(-600)}`);
  r = d9.route(AC, fx, W, 'not accepted', find);
  expect(p, /^planner-only \(stop\)/.test(r.error ?? '') && snapshot(fx.repo) === snap1, `a worker takes not accepted: ${r.error ?? r.output}`);
  let bad = await d9.steps(AC, fx, W);
  expect(p, !bad.length, `the worker's steps: ${bad.join(' | ')}`);
  // a guard that blocks in the worker: follow-up-open, then the blocked route; the planner re-enters and hands on to a new worker
  const FID = '2026-11-26-d9-fu'; commitIdeas(fx.repo, {[`follow-ups/${FID}.md`]: FU(FID, fx.name, 'open')});
  r = d9.route(AC, fx, W, 'archived', find);
  expect(p, /^follow-up-open \(stop\)/.test(r.error ?? ''), `the guard blocks in the worker: ${r.error ?? r.output?.slice(-300)}`);
  { const lp = join(fx.wt, (await kmod('bin/lib/complete-steps.mjs')).ledgerPath(fx.wt, fx.name)); appendFileSync(lp, BLOCKER(fx.name, Math.max(...[...readFileSync(lp, 'utf8').matchAll(/^entry: (\d+)$/gm)].map(m => Number(m[1]))) + 1)); }
  r = d9.route(AC, fx, W, 'blocked', find);
  expect(p, r.commit && /\nOsgk-Route: blocked\n/.test(msgOf(fx.wt, r.commit)) && /^Osgk-Session: worker d9-worker-/m.test(msgOf(fx.wt, r.commit)), `the worker's blocked route: ${r.error ?? r.output?.slice(-400)}`);
  const W2 = D9.session(fx, 'worker'); find = d9find(fx, [P, {...W, state: 'closed'}, W2]);
  r = await d9.start(AC, fx, P, find);
  expect(p, r.output && !r.error, `the planner re-enters after the blocked route: ${r.error ?? ''}`);
  r = await d9.start(AC, fx, W2, find);
  expect(p, r.output && /acceptance stop skipped/.test(r.output), `a new worker after the planner's re-entry: ${r.error ?? r.output?.slice(-300)}`);

  // ---- the full path on a GitHub fixture: the planner's yes and follow-up answers, the worker's steps and route, the cleanup
  D9.setGh({});
  fx = D9.fixture('d9-gh', {remote: 'github'});
  const P0 = D9.session(fx, 'planner'), P1 = D9.session(fx, 'planner'), W3 = D9.session(fx, 'worker');
  // two follow-ups for the change: one answered by a replaced planner session, one by the current planner at acceptance
  const F1 = '2026-11-26-d9-a', F2 = '2026-11-26-d9-b'; commitIdeas(fx.repo, {[`follow-ups/${F1}.md`]: FU(F1, fx.name, 'open'), [`follow-ups/${F2}.md`]: FU(F2, fx.name, 'open')});
  const answer = (s, id) => nodeRun('bin/follow-up.mjs', ['done', id, '--by', `change ${fx.name}`, '--ref', 'entry 4', '--repo', fx.wt], {env: {...s.env, PI_SESSION_ID: s.ref}, cwd: fx.wt});
  let a = answer(P0, F1); expect(p, a.status === 0, `the replaced planner's answer: ${a.err}`);
  a = answer(P1, F2); expect(p, a.status === 0, `the planner's answer at acceptance: ${a.err}`);
  D9.accept(fx);
  find = d9find(fx, [{...P0, state: 'closed'}, P1, W3]);
  r = await d9.start(AC, fx, W3, find); expect(p, r.output, `the GitHub worker's start: ${r.error}`);
  bad = await d9.steps(AC, fx, W3); expect(p, !bad.length, `the GitHub worker's steps: ${bad.join(' | ')}`);
  // task 2.4: a draft written under another session id for this change is committed too; one changed on ideas since it was copied is listed, not committed
  const F3 = '2026-11-26-d9-c', F4 = '2026-11-26-d9-d'; commitIdeas(fx.repo, {[`follow-ups/${F3}.md`]: FU(F3, fx.name, 'open'), [`follow-ups/${F4}.md`]: FU(F4, fx.name, 'open')});
  const stranger = id => nodeRun('bin/follow-up.mjs', ['done', id, '--by', `change ${fx.name}`, '--ref', 'entry 4', '--repo', fx.wt], {env: {...W3.env, PI_SESSION_ID: 'stranger-session'}, cwd: fx.wt});
  a = stranger(F3); expect(p, a.status === 0, `a stranger session's answer: ${a.err}`);
  a = stranger(F4); expect(p, a.status === 0, `a stranger session's second answer: ${a.err}`);
  commitIdeas(fx.repo, {[`follow-ups/${F4}.md`]: FU(F4, fx.name, 'open').replace('summary: ', 'summary: edited later; ')});
  // task 9.2: a matching follow-up draft written in the primary checkout is committed with the route; one that cannot be committed is a warning
  const F5 = '2026-11-26-d9-e', F6 = '2026-11-26-d9-f';
  mkdirSync(join(fx.repo, 'follow-ups'), {recursive: true});
  writeFileSync(join(fx.repo, `follow-ups/${F5}.md`), FU(F5, fx.name, 'done'));
  writeFileSync(join(fx.repo, `follow-ups/${F6}.md`), FU(F6, fx.name, 'done') + '\nentry: 99\nkind: broken\n');
  r = d9.route(AC, fx, W3, 'archived', find);
  const m3 = msgOf(fx.repo, r.commit);
  // change fewer-mechanical-steps, decision 2: each commit the route made is reported with its full id, its branch and the paths Git shows
  { const pairs = [...(r.output ?? '').matchAll(/^commit: ([0-9a-f]{40}) on (\S+)\npaths: (.*)$/gm)];
    expect(p, pairs.some(m => m[1] === r.commit && m[2] === 'change/d9-gh') && pairs.some(m => m[2] === 'ideas') && pairs.length === 2 && pairs.every(m => m[3] === G(fx.repo, ['show', '--no-renames', '--name-only', '--format=', m[1]]).trim().split('\n').join(', ')) && (r.output ?? '').trim().split('\n').slice(-4).join('\n') === pairs.map(m => m[0]).join('\n'), `the archived route's commit lines: ${(r.output ?? '').slice(-500)}`); }
  expect(p, r.commit && r.exit === 0 && r.integrate?.status === 'integrated' && G(fx.bare, ['rev-parse', 'refs/heads/main']).trim() === G(fx.repo, ['rev-parse', 'main']).trim(), `the GitHub full path: ${r.error ?? r.output?.slice(-900)}`);
  expect(p, new RegExp(`^Osgk-Session: worker ${W3.ref}$`, 'm').test(m3) && !/^Osgk-Session: planner/m.test(m3), `the route commit names the worker: ${m3}`);
  const ideasFu = id => Gsoft(fx.repo, ['show', `ideas:follow-ups/${id}.md`]) ?? '';
  expect(p, /^status: done$/m.test(ideasFu(F2)), `the planner's follow-up answer at acceptance, committed by the worker's route: ${ideasFu(F2).slice(0, 300)} ${r.output?.match(/^ideas: .*$/m)?.[0]}`);
  expect(p, /^status: done$/m.test(ideasFu(F1)), `the replaced planner's follow-up answer, committed by the worker's route: ${ideasFu(F1).slice(0, 300)}`);
  expect(p, /^status: done$/m.test(ideasFu(F3)), `task 2.4: the stranger session's draft is committed on ideas: ${ideasFu(F3).slice(0, 200)} ${r.output?.match(/^ideas: .*$/m)?.[0]}`);
  expect(p, !/^status: done$/m.test(ideasFu(F4)) && new RegExp(`^warning: follow-up draft ${F4} not committed: .*changed on ideas`, 'm').test(r.output ?? ''), `task 2.4: a draft changed on ideas is listed as not committed and the route still commits: ${r.output?.match(/^warning: .*$/gm)?.join(' / ')}`);
  expect(p, /^status: done$/m.test(ideasFu(F5)), `task 9.2: the primary checkout's matching draft is committed on ideas: ${ideasFu(F5).slice(0, 200)} ${r.output?.match(/^ideas: .*$/m)?.[0]}`);
  expect(p, !ideasFu(F6) && new RegExp(`^warning: follow-up draft ${F6} not committed: `, 'm').test(r.output ?? ''), `task 9.2: a matching draft that cannot be committed is a warning: ${r.output?.match(/^warning: .*$/gm)?.join(' / ')}`);
  // the follow-up answer drafts stay in the worktree after the ideas commit, so cleanup keeps it (before D9 too; recorded for the planner)
  // 2b.6 (2b.5 Finding 8): the committed follow-up answer drafts no longer keep the worktree: cleanup removes it
  // task 2.4: only the uncommitted draft of F4 keeps the worktree, and cleanup names it
  expect(p, existsSync(fx.wt) && new RegExp(`^remains: kept by cleanup: change/d9-gh \\(kept: it holds a draft not committed on ideas: follow-ups/${F4}\\.md\\)\\.$`, 'm').test(r.output ?? '') && /^the planner session d9-planner-\d+: recommendation: close it/m.test(r.output ?? ''), `the cleanup keeps the worktree only for the F4 draft, and the report names the planner: ${existsSync(fx.wt)} ${r.output?.slice(-700)}`);

  // ---- not GitHub, fresh workers: one stops after the archive, a fresh one resumes, stops at the policy, and a third carries the grant
  D9.setGh({noRepo: true});
  fx = D9.fixture('d9-ng', {remote: 'other'});
  const P2 = D9.session(fx, 'planner'), W4 = D9.session(fx, 'worker'); D9.accept(fx, {grant: false});   // K2 D12a: no recorded grant, so the policy stops
  find = d9find(fx, [P2, W4]);
  r = await d9.start(AC, fx, W4, find); bad = await d9.steps(AC, fx, W4, ['ready-to-archive', 'resolve-before-archive', 'archive-change']);
  expect(p, r.output && !bad.length, `the first worker up to the archive: ${r.error ?? ''} ${bad.join(' | ')}`);
  const W5 = D9.session(fx, 'worker'); find = d9find(fx, [P2, {...W4, state: 'closed'}, W5]);
  r = await d9.start(AC, fx, W5, find);
  expect(p, r.output && /archived at openspec\/changes\/archive\//.test(r.output) && /acceptance stop skipped/.test(r.output), `a fresh worker after the archive (archived own-branch admission): ${r.error ?? (r.output ?? '').split('\n').filter(l => /archive|acceptance stop|^next:/i.test(l)).slice(0, 8).join(' / ')}`);
  bad = await d9.steps(AC, fx, W5, ['links-and-integration-check', 'record-completion']); expect(p, !bad.length, `the fresh worker's steps: ${bad.join(' | ')}`);
  r = d9.route(AC, fx, W5, 'archived', find); const made5 = r.commit;
  expect(p, made5 && r.exit === 1 && /integration stopped \(policy/.test(r.output ?? '') && /is not a GitHub repository/.test(r.output ?? ''), `the not-GitHub stop in the worker: ${r.error ?? r.output?.slice(-500)}`);
  const WORDS = 'yes, merge it locally and push nothing';
  const W6 = D9.session(fx, 'worker'); find = d9find(fx, [P2, {...W4, state: 'closed'}, {...W5, state: 'closed'}, W6]);
  r = await d9.start(AC, fx, W6, find); expect(p, r.output, `the fresh worker for the grant: ${r.error}`);
  D9.regrant(fx, WORDS);   // K2 D12a item 2: the recovery entry; the route commits it and takes the words from it
  r = d9.route(AC, fx, W6, 'archived', find);
  expect(p, !r.commit && r.exit === 0 && r.integrate?.status === 'integrated' && new RegExp(`^Osgk-Local-Only-Grant: ${WORDS}$`, 'm').test(msgOf(fx.repo, r.integrate?.merge)) && G(fx.bare, ['rev-parse', 'refs/heads/main']).trim() === fx.def,
    `the fresh worker's grant, the trailer the owner's words: ${r.error ?? r.output?.slice(-600)}`);
  expect(p, !existsSync(fx.wt) && /^remains: nothing kept by cleanup\.$/m.test(r.output ?? ''), `2b.5 Finding 8: the worktree is removed after the granted integration (no follow-up drafts): ${existsSync(fx.wt)} ${r.output?.match(/^remains: .*$/m)?.[0]}`);

  // ---- the launch act: the owner's acceptance yes covers the completion worker, which starts with no further yes (K2 D11)
  expect(p, /owner's yes at `change\.complete`'s acceptance/i.test(SO.LAUNCH_ACTS) && /completion worker/.test(SO.LAUNCH_ACTS) && !/always-ask/.test(SO.LAUNCH_ACTS), `LAUNCH_ACTS has no row for the completion worker, or names always-ask:\n${SO.LAUNCH_ACTS}`);
  const cov = SO.launchDecision({coveredBy: 'change.complete owner-acceptance yes'});
  expect(p, cov.start, `the launch decision: ${JSON.stringify(cov)}`);
  return p;
});

// ---- 23. Route A's grant re-run (K2 D4; Plan Review round 5 Finding 2): two changes on one not-GitHub origin with origin/HEAD set,
// each through the archived route in a worker session; since K2 D12a the acceptance entry's grant integrates on the first run.
await group(23, 'two granted changes in a row through the archived route, origin/HEAD set (D4, round 5 Finding 2)', async () => {
  const p = [], AC = await kmod('bin/action.mjs');
  if (!realOpenspec()) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  process.env.OSGK_GH = D9.gh; D9.setGh({noRepo: true});
  const f1 = D9.fixture('ra-one', {remote: 'other', head: true}), WORDS = 'yes, integrate locally';
  const through = async (fx, what) => {
    const P = D9.session(fx, 'planner'), W = D9.session(fx, 'worker'), find = d9find(fx, [P, W]);
    D9.accept(fx, {words: `"${WORDS}"`});
    const st = await d9.start(AC, fx, W, find), bad = await d9.steps(AC, fx, W);
    expect(p, st.output && !bad.length, `${what}: the start and steps: ${st.error ?? ''} ${bad.join(' | ')}`);
    // K2 D12a: the entry records the grant, so the first run integrates with the entry's words, and no --approval
    const go = d9.route(AC, fx, W, 'archived', find);
    expect(p, go.exit === 0 && new RegExp(`^Osgk-Local-Only-Grant: ${WORDS}$`, 'm').test(msgOf(fx.repo, go.integrate?.merge)) && go.integrate?.status === 'integrated' && G(fx.repo, ['rev-parse', 'main']).trim() === go.integrate?.merge && G(fx.bare, ['rev-parse', 'refs/heads/main']).trim() === f1.def,
      `${what}: the grant re-run: ${go.error ?? go.output?.slice(-500)}`);
    return go;
  };
  await through(f1, 'the first change');
  await through(D9.addChange(f1, 'ra-two'), 'the second change');
  return p;
});

// ---- 24. 2b.6: the corrections of 2b.5's review (Findings 1, 2, 5, 6, 7, 12; Finding 8 is in group 22).
await group(24, '2b.5 corrections: the worker entry, the re-run next line, D1 test, draft override, --step and start admission, hand-on', async () => {
  const p = [], AC = await kmod('bin/action.mjs'), SO = await kmod('bin/lib/session-ops.mjs'), CD = await kmod('bin/lib/completion-default.mjs'), SE = await kmod('bin/session.mjs');
  if (!realOpenspec()) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  process.env.OSGK_GH = D9.gh; D9.setGh({noRepo: true});
  const F = readFileSync(join(K, 'framework.md'), 'utf8'), hand = F.split('\n').find(l => /\*\*After the yes: the completion worker\.\*\*/.test(l)) ?? '';
  // Finding 1: the worker's packet enters the action from the worktree; the run block says where to run and to return, never ask
  let fx = D9.fixture('c24-one'); const P = D9.session(fx, 'planner'), W = D9.session(fx, 'worker'); let find = d9find(fx, [P, W]);
  const pkt = SO.composePacket('start', {from: 'x', target: `change ${fx.name}`, action: 'change.complete', repo: fx.repo, place: fx.repo});
  expect(p, new RegExp(`^enter the action: cd ${fx.wt.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')} && \\./osgk change\\.complete ${fx.name}$`, 'm').test(pkt) && !/osgk rule change\.complete/.test(pkt), `F1: the worker's packet enters the action from the change's worktree:\n${pkt}`);
  // Finding 7: a session start of the completion worker before the yes is refused on the acceptance entry
  const sc = SE.startChecks(['--profile', 'worker', '--target', `change ${fx.name}`, '--action', 'change.complete', '--place', fx.repo, '--covered-by', 'change.complete owner-acceptance yes'], {env: P.env, cwd: fx.repo});
  expect(p, (sc.problems ?? []).some(x => x.code === 'no-acceptance'), `F7: the worker start before the yes: ${JSON.stringify((sc.problems ?? []).map(x => x.code))}`);
  // Finding 7: --step in a worker before the yes is refused
  let r = await d9.step(AC, fx, W, 'ready-to-archive');
  expect(p, /^no-acceptance \(retry-safe\)/.test(r.error ?? ''), `F7: a worker --step before the yes: ${r.error ?? r.out?.slice(0, 200)}`);
  D9.accept(fx);
  const sc2 = SE.startChecks(['--profile', 'worker', '--target', `change ${fx.name}`, '--action', 'change.complete', '--place', fx.repo, '--covered-by', 'change.complete owner-acceptance yes'], {env: P.env, cwd: fx.repo});
  expect(p, !(sc2.problems ?? []).some(x => x.code === 'no-acceptance'), `F7: the worker start after the yes: ${JSON.stringify((sc2.problems ?? []).map(x => x.code))}`);
  // task 7.1 case (d), as the task writes it: after a correction and a passing review of a new delivery (acceptance-invalidated: none), the carry
  // is made and the completion worker's start (bin/session.mjs) is admitted for that delivery
  { const CS = await kmod('bin/lib/complete-steps.mjs'), D2 = 'c'.repeat(40), L = join(fx.wt, `openspec/changes/${fx.name}/ledger.md`);
    appendFileSync(L, `\n---\n\n${hd(5, 'review disposition', 'review.dispose', 'rework', 'of: review 3\noutcome: accepted\n').replace('NAME', fx.name)}\n## Lines\n`);
    appendFileSync(L, PASSED(fx.name, 6, D2).replace('result: pass\nof: 2\n', 'result: pass\nof: 2\nacceptance-invalidated: none\n'));
    const before = !CS.acceptedYes(fx.wt, fx.name, D2), c = CS.carryAcceptance({wt: fx.wt, name: fx.name, delivery: D2});
    const sc3 = SE.startChecks(['--profile', 'worker', '--target', `change ${fx.name}`, '--action', 'change.complete', '--place', fx.repo, '--covered-by', 'change.complete owner-acceptance yes'], {env: P.env, cwd: fx.repo});
    expect(p, before && c && c.carried === 7 && CS.acceptedYes(fx.wt, fx.name, D2) && !(sc3.problems ?? []).some(x => x.code === 'no-acceptance'), `carry (d): the worker start after the carry: ${JSON.stringify(c)} ${JSON.stringify((sc3.problems ?? []).map(x => x.code))}`); }
  // Finding 7: a worker labelled for another action or change is refused --step
  const Wx = D9.session(fx, 'worker'); { const sf = Wx.env.PI_SESSION_FILE, t = readFileSync(sf, 'utf8'); writeFileSync(sf, t.replace(/"action":"change\.complete"/g, '"action":"execute.worker"')); }
  r = await d9.step(AC, fx, Wx, 'ready-to-archive');
  expect(p, /^completion-in-worker \(stop\).*label/.test(r.error ?? ''), `F7: a worker labelled execute.worker runs --step: ${r.error ?? r.out?.slice(0, 200)}`);
  r = await d9.start(AC, fx, W, find);
  expect(p, r.output && r.output.includes(`run from ${fx.wt}`) && /osgk session return/.test(r.output) && /never ask the owner/.test(r.output), `F1: the worker's run block names where to run and the return: ${r.error ?? r.output?.slice(-500)}`);
  expect(p, !/this session never runs them/.test(hand) && /the planner session never runs them/.test(hand), `F1: the hand-on text cannot be read by the worker as its own refusal: ${hand.slice(0, 200)}`);
  // Finding 12: the hand-on text names the relay's commands
  expect(p, /osgk session send/.test(hand) && /--task-file <file> --task-by owner/.test(hand) && /outside the primary checkout/.test(hand) && /the route takes no `--approval`/.test(hand), `F12: the hand-on names session send, --task-file … --task-by owner outside the primary checkout, and the route takes no --approval (K2 D12a): ${hand.slice(-700)}`);
  // Finding 6: a draft by a session that is not this change's planner (nor the step's own) does not override the committed open follow-up
  const FID = '2026-11-26-c24-fu'; commitIdeas(fx.repo, {[`follow-ups/${FID}.md`]: FU(FID, fx.name, 'open')});
  const by = ref => nodeRun('bin/follow-up.mjs', ['done', FID, '--by', `change ${fx.name}`, '--ref', 'entry 4', '--repo', fx.wt], {env: {...W.env, PI_SESSION_ID: ref}, cwd: fx.wt});
  let a = by('stranger-1'); expect(p, a.status === 0, `F6: the stranger's draft: ${a.err}`);
  r = await settle(() => AC.stepCommand({action: 'change.complete', rest: [fx.name, '--step', 'ready-to-archive'], si: 1, env: W.env, cwd: fx.wt, me: W.me, find}).catch(e => ({error: e.message})));
  expect(p, /\| no open follow-up for the change \| fail \| 2026-11-26-c24-fu \|/.test(r.out ?? ''), `F6: a stranger's draft overrides the open follow-up: ${(r.error ?? r.out ?? '').split('\n').find(l => /open follow-up/.test(l))}`);
  rmSync(join(fx.wt, 'follow-ups', `${FID}.md`)); a = by(P.ref); expect(p, a.status === 0, `F6: the planner's draft: ${a.err}`);
  r = await settle(() => AC.stepCommand({action: 'change.complete', rest: [fx.name, '--step', 'ready-to-archive'], si: 1, env: W.env, cwd: fx.wt, me: W.me, find}).catch(e => ({error: e.message})));
  expect(p, /\| no open follow-up for the change \| pass \| none \|/.test(r.out ?? ''), `F6: the planner's draft counts: ${(r.error ?? r.out ?? '').split('\n').find(l => /open follow-up/.test(l))}`);
  // Finding 5: D1's full test: a github.com URL that repositoryOf does not parse, with gh naming nothing, keeps the qualified default
  fx = D9.fixture('c24-five', {remote: 'other', head: true}); G(fx.repo, ['remote', 'set-url', 'origin', 'https://user@github.com/o/r.git']);
  const cd = CD.completionDefault(fx.repo);
  expect(p, cd.ref === 'refs/remotes/origin/main', `F5: a github.com URL keeps the qualified default: ${JSON.stringify(cd)}`);
  G(fx.repo, ['remote', 'set-url', 'origin', fx.bare]);
  expect(p, CD.completionDefault(fx.repo).ref === 'refs/heads/main', `F5: a not-GitHub URL takes the local default: ${JSON.stringify(CD.completionDefault(fx.repo))}`);
  // Finding 2: after the completion commit, a fresh worker's next line is the route re-run, not the links step
  fx = D9.fixture('c24-two', {remote: 'other'});
  const P2 = D9.session(fx, 'planner'), W2 = D9.session(fx, 'worker'); D9.accept(fx, {grant: false}); find = d9find(fx, [P2, W2]);
  r = await d9.start(AC, fx, W2, find); const bad = await d9.steps(AC, fx, W2);
  const stop = d9.route(AC, fx, W2, 'archived', find);
  expect(p, r.output && !bad.length && stop.commit && stop.exit === 1, `F2: the first worker to the policy stop: ${bad.join(' | ')} ${stop.error ?? ''}`);
  const W3 = D9.session(fx, 'worker'); find = d9find(fx, [P2, {...W2, state: 'closed'}, W3]);
  r = await d9.start(AC, fx, W3, find);
  const nx = (r.output ?? '').split('\n').filter(l => /^next: /.test(l));
  expect(p, nx.some(l => l.startsWith(`next: ./osgk change.complete ${fx.name} --route archived`)) && !nx.some(l => /--step links-and-integration-check/.test(l)), `F2: the fresh worker's next line after the completion commit: ${r.error ?? nx.join(' / ')}`);
  return p;
});

// ---- 25. 2b.8: the defects of 2b.7's quick completion check. A fresh worker after the completion commit re-ran --step
// links-and-integration-check and --step record-completion, and the route made a second completion commit (defect 1); the
// worker closed itself after its return (defect 2).
await group(25, '2b.7 defects: the steps refuse after the completion commit; the worker never closes itself', async () => {
  const p = [], AC = await kmod('bin/action.mjs');
  if (!realOpenspec()) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  process.env.OSGK_GH = D9.gh; D9.setGh({noRepo: true});
  const fx = D9.fixture('c25-ng', {remote: 'other'}), WORDS = 'I grant the local-only integration: merge into local main and push nothing.';
  const P = D9.session(fx, 'planner'), W1 = D9.session(fx, 'worker'); D9.accept(fx, {grant: false}); let find = d9find(fx, [P, W1]);
  let r = await d9.start(AC, fx, W1, find); const bad = await d9.steps(AC, fx, W1);
  const stop = d9.route(AC, fx, W1, 'archived', find), made = stop.commit;
  expect(p, r.output && !bad.length && made && stop.exit === 1 && /integration stopped \(policy/.test(stop.output ?? ''), `the first worker to the not-GitHub stop: ${bad.join(' | ')} ${stop.error ?? stop.output?.slice(-300)}`);
  // defect 2: the run block says the worker never closes itself and waits after its return
  const F = readFileSync(join(K, 'framework.md'), 'utf8'), hand = F.split('\n').find(l => /\*\*After the yes: the completion worker\.\*\*/.test(l)) ?? '';
  expect(p, /never closes itself/.test(r.output ?? '') && /after osgk session return, wait for the planner's answer or close/.test(r.output ?? ''), `defect 2: the run block: ${(r.output ?? '').split('\n').filter(l => /session return|close/.test(l)).join(' / ')}`);
  expect(p, /never closes itself/.test(hand) && /after `osgk session return` it waits for the planner's answer or close/.test(hand), `defect 2: the hand-on text: ${hand.slice(-600)}`);
  // defect 1: a fresh worker re-runs the steps after the completion commit; each is refused, naming the route re-run
  const W2 = D9.session(fx, 'worker'); find = d9find(fx, [P, {...W1, state: 'closed'}, W2]);
  r = await d9.start(AC, fx, W2, find); expect(p, r.output, `the fresh worker's start: ${r.error}`);
  const snap = snapshot(fx.repo), status = G(fx.wt, ['status', '--porcelain']);
  for (const id of ['links-and-integration-check', 'record-completion']) {
    r = await d9.step(AC, fx, W2, id);
    expect(p, new RegExp(`^completion-committed \\(retry-safe\\): .*--route archived.*from the acceptance entry, with no --approval`).test(r.error ?? '') && snapshot(fx.repo) === snap && G(fx.wt, ['status', '--porcelain']) === status,
      `defect 1: --step ${id} after the completion commit: ${r.error ?? r.out?.slice(-300)}`);
  }
  // the route re-run with the recovery entry makes no second completion commit: the merge's second parent is the record
  // commit of the new acceptance entry (K2 D12a item 2), which touches only the ledger and whose parent is the first commit
  const {lp} = D9.regrant(fx, WORDS);
  r = d9.route(AC, fx, W2, 'archived', find);
  const parents = r.integrate?.merge ? G(fx.repo, ['show', '-s', '--format=%P', r.integrate.merge]).trim().split(' ') : [];
  const recP = parents[1] ? G(fx.repo, ['show', '-s', '--format=%P', parents[1]]).trim() : '', recF = parents[1] ? G(fx.repo, ['show', '--format=', '--name-only', parents[1]]).trim() : '';
  expect(p, !r.commit && r.exit === 0 && r.integrate?.status === 'integrated' && /no second commit/.test(r.output ?? '') && recP === made && recF === lp,
    `defect 1: the route re-run: ${r.error ?? r.output?.slice(-500)} parents ${parents.join(' ')} made ${made} record parent ${recP} files ${recF}`);
  return p;
});

// ---- 26. K2 design D12: the local-only grant is asked at acceptance (3.8's live failure)
await group(26, 'D12: the local-only grant asked at acceptance: the card, the entry, the route', async () => {
  const p = [], AC = await kmod('bin/action.mjs');
  if (!realOpenspec()) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  process.env.OSGK_GH = D9.gh; D9.setGh({noRepo: true});
  const WORDS = 'Yes: I accept the delivery and approve completion.';
  const card = async (fx, what, named) => {
    const P = D9.session(fx, 'planner'), st = await d9.start(AC, fx, P, d9find(fx, [P])), o = st.output ?? '';
    const has = /local-only grant: remote origin/.test(o) && new RegExp(`A yes also grants a local-only integration: change/${fx.name} is merged into the local main branch and nothing is pushed`).test(o) && /local-only-grant: asked/.test(o);
    expect(p, st.output && has === named && (named || !/A yes also grants a local-only/.test(o)) && !/\(design D12\)/.test(o), `${what}: the acceptance card ${named ? 'names' : 'does not name'} the grant: ${st.error ?? o.slice(0, 1500)}`);
  };
  // the card names the grant on a not-GitHub remote, and not on a GitHub one or with no remote
  await card(D9.fixture('d12-card-ng', {remote: 'other'}), 'a not-GitHub remote', true);
  const gfx = D9.fixture('d12-card-gh', {remote: 'other'}); G(gfx.repo, ['remote', 'set-url', 'origin', 'https://github.com/o/r.git']);
  await card(gfx, 'a GitHub remote', false);
  await card(D9.fixture('d12-card-none'), 'no remote', false);
  // the entry records it: the template declares the property, and the route reads it from the acceptance entry
  const tmpl = readFileSync(join(K, 'templates/change-ledger/acceptance.md'), 'utf8');
  expect(p, /^local-only-grant: asked \| not asked$/m.test(tmpl), 'the acceptance template declares local-only-grant: asked | not asked');
  // K2 D12a item 4: installed text cites no change-local design
  expect(p, !/design D12 of change/.test(tmpl), 'the acceptance template cites no change-local design');
  const QUOTED = `The owner answered "${WORDS}" to the acceptance question, which carried the local-only grant sentence.`;
  const ready = async (fx, opts) => {
    const P = D9.session(fx, 'planner'), W = D9.session(fx, 'worker'), find = d9find(fx, [P, W]);
    D9.accept(fx, opts);
    const st = await d9.start(AC, fx, W, find), bad = await d9.steps(AC, fx, W);
    expect(p, st.output && !bad.length, `${fx.name}: the start and steps: ${st.error ?? ''} ${bad.join(' | ')}`);
    return {W, find};
  };
  const merged = (fx, go, what) => {
    const m = go.integrate?.merge ? msgOf(fx.repo, go.integrate.merge) : '';
    expect(p, go.exit === 0 && go.integrate?.status === 'integrated' && G(fx.repo, ['rev-parse', 'main']).trim() === go.integrate?.merge
      && new RegExp(`^Osgk-Local-Only-Grant: ${WORDS.replace(/[.:]/g, '\\$&')}$`, 'm').test(m) && G(fx.bare, ['rev-parse', 'refs/heads/main']).trim() === fx.def,
      `${what}: ${go.error ?? go.output?.slice(-600)}`);
  };
  // D12a item 1 (owner-stops-by-turn, task 7.1): with local-only-grant: asked the route takes the words from the entry; any --approval is refused
  const f1 = D9.fixture('d12-asked', {remote: 'other'}), s1 = await ready(f1, {words: QUOTED});
  const tip1 = G(f1.wt, ['rev-parse', 'HEAD']).trim(), bad1 = d9.route(AC, f1, s1.W, 'archived', s1.find, 'x');
  expect(p, /^unknown-option \(retry-safe\): --approval is not an option of the archived route/.test(bad1.error ?? '') && G(f1.wt, ['rev-parse', 'HEAD']).trim() === tip1 && G(f1.repo, ['rev-parse', 'main']).trim() === f1.def && G(f1.bare, ['rev-parse', 'refs/heads/main']).trim() === f1.def,
    `--approval "x" on the archived route is refused before any commit: ${bad1.error ?? bad1.output?.slice(-600)}`);
  merged(f1, d9.route(AC, f1, s1.W, 'archived', s1.find), 'a recorded grant, no --approval: the words come from the entry');
  // D12a item 3: the checked default uses D1's notGitHub: a github.com URL gh does not name keeps the remote-tracking tip
  const CS = await kmod('bin/lib/complete-steps.mjs');
  G(f1.repo, ['remote', 'set-url', 'origin', 'https://www.github.com/o/r.git']);   // read only: no fetch
  const rt = G(f1.repo, ['rev-parse', 'refs/remotes/origin/main']).trim();
  expect(p, CS.checkedDefaultOf(f1.repo, 'refs/remotes/origin/main') === rt, 'checkedDefaultOf on a github.com URL gh does not name keeps the remote-tracking tip');
  // D12a item 2: no recorded grant: --approval is refused grant-not-asked; the recovery is a new acceptance entry, which the
  // route commits on change/<name> before it integrates, so the merged ledger holds it, and the worktree is removed
  const f2 = D9.fixture('d12-not-asked', {remote: 'other'}), s2 = await ready(f2, {grant: false, words: QUOTED});
  const stop2 = d9.route(AC, f2, s2.W, 'archived', s2.find);
  expect(p, stop2.commit && stop2.exit === 1 && /integration stopped \(policy/.test(stop2.output ?? '') && /local-only-grant: asked/.test(stop2.output ?? '') && !/--approval "</.test(stop2.output ?? ''),
    `no recorded grant: the not-github stop, naming no --approval: ${stop2.error ?? stop2.output?.slice(-600)}`);
  const r2 = d9.route(AC, f2, s2.W, 'archived', s2.find, WORDS);
  expect(p, /^unknown-option \(retry-safe\)/.test(r2.error ?? '') && G(f2.repo, ['rev-parse', 'main']).trim() === f2.def && G(f2.wt, ['rev-parse', 'HEAD']).trim() === stop2.commit && G(f2.bare, ['rev-parse', 'refs/heads/main']).trim() === f2.def,
    `no recorded grant, words given: ${r2.error ?? r2.output?.slice(-600)}`);
  const lp = G(f2.wt, ['ls-files', '--', 'openspec/changes/archive']).split('\n').find(x => x.endsWith('/ledger.md'));
  const nx = Math.max(...[...readFileSync(join(f2.wt, lp), 'utf8').matchAll(/^entry: (\d+)$/gm)].map(m => Number(m[1]))) + 1;
  appendFileSync(join(f2.wt, lp), D9.yes(f2.name, nx, f2.delivery, true, QUOTED));
  const go2 = d9.route(AC, f2, s2.W, 'archived', s2.find);
  merged(f2, go2, 'the recovery (a new acceptance entry recording the grant) through to the merge');
  const reported = [...(go2.output ?? '').matchAll(/^commit: (\w+) on change\/d12-not-asked$/gm)].map(m => m[1]);
  expect(p, reported.some(c => new RegExp(`acceptance entry ${nx}, drafted after the completion commit`).test(msgOf(f2.repo, c))), `the record commit of the new acceptance entry is among the commit lines: ${JSON.stringify(reported)}`);
  let ml = ''; try { ml = G(f2.repo, ['show', `main:${lp}`]); } catch { /* not merged */ }
  expect(p, new RegExp(`^entry: ${nx}$`, 'm').test(ml) && /^local-only-grant: asked$/m.test(ml.split(new RegExp(`^entry: ${nx}$`, 'm'))[1] ?? '') && !existsSync(f2.wt),
    `the recovery: the new acceptance entry ${nx} is in the merged ledger and the worktree is removed (${existsSync(f2.wt) ? 'kept' : 'removed'})`);
  // D12a item 3: the primary-dirty check before the commit uses notGitHub: a github.com URL gh does not name is not taken
  // for a not-GitHub remote, so a dirty primary checkout does not refuse there; the policy read stops instead
  const f3 = D9.fixture('d12-gh-url', {remote: 'other'}), s3 = await ready(f3, {words: QUOTED});
  // a local path under a github.com folder: no network, and D1's URL test reads it as GitHub (review Finding 10, first edge)
  mkdirSync(join(f3.dir, 'github.com')); symlinkSync(f3.bare, join(f3.dir, 'github.com', 'r.git'));
  G(f3.repo, ['remote', 'set-url', 'origin', join(f3.dir, 'github.com', 'r.git')]);
  appendFileSync(join(f3.repo, G(f3.repo, ['ls-files']).split('\n')[0]), 'dirty\n');
  const r3 = d9.route(AC, f3, s3.W, 'archived', s3.find);
  expect(p, !/^primary-dirty/.test(r3.error ?? '') && r3.commit && /integration stopped \(policy/.test(r3.output ?? ''), `a github.com URL gh does not name: ${r3.error ?? r3.output?.slice(-400)}`);
  return p;
});

// ---- 27. the completion steps' check handling: a failed check names its blocker entry, a waiver, the check in the background (tasks 2.2, 2.3, 3.1 and 3.2 of change kit-breaking-defect-fixes).
await group(27, 'change.complete: the pre-integration check, its waiver and its background run', async () => {
  const p = [], M = await kmod('bin/lib/complete.mjs'), S = await kmod('bin/lib/complete-steps.mjs'), ST = await kmod('bin/lib/practice-store.mjs'), real = realOpenspec();
  if (!S) { pending.push('change.complete steps: not built yet'); return p; }
  if (!real) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  const env = cleanEnv({OSGK_OPENSPEC_CLI: real});
  const step1 = async (fx, id, o = {}) => { const a = M.admitComplete({place: fx.place, name: fx.name, env}); if (!a.ok) return {refused: a.message}; return S.runStep({ad: a, repo: fx.repo, name: fx.name, step: id, defaultRef: 'main', env, ...o}); };
  const step = async (fx, id, o = {}) => o.raw ? step1(fx, id, o) : settle(() => step1(fx, id, o));
  // task 2.2: a failed pre-integration check ends the output with the blocker entry to draft, the check's status and its log
  // review 39 line 9: the five cases below that read a failing declared check share one built fixture; each puts the ledger back first
  const fb = build('cs-gate', {files: {'.osgk/integration-check.yaml': 'version: 1\ncommand: [node, -e, "process.exit(3)"]\ntimeout: 30\n'}}), LEDGER0 = readFileSync(join(fb.wt, `openspec/changes/${fb.name}/ledger.md`), 'utf8');
  const accept = (extra, tail) => { const lp = join(fb.wt, `openspec/changes/${fb.name}/ledger.md`); writeFileSync(lp, LEDGER0 + `\n---\n\n${hd(4, 'acceptance', 'change.complete', 'owner-acceptance', extra).replace('NAME', fb.name)}\n## Delivery commit\n${fb.delivery}\n\n${tail}`); };
  { const ff = fb;
    const x = await step(ff, 'ready-to-archive');
    expect(p, x.ok && /\| pre-integration gate [^|]*\| fail \|/.test(x.output) && /--record change-ledger --kind blocker --step ready-to-archive --body-file -/.test(x.output) && /pre-integration check ended fail/.test(x.output) && /openspec\/changes\/cs-gate\/ledger\.md/.test(x.output), `a failed check names its blocker entry: ${x.message ?? x.refused ?? x.output?.slice(-700)}`);
    // task 9.4 (same run, one fixture shared with the former cs-bgfail case): the blocker line names the log
    expect(p, /pre-integration check ended fail, log \S*check-run-\d+\.log/.test(x.output), `the blocker line names the log: ${x.output?.slice(-500)}`); }
  // task 2.3: an acceptance entry that exactly waives the pre-integration check turns the gate row to waived, and the drafted entry says waived
  { const fw = fb;
    accept('approved: yes\npre-integration-check: waived\n', '## Approval\n"yes, the check is known flaky here"\n');
    const x = await step(fw, 'ready-to-archive');
    expect(p, x.ok && /\| pre-integration gate [^|]*\| waived \|/.test(x.output) && !/--kind blocker --step ready-to-archive/.test(x.output), `a waived check: ${x.message ?? x.refused ?? x.output?.slice(-600)}`);
    const SS = await kmod('bin/lib/complete-steps.mjs'), cr = {practice: {status: 'passed', headCommit: 'h', defaultCommit: 'd', archivePath: 'x', integrationCheck: {status: 'fail', treeId: 't'}}, checked: {record: {status: 'fail', treeId: 't', runs: []}, integratedTree: 'i', tree: 'c', defaultCommit: 'd', links: {checked: 0}, validation: 'v'}};
    const dc = SS.draftCompletion({repo: fw.repo, wt: fw.wt, name: fw.name, ad: {tip: 'a', delivery: fw.delivery, review: {number: 3}}, cr, defaultRef: 'main', session: 's'});
    expect(p, /pre-integration check: waived \(acceptance entry 4\)/.test(dc.text) && !/pre-integration check: pass/.test(dc.text) && /mode: (local-only|publishing)\./.test(dc.text), `the drafted entry: ${dc.text?.slice(-900)}`);
    const nm = SS.integrationModeOf(fw.repo); expect(p, nm === 'local-only', `a repository with no GitHub remote shows local-only: ${nm}`); }
  // task 9.3: a mention of "waiver" is not a waiver: only the structured line is
  { const fn = fb;
    accept('approved: yes\npre-integration-check: not waived\n', '## Approval\nyes. No waiver was recorded for the pre-integration check.\n');
    const x = await step(fn, 'ready-to-archive');
    expect(p, x.ok && /\| pre-integration gate [^|]*\| fail \|/.test(x.output) && !/\| waived \|/.test(x.output), `an acceptance that only mentions the waiver: ${x.message ?? x.refused ?? x.output?.slice(-500)}`); }
  // owner-stops-by-turn, task 7.2: the old body line alone no longer waives, and the property with an empty Approval section does not either.
  // Read through checkWaiver on the shared fixture (the gate row of a refused waiver is the cs-nowaive case above), so no step is run for them.
  for (const [nm, extra, tail, waives] of [['oldline', 'approved: yes\n', '## Approval\nyes\npre-integration check: waived "the check is known flaky here"\n', false], ['nowords', 'approved: yes\npre-integration-check: waived\n', '## Approval\n', false], ['property and words', 'approved: yes\npre-integration-check: waived\n', '## Approval\n"the check is known flaky here"\n', true]]) {
    accept(extra, tail);
    expect(p, (S.checkWaiver(fb.wt, fb.name) !== null) === waives, `7.2 ${nm}: ${waives ? 'the property with the owner\'s words is a waiver' : 'not a waiver'}`);
  }
  // task 3.1/3.2: a declared check that sleeps runs in the background: the first step returns at once with `running` and no next line
  { const fs3 = build('cs-bg', {files: {'.osgk/integration-check.yaml': 'version: 1\ncommand: [node, -e, "setTimeout(()=>process.exit(0),3000)"]\ntimeout: 30\n'}});
    const t0 = Date.now(), x1 = await step(fs3, 'ready-to-archive', {raw: true}), took = Date.now() - t0;
    expect(p, x1.ok && /pre-integration check running \(log [^)]+\); run this step again to read it/.test(x1.output) && !/^next: /m.test(x1.output) && took < 2000 + 1500, `the first ready-to-archive: ${took} ms ${x1.message ?? x1.refused ?? x1.output?.slice(-500)}`);
    const again = await step(fs3, 'ready-to-archive', {raw: true});
    expect(p, again.ok && /pre-integration check running/.test(again.output) && !/^next: /m.test(again.output), `a second call while it runs starts nothing new: ${again.output?.slice(-300)}`);
    const x2 = await step(fs3, 'ready-to-archive');
    expect(p, x2.ok && /\| pre-integration gate [^|]*\| pass \|/.test(x2.output) && /^next: /m.test(x2.output) && ST.load(fs3.wt, fs3.name, 'practice'), `the second ready-to-archive reads the finished run: ${x2.message ?? x2.refused ?? x2.output?.slice(-600)}`);
    const run1 = ST.load(fs3.wt, fs3.name, 'check-run');
    G(fs3.repo, ['update-ref', 'refs/heads/main', G(fs3.repo, ['commit-tree', G(fs3.repo, ['rev-parse', 'main^{tree}']).trim(), '-p', 'main', '-m', 'default moves']).trim()]);
    const x3 = await step(fs3, 'ready-to-archive', {raw: true}), run2 = ST.load(fs3.wt, fs3.name, 'check-run');
    expect(p, /pre-integration check running/.test(x3.output ?? '') && run2 && run1 && run2.pid !== run1.pid && run2.defaultCommit !== run1.defaultCommit, `a moved default starts a new run: ${x3.message ?? x3.refused ?? x3.output?.slice(-400)}`); }
  // task 9.4: a checker that dies without a result gives `invalid` with its log, starts no second run and ends with the blocker command
  { const fi = build('cs-bginvalid', {files: {'.osgk/integration-check.yaml': 'version: 1\ncommand: [node, -e, "setTimeout(()=>process.exit(0),20000)"]\ntimeout: 60\n'}});
    const y1 = await step(fi, 'ready-to-archive', {raw: true}), run = ST.load(fi.wt, fi.name, 'check-run');
    expect(p, y1.ok && run?.pid && /pre-integration check running/.test(y1.output), `the checker started: ${y1.message ?? y1.refused ?? y1.output?.slice(-300)}`);
    try { process.kill(run.pid, 'SIGKILL'); } catch { /* gone */ }
    await new Promise(r => setTimeout(r, 300)); writeFileSync(run.log, '');
    const y2 = await step(fi, 'ready-to-archive', {raw: true}), run2 = ST.load(fi.wt, fi.name, 'check-run');
    expect(p, y2.ok && /pre-integration check ended invalid, log \S*check-run-\d+\.log/.test(y2.output) && /--kind blocker --step ready-to-archive/.test(y2.output.split('\n').slice(-2).join('\n')) && run2.pid === run.pid, `a dead checker without a result: ${y2.message ?? y2.refused ?? y2.output?.slice(-700)}`); }
  return p;
});
// ---- 28. change fewer-mechanical-steps, decision 1: `--run` chains the steps in one call, `--status` reads where it stands.
await group(28, 'change.complete --run and --status: the steps in one call', async () => {
  const p = [], M = await kmod('bin/lib/complete.mjs'), S = await kmod('bin/lib/complete-steps.mjs'), ST = await kmod('bin/lib/practice-store.mjs'), AC = await kmod('bin/action.mjs'), real = realOpenspec();
  if (!S?.runAll) { pending.push('change.complete --run: not built yet'); return p; }
  if (!real) { p.push('the pinned OpenSpec 1.14.1 runtime is missing'); return p; }
  const env = cleanEnv({OSGK_OPENSPEC_CLI: real}), DESIGN = '# Design\n\n## Self-check\nChecked.\n';
  const mk = (nm, o = {}) => build(nm, {files: {'docs/index.md': `# Index\n\nSee [the proposal](../openspec/changes/${nm}/proposal.md).\n`, ...(o.files ?? {})}, branch: {[`openspec/changes/${nm}/design.md`]: DESIGN, ...(o.branch ?? {})}});
  const admit = fx => M.admitComplete({place: fx.place, name: fx.name, env});
  const one = async (fx, id) => settle(() => S.runStep({ad: admit(fx), repo: fx.repo, name: fx.name, step: id, defaultRef: 'main', env}));
  const all = (fx, o = {}) => { const ad = admit(fx); if (!ad.ok) return {ok: false, output: `admission: ${ad.message}`}; return S.runAll({ad, repo: fx.repo, name: fx.name, defaultRef: 'main', env, pollMs: 50, limitMs: 60000, ...o}); };
  const norm = (fx, t) => t.split(fx.name).join('NAME');
  const ledgerKinds = fx => [...readFileSync(join(fx.wt, S.ledgerPath(fx.wt, fx.name)), 'utf8').matchAll(/^kind: (\S+)$/gm)].map(m => m[1]).join(',');
  const state = fx => JSON.stringify([norm(fx, G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']).replace(/\d{4}-\d{2}-\d{2}-/g, 'DATE-')), ledgerKinds(fx), G(fx.wt, ['rev-parse', 'HEAD']).trim() === fx.tip]);
  // (a) a whole pass in one call leaves what the five single steps leave
  { const a = mk('r-seq'), b = mk('r-all');
    for (const id of S.STEPS) { const x = await one(a, id); if (!x.ok) p.push(`(a) the single step ${id}: ${x.message ?? x.output}`); }
    const r = await all(b, {judged: true});
    expect(p, r.ok && r.exit === 0 && S.STEPS.every(id => new RegExp(`change\\.complete --step ${id} · change r-all`).test(r.output)) && /all five steps ran/.test(r.output), `(a) one call: ${r.message ?? r.output?.slice(-600)}`);
    expect(p, state(a) === state(b), `(a) the same worktree and records as the single steps:\n${state(a)}\n${state(b)}`);
    expect(p, ST.load(b.wt, b.name, 'practice')?.checked && S.archiveState(b.wt, b.name).archived, '(a) the archive and the check record exist');
    const st = S.completionStatus({ad: admit(b), name: b.name}).output;
    expect(p, /^done: record-completion$/m.test(st) && /^done: archive-change$/m.test(st), `(a) --status after the chain: ${st}`); }
  // (b) a failing guard row stops after ready-to-archive, names the blocker call and archives nothing; a rerun stops at the same place
  { const f = mk('r-fail'); writeFileSync(join(f.wt, 'openspec/changes/r-fail/tasks.md'), '- [ ] 1.1 Open. Proof: here.\n');
    const r = await all(f), r2 = await all(f);
    expect(p, !r.ok && r.exit === 1 && /every tracked task done \| fail/.test(r.output) && /stopped after ready-to-archive: 1 guard row failed/.test(r.output) && /--record change-ledger --kind blocker --step ready-to-archive --body-file -/.test(r.output) && !S.archiveState(f.wt, f.name).archived, `(b) a failed row: ${r.message ?? r.output?.slice(-500)}`);
    expect(p, !r2.ok && /stopped after ready-to-archive/.test(r2.output) && !S.archiveState(f.wt, f.name).archived, `(b) the rerun stops at the same place: ${r2.output?.slice(-300)}`);
    const rj = await all(f, {judged: true});
    expect(p, !rj.ok && /stopped after ready-to-archive/.test(rj.output) && !S.archiveState(f.wt, f.name).archived, `(c) --judged still stops at a fail row: ${rj.output?.slice(-300)}`); }
  // (c) a judgment row with a finding (an executable dependency) stops before the archive; --judged goes on
  { const j = mk('r-judge', {files: {'scripts/use.sh': 'cat openspec/changes/r-judge/design.md\n'}}), r = await all(j);
    expect(p, r.ok && r.exit === 0 && /need your judgment|needs your judgment/.test(r.output) && /--run --judged/.test(r.output) && !S.archiveState(j.wt, j.name).archived, `(c) a judgment row stops: ${r.message ?? r.output?.slice(-500)}`);
    const rj = await all(j, {judged: true});
    expect(p, S.archiveState(j.wt, j.name).archived && /change\.complete --step archive-change/.test(rj.output), `(c) --judged goes on: ${rj.message ?? rj.output?.slice(-500)}`); }
  // (d) a change with no delta passes the two always-present judgment rows
  { const d = mk('r-nodelta', {branch: {'openspec/changes/r-nodelta/specs/alpha/spec.md': null}}), r = await one(d, 'ready-to-archive');
    expect(p, r.ok && !/need your judgment|needs your judgment/.test(r.output ?? '') && !r.stop, `(d) no delta: ${r.message ?? r.output?.slice(-600)}`); }
  // (e) a correction the rehearsal lists: the chain stops after ready-to-archive (its rows fail on the same cause) and applies nothing; the step itself flags the stop for --apply
  { const e = mk('r-fix', {branch: {'openspec/changes/r-fix/tasks.md': '- [x] 1.1 Done. Proof: here.\n\n\n'}}), before = snapshot(e.repo), r = await all(e, {judged: true});
    expect(p, !r.ok && /stopped after ready-to-archive/.test(r.output) && /--step resolve-before-archive may/.test(r.output) && !S.archiveState(e.wt, e.name).archived && snapshot(e.repo) === before, `(e) the chain stops and writes nothing: ${r.message ?? r.output?.slice(-400)}`);
    const x = await one(e, 'resolve-before-archive');
    expect(p, x.ok && /correction · formatting: blank lines/.test(x.output) && /a correction is listed and needs --apply/.test(x.stop ?? ''), `(e) the step names the stop: ${x.message ?? x.output?.slice(-300)} ${x.stop}`); }
  // (f) the background check: waited for and passed; a failing one stops; one still running at the limit ends with the run-again line and resumes
  { const sleepy = ms => ({'.osgk/integration-check.yaml': `version: 1\ncommand: [node, -e, "setTimeout(()=>process.exit(${ms.exit ?? 0}),${ms.ms})"]\ntimeout: 30\n`});
    const h = mk('r-bgfail', {files: sleepy({ms: 300, exit: 3})}), rf = await all(h, {judged: true, pollMs: 50});
    expect(p, !rf.ok && /pre-integration gate [^|]*\| fail/.test(rf.output) && !S.archiveState(h.wt, h.name).archived, `(f) a failing check stops after ready-to-archive: ${rf.message ?? rf.output?.slice(-500)}`);
    const k = mk('r-bglong', {files: sleepy({ms: 2500})}), rl = await all(k, {judged: true, pollMs: 50, limitMs: 300});
    expect(p, rl.ok && rl.exit === 0 && /check still running \(log \S+\): run \.\/osgk change\.complete r-bglong --run again; it resumes at ready-to-archive/.test(rl.output) && !S.archiveState(k.wt, k.name).archived, `(f) a check still running at the limit: ${rl.message ?? rl.output?.slice(-400)}`);
    const rl2 = await all(k, {judged: true, pollMs: 50});
    expect(p, rl2.ok && /all five steps ran/.test(rl2.output) && S.archiveState(k.wt, k.name).archived, `(f) the next --run resumes and completes: ${rl2.message ?? rl2.output?.slice(-400)}`); }
  // (f2) the bound holds after a wait: the clock jumps past the limit once the check has ended; the re-run of the waited step does not start, and the next --run completes
  { const CB = await kmod('bin/lib/check-background.mjs'), sleepy = ms => ({'.osgk/integration-check.yaml': `version: 1\ncommand: [node, -e, "setTimeout(()=>process.exit(0),${ms})"]\ntimeout: 30\n`});
    const w = mk('r-bgwait', {files: sleepy(1000)}); let seen = false;
    const now = () => { if (CB.checkRunning(w.wt, w.name)) seen = true; else if (seen) return Date.now() + 1e6; return Date.now(); };
    const rw = await all(w, {judged: true, pollMs: 50, limitMs: 60000, now});
    expect(p, rw.ok && rw.exit === 0 && /^run \.\/osgk change\.complete r-bgwait --run again; it resumes at ready-to-archive$/m.test(rw.output) && !S.archiveState(w.wt, w.name).archived, `(f2) the limit passed during the wait: ${rw.message ?? rw.output?.slice(-400)}`);
    const rw2 = await all(w, {judged: true, pollMs: 50});
    expect(p, rw2.ok && /all five steps ran/.test(rw2.output) && S.archiveState(w.wt, w.name).archived, `(f2) the next --run completes: ${rw2.message ?? rw2.output?.slice(-400)}`); }
  // (g) --status changes no file and no ref
  const t = mk('r-status');
  { const snap = snapshot(t.repo), st = S.completionStatus({ad: admit(t), name: t.name}).output;
    expect(p, snapshot(t.repo) === snap && /^next: ready-to-archive$/m.test(st) && /^not reached: record-completion$/m.test(st) && /pre-integration check: no check run recorded/.test(st), `(g) --status: ${st}`); }
  // (h) the command: the same refusals as --step
  { const me0 = {reference: null};
    const run = (args, extra = {}) => AC.stepCommand({action: 'change.complete', rest: [t.name, ...args], si: 1, env: cleanEnv({OSGK_OPENSPEC_CLI: real}), cwd: t.wt, me: me0, find: () => ({planner: null, sessions: []}), ...extra }).catch(e => ({error: e.message}));
    const snap = snapshot(t.repo);
    let r = await run(['--run']);
    expect(p, /^no-acceptance \(retry-safe\)/.test(r.error ?? '') && snapshot(t.repo) === snap, `(h) --run without the yes: ${r.error ?? r.out}`);
    r = await run(['--status']);
    expect(p, !r.error && /^next: \.\/osgk change\.complete r-status --run$/m.test(r.out) && snapshot(t.repo) === snap, `(h) --status needs only admission: ${r.error ?? r.out}`);
    r = await run(['--run', '--apply']); expect(p, /^usage: /.test(r.error ?? ''), `(h) --apply belongs to --step: ${r.error}`);
    const me1 = await completeSession(t, real, 'planner');
    r = await run(['--run'], {env: me1.env, me: me1.me});
    expect(p, /^completion-in-worker \(stop\)/.test(r.error ?? '') && snapshot(t.repo) === snap, `(h) --run in the planner session: ${r.error ?? r.out}`);
    r = await run(['--status'], {env: me1.env, me: me1.me}); expect(p, !r.error, `(h) --status in the planner session: ${r.error}`); }
  return p;
});
rmSync(TMP, {recursive: true, force: true});
for (const x of pending) console.log(`pending ${x}`);
console.log(`${cases} groups, ${failures} problems, ${((Date.now() - started) / 1000).toFixed(1)} s`);
process.exit(failures ? 1 : 0);
