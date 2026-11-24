// Checks for completion, correction routing and cleanup (C6 design D11): the shared libraries (the integrated-tree builder,
// the practice store), the completion helpers, change.complete's start, steps and routes, cleanup, review.dispose and the
// C5 returns, as each is built. Needs no model, no Paseo daemon and no network: OpenSpec is a fake CLI (OSGK_OPENSPEC_CLI),
// the harness is a fake Paseo (OSGK_PASEO_CLI), and every repository is made in a temporary folder removed at the end.
// Usage: node bin/check-complete.mjs [--only=<group>[,<group>…]]   (a group by number or name). Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, chmodSync, existsSync} from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const onlyArg = process.argv.slice(2).find(a => a.startsWith('--only='));
const only = onlyArg ? onlyArg.slice(7).split(',').filter(Boolean) : [];
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-complete-'));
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
const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k))), ...env});
const nodeRun = (script, args, {env = {}, cwd = TMP, input} = {}) => { const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env), input}); return {status: r.status, out: r.stdout, err: r.stderr}; };
const GENV = {...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'};
const G = (repo, args, opts = {}) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', env: {...GENV, ...(opts.env ?? {})}, input: opts.input, stdio: ['pipe', 'pipe', 'pipe']});
const Gsoft = (repo, args) => { try { return G(repo, args); } catch { return null; } };

// ---- the fake OpenSpec CLI: answers from a JSON file beside it ({version, status, apply, archive, fail}); each call logged.
export function fakeOpenspec(dir, cfg = {}) {
  mkdirSync(dir, {recursive: true});
  const data = join(dir, 'openspec.json'), bin = join(dir, 'openspec'), log = join(dir, 'calls.log');
  writeFileSync(data, JSON.stringify({version: '1.14.1', status: {}, list: {changes: []}, apply: {}, fail: {}, ...cfg}));
  writeFileSync(bin, `#!/usr/bin/env node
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
function scratch({name = 'alpha', files = {}} = {}) {
  const dir = join(TMP, `fx-${++fixtures}`), repo = join(dir, 'repo');
  mkdirSync(repo, {recursive: true});
  G(repo, ['init', '-q', '-b', 'main']);
  const base = {'README.md': 'scratch\n', 'a.txt': 'a\n', '.osgk/integration-check.yaml': 'version: 1\ncommand: [node, -e, "process.exit(0)"]\ntimeout: 30\n', ...files};
  for (const [p, t] of Object.entries(base)) { if (t === null) continue; mkdirSync(dirname(join(repo, p)), {recursive: true}); writeFileSync(join(repo, p), t); }
  G(repo, ['add', '.']); G(repo, ['commit', '-qm', 'base']);
  writeFileSync(join(repo, '.git/info/exclude'), '/.osgk-worktrees/\n');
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

rmSync(TMP, {recursive: true, force: true});
for (const x of pending) console.log(`pending ${x}`);
console.log(`${cases} groups, ${failures} problems, ${((Date.now() - started) / 1000).toFixed(1)} s`);
process.exit(failures ? 1 : 0);
