// The serial loop engine (plan mechanical-execution-loop): its serial order, durable record, one cheap retry, one escalation step, the blocker stops,
// restart recovery, duplicate and malformed result rejection, the single planner wake, and the read-only evidence-check policy that shares the engine.
// Decisions are tested directly, and whole runs through a fake host and a fake clock, so no session, repository, worker or real time is needed; the
// one worktree-proof test uses a scratch repository because a proof's input record is read from git.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync, chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, cpSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {engine, memoryStore, emptyLoop, loopPath, markStarted, runLoop, progress, notify, recover, validate, decideAttempt,
  dirtyBlocker, writeBoundary, failureSignature, executionPolicy, executionHost, workerCheck, startLoopHost, LOOP_STATES, LOOP_MARKER, taskRec, loopTasks} from '../../govkit/bin/lib/loop.mjs';
import {authorizedPaths, evaluateLoopOutside} from '../../govkit/bin/lib/loop-core.mjs';
import {fileStore, loopHostState, stopLoopHost} from '../../govkit/bin/lib/loop-host.mjs';
import {loopCommand} from '../../govkit/bin/lib/action.mjs';
import {usableSnapshot, worktreeProof, snapshotOf} from '../../govkit/bin/lib/deliver.mjs';
import {loopInputsOf, tasksPacket} from '../../govkit/bin/lib/hand.mjs';
import {loadGatesConfig} from '../../govkit/bin/lib/gates-config.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {escalateProfile} from '../../govkit/bin/lib/models.mjs';
import {inRepo, git, kitRoot, seed, approveIntent, ctx, route, fill, PLAN} from './fixtures.mjs';
import {buildOpenAndPlan, passPlanReview, draftsIn} from './flow.mjs';
import {start} from '../../govkit/bin/lib/action.mjs';
import {appendEntry} from '../../govkit/bin/lib/records.mjs';

// A plan with one task of each kind, in the order given: what executionPolicy().tasks() reads from HEAD.
const PLAN_OF = (kinds, name = 'demo') => `# Plan: ${name}

## Tasks

${kinds.map((k, i) => `### ${i + 1}. Task ${i + 1}

Realizes: something
Write: \`f${i + 1}.txt\`
Read: \`README.md\`
Mechanical: ${k === 'eligible' ? 'eligible' : 'ineligible: it needs a judgment call'}
- ${i + 1}.1 \`f${i + 1}.txt\`: the file is written
Proof: \`test -f f${i + 1}.txt\`
Where: ${k === 'here' ? 'here: task boundary' : 'a worker'}
Profile: cheap-executor: a small edit
`).join('\n')}`;
const UNIFIED_PLAN = (tasks, name = 'demo') => `# Plan: ${name}\n\n## Tasks\n\n${tasks.map((t, i) => `### ${i + 1}. Task ${i + 1}\n\nRealizes: something\nWrite: ${t.write === null ? 'none' : (t.write ?? [`f${i + 1}.txt`]).map(x => `\`${x}\``).join(' ')}\nRead: \`README.md\`\nVerify: ${t.verify ?? 'command'}\nProfile: ${t.profile ?? 'cheap-executor'}: a small edit\nActions: none\n- ${i + 1}.1 \`${t.write?.[0] ?? `f${i + 1}.txt`}\`: the file is written\nProof: ${t.proof ?? `\`test -f f${i + 1}.txt\` shows the file`}\nWhere: ${t.where ?? 'a worker'}\n`).join('\n')}`;

// ---- a worker's returned result, as the loop reads it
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

// A fake host: every launch answers at once with a hand of its own, every result comes from `result`, and nothing touches a session or a worktree.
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
// A policy over the tasks named, each writing one file of its own; the proof and the filing are what each case makes them.
function policyOf({proof = null, file = null, tasks = [1, 2], retries = 1, escalate = escalateProfile} = {}) {
  const filed = [];
  const p = {
    mode: 'execution',
    tasks: () => tasks.map(n => ({n, write: [`f${n}.txt`], read: [], profile: 'cheap-executor'})),
    profileFor: rec => (rec?.profile === 'executor' ? 'executor' : 'cheap-executor'),
    retries, escalate,
    proof: (loop, rec) => (proof ? proof(loop, rec) : {ok: true, verdict: 'passed', boundedOutput: '', command: `test -f f${rec.n}.txt`}),
    file: (loop, rec, got) => { filed.push({task: rec.n, hand: got?.hand}); return file ? file(loop, rec, got) : {ok: true}; },
  };
  return {p, filed};
}
const results = map => (loop, req) => { const got = map[`${req.task}:${req.attempt}`]; return got ? {...got, hand: `hand-${req.task}-${req.attempt}`} : {state: 'waiting'}; };
const returned = (task, opts) => ({...opts, state: 'returned', text: result(task, opts)});
const failedProof = (output, verdict = 'failed') => ({ok: false, verdict, boundedOutput: output, command: 'test -f f1.txt'});
const make = ({policy, host, store = memoryStore(), clock = () => 1_800_000_000_000}) => engine({plan: 'demo', policy, host, store, clock});
const readOnly = ({tasks = [], notify = () => ({ok: true}), notifyText: text = null} = {}) => ({
  mode: 'read-only', tasks: () => tasks.map(t => (typeof t === 'object' && t ? {...t} : {n: t})), profileFor: () => null,
  retries: 0, escalate: false, limits: {wait: null, proof: null},
  proof: () => ({ok: true, verdict: 'observation', boundedOutput: '', command: null}),
  file: () => ({ok: true, skipped: true, why: 'a read-only check files nothing'}), notify, notifyText: text ?? (() => ''),
});

test('the task list of a run is the policy\'s, in the order it gives them, and a new run starts in the launching state', () => {
  const {host} = hostOf(), {p} = policyOf({tasks: [3, 5]});
  const loop = make({policy: p, host});
  assert.deepEqual(loop.state.tasks.map(t => t.n), [3, 5]);
  assert.equal(loop.state.state, 'launching');
  assert.equal(loop.state.started, false);
  for (const s of ['finished', 'blocked']) assert.ok(LOOP_STATES.includes(s));
  assert.equal(markStarted(loop), LOOP_MARKER);
  assert.equal(loop.state.started, true); assert.equal(loop.state.state, 'running');
});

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

test('an in-scope proof failure costs one cheap retry, handed the bounded failure and the current diff, and then passes', () => {
  let n = 0;
  const proof = () => (++n === 1 ? failedProof('not ok 1 - f1 is missing\n  error: ENOENT') : {ok: true, verdict: 'passed', boundedOutput: '', command: 'test -f f1.txt'});
  const {host, calls} = hostOf({result: results({'1:1': returned(1), '1:2': returned(1), '2:1': returned(2)})});
  const {p, filed} = policyOf({proof});
  const loop = make({policy: p, host});
  const r = runLoop(loop);
  assert.equal(r.state, 'finished');
  assert.deepEqual(calls.launch.map(x => [x.task, x.attempt, x.profile]), [[1, 1, 'cheap-executor'], [1, 2, 'cheap-executor'], [2, 1, 'cheap-executor']]);
  assert.equal(calls.launch[1].failure.includes('ENOENT'), true, 'the retry is handed the bounded failure');
  assert.match(calls.launch[1].diff, /^diff --git/, 'the retry is handed the current diff');
  assert.equal(calls.launch[1].failure.length <= 4000, true, 'the failure is bounded');
  assert.deepEqual(filed.map(x => x.task), [1, 2], 'only the passing attempt of task 1 is filed');
});

test('a second failure escalates once, then the strong-executor retries once before stopping', () => {
  let n = 0;
  const proof = () => failedProof(`failure number ${++n}`);
  const {host, calls} = hostOf({result: results({'1:1': returned(1), '1:2': returned(1), '1:3': returned(1), '1:4': returned(1)})});
  const {p, filed} = policyOf({proof});
  const loop = make({policy: {...p, profileFor: () => 'executor'}, host});
  const r = runLoop(loop);
  assert.equal(r.state, 'blocked');
  assert.equal(loop.state.blocker.kind, 'escalated-failure');
  assert.deepEqual(calls.launch.map(x => [x.attempt, x.profile]), [[1, 'executor'], [2, 'executor'], [3, 'strong-executor'], [4, 'strong-executor']], 'one retry per profile and nothing past strong-executor');
  assert.equal(filed.length, 0);
  assert.equal(calls.notify.length, 1);
  assert.match(calls.notify[0], /stopped/);
});

test('an edit outside the task\'s Write list stops the loop at once, before any proof runs', () => {
  let proofs = 0;
  const {host, calls} = hostOf({changed: () => ['f1.txt', 'secret.txt'], result: results({'1:1': returned(1)})});
  const {p, filed} = policyOf({proof: () => { proofs += 1; return {ok: true, verdict: 'passed', boundedOutput: '', command: 'true'}; }});
  const loop = make({policy: p, host});
  const r = runLoop(loop);
  assert.equal(r.state, 'blocked'); assert.equal(loop.state.blocker.kind, 'out-of-scope');
  assert.match(loop.state.blocker.why, /secret\.txt/);
  assert.equal(proofs, 0, 'nothing is proven over an out-of-scope edit');
  assert.equal(filed.length, 0);
  assert.equal(calls.launch.length, 1, 'and no retry follows it');
});

test('the write boundary waits for the worker to return: a worker still out is never stopped mid-turn, and the check lands before the proof', () => {
  let proofs = 0, calls = 0;
  const {host} = hostOf({changed: () => ['f1.txt', 'secret.mjs'],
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
  assert.equal(loop.state.blocker.kind, 'out-of-scope', 'once the worker has returned, the boundary is checked');
  assert.match(loop.state.blocker.why, /secret\.mjs/);
  assert.equal(proofs, 0, 'and it is checked before the proof runs');
  assert.equal(filed.length, 0);
});

test('a pre-existing edit blocks a run, while an earlier passing task\'s uncommitted edit is recognized as the run\'s own', () => {
  const blocked = dirtyBlocker({paths: ['outside.txt', 'f1.txt'], authorized: ['f1.txt']});
  assert.equal(blocked.blocked, true); assert.deepEqual(blocked.external, ['outside.txt']);
  assert.deepEqual(dirtyBlocker({paths: ['f1.txt'], authorized: ['f1.txt']}), {blocked: false, external: []});
  // A run over a worktree that already holds an edit from outside stops before anything is launched.
  const dirty = hostOf({dirty: () => ['outside.txt']});
  const one = policyOf({tasks: [1]});
  const r1 = runLoop(make({policy: one.p, host: dirty.host}));
  assert.equal(r1.state, 'blocked'); assert.equal(dirty.calls.launch.length, 0); assert.equal(dirty.host && true, true);
  // After task 1 passes, its own uncommitted edit is authorized, so task 2 is not blocked by it.
  let filed = null;
  const host = hostOf({dirty: () => (filed ? ['f1.txt'] : []), changed: loop => (loop.state.current?.task === 1 ? ['f1.txt'] : []),
    result: results({'1:1': returned(1), '2:1': returned(2)})});
  const two = policyOf({file: () => { filed = 1; return {ok: true}; }});
  const r2 = runLoop(make({policy: two.p, host: host.host}));
  assert.equal(r2.state, 'finished');
  assert.deepEqual(host.calls.launch.map(x => x.task), [1, 2]);
});

test('coordination: write scope — a bare folder path is one exact path and a trailing slash is the subtree grant, and both the dirty and the return checks read it the same way', () => {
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
});

test('the loop host expands an untracked folder file by file, so one authorized new file never covers its unauthorized sibling', () => {
  inRepo(repo => {
    mkdirSync(join(repo, 'new'), {recursive: true});
    writeFileSync(join(repo, 'new', 'mine.txt'), 'mine\n');
    writeFileSync(join(repo, 'new', 'theirs.txt'), 'theirs\n');
    const dirty = executionHost({repo, ctx: null}).dirty({});
    assert.deepEqual([...dirty].sort(), ['new/mine.txt', 'new/theirs.txt'], 'the new folder is read as its files, not as one entry');
    assert.deepEqual(dirtyBlocker({paths: dirty, authorized: ['new/mine.txt']}).external, ['new/theirs.txt'], 'the unauthorized sibling still blocks');
    assert.equal(dirtyBlocker({paths: dirty, authorized: ['new/']}).blocked, false, 'an expressly granted folder covers both of its files');
  });
});

test('a restart that reconciles a passed task authorizes its edits, so the next task advances instead of stopping on a dirty workspace', () => {
  const run = 'loop-20261213000000', store = memoryStore();
  const {host, calls} = hostOf({result: results({'2:1': returned(2)}), dirty: () => ['f1.txt']});
  const {p} = policyOf();
  const loop = engine({plan: 'demo', run, policy: p, host, store, clock: () => 1000});
  const rec = recover(loop, [{id: 'hand-1', owner: 'loop', state: 'filed', loop: {run, task: 1, attempt: 1, profile: 'cheap-executor'}}]);
  assert.deepEqual(rec.passed, [1]);
  assert.deepEqual(loop.state.authorized, ['f1.txt'], 'the reconciled pass leaves the task\'s own Write paths authorized');
  assert.equal(runLoop(loop).state, 'finished');
  assert.deepEqual(calls.launch.map(x => x.task), [2]);
  // The run accepts authorized paths from its policy, and a record made without any starts with none.
  assert.deepEqual(emptyLoop({plan: 'demo', run: 'r1', authorized: ['a/'], now: 1}).authorized, ['a/']);
  const seeded = engine({plan: 'demo', policy: {...p, authorized: ({plan}) => [`plans/${plan}/`]}, host, store: memoryStore(), clock: () => 1000});
  assert.deepEqual(seeded.state.authorized, ['plans/demo/']);
});

test('a 2-task serial loop advances over task 1\'s own uncommitted edits, and an external edit still blocks it', () => {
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
  // An unfiled return without a baseline cannot establish ownership of dirty paths.
  const run = 'loop-20261213000000', store = memoryStore();
  const back = hostOf({result: results({'2:1': returned(2)}), dirty: () => ['f1.txt']});
  const two = policyOf();
  const resumed = engine({plan: 'demo', run, policy: two.p, host: back.host, store, clock: () => 1000});
  recover(resumed, [{id: 'hand-1', owner: 'loop', state: 'returned', awaitingFiling: true, loop: {run, task: 1, attempt: 1, profile: 'cheap-executor'},
    result: {text: result(1)}}]);
  assert.equal(runLoop(resumed).state, 'blocked');
  assert.equal(resumed.state.blocker.kind, 'no-baseline');
  assert.deepEqual(two.filed, []);
  assert.deepEqual(back.calls.launch, []);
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

test('retry attribution prefers the earlier run baseline when the first attempt baseline is unavailable', () => {
  const early = {index: {}, worktree: {early: 'yes'}}, later = {index: {}, worktree: {later: 'yes'}};
  let snapshots = 0, proofs = 0;
  const {host, calls} = hostOf({snapshot: () => (++snapshots === 1 ? early : later),
    changed: (loop, snap) => snap.worktree.early ? ['f1.txt'] : [],
    dirty: loop => loop.state.tasks[0].attempts.length ? ['f1.txt'] : [],
    result: results({'1:1': returned(1), '1:2': returned(1), '2:1': returned(2)})});
  const {p} = policyOf({proof: () => (++proofs === 1 ? failedProof('retry') : {ok: true})});
  const loop = make({policy: p, host});
  assert.equal(progress(loop).action, 'dispatched');
  loop.state.tasks[0].attempts[0].baseline = null;
  assert.equal(progress(loop).action, 'retry');
  assert.equal(runLoop(loop).state, 'finished');
  assert.deepEqual(calls.launch.map(x => [x.task, x.attempt]), [[1, 1], [1, 2], [2, 1]]);
});

test('the same failure repeating stops the loop instead of retrying it, and a timeout stops it without a second worker', () => {
  const same = hostOf({result: results({'1:1': returned(1), '1:2': returned(1)})});
  const p1 = policyOf({proof: () => failedProof('not ok 1 - the same failure')});
  const r1 = runLoop(make({policy: p1.p, host: same.host}));
  assert.equal(r1.state, 'blocked'); assert.equal(same.calls.launch.length, 2, 'the retry ran once, and no escalation followed');
  assert.equal(same.calls.launch[1].failure, 'not ok 1 - the same failure');
  assert.equal(same.host && true, true);
  // A worker that runs past its time is a stop, never a retry into a second worker.
  const slow = hostOf({result: () => ({state: 'timeout'})});
  const p2 = policyOf({tasks: [1]});
  const r2 = runLoop(make({policy: p2.p, host: slow.host}));
  assert.equal(r2.state, 'blocked'); assert.equal(slow.calls.launch.length, 1);
  // A proof that does not finish is a stop too.
  const slowProof = hostOf({result: results({'1:1': returned(1)})});
  const p3 = policyOf({tasks: [1], proof: () => ({ok: false, verdict: 'timed out', boundedOutput: 'stopped', command: 'sleep 999'})});
  const l3 = make({policy: p3.p, host: slowProof.host});
  const r3 = runLoop(l3);
  assert.equal(r3.state, 'blocked'); assert.equal(l3.state.blocker.kind, 'timeout');
});

test('a worker that reports a blocker, a malformed result and a mismatched result each stop the loop, and none of them passes', () => {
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
    assert.equal(filed.length, 0, `${name}: nothing is filed`);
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

test('the retry and escalation decision is one executor retry, then one step to the strong-executor, then a stop', () => {
  const exec = {profile: 'executor', verdict: 'failed'};
  assert.deepEqual(decideAttempt({attempts: [exec]}), {action: 'retry', profile: 'executor'});
  assert.deepEqual(decideAttempt({attempts: [exec, exec]}), {action: 'escalate', profile: 'strong-executor'});
  assert.equal(decideAttempt({attempts: [exec, exec, {profile: 'strong-executor', verdict: 'failed'}]}).action, 'retry');
  assert.equal(decideAttempt({attempts: [exec, exec, {profile: 'strong-executor', verdict: 'failed'}, {profile: 'strong-executor', verdict: 'failed'}]}).action, 'stop');
  assert.equal(decideAttempt({attempts: [exec, exec], verdict: 'passed'}).action, 'accept');
  assert.equal(decideAttempt({attempts: [exec], verdict: 'timed out'}).blocker.kind, 'timeout');
  assert.equal(decideAttempt({attempts: [exec], verdict: 'no-return'}).blocker.kind, 'no-return');
  const signature = failureSignature('not ok 1 - same\n  1.2 s');
  assert.equal(decideAttempt({attempts: [{...exec, signature}, {...exec, signature}], signature}).blocker.kind, 'same-failure');
  assert.equal(decideAttempt({attempts: [exec, exec], escalate: false}).action, 'stop', 'a policy without escalation stops after the retry');
  assert.equal(decideAttempt({attempts: [exec], retries: 0, escalate: false}).action, 'stop', 'a read-only policy retries nothing');
});

test('a restart reconciles saved attempts: filed work is never repeated, a returned result is settled by the proof, and a failure stays a failure', () => {
  const run = 'loop-20261213000000';
  const hands = [
    {id: 'hand-1', owner: 'loop', state: 'returned', filed: true, loop: {run, task: 1, attempt: 1, profile: 'cheap-executor'}},
    {id: 'hand-2', owner: 'loop', state: 'returned', awaitingFiling: true, loop: {run, task: 2, attempt: 1, profile: 'cheap-executor'}, result: {text: result(2)}},
  ];
  const {host, calls} = hostOf({result: () => ({state: 'waiting'})});
  const {p, filed} = policyOf();
  const store = memoryStore();
  const first = engine({plan: 'demo', run, policy: p, host, store, clock: () => 1000});
  first.state.baseline = EMPTY;
  const rec = recover(first, hands);
  assert.deepEqual(rec.passed, [1]); assert.deepEqual(rec.returned, [2]);
  assert.equal(first.state.tasks[0].state, 'passed', 'the filed task stays passed');
  assert.equal(first.state.tasks[1].state, 'waiting');
  // Restarting keeps the same record, and settling the returned result launches nothing and files it once.
  const again = engine({plan: 'demo', run, policy: p, host, store, clock: () => 2000});
  assert.equal(again.state.tasks[0].state, 'passed');
  const r = runLoop(again);
  assert.equal(r.state, 'finished');
  assert.deepEqual(calls.launch, [], 'no worker is started again for work already in hand');
  assert.deepEqual(filed.map(x => x.task), [2], 'only the unfiled task is filed, once');
  // A recovered failure takes the retry step it would have had, never the pass it did not earn.
  const store2 = memoryStore();
  const second = engine({plan: 'demo', run, policy: p, host, store: store2, clock: () => 1000});
  recover(second, [{id: 'hand-1', owner: 'loop', state: 'failed', why: 'the return cannot count: ran out of time', loop: {run, task: 1, attempt: 1, profile: 'cheap-executor'}}]);
  assert.equal(taskRec(second.state, 1).state, 'pending');
  assert.equal(taskRec(second.state, 1).attempts.length, 1);
  assert.deepEqual(taskRec(second.state, 1).retry?.attempt, 2);
  assert.equal(second.state.tasks.some(t => t.state === 'passed'), false, 'a failure is never read as a pass');
});

test('a run that never wrote its started marker is unknown on restart, and the planner is woken once instead of a second run begun', () => {
  const store = memoryStore();
  const launched = emptyLoop({plan: 'demo', run: 'loop-20261213000000', tasks: [{n: 1, write: ['f1.txt']}], now: 1000});
  launched.state = 'launching';
  launched.host = {kind: 'terminal', id: 't1', pid: null};
  store.save(launched);
  const {host, calls} = hostOf({result: () => ({state: 'waiting'})});
  const {p} = policyOf({tasks: [1]});
  const loop = engine({plan: 'demo', policy: p, host, store, clock: () => 2000});
  assert.equal(loop.state.state, 'launching');
  const rec = recover(loop, []);
  assert.equal(rec.action, 'unknown'); assert.equal(loop.state.state, 'unknown');
  assert.equal(loop.state.blocker.kind, 'launch-unknown');
  const r = runLoop(loop);
  assert.equal(r.state, 'unknown');
  assert.deepEqual(calls.launch, [], 'no worker is started over an unverified launch');
  assert.equal(calls.notify.length, 1);
});

test('a planner wake is idempotent: a second call writes nothing and tells nobody, and a failed notice is recorded once', () => {
  const {host, calls} = hostOf();
  const {p} = policyOf();
  const loop = make({policy: p, host});
  loop.state.state = 'blocked'; loop.state.blocker = {kind: 'x', why: 'a blocker'};
  assert.equal(notify(loop).ok, true);
  assert.equal(notify(loop).skipped, true);
  assert.equal(calls.notify.length, 1);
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

test('the read-only example policy carries the same engine without an execution timeout, a retry or any escalation', () => {
  const p = readOnly({tasks: [7]});
  assert.equal(p.mode, 'read-only');
  assert.equal(p.retries, 0); assert.equal(p.escalate, false);
  assert.deepEqual(p.limits, {wait: null, proof: null});
  const {host, calls} = hostOf({result: results({'7:1': returned(7)})});
  const loop = engine({plan: 'demo', mode: 'read-only', policy: p, host, store: memoryStore(), clock: () => 1000});
  const r = runLoop(loop);
  assert.equal(r.state, 'finished');
  assert.deepEqual(calls.launch.map(x => x.profile), [null], 'a read-only check escalates no model');
  assert.equal(loop.state.tasks[0].attempts[0].proof.verdict, 'observation', 'it runs no command as a proof');
  // A result that cannot count stops it at once: no retry and no escalation.
  const bad = hostOf({result: () => ({state: 'returned', hand: 'h', text: result(7, {outcome: 'blocked'})})});
  const r2 = runLoop(engine({plan: 'demo', mode: 'read-only', policy: readOnly({tasks: [7]}), host: bad.host, store: memoryStore(), clock: () => 1000}));
  assert.equal(r2.state, 'blocked'); assert.equal(bad.calls.launch.length, 1);
});

test('the loop host defaults to detached without opening a terminal', () => {
  let terminals = 0;
  const made = startLoopHost({repo: '/r', plan: 'demo', command: ['node', 'x'], launcher: {kind: 'paseo'},
    terminal: () => { terminals++; return {ok: true, id: 't1'}; }, detach: () => ({pid: process.pid})});
  assert.equal(made.kind, 'detached');
  assert.equal(made.pid, process.pid);
  assert.equal(terminals, 0);
  assert.equal(loopHostState({host: made}).state, 'running');
});

test('the loop record is one JSON file under .govkit/hand, written under a lock and read back as it was saved', () => {
  inRepo(repo => {
    assert.equal(loopPath(repo, 'demo'), join(repo, '.govkit', 'hand', 'loop-demo.json'));
    const store = fileStore(repo, 'demo');
    assert.equal(store.load(), null, 'an absent record is not read as an empty one');
    const state = emptyLoop({plan: 'demo', run: 'loop-1', tasks: [{n: 1, write: ['f1.txt']}], now: 1000});
    store.save(state);
    assert.equal(existsSync(join(repo, '.govkit', 'hand', 'loop-demo.json')), true);
    assert.deepEqual(store.load().tasks.map(t => t.n), [1]);
    assert.equal(store.exclusive(() => 'ran'), 'ran');
  });
});

test('the worktree proof runs the task\'s approved command against uncommitted edits and reports its failure without claiming a run', () => {
  inRepo(repo => {
    writeFileSync(join(repo, 'f1.txt'), 'one\n');   // uncommitted: the proof reads the worktree as it stands
    const ok = worktreeProof(repo, {name: 'demo', proof: {command: 'test -f f1.txt', expected: 'the file is there'}});
    assert.equal(ok.ok, true); assert.equal(ok.verdict, 'passed');
    assert.equal(ok.command, 'test -f f1.txt');
    assert.match(ok.inputs.id, /^[0-9a-f]{64}$/, 'the proof carries its own input record');
    const bad = worktreeProof(repo, {name: 'demo', proof: {command: 'test -f missing.txt', expected: 'the file is there'}});
    assert.equal(bad.ok, false); assert.equal(bad.verdict, 'failed');
    assert.match(bad.boundedOutput, /exit 1/);
    const slow = worktreeProof(repo, {name: 'demo', proof: {command: 'sleep 5', expected: 'nothing'}, limit: 0.1});
    assert.equal(slow.verdict, 'timed out');
    assert.equal(slow.boundedOutput.length <= 4000, true, 'the failure output is bounded');
    assert.equal(existsSync(join(repo, '.git', 'govkit')), false, 'no verification run is claimed');
  });
});

test('executionPolicy().tasks() queues every pending worker task and stops at Where: here', () => {
  inRepo(repo => {
    const write = text => { mkdirSync(join(repo, 'plans', 'demo'), {recursive: true}); writeFileSync(join(repo, 'plans', 'demo', 'plan.md'), text); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan'); };
    write(PLAN_OF(['eligible', 'here', 'eligible']));
    assert.deepEqual(executionPolicy({repo, name: 'demo'}).tasks().map(t => t.n), [1], 'a task done here stops the queue before it, and later worker tasks are not taken out of order');
    write(PLAN_OF(['eligible', 'eligible']));
    assert.deepEqual(executionPolicy({repo, name: 'demo'}).tasks().map(t => t.n), [1, 2]);
  });
});

test('executionPolicy verifies command, structural, structural-kit and observation tasks by their own mode', () => inRepo(repo => {
  const write = (text, planName = 'demo') => { mkdirSync(join(repo, 'plans', planName), {recursive: true}); writeFileSync(join(repo, 'plans', planName, 'plan.md'), text); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', `plan ${planName}`); };
  write(UNIFIED_PLAN([
    {verify: 'command', proof: '`test -f search.txt` shows the file'},
    {verify: 'structural', proof: 'none'},
    {verify: 'observation', proof: 'a reviewer reads the wording'},
  ]));
  const host = hostOf({result: (loop, req) => {
    if (req.task === 1) writeFileSync(join(repo, 'search.txt'), 'found\n');
    return {...returned(req.task), hand: `hand-${req.task}-${req.attempt}`};
  }});
  const loop = make({policy: executionPolicy({repo, name: 'demo'}), host: host.host});
  assert.equal(runLoop(loop).state, 'finished');
  assert.deepEqual(loop.state.tasks.map(t => t.attempts[0].proof.verdict), ['passed', 'structural', 'observation']);
  assert.deepEqual(loop.state.tasks.map(t => t.attempts[0].proof.command), ['test -f search.txt', null, null]);
  assert.equal(host.calls.notify.length, 1, 'the planner is woken once when every worker task finishes');
  // A structural task with no Proof command that touches kit text runs the kit's limit check in this repository.
  mkdirSync(join(repo, 'govkit', 'bin'), {recursive: true}); mkdirSync(join(repo, 'govkit', 'cards'), {recursive: true});
  writeFileSync(join(repo, 'govkit', 'bin', 'text-limits.mjs'), 'process.exit(0);\n');
  write(UNIFIED_PLAN([{verify: 'structural', proof: 'none', write: ['govkit/cards/execute.md']}], 'kitcheck'), 'kitcheck');
  const kit = hostOf({result: (loop, req) => ({...returned(req.task), text: returned(req.task).text.replace('plan: demo', 'plan: kitcheck'), hand: 'h-kit'})});
  const kitLoop = engine({plan: 'kitcheck', policy: executionPolicy({repo, name: 'kitcheck'}), host: { ...kit.host, changed: () => ['govkit/cards/execute.md'] }, store: memoryStore(), clock: () => 1_800_000_000_000});
  assert.equal(runLoop(kitLoop).state, 'finished');
  assert.equal(kitLoop.state.tasks[0].attempts[0].proof.command, 'node govkit/bin/text-limits.mjs --check');
}));

test('profile-bounded cold retries: executor escalates directly, strong-executor retries once, and judgment or non-command modes never retry', () => {
  const launchesFor = (profile, verify = 'command') => inRepo(repo => {
    mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
    const proof = verify === 'command' ? '`test -f f1.txt` shows the file' : verify === 'structural' ? 'none' : 'a reviewer reads the change';
    writeFileSync(join(repo, 'plans', 'demo', 'plan.md'), UNIFIED_PLAN([{profile, verify, proof}]));
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
    const map = {}; for (let i = 1; i <= 5; i++) map[`1:${i}`] = returned(1);
    const host = hostOf({result: results(map)}), base = executionPolicy({repo, name: 'demo'});
    let n = 0;
    const loop = make({policy: {...base, proof: () => failedProof(`failure number ${++n}`)}, host: host.host});
    const r = runLoop(loop);
    assert.equal(r.state, 'blocked');
    return host.calls.launch.map(x => [x.attempt, x.profile]);
  });
  assert.deepEqual(launchesFor('executor'), [[1, 'executor'], [2, 'strong-executor'], [3, 'strong-executor']]);
  assert.deepEqual(launchesFor('strong-executor'), [[1, 'strong-executor'], [2, 'strong-executor']], 'strong-executor gets one cold retry and never escalates to a planner');
  assert.deepEqual(launchesFor('low.planner'), [[1, 'low.planner']], 'low.planner takes no automatic retry');
  assert.deepEqual(launchesFor('high.reviewer'), [[1, 'high.reviewer']], 'high.reviewer takes no automatic retry');
  assert.deepEqual(launchesFor('executor', 'structural'), [[1, 'executor']], 'structurally verified failures stop straight to the planner');
  assert.deepEqual(launchesFor('executor', 'observation'), [[1, 'executor']], 'observed failures stop straight to the planner');
});

test('Where: here stops the unified queue at the yield point, and routine retries do not wake the planner before that boundary', () => inRepo(repo => {
  mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'demo', 'plan.md'), UNIFIED_PLAN([
    {profile: 'executor', verify: 'command', proof: '`test -f f1.txt` shows the file'},
    {where: 'here: task 2 boundary', verify: 'command', proof: '`test -f f2.txt` shows the file'},
    {verify: 'observation', proof: 'a reviewer reads the rest'},
  ]));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
  const host = hostOf({result: results({'1:1': returned(1), '1:2': returned(1)})}), base = executionPolicy({repo, name: 'demo'});
  let n = 0;
  const loop = make({policy: {...base, proof: () => (++n === 1 ? failedProof('not there yet') : {ok: true, verdict: 'passed', boundedOutput: '', command: 'test -f f1.txt'})}, host: host.host});
  const r = runLoop(loop);
  assert.equal(r.state, 'blocked');
  assert.equal(loop.state.blocker.kind, 'where-here'); assert.equal(loop.state.blocker.task, 2);
  assert.deepEqual(host.calls.launch.map(x => [x.task, x.attempt]), [[1, 1], [1, 2]], 'task 1 escalates, and task 3 after the yield point is not launched');
  assert.equal(host.calls.notify.length, 1, 'the planner is woken once, at the yield boundary, never on the routine escalation');
  assert.match(host.calls.notify[0], /stopped/);
}));

test('a loop running outside the planner session wakes the planner session saved at its start, once', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kit-loop-wake-'));
  try {
    const calls = join(dir, 'calls.jsonl'), cli = join(dir, 'paseo');
    writeFileSync(cli, `#!${process.execPath}\nrequire('fs').appendFileSync(${JSON.stringify(calls)}, JSON.stringify(process.argv.slice(2)) + '\\n');\n`);
    chmodSync(cli, 0o755);
    const launcher = {kind: 'paseo', cli}, store = memoryStore();
    // The planner's own `govkit loop start`: it knows the session it runs in, and the record is saved with it before any loop host is launched.
    engine({plan: 'demo', policy: executionPolicy({repo: '/r', name: 'demo', ctx: {launcher, env: {PASEO_AGENT_ID: 'planner-1'}}}), host: hostOf().host,
      store, clock: () => 1000});
    assert.equal(store.load().plannerSession, 'planner-1');
    // The loop process runs in its own terminal, with no session of its own: only the record says who to wake.
    const {host} = hostOf({notify: (loop, state, text) => loop.policy.notify(loop, state, text)});
    const running = engine({plan: 'demo', policy: executionPolicy({repo: '/r', name: 'demo', ctx: {launcher, env: {}}}), host, store, clock: () => 2000});
    assert.equal(running.state.plannerSession, 'planner-1', 'the loop process keeps the session the record saved');
    running.state.state = 'blocked'; running.state.blocker = {kind: 'x', why: 'a blocker'};
    assert.equal(notify(running).ok, true);
    assert.equal(notify(running).skipped, true);
    const sent = existsSync(calls) ? readFileSync(calls, 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
    assert.equal(sent.length, 1, 'one wake, and no second one');
    assert.deepEqual(sent[0].slice(0, 5), ['send', 'planner-1', '--behavior', 'queue', '--no-wait'], 'the session woken is the one that started the loop');
    assert.match(sent[0].at(-1), /stopped/);
  } finally { rmSync(dir, {recursive: true, force: true}); }
});

// A fake `paseo` whose `wait` answers come in order, one per call, the last repeating; `inspect` reports an idle worker. Nothing else is needed.
const WAIT_PASEO = `#!${process.execPath}
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2), calls = path.join(dir, 'calls.jsonl');
fs.appendFileSync(calls, JSON.stringify(argv) + '\\n');
if (argv[0] === 'inspect') { process.stdout.write(JSON.stringify({Status: 'idle'})); process.exit(0); }
if (argv[0] !== 'wait') { process.stderr.write('fake paseo: no answer for ' + argv.join(' ') + '\\n'); process.exit(2); }
const before = fs.readFileSync(calls, 'utf8').trim().split('\\n').filter(Boolean).map(l => JSON.parse(l));
const answers = JSON.parse(fs.readFileSync(path.join(dir, 'waits.json'), 'utf8'));
const status = answers[Math.min(before.filter(a => a[0] === 'wait').length - 1, answers.length - 1)];
process.stdout.write(JSON.stringify({status, message: status === 'timeout' ? 'Agent wait timed out.' : 'Agent is idle.'}));
`;
function waitPaseo(statuses) {
  const dir = mkdtempSync(join(tmpdir(), 'fake-loop-wait-'));
  const cli = join(dir, 'paseo');
  writeFileSync(cli, WAIT_PASEO); chmodSync(cli, 0o755);
  writeFileSync(join(dir, 'waits.json'), JSON.stringify(statuses));
  const calls = () => existsSync(join(dir, 'calls.jsonl')) ? readFileSync(join(dir, 'calls.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  return {l: {kind: 'paseo', cli}, dir, calls};
}

test('the loop host waits across bounded wait calls for a worker that outlives one slice, and a spent budget still stops the loop', () => {
  inRepo(repo => {
    const id = 'tasks-20261213120000';
    mkdirSync(join(repo, '.govkit', 'hand', id), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify({state: 'returned', owner: 'loop', ref: 'a1'}));
    writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), result(1));
    const waits = waitPaseo(['timeout', 'timeout', 'idle']);
    try {
      const ctx = {repo, launcher: waits.l, env: {}};
      const got = executionHost({repo, ctx, wait: 120}).result({run: 'r1'}, {task: 1, attempt: 1, hand: id, ref: 'a1'});
      assert.equal(got.state, 'returned', 'the worker is waited for past its first slice, not read as an unverified launch');
      const slices = waits.calls().filter(c => c[0] === 'wait');
      assert.equal(slices.length, 3, 'the wait repeats until the worker is there');
      for (const c of slices) assert.ok(Number(c[3]) < 60, 'each call is a slice under the 60 s process limit');
      // A whole budget of timeouts is still the loop's timeout stop, and the hand is not read.
      const timed = waitPaseo(['timeout']);
      try {
        const host = executionHost({repo, ctx: {...ctx, launcher: timed.l}, wait: 1});
        assert.equal(host.result({}, {task: 1, attempt: 1, hand: id, ref: 'a1'}).state, 'timeout');
        assert.equal(timed.calls().filter(c => c[0] === 'wait').length, 1, 'the 1 s budget is one slice');
      } finally { rmSync(timed.dir, {recursive: true, force: true}); }
    } finally { rmSync(waits.dir, {recursive: true, force: true}); }
  });
  // An unreadable launch is still a launch-unknown stop, never a timeout or a pass.
  const unknown = hostOf({result: () => ({state: 'unknown', why: 'the worker cannot be read'})});
  const {p} = policyOf({tasks: [1]});
  const loop = make({policy: p, host: unknown.host});
  assert.equal(runLoop(loop).state, 'blocked');
  assert.equal(loop.state.blocker.kind, 'launch-unknown');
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

test('a run reads its record and makes its first save inside the store\'s lock, so two starts cannot both read no record', () => {
  inRepo(repo => {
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
    // A store with no lock of its own (the in-memory one) simply runs the step, and a held record is adopted rather than rewritten.
    memoryStore().exclusive(() => 'ran');
    assert.equal(engine({plan: 'demo', policy: p, host, store: spied, clock: () => 2000}).run, loop.run, 'a second start adopts the record the first made');
    assert.deepEqual(unlocked, [], 'adopting the record is read under the lock too');
  });
});

test('a stop written to the record while a step is out halts the next dispatch', () => {
  const {host, calls} = hostOf({result: results({'1:1': returned(1), '2:1': returned(2)})});
  const {p} = policyOf();
  const store = memoryStore();
  const loop = make({policy: p, host, store});
  assert.equal(progress(loop).action, 'dispatched');
  assert.equal(progress(loop).action, 'accepted', 'task 1 passes and task 2 is still to come');
  // `govkit loop stop` in another process writes the record it read, ending the run.
  store.save({...loop.state, state: 'blocked', notified: true, blocker: {kind: 'stopped', why: 'stopped by a govkit command', at: '2026-12-14T00:00:00.000Z'}});
  const r = progress(loop);
  assert.equal(r.action, 'blocked');
  assert.equal(loop.state.state, 'blocked');
  assert.match(loop.state.blocker.why, /stopped by a govkit command/);
  assert.deepEqual(calls.launch.map(x => x.task), [1], 'task 2 is never dispatched over a live stop');
});

test('a recovered pass with no baseline authorizes only the paths the worktree shows it wrote, never the whole Write list', () => {
  const run = 'loop-20261213000000';
  const filed = {id: 'hand-1', owner: 'loop', state: 'filed', loop: {run, task: 1, attempt: 1, profile: 'cheap-executor'}};
  const recovered = dirty => {
    const {p} = policyOf({tasks: [1, 2]});
    const loop = engine({plan: 'demo', run, policy: p, host: hostOf({dirty}).host, store: memoryStore(), clock: () => 1000});
    recover(loop, [filed]);
    return loop;
  };
  assert.deepEqual(recovered(() => ['f1.txt']).state.authorized, ['f1.txt'], 'the path the worktree shows changed is the task\'s own work');
  assert.deepEqual(recovered(() => []).state.authorized, [], 'a Write path nothing wrote is not authorized unseen');
  assert.deepEqual(recovered(() => ['f1.txt', 'outside.txt']).state.authorized, ['f1.txt'], 'an unrelated edit is never authorized');
});

// ---- one worker check for every launcher (task 3): a plain `cli` hand is a process (`pid:`), and a permission prompt is a wait, not a failure.
const deadPid = () => spawnSync(process.execPath, ['-e', '']).pid;

test('a `pid:` hand is read from its process, so a plain `cli` launcher is never a launch-unknown block', () => {
  // A host that would fail the test loudly if its `wait` were asked about a process: a process ref is read from the process itself.
  const noisy = {kind: 'paseo', cli: join(tmpdir(), 'no-such-paseo-anywhere')};
  assert.equal(workerCheck({launcher: noisy, ref: `pid:${deadPid()}`, wait: 0}).state, 'idle', 'a finished process is a worker that is back');
  assert.equal(workerCheck({launcher: noisy, ref: `pid:${process.pid}`, wait: 0}).state, 'timeout', 'a live process is waited for, and a spent budget is the run\'s timeout');
  // A host with no `wait` at all is read the same way, and a worker already back is never slept on.
  let slept = 0;
  const cli = {kind: 'cli', cli: process.execPath};
  assert.equal(workerCheck({launcher: cli, ref: `pid:${deadPid()}`, wait: 5, sleep: () => { slept += 1; }, clock: () => 0}).state, 'idle');
  assert.equal(slept, 0, 'the state is read before any pause');
});

test('a worker held at a permission prompt keeps the loop waiting, and no attempt is spent on it', () => {
  const waits = waitPaseo(['permission']);
  try {
    const w = workerCheck({launcher: waits.l, ref: 'a1'});
    assert.equal(w.state, 'waiting', 'a permission prompt is a wait');
    assert.equal(w.paused, true, 'and the plan reads it as a paused worker');
    // The engine behind the real host: three steps while the prompt stands leave one attempt, no retry and no escalation.
    const {host} = hostOf();
    const real = executionHost({repo: null, ctx: {launcher: waits.l, env: {}}});
    const {p} = policyOf({tasks: [1], retries: 1});
    const loop = make({policy: p, host: {...host, result: (l, req) => real.result(l, req)}});
    assert.equal(progress(loop).action, 'dispatched');
    for (let i = 0; i < 3; i += 1) assert.equal(progress(loop).action, 'waiting');
    const rec = taskRec(loop.state, 1);
    assert.equal(rec.attempts.length, 1, 'the permission wait is never read as a second attempt');
    assert.equal(rec.retry, null, 'nothing is retried or escalated on a permission prompt');
    assert.equal(rec.attempts[0].verdict, null, 'the attempt has not failed');
    assert.equal(loop.state.state, 'waiting');
  } finally { rmSync(waits.dir, {recursive: true, force: true}); }
});

test('permission pause persists, clears and logs without launching another attempt', () => {
  inRepo(repo => {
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

test('a returned result finds the hand of a `pid:` worker, so a plain `cli` launcher reaches its result', () => {
  inRepo(repo => {
    const id = 'tasks-20261214000000', pid = deadPid();
    mkdirSync(join(repo, '.govkit', 'hand', id), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify({state: 'returned', owner: 'loop', ref: `pid:${pid}`}));
    writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), result(1));
    const host = executionHost({repo, ctx: {repo, launcher: {kind: 'cli', cli: process.execPath}, env: {}}, wait: 0});
    const got = host.result({run: 'r1'}, {task: 1, attempt: 1, hand: id, ref: `pid:${pid}`});
    assert.equal(got.state, 'returned', 'the finished process is followed by the hand\'s own result, not by an unreadable session');
    assert.match(got.text, /all of it/);
  });
});

// ---- corrective regressions for the runtime gaps the delivery review found (plan execution-loop-fixes, task 9): a live stop is never
// overwritten by the loop's own saves, a worker that is still out or unreadable is stopped on its own answer, and a finished worker's error does
// not lose the result its hand already holds.

test('a stop written while a worker is still out survives the loop\'s own save, so the next attempt is never dispatched', () => {
  const store = memoryStore();
  let written = false;
  // Another process's `govkit loop stop` writes the record while the worker is out: the loop's own save after that must not put it back to running.
  const stopNow = () => {
    if (written) return;
    written = true;
    store.save({...store.load(), state: 'blocked', notified: true, blocker: {kind: 'stopped', why: 'stopped by a govkit command', at: '2026-12-14T00:00:00.000Z'}});
  };
  const {host, calls} = hostOf({result: (loop, req) => { stopNow(); return {...returned(req.task), hand: `hand-${req.task}-${req.attempt}`}; }});
  const {p} = policyOf();
  const loop = make({policy: p, host, store});
  const r = runLoop(loop);
  assert.equal(loop.state.state, 'blocked', 'the run is ended as the stop said, not as the save that followed it');
  assert.equal(loop.state.blocker.kind, 'stopped');
  assert.deepEqual(calls.launch.map(x => x.task), [1], 'task 1\'s pass does not open the way to task 2 after the stop');
  assert.equal(r.state, 'blocked');
});

test('a stop written during a proof stays stopped when the proof returns', () => {
  const store = memoryStore();
  const {host, calls} = hostOf({result: results({'1:1': returned(1)})});
  const {p} = policyOf({proof: () => {
    store.save({...store.load(), state: 'blocked', notified: true, blocker: {kind: 'stopped', why: 'stopped during proof'}});
    return {ok: true, verdict: 'passed', boundedOutput: ''};
  }});
  const loop = make({policy: p, host, store});
  assert.equal(runLoop(loop).state, 'blocked');
  assert.equal(store.load().blocker.kind, 'stopped');
  assert.deepEqual(calls.launch.map(x => x.task), [1]);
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

test('a finished worker that reports an error is settled by the result its hand holds, instead of being retried as a failure', () => {
  inRepo(repo => {
    // A loop-owned hand of an execute that is still started, with the worker's result already written: the session ends with an error.
    const id = 'tasks-20261214010000';
    mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
    const planText = UNIFIED_PLAN([{verify: 'observation', proof: 'none'}]);
    writeFileSync(join(repo, 'plans', 'demo', 'plan.md'), planText);
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
    const commit = git(repo, 'rev-parse', 'HEAD').trim();
    writeFileSync(join(repo, '.git', 'info', 'exclude'), '.govkit/\n', {flag: 'a'});
    const loopInfo = {run: 'r1', task: 1, attempt: 1, profile: 'cheap-executor'};
    const assignment = {...loopInputsOf({text: planText, plan: parsePlan(planText), loop: loopInfo, commit, gatesConfig: loadGatesConfig(repo, {kitRoot}).config, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}).assignment, snapshot: snapshotOf(repo)};
    mkdirSync(join(repo, '.govkit', 'drafts', 'plan-demo'), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'drafts', 'plan-demo', '.start.json'), JSON.stringify({action: 'execute', target: 'demo', plan: 'demo'}));
    mkdirSync(join(repo, '.govkit', 'hand', id), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify({id, plan: 'demo', target: 'demo', action: 'execute', unit: 'tasks', numbers: [1],
      state: 'running', owner: 'loop', ref: 'a1', head: commit, assignment, loop: loopInfo}));
    writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), result(1).replace('## Proof observed\n\npassed', '## Proof observed\n\n- Expected: none\npassed'));
    const waits = waitPaseo(['error']);
    try {
      const real = executionHost({repo, ctx: {repo, launcher: waits.l, env: {}}, wait: 60});
      const got = real.result({run: 'r1'}, {task: 1, attempt: 1, hand: id, ref: 'a1'});
      assert.equal(got.state, 'returned', 'the worker has finished, so the result it left is read, not its last session state');
      assert.match(got.text, /all of it/);
      const h = JSON.parse(readFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), 'utf8'));
      assert.equal(h.state, 'returned', 'the hand is taken in'); assert.equal(h.awaitingFiling, true, 'and settled before any retry is decided');
      // The engine then settles the attempt by its proof, and spends no retry on it.
      const host = {...hostOf().host, launch: () => ({ok: true, hand: id, ref: 'a1'}), result: (loop, req) => real.result(loop, req)};
      const loop = make({policy: policyOf({tasks: [1]}).p, host});
      assert.equal(progress(loop).action, 'dispatched');
      assert.equal(progress(loop).action, 'accepted', 'the attempt is settled by its proof, not retried into a second worker');
      assert.equal(taskRec(loop.state, 1).attempts.length, 1);
    } finally { rmSync(waits.dir, {recursive: true, force: true}); }
  });
});

test('a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again', () => {
  inRepo(repo => {
    // The session ends with an error while its hand is still uncertain and holds no result: the take-in cannot settle it, so the run stops for the
    // planner instead of reading the host's terminal state as a failed attempt and spending the one retry on a second worker.
    const id = 'tasks-20261214020000';
    mkdirSync(join(repo, '.govkit', 'hand', id), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify({id, plan: 'demo', target: 'demo', action: 'execute', unit: 'tasks', numbers: [1],
      state: 'unknown', owner: 'loop', ref: 'a1', assignment: {task: 1}, loop: {run: 'r1', task: 1, attempt: 1, profile: 'cheap-executor'}}));
    const waits = waitPaseo(['error']);
    try {
      const real = executionHost({repo, ctx: {repo, launcher: waits.l, env: {}}, wait: 60});
      const got = real.result({run: 'r1'}, {task: 1, attempt: 1, hand: id, ref: 'a1'});
      assert.equal(got.state, 'unknown', 'an unsettled hand is not a failed attempt');
      assert.match(got.why, /cannot be settled/);
      const {host, calls} = hostOf();
      const loop = make({policy: policyOf({tasks: [1]}).p, host: {...host, launch: () => ({ok: true, hand: id, ref: 'a1'}), result: (l, req) => real.result(l, req)}});
      assert.equal(progress(loop).action, 'dispatched');
      assert.equal(progress(loop).action, 'blocked');
      assert.equal(loop.state.blocker.kind, 'launch-unknown');
      assert.equal(taskRec(loop.state, 1).attempts.length, 1, 'no retry is spent on a hand that could not be settled');
      assert.equal(taskRec(loop.state, 1).retry, null);
      assert.deepEqual(calls.launch, [], 'no second worker is launched over it');
    } finally { rmSync(waits.dir, {recursive: true, force: true}); }
  });
});

test('an unchanged no-return assignment stops the loop for re-slicing, while a transient launcher/provider error still retries', () => {
  const {host: noReturnHost, calls: noReturnCalls} = hostOf({
    result: results({'1:1': {state: 'failed', why: 'the worker exited without writing a result'}}),
  });
  const noReturnLoop = make({policy: policyOf({tasks: [1]}).p, host: noReturnHost});
  const r1 = runLoop(noReturnLoop);
  assert.equal(r1.state, 'blocked');
  assert.equal(noReturnLoop.state.blocker.kind, 'no-return');
  assert.equal(noReturnCalls.launch.length, 1, 'no-return stops immediately for re-slicing without retrying');

  const {host: transientHost, calls: transientCalls} = hostOf({
    result: results({'1:1': {state: 'failed', transient: true, why: '429 rate limit exceeded'}, '1:2': returned(1)}),
  });
  const transientLoop = make({policy: policyOf({tasks: [1]}).p, host: transientHost});
  const r2 = runLoop(transientLoop);
  assert.equal(r2.state, 'finished');
  assert.equal(transientCalls.launch.length, 2, 'transient launcher/provider error retries and then passes');
});

test('loop stop confirms terminal worker exit before reporting stopped and fences new starts when unresolved', () => {
  inRepo(repo => {
    git(repo, 'checkout', '-b', 'change/demo');
    const planText = PLAN_OF(['eligible']);
    mkdirSync(join(repo, '.govkit', 'drafts', 'plan-demo'), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'drafts', 'plan-demo', 'plan.md'), planText);
    git(repo, 'add', '-A');
    git(repo, 'commit', '-q', '-m', 'plan');
    writeFileSync(join(repo, '.git', 'info', 'exclude'), '.govkit/\n', {flag: 'a'});

    const runId = 'run-1';
    const handId = 'tasks-20261217000001';
    const store = fileStore(repo, 'demo');
    store.save({...emptyLoop({plan: 'demo', run: runId}), state: 'running', host: {kind: 'detached', pid: 999999}});
    mkdirSync(join(repo, '.govkit', 'hand', handId), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'hand', handId, 'hand.json'), JSON.stringify({
      id: handId, plan: 'demo', target: 'demo', action: 'execute', unit: 'tasks', numbers: [1],
      state: 'out', owner: 'loop', ref: 'sess-open', loop: {run: runId, task: 1, attempt: 1},
    }));

    const cliDir = mkdtempSync(join(tmpdir(), 'loop-stop-cli-'));
    const openCli = join(cliDir, 'open-cli.mjs');
    const closedCli = join(cliDir, 'closed-cli.mjs');
    writeFileSync(openCli, '#!/usr/bin/env node\nconsole.log(JSON.stringify({Status: "running"}));\n');
    writeFileSync(closedCli, '#!/usr/bin/env node\nconsole.log(JSON.stringify({Status: "closed", Archived: true}));\n');
    chmodSync(openCli, 0o755);
    chmodSync(closedCli, 0o755);
    try {
      const openLauncher = {kind: 'paseo', cli: openCli, operations: {wakeup: true, close: true}};
      const unresolved = loopCommand({repo, launcher: openLauncher, env: {}, kitRoot: join(repo, 'govkit')}, {sub: 'stop', name: 'demo'});
      assert.equal(unresolved.state, 'unresolved');
      assert.ok(Array.isArray(unresolved.unresolved) && unresolved.unresolved.length === 1);
      assert.equal(unresolved.unresolved[0].id, handId);
      assert.equal(unresolved.unresolved[0].ref, 'sess-open');
      assert.match(unresolved.output, new RegExp(`unresolved.*${handId}.*sess-open`));

      assert.throws(
        () => loopCommand({repo, launcher: openLauncher, env: {}, kitRoot: join(repo, 'govkit')}, {sub: 'start', name: 'demo'}),
        e => e.message.includes('worker-unresolved') && e.message.includes(handId) && e.message.includes('sess-open'),
      );

      // Once terminal exit is confirmed, loop stop reports stopped.
      store.save({...emptyLoop({plan: 'demo', run: runId}), state: 'running', host: {kind: 'detached', pid: 999999}});
      const closedLauncher = {kind: 'paseo', cli: closedCli, operations: {wakeup: true, close: true}};
      const stopped = loopCommand({repo, launcher: closedLauncher, env: {}, kitRoot: join(repo, 'govkit')}, {sub: 'stop', name: 'demo'});
      assert.equal(stopped.state, 'blocked');
      assert.match(stopped.output, /stopped|host was already gone/);
      assert.doesNotMatch(stopped.output, /unresolved/);
    } finally {
      rmSync(cliDir, {recursive: true, force: true});
    }
  });
});

test('Gate 5 admission across loopTasks, loopInputsOf, and tasksPacket: reopening, escalation, 3->2 drop, stale/bare anchors', () => inRepo(repo => {
  const gatesConfig = loadGatesConfig(repo, {kitRoot}).config;
  const ratedPlan = (tasks, risk = 'low') => `# Intent
Items: item-a
## Ratings & models
Risk: ${risk}: bounded
Openness: low: known
Reach: low: local

# Plan

## Executive summary
- summary

## Tasks
### Tests
- none

### Documentation
- none

${tasks.map((t, i) => `### ${i + 1}. Task ${i + 1}

Realizes: Executive summary
Write: ${(t.write ?? [`f${i + 1}.txt`]).map(x => `\`${x}\``).join(' ')}
Read: \`README.md\`
Verify: ${t.verify ?? 'command'}
Profile: ${t.profile ?? 'executor'}: bounded edit
Actions: none
- ${i + 1}.1 \`${(t.write ?? [`f${i + 1}.txt`])[0]}\`: done
Proof: ${t.proof ?? `\`test -f f${i + 1}.txt\` shows the file`}
Where: ${t.where ?? 'a worker'}
`).join('\n')}`;

  // 1. Both directions in tasksPacket and loopInputsOf:
  //    a) here -> worker on reopening (stale anchor) and escalation (protected surface / high risk / non-command verify)
  const warmPlanText = ratedPlan([
    {where: 'here: parser boundary'},
    {where: 'here: protected boundary', write: ['govkit/bin/lib/loop.mjs']},
    {where: 'here: structural boundary', verify: 'structural', proof: 'none'},
  ]);
  const warmPlan = parsePlan(warmPlanText);
  const loopInfo = n => ({run: 'r1', task: n, attempt: 1, profile: 'executor'});
  const common = {text: warmPlanText, plan: warmPlan, commit: 'c1', gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []};

  // Fresh, unprotected, command-verified warm anchor -> planner-only in both tasksPacket and loopInputsOf
  assert.throws(() => tasksPacket({...common, tasks: [1]}), /planner-only/);
  assert.throws(() => loopInputsOf({...common, loop: loopInfo(1)}), /planner-only/);

  // Reopened without fresh anchor -> admitted for worker in both tasksPacket and loopInputsOf
  assert.equal(tasksPacket({...common, tasks: [1], reopenedTasks: [1]}).numbers[0], 1);
  assert.equal(loopInputsOf({...common, loop: loopInfo(1), reopenedTasks: [1]}).numbers[0], 1);

  // Worker -> here with fresh anchor -> refused as planner-only in both tasksPacket and loopInputsOf
  assert.throws(() => tasksPacket({...common, tasks: [1], reopenedTasks: [1], freshWarmTasks: [1]}), /planner-only/);
  assert.throws(() => loopInputsOf({...common, loop: loopInfo(1), reopenedTasks: [1], freshWarmTasks: [1]}), /planner-only/);

  // Escalation (protected surface, non-command verify, risk=high) forces worker even with valid warm anchor
  assert.equal(tasksPacket({...common, tasks: [2]}).numbers[0], 2);
  assert.equal(loopInputsOf({...common, loop: loopInfo(2)}).numbers[0], 2);
  assert.equal(tasksPacket({...common, tasks: [3]}).numbers[0], 3);
  assert.equal(loopInputsOf({...common, loop: loopInfo(3)}).numbers[0], 3);

  const highRiskText = ratedPlan([{where: 'here: high risk boundary'}], 'high');
  assert.equal(tasksPacket({text: highRiskText, plan: parsePlan(highRiskText), tasks: [1], commit: 'c1', gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}).numbers[0], 1);

  // Missing required admission inputs fail directly (no backwards-compatibility fallback)
  assert.throws(() => tasksPacket({text: warmPlanText, plan: warmPlan, tasks: [1], commit: 'c1'}), /gatesConfig/);
  assert.throws(() => loopInputsOf({text: warmPlanText, plan: warmPlan, loop: loopInfo(1), commit: 'c1'}), /gatesConfig/);

  // 2. Stale / bare anchors (`Where: here`, `Where: here: <boundary>`) are admitted as worker tasks
  const bareText = ratedPlan([{where: 'here'}, {where: 'here: <boundary>'}]);
  const barePlan = parsePlan(bareText);
  assert.equal(tasksPacket({text: bareText, plan: barePlan, tasks: [1], commit: 'c1', gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}).numbers[0], 1);
  assert.equal(loopInputsOf({text: bareText, plan: barePlan, loop: loopInfo(2), commit: 'c1', gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}).numbers[0], 2);

  // 3. 3 pending dropping to 2 in the serial loop:
  //    Task 1 is worker, Task 2 is `here: boundary`, Task 3 is worker.
  //    At 3 pending, task 1 is queued; task 2 is reached at remaining=2 (<3), so loopTasks stops at [1] and yields at 2 once task 1 is filed.
  mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'demo', 'plan.md'), ratedPlan([
    {where: 'a worker'},
    {where: 'here: task 2 boundary'},
    {where: 'a worker'},
  ]));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'three tasks');
  assert.deepEqual(loopTasks(repo, 'demo', {kitRoot}).map(t => t.n), [1]);
  const host = hostOf({result: results({'1:1': returned(1)})});
  const basePol = executionPolicy({repo, name: 'demo'});
  const loop = make({policy: {...basePol, proof: () => ({ok: true, verdict: 'passed', boundedOutput: '', command: 'test -f f1.txt'})}, host: host.host});
  const r = runLoop(loop);
  assert.equal(r.state, 'blocked');
  assert.equal(loop.state.blocker.kind, 'where-here');
  assert.equal(loop.state.blocker.task, 2);

  // 4. All-here 3 tasks: at 3 pending task 1 is forced to loop; once task 1 is filed (2 pending), loop yields at task 2.
  writeFileSync(join(repo, 'plans', 'demo', 'plan.md'), ratedPlan([
    {where: 'here: first boundary'},
    {where: 'here: second boundary'},
    {where: 'here: third boundary'},
  ]));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'three here tasks');
  assert.deepEqual(loopTasks(repo, 'demo', {kitRoot}).map(t => t.n), [1]);
}));

test('evaluateLoopOutside: unprotected positive case auto-continues and carries authorization in authorizedPaths', () => {
  const gatesConfig = {protectedSurfaces: {prefixes: ['govkit/text-limits.txt', 'govkit/config/'], capabilityDeltasAlwaysProtected: true}};
  const res = evaluateLoopOutside({
    outside: ['tests/govkit/extra.test.mjs'],
    statuses: {'tests/govkit/extra.test.mjs': 'unstaged'},
    declared: [{path: 'tests/govkit/extra.test.mjs', reason: 'added focused regression test'}],
    write: ['src/app.mjs'],
    pendingTasks: [{n: 2, write: ['src/other.mjs'], read: ['README.md']}],
    gatesConfig,
    proof: {ok: true, verifiedPaths: ['tests/govkit/extra.test.mjs']},
  });
  assert.equal(res.action, 'auto-continue');
  assert.deepEqual(res.acceptedExtraFiles, [{path: 'tests/govkit/extra.test.mjs', reason: 'added focused regression test'}]);

  const parsed = parseLedger('entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: demo\naction: execute\nroute: delivered\ndate: 2026-12-18\nsession: s\nauthority: -\nbase: abc\nsummary: done\ntask: 1\noutcome: done\nworker: h1\n\n## Extra files\n- tests/govkit/extra.test.mjs: added focused regression test\n');
  const auth = authorizedPaths({
    dirty: ['src/app.mjs', 'tests/govkit/extra.test.mjs', 'unlisted.mjs'],
    entries: parsed.entries,
    tasks: [{n: 1, write: ['src/app.mjs'], read: [], proof: {command: 'node --test', expected: 'pass'}, actions: []}],
  });
  assert.deepEqual(auth.sort(), ['src/app.mjs', 'tests/govkit/extra.test.mjs']);
});

test('evaluateLoopOutside: named-but-unchecked, overlapping, and undeclared non-protected paths pause as write-scope-miss', () => {
  const gatesConfig = {protectedSurfaces: {prefixes: ['govkit/text-limits.txt'], capabilityDeltasAlwaysProtected: true}};
  const base = {write: ['src/app.mjs'], gatesConfig, head: 'abc123', terms: {task: 1}, diffHash: 'sha1:deadbeef'};

  // Named but not verified by Proof
  const unchecked = evaluateLoopOutside({
    ...base,
    outside: ['tests/govkit/skipped.test.mjs'],
    declared: [{path: 'tests/govkit/skipped.test.mjs', reason: 'added test'}],
    proof: {ok: true, verifiedPaths: []},
  });
  assert.equal(unchecked.action, 'pause');
  assert.equal(unchecked.kind, 'write-scope-miss');
  assert.equal(unchecked.head, 'abc123');
  assert.equal(unchecked.diffHash, 'sha1:deadbeef');
  assert.equal(unchecked.rollback, false);

  // Overlaps pending task Read/Write
  const overlap = evaluateLoopOutside({
    ...base,
    outside: ['src/shared.mjs'],
    declared: [{path: 'src/shared.mjs', reason: 'helper tweak'}],
    pendingTasks: [{n: 2, write: ['src/other.mjs'], read: ['src/shared.mjs']}],
    proof: {ok: true, verifiedPaths: ['src/shared.mjs']},
  });
  assert.equal(overlap.action, 'pause');
  assert.equal(overlap.kind, 'write-scope-miss');

  // Undeclared
  const undeclared = evaluateLoopOutside({
    ...base,
    outside: ['tests/govkit/unlisted.test.mjs'],
    declared: [],
    proof: {ok: true, verifiedPaths: ['tests/govkit/unlisted.test.mjs']},
  });
  assert.equal(undeclared.action, 'pause');
  assert.equal(undeclared.kind, 'write-scope-miss');
});

test('evaluateLoopOutside: protected surface (govkit/text-limits.txt) and hard-stop conditions block with zero rollback even on passing proof', () => {
  const gatesConfig = {protectedSurfaces: {prefixes: ['govkit/text-limits.txt', 'govkit/config/'], capabilityDeltasAlwaysProtected: true}};
  const passingProof = {ok: true, verifiedPaths: ['govkit/text-limits.txt', 'tests/govkit/a.test.mjs']};

  const prot = evaluateLoopOutside({
    outside: ['govkit/text-limits.txt'],
    declared: [{path: 'govkit/text-limits.txt', reason: 'updated limit'}],
    write: ['src/app.mjs'],
    gatesConfig,
    proof: passingProof,
  });
  assert.equal(prot.action, 'blocked');
  assert.equal(prot.kind, 'protected-surface');
  assert.equal(prot.rollback, false);

  // Mixed protected + unprotected
  const mixed = evaluateLoopOutside({
    outside: ['tests/govkit/a.test.mjs', 'govkit/text-limits.txt'],
    declared: [{path: 'tests/govkit/a.test.mjs', reason: 'test'}, {path: 'govkit/text-limits.txt', reason: 'limit'}],
    write: ['src/app.mjs'],
    gatesConfig,
    proof: passingProof,
  });
  assert.equal(mixed.action, 'blocked');
  assert.equal(mixed.kind, 'protected-surface');
  assert.equal(mixed.rollback, false);

  // Write: none, pre-existing dirt, concurrent dirt, uncertain status, unsafe target
  assert.equal(evaluateLoopOutside({outside: ['tests/a.mjs'], write: [], gatesConfig, proof: {ok: true, verifiedPaths: ['tests/a.mjs']}}).kind, 'write-none');
  assert.equal(evaluateLoopOutside({outside: ['tests/a.mjs'], write: ['src/a.mjs'], preExistingDirt: true, gatesConfig}).kind, 'pre-existing-dirt');
  assert.equal(evaluateLoopOutside({outside: ['tests/a.mjs'], write: ['src/a.mjs'], concurrentDirt: true, gatesConfig}).kind, 'concurrent-dirt');
  assert.equal(evaluateLoopOutside({outside: ['tests/a.mjs'], statuses: {'tests/a.mjs': 'unknown'}, write: ['src/a.mjs'], gatesConfig}).kind, 'status-uncertain');
  assert.equal(evaluateLoopOutside({outside: ['tests/a.mjs'], unsafe: 'symlink', write: ['src/a.mjs'], gatesConfig}).kind, 'unsafe-target');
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
    const closed = [], {p} = policyOf({tasks: [1], retries: 0, escalate: false, proof: proof ? () => proof : null, file});
    const {host} = hostOf({result: results({'1:1': got})});
    const loop = make({policy: {...p, closeTerminal: (l, hand) => closed.push(hand)}, host});
    runLoop(loop, {maxSteps: 3});
    assert.equal(closed.includes('hand-1-1'), expected, JSON.stringify(got));
  }
});

test('recovery retries terminal close without closing a worker still out or unknown', () => {
  const closed = [], store = memoryStore();
  const saved = emptyLoop({plan: 'demo', run: 'r1', tasks: [{n: 1, write: ['f1.txt']}], now: 1000});
  saved.started = true; saved.state = 'running'; store.save(saved);
  const {host} = hostOf(), {p} = policyOf({tasks: [1]});
  const loop = engine({plan: 'demo', run: 'r1', policy: {...p, closeTerminal: (l, id) => closed.push(id)}, host, store, clock: () => 2000});
  const hand = state => ({id: 'h1', owner: 'loop', state, loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  recover(loop, [hand('running'), hand('unknown')]);
  assert.deepEqual(closed, []);
  recover(loop, [hand('failed')]);
  assert.deepEqual(closed, ['h1']);
});

// ---- non-blocking limit warnings after a passing task (plan upstream-limit-warnings, task 5)
// A project with a copy of the kit text (its limits edited so one file is over and one under), a code-limits list, a 1 s file limit at the growing level,
// and a proof that reports, as the times reporter does, 1.5 s for each of two test files (scripted, so no test sleeps). Only the file the task touched is named.
const FAST_TEST = `import {test} from 'node:test';\ntest('fast', () => {});\n`;
const timesScript = ({count = false} = {}) => `import {writeFileSync, appendFileSync} from 'node:fs';\n${count ? `appendFileSync(new URL('./runs.log', import.meta.url), 'ran\\n');\n` : ''}const files = Object.fromEntries(['a.test.mjs', 'b.test.mjs'].map(f => [new URL('./' + f, import.meta.url).pathname, {seconds: 1.5, tests: 1}]));\nwriteFileSync(process.env.GOVKIT_TEST_TIMES, JSON.stringify({files}));\n`;
function projectWithLimits(repo) {
  cpSync(kitRoot, join(repo, 'govkit'), {recursive: true, filter: src => !/[\\/]govkit[\\/]bin$/.test(src)});
  const list = join(repo, 'govkit', 'text-limits.txt');
  writeFileSync(list, readFileSync(list, 'utf8').replace(/^file rules\/findings\.md \d+$/m, 'file rules/findings.md 1').replace(/^file rules\/follow-ups\.md \d+$/m, 'file rules/follow-ups.md 99999'));
  mkdirSync(join(repo, 'tests', 'govkit'), {recursive: true}); writeFileSync(join(repo, 'tests', 'govkit', 'code-limits.txt'), '');
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["true"]\n  timeout: 30\n  file_limit: 1\n  level: growing\n');
  for (const f of ['a.test.mjs', 'b.test.mjs']) writeFileSync(join(repo, f), FAST_TEST);
  writeFileSync(join(repo, 'times.mjs'), timesScript());
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'project limits');
}
// A `node --test` proof run inside this test runner would be skipped as recursive: its child runs outside the runner's context.
const outsideRunner = fn => { const was = process.env.NODE_TEST_CONTEXT; delete process.env.NODE_TEST_CONTEXT; try { return fn(); } finally { if (was !== undefined) process.env.NODE_TEST_CONTEXT = was; } };
const TOUCHED = ['govkit/bin/lib/big.mjs', 'govkit/rules/findings.md', 'govkit/rules/follow-ups.md', 'a.test.mjs'];
function touchTasksFiles(repo) {
  writeFileSync(join(repo, 'govkit', 'bin', 'lib', 'big.mjs'), 'x\n'.repeat(401));
  for (const f of ['govkit/rules/findings.md', 'govkit/rules/follow-ups.md', 'a.test.mjs']) writeFileSync(join(repo, f), `${readFileSync(join(repo, f), 'utf8')}\n`);
}
const WARNING_PLAN = `# Plan: demo\n\n## Tasks\n\n### 1. Task 1\n\nRealizes: something\nWrite: ${TOUCHED.map(x => `\`${x}\``).join(' ')}\nRead: \`README.md\`\nVerify: command\nProfile: cheap-executor: a small edit\nActions: none\n- 1.1 \`a.test.mjs\`: the file is changed\nProof: \`node times.mjs\` shows no failures\nWhere: a worker\n`;

test('a passing loop task prints non-blocking limit warnings for a newly over code file, kit text over and under, and a touched slow test file only', () => inRepo(repo => {
  mkdirSync(join(repo, 'govkit', 'bin', 'lib'), {recursive: true});
  projectWithLimits(repo);
  mkdirSync(join(repo, 'plans', 'demo'), {recursive: true}); writeFileSync(join(repo, 'plans', 'demo', 'plan.md'), WARNING_PLAN);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
  const {host} = hostOf({changed: () => TOUCHED, result: (loop, req) => { touchTasksFiles(repo); return {...returned(req.task), hand: `hand-${req.task}-${req.attempt}`}; }});
  const loop = make({policy: executionPolicy({repo, name: 'demo'}), host});
  const lines = []; const out = outsideRunner(() => runLoop(loop, {log: l => lines.push(l)}));
  assert.equal(out.state, 'finished', 'the warnings hold nothing back');
  const at = lines.findIndex(l => /^task 1: passed on attempt 1/.test(l)), text = lines.slice(at + 1).join('\n');
  assert.match(lines[at + 1], /^Limit warnings:/, 'the warnings follow the task-passed line');
  assert.match(text, /newly over: govkit\/bin\/lib\/big\.mjs: 401 lines, limit 400/);
  assert.match(text, /kit text over: file rules\/findings\.md/);
  assert.match(text, /kit text under: file rules\/follow-ups\.md/);
  assert.match(text, /time: a\.test\.mjs: 1\.\d s, 1 tests/, 'the touched file is timed by its own row');
  assert.doesNotMatch(text, /b\.test\.mjs/, 'a slow file the task did not touch is not named');
  assert.equal(loop.state.tasks[0].attempts[0].warnings.length > 0, true, 'the attempt record keeps them');
}));

test('a proof with no per-file times gives no time warning, and worktreeProof reports null times for a command it cannot time', () => inRepo(repo => {
  const plain = worktreeProof(repo, {name: 'demo', proof: {command: 'test -f README.md', expected: ''}});
  assert.equal(plain.times, null, 'no reporter wrote a file: no time is attributed to anything');
  writeFileSync(join(repo, 'a.test.mjs'), FAST_TEST);
  const timed = outsideRunner(() => worktreeProof(repo, {name: 'demo', proof: {command: 'node --test a.test.mjs', expected: ''}}));
  assert.deepEqual(Object.keys(timed.times.files), ['a.test.mjs']);
  assert.equal(timed.times.total, null, 'the whole run time is never given to a file');
}));

// The in-context (`Where: here`) route: the delivered route runs the earlier worker task's stale proof once, and warns from that run and the edited tree.
test('the in-context delivered route warns, without blocking, from the proof it already runs once: a newly over code file and the touched slow test file', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}, beta: {add: 'Notes have tags'}}});
  mkdirSync(join(repo, 'tests', 'govkit'), {recursive: true}); writeFileSync(join(repo, 'tests', 'govkit', 'code-limits.txt'), '');
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["true"]\n  timeout: 30\n  file_limit: 1\n  level: growing\n');
  writeFileSync(join(repo, 'a.test.mjs'), FAST_TEST); writeFileSync(join(repo, 'b.test.mjs'), FAST_TEST); writeFileSync(join(repo, 'times.mjs'), timesScript({count: true}));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'project limits');
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const tasks = `### 1. Add search\n\nRealizes: Notes can be searched\nWrite: \`a.test.mjs\`\nRead: \`capabilities/notes.md\`\nMechanical: ineligible: the find command needs judgment about its wording\n- 1.1 \`a.test.mjs\`: the test file is changed\nProof: \`node times.mjs\` shows no failures\nWhere: a worker\nProfile: executor: the wording is judged\n\n### 2. Describe it\n\nRealizes: Notes can be searched\nWrite: \`README.md\`\nRead: \`capabilities/notes.md\`\nMechanical: ineligible: the wording needs judgment\n- 2.1 \`README.md\`: the find command is described\nProof: \`test -f README.md\` shows the file\nWhere: here\n`;
  const wt = buildOpenAndPlan(repo, {plan: PLAN('p1').replace(/### 1\. Add search[\s\S]*$/, tasks)});
  passPlanReview(wt);
  start(ctx(wt), {action: 'execute', name: 'p1'});
  writeFileSync(join(wt, 'a.test.mjs'), `${FAST_TEST}\n`);
  mkdirSync(join(wt, 'govkit', 'bin', 'lib'), {recursive: true}); writeFileSync(join(wt, 'govkit', 'bin', 'lib', 'big.mjs'), 'x\n'.repeat(401));
  writeFileSync(join(wt, 'README.md'), 'Search is described.\n');
  const f = join(draftsIn(wt), 'plan-ledger.evidence.md');
  fill(f, {extra: {summary: 'ONE-EVIDENCE-MARK', outcome: 'done', task: '1', worker: 'w1 · test'}});
  writeFileSync(f, readFileSync(f, 'utf8').replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  const one = parseLedger(readFileSync(f, 'utf8')).entries[0].raw;
  writeFileSync(f, appendEntry(readFileSync(f, 'utf8'), one.replace(/^task: .*$/m, 'task: 2').replace(/^summary: .*$/m, 'summary: TWO-EVIDENCE-MARK')));
  const out = outsideRunner(() => route(ctx(wt), {action: 'execute', name: 'p1', route: 'delivered'})).output;
  assert.match(out, /^next: delivery-review/m, 'the route still goes on: the warnings hold nothing back');
  assert.match(out, /^Limit warnings:$/m);
  assert.match(out, /newly over: govkit\/bin\/lib\/big\.mjs: 401 lines, limit 400/);
  assert.match(out, /time: a\.test\.mjs: 1\.\d s, 1 tests/);
  assert.doesNotMatch(out, /b\.test\.mjs/, 'the slow file the edit did not touch is not named');
  assert.equal(readFileSync(join(wt, 'runs.log'), 'utf8'), 'ran\n', 'the task proof ran once for the route and the warnings');
}));
