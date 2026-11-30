import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import test from 'node:test';
import {selectSuite} from '../scripts/pre-integration-check.mjs';

const dirs = [];
test.after(() => { for (const dir of dirs) rmSync(dir, {recursive: true, force: true}); });

function git(cwd, ...args) {
  return execFileSync('git', args, {cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();
}

function write(cwd, path, text = 'x\n') {
  mkdirSync(dirname(join(cwd, path)), {recursive: true});
  writeFileSync(join(cwd, path), text);
}

// A repository whose default branch is main, with origin/HEAD pointing at it.
function fixture({originHead = true} = {}) {
  const cwd = mkdtempSync(join(tmpdir(), 'osgk-selection-'));
  dirs.push(cwd);
  git(cwd, 'init', '-q', '-b', 'main');
  write(cwd, 'README.md');
  git(cwd, 'add', '.');
  git(cwd, 'commit', '-qm', 'base');
  if (originHead) {
    git(cwd, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
    git(cwd, 'symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/main');
  }
  git(cwd, 'checkout', '-q', '-b', 'work');
  return cwd;
}

function commit(cwd, ...paths) {
  for (const path of paths) write(cwd, path);
  git(cwd, 'add', '.');
  git(cwd, 'commit', '-qm', 'change');
}

const modeFor = (cwd, ...paths) => { commit(cwd, ...paths); return selectSuite({cwd}); };

test('skip-list-only changes skip the suite and list the paths', () => {
  const result = modeFor(fixture(), 'roadmaps/a/roadmap.md', 'improvements/b.md', 'openspec/changes/c/tasks.md');
  assert.equal(result.mode, 'skip');
  assert.equal(result.paths.length, 3);
});

test('one path outside the skip list runs the full suite', () => {
  for (const outside of ['roadmaps/a.md|docs/x.md', 'scripts/x.mjs', 'tests/x.test.mjs', '.osgk/integration-check.yaml', '.openspec-kit/x.md', '.openspec-kit/bin/osgk.mjs']) {
    const result = modeFor(fixture(), ...outside.split('|'));
    assert.equal(result.mode, 'full', outside);
  }
});

test('an empty diff runs the full suite', () => {
  const result = selectSuite({cwd: fixture()});
  assert.equal(result.mode, 'full');
  assert.match(result.reason, /no changed paths/);
});

test('an unresolvable default branch or a failing git step runs the full suite', () => {
  assert.equal(modeFor(fixture({originHead: false}), 'roadmaps/a.md').mode, 'full');
  const cwd = fixture();
  commit(cwd, 'roadmaps/a.md');
  const failing = selectSuite({cwd, git: (dir, args) => (args[0] === 'write-tree' ? null : git(dir, ...args))});
  assert.equal(failing.mode, 'full');
});

test('a changed model-roles.yaml overlay runs the full suite', () => {
  assert.equal(modeFor(fixture(), 'openspec/changes/c/model-roles.yaml').mode, 'full');
});

test('the index decides, not HEAD (rehearsal layout)', () => {
  for (const [paths, expected] of [[['openspec/changes/c/x.md'], 'skip'], [['openspec/changes/c/x.md', 'scripts/x.mjs'], 'full']]) {
    const cwd = fixture();
    for (const path of paths) write(cwd, path);
    git(cwd, 'add', '.');
    assert.equal(git(cwd, 'rev-parse', 'HEAD'), git(cwd, 'rev-parse', 'main'));
    assert.equal(selectSuite({cwd}).mode, expected);
  }
});

test('quarantine-style object directories give the same modes', () => {
  for (const [path, expected] of [['roadmaps/a.md', 'skip'], ['scripts/x.mjs', 'full']]) {
    const cwd = fixture();
    write(cwd, path);
    git(cwd, 'add', '.');
    const quarantine = mkdtempSync(join(tmpdir(), 'osgk-quarantine-'));
    dirs.push(quarantine);
    const real = join(cwd, '.git', 'objects');
    const saved = {...process.env};
    process.env.GIT_OBJECT_DIRECTORY = quarantine;
    process.env.GIT_ALTERNATE_OBJECT_DIRECTORIES = real;
    try {
      assert.equal(selectSuite({cwd}).mode, expected);
    } finally {
      for (const name of ['GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES']) {
        if (saved[name] === undefined) delete process.env[name]; else process.env[name] = saved[name];
      }
    }
  }
});

test('a detached two-parent integration commit follows its changed paths', () => {
  for (const [path, expected] of [['roadmaps/a.md', 'skip'], ['scripts/x.mjs', 'full']]) {
    const cwd = fixture();
    commit(cwd, 'roadmaps/other.md');
    git(cwd, 'checkout', '-q', 'main');
    git(cwd, 'checkout', '-q', '-b', 'side');
    commit(cwd, path);
    git(cwd, 'checkout', '-q', 'work');
    git(cwd, 'merge', '-q', '--no-ff', '-m', 'integrate', 'side');
    git(cwd, 'checkout', '-q', '--detach');
    assert.equal(selectSuite({cwd}).mode, expected);
  }
});
