// Install, update, version, ignore and the rules block, on scratch repositories: a scratch kit repository made from this checkout's govkit/
// folder with two tags, and scratch projects with their own AGENTS.md, govkit.yaml and a capability file. Every folder is removed at the end.
import {test, describe, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, cpSync, writeFileSync, readFileSync, existsSync, mkdirSync, readdirSync, statSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {locateBlock, withBlock, blockText, BEGIN, END, parseManifest, sha256} from '../../govkit/bin/lib/install.mjs';

const here = join(import.meta.dirname, '..', '..');
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], {encoding: 'utf8'});
const GIT_ENV = {...process.env, GIT_AUTHOR_NAME: 'T', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 'T', GIT_COMMITTER_EMAIL: 't@example.com'};
const run = (cwd, script, ...args) => spawnSync(process.execPath, [script, ...args], {cwd, encoding: 'utf8', env: GIT_ENV});
const scratch = [];
const mk = prefix => { const d = mkdtempSync(join(tmpdir(), prefix)); scratch.push(d); return d; };
const repo = prefix => { const d = mk(prefix); git(d, 'init', '-q', '-b', 'main'); git(d, 'config', 'user.name', 'T'); git(d, 'config', 'user.email', 't@example.com'); return d; };
const files = dir => { const out = []; const walk = (d, rel) => { for (const n of readdirSync(d)) { if (n === '.git') continue; const f = join(d, n), r = rel ? `${rel}/${n}` : n; if (statSync(f).isDirectory()) walk(f, r); else out.push(r); } }; walk(dir, ''); return out.sort(); };
const snapshot = (dir, names) => Object.fromEntries(names.map(n => [n, existsSync(join(dir, n)) ? readFileSync(join(dir, n), 'utf8') : null]));

const PROJECT_AGENTS = '# My project\n\nOur own instructions, kept as written.\n';
const PROJECT_YAML = 'publication: balanced\n';
const CAPABILITY = '# notes\n\n## Requirements\n';
// A project: its own files committed, on main.
function project(prefix = 'govkit-proj-') {
  const d = repo(prefix);
  mkdirSync(join(d, 'capabilities'));
  writeFileSync(join(d, 'AGENTS.md'), PROJECT_AGENTS); writeFileSync(join(d, 'govkit.yaml'), PROJECT_YAML); writeFileSync(join(d, 'capabilities', 'notes.md'), CAPABILITY);
  git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'first');
  return d;
}
const OWN = ['AGENTS.md', 'govkit.yaml', 'capabilities/notes.md'];

let kit, kitCli;   // the scratch kit repository, with the tags govkit-v0.1.0 and govkit-v0.2.0
before(() => {
  kit = repo('govkit-kit-');
  cpSync(join(here, 'govkit'), join(kit, 'govkit'), {recursive: true});
  writeFileSync(join(kit, 'govkit', 'bin', 'lib', 'old-helper.mjs'), '// dropped by the second release\n');
  git(kit, 'add', '-A'); git(kit, 'commit', '-q', '-m', 'one'); git(kit, 'tag', '-a', 'govkit-v0.1.0', '-m', 'one');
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
  test('a fresh install runs the kit, writes only the kit\'s files, commits nothing and says what it wrote', () => {
    const p = project(), commits = git(p, 'rev-list', '--count', 'HEAD');
    const r = install(p);
    assert.equal(r.status, 0, r.stderr);
    for (const f of ['govkit/install.json', 'govkit/install-manifest.txt', 'govkit/bin/govkit.mjs', 'bin/govkit']) assert.ok(existsSync(join(p, f)), f);
    assert.ok(statSync(join(p, 'bin', 'govkit')).mode & 0o100, 'the launcher is executable');
    for (const f of ['audit', 'docs', 'PLAN.md', 'needs.md', 'trace.md']) assert.ok(!existsSync(join(p, 'govkit', f)), `${f} is not released`);
    assert.ok(!existsSync(join(p, 'govkit', 'bin', 'lib', 'old-helper.mjs')) && existsSync(join(p, 'govkit', 'bin', 'lib', 'new-helper.mjs')), 'the latest release is the default');
    assert.ok(!existsSync(join(p, 'docs', 'documentation-map.md')), 'no documentation map');
    assert.equal(git(p, 'rev-list', '--count', 'HEAD'), commits, 'nothing is committed');
    assert.deepEqual(snapshot(p, ['govkit.yaml', 'capabilities/notes.md']), {'govkit.yaml': PROJECT_YAML, 'capabilities/notes.md': CAPABILITY}, 'the project\'s own files are as they were');
    const agents = readFileSync(join(p, 'AGENTS.md'), 'utf8');
    assert.ok(agents.endsWith(`\n${PROJECT_AGENTS}`) && agents.startsWith(BEGIN) && agents.includes('bin/govkit update'));
    assert.match(r.stdout, /govkit\/install\.json/);
    assert.match(r.stdout, /Commit it on the default branch before a change is opened/);
    const rec = JSON.parse(readFileSync(join(p, 'govkit', 'install.json'), 'utf8'));
    assert.equal(rec.version, 'govkit-v0.2.0'); assert.equal(rec.source, kit); assert.equal(rec.commit, git(kit, 'rev-parse', 'govkit-v0.2.0^{commit}').trim());
    assert.equal(rec.files['govkit/design.md'], sha256(readFileSync(join(p, 'govkit', 'design.md'))));
    assert.ok(!('govkit/install.json' in rec.files) && rec.block.length === 64);
    assert.equal(parseManifest(readFileSync(join(p, 'govkit', 'install-manifest.txt'), 'utf8')).includes('install-manifest.txt'), true);
  });

  test('a release installed in a project runs: status works there, and a first command needs no records branch', () => {
    const p = project();
    assert.equal(install(p, '--version', 'govkit-v0.1.0').status, 0);
    commitAll(p);
    assert.ok(existsSync(join(p, 'govkit', 'bin', 'lib', 'old-helper.mjs')), '--version names the release');
    const s = spawnSync(join(p, 'bin', 'govkit'), ['status'], {cwd: p, encoding: 'utf8', env: GIT_ENV});
    assert.equal(s.status, 0, s.stderr);
    assert.match(s.stdout, /## Capabilities/);
    assert.equal(git(p, 'branch', '--list', 'records').trim(), '', 'the first command made no records branch');
  });

  test('settings: written with the defaults only when the project has none; .gitignore gains /.govkit/ and a working file is ignored', () => {
    const p = repo('govkit-proj-'); writeFileSync(join(p, 'README.md'), 'x\n'); writeFileSync(join(p, '.gitignore'), 'node_modules/'); commitAll(p, 'first');
    assert.equal(install(p).status, 0);
    assert.match(readFileSync(join(p, 'govkit.yaml'), 'utf8'), /^publication: manual$/m);
    assert.equal(readFileSync(join(p, '.gitignore'), 'utf8'), 'node_modules/\n/.govkit/\n');
    mkdirSync(join(p, '.govkit', 'drafts'), {recursive: true}); writeFileSync(join(p, '.govkit', 'drafts', 'x.md'), 'draft\n');
    assert.ok(!git(p, 'status', '--porcelain').includes('.govkit'));
    const q = project(); writeFileSync(join(q, '.gitignore'), '/.govkit/\n'); commitAll(q, 'ignore');
    assert.equal(install(q).status, 0); assert.equal(readFileSync(join(q, '.gitignore'), 'utf8'), '/.govkit/\n');
  });

  test('refusals change nothing and say what to do', () => {
    const refuses = (p, re, ...args) => { const before = files(p), r = install(p, ...args); assert.notEqual(r.status, 0); assert.match(r.stderr, re); assert.deepEqual(files(p), before, 'nothing was written'); return r; };
    const loose = mk('govkit-loose-');
    refuses(loose, /not the top folder of a git checkout/);
    const sub = project(); mkdirSync(join(sub, 'inner')); refuses(join(sub, 'inner'), /not the top folder of a git checkout/);
    const oldKit = project(); mkdirSync(join(oldKit, '.openspec-kit')); refuses(oldKit, /old kit.*\.openspec-kit/);
    const osgk = project(); writeFileSync(join(osgk, 'osgk'), '#!/bin/sh\n'); refuses(osgk, /old kit.*osgk/);
    const theirs = project(); mkdirSync(join(theirs, 'govkit')); writeFileSync(join(theirs, 'govkit', 'mine.txt'), 'm'); refuses(theirs, /govkit exists but is not an install of the kit/);
    const launch = project(); mkdirSync(join(launch, 'bin')); writeFileSync(join(launch, 'bin', 'govkit'), '#!/bin/sh\necho mine\n'); refuses(launch, /bin\/govkit exists and is not the kit's launcher/);
    refuses(kit, /the kit's own repository/);
    const broken = project(); writeFileSync(join(broken, 'AGENTS.md'), `${BEGIN}\nhalf a block\n`); refuses(broken, /markers-broken.*END marker.*missing/);
    const two = project(); writeFileSync(join(two, 'AGENTS.md'), `${blockText('a')}${blockText('b')}`); refuses(two, /markers-broken.*two/);
    const done = project(); assert.equal(install(done).status, 0); const r = install(done); assert.match(r.stderr, /already installed.*bin\/govkit update/);
    const bad = project(); assert.match(install(bad, '--version', 'govkit-v9.9.9').stderr, /no release govkit-v9\.9\.9; it has govkit-v0\.1\.0, govkit-v0\.2\.0/);
    const inProject = run(done, join(done, 'govkit', 'bin', 'govkit.mjs'), 'install', project()); assert.match(inProject.stderr, /not-the-kit/);
  });
});

describe('update and version', () => {
  test('version names the release, then a kit file once it differs; an update refuses on it, on an open change, and otherwise replaces the kit', () => {
    const p = project(); assert.equal(install(p, '--version', 'govkit-v0.1.0').status, 0); commitAll(p);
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
    const agents = join(p, 'AGENTS.md'), at = readFileSync(agents, 'utf8');
    writeFileSync(agents, at.replace('do not edit them', 'do edit them')); u = cli(p, 'update'); assert.match(u.stderr, /rules block in AGENTS\.md was edited/);
    writeFileSync(agents, at);
    // an open change
    git(p, 'branch', 'change/some-work'); u = cli(p, 'update'); assert.notEqual(u.status, 0); assert.match(u.stderr, /a change is open \(change\/some-work\)/);
    git(p, 'branch', '-q', '-D', 'change/some-work');
    assert.deepEqual(git(p, 'status', '--porcelain').trim(), '', 'every refusal left the project as it was');
    // the update
    const tagsBefore = git(p, 'tag', '-l'), refsBefore = git(p, 'for-each-ref', '--format=%(refname)');
    u = cli(p, 'update'); assert.equal(u.status, 0, u.stderr);
    assert.match(u.stdout, /Updated govkit-v0\.1\.0 to govkit-v0\.2\.0/);
    assert.ok(!existsSync(join(p, 'govkit', 'bin', 'lib', 'old-helper.mjs')), 'a dropped file is removed'); assert.ok(existsSync(join(p, 'govkit', 'bin', 'lib', 'new-helper.mjs')));
    assert.match(readFileSync(f, 'utf8'), /A line the second release adds\./);
    assert.deepEqual(snapshot(p, OWN.slice(1)), before, 'the project\'s own files are as they were');
    assert.ok(readFileSync(agents, 'utf8').endsWith(PROJECT_AGENTS));
    assert.equal(git(p, 'tag', '-l'), tagsBefore); assert.equal(git(p, 'for-each-ref', '--format=%(refname)'), refsBefore, 'no tag or history of the kit entered the project');
    v = cli(p, 'version'); assert.match(v.stdout, /^govkit-v0\.2\.0 /); assert.match(v.stdout, /match the release/);
    // already there
    u = cli(p, 'update'); assert.notEqual(u.status, 0); assert.match(u.stderr, /already at govkit-v0\.2\.0/);
    u = cli(p, 'update', '--version', 'govkit-v0.1.0'); assert.match(u.stderr, /earlier than govkit-v0\.2\.0|already/);
  });

  test('an update from an unreadable source changes nothing and says how to name another', () => {
    const p = project(); assert.equal(install(p, '--version', 'govkit-v0.1.0').status, 0); commitAll(p);
    const u = cli(p, 'update', '--from', join(tmpdir(), 'govkit-no-such-repository'));
    assert.notEqual(u.status, 0); assert.match(u.stderr, /could not be read.*--from <repository>/);
    assert.equal(git(p, 'status', '--porcelain').trim(), '');
    assert.equal(cli(p, 'update', '--from', kit).status, 0, 'a --from source works');
  });

  test('version in the kit\'s own repository says it is the source and names the latest tag; elsewhere it says the kit is missing', () => {
    const v = run(kit, kitCli, 'version'); assert.equal(v.status, 0, v.stderr);
    assert.match(v.stdout, /own repository.*latest release is govkit-v0\.2\.0/);
    const p = project(); const n = run(p, kitCli, 'version'); assert.notEqual(n.status, 0); assert.match(n.stderr, /not installed here/);
  });
});
