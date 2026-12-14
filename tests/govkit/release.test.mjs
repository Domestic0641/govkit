// The release command, in a scratch kit repository made from this checkout's govkit/ folder, with a local bare remote named origin and a
// second one that must never receive a tag. Every folder is removed at the end.
import {test, describe, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, cpSync, writeFileSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {nextTag} from '../../govkit/bin/lib/release.mjs';

const here = join(import.meta.dirname, '..', '..');
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], {encoding: 'utf8'});
const ENV = {...process.env, GIT_AUTHOR_NAME: 'T', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 'T', GIT_COMMITTER_EMAIL: 't@example.com'};
const scratch = [];
const mk = prefix => { const d = mkdtempSync(join(tmpdir(), prefix)); scratch.push(d); return d; };
after(() => { for (const d of scratch) rmSync(d, {recursive: true, force: true}); });
const yaml = exit => `publication: manual\ncheck:\n  command: ["node", "-e", "process.exit(${exit})"]\n  timeout: 30\n`;

// A scratch kit repository on main with a passing check; with remotes origin and other (bare) unless `remotes` is false.
function kitRepo({remotes = true} = {}) {
  const d = mk('govkit-rel-'), bare = {};
  git(d, 'init', '-q', '-b', 'main'); git(d, 'config', 'user.name', 'T'); git(d, 'config', 'user.email', 't@example.com');
  cpSync(join(here, 'govkit'), join(d, 'govkit'), {recursive: true});
  writeFileSync(join(d, 'govkit.yaml'), yaml(0));
  git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'kit');
  if (remotes) for (const n of ['origin', 'other']) { bare[n] = mk(`govkit-${n}-`); git(bare[n], 'init', '-q', '--bare'); git(d, 'remote', 'add', n, bare[n]); }
  return {d, bare};
}
const release = (d, kind) => spawnSync(process.execPath, [join(d, 'govkit', 'bin', 'govkit.mjs'), 'release', kind], {cwd: d, encoding: 'utf8', env: ENV});
const tags = d => git(d, 'tag', '-l').split('\n').filter(Boolean);

describe('release', () => {
  test('the next number: the first is govkit-v0.1.0, then each kind of bump from the highest tag', () => {
    for (const k of ['patch', 'minor', 'major']) assert.equal(nextTag([], k), 'govkit-v0.1.0');
    const have = ['govkit-v0.2.9', 'govkit-v0.10.1', 'govkit-v0.9.0', 'v7.0.0', 'govkit-v1.0'];
    assert.equal(nextTag(have, 'patch'), 'govkit-v0.10.2'); assert.equal(nextTag(have, 'minor'), 'govkit-v0.11.0'); assert.equal(nextTag(have, 'major'), 'govkit-v1.0.0');
  });

  test('a release is cut when the check passes: an annotated tag, announced check, pushed to origin and to no other remote', () => {
    const {d, bare} = kitRepo();
    let r = release(d, 'minor');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /running the project's check before the release: up to 30 s expected, stopped at 120 s/);
    assert.match(r.stdout, /Cut govkit-v0\.1\.0/); assert.match(r.stdout, /Pushed govkit-v0\.1\.0 to origin/); assert.match(r.stdout, /bin\/govkit install <project folder> --version govkit-v0\.1\.0/);
    assert.equal(git(d, 'cat-file', '-t', 'govkit-v0.1.0').trim(), 'tag', 'annotated');
    assert.equal(git(bare.origin, 'tag', '-l').trim(), 'govkit-v0.1.0'); assert.equal(git(bare.other, 'tag', '-l').trim(), '', 'no other remote got it');
    for (const [kind, want] of [['patch', 'govkit-v0.1.1'], ['minor', 'govkit-v0.2.0'], ['major', 'govkit-v1.0.0']]) {
      git(d, 'commit', '-q', '--allow-empty', '-m', `work before ${kind}`);
      r = release(d, kind); assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, new RegExp(`Cut ${want.replace(/\./g, '\\.')}`));
    }
    assert.deepEqual(tags(d).sort(), ['govkit-v0.1.0', 'govkit-v0.1.1', 'govkit-v0.2.0', 'govkit-v1.0.0']);
    assert.deepEqual(git(bare.origin, 'tag', '-l').split('\n').filter(Boolean).sort(), tags(d).sort());
  });

  test('a second release on a commit that already holds one is refused, names the tag, and runs no check', () => {
    const {d} = kitRepo();
    let r = release(d, 'patch'); assert.equal(r.status, 0, r.stderr);
    r = release(d, 'patch');
    assert.notEqual(r.status, 0); assert.match(r.stderr, /already-released.*govkit-v0\.1\.0/); assert.doesNotMatch(r.stdout, /running the project's check/);
    assert.deepEqual(tags(d), ['govkit-v0.1.0']);
  });

  test('with no origin the tag stays local and the release says so', () => {
    const {d} = kitRepo({remotes: false});
    const r = release(d, 'patch'); assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /no remote named origin, so the tag stays local/); assert.deepEqual(tags(d), ['govkit-v0.1.0']);
  });

  test('no tag when the check fails; the tag is made once it passes', () => {
    const {d, bare} = kitRepo();
    writeFileSync(join(d, 'govkit.yaml'), yaml(1)); git(d, 'commit', '-q', '-am', 'failing check');
    let r = release(d, 'patch');
    assert.notEqual(r.status, 0); assert.match(r.stderr, /check-failed.*no release is cut/); assert.deepEqual(tags(d), []); assert.equal(git(bare.origin, 'tag', '-l').trim(), '');
    writeFileSync(join(d, 'govkit.yaml'), yaml(0)); git(d, 'commit', '-q', '-am', 'passing check');
    r = release(d, 'patch'); assert.equal(r.status, 0, r.stderr); assert.deepEqual(tags(d), ['govkit-v0.1.0']);
  });

  test('a failed check reports every failing test name and flags incomplete or unrecognised output', () => {
    const tap = `TAP version 13
not ok 1 - alpha fails
  ---
  location: test/alpha.test.mjs:3:1
  error: AssertionError
  ...
not ok 2 - beta fails
  ---
  location: test/beta.test.mjs:7:1
  error: Error: beta broke
  ...
1..2
# tests 2
# pass 0
# fail 2
`;
    const {d} = kitRepo();
    const yamlWith = script => `publication: manual\ncheck:\n  command: ["node", "${script}"]\n  timeout: 30\n`;
    writeFileSync(join(d, 'check.mjs'), `process.stdout.write(${JSON.stringify(tap)}); process.exit(1);`);
    writeFileSync(join(d, 'govkit.yaml'), yamlWith('check.mjs'));
    git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'tap check');
    let r = release(d, 'patch');
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /Complete failure inventory \(tap\): 2 failing tests/);
    assert.match(r.stderr, /- alpha fails · test\/alpha\.test\.mjs:3/);
    assert.match(r.stderr, /- beta fails · test\/beta\.test\.mjs:7/);
    assert.match(r.stderr, /AssertionError/);
    assert.match(r.stderr, /Error: beta broke/);
    assert.deepEqual(tags(d), []);

    writeFileSync(join(d, 'check.mjs'), "console.log('plain output only'); process.exit(2);");
    git(d, 'commit', '-q', '-am', 'plain check');
    r = release(d, 'patch');
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /Exit: 2/);
    assert.match(r.stderr, /Unrecognised output/);
    assert.match(r.stderr, /plain output only/);
    assert.deepEqual(tags(d), []);

    writeFileSync(join(d, 'check.mjs'), `process.stdout.write(${JSON.stringify('TAP version 13\nnot ok 1 - lone failure\n')}); process.exit(1);`);
    git(d, 'commit', '-q', '-am', 'partial check');
    r = release(d, 'patch');
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /Incomplete failure inventory \(tap\)/);
    assert.match(r.stderr, /did not finish/);
    assert.match(r.stderr, /- lone failure/);
    assert.deepEqual(tags(d), []);
  });

  test('no tag off the default branch, with uncommitted changes, outside the kit\'s repository, or for a bad kind', () => {
    const {d} = kitRepo();
    git(d, 'checkout', '-q', '-b', 'side');
    let r = release(d, 'patch'); assert.notEqual(r.status, 0); assert.match(r.stderr, /not-the-default-branch.*on side.*default branch main/);
    git(d, 'checkout', '-q', 'main'); writeFileSync(join(d, 'govkit', 'design.md'), readFileSync(join(d, 'govkit', 'design.md'), 'utf8') + 'x\n');
    r = release(d, 'patch'); assert.notEqual(r.status, 0); assert.match(r.stderr, /uncommitted.*govkit\/design\.md/);
    git(d, 'checkout', '--', 'govkit/design.md');
    r = release(d, 'huge'); assert.match(r.stderr, /bad-kind/);
    const plain = mk('govkit-plain-'); git(plain, 'init', '-q', '-b', 'main');
    r = spawnSync(process.execPath, [join(d, 'govkit', 'bin', 'govkit.mjs'), 'release', 'patch'], {cwd: plain, encoding: 'utf8', env: ENV}); assert.match(r.stderr, /not-the-kit/);
    assert.deepEqual(tags(d), []);
  });

  test('the manifest check: a listed path the commit lacks stops the release', () => {
    const {d} = kitRepo();
    writeFileSync(join(d, 'govkit', 'install-manifest.txt'), readFileSync(join(d, 'govkit', 'install-manifest.txt'), 'utf8') + 'not-there\n'); git(d, 'commit', '-q', '-am', 'bad manifest');
    const r = release(d, 'patch'); assert.notEqual(r.status, 0); assert.match(r.stderr, /manifest-broken.*govkit\/not-there/); assert.deepEqual(tags(d), []);
  });

  test('the examples folder is in a release: it is listed in the manifest and a commit without it stops the release', () => {
    const {d} = kitRepo();
    assert.match(readFileSync(join(d, 'govkit', 'install-manifest.txt'), 'utf8'), /^examples$/m);
    assert.match(git(d, 'ls-tree', '--name-only', 'HEAD', 'govkit/examples/'), /govkit\/examples\/test-times\.mjs/);
    rmSync(join(d, 'govkit', 'examples'), {recursive: true}); git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'no examples');
    const r = release(d, 'patch'); assert.notEqual(r.status, 0); assert.match(r.stderr, /manifest-broken.*govkit\/examples/); assert.deepEqual(tags(d), []);
  });
});
