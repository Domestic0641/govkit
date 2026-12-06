// The guarded commit onto a branch that is never checked out, and the record store on top of it.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync, mkdirSync, existsSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname, relative} from 'node:path';
import {git, inCommand, readsChanged, commitOf, branchNow, commonDir, worktreesOf, defaultResolution, remoteHead, commitFiles, publishBranch, readAt, branchTip, ConflictError, GitError} from '../../govkit/bin/lib/git-store.mjs';
import {commitRecords, readRecord, listRecords} from '../../govkit/bin/lib/store.mjs';
import {RECORDS_BRANCH} from '../../govkit/bin/lib/paths.mjs';

const sh = (repo, ...a) => execFileSync('git', ['-C', repo, ...a], {encoding: 'utf8'}).trim();
// A scratch repository with one commit on main, removed even when the body fails.
async function scratch(body) {
  const repo = mkdtempSync(join(tmpdir(), 'kit-git-'));
  try {
    sh(repo, 'init', '-q', '-b', 'main');
    sh(repo, 'config', 'user.name', 'T'); sh(repo, 'config', 'user.email', 't@example.invalid');
    writeFileSync(join(repo, 'a.txt'), 'a\n'); sh(repo, 'add', '.'); sh(repo, 'commit', '-q', '-m', 'first');
    await body(repo);
  } finally { rmSync(repo, {recursive: true, force: true}); }
}
const B = 'side';
const state = repo => [sh(repo, 'status', '--porcelain'), sh(repo, 'rev-parse', 'HEAD'), sh(repo, 'ls-files', '-s')];

test('commits land on a branch with no checkout and leave HEAD, index and tree alone', () => scratch(repo => {
  const before = state(repo);
  const one = commitFiles({repo, branch: B, files: [{path: 'x/one.md', content: 'one\n'}], message: 'm1'});
  assert.equal(one.unchanged, false); assert.equal(one.parent, null);
  assert.equal(sh(repo, 'rev-list', '--parents', '-n', '1', one.commit).split(' ').length, 1, 'a root commit');
  assert.equal(readAt(repo, B, 'x/one.md'), 'one\n');
  const two = commitFiles({repo, branch: B, files: [{path: 'x/two.md', content: 'two\n'}], message: 'm2'});
  assert.equal(two.parent, one.commit);
  assert.equal(sh(repo, 'rev-parse', `${two.commit}^`), one.commit);
  assert.equal(readAt(repo, B, 'x/one.md'), 'one\n');
  assert.deepEqual(state(repo), before);
  assert.equal(existsSync(join(repo, 'x')), false);
}));

test('content null deletes a path; identical content is unchanged', () => scratch(repo => {
  commitFiles({repo, branch: B, files: [{path: 'p', content: '1'}, {path: 'q', content: '2'}], message: 'm'});
  const same = commitFiles({repo, branch: B, files: [{path: 'p', content: '1'}], message: 'again'});
  assert.equal(same.unchanged, true);
  commitFiles({repo, branch: B, files: [{path: 'p', content: null}], message: 'del'});
  assert.equal(readAt(repo, B, 'p'), null);
  assert.equal(readAt(repo, B, 'q'), '2');
}));

test('a branch checked out in a worktree is refused', () => scratch(repo => {
  const wt = join(repo, '..', `${repo.split('/').pop()}-wt`);
  try {
    sh(repo, 'worktree', 'add', '-q', '-b', 'held', wt);
    assert.throws(() => commitFiles({repo, branch: 'held', files: [{path: 'f', content: 'x'}], message: 'm'}), e => e instanceof GitError && /checked out/.test(e.message));
  } finally { rmSync(wt, {recursive: true, force: true}); }
}));

test('a tip that moves is rebuilt on another path and a conflict on the same path', () => scratch(repo => {
  commitFiles({repo, branch: B, files: [{path: 'base', content: 'b'}], message: 'base'});
  let fired = false;
  const other = () => ({beforeUpdate: ({repo}) => { if (!fired) { fired = true; commitFiles({repo, branch: B, files: [{path: 'theirs', content: 't'}], message: 'theirs'}); } }});
  const r = commitFiles({repo, branch: B, files: [{path: 'mine', content: 'm'}], message: 'mine', ...other()});
  assert.equal(r.attempts, 2);
  assert.equal(readAt(repo, B, 'mine'), 'm'); assert.equal(readAt(repo, B, 'theirs'), 't');

  fired = false; let theirTip = null;
  const same = {beforeUpdate: ({repo}) => { if (!fired) { fired = true; theirTip = commitFiles({repo, branch: B, files: [{path: 'mine', content: 'other'}], message: 'x'}).commit; } }};
  assert.throws(() => commitFiles({repo, branch: B, files: [{path: 'mine', content: 'again'}], message: 'm3', ...same}), e => e instanceof ConflictError && e.paths.includes('mine'));
  assert.equal(branchTip(repo, B).tip, theirTip);
  assert.equal(readAt(repo, B, 'mine'), 'other');
}));

const E = n => `entry: ${n}\nkind: report\nrecord: research\ndate: 2026-12-01\nsummary: s\n\n## Answer\ntext\n`;

test('commitRecords refuses an edited earlier entry and accepts a new one', () => scratch(repo => {
  const path = 'plans/p1/ledger.md';
  commitRecords({repo, files: [{path, content: `# T\n\n---\n\n${E(1)}`}], message: 'first'});
  assert.equal(readRecord(repo, path).includes('text'), true);
  assert.equal(readRecord(repo, 'nope.md'), null);
  assert.deepEqual(listRecords(repo, 'plans'), [path]);
  const tip = branchTip(repo, RECORDS_BRANCH).tip;
  assert.throws(() => commitRecords({repo, files: [{path, content: `# T\n\n---\n\n${E(1).replace('text', 'edited')}`}], message: 'bad'}), /append/);
  assert.throws(() => commitRecords({repo, files: [{path, content: null}], message: 'bad'}), /append/);
  assert.equal(branchTip(repo, RECORDS_BRANCH).tip, tip);
  commitRecords({repo, files: [{path, content: `# T\n\n---\n\n${E(1)}\n---\n\n${E(2)}`}], message: 'ok'});
  assert.equal(readRecord(repo, path).includes('entry: 2'), true);
}));

test('readRecord and listRecords on a repository without the records branch', () => scratch(repo => {
  assert.equal(readRecord(repo, 'x'), null);
  assert.deepEqual(listRecords(repo, 'x'), []);
}));

test('publishBranch pushes a branch to a bare remote; without a branch it throws GitError', () => scratch(repo => {
  const bare = mkdtempSync(join(tmpdir(), 'kit-bare-'));
  try {
    sh(bare, 'init', '-q', '--bare');
    sh(repo, 'remote', 'add', 'origin', bare);
    const {commit} = commitFiles({repo, branch: B, files: [{path: 'f', content: 'x'}], message: 'm'});
    assert.equal(publishBranch({repo, branch: B, remote: 'origin'}).pushed, true);
    assert.equal(sh(bare, 'rev-parse', `refs/heads/${B}`), commit);
    assert.throws(() => publishBranch({repo, remote: 'origin'}), e => e instanceof GitError);
    assert.throws(() => publishBranch({repo, branch: B}), e => e instanceof GitError);
  } finally { rmSync(bare, {recursive: true, force: true}); }
}));

test('deleting from a branch that does not exist throws and creates nothing', () => scratch(repo => {
  assert.throws(() => commitFiles({repo, branch: B, files: [{path: 'p', content: null}], message: 'd'}), e => e instanceof GitError && /nothing to delete/.test(e.message));
  assert.equal(branchTip(repo, B).tip, null);
  assert.equal(sh(repo, 'branch', '--list', B), '');
}));

test('commitRecords refuses a stale text that would overwrite another writer, also when the tip moves after the first check', () => scratch(repo => {
  const path = 'research.md';
  commitRecords({repo, files: [{path, content: `# T\n\n---\n\n${E(1)}`}], message: 'first'});
  const stale = `# T\n\n---\n\n${E(1)}\n---\n\n${E(2).replace('text', 'mine')}`;
  const theirs = `# T\n\n---\n\n${E(1)}\n---\n\n${E(2).replace('text', 'theirs')}`;
  // the other writer moves the tip between the caller's first check and the commit
  assert.throws(() => commitRecords({repo, files: [{path, content: stale}], message: 'mine', afterCheck: () => { commitFiles({repo, branch: RECORDS_BRANCH, files: [{path, content: theirs}], message: 'theirs'}); }}), /append/);
  assert.equal(readRecord(repo, path), theirs);
  // and before the call
  assert.throws(() => commitRecords({repo, files: [{path, content: stale}], message: 'mine'}), /append/);
  assert.equal(readRecord(repo, path), theirs);
}));

test('commitRecords refuses a new ledger that does not parse', () => scratch(repo => {
  assert.throws(() => commitRecords({repo, files: [{path: 'research.md', content: '# T\n\n---\n\nnot an entry\n'}], message: 'bad'}));
  assert.equal(branchTip(repo, RECORDS_BRANCH).tip, null);
}));

// ---- one command's reads, and the answers read from Git's files
test('inCommand: a read repeated in one command is kept; a write through git() or readsChanged() drops it; nothing is kept after the command', () => scratch(repo => {
  const first = sh(repo, 'rev-parse', 'HEAD');
  const ask = () => git(repo, ['rev-parse', 'HEAD']).trim();
  inCommand(() => {
    assert.equal(ask(), first);
    sh(repo, 'commit', '-q', '--allow-empty', '-m', 'outside');   // changed behind the kit's back: the kept answer is still the old one
    const second = sh(repo, 'rev-parse', 'HEAD');
    assert.equal(ask(), first, 'kept within the command');
    readsChanged();
    assert.equal(ask(), second, 'dropped by readsChanged');
    git(repo, ['commit', '-q', '--allow-empty', '-m', 'inside']);
    assert.equal(ask(), sh(repo, 'rev-parse', 'HEAD'), 'dropped by a write through git()');
    git(repo, ['branch', 'x']);
    assert.equal(git(repo, ['rev-parse', '--verify', '-q', 'refs/heads/x'], {soft: true}) !== null, true);
    git(repo, ['branch', '-D', 'x']);
    assert.equal(git(repo, ['rev-parse', '--verify', '-q', 'refs/heads/x'], {soft: true}), null, 'a deleted branch is gone');
  });
  inCommand(() => { assert.equal(ask(), sh(repo, 'rev-parse', 'HEAD')); inCommand(() => assert.equal(ask(), sh(repo, 'rev-parse', 'HEAD'))); });
  sh(repo, 'commit', '-q', '--allow-empty', '-m', 'after');
  assert.equal(ask(), sh(repo, 'rev-parse', 'HEAD'), 'outside a command nothing is kept');
}));
test('inCommand: a failed read is not kept as an answer, and an object write drops only the answers "not found"', () => scratch(repo => {
  inCommand(() => {
    assert.equal(git(repo, ['cat-file', 'blob', 'main:nope.txt'], {soft: true}), null);
    assert.throws(() => git(repo, ['cat-file', 'blob', 'main:nope.txt']), GitError);
    const blob = git(repo, ['hash-object', '-w', '--stdin'], {input: 'later\n'}).trim();
    assert.equal(git(repo, ['cat-file', 'blob', blob], {soft: true}), 'later\n');
  });
}));
test('answers read from the files agree with Git: loose and packed refs, short names, HEAD, worktrees, the common dir', () => scratch(repo => {
  sh(repo, 'branch', 'change/p1'); sh(repo, 'branch', 'v1b'); sh(repo, 'tag', 'v1'); sh(repo, 'tag', '-a', '-m', 't', 'v2');
  const wt = mkdtempSync(join(tmpdir(), 'kit-git-wt-')); rmSync(wt, {recursive: true});
  sh(repo, 'worktree', 'add', '-q', wt, 'change/p1');
  const want = (r, name) => { try { return sh(r, 'rev-parse', '--verify', '--quiet', `${name}^{commit}`); } catch { return null; } };
  try {
    for (const phase of ['loose', 'packed']) {
      if (phase === 'packed') sh(repo, 'pack-refs', '--all');
      for (const r of [repo, wt]) {
        for (const n of ['main', 'change/p1', 'refs/heads/change/p1', 'refs/heads/nope', 'nope', 'v1', 'v2', 'HEAD', 'change', 'refs/heads/change', 'dead', 'main^{commit}'])
          assert.equal(commitOf(r, n), want(r, n), `${phase} ${r} ${n}`);
        assert.equal(branchNow(r), sh(r, 'symbolic-ref', '--short', '-q', 'HEAD'));
        assert.equal(commonDir(r), sh(r, 'rev-parse', '--path-format=absolute', '--git-common-dir').replace(/^\/private/, ''));
        const list = sh(r, 'worktree', 'list', '--porcelain').split('\n\n').map(b => [/^worktree (.+)$/m.exec(b)[1], /^branch refs\/heads\/(.+)$/m.exec(b)?.[1] ?? null]);
        assert.deepEqual(worktreesOf(r).map(w => [w.path, w.branch]).sort(), list.sort());
      }
    }
    sh(repo, 'checkout', '-q', '--detach');
    assert.equal(branchNow(repo), null); assert.equal(commitOf(repo, 'HEAD'), sh(repo, 'rev-parse', 'HEAD'));
    sh(wt, 'commit', '-q', '--allow-empty', '-m', 'moves the packed branch');
    assert.equal(commitOf(repo, 'change/p1'), sh(repo, 'rev-parse', 'change/p1'), 'a loose ref over a packed one wins');
    sh(repo, 'update-ref', '-d', 'refs/heads/v1b');
    assert.equal(commitOf(repo, 'v1b'), null, 'a deleted packed ref is gone');
  } finally { sh(repo, 'worktree', 'remove', '--force', wt); }
}));

const tmp = () => mkdtempSync(join(tmpdir(), 'kit-git-x-'));
const wantCommit = (r, name) => { try { return sh(r, 'rev-parse', '--verify', '--quiet', `${name}^{commit}`); } catch { return null; } };

test('a read kept by the stamp cache is not poisoned by the memo: after another session moves a ref, the answer is fresh in the command and after it', () => scratch(repo => {
  sh(repo, 'branch', 'b'); const old = sh(repo, 'rev-parse', 'b');
  inCommand(() => {
    assert.equal(branchTip(repo, 'b').tip, old);
    sh(repo, 'commit', '-q', '--allow-empty', '-m', 'x'); sh(repo, 'update-ref', 'refs/heads/b', 'HEAD');
    assert.equal(branchTip(repo, 'b').tip, sh(repo, 'rev-parse', 'b'), 'inside the command');
  });
  assert.equal(branchTip(repo, 'b').tip, sh(repo, 'rev-parse', 'b'), 'after the command');
  assert.notEqual(branchTip(repo, 'b').tip, old);
}));

test('a short name Git resolves is never answered "no such ref" by the file reader: stash, refs/<name>, per-worktree names, capitals', () => scratch(repo => {
  writeFileSync(join(repo, 'a.txt'), 'changed\n'); sh(repo, 'stash', 'push', '-q');
  sh(repo, 'update-ref', 'refs/pull/1/head', 'HEAD'); sh(repo, 'update-ref', 'refs/bisect/bad', 'HEAD');
  const short = sh(repo, 'rev-parse', '--short=8', 'HEAD').toUpperCase();
  for (const n of ['stash', 'pull/1/head', 'bisect/bad', 'main-worktree/HEAD', short, 'nope', 'main'])
    assert.equal(commitOf(repo, n), wantCommit(repo, n), n);
}));

test('the remote\'s default branch is resolved by its full name when a local branch is spelled like it', () => scratch(repo => {
  const src = tmp(), c = join(src, 'c');
  try {
    execFileSync('git', ['clone', '-q', repo, c]); sh(c, 'config', 'user.name', 'T'); sh(c, 'config', 'user.email', 't@example.invalid');
    sh(c, 'commit', '-q', '--allow-empty', '-m', 'local only'); sh(c, 'branch', 'origin/main');
    const remoteTip = sh(c, 'rev-parse', 'refs/remotes/origin/main'), localTip = sh(c, 'rev-parse', 'refs/heads/origin/main');
    assert.notEqual(remoteTip, localTip);
    assert.equal(defaultResolution(c).commit, remoteTip);
  } finally { rmSync(src, {recursive: true, force: true}); }
}));

test('with GIT_DIR set the file readers step aside, so every answer comes from the repository Git itself uses', () => scratch(a => {
  const b = tmp();
  try {
    sh(b, 'init', '-q', '-b', 'main'); sh(b, 'config', 'user.name', 'T'); sh(b, 'config', 'user.email', 't@example.invalid');
    sh(b, 'commit', '-q', '--allow-empty', '-m', 'b');
    const was = process.env.GIT_DIR; process.env.GIT_DIR = join(a, '.git');
    try {
      assert.equal(commitOf(b, 'main'), git(b, ['rev-parse', 'main']).trim());
      assert.equal(commitOf(b, 'HEAD'), sh(a, 'rev-parse', 'HEAD'));
      assert.equal(branchNow(b), 'main'); assert.equal(commonDir(b), undefined);
    } finally { if (was === undefined) delete process.env.GIT_DIR; else process.env.GIT_DIR = was; }
  } finally { rmSync(b, {recursive: true, force: true}); }
}));

test('a linked worktree whose gitdir file holds a relative path is listed with an absolute path', () => scratch(repo => {
  const wt = mkdtempSync(join(tmpdir(), 'kit-git-wt-')); rmSync(wt, {recursive: true});
  sh(repo, 'worktree', 'add', '-q', wt, '-b', 'w');
  try {
    const f = join(repo, '.git', 'worktrees', wt.split('/').pop(), 'gitdir');
    const rel = relative(dirname(f), join(wt, '.git'));
    writeFileSync(f, readFileSync(f, 'utf8').replace(/^.*$/m, rel));
    const entry = worktreesOf(repo).find(w => w.branch === 'w');
    assert.equal(entry.path, wt);
  } finally { rmSync(wt, {recursive: true, force: true}); }
}));

test('a bare repository kept in .git with a worktree beside it is not listed as a checkout on a branch', () => scratch(src => {
  const base = tmp();
  try {
    const p = join(base, 'r'); mkdirSync(p); execFileSync('git', ['clone', '-q', '--bare', src, join(p, '.git')]);
    sh(p, 'worktree', 'add', '-q', join(p, 'wt'), '-b', 'work');
    const want = sh(p, 'worktree', 'list', '--porcelain').split('\n\n').map(b => [/^worktree (.+)$/m.exec(b)[1], /^branch refs\/heads\/(.+)$/m.exec(b)?.[1] ?? null]);
    assert.deepEqual(worktreesOf(p).map(w => [w.path, w.branch]), want);
  } finally { rmSync(base, {recursive: true, force: true}); }
}));

test('a repository whose config names another ref storage is left to Git', () => scratch(repo => {
  assert.notEqual(commonDir(repo), undefined);
  writeFileSync(join(repo, '.git', 'config'), readFileSync(join(repo, '.git', 'config'), 'utf8') + '[extensions]\n\trefstorage = reftable\n');
  assert.equal(commonDir(repo), undefined);
}));
