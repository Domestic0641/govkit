#!/usr/bin/env node
// The v1 test checkout V and the snapshot tooling for both sides (C7a design D13). Node built-ins only.
//   build --source <project> --at <commit> --dest <V> --canonical <repo> --sweep <commit> --tag <vX.Y.Z> --predecessor <vX.Y.Z>
//         --bundle <file> [--origin <bare>] [--replace]   import the project, install v1 at the sweep commit through the updater's
//                                                         local-bundle route, the overlay commit, the bare origin, the marker
//   overlay --dest <checkout> --kit <the kit's folder in the checkout>   the overlay commit (the same on both sides)
//   origin --dest <checkout> --bare <path>                the bare `origin` beside the checkout (main pushed, origin/HEAD set)
//   register --dest <checkout> --title <t>                V's Paseo project and one `local` workspace, once
//   snapshot --dest <checkout> --out <file>               Paseo workspaces, Git worktrees and branches, the origin's refs, and
//                                                         every ~/.paseo/worktrees/* folder of the checkout
//   clean --dest <checkout> --before <file>               removes only what the checkout now has beyond the `before` snapshot
//   same --a <file> --b <file>                            exit 0 when the two snapshots list the same things
//   reset --dest <V>                                      V and its origin back to the fixture
// The marker is .git/osgk-v1-env.json. Settings: OSGK_PASEO_CLI (the harness CLI; the rehearsal points it at stub-paseo.mjs).
import {readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync, rmSync, readdirSync, realpathSync, copyFileSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir, homedir} from 'node:os';
import {createHash} from 'node:crypto';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(process.env.C7A_KIT ?? join(HERE, '../../../../../openspec-kit2'));
export const PAIR = {model: 'deepseek/deepseek-flash', thinking: 'low'};
export const MARKER = 'osgk-v1-env.json', GUARD = '.pi/extensions/osgk-test-guard.js';
export const OVERLAY_MESSAGE = 'Set the session settings and the test guard for this checkout';
const TIERS = ['default', 'first-line', 'extraordinary'];
const fail = (m, code = 1) => Object.assign(new Error(m), {code});
const WHO = {GIT_AUTHOR_NAME: 'kit', GIT_AUTHOR_EMAIL: 'kit@localhost', GIT_COMMITTER_NAME: 'kit', GIT_COMMITTER_EMAIL: 'kit@localhost'};
const run = (cwd, cmd, args, {env = {}, input, soft = false} = {}) => {
  const r = spawnSync(cmd, args, {cwd, encoding: 'utf8', maxBuffer: 1 << 28, input, env: {...process.env, ...env}});
  if (r.status && !soft) throw fail(`${cmd} ${args.join(' ')} failed in ${cwd}: ${(r.stderr || r.error?.message || '').trim().slice(0, 600)}`);
  return soft ? {ok: !r.status, out: r.stdout ?? '', err: r.stderr ?? ''} : r.stdout;
};
const git = (cwd, args, env) => run(cwd, 'git', ['-c', 'commit.gpgsign=false', '-c', 'core.autocrlf=false', ...args], {env});
const sha256 = f => createHash('sha256').update(readFileSync(f)).digest('hex');
const markerPath = d => join(d, '.git', MARKER);
export const readMarker = d => { try { return JSON.parse(readFileSync(markerPath(d), 'utf8')); } catch { return null; } };
const PASEO = () => process.env.OSGK_PASEO_CLI || 'paseo';
const paseo = (...a) => run(process.cwd(), PASEO(), a, {soft: true});
const json = s => { try { return JSON.parse(s); } catch { return null; } };
const real = p => { try { return realpathSync(p); } catch { return resolve(p); } };

// The overlay (D14): every role of the kit's configuration, every tier it defines, set to the pair, and launches asked for on escalation only.
export function overlayText(kitConfigText) {
  const roles = [...kitConfigText.matchAll(/^  ([a-z0-9][a-z0-9-]*):\s*$/gm)].map(m => m[1]);
  if (!roles.length) throw fail('v1-env (stop): the kit configuration names no role');
  return `# The test checkout's settings (live proof): launches asked for on escalation only, and the live-check pair for every role and tier.\nversion: 1\nlaunch-approval: ask-on-escalation\nroles:\n${roles.map(r => `  ${r}:\n${TIERS.map(t => `    ${t}:\n      model: ${PAIR.model}\n      thinking: ${PAIR.thinking}\n`).join('')}`).join('')}`;
}
export function overlay({dest, kit}) {
  dest = resolve(dest);
  const cfg = join(dest, kit, 'config', 'model-roles.yaml');
  if (!existsSync(cfg)) throw fail(`v1-env (stop): ${cfg} does not exist`);
  mkdirSync(join(dest, '.osgk'), {recursive: true});
  writeFileSync(join(dest, '.osgk', 'model-roles.yaml'), overlayText(readFileSync(cfg, 'utf8')));
  if (!existsSync(join(dest, GUARD))) { mkdirSync(join(dest, '.pi', 'extensions'), {recursive: true}); copyFileSync(join(K, 'pi', 'test-guard.js'), join(dest, GUARD)); }
  const date = git(dest, ['show', '-s', '--format=%cI', 'HEAD']).trim();
  git(dest, ['add', '-A']);
  git(dest, ['commit', '-q', '-m', OVERLAY_MESSAGE], {...WHO, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date});
  return git(dest, ['rev-parse', 'HEAD']).trim();
}

export function origin({dest, bare, marker = readMarker(resolve(dest))}) {
  dest = resolve(dest); bare = resolve(bare);
  if (existsSync(bare)) {
    if (marker?.origin !== bare) throw fail(`v1-env (owner-action): ${bare} exists and is not this checkout's recorded origin; it is not removed`);
    rmSync(bare, {recursive: true, force: true});
  }
  mkdirSync(bare, {recursive: true});
  git(bare, ['init', '-q', '--bare', '-b', 'main']);
  if (run(dest, 'git', ['remote'], {soft: true}).out.split('\n').includes('origin')) git(dest, ['remote', 'set-url', 'origin', bare]); else git(dest, ['remote', 'add', 'origin', bare]);
  git(dest, ['push', '-q', 'origin', 'main']);
  git(bare, ['symbolic-ref', 'HEAD', 'refs/heads/main']);
  git(dest, ['fetch', '-q', 'origin']);
  git(dest, ['remote', 'set-head', 'origin', 'main']);
  return {bare, tip: git(bare, ['rev-parse', 'refs/heads/main']).trim()};
}

export function build({source, at, dest, canonical, sweep, tag, predecessor, bundle, bare = null, replace = false}) {
  source = resolve(source); dest = resolve(dest); canonical = resolve(canonical); bundle = resolve(bundle);
  const old = readMarker(dest);
  if (existsSync(dest)) {
    if (!replace) throw fail(`v1-env (owner-action): ${dest} exists; pass --replace to rebuild a test checkout`);
    if (!old) throw fail(`v1-env (owner-action): ${dest} has no v1-environment marker; it is not removed`);
    rmSync(dest, {recursive: true, force: true});
  }
  const commit = git(source, ['rev-parse', '--verify', `${at}^{commit}`]).trim(), sweepFull = git(canonical, ['rev-parse', '--verify', `${sweep}^{commit}`]).trim();
  const date = git(source, ['show', '-s', '--format=%cI', commit]).trim(), fixed = {...WHO, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date};
  // 1. the import: the project's tree at the commit, without history or remote
  mkdirSync(dest, {recursive: true}); git(dest, ['init', '-q', '-b', 'main']);
  writeFileSync(markerPath(dest), JSON.stringify({building: true}) + '\n');
  const tar = spawnSync('git', ['-C', source, 'archive', '--format=tar', commit], {maxBuffer: 1 << 30});
  if (tar.status) throw fail(`git archive failed: ${tar.stderr}`);
  if (spawnSync('tar', ['-x', '-C', dest], {input: tar.stdout}).status) throw fail('tar failed');
  git(dest, ['add', '-A']); git(dest, ['commit', '-q', '--allow-empty', '-m', `Import ${source.split('/').pop()} at ${commit.slice(0, 8)}`], fixed);
  const imported = git(dest, ['rev-parse', 'HEAD']).trim();
  // 2. v1 at the sweep commit: a bundle from a clone of the canonical repository at that commit, applied by that clone's updater
  const tmp = mkdtempSync(join(tmpdir(), 'osgk-v1-build-')), clone = join(tmp, 'canonical');
  let upgrade, rel;
  try {
    run(tmp, 'git', ['clone', '-q', '--no-checkout', canonical, clone]); git(clone, ['checkout', '-q', sweepFull]);
    mkdirSync(dirname(bundle), {recursive: true});
    const predCommit = git(clone, ['rev-parse', '--verify', `${predecessor}^{commit}`]).trim();
    rel = json(run(clone, process.execPath, [join(clone, 'scripts', 'osgk-release-bundle.mjs'), tag, predecessor, predCommit, bundle]));
    if (!rel?.bundleSha256) throw fail('v1-env (stop): the release bundle was not built');
    const out = run(dest, process.execPath, [join(clone, '.openspec-kit', 'bin', 'osgk-updater.mjs'), 'upgrade', '--prepare', '--publish', '--target', dest, '--candidate', bundle,
      '--repository', rel.manifest?.repository ?? 'Domestic0641/openspec-governance-kit', '--tag', tag, '--source', sweepFull, '--bundle-sha256', rel.bundleSha256, '--manifest-sha256', rel.manifestSha256], {env: fixed, input: 'yes\n'});
    upgrade = json(out) ?? {};
    const extra = run(dest, 'git', ['worktree', 'list', '--porcelain'], {soft: true}).out.split('\n\n').map(b => ({path: /^worktree (.+)$/m.exec(b)?.[1], branch: /^branch refs\/heads\/(.+)$/m.exec(b)?.[1]})).filter(w => w.path && real(w.path) !== real(dest));
    if (extra.length !== 1 || !extra[0].branch) throw fail(`v1-env (stop): the updater left ${extra.length} worktrees, not one`);
    git(dest, ['merge', '-q', '--ff-only', extra[0].branch], fixed);
    git(dest, ['commit', '-q', '--amend', '--no-edit', '--reset-author'], fixed);   // the updater's commit carries its own author and time; the fixed ones make two builds equal
    git(dest, ['worktree', 'remove', '--force', extra[0].path]); git(dest, ['branch', '-D', '-q', extra[0].branch]); git(dest, ['worktree', 'prune']);
  } finally { rmSync(tmp, {recursive: true, force: true}); }
  const upgraded = git(dest, ['rev-parse', 'HEAD']).trim();
  // 3. the overlay commit, then the bare origin
  const overlaid = overlay({dest, kit: '.openspec-kit'});
  const marker = {source, at: commit, base: imported, sweep: sweepFull, tag, predecessor, bundle: {path: bundle, sha256: rel.bundleSha256, manifestSha256: rel.manifestSha256},
    commits: {import: imported, upgrade: upgraded, overlay: overlaid}, tree: git(dest, ['rev-parse', 'HEAD^{tree}']).trim(), origin: null, branch: 'main', fixture: {commit: overlaid, origin: null}};
  if (bare) { const o = origin({dest, bare, marker: old ?? marker}); marker.origin = o.bare; marker.fixture.origin = o.bare; }
  writeFileSync(markerPath(dest), JSON.stringify(marker, null, 2) + '\n');
  return {dest, ...marker, upgrade: {status: upgrade.status ?? null}};
}

export function register({dest, title}) {
  dest = resolve(dest);
  const list = a => json(paseo(...a, '--json').out);
  let project = (list(['project', 'ls']) ?? []).find(p => real(p.path) === real(dest));
  if (!project) { const r = paseo('project', 'create', dest, '--json'); if (!r.ok) throw fail(`v1-env (stop): project create failed: ${r.err.split('\n')[0]}`); project = (list(['project', 'ls']) ?? []).find(p => real(p.path) === real(dest)); }
  if (!project) throw fail(`v1-env (stop): no Paseo project for ${dest}`);
  let ws = (list(['workspace', 'ls']) ?? []).find(w => real(w.cwd) === real(dest) && w.project === project.name);
  if (!ws) { const r = paseo('workspace', 'create', '--isolation', 'local', '--path', dest, '--project', project.projectId, '--title', title, '--json'); ws = r.ok ? json(r.out) : null; if (!ws?.workspaceId) throw fail('v1-env (stop): workspace create failed'); }
  return {project: project.projectId, workspace: ws.workspaceId};
}

// ---- snapshot, clean, same, reset
const worktreesOf = dest => run(dest, 'git', ['worktree', 'list', '--porcelain'], {soft: true}).out.split('\n').filter(l => l.startsWith('worktree ')).map(l => l.slice(9)).filter(p => real(p) !== real(dest)).sort();
const branchesOf = dest => git(dest, ['for-each-ref', '--format=%(refname:short)', 'refs/heads']).split('\n').filter(Boolean).sort();
const originRefs = (dest, bare) => bare && existsSync(bare) ? Object.fromEntries(git(bare, ['for-each-ref', '--format=%(refname) %(objectname)']).split('\n').filter(Boolean).map(l => l.split(' '))) : {};
function paseoFolders(dest) {
  const root = join(homedir(), '.paseo', 'worktrees'), mine = real(join(dest, '.git')), out = [];
  let tops = []; try { tops = readdirSync(root); } catch { return out; }
  for (const t of tops) { let subs = []; try { subs = readdirSync(join(root, t)); } catch { continue; }
    for (const s of subs) { const d = join(root, t, s); if (!existsSync(join(d, '.git'))) continue;
      const c = run(d, 'git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], {soft: true}); if (c.ok && real(c.out.trim()) === mine) out.push(d); } }
  return out.sort();
}
const inside = (cwd, dest, folders) => !!cwd && (real(cwd) === real(dest) || real(cwd).startsWith(real(dest) + '/') || folders.some(f => real(cwd) === real(f) || real(cwd).startsWith(real(f) + '/')));
export function snapshot({dest, out = null}) {
  dest = resolve(dest);
  const marker = readMarker(dest) ?? json(existsSync(join(dest, '.git', 'osgk-test-env.json')) ? readFileSync(join(dest, '.git', 'osgk-test-env.json'), 'utf8') : ''), bare = marker?.origin ?? marker?.fixture?.remote?.url ?? null;
  const folders = paseoFolders(dest), wl = json(paseo('workspace', 'ls', '--json').out);
  if (!Array.isArray(wl)) throw fail('v1-env (stop): the Paseo workspace list cannot be read');
  const refs = originRefs(dest, bare);
  const snap = {dest, taken: new Date().toISOString(), origin: bare,
    workspaces: wl.filter(w => inside(w.cwd, dest, folders)).map(w => ({id: w.workspaceId, name: w.name ?? null, cwd: w.cwd})).sort((a, b) => a.id.localeCompare(b.id)),
    worktrees: worktreesOf(dest), branches: branchesOf(dest), paseoFolders: folders, originRefs: Object.keys(refs).sort(), tips: refs};
  if (out) writeFileSync(out, JSON.stringify(snap, null, 2) + '\n');
  return snap;
}
const keys = s => ({workspaces: s.workspaces.map(w => w.id), worktrees: s.worktrees, branches: s.branches, paseoFolders: s.paseoFolders, originRefs: s.originRefs});
export const same = (a, b) => JSON.stringify(keys(a)) === JSON.stringify(keys(b));
export function clean({dest, before}) {
  dest = resolve(dest);
  const b = typeof before === 'string' ? JSON.parse(readFileSync(before, 'utf8')) : before, a = snapshot({dest});
  const added = (x, y) => x.filter(v => !y.includes(v)), removed = {workspaces: [], worktrees: [], paseoFolders: [], branches: [], originRefs: []}, errors = [];
  for (const id of added(a.workspaces.map(w => w.id), b.workspaces.map(w => w.id))) { const r = paseo('workspace', 'archive', id); (r.ok ? removed.workspaces : errors).push(r.ok ? id : `${id}: ${r.err.split('\n')[0]}`); }
  for (const p of added(a.worktrees, b.worktrees)) { const r = run(dest, 'git', ['worktree', 'remove', '--force', p], {soft: true}); (r.ok ? removed.worktrees : errors).push(r.ok ? p : `${p}: ${r.err.split('\n')[0]}`); }
  git(dest, ['worktree', 'prune']);
  for (const f of added(a.paseoFolders, b.paseoFolders)) if (existsSync(f)) { rmSync(f, {recursive: true, force: true}); removed.paseoFolders.push(f); }
  for (const br of added(a.branches, b.branches)) { const r = run(dest, 'git', ['branch', '-D', '-q', br], {soft: true}); (r.ok ? removed.branches : errors).push(r.ok ? br : `${br}: ${r.err.split('\n')[0]}`); }
  for (const ref of added(a.originRefs, b.originRefs)) { const r = run(a.origin, 'git', ['update-ref', '-d', ref], {soft: true}); (r.ok ? removed.originRefs : errors).push(r.ok ? ref : `${ref}: ${r.err.split('\n')[0]}`); }
  const now = snapshot({dest}), moved = Object.keys(b.tips ?? {}).filter(r => now.tips[r] && now.tips[r] !== b.tips[r]);
  return {dest, removed, errors, tipsMoved: moved, left: Object.fromEntries(Object.entries(keys(now)).map(([k, v]) => [k, v.filter(x => !keys(b)[k].includes(x))]).filter(([, v]) => v.length))};
}
export function reset({dest}) {
  dest = resolve(dest);
  // V's marker, or T's test-env marker (fixture.commit, fixture.remote.url): T is reset to its recorded fixture the same way (found in the 7.5 dry run: `start: rebuild` dropped T's overlay and origin)
  const tm = (() => { try { const t = JSON.parse(readFileSync(join(dest, '.git', 'osgk-test-env.json'), 'utf8')); return t?.fixture?.commit ? {fixture: {commit: t.fixture.commit}, origin: t.fixture.remote?.url ?? null} : null; } catch { return null; } })();
  const m = readMarker(dest) ?? tm; if (!m?.fixture) throw fail(`v1-env (owner-action): ${dest} has no v1-environment or test-environment marker; it is not reset`);
  for (const w of worktreesOf(dest)) git(dest, ['worktree', 'remove', '--force', w]);
  git(dest, ['worktree', 'prune']);
  if (run(dest, 'git', ['symbolic-ref', '--short', '-q', 'HEAD'], {soft: true}).out.trim() !== 'main') git(dest, ['checkout', '-q', '-f', 'main']);
  for (const b of branchesOf(dest).filter(x => x !== 'main')) git(dest, ['branch', '-D', '-q', b]);
  rmSync(join(dest, '.osgk-worktrees'), {recursive: true, force: true});
  git(dest, ['reset', '-q', '--hard', m.fixture.commit]); git(dest, ['clean', '-q', '-fdx']);
  if (m.origin) { for (const ref of Object.keys(originRefs(dest, m.origin)).filter(r => r !== 'refs/heads/main')) git(m.origin, ['update-ref', '-d', ref]); git(m.origin, ['update-ref', 'refs/heads/main', m.fixture.commit]); git(dest, ['fetch', '-q', '-p', 'origin']); }
  return {dest, at: m.fixture.commit};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2), opt = k => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; }, verb = argv[0];
  const need = {build: ['--source', '--at', '--dest', '--canonical', '--sweep', '--tag', '--predecessor', '--bundle'], overlay: ['--dest', '--kit'], origin: ['--dest', '--bare'], register: ['--dest', '--title'], snapshot: ['--dest', '--out'], clean: ['--dest', '--before'], same: ['--a', '--b'], reset: ['--dest']}[verb];
  if (!need || need.some(k => !opt(k))) { console.error(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).slice(1, 14).map(l => l.slice(3)).join('\n')); process.exit(2); }
  try {
    let r;
    if (verb === 'build') r = build({source: opt('--source'), at: opt('--at'), dest: opt('--dest'), canonical: opt('--canonical'), sweep: opt('--sweep'), tag: opt('--tag'), predecessor: opt('--predecessor'), bundle: opt('--bundle'), bare: opt('--origin') ?? null, replace: argv.includes('--replace')});
    else if (verb === 'overlay') r = {commit: overlay({dest: opt('--dest'), kit: opt('--kit')})};
    else if (verb === 'origin') r = origin({dest: opt('--dest'), bare: opt('--bare')});
    else if (verb === 'register') r = register({dest: opt('--dest'), title: opt('--title')});
    else if (verb === 'snapshot') r = snapshot({dest: opt('--dest'), out: resolve(opt('--out'))});
    else if (verb === 'clean') r = clean({dest: opt('--dest'), before: resolve(opt('--before'))});
    else if (verb === 'same') { const ok = same(JSON.parse(readFileSync(opt('--a'), 'utf8')), JSON.parse(readFileSync(opt('--b'), 'utf8'))); console.log(ok ? 'same' : 'different'); process.exit(ok ? 0 : 1); }
    else r = reset({dest: opt('--dest')});
    console.log(JSON.stringify(r, null, 2)); process.exit(r.errors?.length ? 1 : 0);
  } catch (e) { console.error(e.message); process.exit(e.code ?? 1); }
}
