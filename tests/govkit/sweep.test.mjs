// `update --all`: in a scratch kit repository (this checkout's govkit/ folder, tagged govkit-v0.1.0 and govkit-v0.2.0, with a bare origin), over scratch projects
// under a scratch folder and one listed only by a stub Paseo. Nothing outside the scratch folders is read or written (HOME and PATH are set). Every folder is removed.
import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, cpSync, writeFileSync, readFileSync, mkdirSync, existsSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';

const here = join(import.meta.dirname, '..', '..');
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], {encoding: 'utf8'});
const ENV = {...process.env, GIT_AUTHOR_NAME: 'T', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 'T', GIT_COMMITTER_EMAIL: 't@example.com'};
const scratch = [];
const mk = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); scratch.push(d); return d; };
const repo = prefix => { const d = mk(prefix); git(d, 'init', '-q', '-b', 'main'); git(d, 'config', 'user.name', 'T'); git(d, 'config', 'user.email', 't@example.com'); return d; };
const commitAll = (p, m = 'x') => { git(p, 'add', '-A'); git(p, 'commit', '-q', '-m', m); };

let kit, kitCli, origin, stub, onlyV1;
// A stub Paseo: `project ls --json` prints the folders in its `.projects` file; `ls --global --json` prints none.
before(() => {
  origin = mk('govkit-origin-'); git(origin, 'init', '-q', '--bare');
  kit = repo('govkit-kit-'); git(kit, 'remote', 'add', 'origin', origin);
  cpSync(join(here, 'govkit'), join(kit, 'govkit'), {recursive: true});
  commitAll(kit, 'one'); git(kit, 'tag', '-a', 'govkit-v0.1.0', '-m', 'one');
  writeFileSync(join(kit, 'govkit', 'design.md'), readFileSync(join(kit, 'govkit', 'design.md'), 'utf8') + '\nA line the second release adds.\n');
  commitAll(kit, 'two'); git(kit, 'tag', '-a', 'govkit-v0.2.0', '-m', 'two');
  git(kit, 'push', '-q', 'origin', 'govkit-v0.1.0', 'govkit-v0.2.0');
  kitCli = join(kit, 'govkit', 'bin', 'govkit.mjs');
  onlyV1 = mk('govkit-origin1-'); git(onlyV1, 'init', '-q', '--bare');
  const d = mk('govkit-paseo-'); stub = join(d, 'paseo');
  writeFileSync(stub, '#!/bin/sh\nif [ "$1" = project ]; then cat "$0.projects" 2>/dev/null || echo "[]"; else echo "[]"; fi\n', {mode: 0o755});
});
after(() => { for (const d of scratch) rmSync(d, {recursive: true, force: true}); });

const project = (parent, name, version = 'govkit-v0.1.0') => {
  const p = join(parent, name); mkdirSync(p, {recursive: true}); git(p, 'init', '-q', '-b', 'main'); git(p, 'config', 'user.name', 'T'); git(p, 'config', 'user.email', 't@example.com');
  writeFileSync(join(p, 'README.md'), 'x\n'); commitAll(p, 'first');
  const r = spawnSync(process.execPath, [kitCli, 'install', p, '--version', version], {cwd: kit, encoding: 'utf8', env: ENV}); assert.equal(r.status, 0, r.stderr);
  commitAll(p, 'install'); return p;
};
const sweep = (cwd, args, extra = {}) => spawnSync(process.execPath, [join(cwd, 'govkit', 'bin', 'govkit.mjs'), 'update', '--all', ...args], {cwd, encoding: 'utf8', env: {...ENV, GOVKIT_PASEO_CLI: stub, HOME: mk('govkit-home-'), ...extra}});
const lineOf = (out, p) => out.split('\n').find(l => l.startsWith(`${p}:`));

test('update --all finds the projects under a folder and in Paseo, updates each, reports a refusal and a current one, and counts a project with a worktree once', () => {
  const folder = mk('govkit-dev-'), outside = mk('govkit-outside-');
  const a = project(folder, 'alpha'), b = project(folder, 'beta'), c = project(join(folder, 'group'), 'gamma', 'govkit-v0.2.0'), e = project(outside, 'echo');
  git(a, 'worktree', 'add', '-q', '-b', 'side', join(folder, 'alpha-linked'));   // a linked worktree of alpha, inside the folder searched
  writeFileSync(join(b, 'govkit', 'design.md'), readFileSync(join(b, 'govkit', 'design.md'), 'utf8') + 'my edit\n'); commitAll(b, 'edit a kit file');
  mkdirSync(join(folder, 'node_modules', 'dep'), {recursive: true}); project(join(folder, 'node_modules'), 'ignored');
  writeFileSync(`${stub}.projects`, JSON.stringify([{projectId: 'p1', name: 'echo', kind: 'git', path: e}, {projectId: 'p2', name: '/', kind: 'non_git', path: '/'}]));
  const r = sweep(kit, ['--in', folder]); assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /4 projects with the kit installed/);
  assert.match(lineOf(r.stdout, a), /Report: govkit-v0\.1\.0 -> govkit-v0\.2\.0 ·/);
  assert.match(lineOf(r.stdout, b), /refused: update-refused \(stop\): these kit files differ from the installed release govkit-v0\.1\.0: govkit\/design\.md \(edited\)/);
  assert.match(lineOf(r.stdout, c), /already current at govkit-v0\.2\.0/);
  assert.match(lineOf(r.stdout, e), /Report: govkit-v0\.1\.0 -> govkit-v0\.2\.0/, 'a project only Paseo lists is updated');
  assert.equal(r.stdout.split('\n').filter(l => l.includes('alpha')).length, 1, 'the linked worktree is not a second project');
  assert.ok(!r.stdout.includes('ignored'), 'a dependency folder is not searched');
  assert.match(readFileSync(join(a, 'govkit', 'design.md'), 'utf8'), /A line the second release adds\./); assert.match(readFileSync(join(b, 'govkit', 'design.md'), 'utf8'), /my edit/);
  assert.doesNotMatch(r.stdout, /later release than/, 'the source holds every release the kit does');
  // run elsewhere than in the kit, and with --in alone
  const out = sweep(a, []); assert.notEqual(out.status, 0); assert.match(out.stderr, /not-the-kit.*kit's own repository/);
  assert.match(spawnSync(process.execPath, [kitCli, 'update', '--in', folder], {cwd: kit, encoding: 'utf8', env: ENV}).stderr, /--in goes with --all/);
});

test('with Paseo unreadable the folder is still searched and the report says Paseo\'s projects were not', () => {
  const folder = mk('govkit-dev-'), p = project(folder, 'alpha');
  const r = sweep(kit, ['--in', folder], {GOVKIT_PASEO_CLI: join(folder, 'no-such-paseo')}); assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Paseo's projects were not searched/); assert.match(lineOf(r.stdout, p), /Report: govkit-v0\.1\.0 -> govkit-v0\.2\.0/);
  assert.ok(existsSync(join(p, 'govkit', 'install.json')));
});

test('the sweep says when the kit here holds a later release than the source the projects update from', () => {
  const folder = mk('govkit-dev-'), p = project(folder, 'alpha');
  const rec = join(p, 'govkit', 'install.json'), j = JSON.parse(readFileSync(rec, 'utf8')); j.source = onlyV1; writeFileSync(rec, JSON.stringify(j, null, 2) + '\n'); commitAll(p, 'a source with one release');
  git(kit, 'push', '-q', onlyV1, 'govkit-v0.1.0');
  const r = sweep(kit, ['--in', folder]); assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /The kit here holds govkit-v0\.2\.0, a later release than .* has \(govkit-v0\.1\.0\)/); assert.match(lineOf(r.stdout, p), /already current at govkit-v0\.1\.0/);
});
