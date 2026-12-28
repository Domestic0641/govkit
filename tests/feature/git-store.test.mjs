// Git read and written for real: the guarded commit onto a branch that is never checked out, the record store on top of it, and the
// answers read from Git's files.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync, spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {git, inCommand, readsChanged, commitOf, branchNow, commonDir, worktreesOf, defaultResolution, commitFiles, readAt, readMany, listAt, branchTip, ConflictError, GitError, inspectCallerOrigin} from '../../govkit/bin/lib/git-store.mjs';
import {hasAcceptedCompletion} from '../../govkit/bin/lib/plan-state.mjs';
import {commitRecords, readRecord, listRecords} from '../../govkit/bin/lib/store.mjs';
import {RECORDS_BRANCH} from '../../govkit/bin/lib/paths.mjs';
import {NOLAUNCH, newRepo} from './fixtures.mjs';
import {deliveredIds, openPlans, queuedItems} from '../../govkit/bin/lib/inputs.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {readTestFiles} from '../../govkit/bin/lib/change-report.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {HAND} from '../../govkit/bin/lib/paths.mjs';

const sh = (repo, ...a) => execFileSync('git', ['-C', repo, ...a], {encoding: 'utf8'}).trim();
// A scratch repository with one commit on main, removed even when the body fails.
async function scratch(body) {
  const repo = mkdtempSync(join(tmpdir(), 'kit-git-'));
  try {
    newRepo(repo);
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
  assert.throws(() => commitFiles({repo, branch: B, files: [{path: 'p', content: null}], message: 'd'}), e => e instanceof GitError && /nothing to delete/.test(e.message));
  assert.equal(branchTip(repo, B).tip, null);
  assert.equal(sh(repo, 'branch', '--list', B), '');
  assert.throws(() => commitRecords({repo, files: [{path: 'research/1-bad.md', content: '# T\n\n---\n\nnot an entry\n'}], message: 'bad'}));
  assert.equal(branchTip(repo, RECORDS_BRANCH).tip, null);
}));

test('readMany reads multiple records in one batch including multi-byte UTF-8 and omits missing paths', () => scratch(repo => {
  const a = '# A · multi-byte — text\n';
  const b = '# B · café résumé\n';
  const tip = commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'follow-ups/a.md', content: a}, {path: 'follow-ups/b.md', content: b}], message: 'seed'}).commit;
  const got = readMany(repo, tip, ['follow-ups/a.md', 'follow-ups/missing.md', 'follow-ups/b.md']);
  assert.equal(got.size, 2);
  assert.equal(got.get('follow-ups/a.md'), a);
  assert.equal(got.get('follow-ups/b.md'), b);
  assert.equal(got.has('follow-ups/missing.md'), false);
  assert.equal(readMany(repo, tip, []).size, 0);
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

const removeObject = (repo, oid) => rmSync(join(repo, '.git', 'objects', oid.slice(0, 2), oid.slice(2)), {force: true});

test('V1: missing blob object throws and names the file; missing paths are left out; missing ref lists nothing', () => scratch(repo => {
  const tip = commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'follow-ups/a.md', content: 'A\n'}, {path: 'follow-ups/b.md', content: 'B\n'}], message: 'seed'}).commit;
  assert.deepEqual(listAt(repo, 'refs/heads/does-not-exist', 'follow-ups'), []);
  assert.equal(readMany(repo, 'refs/heads/does-not-exist', ['follow-ups/a.md']).size, 0);
  assert.deepEqual(listAt(repo, tip, 'no-such-dir'), []);
  const ok = readMany(repo, tip, ['follow-ups/b.md', 'follow-ups/missing.md', 'no-such-dir/x.md']);
  assert.equal(ok.size, 1);
  assert.equal(ok.get('follow-ups/b.md'), 'B\n');

  removeObject(repo, sh(repo, 'rev-parse', `${tip}:follow-ups/a.md`));
  assert.throws(() => readMany(repo, tip, ['follow-ups/a.md', 'follow-ups/b.md', 'follow-ups/missing.md']), e => e instanceof GitError && /follow-ups\/a\.md/.test(e.message));
}));

test('V1: missing folder tree object makes listAt and readMany throw', () => scratch(repo => {
  const tip = commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'dir/x.md', content: 'X\n'}], message: 'seed'}).commit;
  removeObject(repo, sh(repo, 'rev-parse', `${tip}:dir`));
  assert.throws(() => listAt(repo, tip, 'dir'), e => e instanceof GitError);
  assert.throws(() => readMany(repo, tip, ['dir/x.md']), e => e instanceof GitError);
  assert.throws(() => readTestFiles(repo, tip), e => e instanceof GitError);
}));

test('V1: missing root tree or commit object makes listAt, readMany, and readTestFiles throw while unborn ref stays empty', () => {
  const unborn = mkdtempSync(join(tmpdir(), 'kit-git-unborn-'));
  try {
    sh(unborn, 'init', '-q', '-b', 'main');
    assert.deepEqual(listAt(unborn, 'HEAD', 'plans'), []);
    assert.equal(readMany(unborn, 'HEAD', ['plans/a.md']).size, 0);
    assert.deepEqual(readTestFiles(unborn, 'HEAD'), {});
  } finally { rmSync(unborn, {recursive: true, force: true}); }

  return scratch(repo => {
    const tip = commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'dir/x.md', content: 'X\n'}], message: 'seed'}).commit;
    removeObject(repo, sh(repo, 'rev-parse', `${tip}^{tree}`));
    assert.throws(() => listAt(repo, tip, 'dir'), e => e instanceof GitError);
    assert.throws(() => readMany(repo, tip, ['dir/x.md']), e => e instanceof GitError);
    assert.throws(() => readTestFiles(repo, tip), e => e instanceof GitError);
    removeObject(repo, tip);
    assert.throws(() => listAt(repo, `refs/heads/${RECORDS_BRANCH}`, 'dir'), e => e instanceof GitError, 'a branch whose commit is missing is not an absent branch');
  });
});

test('queuedItems lists the records branch plans folder once', () => scratch(repo => {
  const tip = commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'plans/alpha/change.md', content: '# Intent\n\n## Status\nwanted\n'}], message: 'seed'}).commit;
  const trace = join(repo, '.git', 'plans-calls.log'), before = process.env.GIT_TRACE;
  process.env.GIT_TRACE = trace;
  try { queuedItems(repo, 'refs/heads/main'); } finally { if (before === undefined) delete process.env.GIT_TRACE; else process.env.GIT_TRACE = before; }
  const calls = readFileSync(trace, 'utf8').split('\n').filter(l => /built-in: git ls-tree/.test(l) && l.includes(tip));
  assert.equal(calls.length, 1);
}));

test('deliveredIds deduplicates ref aliases in a clone with origin/HEAD while keeping distinct tips and read errors', () => scratch(repo => {
  const src = tmp(), c = join(src, 'c');
  try {
    execFileSync('git', ['clone', '-q', repo, c]);
    sh(c, 'config', 'user.name', 'T'); sh(c, 'config', 'user.email', 't@example.invalid');
    const localTip = sh(c, 'commit-tree', sh(c, 'rev-parse', 'HEAD^{tree}'), '-p', sh(c, 'rev-parse', 'HEAD'), '-m', 'local only');
    sh(c, 'update-ref', 'refs/heads/main', localTip);
    const remoteTip = sh(c, 'rev-parse', 'refs/remotes/origin/main');
    assert.notEqual(localTip, remoteTip);

    const trace = join(c, '.git', 'alias-calls.log'), before = process.env.GIT_TRACE;
    process.env.GIT_TRACE = trace;
    try { inCommand(() => deliveredIds(c, 'main')); } finally { if (before === undefined) delete process.env.GIT_TRACE; else process.env.GIT_TRACE = before; }
    const lsTrees = readFileSync(trace, 'utf8').split('\n').filter(l => /built-in: git ls-tree/.test(l) && l.includes(':(literal)plans'));
    // One listing for main (deduped with refs/heads/main) and one for distinct refs/remotes/origin/main
    assert.equal(lsTrees.length, 2, lsTrees.join('\n'));
    assert.equal(lsTrees.filter(l => l.includes('refs/remotes/origin/main')).length, 1);

    // A broken ref whose commit object is missing still throws a GitError
    removeObject(c, localTip);
    assert.throws(() => deliveredIds(c, 'main'), e => e instanceof GitError);
  } finally { rmSync(src, {recursive: true, force: true}); }
}));

test('queuedItems reads the union of required records paths once when a plan ledger is needed by both readers', () => scratch(repo => {
  const change = '# Intent\n\n## Status\nwanted\n';
  const ledger = '# Ledger\n\n---\n\nentry: 1\nkind: completion\nrecord: plan-ledger\nplan: alpha\naction: completion\noutcome: accepted\ndate: 2026-12-01\nsummary: done\n';
  commitFiles({
    repo,
    branch: RECORDS_BRANCH,
    files: [
      {path: 'plans/alpha/change.md', content: change},
      {path: 'plans/alpha/ledger.md', content: ledger},
      {path: 'plans/alpha/notes.md', content: 'excluded note\n'},
      {path: 'plans/BAD_NAME/change.md', content: 'excluded bad name\n'},
    ],
    message: 'seed',
  });
  const trace = join(repo, '.git', 'union-calls.log'), before = process.env.GIT_TRACE;
  process.env.GIT_TRACE = trace;
  let res;
  try { res = inCommand(() => queuedItems(repo, 'refs/heads/main')); } finally { if (before === undefined) delete process.env.GIT_TRACE; else process.env.GIT_TRACE = before; }
  assert.ok(res.all.alpha);
  assert.deepEqual(res.delivered, ['alpha']);
  assert.deepEqual(res.wanted, {});
  const batches = readFileSync(trace, 'utf8').split('\n').filter(l => /built-in: git cat-file --batch/.test(l));
  assert.equal(batches.length, 1, batches.join('\n'));
}));

test('queuedItems skips an archived records ledger already accepted on main while keeping one records batch and strict failures for required blobs', () => scratch(repo => {
  const acceptedLedger = name => `# Ledger\n\n---\n\nentry: 1\nkind: completion\nrecord: plan-ledger\nplan: ${name}\naction: completion\noutcome: accepted\ndate: 2026-12-01\nsummary: done\n`;
  mkdirSync(join(repo, 'plans', 'already-done'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'already-done', 'ledger.md'), acceptedLedger('already-done'));
  sh(repo, 'add', 'plans/already-done/ledger.md');
  sh(repo, 'commit', '-q', '-m', 'accept already-done');

  const tip = commitFiles({
    repo,
    branch: RECORDS_BRANCH,
    files: [
      {path: 'plans/already-done/ledger.md', content: `${acceptedLedger('already-done')}\narchived copy\n`},
      {path: 'plans/beta/change.md', content: '# Intent\n\nStatus: wanted\n'},
      {path: 'plans/beta/ledger.md', content: '# Ledger\n'},
    ],
    message: 'seed',
  }).commit;
  removeObject(repo, sh(repo, 'rev-parse', `${tip}:plans/already-done/ledger.md`));

  const trace = join(repo, '.git', 'excluded-ledger-calls.log'), before = process.env.GIT_TRACE;
  process.env.GIT_TRACE = trace;
  let res;
  try { res = inCommand(() => queuedItems(repo, 'refs/heads/main')); } finally { if (before === undefined) delete process.env.GIT_TRACE; else process.env.GIT_TRACE = before; }
  assert.deepEqual(res.delivered, ['already-done']);
  assert.ok(res.wanted.beta);
  // One batch for main's plans ledgers and one shared batch for the records branch (never reading the excluded archived ledger)
  const batches = readFileSync(trace, 'utf8').split('\n').filter(l => /built-in: git cat-file --batch/.test(l));
  assert.equal(batches.length, 2, batches.join('\n'));
  assert.deepEqual(deliveredIds(repo, 'refs/heads/main'), ['already-done']);

  removeObject(repo, sh(repo, 'rev-parse', `${tip}:plans/beta/ledger.md`));
  assert.throws(() => queuedItems(repo, 'refs/heads/main'), e => e instanceof GitError && /plans\/beta\/ledger\.md/.test(e.message));
}));

test('a reader lists the records once and reads by the ids of that listing, also outside a command', () => scratch(repo => {
  commitFiles({repo, branch: RECORDS_BRANCH, files: [{path: 'follow-ups/a.md', content: 'A\n'}], message: 'seed'});
  const trace = join(repo, '.git', 'calls.log'), before = process.env.GIT_TRACE;
  process.env.GIT_TRACE = trace;
  try { followUpsOf(repo); } finally { if (before === undefined) delete process.env.GIT_TRACE; else process.env.GIT_TRACE = before; }
  const calls = readFileSync(trace, 'utf8').split('\n');
  assert.equal(calls.filter(l => /built-in: git ls-tree/.test(l)).length, 1);
  assert.equal(calls.filter(l => /built-in: git cat-file --batch/.test(l)).length, 1);
}));

test('V1: full-id answers are kept over a write, branch tips are re-read, missing commits and cross-repo not-found are not cached', () => scratch(repoA => scratch(repoB => {
  const tip = sh(repoA, 'rev-parse', 'HEAD');
  const tree = sh(repoA, 'rev-parse', `${tip}^{tree}`);
  const row = sh(repoA, 'ls-tree', '-z', tip);
  const trace = join(repoA, '.git', 'imm.log'), before = process.env.GIT_TRACE;
  const traced = () => existsSync(trace) ? readFileSync(trace, 'utf8').split('\n').filter(l => /built-in: git (rev-parse|cat-file|ls-tree|mktree)/.test(l)).length : 0;
  process.env.GIT_TRACE = trace;
  try {
    // Populate immutable cache for rev-parse, cat-file (non-batch), ls-tree, mktree
    assert.equal(git(repoA, ['rev-parse', `${tip}^{tree}`]).trim(), tree);
    assert.equal(git(repoA, ['cat-file', 'blob', `${tip}:a.txt`]), 'a\n');
    assert.equal(git(repoA, ['ls-tree', '-z', tip]), row);
    assert.equal(git(repoA, ['mktree', '-z'], {input: row}).trim(), tree);
    // Raw Buffer is returned as a copy
    for (let i = 0; i < 2; i++) { const buf = git(repoA, ['cat-file', 'blob', `${tip}:a.txt`], {raw: true}); buf[0] ^= 0xff; }   // the first from Git, the second from the kept answer
    assert.equal(git(repoA, ['cat-file', 'blob', `${tip}:a.txt`], {raw: true}).toString('utf8'), 'a\n');
    const afterFirst = traced();
    // Write through git() and clear per-command memo
    inCommand(() => {
      assert.equal(git(repoA, ['rev-parse', 'main']).trim(), tip);
      writeFileSync(join(repoA, 'b.txt'), 'b\n');
      git(repoA, ['add', 'b.txt']);
      git(repoA, ['commit', '-q', '-m', 'second']);
      readsChanged();
      const newTip = sh(repoA, 'rev-parse', 'main');
      assert.notEqual(newTip, tip);
      assert.equal(git(repoA, ['rev-parse', 'main']).trim(), newTip, 'branch tip is read again after a write');
    });
    const beforeRepeat = traced();
    assert.equal(git(repoA, ['rev-parse', `${tip}^{tree}`]).trim(), tree);
    assert.equal(git(repoA, ['cat-file', 'blob', `${tip}:a.txt`]), 'a\n');
    assert.equal(git(repoA, ['ls-tree', '-z', tip]), row);
    assert.equal(git(repoA, ['mktree', '-z'], {input: row}).trim(), tree);
    assert.equal(traced(), beforeRepeat, 'full-id answers and mktree reused without spawning git');
    assert.ok(afterFirst >= 4);
  } finally { if (before === undefined) delete process.env.GIT_TRACE; else process.env.GIT_TRACE = before; }

  // A missing commit in repoA is found once it arrives by fetch
  writeFileSync(join(repoB, 'only-b.txt'), 'from B\n');
  sh(repoB, 'add', 'only-b.txt'); sh(repoB, 'commit', '-q', '-m', 'b-only');
  const bCommit = sh(repoB, 'rev-parse', 'HEAD');
  assert.equal(git(repoA, ['rev-parse', '--verify', '--quiet', `${bCommit}^{commit}`], {soft: true}), null);
  assert.equal(git(repoA, ['rev-parse', '--verify', '--quiet', bCommit], {soft: true})?.trim(), bCommit, 'a bare full id is echoed without its object');
  assert.equal(git(repoA, ['cat-file', 'blob', `${bCommit}:only-b.txt`], {soft: true}), null);
  sh(repoA, 'fetch', '-q', repoB, bCommit);
  assert.equal(git(repoA, ['rev-parse', '--verify', '--quiet', `${bCommit}^{commit}`], {soft: true})?.trim(), bCommit);
  assert.equal(git(repoA, ['cat-file', 'blob', `${bCommit}:only-b.txt`], {soft: true}), 'from B\n');

  // A commit seen in repoA keeps no "not found" for repoB before repoB fetches it
  writeFileSync(join(repoA, 'only-a.txt'), 'from A\n');
  sh(repoA, 'add', 'only-a.txt'); sh(repoA, 'commit', '-q', '-m', 'a-only');
  const aCommit = sh(repoA, 'rev-parse', 'HEAD');
  assert.equal(git(repoA, ['rev-parse', '--verify', '--quiet', `${aCommit}^{commit}`], {soft: true})?.trim(), aCommit);
  assert.equal(git(repoB, ['cat-file', 'blob', `${aCommit}:only-a.txt`], {soft: true}), null);
  sh(repoB, 'fetch', '-q', repoA, aCommit);
  assert.equal(git(repoB, ['cat-file', 'blob', `${aCommit}:only-a.txt`], {soft: true}), 'from A\n');
})));

test('V2: handWait sees a commit made by another process between two reads', () => scratch(repo => {
  const head = sh(repo, 'rev-parse', 'HEAD');
  const id = 'delivery-review-20261228100000';
  const folder = join(repo, HAND, id);
  mkdirSync(folder, {recursive: true});
  const drafts = join(repo, '.govkit', 'drafts', 'plan-p1');
  mkdirSync(drafts, {recursive: true});
  writeFileSync(join(drafts, '.start.json'), JSON.stringify({action: 'delivery-review', target: 'plan p1', drafts: {}}));
  writeFileSync(join(folder, 'hand.json'), JSON.stringify({
    id, unit: 'delivery-review', plan: 'p1', target: 'plan p1', action: 'delivery-review',
    state: 'running', ref: 'pid:999999', model: 'test', started: '2026-12-28T10:00:00Z', head,
  }));
  writeFileSync(join(folder, 'result.md'), `entry: ?\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: pending\ndate: 2026-12-28\nsession: s1\nbase: ${head.slice(0, 7)}\nsummary: ok\nreviewer: independent · test\n\n## Findings\nnone\n`);
  const oldTree = sh(repo, 'rev-parse', 'HEAD^{tree}');
  const fakeLauncher = {kind: 'cli', cli: 'true'};
  const r = inCommand(() => {
    // First read: HEAD^{tree} is primed in the shared inCommand memo as oldTree.
    assert.equal(git(repo, ['rev-parse', 'HEAD^{tree}']).trim(), oldTree);
    // Another process commits: `sh` goes past git-store.mjs and its kept answers.
    writeFileSync(join(repo, 'moved.txt'), 'moved\n'); sh(repo, 'add', 'moved.txt'); sh(repo, 'commit', '-q', '-m', 'moved by another process');
    // Wrapped entry point calls readsChanged() before takeIn reads HEAD^{tree} again.
    return handWait({repo, kitRoot: join(import.meta.dirname, '../../govkit'), launcher: fakeLauncher, env: {}, pollMs: 1}, {id, timeout: 5});
  });
  assert.equal(r.state, 'failed');
  assert.match(r.output, /branch moved since the review was handed/);
}));
