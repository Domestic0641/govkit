// The release command, in a scratch kit repository made from this checkout's govkit/ folder, with a local bare remote named origin and a
// second one that must never receive a tag. Every folder is removed at the end.
// The kit is committed once for the file and copied per case, remotes added per case. The cases call release() in process; one runs the command itself.
import {test, describe, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, cpSync, writeFileSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {release as cutRelease} from '../../govkit/bin/lib/release.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';

const here = join(import.meta.dirname, '..', '..');
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], {encoding: 'utf8'});
const ENV = {...process.env, GIT_AUTHOR_NAME: 'T', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 'T', GIT_COMMITTER_EMAIL: 't@example.com'};
const scratch = [];
const mk = prefix => { const d = mkdtempSync(join(tmpdir(), prefix)); scratch.push(d); return d; };
after(() => { for (const d of scratch) rmSync(d, {recursive: true, force: true}); });
const yaml = exit => `publication: manual\ncheck:\n  command: ["node", "-e", "console.log('not ok 1 - lone failure'); process.exit(${exit})"]\n  timeout: 30\n`;

// The scratch kit repository on main with a passing check, committed once.
let base;
before(() => {
  base = mk('govkit-rel-base-');
  git(base, 'init', '-q', '-b', 'main'); git(base, 'config', 'user.name', 'T'); git(base, 'config', 'user.email', 't@example.com');
  cpSync(join(here, 'govkit'), join(base, 'govkit'), {recursive: true});
  writeFileSync(join(base, 'govkit.yaml'), yaml(0));
  git(base, 'add', '-A'); git(base, 'commit', '-q', '-m', 'kit');
});
// A copy of it; with remotes origin and other (bare) unless `remotes` is false.
function kitRepo({remotes = true} = {}) {
  const d = mk('govkit-rel-'), bare = {};
  cpSync(base, d, {recursive: true});
  if (remotes) for (const n of ['origin', 'other']) { bare[n] = mk(`govkit-${n}-`); git(bare[n], 'init', '-q', '--bare'); git(d, 'remote', 'add', n, bare[n]); }
  return {d, bare};
}
// release() in process: what the command prints is the lines it says, then its output. A refusal is returned as its message.
function release(d, kind) {
  const said = [];
  try { const r = cutRelease({repo: d, kind, say: l => said.push(l)}); return {status: 0, stdout: said.map(l => `${l}\n`).join('') + r.output, stderr: ''}; }
  catch (e) { if (!(e instanceof Refusal)) throw e; return {status: 1, stdout: said.map(l => `${l}\n`).join(''), stderr: e.message}; }
}
const releaseCli = (d, kind) => spawnSync(process.execPath, [join(d, 'govkit', 'bin', 'govkit.mjs'), 'release', kind], {cwd: d, encoding: 'utf8', env: ENV});
const tags = d => git(d, 'tag', '-l').split('\n').filter(Boolean);

describe('release', () => {
  test('a release is cut when the check passes: an annotated tag, announced check, pushed to origin and to no other remote', () => {
    const {d, bare} = kitRepo();
    let r = releaseCli(d, 'minor');   // the command itself, once
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /running the project's check before the release: up to 30 s expected, stopped at 120 s/);
    assert.match(r.stdout, /Cut govkit-v0\.1\.0/); assert.match(r.stdout, /Pushed govkit-v0\.1\.0 to origin/); assert.match(r.stdout, /bin\/govkit install <project folder> --version govkit-v0\.1\.0/);
    assert.equal(git(d, 'cat-file', '-t', 'govkit-v0.1.0').trim(), 'tag', 'annotated');
    assert.equal(git(bare.origin, 'tag', '-l').trim(), 'govkit-v0.1.0'); assert.equal(git(bare.other, 'tag', '-l').trim(), '', 'no other remote got it');
    for (const [kind, want] of [['major', 'govkit-v1.0.0']]) {
      git(d, 'commit', '-q', '--allow-empty', '-m', `work before ${kind}`);
      r = release(d, kind); assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, new RegExp(`Cut ${want.replace(/\./g, '\\.')}`));
    }
    assert.deepEqual(tags(d).sort(), ['govkit-v0.1.0', 'govkit-v1.0.0']);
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
    assert.notEqual(r.status, 0); assert.match(r.stderr, /check-failed.*no release is cut/); assert.match(r.stderr, /not ok 1 - lone failure/); assert.deepEqual(tags(d), []); assert.equal(git(bare.origin, 'tag', '-l').trim(), '');
    writeFileSync(join(d, 'govkit.yaml'), `${yaml(0)}  feature:\n    command: ["node", "-e", "console.log('not ok 1 - feature failure'); process.exit(1)"]\n    timeout: 30\n    sets:\n      slow.mjs:\n        - govkit\n`); git(d, 'commit', '-q', '-am', 'failing feature set');
    r = release(d, 'patch'); assert.match(r.stderr, /check-failed[\s\S]*feature failure/, 'a release runs every feature set'); assert.deepEqual(tags(d), []);
    writeFileSync(join(d, 'govkit.yaml'), yaml(0)); git(d, 'commit', '-q', '-am', 'passing check');
    r = release(d, 'patch'); assert.equal(r.status, 0, r.stderr); assert.deepEqual(tags(d), ['govkit-v0.1.0']);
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
    r = release(plain, 'patch'); assert.match(r.stderr, /not-the-kit/);
    assert.deepEqual(tags(d), []);
  });

  test('the manifest check: a listed path the commit lacks stops the release', () => {
    const {d} = kitRepo();
    writeFileSync(join(d, 'govkit', 'install-manifest.txt'), readFileSync(join(d, 'govkit', 'install-manifest.txt'), 'utf8') + 'not-there\n'); git(d, 'commit', '-q', '-am', 'bad manifest');
    const r = release(d, 'patch'); assert.notEqual(r.status, 0); assert.match(r.stderr, /manifest-broken.*govkit\/not-there/); assert.deepEqual(tags(d), []);
  });

});
