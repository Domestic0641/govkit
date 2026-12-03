// The guarded commit onto a branch that is never checked out, and the record store on top of it.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {commitFiles, publishBranch, readAt, branchTip, ConflictError, GitError} from '../../minimal-kit/bin/lib/git-store.mjs';
import {commitRecords, readRecord, listRecords} from '../../minimal-kit/bin/lib/store.mjs';
import {RECORDS_BRANCH} from '../../minimal-kit/bin/lib/paths.mjs';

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
  const path = 'capabilities/c/research.md';
  commitRecords({repo, files: [{path, content: `# T\n\n---\n\n${E(1)}`}], message: 'first'});
  assert.equal(readRecord(repo, path).includes('text'), true);
  assert.equal(readRecord(repo, 'nope.md'), null);
  assert.deepEqual(listRecords(repo, 'capabilities'), [path]);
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
  const path = 'capabilities/c/research.md';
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
  assert.throws(() => commitRecords({repo, files: [{path: 'capabilities/c/research.md', content: '# T\n\n---\n\nnot an entry\n'}], message: 'bad'}));
  assert.equal(branchTip(repo, RECORDS_BRANCH).tip, null);
}));
