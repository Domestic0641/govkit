// Git read and written for real: the guarded commit onto a branch that is never checked out, the record store on top of it, and the
// answers read from Git's files.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync, spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {git, inCommand, readsChanged, commitOf, branchNow, commonDir, worktreesOf, defaultResolution, commitFiles, readAt, branchTip, ConflictError, GitError, inspectCallerOrigin} from '../../govkit/bin/lib/git-store.mjs';
import {hasAcceptedCompletion} from '../../govkit/bin/lib/plan-state.mjs';
import {commitRecords, readRecord, readRecords, listRecords} from '../../govkit/bin/lib/store.mjs';
import {RECORDS_BRANCH} from '../../govkit/bin/lib/paths.mjs';
import {NOLAUNCH} from './fixtures.mjs';
import {deliveredIds, openPlans} from '../../govkit/bin/lib/inputs.mjs';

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

test('with no records branch yet: reads find nothing, and neither a delete nor an unparsable ledger creates one', () => scratch(repo => {
  assert.equal(readRecord(repo, 'x'), null);
  assert.deepEqual(listRecords(repo, 'x'), []);
  assert.equal(readRecords(repo, ['x']).size, 0);
  assert.throws(() => commitFiles({repo, branch: B, files: [{path: 'p', content: null}], message: 'd'}), e => e instanceof GitError && /nothing to delete/.test(e.message));
  assert.equal(branchTip(repo, B).tip, null);
  assert.equal(sh(repo, 'branch', '--list', B), '');
  assert.throws(() => commitRecords({repo, files: [{path: 'research/1-bad.md', content: '# T\n\n---\n\nnot an entry\n'}], message: 'bad'}));
  assert.equal(branchTip(repo, RECORDS_BRANCH).tip, null);
}));

test('readRecords reads multiple records in one batch including multi-byte UTF-8 and omits missing paths', () => scratch(repo => {
  const a = '# A · multi-byte — text\n';
  const b = '# B · café résumé\n';
  commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'follow-ups/a.md', content: a}, {path: 'follow-ups/b.md', content: b}], message: 'seed'});
  const got = readRecords(repo, ['follow-ups/a.md', 'follow-ups/missing.md', 'follow-ups/b.md']);
  assert.equal(got.size, 2);
  assert.equal(got.get('follow-ups/a.md'), a);
  assert.equal(got.get('follow-ups/b.md'), b);
  assert.equal(got.has('follow-ups/missing.md'), false);
  assert.equal(readRecords(repo, []).size, 0);
  // a newer published records branch is read; records that moved apart are reported
  const localTip = branchTip(repo, RECORDS_BRANCH).tip;
  const published = commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'follow-ups/c.md', content: '# C\n'}], message: 'remote'}).commit;
  sh(repo, 'update-ref', `refs/remotes/origin/${RECORDS_BRANCH}`, published);
  sh(repo, 'update-ref', `refs/heads/${RECORDS_BRANCH}`, localTip);
  const newer = branchTip(repo, RECORDS_BRANCH);
  assert.equal(newer.source, 'published');
  assert.equal(newer.tip, published);
  assert.equal(newer.diverged, false);
  const localTree = sh(repo, 'rev-parse', `${localTip}^{tree}`);
  const localDiv = sh(repo, 'commit-tree', localTree, '-p', localTip, '-m', 'local');
  sh(repo, 'update-ref', `refs/heads/${RECORDS_BRANCH}`, localDiv);
  const apart = branchTip(repo, RECORDS_BRANCH);
  assert.equal(apart.diverged, true);
  assert.equal(apart.source, 'local');
  assert.equal(apart.tip, localDiv);
  assert.equal(apart.other, published);
}));

test('commitRecords refuses a stale text that would overwrite another writer, also when the tip moves after the first check', () => scratch(repo => {
  const path = 'research/1-text.md';
  commitRecords({repo, files: [{path, content: `# T\n\n---\n\n${E(1)}`}], message: 'first'});
  const stale = `# T\n\n---\n\n${E(1)}\n---\n\n${E(2).replace('text', 'mine')}`;
  const theirs = `# T\n\n---\n\n${E(1)}\n---\n\n${E(2).replace('text', 'theirs')}`;
  // the other writer moves the tip between the caller's first check and the commit
  assert.throws(() => commitRecords({repo, files: [{path, content: stale}], message: 'mine', afterCheck: () => { commitFiles({repo, branch: RECORDS_BRANCH, files: [{path, content: theirs}], message: 'theirs'}); }}), /append/);
  assert.equal(readRecord(repo, path), theirs);
  // and before the call
  assert.throws(() => commitRecords({repo, files: [{path, content: stale}], message: 'mine'}), /append/);
  assert.equal(readRecord(repo, path), theirs);
  assert.throws(() => commitRecords({repo, files: [{path, content: null}], message: 'gone'}), /append/, 'a ledger is never deleted');
}));

test('research files: a filed entry keeps its header frozen, and a second file with the same number is a conflict', () => scratch(repo => {
  const path = 'research/4-first.md', text = `# T\n\n---\n\n${E(4)}`;
  commitRecords({repo, files: [{path, content: text}], message: 'first'});
  assert.throws(() => commitRecords({repo, files: [{path, content: text.replace('kind: report', 'kind: note')}], message: 'edit'}), /header was changed/);
  commitRecords({repo, files: [{path, content: text.replace('summary: s\n', 'summary: s\nstatus: open\n')}], message: 'status'});   // a status line may still be added
  assert.throws(() => commitRecords({repo, files: [{path: 'research/4-other-slug.md', content: text}], message: 'twin'}), e => e instanceof ConflictError && /research entry 4/.test(e.message));
  assert.deepEqual(listRecords(repo, 'research'), [path]);
  commitRecords({repo, files: [{path: 'research/5-next.md', content: `# T\n\n---\n\n${E(5)}`}], message: 'five'});
  assert.equal(listRecords(repo, 'research').length, 2);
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
test('the remote\'s default branch is resolved by its full name when a local branch is spelled like it', () => scratch(repo => {
  const src = tmp(), c = join(src, 'c');
  try {
    execFileSync('git', ['clone', '-q', repo, c]); sh(c, 'config', 'user.name', 'T'); sh(c, 'config', 'user.email', 't@example.invalid');
    sh(c, 'commit', '-q', '--allow-empty', '-m', 'local only'); sh(c, 'branch', 'origin/main');
    const remoteTip = sh(c, 'rev-parse', 'refs/remotes/origin/main'), localTip = sh(c, 'rev-parse', 'refs/heads/origin/main');
    assert.notEqual(remoteTip, localTip);
    assert.equal(defaultResolution(c).commit, remoteTip);
    // without origin/HEAD, a change branch checked out in the primary checkout is never the default branch
    sh(c, 'remote', 'set-head', 'origin', '-d');
    sh(c, 'checkout', '-q', '-b', 'change/p1');
    assert.throws(() => defaultResolution(c), /change branch change\/p1/);
  } finally { rmSync(src, {recursive: true, force: true}); }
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

test('intake caller origin: git fixture and CLI routing enforce receipt, retired, reused and active boundaries', () => scratch(repo => {
  const cli = join(import.meta.dirname, '../../govkit/bin/govkit.mjs');
  const run = (cwd, ...args) => spawnSync(process.execPath, [cli, ...args], {cwd, encoding: 'utf8', env: NOLAUNCH});

  // Record an accepted completion receipt for old-plan on main
  sh(repo, 'commit', '-q', '--allow-empty', '-m', 'completion: accepted (plan old-plan)\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan old-plan\nGovkit-To: integrated\n');
  assert.equal(hasAcceptedCompletion(repo, 'old-plan'), true);
  assert.equal(hasAcceptedCompletion(repo, 'never-done'), false);

  // Retired child with receipt: inspectCallerOrigin sees retired-child, CLI allows `name` (host cannot name, exits 0)
  const retiredDir = join(repo, '.govkit', 'worktrees', 'old-plan');
  mkdirSync(retiredDir, {recursive: true});
  const origRet = inspectCallerOrigin(retiredDir, repo);
  assert.equal(origRet.kind, 'retired-child');
  assert.equal(origRet.name, 'old-plan');
  assert.equal(run(repo, 'name').status, 2, 'name needs a keyword');
  const named = spawnSync(process.execPath, [cli, 'name', 'review'], {cwd: repo, encoding: 'utf8', env: {...NOLAUNCH, GOVKIT_LAUNCHER: 'paseo', GOVKIT_PASEO_CLI: '/bin/true', PASEO_AGENT_ID: 'ag1'}});
  assert.equal(named.stdout, 'session: renamed to main · review\n', named.stderr);
  const okName = run(retiredDir, 'name', 'next-topic');
  assert.equal(okName.status, 0, okName.stderr);

  // Retired child without receipt: CLI refuses
  const unverifiedDir = join(repo, '.govkit', 'worktrees', 'never-done');
  mkdirSync(unverifiedDir, {recursive: true});
  const badUnverified = run(unverifiedDir, 'name', 'next-topic');
  assert.notEqual(badUnverified.status, 0);
  assert.match(badUnverified.stderr, /retired-unverified|no accepted completion/);

  // Same-name reused: branch change/old-plan exists again -> CLI refuses from retiredDir
  sh(repo, 'branch', 'change/old-plan');
  const badReused = run(retiredDir, 'name', 'next-topic');
  assert.notEqual(badReused.status, 0);
  assert.match(badReused.stderr, /retired-reused|active again/);
  sh(repo, 'branch', '-D', 'change/old-plan');

  // Active worktree: unrelated intake refused, own-change access not blocked by caller guard
  const activeDir = join(repo, '.govkit', 'worktrees', 'active-plan');
  sh(repo, 'worktree', 'add', '-q', '-b', 'change/active-plan', activeDir);
  try {
    const origAct = inspectCallerOrigin(activeDir, activeDir);
    assert.equal(origAct.kind, 'active');
    assert.equal(origAct.name, 'active-plan');
    const badActName = run(activeDir, 'name', 'other');
    assert.notEqual(badActName.status, 0);
    assert.match(badActName.stderr, /active-change|active change/);
    const badActStart = run(activeDir, 'start', 'planning', 'other-plan');
    assert.notEqual(badActStart.status, 0);
    assert.match(badActStart.stderr, /active-change|active change/);
    // Read-only next still works from active worktree
    const okNext = run(activeDir, 'next');
    assert.equal(okNext.status, 0, okNext.stderr);
  } finally {
    sh(repo, 'worktree', 'remove', '--force', activeDir);
  }
}));

test('deliveredIds counts a plan the owner accepted by its completion commit, with no ledger entry', () => scratch(repo => {
  const done = (plan, route) => sh(repo, 'commit', '-q', '--allow-empty', '-m', `completion: ${route} (plan ${plan})\n\nGovkit-Action: completion\nGovkit-Route: ${route}\nGovkit-Target: plan ${plan}\nGovkit-To: integrated\nGovkit-Tip: ${sh(repo, 'rev-parse', 'HEAD')}\n`);
  assert.deepEqual(deliveredIds(repo, 'refs/heads/main'), []);
  done('owner-ok', 'accepted'); done('not-yet', 'withdrawn');
  sh(repo, 'commit', '-q', '--allow-empty', '-m', 'planning: plan approved (plan other)\n\nGovkit-Action: planning\nGovkit-Route: accepted\nGovkit-Target: plan other\n');
  assert.deepEqual(deliveredIds(repo, 'refs/heads/main'), ['owner-ok']);
}));

test('a completion with no Govkit-Tip counts when the branch tip is its later parent; a branch reusing the name does not', () => scratch(repo => {
  sh(repo, 'checkout', '-q', '-b', 'change/merged'); sh(repo, 'commit', '-q', '--allow-empty', '-m', 'work');
  sh(repo, 'checkout', '-q', 'main');
  sh(repo, 'merge', '-q', '--no-ff', 'change/merged', '-m', 'completion: accepted (plan merged)\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan merged\nGovkit-To: integrated\n');
  const ended = () => openPlans(repo).find(p => p.plan === 'merged').ended;
  assert.equal(hasAcceptedCompletion(repo, 'merged'), true);
  assert.equal(ended(), 'accepted');
  sh(repo, 'branch', '-f', 'change/merged', 'main');
  assert.equal(hasAcceptedCompletion(repo, 'merged'), false, 'a new branch from main');
  assert.equal(ended(), null);
}));

test('V5: with records.remote set, origin/records is never read or built on; without it, origin/records is still read', () => scratch(repo => {
  // Older local copy and newer descendant on origin/records
  const baseCommit = commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'note.md', content: 'local old\n'}], message: 'base'}).commit;
  const newerOrigin = commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'note.md', content: 'from origin\n'}], message: 'origin newer'}).commit;
  sh(repo, 'update-ref', `refs/remotes/origin/${RECORDS_BRANCH}`, newerOrigin);
  sh(repo, 'update-ref', `refs/heads/${RECORDS_BRANCH}`, baseCommit);

  // Without setting: origin/records is read (newer than local)
  assert.equal(readRecord(repo, 'note.md'), 'from origin\n');
  assert.equal(branchTip(repo, RECORDS_BRANCH, {remote: null}).tip, baseCommit);

  // With records.remote: none — only local branch counts
  writeFileSync(join(repo, 'govkit.yaml'), 'records:\n  remote: none\n');
  sh(repo, 'add', 'govkit.yaml'); sh(repo, 'commit', '-q', '-m', 'records none');
  assert.equal(readRecord(repo, 'note.md'), 'local old\n');
  // Missing local branch with records.remote: none reads nothing
  sh(repo, 'branch', '-D', RECORDS_BRANCH);
  assert.equal(readRecord(repo, 'note.md'), null);

  // With records.remote: private — origin/records ignored, private/records used
  writeFileSync(join(repo, 'govkit.yaml'), 'records:\n  remote: private\n');
  sh(repo, 'add', 'govkit.yaml'); sh(repo, 'commit', '-q', '-m', 'records private');
  assert.equal(readRecord(repo, 'note.md'), null, 'missing local and missing private ignores origin');
  const privCommit = commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'note.md', content: 'from private\n'}], message: 'private copy', remote: null}).commit;
  sh(repo, 'update-ref', `refs/remotes/private/${RECORDS_BRANCH}`, privCommit);
  sh(repo, 'branch', '-D', RECORDS_BRANCH);
  assert.equal(readRecord(repo, 'note.md'), 'from private\n');

  // The setting counts while it stands on the local default branch only, though origin/HEAD names the published one.
  sh(repo, 'update-ref', 'refs/remotes/origin/main', sh(repo, 'rev-list', '--max-parents=0', 'main'));
  sh(repo, 'symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/main');
  assert.equal(readRecord(repo, 'note.md'), 'from private\n', 'a setting not pushed yet still counts');
}));
