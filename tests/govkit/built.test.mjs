// The helper that copies a built starting state into a case (fixtures.mjs, `built`): a copy is the state a fresh build gives, at the case's own path,
// and the cached original is never touched by a case and never outlives the process.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, existsSync, lstatSync, mkdirSync, writeFileSync, mkdtempSync, rmSync, chmodSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {inRepo, git, built, builtFolders, templateFolders} from './fixtures.mjs';
import {begin, buildBegin} from './hand-shared.mjs';

// Every file outside .git/objects, as a sorted list of paths relative to `dir`.
const files = (dir, rel = '') => readdirSync(join(dir, rel)).flatMap(n => {
  const r = rel ? `${rel}/${n}` : n;
  return r === '.git/objects' ? [] : lstatSync(join(dir, r)).isDirectory() ? files(dir, r) : [r];
}).sort();
const shape = dir => ({
  files: files(dir),
  branches: git(dir, 'branch', '--format=%(refname:short)').split('\n').sort(),
  worktrees: git(dir, 'worktree', 'list', '--porcelain').split(dir).join('<repo>').split('\n').filter(l => !/^HEAD /.test(l)),
});

test('a copy of the begin state matches a fresh build, at the copy\'s own path', () => inRepo(fresh => inRepo(copy => {
  const wantDir = buildBegin(fresh), gotDir = begin(copy);
  assert.equal(gotDir, join(copy, '.govkit', 'drafts', 'plan-p1'), 'the returned path is the copy\'s');
  assert.equal(wantDir, join(fresh, '.govkit', 'drafts', 'plan-p1'));
  const original = builtFolders()[0];
  assert.deepEqual(shape(copy), shape(fresh));
  assert.equal(git(copy, 'worktree', 'list').includes(original), false);
  // the drafts record the copy's path, and no file names the original
  assert.ok(JSON.stringify(JSON.parse(readFileSync(join(gotDir, '.start.json'), 'utf8'))).includes(copy), 'the start record names the copy');
  for (const f of files(copy)) if (!f.endsWith('.sample')) assert.ok(!readFileSync(join(copy, f)).includes(original), `${f} names the original`);
  git(copy, 'fsck', '--no-dangling');
})));

test('a case that changes its copy leaves the original sound and clean; the next copy is as the first was', () => inRepo(a => inRepo(b => {
  begin(a); const before = shape(a);
  const [original] = builtFolders();
  writeFileSync(join(a, 'README.md'), 'changed\n'); mkdirSync(join(a, 'new')); writeFileSync(join(a, 'new', 'x.txt'), 'x');
  git(a, 'add', '-A'); git(a, 'commit', '-q', '-m', 'more');
  git(a, 'branch', 'extra');
  writeFileSync(join(a, '.govkit', 'drafts', 'plan-p1', '.start.json'), '{}');
  assert.equal(git(original, 'status', '--porcelain').trim(), '', 'the original is clean');
  git(original, 'fsck', '--no-dangling');
  assert.equal(readFileSync(join(original, 'README.md'), 'utf8'), 'hello\n');
  assert.equal(git(original, 'branch', '--list', 'extra').trim(), '');
  begin(b);
  assert.deepEqual(shape(b).files, before.files);
  assert.equal(git(b, 'branch', '--list', 'extra').trim(), '', 'a change made in one copy is not in the next');
  assert.notEqual(readFileSync(join(b, '.govkit', 'drafts', 'plan-p1', '.start.json'), 'utf8'), '{}');
})));

test('a function argument, a temporary path in an argument, or a repository that is not the state it was copied into builds fresh', () => inRepo(repo => {
  const kept = builtFolders().length, calls = [], make = (r, ...args) => { calls.push(args); writeFileSync(join(r, `f${calls.length}.txt`), 'x'); return r; };
  assert.equal(built(repo, make, () => 1), repo);
  assert.equal(built(repo, make, repo), repo);
  assert.equal(calls.length, 2, 'both built in place');
  assert.equal(builtFolders().length, kept, 'nothing was cached');
  // a repository a case changed after a copy is no longer the state that was cached: the next call builds in place
  inRepo(other => {
    built(other, function one(r) { writeFileSync(join(r, 'one.txt'), '1'); });
    writeFileSync(join(other, 'by-hand.txt'), 'h');
    const cached = builtFolders().length;
    built(other, function two(r) { writeFileSync(join(r, 'two.txt'), '2'); });
    assert.equal(builtFolders().length, cached, 'built in place, not cached');
    assert.ok(existsSync(join(other, 'by-hand.txt')) && existsSync(join(other, 'two.txt')));
  });
}));

test('each inRepo case is a full copy of the pristine template, isolated from other cases, and removed after it succeeds or fails', () => {
  let first, failed;
  const returned = inRepo(repo => {
    first = repo;
    assert.equal(git(repo, 'branch', '--format=%(refname:short)').trim(), 'main');
    assert.equal(git(repo, 'rev-list', '--count', 'HEAD').trim(), '1');
    assert.equal(git(repo, 'status', '--porcelain').trim(), '');
    writeFileSync(join(repo, 'README.md'), 'changed\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'more'); git(repo, 'branch', 'extra');
    return repo;
  });
  assert.equal(returned, first);
  assert.equal(existsSync(first), false, 'the case folder is removed after success');
  assert.throws(() => inRepo(repo => {
    failed = repo;
    assert.equal(readFileSync(join(repo, 'README.md'), 'utf8'), 'hello\n');
    assert.equal(git(repo, 'branch', '--list', 'extra').trim(), '', 'a change made in one case is not in the next');
    assert.equal(git(repo, 'status', '--porcelain').trim(), '');
    throw new Error('a case failed');
  }), /a case failed/);
  assert.equal(existsSync(failed), false, 'the case folder is removed after failure');
  const [template] = templateFolders();
  assert.equal(git(template, 'rev-list', '--count', 'HEAD').trim(), '1');
  assert.equal(readFileSync(join(template, 'README.md'), 'utf8'), 'hello\n');
  assert.equal(git(template, 'branch', '--list', 'extra').trim(), '', 'the cached template stays pristine');
});

test('a process that copies the inRepo template leaves no cached template behind, when it ends or when it fails', () => {
  const code = f => `import {inRepo, templateFolders} from ${JSON.stringify(new URL('./fixtures.mjs', import.meta.url).href)};
import {writeFileSync} from 'node:fs'; import {join} from 'node:path';
inRepo(repo => { writeFileSync(join(repo, 'a.txt'), 'a'); console.log(JSON.stringify(templateFolders())); ${f} });`;
  for (const [how, tail] of [['ends', ''], ['fails', "throw new Error('a case failed');"]]) {
    const r = spawnSync(process.execPath, ['--input-type=module', '-e', code(tail)], {encoding: 'utf8'});
    const dirs = JSON.parse(r.stdout.trim().split('\n')[0]);
    assert.equal(dirs.length, 1);
    assert.equal(r.status === 0, how === 'ends');
    assert.equal(existsSync(dirs[0]), false, `the cached template is gone when the process ${how}`);
  }
});

test('a process that uses the helper leaves no cached original behind, when it ends or when it fails', () => {
  const code = f => `import {inRepo, built, builtFolders} from ${JSON.stringify(new URL('./fixtures.mjs', import.meta.url).href)};
import {writeFileSync} from 'node:fs'; import {join} from 'node:path';
inRepo(repo => { built(repo, function make(r) { writeFileSync(join(r, 'a.txt'), 'a'); }); console.log(JSON.stringify(builtFolders())); ${f} });`;
  for (const [how, tail] of [['ends', ''], ['fails', "throw new Error('a case failed');"]]) {
    const r = spawnSync(process.execPath, ['--input-type=module', '-e', code(tail)], {encoding: 'utf8'});
    const dirs = JSON.parse(r.stdout.trim().split('\n')[0]);
    assert.equal(dirs.length, 1);
    assert.equal(r.status === 0, how === 'ends');
    assert.equal(existsSync(dirs[0]), false, `the original is gone when the process ${how}`);
  }
});

test('a fresh inRepo copy skips pristine() checks, while a modified copy still checks and rejects pristine', () => {
  const realGit = spawnSync('sh', ['-c', 'command -v git'], {encoding: 'utf8'}).stdout.trim();
  const bin = mkdtempSync(join(tmpdir(), 'kit-git-log-')), log = join(bin, 'calls.log');
  try {
    writeFileSync(join(bin, 'git'), '#!/bin/sh\nprintf \'%s\\n\' "$*" >> "$GITLOG"\nexec "$REAL_GIT" "$@"\n');
    chmodSync(join(bin, 'git'), 0o755);
    const code = modify => `import {inRepo, built} from ${JSON.stringify(new URL('./fixtures.mjs', import.meta.url).href)};
import {writeFileSync, readFileSync} from 'node:fs'; import {join} from 'node:path';
inRepo(repo => {
  writeFileSync(process.env.GITLOG, '');
  ${modify ? "writeFileSync(join(repo, 'extra.txt'), 'kept\\n');" : ''}
  built(repo, function make(r) { writeFileSync(join(r, 'made.txt'), 'made\\n'); });
  const lines = readFileSync(process.env.GITLOG, 'utf8').trim().split('\\n').filter(Boolean).filter(l => l.startsWith('-C ' + repo + ' '));
  console.log(JSON.stringify({lines, extra: ${modify ? "readFileSync(join(repo, 'extra.txt'), 'utf8')" : 'null'}, made: readFileSync(join(repo, 'made.txt'), 'utf8')}));
});`;
    const env = {...process.env, PATH: `${bin}:${process.env.PATH}`, GITLOG: log, REAL_GIT: realGit};
    const fresh = JSON.parse(spawnSync(process.execPath, ['--input-type=module', '-e', code(false)], {encoding: 'utf8', env}).stdout.trim());
    assert.equal(fresh.made, 'made\n');
    assert.ok(!fresh.lines.some(l => / for-each-ref --format=%\(refname\)$/.test(l)), 'pristine for-each-ref is skipped on a fresh copy');
    assert.ok(!fresh.lines.some(l => / rev-list --all --count$/.test(l)), 'pristine rev-list is skipped on a fresh copy');
    assert.ok(!fresh.lines.some(l => / status --porcelain$/.test(l)), 'pristine status is skipped on a fresh copy');
    assert.ok(fresh.lines.length > 0, 'the copy is still inspected after the build');
    const modified = JSON.parse(spawnSync(process.execPath, ['--input-type=module', '-e', code(true)], {encoding: 'utf8', env}).stdout.trim());
    assert.ok(modified.lines.some(l => / for-each-ref --format=%\(refname\)$/.test(l)), 'pristine is checked for a modified copy');
    assert.equal(modified.extra, 'kept\n', 'the modified copy is built fresh in place, not overwritten from a cached state');
    assert.equal(modified.made, 'made\n');
  } finally { rmSync(bin, {recursive: true, force: true}); }
});
