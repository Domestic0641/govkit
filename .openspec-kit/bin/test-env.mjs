// The test environment (design D1; docs/test-environment.md): a checkout that simulates a hosted project, built from a
// snapshot of a real one with v1 removed and v2 installed as a project receives it.
//   build --source <project> --at <commit> --dest <folder> [--replace]   three commits; never writes to the source
//   check --dest <folder>                                                 is it fit for a live run (no model); exit 1 on any failure
//   reset --dest <folder>                                                 back to its fixture's commit when one is recorded, else its
//                                                                         built commit; removes its sessions' request folders
//   record-fixture --dest <folder>                                        records HEAD and the remote `origin` as the fixture (D10)
// The marker is .git/osgk-test-env.json in the built repository, so no session sees it in the work tree.
// Environment read by check: PI_CODING_AGENT_DIR (Pi's trust.json; default ~/.pi/agent), OSGK_PASEO_CLI (default paseo).
import {readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync, statSync, realpathSync} from 'node:fs';
import {join, dirname, resolve, relative, basename, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {homedir} from 'node:os';
import {install, manifest, DIR, WRAPPER, EXTENSION, GUARD, IGNORED} from './install.mjs';
import {check as blockCheck} from './agents-block.mjs';
import {paseo, sessionsRoot, readEntries, requestDir, ENTRY_TYPE} from './lib/session-adapter.mjs';
import {loadRoles, IGNORED_KEY_NOTE} from './lib/model-roles.mjs';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
export const MARKER = 'osgk-test-env.json';
export const GUARD_PATH = '.pi/extensions/osgk-test-guard.js';
const V1_BEGIN = '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->', V1_END = '<!-- END OPENSPEC GOVERNANCE KIT -->';
export const LEAKS = () => {
  const top = spawnSync('git', ['-C', K, 'rev-parse', '--show-toplevel'], {encoding: 'utf8'}).stdout.trim();
  const common = spawnSync('git', ['-C', K, 'rev-parse', '--path-format=absolute', '--git-common-dir'], {encoding: 'utf8'}).stdout.trim();
  const kitRel = relative(top, K).split(sep).join('/');   // the kit folder's path from the repository root, whatever the folder is called
  return [...new Set([`${kitRel}/docs`, 'roadmaps/archive/2026-11-30-action-framework', top, common ? dirname(common) : ''].filter(Boolean))];
};
const fail = (m, code = 1) => Object.assign(new Error(m), {code});
const sh = (cwd, cmd, args, env = {}) => {
  const r = spawnSync(cmd, args, {cwd, encoding: 'utf8', maxBuffer: 1 << 28, env: {...process.env, ...env}});
  if (r.status) throw fail(`${cmd} ${args.join(' ')} failed in ${cwd}: ${(r.stderr || r.error?.message || '').trim()}`);
  return r.stdout;
};
const git = (cwd, args, env) => sh(cwd, 'git', ['-c', 'commit.gpgsign=false', '-c', 'core.autocrlf=false', ...args], env);
const markerPath = dest => join(dest, '.git', MARKER);
export const readMarker = dest => { try { return JSON.parse(readFileSync(markerPath(dest), 'utf8')); } catch { return null; } };
// The process's environment without a calling session's variables, so that nothing of it reaches the checkout's commands.
const clean = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k)));

// A distribution line as a test on a repository path: a folder line (ending /) covers what is under it; * matches within one part.
const pattern = line => {
  const body = line.replace(/\/$/, '').split('*').map(s => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*');
  return new RegExp(`^${body}${line.endsWith('/') ? '/' : '(?:/|$)'}`);
};
export const inV1 = (paths, lines) => paths.filter(p => lines.some(l => pattern(l).test(p)));
const tracked = dir => git(dir, ['ls-files', '-z']).split('\0').filter(Boolean);

// v1's distribution list of a tree (`.openspec-kit/distribution.txt`), and the removal of what it names from a Git checkout: each tracked
// path under it (not ignored leftovers) and the folders that this empties. Returns the list ([] when the tree has none). Shared with
// the cutover's swap script (scripts/cutover-swap.mjs), which must not write a second remover.
export function removeV1Paths(dest) {
  const listFile = join(dest, '.openspec-kit', 'distribution.txt');
  const v1 = existsSync(listFile) ? readFileSync(listFile, 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')) : [];
  for (const p of inV1(tracked(dest), v1)) {
    rmSync(join(dest, p), {force: true});
    for (let d = dirname(p); d !== '.' && readdirSync(join(dest, d)).length === 0; d = dirname(d)) rmSync(join(dest, d), {recursive: true});   // folders it emptied
  }
  return v1;
}
// Removes v1's managed block from the AGENTS.md of a tree, leaving the rest.
export function stripV1Block(dest) {
  const agents = join(dest, 'AGENTS.md');
  if (!existsSync(agents)) return;
  const t = readFileSync(agents, 'utf8'), b = t.indexOf(V1_BEGIN), e = t.indexOf(V1_END);
  if (b >= 0 && e > b) { let end = e + V1_END.length; if (t[end] === '\n') end++; writeFileSync(agents, t.slice(0, b) + t.slice(end)); }
}

export function build({source, at, dest, replace = false, kit = K}) {
  source = resolve(source); dest = resolve(dest);
  if (existsSync(dest)) {
    if (!replace) throw fail(`test-env (owner-action): ${dest} exists; pass --replace to rebuild a test checkout`);
    if (!readMarker(dest)) throw fail(`test-env (owner-action): ${dest} has no test-environment marker; it is not removed`);
    rmSync(dest, {recursive: true, force: true});
  }
  const commit = git(source, ['rev-parse', '--verify', `${at}^{commit}`]).trim();
  const date = git(source, ['show', '-s', '--format=%cI', commit]).trim(), short = commit.slice(0, 8), name = basename(source);
  const who = {GIT_AUTHOR_NAME: 'kit', GIT_AUTHOR_EMAIL: 'kit@localhost', GIT_COMMITTER_NAME: 'kit', GIT_COMMITTER_EMAIL: 'kit@localhost', GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date};
  mkdirSync(dest, {recursive: true});
  git(dest, ['init', '-q', '-b', 'main']);
  writeFileSync(markerPath(dest), JSON.stringify({building: true}) + '\n');
  // 1. Import: the tree of the commit, without history or remote.
  const tar = spawnSync('git', ['-C', source, 'archive', '--format=tar', commit], {maxBuffer: 1 << 30});
  if (tar.status) throw fail(`git archive failed: ${tar.stderr}`);
  const x = spawnSync('tar', ['-x', '-C', dest], {input: tar.stdout});
  if (x.status) throw fail(`tar failed: ${x.stderr}`);
  const commitAll = msg => { git(dest, ['add', '-A']); git(dest, ['commit', '-q', '--allow-empty', '-m', msg], who); return git(dest, ['rev-parse', 'HEAD']).trim(); };
  const commits = [commitAll(`Import ${name} at ${short}`)];
  // 2. Remove v1: the paths of its own distribution list, and its AGENTS.md block.
  const v1 = removeV1Paths(dest);
  for (const l of v1) { const d = join(dest, l.replace(/\/$/, '')); if (!l.includes('*') && existsSync(d) && statSync(d).isDirectory()) rmSync(d, {recursive: true, force: true}); }
  stripV1Block(dest);
  commits.push(commitAll('Remove the Governance Kit (v1)'));
  // 3. Install v2.
  install(dest, kit);
  // The guard for test sessions (Sb D5), in the test checkout only: install never writes it.
  mkdirSync(join(dest, '.pi', 'extensions'), {recursive: true});
  writeFileSync(join(dest, GUARD_PATH), GUARD);
  writeFileSync(join(dest, DIR, 'pi', 'test-guard.js'), readFileSync(join(kit, 'pi', 'test-guard.js')));
  commits.push(commitAll('Install the Governance Kit (action framework)'));
  const tree = git(dest, ['rev-parse', 'HEAD^{tree}']).trim();
  const marker = {source, at: commit, commits, tree, v1, branch: 'main'};
  writeFileSync(markerPath(dest), JSON.stringify(marker, null, 2) + '\n');
  const own = buildChecks(dest, marker).filter(c => !c.ok);
  if (own.length) throw fail(`test-env (stop): the build fails its own checks:\n${own.map(c => `FAIL ${c.name}: ${c.detail}`).join('\n')}`);
  return {dest, ...marker};
}

// The checks the build itself runs before it ends (D1, "What it checks before it ends").
function buildChecks(dest, marker) {
  const out = [], add = (name, ok, detail = '') => out.push({name, ok, detail});
  const remotes = git(dest, ['remote']).trim(), fx = marker.fixture?.remote;
  if (!fx) add('no remote', !remotes, remotes);
  else {
    const url = remotes === fx.name ? git(dest, ['remote', 'get-url', fx.name]).trim() : null;
    add('only the fixture\'s remote', url === fx.url, `remotes: ${remotes.split('\n').join(', ') || 'none'}${url ? ` (${url})` : ''}; the fixture recorded ${fx.name} ${fx.url}`);
  }
  // v1's wrapper is named `osgk` too: v2's install writes its own there, so `osgk` alone is not a path of v1.
  // Every path on disk, folders included (Git does not track an empty folder), outside .git.
  const onDisk = walkAll(dest);
  // v2's kit folder has the name v1's list gives its own (`.openspec-kit/`), so it is judged by v1's marker file instead of by path.
  const left = [...inV1(tracked(dest), marker.v1), ...inV1(onDisk, marker.v1)].filter(p => p !== 'osgk' && !p.startsWith(`${DIR}/`) && p !== DIR);
  if (existsSync(join(dest, DIR, 'distribution.txt'))) left.push(`${DIR}/distribution.txt`);
  add('no path of v1', !left.length, [...new Set(left)].join(', '));
  add('no .pi/mcp.json', !existsSync(join(dest, '.pi', 'mcp.json')));
  const u = spawnSync(join(dest, 'osgk'), [], {cwd: dest, encoding: 'utf8', env: clean()});
  add('./osgk prints its usage', u.status === 0 && u.stdout.startsWith('usage: osgk'), (u.stderr || '').split('\n')[0]);
  const b = blockCheck(join(dest, 'AGENTS.md'), join(dest, DIR));
  add('./osgk agents-block check passes', b.ok, b.problem ?? '');
  const leaks = LEAKS(), hits = [];
  for (const p of tracked(dest)) {
    if (p.startsWith(`${DIR}/`) || p === 'AGENTS.md') continue;
    let t; try { t = readFileSync(join(dest, p), 'utf8'); } catch { continue; }
    for (const l of leaks) if (t.includes(l)) hits.push(`${p} (${l})`);
  }
  add('no file names the kit\'s design or this repository', !hits.length, hits.slice(0, 5).join(', '));
  return out;
}

// Is the folder trusted by Pi? The nearest saved decision, for the folder or a parent, decides.
function piTrusts(dest, env) {
  const file = join(env.PI_CODING_AGENT_DIR || join(homedir(), '.pi', 'agent'), 'trust.json');
  let t; try { t = JSON.parse(readFileSync(file, 'utf8')); } catch { return {ok: false, detail: `${file} cannot be read`}; }
  for (let d = dest; ; d = dirname(d)) { if (d in t) return {ok: t[d] === true, detail: `${d}: ${t[d]}`}; if (d === dirname(d)) return {ok: false, detail: 'no saved decision for the folder or a parent'}; }
}

export function check(dest, {kit = K, env = process.env} = {}) {
  dest = resolve(dest);
  const out = [], add = (name, ok, detail = '') => out.push({name, ok, detail}), marker = readMarker(dest);
  add('the folder has the test-environment marker', !!marker?.commits, marker ? '' : `${markerPath(dest)} is missing`);
  if (!marker?.commits) return out;
  const head = spawnSync('git', ['-C', dest, 'rev-parse', 'HEAD'], {encoding: 'utf8'}).stdout.trim();
  const want = marker.fixture?.commit ?? marker.commits.at(-1);
  add(marker.fixture ? 'the checkout is at its fixture commit' : 'the checkout is at its built commit', head === want, `HEAD ${head.slice(0, 12)}, ${marker.fixture ? 'fixture' : 'built'} ${want.slice(0, 12)}`);
  const dirty = git(dest, ['status', '--porcelain', '--untracked-files=all']).trim();
  add('the work tree is clean', !dirty, dirty.split('\n').slice(0, 5).join('; '));
  out.push(...buildChecks(dest, marker));
  // The installed kit equals the kit this is run from, file by file.
  const differ = [];
  for (const p of manifest(kit)) {
    const files = p.endsWith('/') ? walk(join(kit, p)).map(f => p + f) : [p];
    for (const f of files) { let a, b; try { a = readFileSync(join(kit, f)); b = readFileSync(join(dest, DIR, f)); } catch { differ.push(f); continue; } if (!a.equals(b)) differ.push(f); }
    if (p.endsWith('/') && existsSync(join(dest, DIR, p))) for (const f of walk(join(dest, DIR, p))) if (!existsSync(join(kit, p, f))) differ.push(p + f);
  }
  const read = f => { try { return readFileSync(join(dest, f), 'utf8'); } catch { return null; } };
  if (read('osgk') !== WRAPPER) differ.push('osgk');
  if (read('.pi/extensions/osgk-session.js') !== EXTENSION) differ.push('.pi/extensions/osgk-session.js');
  add('the installed kit equals this kit', !differ.length, differ.slice(0, 8).join(', '));
  const guard = read(GUARD_PATH);
  const guardCode = read(`${DIR}/pi/test-guard.js`), kitGuard = readFileSync(join(kit, 'pi', 'test-guard.js'), 'utf8');
  add('the guard for test sessions is installed', guard === GUARD && guardCode === kitGuard, guard === null ? `${GUARD_PATH} is missing` : guard !== GUARD ? `${GUARD_PATH} differs from the kit's` : `${DIR}/pi/test-guard.js is missing or differs from the kit's`);
  const roles = loadRoles({kit: join(dest, DIR), repo: dest, env});
  const set = roles.settings ?? {};
  add('the settings file reads', roles.usable, roles.usable ? `session-adapter ${set['session-adapter']?.value ?? 'detected'}` : roles.reason);
  if (roles.ignored?.length) console.error(`${IGNORED_KEY_NOTE}: set in the ${roles.ignored.join(', ')} layer`);   // K2 D11
  const trust = piTrusts(dest, env);
  add('Pi trusts the folder (read from its saved decisions)', trust.ok, trust.detail);
  const list = args => { const r = paseo([...args, '--json'], env); try { return r.ok ? JSON.parse(r.out) : null; } catch { return null; } };
  const projects = list(['project', 'ls']), workspaces = list(['workspace', 'ls']);
  const project = projects?.find(p => p.path === dest), workspace = workspaces?.find(w => w.cwd === dest);
  // C3b D11: what a run may leave behind
  const keep = marker.branch ?? 'main';
  const branches = git(dest, ['for-each-ref', '--format=%(refname:short)', 'refs/heads']).split('\n').filter(b => b && b !== keep);
  add('no branch besides the built one', !branches.length, branches.join(', '));
  const extra = git(dest, ['worktree', 'list', '--porcelain']).split('\n').filter(l => l.startsWith('worktree ')).slice(1).map(l => l.slice(9));
  add('no worktree besides the checkout', !extra.length, extra.join(', '));
  const gi = read('.gitignore') ?? '', lacks = IGNORED.filter(l => !gi.split('\n').some(x => x.trim() === l));
  add('.gitignore holds /ideas/ and /follow-ups/', !lacks.length, lacks.join(', '));
  add('a Paseo project exists for it', !!project, project ? project.projectId : projects ? 'none has this path' : 'paseo project ls failed');
  add('a Paseo workspace exists for it', !!workspace, workspace ? workspace.workspaceId : workspaces ? 'none has this folder' : 'paseo workspace ls failed');
  return out;
}
const walkAll = (root, rel = '') => { const out = []; for (const e of readdirSync(join(root, rel), {withFileTypes: true})) { const p = rel ? `${rel}/${e.name}` : e.name; if (p === '.git') continue; out.push(e.isDirectory() ? `${p}/` : p); if (e.isDirectory() && !e.isSymbolicLink()) out.push(...walkAll(root, p)); } return out; };
const walk = dir => { if (!existsSync(dir)) return []; const out = []; for (const e of readdirSync(dir, {withFileTypes: true})) { if (e.isDirectory()) out.push(...walk(join(dir, e.name)).map(f => `${e.name}/${f}`)); else out.push(e.name); } return out; };

// The references of the Pi sessions whose place is the folder: each session id, and each reference its stored states carry.
export function sessionReferences(dest, env = process.env) {
  const root = sessionsRoot(env), refs = new Set();
  let dirs = []; try { dirs = readdirSync(root); } catch { return []; }
  for (const d of dirs) {
    let files = []; try { files = readdirSync(join(root, d)).filter(f => f.endsWith('.jsonl')); } catch { continue; }
    for (const f of files) {
      const entries = readEntries(join(root, d, f)), h = entries.find(e => e.type === 'session');
      if (!h || h.cwd !== dest) break;
      refs.add(h.id);
      for (const e of entries) if (e.type === 'custom' && e.customType === ENTRY_TYPE && e.data?.reference) refs.add(e.data.reference);
    }
  }
  return [...refs];
}
export function reset(dest, {env = process.env} = {}) {
  dest = resolve(dest);
  const marker = readMarker(dest);
  if (!marker?.commits) throw fail(`test-env (owner-action): ${dest} has no test-environment marker; it is not reset`);
  // C3b D11: first the worktrees, the branches and .osgk-worktrees/ a run made
  const keep = marker.branch ?? 'main';
  for (const w of git(dest, ['worktree', 'list', '--porcelain']).split('\n').filter(l => l.startsWith('worktree ')).slice(1).map(l => l.slice(9))) git(dest, ['worktree', 'remove', '--force', w]);
  git(dest, ['worktree', 'prune']);
  if (spawnSync('git', ['-C', dest, 'symbolic-ref', '--short', '-q', 'HEAD'], {encoding: 'utf8'}).stdout.trim() !== keep) git(dest, ['checkout', '-q', '-f', keep]);
  for (const b of git(dest, ['for-each-ref', '--format=%(refname:short)', 'refs/heads']).split('\n').filter(b => b && b !== keep)) git(dest, ['branch', '-D', '-q', b]);
  rmSync(join(dest, '.osgk-worktrees'), {recursive: true, force: true});
  const at = marker.fixture?.commit ?? marker.commits.at(-1);
  git(dest, ['reset', '-q', '--hard', at]);
  git(dest, ['clean', '-q', '-fdx']);
  const removed = [];
  for (const ref of sessionReferences(dest, env)) { const d = requestDir(ref, env); if (existsSync(d)) { rmSync(d, {recursive: true, force: true}); removed.push(ref); } }
  return {dest, at, requestFoldersRemoved: removed};
}
// Records the fixture (design D10): the checkout's HEAD, and its remote `origin` when it has one.
export function recordFixture(dest) {
  dest = resolve(dest);
  const marker = readMarker(dest);
  if (!marker?.commits) throw fail(`test-env (owner-action): ${dest} has no test-environment marker; no fixture is recorded`);
  const commit = git(dest, ['rev-parse', 'HEAD']).trim(), remotes = git(dest, ['remote']).trim().split('\n').filter(Boolean);
  if (remotes.some(r => r !== 'origin')) throw fail(`test-env (stop): ${dest} has a remote other than origin: ${remotes.join(', ')}`);
  const fixture = {commit, remote: remotes.length ? {name: 'origin', url: git(dest, ['remote', 'get-url', 'origin']).trim()} : null};
  writeFileSync(markerPath(dest), JSON.stringify({...marker, fixture}, null, 2) + '\n');
  return {dest, ...fixture};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2), opt = k => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
  const USAGE = 'usage: node bin/test-env.mjs build --source <project> --at <commit> --dest <folder> [--replace]\n       node bin/test-env.mjs check --dest <folder>\n       node bin/test-env.mjs reset --dest <folder>\n       node bin/test-env.mjs record-fixture --dest <folder>';
  const verb = argv[0], json = argv.includes('--json');
  if (verb === 'help' || verb === '--help') { console.log(USAGE); process.exit(0); }
  const need = {build: ['--source', '--at', '--dest'], check: ['--dest'], reset: ['--dest'], 'record-fixture': ['--dest']}[verb];
  if (!need || need.some(k => !opt(k))) { console.error(USAGE); process.exit(2); }
  try {
    if (verb === 'build') {
      const r = build({source: opt('--source'), at: opt('--at'), dest: opt('--dest'), replace: argv.includes('--replace')});
      console.log(json ? JSON.stringify(r, null, 2) : [`built ${r.dest} from ${r.source} at ${r.at}`, ...r.commits.map((c, i) => `  commit ${i + 1}: ${c}`), `  tree: ${r.tree}`].join('\n'));
    } else if (verb === 'check') {
      const r = check(opt('--dest'));
      console.log(json ? JSON.stringify(r, null, 2) : r.map(c => `${c.ok ? 'ok  ' : 'FAIL'} ${c.name}${c.detail && !c.ok ? `: ${c.detail}` : c.detail ? ` (${c.detail})` : ''}`).join('\n'));
      process.exit(r.every(c => c.ok) ? 0 : 1);
    } else if (verb === 'record-fixture') {
      const r = recordFixture(opt('--dest'));
      console.log(json ? JSON.stringify(r, null, 2) : `fixture recorded for ${r.dest}: commit ${r.commit}; remote ${r.remote ? `${r.remote.name} ${r.remote.url}` : 'none'}`);
    } else {
      const r = reset(opt('--dest'));
      console.log(json ? JSON.stringify(r, null, 2) : `reset ${r.dest} to ${r.at}; request folders removed: ${r.requestFoldersRemoved.length}`);
    }
  } catch (e) { console.error(e.message); process.exit(e.code ?? 1); }
}
