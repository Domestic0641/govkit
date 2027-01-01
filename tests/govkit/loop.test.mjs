// The serial loop engine (in-memory everyday tests): serial order, durable record, blocker stops, restart recovery, duplicate and malformed result rejection, and the single planner wake.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {engine, executionHost, workerCheck, startLoopHost} from '../../govkit/bin/lib/loop.mjs';
import {memoryStore, emptyLoop, runLoop, progress, notify, validate, dirtyBlocker,
  taskRec, authorizedPaths} from '../../govkit/bin/lib/loop-core.mjs';
import {outsideWrite, tasksPacket} from '../../govkit/bin/lib/hand-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {parseGatesConfig} from '../../govkit/bin/lib/gates-core.mjs';
import {appendEntry} from '../../govkit/bin/lib/records.mjs';
import {PLAN, kitRoot} from './fixtures.mjs';
import {usableSnapshot} from '../../govkit/bin/lib/deliver.mjs';
import {mkdtempSync, rmSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileStore, loopHostState} from '../../govkit/bin/lib/hand-store.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {fakePaseo} from './fake-paseo.mjs';

const result = (task, {outcome = 'done', mark = 'all of it'} = {}) => `entry: 1
kind: evidence
record: plan-ledger
plan: demo
action: execute
route: pending
date: 2026-12-13
session: s1
base: abc1234
summary: ${mark}
task: ${task}
outcome: ${outcome}
worker: hand-${task}

## Done

${mark}

## Proof observed

passed

## Findings

none
`;
const EMPTY = {index: {}, worktree: {}};

function hostOf(over = {}) {
  const calls = {launch: [], notify: [], sleep: 0};
  const host = {
    snapshot: () => EMPTY, usable: usableSnapshot, changed: () => [], dirty: () => [],
    diff: () => 'diff --git a/f1.txt b/f1.txt\n+one\n',
    launch(loop, req) { calls.launch.push({...req}); return {ok: true, hand: `hand-${req.task}-${req.attempt}`, ref: `ref-${req.task}-${req.attempt}`}; },
    result: () => ({state: 'waiting'}),
    notify(loop, state, text) { calls.notify.push(text); return {ok: true}; },
    sleep() { calls.sleep += 1; },
    ...over,
  };
  return {host, calls};
}
function policyOf({proof = null, file = null, tasks = [1, 2]} = {}) {
  const filed = [];
  const p = {
    mode: 'execution',
    tasks: () => tasks.map(n => ({n, write: [`f${n}.txt`], read: [], profile: 'cheap-executor'})),
    proof: (loop, rec) => (proof ? proof(loop, rec) : {ok: true, verdict: 'passed', boundedOutput: '', command: `test -f f${rec.n}.txt`}),
    file: (loop, rec, got) => { filed.push({task: rec.n, hand: got?.hand}); return file ? file(loop, rec, got) : {ok: true}; },
  };
  return {p, filed};
}
const results = map => (loop, req) => { const got = map[`${req.task}:${req.attempt}`]; return got ? {...got, hand: `hand-${req.task}-${req.attempt}`} : {state: 'waiting'}; };
const returned = (task, opts) => ({...opts, state: 'returned', text: result(task, opts)});
const failedProof = (output, verdict = 'failed') => ({ok: false, verdict, boundedOutput: output, command: 'test -f f1.txt'});
const make = ({policy, host, store = memoryStore(), clock = () => 1_800_000_000_000}) => engine({plan: 'demo', policy, host, store, clock});

test('the happy path runs the tasks one after another, files one settled entry each and wakes the planner once', () => {
  const {host, calls} = hostOf({result: results({'1:1': returned(1), '2:1': returned(2)})});
  const {p, filed} = policyOf();
  const loop = make({policy: p, host});
  const r = runLoop(loop);
  assert.equal(r.state, 'finished');
  assert.deepEqual(loop.state.tasks.map(t => t.state), ['passed', 'passed']);
  assert.deepEqual(calls.launch.map(x => [x.task, x.attempt, x.profile]), [[1, 1, 'cheap-executor'], [2, 1, 'cheap-executor']]);
  assert.deepEqual(filed.map(x => x.task), [1, 2], 'one filing for each passing task, and none for a failure');
  assert.equal(calls.notify.length, 1, 'one wake for the whole run');
  assert.match(calls.notify[0], /finished/);
  assert.deepEqual(loop.state.authorized, [], 'nothing was written, so nothing is authorized');
});

test('the write boundary waits for the worker to return: a worker still out is never stopped mid-turn, and the check lands before the proof', () => {
  let proofs = 0, calls = 0;
  const {host} = hostOf({changed: () => ['f1.txt', '.git/secret.mjs'],
    result: () => (++calls < 3 ? {state: 'waiting'} : returned(1))});
  const {p, filed} = policyOf({tasks: [1], proof: () => { proofs += 1; return {ok: true, verdict: 'passed', boundedOutput: '', command: 'true'}; }});
  const loop = make({policy: p, host});
  assert.equal(progress(loop).action, 'dispatched');
  for (let i = 0; i < 2; i++) {
    assert.equal(progress(loop).action, 'waiting');
    assert.equal(loop.state.state, 'waiting', 'the run waits while the worker is out');
    assert.equal(loop.state.blocker, null, 'an out-of-scope edit is not acted on mid-turn');
  }
  assert.equal(proofs, 0);
  const back = progress(loop);
  assert.equal(back.action, 'blocked');
  assert.equal(loop.state.blocker.kind, 'unsafe-target', 'once the worker has returned, the boundary is checked');
  assert.match(loop.state.blocker.why, /secret\.mjs/);
  assert.equal(proofs, 0, 'and it is checked before the proof runs');
  assert.equal(filed.length, 0);
});

test('coordination: write scope — a bare folder path is one exact path and a trailing slash is the subtree grant, and both the dirty and the return checks read it the same way', () => {
  const writeBoundary = ({changed, write}) => { const r = outsideWrite({changed, write}); return {ok: !r.extra.length, outside: r.extra}; };
  // `src` without a slash names one path: it covers itself, never a file inside it.
  assert.deepEqual(writeBoundary({changed: ['src'], write: ['src']}), {ok: true, outside: []});
  assert.equal(writeBoundary({changed: ['src/a.mjs'], write: ['src']}).ok, false, 'a bare path is not a folder grant');
  assert.deepEqual(dirtyBlocker({paths: ['src/a.mjs'], authorized: ['src']}).external, ['src/a.mjs'], 'and the dirty check agrees');
  // An expressly written subtree, ending in its slash, covers its children and itself.
  assert.deepEqual(writeBoundary({changed: ['src/a.mjs'], write: ['src/']}), {ok: true, outside: []});
  assert.deepEqual(writeBoundary({changed: ['src/'], write: ['src/']}), {ok: true, outside: []});
  assert.deepEqual(dirtyBlocker({paths: ['src/a.mjs'], authorized: ['src/']}), {blocked: false, external: []});
  // A name that merely starts with the folder's word is a different path, on both checks.
  for (const look of ['src2/a.mjs', 'src-extra/a.mjs', 'notsrc/a.mjs']) {
    assert.equal(writeBoundary({changed: [look], write: ['src/']}).ok, false, `the return check refuses ${look}`);
    assert.deepEqual(dirtyBlocker({paths: [look], authorized: ['src/']}).external, [look], `the dirty check refuses ${look}`);
  }
  assert.deepEqual(dirtyBlocker({paths: ['src/a.mjs', 'outside.txt'], authorized: ['src/']}).external, ['outside.txt']);
  // And a file outside the grant is still outside it.
  assert.equal(writeBoundary({changed: ['lib/a.mjs'], write: ['src/']}).ok, false);
  // Spaced filenames inside an allowed folder pass all three checks; unsafe/unwritable spaced variants stay refused (V3).
  assert.deepEqual(outsideWrite({changed: ['src/my file.mjs'], write: ['src/']}), {stop: false, extra: []});
  assert.deepEqual(dirtyBlocker({paths: ['src/my file.mjs'], authorized: ['src/']}), {blocked: false, external: []});
  const spacedEntry = parseLedger('entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: demo\naction: execute\nroute: delivered\ndate: 2026-12-18\nsession: s\nauthority: -\nbase: abc\nsummary: done\ntask: 1\noutcome: done\nworker: h1\n').entries;
  assert.deepEqual(authorizedPaths({dirty: ['src/my file.mjs'], entries: spacedEntry, tasks: [{n: 1, write: ['src/'], read: [], proof: {}, actions: []}]}), ['src/my file.mjs']);
  for (const bad of ['src/../my file.mjs', '.git/my file', '.govkit/my file', 'items/my file.md', 'plans/my file.md', '/abs/my file.mjs', 'C:/my file.mjs', 'src\\my file.mjs', 'src/my\nfile.mjs']) {
    assert.equal(outsideWrite({changed: [bad], write: ['src/']}).kind, 'unsafe-target', bad);
    assert.deepEqual(dirtyBlocker({paths: [bad], authorized: ['src/']}).external, [bad], bad);
  }
});

test('a run takes its authorized paths from its policy', () => {
  const {host} = hostOf(), {p} = policyOf();
  const seeded = engine({plan: 'demo', policy: {...p, authorized: ({plan}) => [`plans/${plan}/`]}, host, store: memoryStore(), clock: () => 1000});
  assert.deepEqual(seeded.state.authorized, ['plans/demo/']);
});

test('a 2-task serial loop advances over task 1\'s own uncommitted edits, and an external edit still blocks it', () => {
  // An edit already there before the run stops it before anything is launched.
  const already = hostOf({dirty: () => ['outside.txt']});
  assert.equal(runLoop(make({policy: policyOf({tasks: [1]}).p, host: already.host})).state, 'blocked');
  assert.equal(already.calls.launch.length, 0);
  const passing = () => ({ok: true, verdict: 'passed', boundedOutput: '', command: 'test -f f1.txt'});
  // Task 1's edit only shows up after its proof ran, so the comparison taken while collecting saw nothing: what it wrote is still the run's own work.
  const proven = new Set(); let filed = 0;
  const late = hostOf({changed: loop => (proven.has(loop.state.current?.task) ? [`f${loop.state.current.task}.txt`] : []),
    dirty: () => (filed ? ['f1.txt'] : []), result: results({'1:1': returned(1), '2:1': returned(2)})});
  const one = policyOf({proof: (loop, rec) => { proven.add(rec.n); return passing(); }, file: () => { filed += 1; return {ok: true}; }});
  const first = make({policy: one.p, host: late.host});
  assert.equal(runLoop(first).state, 'finished', 'task 2 is not stopped by task 1\'s uncommitted edit');
  assert.deepEqual(late.calls.launch.map(x => x.task), [1, 2]);
  assert.deepEqual(first.state.authorized, ['f1.txt', 'f2.txt']);
  // An edit the run did not make is still a stop, even beside a path the run does own.
  let done = 0;
  const outside = hostOf({changed: () => ['f1.txt'], dirty: () => (done ? ['f1.txt', 'outside.txt'] : []),
    result: results({'1:1': returned(1), '2:1': returned(2)})});
  const three = policyOf({file: () => { done += 1; return {ok: true}; }});
  const loop = make({policy: three.p, host: outside.host});
  assert.equal(runLoop(loop).state, 'blocked');
  assert.equal(loop.state.blocker.kind, 'dirty-workspace');
  assert.deepEqual(loop.state.blocker.paths, ['outside.txt']);
  assert.deepEqual(outside.calls.launch.map(x => x.task), [1], 'nothing is launched over the outside edit');
});

test('a proof that does not finish stops the loop as a timeout', () => {
  const {host} = hostOf({result: results({'1:1': returned(1)})});
  const {p} = policyOf({tasks: [1], proof: () => ({ok: false, verdict: 'timed out', boundedOutput: 'stopped', command: 'slow-proof'})});
  const loop = make({policy: p, host});
  assert.equal(runLoop(loop).state, 'blocked'); assert.equal(loop.state.blocker.kind, 'timeout');
});

test('a worker that reports a blocker, a malformed result and a mismatched result each stop the loop, and none of them passes', () => {
  // An unfinished outcome is filed as pending on the way (its findings are seen); nothing else is filed.
  const withAuthority = result(1).replace('## Findings\n\nnone', '## Findings\n\n- [open] the meaning must change · evidence: x · touches: meaning');
  for (const [name, got, kind] of [
    ['blocked worker', returned(1, {outcome: 'blocked'}), 'worker-blocked'],
    ['an open finding about the meaning', {state: 'returned', hand: 'hand-1-1', text: withAuthority}, 'worker-blocked'],
    ['malformed result', {state: 'returned', hand: 'hand-1-1', text: result(1) + '\n---\n\n' + result(1)}, 'bad-result'],
    ['mismatched task', {state: 'returned', hand: 'hand-1-1', text: result(2)}, 'bad-result'],
  ]) {
    const {host} = hostOf({result: () => got});
    const {p, filed} = policyOf({tasks: [1]});
    const loop = make({policy: p, host});
    const r = runLoop(loop);
    assert.equal(r.state, 'blocked', name);
    assert.equal(['bad-result', 'mismatch'].includes(loop.state.blocker.kind) ? 'bad-result' : loop.state.blocker.kind, kind, name);
    assert.equal(filed.length, name === 'blocked worker' ? 1 : 0, `${name}: only the unfinished result is filed`);
    assert.equal(loop.state.tasks[0].state === 'passed', false, `${name}: nothing passes`);
  }
  // A duplicate hand is rejected by the validator itself, before anything could be filed twice.
  const state = emptyLoop({plan: 'demo', run: 'r1', tasks: [1], now: 1});
  state.seen.push('hand-1');
  const v = validate(state, taskRec(state, 1), {state: 'returned', hand: 'hand-1', text: result(1), run: 'r1', task: 1});
  assert.equal(v.verdict, 'duplicate');
  assert.equal(validate(state, taskRec(state, 1), {state: 'returned', hand: 'other', text: result(1), run: 'r1', task: 1}).verdict, 'returned');
  assert.equal(validate(state, taskRec(state, 1), {state: 'returned', hand: 'other', text: '', run: 'r1', task: 1}).verdict, 'malformed');
});

test('a planner wake is idempotent: a second call writes nothing and tells nobody, and a failed notice is recorded once', () => {
  const {host, calls} = hostOf();
  const {p} = policyOf();
  const loop = make({policy: p, host, clock: () => Date.parse('2027-01-01T02:03:04.000Z')});
  loop.state.state = 'blocked'; loop.state.blocker = {kind: 'x', why: 'a blocker', at: '2027-01-01T02:03:04.000Z'};
  assert.equal(notify(loop).ok, true);
  assert.equal(notify(loop).skipped, true);
  assert.equal(calls.notify.length, 1);
  assert.ok(calls.notify[0].includes(`run ${loop.state.run}, 2027-01-01T02:03:04.000Z`), calls.notify[0]);
  assert.equal(loop.state.notified, true);
  // A notice that could not be sent is recorded as failed, and is still not sent twice.
  let badCalls = 0;
  const bad = hostOf({notify: () => { badCalls += 1; return {ok: false, why: 'no session to tell'}; }});
  const l2 = make({policy: p, host: bad.host});
  l2.state.state = 'blocked'; l2.state.blocker = {kind: 'x', why: 'a blocker'};
  assert.equal(notify(l2).ok, false);
  assert.equal(l2.state.notify.why, 'no session to tell');
  assert.equal(notify(l2).skipped, true);
  assert.equal(badCalls, 1, 'a notice that could not be sent is still not sent twice');
});

test('two processes sharing one record send one notice: the claim is made under the store lock before sending', () => {
  const store = memoryStore();
  const {host, calls} = hostOf();
  const {p} = policyOf();
  const a = make({policy: p, host, store});
  a.state.state = 'blocked'; a.state.blocker = {kind: 'x', why: 'a blocker'};
  a.save();
  const b = make({policy: p, host, store: {...store, load: () => JSON.parse(JSON.stringify(store.load()))}});
  b.state.state = 'blocked'; b.state.blocker = {kind: 'x', why: 'a blocker'};
  assert.equal(notify(a).skipped, false);
  assert.equal(notify(b).skipped, true, 'the second process finds the claim and does not send');
  assert.equal(calls.notify.length, 1);
});

test('the loop host is detached by default, and its pid reads as running', () => {
  const made = startLoopHost({repo: '/r', plan: 'demo', command: ['node', 'x'],
    detach: () => ({pid: process.pid})});
  assert.equal(made.kind, 'detached');
  assert.equal(made.pid, process.pid);
  assert.equal(loopHostState({host: made}).state, 'running');
});

test('a filing policy that throws blocks the loop on the filing, files nothing and advances nothing', () => {
  const {host, calls} = hostOf({result: results({'1:1': returned(1), '2:1': returned(2)})});
  const {p, filed} = policyOf({file: () => { throw new Error('the draft cannot be written'); }});
  const loop = make({policy: p, host});
  const r = runLoop(loop);
  assert.equal(r.state, 'blocked'); assert.equal(loop.state.blocker.kind, 'filing-failed');
  assert.match(loop.state.blocker.why, /draft cannot be written/);
  assert.equal(calls.launch.length, 1, 'the next task is never dispatched');
  assert.deepEqual(loop.state.tasks.map(t => t.state), ['blocked', 'pending']);
  assert.equal(filed.length, 1, 'the attempt reached filing, and nothing more');
});

test('a worker held at a permission prompt keeps the loop waiting, and no attempt is spent on it', () => {
  const waits = fakePaseo({wait: {out: {status: 'permission', message: 'Agent is idle.'}}});
  const w = workerCheck({launcher: waits.l, ref: 'a1'});
  assert.equal(w.state, 'waiting', 'a permission prompt is a wait');
  assert.equal(w.paused, true, 'and the plan reads it as a paused worker');
  const {host} = hostOf();
  const real = executionHost({repo: null, ctx: {launcher: waits.l, env: {}}});
  const {p} = policyOf({tasks: [1]});
  const loop = make({policy: p, host: {...host, result: (l, req) => real.result(l, req)}});
  assert.equal(progress(loop).action, 'dispatched');
  for (let i = 0; i < 3; i += 1) assert.equal(progress(loop).action, 'waiting');
  const rec = taskRec(loop.state, 1);
  assert.equal(rec.attempts.length, 1, 'the permission wait is never read as a second attempt');
  assert.equal(rec.attempts[0].verdict, null, 'the attempt has not failed');
  assert.equal(loop.state.state, 'waiting');
});

test('a stop written after the last read before a dispatch still keeps that worker from being launched', () => {
  const store = memoryStore();
  let written = false;
  // The window is after `progress` has read the record and before the dispatch writes `launching`: the snapshot read is the last step in it.
  const snapshot = () => {
    if (!written) {
      written = true;
      store.save({...store.load(), state: 'blocked', notified: true, blocker: {kind: 'stopped', why: 'stopped by a govkit command', at: '2026-12-14T00:00:00.000Z'}});
    }
    return EMPTY;
  };
  const {host, calls} = hostOf({snapshot});
  const {p} = policyOf({tasks: [1]});
  const loop = make({policy: p, host, store});
  const r = runLoop(loop);
  assert.deepEqual(calls.launch, [], 'a stop that landed before the launch is honoured, not written over');
  assert.equal(loop.state.state, 'blocked');
  assert.equal(loop.state.blocker.kind, 'stopped');
  assert.equal(r.state, 'blocked');
});

test('a stop written while the snapshot read throws is the run\'s end, not the loop\'s own blocker', () => {
  const store = memoryStore();
  let written = false, notices = 0;
  // `govkit loop stop` records the run while the loop reads the worktree before an attempt, and the read then throws: the local block the loop
  // proposes must not write its own reason over the recorded stop, nor announce a second end.
  const snapshot = () => {
    if (!written) {
      written = true;
      store.save({...store.load(), state: 'blocked', notified: true, updatedAt: '2026-12-14T00:00:00.000Z',
        blocker: {kind: 'stopped', why: 'stopped by a govkit command', at: '2026-12-14T00:00:00.000Z'}});
    }
    throw new Error('the worktree cannot be read');
  };
  const {host, calls} = hostOf({snapshot, notify: () => { notices += 1; return {ok: true}; }});
  const {p} = policyOf({tasks: [1]});
  const loop = make({policy: p, host, store});
  const r = runLoop(loop);
  assert.deepEqual(calls.launch, [], 'no worker is launched over the recorded stop');
  assert.equal(r.state, 'blocked');
  assert.equal(loop.state.blocker.kind, 'stopped', 'the run reports the recorded stop, never its own no-baseline blocker');
  assert.equal(store.load().state, 'blocked', 'the recorded stop stands in the store');
  assert.equal(store.load().blocker.kind, 'stopped', 'the recorded stop is not overwritten by the local blocker');
  assert.equal(notices, 0, 'a stop that already woke the planner is never announced twice');
});

test('a stop written after the final proof read survives the finished save', () => {
  const store = memoryStore();
  let written = false, notices = 0;
  // The stop lands after the post-proof read and before the final `finished` save: the save must not replace it with the pass it proposed.
  const stopNow = () => {
    if (written) return;
    written = true;
    store.save({...store.load(), state: 'blocked', notified: true, updatedAt: '2026-12-14T00:00:00.000Z',
      blocker: {kind: 'stopped', why: 'stopped by a govkit command', at: '2026-12-14T00:00:00.000Z'}});
  };
  const {host, calls} = hostOf({result: results({'1:1': returned(1)}), notify: () => { notices += 1; return {ok: true}; }});
  const {p, filed} = policyOf({tasks: [1], file: () => { stopNow(); return {ok: true}; }});
  const loop = make({policy: p, host, store});
  const r = runLoop(loop);
  assert.deepEqual(filed.map(x => x.task), [1], 'the attempt reached filing before the stop landed');
  assert.equal(r.state, 'blocked', 'the run ends as the recorded stop said, not as finished');
  assert.equal(store.load().state, 'blocked', 'the finished save never replaces the recorded stop');
  assert.equal(store.load().blocker.kind, 'stopped');
  assert.equal(notices, 0, 'the stop that already woke the planner is not announced again');
  assert.deepEqual(calls.launch.map(x => x.task), [1]);
});

test('a timed-out or unreadable worker stops on its own answer, before any comparison with the worktree', () => {
  for (const [state, kind] of [['timeout', 'timeout'], ['unknown', 'launch-unknown']]) {
    let compared = 0;
    const {host, calls} = hostOf({changed: () => { compared += 1; return ['f1.txt', 'secret.txt']; }, result: () => ({state, why: 'the worker says so'})});
    const {p, filed} = policyOf({tasks: [1]});
    const loop = make({policy: p, host});
    const r = runLoop(loop);
    assert.equal(loop.state.blocker.kind, kind, `${state}: the worker's own answer decides the stop`);
    assert.equal(compared, 0, `${state}: no write boundary is read for a worker that is still out or cannot be read`);
    assert.equal(filed.length, 0);
    assert.equal(r.state, 'blocked');
    assert.equal(calls.launch.length, 1, `${state}: no second worker follows it`);
  }
});

test('an unchanged no-return assignment stops the loop for re-slicing', () => {
  const {host: noReturnHost, calls: noReturnCalls} = hostOf({
    result: results({'1:1': {state: 'failed', why: 'the worker exited without writing a result'}}),
  });
  const noReturnLoop = make({policy: policyOf({tasks: [1]}).p, host: noReturnHost});
  const r1 = runLoop(noReturnLoop);
  assert.equal(r1.state, 'blocked');
  assert.equal(noReturnLoop.state.blocker.kind, 'no-return');
  assert.equal(noReturnCalls.launch.length, 1, 'no-return stops immediately for re-slicing without retrying');

});

test('a launch that throws blocks the loop as launch-failed and says why the worker was not started', () => {
  const {p} = policyOf({tasks: [1]});
  const {host, calls} = hostOf({launch: () => { throw new Error('the hand was refused\nsecond line'); }});
  const loop = make({policy: p, host});
  const r = runLoop(loop);
  assert.equal(r.state, 'blocked'); assert.equal(loop.state.blocker.kind, 'launch-failed');
  assert.equal(loop.state.blocker.why, 'the worker was not started: the hand was refused');
  assert.equal(calls.launch.length, 0);
});

test('outside-Write edits: a safe one auto-continues as an extra file, which authorizedPaths then carries; a protected or unsafe one stops (workflow R3)', () => {
  const gatesConfig = {protectedSurfaces: {prefixes: ['govkit/text-limits.txt', 'govkit/config/'], capabilityDeltasAlwaysProtected: true}};
  const kept = outsideWrite({changed: ['src/app.mjs', 'tests/govkit/extra.test.mjs'], write: ['src/app.mjs'], gatesConfig});
  assert.equal(kept.stop, false);
  assert.deepEqual(kept.extra, ['tests/govkit/extra.test.mjs']);

  const parsed = parseLedger('entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: demo\naction: execute\nroute: delivered\ndate: 2026-12-18\nsession: s\nauthority: -\nbase: abc\nsummary: done\ntask: 1\noutcome: done\nworker: h1\n\n## Extra files\n- tests/govkit/extra.test.mjs: added focused regression test\n');
  const auth = authorizedPaths({
    dirty: ['src/app.mjs', 'tests/govkit/extra.test.mjs', 'unlisted.mjs'],
    entries: parsed.entries,
    tasks: [{n: 1, write: ['src/app.mjs'], read: [], proof: {command: 'node --test', expected: 'pass'}, actions: []}],
  });
  assert.deepEqual(auth.sort(), ['src/app.mjs', 'tests/govkit/extra.test.mjs']);

  const prot = outsideWrite({changed: ['govkit/text-limits.txt'], write: ['src/app.mjs'], gatesConfig});
  assert.equal(prot.stop, true); assert.equal(prot.kind, 'protected-surface');
  const mixed = outsideWrite({changed: ['tests/govkit/a.test.mjs', 'govkit/text-limits.txt'], write: ['src/app.mjs'], gatesConfig});
  assert.equal(mixed.stop, true); assert.equal(mixed.kind, 'protected-surface'); assert.deepEqual(mixed.paths, ['govkit/text-limits.txt']);
  for (const bad of ['.git/config', '.govkit/x', 'items/a.md', 'plans/p1/change.md', '../up.txt']) assert.equal(outsideWrite({changed: [bad], write: ['src/app.mjs'], gatesConfig}).kind, 'unsafe-target', bad);
  assert.equal(outsideWrite({changed: ['tests/a.mjs'], write: [], gatesConfig}).stop, false, 'a task with Write: none keeps a safe adjacent edit too');
});

test('accept runs post-proof diff & protection scan BEFORE file(), rejecting proof-time drift without filing', () => {
  const gatesConfig = {protectedSurfaces: {prefixes: ['govkit/text-limits.txt'], capabilityDeltasAlwaysProtected: true}};
  let filed = false;
  let postProof = false;
  const host = {
    dirty: () => [],
    snapshot: () => ({index: {}, worktree: {}}),
    usable: () => true,
    changed: () => postProof ? ['src/app.mjs', 'govkit/text-limits.txt'] : ['src/app.mjs'],
    launch: () => ({ok: true, hand: 'h1'}),
    result: () => ({
      state: 'returned',
      hand: 'h1',
      run: 'r1',
      task: 1,
      text: 'entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: demo\naction: execute\nroute: pending\ndate: 2026-12-18\nsession: s\nauthority: -\nbase: abc\nsummary: done\ntask: 1\noutcome: done\nworker: h1\n',
    }),
    notify: () => ({ok: true}),
  };
  const policy = {
    gatesConfig,
    tasks: () => [{n: 1, write: ['src/app.mjs'], read: []}],
    proof: () => { postProof = true; return {ok: true, verdict: 'passed', command: 'test', boundedOutput: 'ok'}; },
    file: () => { filed = true; return {ok: true}; },
  };
  const loop = engine({plan: 'demo', run: 'r1', policy, host, store: memoryStore()});
  progress(loop); // dispatch
  const res = progress(loop); // collect -> proof -> post-proof scan BEFORE file()
  assert.equal(res.action, 'blocked');
  assert.equal(res.blocker.kind, 'protected-surface');
  assert.equal(filed, false, 'file() must never be called when post-proof drift hits a protected surface');
});

test('refreshCompletedProofs runs before marking loop finished and stops cleanly on failure', () => {
  const mkLoop = refreshCompletedProofs => {
    const host = {
      dirty: () => [],
      snapshot: () => ({index: {}, worktree: {}}),
      usable: () => true,
      changed: () => ['src/app.mjs'],
      launch: () => ({ok: true, hand: 'h1'}),
      result: () => ({
        state: 'returned',
        hand: 'h1',
        run: 'r1',
        task: 1,
        text: 'entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: demo\naction: execute\nroute: pending\ndate: 2026-12-18\nsession: s\nauthority: -\nbase: abc\nsummary: done\ntask: 1\noutcome: done\nworker: h1\n',
      }),
      notify: () => ({ok: true}),
    };
    const policy = {
      tasks: () => [{n: 1, write: ['src/app.mjs'], read: []}],
      proof: () => ({ok: true, verdict: 'passed', command: 'test', boundedOutput: 'ok'}),
      file: () => ({ok: true}),
      yield: () => null,
      refreshCompletedProofs,
    };
    return engine({plan: 'demo', run: 'r1', policy, host, store: memoryStore()});
  };

  let calls = 0;
  const okLoop = mkLoop(() => { calls++; return {ok: true}; });
  progress(okLoop);
  const okRes = progress(okLoop);
  assert.equal(okRes.action, 'accepted');
  assert.equal(okLoop.state.state, 'finished');
  assert.equal(calls, 1, 'refreshCompletedProofs runs once before marking finished');

  let failCalls = 0;
  const failLoop = mkLoop(() => { failCalls++; return {ok: false, failedTask: 1, finding: 'stale proof failed'}; });
  progress(failLoop);
  const failRes = progress(failLoop);
  assert.equal(failRes.action, 'blocked');
  assert.equal(failRes.blocker.kind, 'proof-refresh-failed');
  assert.equal(failRes.blocker.task, 1);
  assert.equal(failCalls, 1);
  assert.equal(failLoop.state.state, 'blocked', 'must stop cleanly instead of finishing');
});

test('non-filed terminal outcomes close, while waiting, timeout and unknown do not', () => {
  for (const [got, proof, file, expected] of [
    [returned(1), failedProof('failure'), null, true],
    [returned(1, {outcome: 'blocked'}), null, null, true],
    [returned(1, {outcome: 'partly done'}), null, null, true],
    [{state: 'returned', text: 'bad'}, null, null, true],
    [returned(1), null, () => ({ok: false}), true],
    [{state: 'timeout'}, null, null, false],
    [{state: 'unknown'}, null, null, false],
    [{state: 'waiting'}, null, null, false],
  ]) {
    const closed = [], {p} = policyOf({tasks: [1], proof: proof ? () => proof : null, file});
    const {host} = hostOf({result: results({'1:1': got})});
    const loop = make({policy: {...p, closeTerminal: (l, hand) => closed.push(hand)}, host});
    runLoop(loop, {maxSteps: 3});
    assert.equal(closed.includes('hand-1-1'), expected, JSON.stringify(got));
  }
});

test('an unfinished loop result is filed as pending before the loop stops; a done one whose proof failed is not', () => {
  for (const [outcome, proof, expected] of [['partly done', null, 1], ['done', () => failedProof('no'), 0]]) {
    const {host} = hostOf({result: results({'1:1': returned(1, {outcome})})}), {p, filed} = policyOf({tasks: [1], proof});
    const loop = make({policy: p, host});
    assert.equal(runLoop(loop).state, 'blocked', outcome);
    assert.equal(filed.length, expected, outcome);
  }
  const {host} = hostOf({result: results({'1:1': returned(1, {outcome: 'partly done'})})}), {p} = policyOf({tasks: [1], file: () => ({ok: false, why: 'disk full'})});
  const loop = make({policy: p, host});
  runLoop(loop);
  assert.equal(loop.state.blocker.kind, 'filing-failed');
  assert.match(loop.state.blocker.why, /disk full/);
});

const withDir = fn => { const d = mkdtempSync(join(tmpdir(), 'govkit-loop-ev-')); try { return fn(d); } finally { rmSync(d, {recursive: true, force: true}); } };

test('a run reads its record and makes its first save inside the store\'s lock, so two starts cannot both read no record', () => {
  withDir(repo => {
    const base = fileStore(repo, 'demo');
    let depth = 0; const unlocked = [];
    // The same store, with every call that happens above the lock noted: a load or a save there is one another process could race.
    const spied = {
      path: base.path,
      exclusive(fn) { depth += 1; try { return base.exclusive(fn); } finally { depth -= 1; } },
      load() { if (depth === 0) unlocked.push('load'); return base.load(); },
      save(state) { if (depth === 0) unlocked.push('save'); return base.save(state); },
    };
    const {host} = hostOf();
    const {p} = policyOf({tasks: [1]});
    const loop = engine({plan: 'demo', policy: p, host, store: spied, clock: () => 1000});
    assert.deepEqual(unlocked, [], 'the load and the first save both happen under the lock');
    assert.equal(depth, 0, 'the lock is released once the record stands');
    assert.equal(base.load().run, loop.run, 'the record the lock wrote is the one on disk');
    // A held record is adopted rather than rewritten.
    assert.equal(engine({plan: 'demo', policy: p, host, store: spied, clock: () => 2000}).run, loop.run, 'a second start adopts the record the first made');
    assert.deepEqual(unlocked, [], 'adopting the record is read under the lock too');
  });
});

test('permission pause persists, clears and logs without launching another attempt', () => {
  withDir(repo => {
    const store = fileStore(repo, 'demo'), replies = [
      {state: 'waiting', paused: true, why: 'permission ' + 'x'.repeat(5000)},
      {state: 'waiting', paused: true, why: 'permission ' + 'x'.repeat(5000)},
      {state: 'waiting'}, returned(1),
    ];
    const {host, calls} = hostOf({result: () => replies.shift()});
    const {p} = policyOf({tasks: [1]});
    const loop = make({policy: p, host, store});
    assert.equal(progress(loop).action, 'dispatched');
    const lines = [];
    runLoop(loop, {maxSteps: 1, log: line => lines.push(line)});
    assert.ok(store.load().pause);
    assert.ok(store.load().pause.why.length <= 4100);
    assert.match(lines.join('\n'), /paus/i);
    runLoop(loop, {maxSteps: 1, log: line => lines.push(line)});
    assert.equal(calls.launch.length, 1);
    runLoop(loop, {maxSteps: 1, log: line => lines.push(line)});
    assert.equal(store.load().pause, null);
    assert.equal(runLoop(loop).state, 'finished');
    assert.equal(calls.launch.length, 1);
  });
});

// ---- what a task packet carries
const gatesConfig = parseGatesConfig(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8'));

test('a task packet carries the task\'s planned proofs (never owner items) and, with actions, the owner\'s yes', () => {
  const text = `# Intent
Items: item-a
## Ratings & models
Risk: low: bounded
Openness: low: known
Reach: low: local

# Plan

## Executive summary
- summary

## Tasks
### Tests
- V1 [suite everyday] Parse · regression · a test · task 1
- V2 [one-off] Live · runtime · run once · task 1
- V3 [owner] Look · taste · owner looks · task 1
- V4 [inspect] Other task · risk · read · task 2

### Documentation
- none

### 1. One

Realizes: Executive summary
Write: \`f1.txt\`
Read: \`README.md\`
Verify: command
Profile: executor: bounded edit
Actions: install the tool
- 1.1 \`f1.txt\`: done
Proof: \`test -f f1.txt\` shows the file
Where: a worker

### 2. Two

Realizes: Executive summary
Write: \`f2.txt\`
Read: \`README.md\`
Verify: command
Profile: executor: bounded edit
Actions: none
- 2.1 \`f2.txt\`: done
Proof: \`test -f f2.txt\` shows the file
Where: a worker
`;
  const ledgerText = 'entry: 1\nkind: approval\nrecord: plan-ledger\nplan: x\naction: planning\nroute: plan approved\ndate: 2026-12-21\nsession: s\nauthority: yes, install the tool\napproved: meaning\nbase: abc1234\nsummary: plan approved\n\n## Approved\nintent: sha256:1\n';
  const common = {text, plan: parsePlan(text), commit: 'c1', ledgerText, gatesConfig: gatesConfig, pendingCount: 2, reopenedTasks: [], freshWarmTasks: []};
  for (const b of [tasksPacket({...common, tasks: [1]}).inputs[1].body]) {
    assert.match(b, /The owner's yes \(ledger entry 1\): "yes, install the tool"/);
    assert.match(b, /- V1 \[suite everyday\] Parse[\s\S]*- V2 \[one-off\] Live/);
    assert.doesNotMatch(b, /V3|V4/);
    assert.match(b, /- V<n>: <what was run, read or shown> → <observed result>/);
  }
  assert.doesNotMatch(tasksPacket({...common, tasks: [2]}).inputs[1].body, /owner's yes|V1/);
});

test('V7: a tasks packet built after a findings delivery review tells the worker to look elsewhere and lists the lines to fix', () => {
  const text = PLAN(), ledgerText = 'entry: 3\nkind: delivery-review\nroute: findings\n\n## Findings\n- [open] the search misses accents\n- [dropped] not a defect\n';
  const withFindings = tasksPacket({text, plan: parsePlan(text), tasks: [1], commit: 'c1', ledgerText, gatesConfig: gatesConfig, pendingCount: 0, reopenedTasks: [1], freshWarmTasks: []}).inputs;
  const before = withFindings.find(x => x.heading === 'Before you fix')?.body;
  assert.equal(before, 'Look for the same fault in the other places of this change first. Fix every place inside your Write list together. Under `## Done`, say where you looked and what you found, and name any place outside your Write list.');
  const body = withFindings.find(x => x.heading === 'Delivery review entry 3: the lines to fix').body;
  assert.equal(body, '- [open] the search misses accents');
  const withoutFindings = tasksPacket({text, plan: parsePlan(text), tasks: [1], commit: 'c1', ledgerText: '', gatesConfig: gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}).inputs;
  assert.equal(withoutFindings.find(x => x.heading === 'Before you fix'), undefined);
});

test('a task the loop hands gets the decisions it cites, and an unfinished one also its direction and earlier result', () => {
  const text = PLAN().replace('Where: here', 'Where: a worker').replace('- 1.1 `README.md`: the find command is described', '- 1.1 `README.md`: the find command is described, per the decision');
  const entry = 'entry: ?\nkind: evidence\nrecord: plan-ledger\nsummary: LEDGER-RESULT\ntask: 1\noutcome: partly done\n\n## Done\n\nLEDGER-RESULT\n\n## Direction\n\n> GO-LEFT-MARK\n';
  const {inputs} = tasksPacket({text, plan: parsePlan(text), tasks: [1], commit: 'c1', ledgerText: appendEntry('# Plan ledger: p1\n', entry), gatesConfig, pendingCount: 1, reopenedTasks: [1], freshWarmTasks: []});
  const at = heading => inputs.findIndex(x => x.heading === heading);
  assert.ok(at('Meaning: Decisions') >= 0, 'the cited decisions go along');
  assert.match(inputs[at("The planner's direction")].body, /GO-LEFT-MARK/);
  assert.match(inputs[at('The earlier result of task 1')].body, /This task was started before[\s\S]*LEDGER-RESULT/);
  assert.ok(at("The planner's direction") < at('The earlier result of task 1'));
});

test('V5: a stop recorded between steps, while a worker is out (even partly done), or during a proof stops without asking, filing, or proving', () => {
  const stopIn = store => {
    const s = store.load();
    store.save({...s, state: 'blocked', notified: true, blocker: {kind: 'stopped', why: 'stopped by a govkit command', at: '2026-12-28T00:00:00.000Z'}});
  };
  const make = ({outcome = 'done', onResult = () => {}, onProof = () => {}} = {}) => {
    const store = memoryStore(), calls = {result: 0, file: 0, proof: 0, refresh: 0, launch: 0, notify: 0};
    const host = {
      dirty: () => [], snapshot: () => ({index: {}, worktree: {}}), changed: () => [], usable: () => true,
      launch: () => { calls.launch++; return {ok: true, hand: 'h-1', ref: 'r-1'}; },
      result: () => { calls.result++; onResult(store); return {state: 'returned', hand: 'h-1', text: result(1, {outcome})}; },
      notify: () => { calls.notify++; return {ok: true}; },
    };
    const policy = {
      mode: 'execution',
      tasks: () => [{n: 1, write: ['f1.txt'], read: [], profile: 'executor'}],
      proof: () => { calls.proof++; onProof(store); return {ok: true, verdict: 'passed', boundedOutput: 'ok', command: 'true'}; },
      file: () => { calls.file++; return {ok: true}; },
      refreshCompletedProofs: () => { calls.refresh++; return {ok: true}; },
    };
    const loop = engine({plan: 'demo', policy, host, store, clock: () => Date.parse('2026-12-28T00:00:00.000Z')});
    return {loop, store, calls};
  };

  // When the stop is recorded, and how often each of these may still have run by then.
  for (const [label, seams, early, ran] of [
    ['between two steps', {}, true, {result: 0, proof: 0, refresh: 0, file: 0}],
    ['while a worker is out', {onResult: stopIn}, false, {proof: 0, file: 0}],
    ['while a worker is out, partly done', {outcome: 'partly done', onResult: stopIn}, false, {proof: 0, file: 0}],
    ['during a proof', {onProof: stopIn}, false, {proof: 1, file: 0}],
  ]) {
    const {loop, store, calls} = make(seams);
    assert.equal(progress(loop).action, 'dispatched', label);
    if (early) stopIn(store);
    const r = progress(loop);
    assert.deepEqual([r.action, r.blocker.kind], ['blocked', 'stopped'], label);
    for (const [what, times] of Object.entries(ran)) assert.equal(calls[what], times, `${label}: ${what}`);
  }
});
