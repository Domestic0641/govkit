// `update --all`: in a scratch kit repository (this checkout's govkit/ folder, tagged govkit-v0.1.0 and govkit-v0.2.0, with a bare origin), over scratch projects
// under a scratch folder and one listed only by a stub Paseo. Nothing outside the scratch folders is read or written (HOME and PATH are set). Every folder is removed.
// The scratch kit is built once; projects are installed with install() in process; the first case runs `update --all` as the command, the others call sweep().
import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, cpSync, writeFileSync, readFileSync, mkdirSync, existsSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {install, update, STARTER_NOTICE, DROPPED_SETTINGS_PREFIX} from '../../govkit/bin/lib/install.mjs';
import {sweep as runSweep} from '../../govkit/bin/lib/sweep.mjs';
import {newRepo} from './fixtures.mjs';

const here = join(import.meta.dirname, '..', '..');
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], {encoding: 'utf8'});
const ENV = {...process.env, GIT_AUTHOR_NAME: 'T', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 'T', GIT_COMMITTER_EMAIL: 't@example.com'};
const scratch = [];
const mk = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); scratch.push(d); return d; };
const repo = prefix => { const d = mk(prefix); newRepo(d); return d; };
const commitAll = (p, m = 'x') => { git(p, 'add', '-A'); git(p, 'commit', '-q', '-m', m); };

let kit, kitCli, origin, stub, onlyV1;
let hostHome;   // the folder install() would write the host model file into, so it never reaches the real one
const templates = {};
// A stub Paseo: `project ls --json` prints the folders in its `.projects` file; `ls --global --json` prints none.
before(() => {
  origin = mk('govkit-origin-'); git(origin, 'init', '-q', '--bare');
  kit = repo('govkit-kit-'); git(kit, 'remote', 'add', 'origin', origin);
  cpSync(join(here, 'govkit'), join(kit, 'govkit'), {recursive: true});
  rmSync(join(kit, 'govkit', 'examples', 'python'), {recursive: true});   // the first release predates the starter files
  commitAll(kit, 'one'); git(kit, 'tag', '-a', 'govkit-v0.1.0', '-m', 'one');
  cpSync(join(here, 'govkit', 'examples', 'python'), join(kit, 'govkit', 'examples', 'python'), {recursive: true});
  writeFileSync(join(kit, 'govkit', 'design.md'), readFileSync(join(kit, 'govkit', 'design.md'), 'utf8') + '\nA line the second release adds.\n');
  commitAll(kit, 'two'); git(kit, 'tag', '-a', 'govkit-v0.2.0', '-m', 'two');
  git(kit, 'push', '-q', 'origin', 'govkit-v0.1.0', 'govkit-v0.2.0');
  kitCli = join(kit, 'govkit', 'bin', 'govkit.mjs');
  onlyV1 = mk('govkit-origin1-'); git(onlyV1, 'init', '-q', '--bare');
  hostHome = mk('govkit-host-');
  const d = mk('govkit-paseo-'); stub = join(d, 'paseo');
  writeFileSync(stub, '#!/bin/sh\nif [ "$1" = project ]; then cat "$0.projects" 2>/dev/null || echo "[]"; else echo "[]"; fi\n', {mode: 0o755});
  for (const version of ['govkit-v0.1.0', 'govkit-v0.2.0']) {
    const p = repo(`govkit-tpl-${version}-`);
    writeFileSync(join(p, 'README.md'), 'x\n'); commitAll(p, 'first');
    install({project: p, version, cwd: kit, env: {...ENV, HOME: hostHome, XDG_CONFIG_HOME: join(hostHome, '.config')}});
    commitAll(p, 'install');
    templates[version] = p;
  }
});
after(() => { for (const d of scratch) rmSync(d, {recursive: true, force: true}); });

const project = (parent, name, version = 'govkit-v0.1.0') => {
  const p = join(parent, name); mkdirSync(parent, {recursive: true});
  cpSync(templates[version], p, {recursive: true});
  return p;
};
const sweep = (cwd, args, extra = {}) => spawnSync(process.execPath, [join(cwd, 'govkit', 'bin', 'govkit.mjs'), 'update', '--all', ...args], {cwd, encoding: 'utf8', env: {...ENV, GOVKIT_PASEO_CLI: stub, HOME: mk('govkit-home-'), ...extra}});
// The library's own sweep, with the same environment the command gets.
const sweepIn = (folder, extra = {}) => runSweep({kitTop: kit, folder, env: {...ENV, GOVKIT_PASEO_CLI: stub, HOME: mk('govkit-home-'), ...extra}}).output;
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
  assert.equal(r.stdout.split(STARTER_NOTICE).length, 2, 'two projects got the starter files, and the notice is said once');
  assert.ok(!sweepIn(folder).includes(STARTER_NOTICE), 'a second update does not repeat it');
  // with Paseo unreadable the folder is still searched
  const unread = sweepIn(folder, {GOVKIT_PASEO_CLI: join(folder, 'no-such-paseo')});
  assert.match(unread, /Paseo's projects were not searched/); assert.match(lineOf(unread, a), /already current at govkit-v0\.2\.0/);
  assert.ok(existsSync(join(a, 'govkit', 'install.json')));
  // run elsewhere than in the kit, and with --in alone
  const out = sweep(a, []); assert.notEqual(out.status, 0); assert.match(out.stderr, /not-the-kit.*kit's own repository/);
  assert.match(spawnSync(process.execPath, [kitCli, 'update', '--in', folder], {cwd: kit, encoding: 'utf8', env: ENV}).stderr, /--in goes with --all/);
});

test('the sweep says when the kit here holds a later release than the source the projects update from', () => {
  const folder = mk('govkit-dev-'), p = project(folder, 'alpha');
  const rec = join(p, 'govkit', 'install.json'), j = JSON.parse(readFileSync(rec, 'utf8')); j.source = onlyV1; writeFileSync(rec, JSON.stringify(j, null, 2) + '\n'); commitAll(p, 'a source with one release');
  git(kit, 'push', '-q', onlyV1, 'govkit-v0.1.0');
  const out = sweepIn(folder);
  assert.match(out, /The kit here holds govkit-v0\.2\.0, a later release than .* has \(govkit-v0\.1\.0\)/); assert.match(lineOf(out, p), /already current at govkit-v0\.1\.0/);
});

test('an already-current update splits research.md and says so before the Report line; one that cannot be split is refused and the next project still updates', () => {
  const folder = mk('govkit-dev-'), p = project(folder, 'beta', 'govkit-v0.2.0');
  const e = n => `entry: ${n}\nkind: note\nrecord: research\naction: planning\nroute: pending\ndate: 2026-01-05\nsession: s\nauthority: none needed\nbase: abc1234\nsummary: Entry ${n}\nconcerns: x\n\n## Finding\nF${n}.\n`;
  commitRecords({repo: p, files: [{path: 'research.md', content: `# Research\n\n---\n\n${e(1)}\n---\n\n${e(2)}`}], message: 'legacy'});
  const out = update({project: p, version: 'govkit-v0.2.0', from: origin}).output.split('\n');
  const at = out.findIndex(l => /Split research\.md .* into 2 files/.test(l));
  assert.ok(at >= 0 && at < out.findIndex(l => l.startsWith('Report:')), out.join('\n'));
  const bad = project(folder, 'alpha', 'govkit-v0.2.0');
  const broken = 'entry: ?\nkind: note\nsummary: No number\n\n## Finding\nF.\n';
  commitRecords({repo: bad, files: [{path: 'research.md', content: `# Research\n\n---\n\n${broken}`}], message: 'legacy'});
  assert.throws(() => update({project: bad, version: 'govkit-v0.2.0', from: origin}), /research-split-refused/);
  assert.ok(git(bad, 'show', 'records:research.md'));
  const swept = sweepIn(folder);
  assert.match(lineOf(swept, bad), /: refused: research-split-refused/); assert.match(lineOf(swept, p), /already current/);
});

test('V6: update under always leaves merged change branches unpushed when records.remote is set, and pushes them without it', () => {
  for (const [label, recordsLine, expectPushed] of [
    ['with records.remote: none', 'records:\n  remote: none\n', false],
    ['without records.remote', '', true],
  ]) {
    const folder = mk('govkit-dev-'), p = project(folder, 'proj', 'govkit-v0.1.0'), orig = mk('govkit-p-orig-');
    git(orig, 'init', '-q', '--bare'); git(p, 'remote', 'add', 'origin', orig);
    writeFileSync(join(p, 'govkit.yaml'), `publication: always\n${recordsLine}`);
    commitAll(p, 'settings'); git(p, 'push', '-q', 'origin', 'main');
    // One open change holding a govkit plan
    git(p, 'checkout', '-q', '-b', 'change/open-one');
    mkdirSync(join(p, 'plans', 'open-one'), {recursive: true});
    writeFileSync(join(p, 'plans', 'open-one', 'change.md'), '# Intent\n');
    commitAll(p, 'open change'); git(p, 'checkout', '-q', 'main');
    const out = update({project: p, version: 'govkit-v0.2.0', from: origin}).output;
    assert.match(out, /pushed: main/);
    const onOrigin = git(orig, 'branch', '--list', 'change/open-one').trim();
    if (expectPushed) {
      assert.ok(onOrigin, `${label}: change branch pushed`);
      assert.doesNotMatch(out, /Change branches were not pushed/);
    } else {
      assert.equal(onOrigin, '', `${label}: change branch NOT pushed`);
      assert.match(out, /Change branches were not pushed/);
    }
  }
});

test('V3: update and update --all warn on dropped govkit.yaml settings and stay silent for a clean project', () => {
  const countLiteral = (text, needle) => text.split(needle).length - 1;

  // Direct `update` on v0.1.0 -> v0.2.0
  const directFolder = mk('govkit-dev-');
  const dirty = project(directFolder, 'dropped-proj', 'govkit-v0.1.0');
  const clean = project(directFolder, 'clean-proj', 'govkit-v0.1.0');
  writeFileSync(join(dirty, 'govkit.yaml'), 'publication: manual\nplanning:\n  read_budget_lines: 100\ncheck:\n  none: docs only\n');
  commitAll(dirty, 'dropped settings');
  writeFileSync(join(clean, 'govkit.yaml'), 'publication: manual\ncheck:\n  command: ["node", "-e", "1"]\n');
  commitAll(clean, 'clean settings');

  const dirtyOut = update({project: dirty, version: 'govkit-v0.2.0', from: origin}).output;
  assert.equal(countLiteral(dirtyOut, DROPPED_SETTINGS_PREFIX), 1, dirtyOut);
  const dirtyLines = dirtyOut.trim().split('\n');
  const dirtyWarnAt = dirtyLines.findIndex(l => l.startsWith(DROPPED_SETTINGS_PREFIX));
  assert.ok(dirtyWarnAt >= 0 && dirtyWarnAt < dirtyLines.findIndex(l => l.startsWith('Report:')), dirtyOut);
  assert.match(dirtyLines[dirtyWarnAt], /planning\.read_budget_lines/);
  assert.match(dirtyLines[dirtyWarnAt], /check\.none/);

  const cleanOut = update({project: clean, version: 'govkit-v0.2.0', from: origin}).output;
  assert.equal(countLiteral(cleanOut, DROPPED_SETTINGS_PREFIX), 0, cleanOut);

  // `update --all` on separate projects still at v0.1.0
  const sweepFolder = mk('govkit-dev-');
  const dirtySweep = project(sweepFolder, 'dropped-sweep', 'govkit-v0.1.0');
  const cleanSweep = project(sweepFolder, 'clean-sweep', 'govkit-v0.1.0');
  writeFileSync(join(dirtySweep, 'govkit.yaml'), 'publication: manual\nplanning:\n  read_budget_lines: 100\ncheck:\n  none: docs only\n');
  commitAll(dirtySweep, 'dropped settings');
  writeFileSync(join(cleanSweep, 'govkit.yaml'), 'publication: manual\ncheck:\n  command: ["node", "-e", "1"]\n');
  commitAll(cleanSweep, 'clean settings');

  const swept = sweepIn(sweepFolder);
  assert.match(lineOf(swept, dirtySweep), /Report: govkit-v0\.1\.0 -> govkit-v0\.2\.0 ·/);
  assert.match(lineOf(swept, cleanSweep), /Report: govkit-v0\.1\.0 -> govkit-v0\.2\.0 ·/);
  const dirtySweepLines = swept.split('\n').filter(l => l.startsWith(`${dirtySweep}:`) && l.includes(DROPPED_SETTINGS_PREFIX));
  assert.equal(dirtySweepLines.length, 1, swept);
  assert.match(dirtySweepLines[0], /planning\.read_budget_lines/);
  assert.match(dirtySweepLines[0], /check\.none/);
  assert.equal(swept.split('\n').filter(l => l.startsWith(`${cleanSweep}:`) && l.includes(DROPPED_SETTINGS_PREFIX)).length, 0, swept);
  assert.equal(countLiteral(swept, DROPPED_SETTINGS_PREFIX), 1, swept);
});
