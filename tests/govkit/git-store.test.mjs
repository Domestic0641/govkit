// Where a caller stands and whether it may take intake: plain decisions. Git is read and written in tests/feature/git-store.test.mjs.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {classifyCallerOrigin, decideIntakeCaller, blobTexts, treeEntries, GitError} from '../../govkit/bin/lib/git-store.mjs';

test('intake caller origin: in-memory decisions cover current, retired, same-name reused, active and ambiguous origins', () => {
  const primary = '/repo';
  const baseWts = [{path: primary, branch: 'main'}];

  // Current primary checkout (root and subdir)
  const cur = classifyCallerOrigin({cwd: primary, top: primary, primary, branch: 'main', worktrees: baseWts});
  assert.equal(cur.kind, 'primary');
  assert.deepEqual(decideIntakeCaller({origin: cur, target: 'new-plan'}), {allowed: true, mode: 'primary', origin: cur});
  const sub = classifyCallerOrigin({cwd: '/repo/src', top: primary, primary, branch: 'main', worktrees: baseWts});
  assert.equal(sub.kind, 'primary');
  assert.equal(decideIntakeCaller({origin: sub, target: null}).allowed, true);

  // Retired child: empty dir under .govkit/worktrees/<old> where Git walked up to primary
  const ret = classifyCallerOrigin({cwd: '/repo/.govkit/worktrees/old-plan', top: primary, primary, branch: 'main', worktrees: baseWts});
  assert.equal(ret.kind, 'retired-child');
  assert.equal(ret.name, 'old-plan');
  const retOk = decideIntakeCaller({origin: ret, target: 'new-plan', hasBranch: false, hasReceipt: true});
  assert.equal(retOk.allowed, true);
  assert.equal(retOk.mode, 'retired');
  assert.equal(retOk.retiredChange, 'old-plan');

  // Retired child without accepted completion receipt (stale/unverified)
  const retNoReceipt = decideIntakeCaller({origin: ret, target: 'new-plan', hasBranch: false, hasReceipt: false});
  assert.equal(retNoReceipt.allowed, false);
  assert.equal(retNoReceipt.code, 'retired-unverified');

  // Same-name reused: retired folder still exists, receipt exists, but change/old-plan is active again
  const retReused = decideIntakeCaller({origin: ret, target: 'new-plan', hasBranch: true, hasReceipt: true});
  assert.equal(retReused.allowed, false);
  assert.equal(retReused.code, 'retired-reused');

  // Active worktree: own-change allowed, unrelated target and nameless intake rejected
  const activeWts = [...baseWts, {path: '/repo/.govkit/worktrees/active-plan', branch: 'change/active-plan'}];
  const act = classifyCallerOrigin({cwd: '/repo/.govkit/worktrees/active-plan', top: '/repo/.govkit/worktrees/active-plan', primary, branch: 'change/active-plan', worktrees: activeWts});
  assert.equal(act.kind, 'active');
  assert.equal(act.name, 'active-plan');
  const own = decideIntakeCaller({origin: act, target: 'active-plan'});
  assert.equal(own.allowed, true);
  assert.equal(own.mode, 'own-change');
  const other = decideIntakeCaller({origin: act, target: 'other-plan'});
  assert.equal(other.allowed, false);
  assert.equal(other.code, 'active-change');
  const nameless = decideIntakeCaller({origin: act, target: null});
  assert.equal(nameless.allowed, false);
  assert.equal(nameless.code, 'active-change');

  // The empty folder of a change not yet opened allows that change alone, and nothing once its branch is there again
  assert.deepEqual(decideIntakeCaller({origin: ret, target: 'old-plan'}), {allowed: true, mode: 'own-change', change: 'old-plan', origin: ret});
  for (const target of ['new-plan', null]) assert.equal(decideIntakeCaller({origin: ret, target}).code, 'retired-unverified');
  assert.equal(decideIntakeCaller({origin: ret, target: 'old-plan', hasBranch: true}).code, 'retired-reused');

  // Ambiguous origins: worktrees root, invalid name, detached HEAD in worktree, linked non-change worktree
  const wtRoot = classifyCallerOrigin({cwd: '/repo/.govkit/worktrees', top: primary, primary, branch: 'main', worktrees: baseWts});
  assert.equal(wtRoot.kind, 'ambiguous');
  assert.equal(decideIntakeCaller({origin: wtRoot, target: 'new-plan'}).allowed, false);

  const badName = classifyCallerOrigin({cwd: '/repo/.govkit/worktrees/NOT_VALID', top: primary, primary, branch: 'main', worktrees: baseWts});
  assert.equal(badName.kind, 'ambiguous');
  assert.equal(decideIntakeCaller({origin: badName, target: 'new-plan'}).allowed, false);

  const detached = classifyCallerOrigin({cwd: '/repo/.govkit/worktrees/active-plan', top: '/repo/.govkit/worktrees/active-plan', primary, branch: null, worktrees: [...baseWts, {path: '/repo/.govkit/worktrees/active-plan', branch: null}]});
  assert.equal(detached.kind, 'ambiguous');
  assert.equal(decideIntakeCaller({origin: detached, target: 'active-plan'}).allowed, false);

  const linked = classifyCallerOrigin({cwd: '/other-wt', top: '/other-wt', primary, branch: 'feature', worktrees: [...baseWts, {path: '/other-wt', branch: 'feature'}]});
  assert.equal(linked.kind, 'ambiguous');
  assert.equal(decideIntakeCaller({origin: linked, target: 'new-plan'}).allowed, false);
});

test('V2: blobTexts parses complete answers and throws on truncated header, truncated body, missing trailing newline, or wrong id', () => {
  const oidA = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
  const oidB = 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';
  const textA = 'café\n', textB = 'ok';
  const bufA = Buffer.from(textA, 'utf8'), bufB = Buffer.from(textB, 'utf8');
  const full = Buffer.concat([
    Buffer.from(`${oidA} blob ${bufA.length}\n`), bufA, Buffer.from('\n'),
    Buffer.from(`${oidB} blob ${bufB.length}\n`), bufB, Buffer.from('\n'),
  ]);
  const items = [{path: 'a.md', oid: oidA}, {path: 'b.md', oid: oidB}];

  const got = blobTexts(full, items);
  assert.deepEqual([...got.entries()], [['a.md', textA], ['b.md', textB]]);
  assert.equal(blobTexts(Buffer.alloc(0), []).size, 0);

  // truncated header
  assert.throws(() => blobTexts(Buffer.from(`${oidA} blob 5`), [items[0]]), e => e instanceof GitError && /header/.test(e.message));
  // truncated body
  assert.throws(() => blobTexts(Buffer.from(`${oidA} blob 10\nabc`), [items[0]]), e => e instanceof GitError && /body/.test(e.message));
  // missing trailing newline
  assert.throws(() => blobTexts(Buffer.from(`${oidA} blob 3\nabc`), [items[0]]), e => e instanceof GitError && /newline/.test(e.message));
  // wrong object id
  assert.throws(() => blobTexts(Buffer.from(`${oidB} blob 2\nok\n`), [items[0]]), e => e instanceof GitError && /expected/.test(e.message));
  // unexpected header (missing or non-blob)
  assert.throws(() => blobTexts(Buffer.from(`${oidA} missing\n`), [items[0]]), e => e instanceof GitError && /unexpected/.test(e.message));
  assert.throws(() => blobTexts(Buffer.from(`${oidA} tree 0\n\n`), [items[0]]), e => e instanceof GitError && /unexpected/.test(e.message));
});

test('treeEntries validates NUL-terminated ls-tree rows and throws on cuts in header, path, or final terminator', () => {
  const oidA = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
  const oidB = 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';
  const good = `100644 blob ${oidA}\tplans/p/ledger.md\x00040000 tree ${oidB}\tplans/p\0`;
  const got = treeEntries(good);
  assert.deepEqual([...got.entries()], [
    ['plans/p/ledger.md', {type: 'blob', oid: oidA}],
    ['plans/p', {type: 'tree', oid: oidB}],
  ]);
  assert.equal(treeEntries('').size, 0);

  // cut in header
  assert.throws(() => treeEntries('100644 bl\0'), e => e instanceof GitError && /malformed/.test(e.message));
  // cut in oid
  assert.throws(() => treeEntries(`100644 blob ${oidA.slice(0, 10)}\0`), e => e instanceof GitError && /malformed/.test(e.message));
  // cut in path (missing tab / truncated row)
  assert.throws(() => treeEntries(`100644 blob ${oidA}\0`), e => e instanceof GitError && /malformed/.test(e.message));
  // missing final NUL terminator
  assert.throws(() => treeEntries(`100644 blob ${oidA}\tplans/p/ledger.md`), e => e instanceof GitError && /NUL/.test(e.message));
  // empty row (double NUL)
  assert.throws(() => treeEntries(`100644 blob ${oidA}\tplans/p/ledger.md\0\0`), e => e instanceof GitError && /malformed/.test(e.message));
});
