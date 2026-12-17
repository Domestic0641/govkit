// Install, update, version, ignore and the rules block, on scratch repositories: a scratch kit repository made from this checkout's govkit/
// folder with two tags, and scratch projects with their own AGENTS.md, govkit.yaml and a capability file. Every folder is removed at the end.
import {test, describe, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, cpSync, writeFileSync, readFileSync, existsSync, mkdirSync, readdirSync, statSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {locateBlock, withBlock, blockText, BEGIN, END, parseManifest, sha256} from '../../govkit/bin/lib/install.mjs';
import {inRepo} from '../govkit/fixtures.mjs';

const here = join(import.meta.dirname, '..', '..');
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], {encoding: 'utf8'});
const GIT_ENV = {...process.env, GIT_AUTHOR_NAME: 'T', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 'T', GIT_COMMITTER_EMAIL: 't@example.com'};
const scratch = [];
const mk = prefix => { const d = mkdtempSync(join(tmpdir(), prefix)); scratch.push(d); return d; };
// A stub Paseo: `ls --global --json` prints the agents in its `.json` file (none by default); `project ls --json` prints none.
const stubDir = mkdtempSync(join(tmpdir(), 'govkit-paseo-')); scratch.push(stubDir);
const PASEO = join(stubDir, 'paseo');
writeFileSync(PASEO, '#!/bin/sh\nif [ "$1" = ls ]; then cat "$0.json" 2>/dev/null || echo "[]"; else echo "[]"; fi\n', {mode: 0o755});
const agents = list => writeFileSync(`${PASEO}.json`, JSON.stringify(list));
const run = (cwd, script, ...args) => spawnSync(process.execPath, [script, ...args], {cwd, encoding: 'utf8', env: {...GIT_ENV, GOVKIT_PASEO_CLI: PASEO}});
const repo = prefix => { const d = mk(prefix); git(d, 'init', '-q', '-b', 'main'); git(d, 'config', 'user.name', 'T'); git(d, 'config', 'user.email', 't@example.com'); return d; };
const files = dir => { const out = []; const walk = (d, rel) => { for (const n of readdirSync(d)) { if (n === '.git') continue; const f = join(d, n), r = rel ? `${rel}/${n}` : n; if (statSync(f).isDirectory()) walk(f, r); else out.push(r); } }; walk(dir, ''); return out.sort(); };
const snapshot = (dir, names) => Object.fromEntries(names.map(n => [n, existsSync(join(dir, n)) ? readFileSync(join(dir, n), 'utf8') : null]));

const PROJECT_AGENTS = '# My project\n\nOur own instructions, kept as written.\n';
const PROJECT_YAML = 'publication: balanced\n';
const CAPABILITY = '# notes\n\n## Requirements\n';
// Turns a repository into a project: its own files committed, on main.
function initProject(d) {
  mkdirSync(join(d, 'capabilities'));
  writeFileSync(join(d, 'AGENTS.md'), PROJECT_AGENTS); writeFileSync(join(d, 'govkit.yaml'), PROJECT_YAML); writeFileSync(join(d, 'capabilities', 'notes.md'), CAPABILITY);
  git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'first');
}
// A project: its own files committed, on main.
function project(prefix = 'govkit-proj-') {
  const d = repo(prefix);
  initProject(d);
  return d;
}
const OWN = ['AGENTS.md', 'govkit.yaml', 'capabilities/notes.md'];

let kit, kitCli;   // the scratch kit repository, with the tags govkit-v0.1.0 and govkit-v0.2.0
before(() => {
  kit = repo('govkit-kit-');
  cpSync(join(here, 'govkit'), join(kit, 'govkit'), {recursive: true});
  const oldGuide = join(kit, 'govkit', 'standards', 'testing-guide.md');
  const newGuide = join(kit, 'govkit', 'records', 'testing-guide.md');
  if (!existsSync(oldGuide)) cpSync(newGuide, oldGuide);
  rmSync(newGuide, {force: true});
  writeFileSync(join(kit, 'govkit', 'bin', 'lib', 'old-helper.mjs'), '// dropped by the second release\n');
  git(kit, 'add', '-A'); git(kit, 'commit', '-q', '-m', 'one'); git(kit, 'tag', '-a', 'govkit-v0.1.0', '-m', 'one');
  rmSync(join(kit, 'govkit', 'standards', 'testing-guide.md'), {force: true});
  for (const rel of ['standards/testing-guide.md', 'records/testing-guide.md']) {
    const source = join(here, 'govkit', rel);
    if (existsSync(source)) cpSync(source, join(kit, 'govkit', rel));
  }
  rmSync(join(kit, 'govkit', 'bin', 'lib', 'old-helper.mjs'));
  writeFileSync(join(kit, 'govkit', 'bin', 'lib', 'new-helper.mjs'), '// added by the second release\n');
  writeFileSync(join(kit, 'govkit', 'design.md'), readFileSync(join(kit, 'govkit', 'design.md'), 'utf8') + '\nA line the second release adds.\n');
  git(kit, 'add', '-A'); git(kit, 'commit', '-q', '-m', 'two'); git(kit, 'tag', '-a', 'govkit-v0.2.0', '-m', 'two');
  kitCli = join(kit, 'govkit', 'bin', 'govkit.mjs');
});
after(() => { for (const d of scratch) rmSync(d, {recursive: true, force: true}); });

const install = (p, ...args) => run(kit, kitCli, 'install', p, ...args);
const cli = (p, ...args) => run(p, join(p, 'govkit', 'bin', 'govkit.mjs'), ...args);
const commitAll = (p, msg = 'install') => { git(p, 'add', '-A'); git(p, 'commit', '-q', '-m', msg); };

describe('the rules block', () => {
  const block = blockText('## Rules\n\nOne rule.\n');
  test('no markers: the block is added at the top, the text kept whole', () => {
    const out = withBlock('# Mine\n\ntext\n', block);
    assert.ok(out.startsWith(BEGIN) && out.endsWith('# Mine\n\ntext\n'));
    assert.equal(withBlock('', block), block);
  });
  test('one block: only what is between the markers changes', () => {
    const first = withBlock('before\n', block), second = withBlock(first + 'after\n', blockText('## Other\n'));
    assert.ok(second.endsWith('after\n') && !second.includes('One rule.') && second.includes('## Other'));
    assert.equal(withBlock(first, block), first);
  });
  test('a marker missing is refused', () => {
    for (const t of [`${BEGIN}\ntext\n`, `text\n${END}\n`]) assert.throws(() => withBlock(t, block), /markers-broken.*missing/);
  });
  test('a doubled marker is refused', () => {
    assert.throws(() => withBlock(`${block}${block}`, block), /markers-broken.*two/);
    assert.equal(locateBlock('a line that mentions <!-- BEGIN GOVKIT STATIC RULES mid-line\n').none, true);
  });
});

describe('install', () => {
  test('a fresh install runs the kit, writes only the kit\'s files, commits nothing and says what it wrote', () => inRepo(p => {
    initProject(p);
    const commits = git(p, 'rev-list', '--count', 'HEAD');
    const r = install(p);
    assert.equal(r.status, 0, r.stderr);
    for (const f of ['govkit/install.json', 'govkit/install-manifest.txt', 'govkit/bin/govkit.mjs', 'bin/govkit']) assert.ok(existsSync(join(p, f)), f);
    assert.ok(existsSync(join(p, 'govkit', 'records', 'testing-guide.md')), 'new template path is installed');
    assert.ok(!existsSync(join(p, 'govkit', 'standards', 'testing-guide.md')), 'old template path is absent');
    assert.ok(statSync(join(p, 'bin', 'govkit')).mode & 0o100, 'the launcher is executable');
    assert.equal(readFileSync(join(p, 'govkit/rules/workers.md'), 'utf8'), readFileSync(join(kit, 'govkit/rules/workers.md'), 'utf8'), 'the workers rule is installed from the release');
    for (const f of ['audit', 'docs', 'PLAN.md', 'needs.md', 'trace.md']) assert.ok(!existsSync(join(p, 'govkit', f)), `${f} is not released`);
    assert.ok(!existsSync(join(p, 'govkit', 'bin', 'lib', 'old-helper.mjs')) && existsSync(join(p, 'govkit', 'bin', 'lib', 'new-helper.mjs')), 'the latest release is the default');
    assert.ok(!existsSync(join(p, 'docs', 'documentation-map.md')), 'no documentation map');
    assert.equal(git(p, 'rev-list', '--count', 'HEAD'), commits, 'nothing is committed');
    assert.deepEqual(snapshot(p, ['govkit.yaml', 'capabilities/notes.md']), {'govkit.yaml': PROJECT_YAML, 'capabilities/notes.md': CAPABILITY}, 'the project\'s own files are as they were');
    const agents = readFileSync(join(p, 'AGENTS.md'), 'utf8');
    assert.ok(agents.endsWith(`\n${PROJECT_AGENTS}`) && agents.startsWith(BEGIN) && agents.includes('bin/govkit update'));
    assert.ok(!agents.slice(agents.indexOf(BEGIN), agents.indexOf(END)).includes('# A worker that is out'), 'the workers rule is not always loaded');
    assert.match(r.stdout, /govkit\/install\.json/);
    assert.match(r.stdout, /Commit it on the default branch before a change is opened/);
    const rec = JSON.parse(readFileSync(join(p, 'govkit', 'install.json'), 'utf8'));
    assert.equal(rec.version, 'govkit-v0.2.0'); assert.equal(rec.source, kit); assert.equal(rec.commit, git(kit, 'rev-parse', 'govkit-v0.2.0^{commit}').trim());
    assert.equal(rec.files['govkit/design.md'], sha256(readFileSync(join(p, 'govkit', 'design.md'))));
    assert.ok(!('govkit/install.json' in rec.files) && rec.block.length === 64);
    assert.equal(rec.launcher, sha256(readFileSync(join(p, 'bin', 'govkit'))), 'the record holds the launcher\'s hash');
    assert.equal(parseManifest(readFileSync(join(p, 'govkit', 'install-manifest.txt'), 'utf8')).includes('install-manifest.txt'), true);
  }));

  test('a release installed in a project runs: status works there, and a first command needs no records branch', () => inRepo(p => {
    initProject(p);
    assert.equal(install(p, '--version', 'govkit-v0.1.0').status, 0);
    commitAll(p);
    assert.ok(existsSync(join(p, 'govkit', 'bin', 'lib', 'old-helper.mjs')), '--version names the release');
    const s = spawnSync(join(p, 'bin', 'govkit'), ['status'], {cwd: p, encoding: 'utf8', env: GIT_ENV});
    assert.equal(s.status, 0, s.stderr);
    assert.match(s.stdout, /## Capabilities/);
    assert.equal(git(p, 'branch', '--list', 'records').trim(), '', 'the first command made no records branch');
  }));

  test('settings: written with the defaults only when the project has none; .gitignore gains /.govkit/ and a working file is ignored', () => {
    inRepo(p => {
      writeFileSync(join(p, 'README.md'), 'x\n'); writeFileSync(join(p, '.gitignore'), 'node_modules/'); commitAll(p, 'first');
      assert.equal(install(p).status, 0);
      assert.match(readFileSync(join(p, 'govkit.yaml'), 'utf8'), /^publication: manual$/m);
      assert.equal(readFileSync(join(p, '.gitignore'), 'utf8'), 'node_modules/\n/.govkit/\n');
      mkdirSync(join(p, '.govkit', 'drafts'), {recursive: true}); writeFileSync(join(p, '.govkit', 'drafts', 'x.md'), 'draft\n');
      assert.ok(!git(p, 'status', '--porcelain').includes('.govkit'));
    });
    inRepo(q => {
      initProject(q); writeFileSync(join(q, '.gitignore'), '/.govkit/\n'); commitAll(q, 'ignore');
      assert.equal(install(q).status, 0); assert.equal(readFileSync(join(q, '.gitignore'), 'utf8'), '/.govkit/\n');
    });
  });

  test('refusals change nothing and say what to do', () => {
    const refuses = (p, re, ...args) => { const before = files(p), r = install(p, ...args); assert.notEqual(r.status, 0); assert.match(r.stderr, re); assert.deepEqual(files(p), before, 'nothing was written'); return r; };
    const loose = mk('govkit-loose-');
    refuses(loose, /not the top folder of a git checkout/);
    inRepo(sub => { initProject(sub); mkdirSync(join(sub, 'inner')); refuses(join(sub, 'inner'), /not the top folder of a git checkout/); });
    inRepo(oldKit => { initProject(oldKit); mkdirSync(join(oldKit, '.openspec-kit')); refuses(oldKit, /old kit.*\.openspec-kit/); });
    inRepo(osgk => { initProject(osgk); writeFileSync(join(osgk, 'osgk'), '#!/bin/sh\n'); refuses(osgk, /old kit.*osgk/); });
    inRepo(theirs => { initProject(theirs); mkdirSync(join(theirs, 'govkit')); writeFileSync(join(theirs, 'govkit', 'mine.txt'), 'm'); refuses(theirs, /govkit exists but is not an install of the kit/); });
    inRepo(launch => { initProject(launch); mkdirSync(join(launch, 'bin')); writeFileSync(join(launch, 'bin', 'govkit'), '#!/bin/sh\necho mine\n'); refuses(launch, /bin\/govkit exists and is not the kit's launcher/); });
    refuses(kit, /the kit's own repository/);
    inRepo(broken => { initProject(broken); writeFileSync(join(broken, 'AGENTS.md'), `${BEGIN}\nhalf a block\n`); refuses(broken, /markers-broken.*END marker.*missing/); });
    inRepo(two => { initProject(two); writeFileSync(join(two, 'AGENTS.md'), `${blockText('a')}${blockText('b')}`); refuses(two, /markers-broken.*two/); });
    inRepo(done => {
      initProject(done); assert.equal(install(done).status, 0); const r = install(done); assert.match(r.stderr, /already installed.*bin\/govkit update/);
      const inProject = run(done, join(done, 'govkit', 'bin', 'govkit.mjs'), 'install', project()); assert.match(inProject.stderr, /not-the-kit/);
    });
    inRepo(bad => { initProject(bad); assert.match(install(bad, '--version', 'govkit-v9.9.9').stderr, /no release govkit-v9\.9\.9; it has govkit-v0\.1\.0, govkit-v0\.2\.0/); });
  });
});

// A change branch with a govkit plan and one commit on it: in a worktree of its own, or (worktree false) with no worktree left. Returns {branch, wt}.
function change(p, name, {worktree = true, plan = true, files = {}, message} = {}) {
  const wt = join(mk('govkit-wt-'), 'tree');
  git(p, 'worktree', 'add', '-q', '-b', `change/${name}`, wt);
  if (plan) { mkdirSync(join(wt, 'plans', name), {recursive: true}); writeFileSync(join(wt, 'plans', name, 'plan.md'), `# plan ${name}\n`); }
  for (const [f, t] of Object.entries(files)) writeFileSync(join(wt, f), t);
  writeFileSync(join(wt, `${name}.txt`), 'work\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', message ?? `work on ${name}`);
  if (!worktree) git(p, 'worktree', 'remove', '--force', wt);
  return {branch: `change/${name}`, wt};
}
const tip = (p, ref) => git(p, 'rev-parse', ref).trim();
const holds = (p, branch, ref = 'main') => { try { git(p, 'merge-base', '--is-ancestor', ref, branch); return true; } catch { return false; } };
const installed = (version = 'govkit-v0.1.0') => { const p = project(); assert.equal(install(p, '--version', version).status, 0); commitAll(p); return p; };
const installedIn = (repo, version = 'govkit-v0.1.0') => { initProject(repo); assert.equal(install(repo, '--version', version).status, 0); commitAll(repo); return repo; };
const bare = () => { const d = mk('govkit-origin-'); git(d, 'init', '-q', '--bare'); return d; };
const reportOf = r => r.stdout.trim().split('\n').at(-1);

describe('update and version', () => {
  test('version names the release, then a kit file once it differs; an update refuses on edits and replaces the kit, committing it on main', () => inRepo(p => {
    installedIn(p);
    assert.ok(existsSync(join(p, 'govkit', 'standards', 'testing-guide.md')), 'first release installed the old guide');
    const before = snapshot(p, OWN.slice(1));
    let v = cli(p, 'version'); assert.equal(v.status, 0, v.stderr);
    assert.match(v.stdout, new RegExp(`^govkit-v0\\.1\\.0 \\(commit ${git(kit, 'rev-parse', 'govkit-v0.1.0^{commit}').trim().slice(0, 9)}\\), installed from ${kit}\\n`));
    assert.match(v.stdout, /match the release/);
    // an edited kit file
    const f = join(p, 'govkit', 'design.md'), orig = readFileSync(f, 'utf8');
    writeFileSync(f, orig + 'my edit\n');
    v = cli(p, 'version'); assert.match(v.stdout, /differ from the release: govkit\/design\.md/);
    let u = cli(p, 'update'); assert.notEqual(u.status, 0); assert.match(u.stderr, /govkit\/design\.md \(edited\)/);
    assert.equal(readFileSync(f, 'utf8'), orig + 'my edit\n'); assert.ok(existsSync(join(p, 'govkit', 'bin', 'lib', 'old-helper.mjs')), 'a refusal changes nothing');
    writeFileSync(f, orig);
    // a missing kit file
    rmSync(join(p, 'govkit', 'rules', 'always.md'));
    u = cli(p, 'update'); assert.match(u.stderr, /govkit\/rules\/always\.md \(missing\)/); git(p, 'checkout', '--', 'govkit/rules/always.md');
    // an edited rules block
    const agentsFile = join(p, 'AGENTS.md'), at = readFileSync(agentsFile, 'utf8');
    writeFileSync(agentsFile, at.replace('do not edit them', 'do edit them')); u = cli(p, 'update'); assert.match(u.stderr, /rules block in AGENTS\.md was edited/);
    writeFileSync(agentsFile, at);
    assert.deepEqual(git(p, 'status', '--porcelain').trim(), '', 'every refusal left the project as it was');
    // the update
    const tagsBefore = git(p, 'tag', '-l'), commits = Number(git(p, 'rev-list', '--count', 'main'));
    u = cli(p, 'update'); assert.equal(u.status, 0, u.stderr);
    assert.ok(existsSync(join(p, 'govkit', 'records', 'testing-guide.md')), 'new template path is installed');
    assert.ok(!existsSync(join(p, 'govkit', 'standards', 'testing-guide.md')), 'upgrade removed the old guide');
    assert.match(u.stdout, /Updated govkit-v0\.1\.0 to govkit-v0\.2\.0 and committed it on main/);
    assert.equal(reportOf(u), 'Report: govkit-v0.1.0 -> govkit-v0.2.0 · merged: none · skipped: none · pushed: none');
    assert.equal(Number(git(p, 'rev-list', '--count', 'main')), commits + 1, 'one commit on main');
    assert.match(git(p, 'log', '-1', '--format=%s'), /govkit-v0\.1\.0.*govkit-v0\.2\.0/); assert.equal(git(p, 'status', '--porcelain').trim(), '', 'everything written is committed');
    assert.ok(!existsSync(join(p, 'govkit', 'bin', 'lib', 'old-helper.mjs')), 'a dropped file is removed'); assert.ok(existsSync(join(p, 'govkit', 'bin', 'lib', 'new-helper.mjs')));
    assert.match(readFileSync(f, 'utf8'), /A line the second release adds\./);
    assert.deepEqual(snapshot(p, OWN.slice(1)), before, 'the project\'s own files are as they were');
    assert.ok(readFileSync(agentsFile, 'utf8').endsWith(PROJECT_AGENTS));
    assert.equal(git(p, 'tag', '-l'), tagsBefore, 'no tag of the kit entered the project');
    v = cli(p, 'version'); assert.match(v.stdout, /^govkit-v0\.2\.0 /); assert.match(v.stdout, /match the release/);
    // already there: not a refusal; an earlier release is
    u = cli(p, 'update'); assert.equal(u.status, 0, u.stderr); assert.match(u.stdout, /already current at govkit-v0\.2\.0/);
    assert.equal(reportOf(u), 'Report: govkit-v0.2.0 -> govkit-v0.2.0 · merged: none · skipped: none · pushed: none');
    assert.equal(Number(git(p, 'rev-list', '--count', 'main')), commits + 1, 'a current project gets no commit');
    u = cli(p, 'update', '--version', 'govkit-v0.1.0'); assert.notEqual(u.status, 0); assert.match(u.stderr, /earlier than govkit-v0\.2\.0/);
  }));

  test('the launcher is replaced, refused when edited, and replaced without a recorded hash when it matches a launcher a release wrote; version names a differing one', () => {
    let ok;
    inRepo(p => {
    installedIn(p);
    const launcher = join(p, 'bin', 'govkit');
    const rec = () => JSON.parse(readFileSync(join(p, 'govkit', 'install.json'), 'utf8'));
    assert.equal(rec().launcher, sha256(readFileSync(launcher)), 'the record holds the launcher\'s hash');
    writeFileSync(launcher, readFileSync(launcher, 'utf8') + '# mine\n'); commitAll(p, 'edit the launcher');
    assert.match(cli(p, 'version').stdout, /differ from the release: bin\/govkit \(the launcher\)/);
    const head = tip(p, 'HEAD'), u = cli(p, 'update');
    assert.notEqual(u.status, 0); assert.match(u.stderr, /launcher bin\/govkit was edited/); assert.equal(tip(p, 'HEAD'), head); assert.match(rec().version, /v0\.1\.0/);
    git(p, 'checkout', 'HEAD~1', '--', 'bin/govkit'); commitAll(p, 'restore it');
    // an old record: no launcher hash, and a launcher that is the kit's
    const r = rec(); delete r.launcher; writeFileSync(join(p, 'govkit', 'install.json'), JSON.stringify(r, null, 2) + '\n'); commitAll(p, 'an old record');
    assert.doesNotMatch(cli(p, 'version').stdout, /launcher/);
    ok = cli(p, 'update'); assert.equal(ok.status, 0, ok.stderr); assert.equal(rec().launcher, sha256(readFileSync(launcher)));
    });
    // an old record and a launcher that is not the kit's is refused
    inRepo(q => {
    installedIn(q); const rq = JSON.parse(readFileSync(join(q, 'govkit', 'install.json'), 'utf8')); delete rq.launcher;
    writeFileSync(join(q, 'govkit', 'install.json'), JSON.stringify(rq, null, 2) + '\n'); writeFileSync(join(q, 'bin', 'govkit'), '#!/bin/sh\necho mine\n'); commitAll(q, 'x');
    ok = cli(q, 'update'); assert.notEqual(ok.status, 0); assert.match(ok.stderr, /launcher bin\/govkit was edited/);
    });
  });

  test('a merged change branch, one with no govkit plan and one whose plan ended do not block an update; a main checkout off main or dirty is refused with nothing changed', () => {
    inRepo(p => {
    installedIn(p);
    change(p, 'merged'); git(p, 'merge', '-q', '--no-edit', 'change/merged');
    change(p, 'noplan', {plan: false});
    const ended = change(p, 'ended', {files: {}, message: 'withdrawn: ended (plan ended)\n\nGovkit-Action: planning\nGovkit-Route: withdrawn\nGovkit-Target: plan ended\nGovkit-To: withdrawn\nGovkit-Session: s1'});
    void ended;
    const heads = ['change/merged', 'change/noplan', 'change/ended'].map(b => tip(p, b));
    const u = cli(p, 'update'); assert.equal(u.status, 0, u.stderr); assert.match(reportOf(u), /merged: none · skipped: none/);
    assert.deepEqual(['change/merged', 'change/noplan', 'change/ended'].map(b => tip(p, b)), heads, 'leftover branches are left alone');
    });
    // off main, then dirty: each refused, nothing changed
    inRepo(q => {
    installedIn(q); const head = tip(q, 'HEAD');
    git(q, 'checkout', '-q', '-b', 'side');
    let r = cli(q, 'update'); assert.notEqual(r.status, 0); assert.match(r.stderr, /on side.*default branch main/); assert.equal(tip(q, 'HEAD'), head);
    git(q, 'checkout', '-q', 'main'); writeFileSync(join(q, 'notes.txt'), 'mine\n');
    r = cli(q, 'update'); assert.notEqual(r.status, 0); assert.match(r.stderr, /uncommitted changes \(notes\.txt\)/); assert.equal(tip(q, 'HEAD'), head);
    assert.ok(existsSync(join(q, 'govkit', 'bin', 'lib', 'old-helper.mjs')), 'nothing was written');
    rmSync(join(q, 'notes.txt'));
    assert.equal(cli(q, 'update').status, 0);
    });
  });

  test('main is pushed to origin under balanced, not under manual; under always the merged change branches go too', () => {
    const settle = (publication, withChange) => {
      const p = installed(), o = bare(); git(p, 'remote', 'add', 'origin', o); writeFileSync(join(p, 'govkit.yaml'), `publication: ${publication}\n`); git(p, 'add', '-A'); git(p, 'commit', '-q', '--allow-empty', '-m', 'policy'); git(p, 'push', '-q', 'origin', 'main');
      const c = withChange ? change(p, 'work') : null; if (c) git(p, 'push', '-q', 'origin', c.branch);
      const r = cli(p, 'update'); assert.equal(r.status, 0, r.stderr);
      return {p, o, r, c};
    };
    let x = settle('manual', true);
    assert.notEqual(tip(x.o, 'refs/heads/main'), tip(x.p, 'main'), 'manual pushes nothing'); assert.match(reportOf(x.r), /pushed: none$/);
    x = settle('balanced', true);
    assert.equal(tip(x.o, 'refs/heads/main'), tip(x.p, 'main')); assert.match(reportOf(x.r), /merged: change\/work · skipped: none · pushed: main$/);
    assert.notEqual(tip(x.o, 'refs/heads/change/work'), tip(x.p, 'change/work'), 'balanced leaves a change branch alone');
    x = settle('always', true);
    assert.equal(tip(x.o, 'refs/heads/change/work'), tip(x.p, 'change/work')); assert.match(reportOf(x.r), /pushed: main, change\/work$/);
  });

  test('an update brings open changes along: a clean one with a worktree, one with no worktree, and names the conflicting, edited and busy ones; a later run catches a freed one up', () => inRepo(p => {
    installedIn(p);
    writeFileSync(join(p, 'shared.txt'), 'base\n'); commitAll(p, 'shared');
    const a = change(p, 'clean'), b = change(p, 'bare', {worktree: false});
    const c = change(p, 'clash', {files: {'shared.txt': 'theirs\n'}}), d = change(p, 'edited'), e = change(p, 'busy');
    writeFileSync(join(p, 'shared.txt'), 'ours\n'); commitAll(p, 'main moves on');
    writeFileSync(join(d.wt, 'unsaved.txt'), 'draft\n');
    agents([{id: 'a1', status: 'running', cwd: join(e.wt, 'src')}, {id: 'a2', status: 'idle', cwd: a.wt}]);
    const tips = [c, d, e].map(x => tip(p, x.branch)), worktrees = git(p, 'worktree', 'list').split('\n').filter(Boolean).length;
    const u = cli(p, 'update'); assert.equal(u.status, 0, u.stderr);
    assert.ok(holds(p, a.branch) && holds(a.wt, 'HEAD'), 'the branch and the worktree hold the update');
    assert.ok(existsSync(join(a.wt, 'govkit', 'bin', 'lib', 'new-helper.mjs')), 'the worktree holds the new kit file');
    assert.ok(holds(p, b.branch), 'a change with no worktree is merged'); assert.equal(git(p, 'worktree', 'list').split('\n').filter(Boolean).length, worktrees, 'no scratch worktree is left');
    assert.ok(readFileSync(join(p, 'shared.txt'), 'utf8') === 'ours\n');
    assert.deepEqual([c, d, e].map(x => tip(p, x.branch)), tips, 'a skipped change is left as it was'); assert.ok(![c, d, e].some(x => holds(p, x.branch)));
    assert.equal(readFileSync(join(d.wt, 'unsaved.txt'), 'utf8'), 'draft\n');
    assert.match(u.stdout, /change\/clash \(the merge conflicts\)/); assert.match(u.stdout, /change\/edited \(uncommitted changes in its worktree \(unsaved\.txt\)\)/); assert.match(u.stdout, /change\/busy \(an agent is running in its worktree/);
    assert.equal(reportOf(u).includes('merged: change/bare, change/clean'), true);
    // the edit is committed, the agent is gone: a second run on the current project catches both up; the conflict stays
    git(d.wt, 'add', '-A'); git(d.wt, 'commit', '-q', '-m', 'save'); agents([]);
    const u2 = cli(p, 'update'); assert.equal(u2.status, 0, u2.stderr); assert.match(u2.stdout, /already current at govkit-v0\.2\.0/);
    assert.ok(holds(p, d.branch) && holds(p, e.branch), 'both were merged once they were free'); assert.ok(!holds(p, c.branch));
    assert.match(reportOf(u2), /merged: change\/busy, change\/edited · skipped: change\/clash \(the merge conflicts\)/);
    agents([]);
  }));

  test('Paseo that cannot be read skips nothing and is said once', () => inRepo(p => {
    installedIn(p); const a = change(p, 'one'), b = change(p, 'two');
    const r = spawnSync(process.execPath, [join(p, 'govkit', 'bin', 'govkit.mjs'), 'update'], {cwd: p, encoding: 'utf8', env: {...GIT_ENV, GOVKIT_PASEO_CLI: join(stubDir, 'no-such-paseo')}});
    assert.equal(r.status, 0, r.stderr); assert.equal(r.stdout.split('Paseo could not be read').length - 1, 1);
    assert.ok(holds(p, a.branch) && holds(p, b.branch));
  }));

  test('an update from an unreadable source changes nothing and says how to name another', () => inRepo(p => {
    installedIn(p);
    const u = cli(p, 'update', '--from', join(tmpdir(), 'govkit-no-such-repository'));
    assert.notEqual(u.status, 0); assert.match(u.stderr, /could not be read.*--from <repository>/);
    assert.equal(git(p, 'status', '--porcelain').trim(), '');
    assert.equal(cli(p, 'update', '--from', kit).status, 0, 'a --from source works');
  }));

  test('version in the kit\'s own repository says it is the source and names the latest tag; elsewhere it says the kit is missing', () => {
    const v = run(kit, kitCli, 'version'); assert.equal(v.status, 0, v.stderr);
    assert.match(v.stdout, /own repository.*latest release is govkit-v0\.2\.0/);
    inRepo(p => { initProject(p); const n = run(p, kitCli, 'version'); assert.notEqual(n.status, 0); assert.match(n.stderr, /not installed here/); });
  });
});

describe('the visible notice, the commit hooks line and the check notice', () => {
  const NOTICE = "> Managed by govkit. This section is replaced on every update; put the project's own rules outside it.";
  const NO_CHECK = /This project names no check: nothing is run before a merge\./;

  test('the block starts with the visible notice, once, and the repository\'s own block carries it', () => {
    assert.ok(blockText('## Rules\n').startsWith(`${BEGIN}\n${NOTICE}\n\n`));
    assert.equal(blockText(`${NOTICE}\n\n## Rules\n`), blockText('## Rules\n'), 'a release that renders the line itself does not double it');
    inRepo(p => {
      initProject(p); assert.equal(install(p).status, 0);
      assert.ok(readFileSync(join(p, 'AGENTS.md'), 'utf8').startsWith(`${BEGIN}\n${NOTICE}\n\n`));
    });
    const own = readFileSync(join(here, 'AGENTS.md'), 'utf8');
    assert.ok(own.includes(`\n${BEGIN}\n${NOTICE}\n\n`), 'this repository\'s own block');
  });

  test('an update over a block that lacks the notice replaces it, and does not take it for an edit', () => inRepo(p => {
    installedIn(p);
    const f = join(p, 'AGENTS.md'), text = readFileSync(f, 'utf8'), old = text.replace(`${NOTICE}\n\n`, '');
    assert.notEqual(old, text);
    writeFileSync(f, old);
    const recFile = join(p, 'govkit', 'install.json'), rec = JSON.parse(readFileSync(recFile, 'utf8'));
    rec.block = sha256(old.slice(old.indexOf(BEGIN), old.indexOf(END) + END.length + 1)); writeFileSync(recFile, JSON.stringify(rec, null, 2) + '\n');
    commitAll(p, 'an older release\'s block');
    const u = cli(p, 'update'); assert.equal(u.status, 0, u.stderr);
    const now = readFileSync(f, 'utf8');
    assert.ok(now.includes(`${BEGIN}\n${NOTICE}\n\n`) && now.endsWith(PROJECT_AGENTS));
    assert.equal(git(p, 'status', '--porcelain').trim(), '');
  }));

  test('an update that commits says the commit hooks were not run, and the Report stays the last line; one that commits nothing does not say it', () => inRepo(p => {
    installedIn(p);
    const u = cli(p, 'update'); assert.equal(u.status, 0, u.stderr);
    assert.match(u.stdout, /The project's commit hooks were not run for this commit, because it holds only the kit's files\./);
    assert.match(reportOf(u), /^Report: govkit-v0\.1\.0 -> govkit-v0\.2\.0 /);
    const again = cli(p, 'update'); assert.equal(again.status, 0, again.stderr);
    assert.doesNotMatch(again.stdout, /commit hooks/);
  }));

  test('install and update say once that no check is named, and say nothing when a command or none is set', () => {
    inRepo(p => {
      initProject(p); const r = install(p); assert.equal(r.status, 0, r.stderr);
      assert.match(r.stdout, NO_CHECK); assert.ok(r.stdout.trim().split('\n').at(-1).startsWith('This project names no check'), 'the last line of the install');
      commitAll(p);
      const u = cli(p, 'update'); assert.equal(u.status, 0, u.stderr);
      assert.match(u.stdout, NO_CHECK); assert.equal(u.stdout.trim().split('\n').at(-2).startsWith('This project names no check'), true, 'just before the Report line');
      assert.match(reportOf(u), /^Report: /);
    });
    for (const yaml of ['check:\n  command: ["node", "-e", "1"]\n', 'check:\n  none: "a documentation project"\n']) inRepo(q => {
      initProject(q); writeFileSync(join(q, 'govkit.yaml'), yaml); commitAll(q, 'settings'); assert.equal(install(q, '--version', 'govkit-v0.1.0').status, 0); commitAll(q);
      const i = cli(q, 'version'); assert.equal(i.status, 0);
      const v = cli(q, 'update'); assert.equal(v.status, 0, v.stderr); assert.doesNotMatch(v.stdout, NO_CHECK);
    });
    inRepo(fresh => {
      initProject(fresh); writeFileSync(join(fresh, 'govkit.yaml'), 'check:\n  none: "no tests here"\n'); commitAll(fresh, 'settings');
      const r2 = install(fresh); assert.equal(r2.status, 0, r2.stderr); assert.doesNotMatch(r2.stdout, NO_CHECK);
    });
    inRepo(fresh2 => {
      initProject(fresh2); writeFileSync(join(fresh2, 'govkit.yaml'), 'check:\n  command: ["a"]\n'); commitAll(fresh2, 'settings');
      assert.doesNotMatch(install(fresh2).stdout, NO_CHECK);
    });
  });
});
