// The `govkit loop` verbs and their reach into the rest of the kit (plan mechanical-execution-loop, task 5): `start|run|status|stop` with the named,
// writes and held guards, the `## Loop` section of `status`, the loop line `next` prints, a route refused while the loop is between its workers, the
// end of a change stopping a loop, `execute` naming the loop for eligible work, and a loop attempt leaving one settled evidence entry whose route stays
// pending so it never counts as a round. Focused tests with a fake host and a fake clock; the loop engine's own decisions are tested in loop.test.mjs.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync, writeFileSync, rmSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {start, route, next, loopCommand, loopTasks, loopQueue} from '../../govkit/bin/lib/action.mjs';
import {hold} from '../../govkit/bin/lib/level.mjs';
import {status, outFor, endHands, loopLines, hand, handWait, fileLoopEvidence} from '../../govkit/bin/lib/hand.mjs';
import {roundsSince} from '../../govkit/bin/lib/finding.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {usableSnapshot} from '../../govkit/bin/lib/deliver-core.mjs';
import {draftEvidence} from '../../govkit/bin/lib/deliver.mjs';
import {escalateProfile} from '../../govkit/bin/lib/models-core.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {DEFAULT_LIMITS, LOOP_STATES, loopFile, loopPath, notifyText, authorizedPaths, dirtyBlocker} from '../../govkit/bin/lib/loop-core.mjs';
import {inRepo, ctx, planned, reviewed, passReview, P, drafts, packetOf, skeleton, fillText, fake, cleanup, HPLAN} from './hand-shared.mjs';
import {git, built} from './fixtures.mjs';
import {executionPolicy} from '../../govkit/bin/lib/loop.mjs';

after(cleanup);

const TASK = (n, title, file, mark) => `### ${n}. ${title}

Realizes: Notes can be searched

Write: \`${file}\`

Read: \`README.md\`

Mechanical: eligible

- ${n}.1 \`new: ${file}\`: ${mark}
Proof: \`test -f ${file}\` shows the file is there
Where: a worker
Profile: executor: a mechanical edit a command proves
`;
const PLAN_TEXT = HPLAN().replace(/## Tasks[\s\S]*$/, `## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${TASK(1, 'Add search', 'search.txt', 'TASK-ONE-MARK')}
${TASK(2, 'Add notes', 'notes.txt', 'TASK-TWO-MARK')}`);
const NONCHEAP = PLAN_TEXT.replace('## Tasks', '## Execution exceptions\n\n- task 1: high.reviewer (pi, claude-bridge/claude-fable-5-2, medium) — the wording needs judgment\n\n## Tasks')
  .replace('Mechanical: eligible', 'Mechanical: ineligible: the wording needs judgment')
  .replace('Profile: executor: a mechanical edit a command proves', 'Profile: high.reviewer: the wording needs judgment');
// Opened for the plan, the plan reviewed, and execute started: a cached snapshot per plan text, copied per case.
function buildReady(repo, text) { const wt = reviewed(repo, text); start(ctx(wt), {action: 'execute', ...P}); return wt; }
const readyWith = (repo, text) => built(repo, buildReady, text);
const ready = repo => readyWith(repo, PLAN_TEXT);
const record = repo => JSON.parse(readFileSync(join(repo, '.govkit', 'hand', 'loop-p1.json'), 'utf8'));
const store = (repo, state) => { const f = join(repo, '.govkit', 'hand', 'loop-p1.json'); mkdirSync(join(repo, '.govkit', 'hand'), {recursive: true}); writeFileSync(f, JSON.stringify(state, null, 2) + '\n'); };
const saved = (over = {}) => ({version: 1, plan: 'p1', run: 'loop-20261213000000', mode: 'execution', state: 'running', started: true,
  createdAt: '2026-12-13T00:00:00.000Z', updatedAt: '2026-12-13T00:00:00.000Z',
  tasks: [{n: 1, write: ['search.txt'], read: [], profile: 'executor', state: 'passed', attempts: [{attempt: 1, profile: 'executor', state: 'passed', settled: true, verdict: 'passed'}], hand: 'h1', retry: null},
    {n: 2, write: ['notes.txt'], read: [], profile: 'executor', state: 'waiting', attempts: [{attempt: 1, profile: 'executor', state: 'waiting', settled: false, verdict: null}], hand: 'h2', retry: null}],
  current: {task: 2, attempt: 1, profile: 'executor'}, authorized: ['search.txt'], baseline: null, seen: [], notified: false, notify: null, blocker: null,
  host: {kind: 'terminal', id: 't1', pid: null, at: '2026-12-13T00:00:00.000Z', why: null}, ...over});
const refused = (code, fn) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (`), `expected ${code}`);

// ---- the fake loop engine's outside world: every launch answers at once, and each task's result arrives as a returned entry of its own.
const EMPTY = {index: {}, worktree: {}};
const entry = (task, {route: line = 'pending'} = {}) => `entry: 1
kind: evidence
record: plan-ledger
plan: p1
action: execute
route: ${line}
date: 2026-12-13
session: s1
base: abc1234
summary: task ${task} done
task: ${task}
outcome: done
worker: hand-${task}

## Done

all of it

## Proof observed

passed

## Findings

none
`;
function engineOf({tasks = [1, 2], files = {1: 'search.txt', 2: 'notes.txt'}, result: resultOf = null, dirty = () => []} = {}) {
  const calls = {launch: [], notify: [], filed: []};
  const policy = {
    mode: 'execution',
    tasks: () => tasks.map(n => ({n, write: [files[n]], read: [], profile: 'executor'})),
    profileFor: rec => (rec?.profile === 'strong-executor' ? 'strong-executor' : 'executor'),
    retries: 1, escalate: escalateProfile,
    proof: (loop, rec) => ({ok: true, verdict: 'passed', boundedOutput: '', command: `test -f ${files[rec.n]}`}),
    file: (loop, rec, got) => { calls.filed.push({task: rec.n, hand: got?.hand}); return {ok: true}; },
  };
  const host = {
    snapshot: () => EMPTY, usable: usableSnapshot, changed: () => [], dirty, diff: () => '',
    launch(loop, req) { calls.launch.push({...req}); return {ok: true, hand: `hand-${req.task}-${req.attempt}`, ref: `ref-${req.task}-${req.attempt}`}; },
    result: (loop, req) => (resultOf ? resultOf(req) : {state: 'returned', text: entry(req.task), hand: `hand-${req.task}-${req.attempt}`, run: loop.run, task: req.task}),
    notify(loop, state, text) { calls.notify.push(text); return {ok: true}; },
    sleep() {},
  };
  return {policy, host, calls};
}

// ---- status and start
test('`loop status` on a plan with no record says so and writes nothing', () => inRepo(repo => {
  const r = loopCommand(ctx(repo), {sub: 'status', name: 'p1'});
  assert.match(r.output, /no loop is recorded for plan p1/);
  assert.equal(existsSync(join(repo, '.govkit', 'hand', 'loop-p1.json')), false);
}));

test('`loop start` refuses a plan whose remaining tasks are all done here, naming the hand path instead', () => inRepo(repo => {
  const wt = reviewed(repo, HPLAN().replaceAll('Where: a worker', 'Where: here: search fixture'));
  assert.deepEqual(loopTasks(wt, 'p1'), []);
  refused('no-loop-tasks', () => loopCommand(ctx(wt), {sub: 'start', name: 'p1'}));
}));

test('`loop start` refuses work the owner holds, naming their words', () => inRepo(repo => {
  const wt = ready(repo);
  hold(ctx(wt), {name: 'p1', owner: 'not yet'});
  refused('held', () => loopCommand(ctx(wt), {sub: 'start', name: 'p1'}));
}));

test('`loop start` writes the launching record, starts the visible host once, and a second start is refused while it is active', () => inRepo(repo => {
  const wt = ready(repo);
  const {policy, host} = engineOf(), started = [];
  const r = loopCommand(ctx(wt), {sub: 'start', name: 'p1', policy, host, startHost: o => { started.push(o); return {kind: 'terminal', id: 't1'}; }});
  assert.equal(started.length, 1);
  assert.deepEqual(started[0].command.slice(1, 4), [join(ctx(wt).kitRoot, 'bin', 'govkit.mjs'), 'loop', 'run']);
  assert.equal(started[0].plan, 'p1'); assert.equal(started[0].repo, wt, 'the loop runs in the change\'s worktree');
  assert.match(r.output, /started in a terminal \(t1\)/);
  assert.match(r.output, /govkit loop status p1/);
  assert.match(r.output, /end this turn now/);
  const saved = record(wt);
  assert.equal(saved.state, 'launching'); assert.equal(saved.started, false);
  assert.deepEqual(saved.host, {kind: 'terminal', id: 't1', pid: null, at: saved.host.at, why: null});
  assert.deepEqual(saved.tasks.map(t => t.n), [1, 2], 'the record holds the plan\'s pending worker tasks');
  refused('loop-active', () => loopCommand(ctx(wt), {sub: 'start', name: 'p1', policy, host, startHost: () => ({kind: 'terminal', id: 't2'})}));
  assert.equal(started.length, 1, 'a refused start starts no second host');
}));

// ---- draft evidence: work a loop already did is not queued again, and its edits do not stop the next task
// Task 1 is ineligible (the planner does it), task 2 is eligible: the queue stops at task 1 until its draft evidence says it is done.
const INELIGIBLE = (n, title, file, mark) => `### ${n}. ${title}

Realizes: Notes can be searched

Write: \`${file}\`

Read: \`README.md\`

Mechanical: ineligible: it needs judgment about the final wording

- ${n}.1 \`new: ${file}\`: ${mark}
Proof: \`test -f ${file}\` shows the file is there
Where: a worker
`;
const MIXED_TEXT = HPLAN().replace(/## Tasks[\s\S]*$/, `## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${INELIGIBLE(1, 'Add search', 'search.txt', 'TASK-ONE-MARK')}
${TASK(2, 'Add notes', 'notes.txt', 'TASK-TWO-MARK')}`);
const mixedReady = repo => readyWith(repo, MIXED_TEXT);
// The evidence a loop's hand files into the change's draft, uncommitted: the entry the queue reads before the planner commits it.
const draftEvidenceOf = (wt, task = 1, outcome = 'done') => {
  const file = join(drafts(wt), 'plan-ledger.evidence.md');
  mkdirSync(drafts(wt), {recursive: true});
  writeFileSync(file, `entry: 1
kind: evidence
record: plan-ledger
plan: p1
action: execute
route: pending
date: 2026-12-13
session: s1
base: abc1234
summary: task ${task} settled in the draft
task: ${task}
outcome: ${outcome}
worker: w1

## Done

edited ${task}

## Proof observed

passed
`);
  return file;
};

test('draftEvidence reads an answered draft entry and never the unanswered template, and the queue follows its outcome', () => inRepo(repo => {
  const wt = mixedReady(repo);
  assert.deepEqual(draftEvidence(wt, 'p1'), [], 'the empty template is not a result');
  assert.deepEqual(loopTasks(wt, 'p1').map(t => t.n), [1, 2], 'every pending worker task is queued, whatever its mechanical note says');
  const taskOf = e => e.header.find(h => h.key === 'task')?.value;
  draftEvidenceOf(wt, 1, 'done');
  assert.deepEqual(draftEvidence(wt, 'p1').map(taskOf), ['1'], 'the answered entry is read from the draft ledger');
  assert.deepEqual(loopTasks(wt, 'p1').map(t => t.n), [2], 'the task the draft says is done is skipped');
  assert.deepEqual(loopQueue(wt, 'p1').map(t => t.n), [2], 'the remaining worker task is queued');
  // A latest entry that is not done leaves its task pending in the queue.
  draftEvidenceOf(wt, 1, 'partly done');
  assert.deepEqual(loopTasks(wt, 'p1').map(t => t.n), [1, 2]);
  assert.deepEqual(loopQueue(wt, 'p1').map(t => t.n), [1, 2]);
}));

test('`loop start` seeds the edits of a completed draft task as authorized, so the first looped task advances', () => inRepo(repo => {
  const wt = mixedReady(repo);
  writeFileSync(join(wt, 'search.txt'), 'TASK-ONE-EDIT\n');   // task 1's own uncommitted edit, inside its Write list
  draftEvidenceOf(wt, 1, 'done');
  const {policy, host, calls} = engineOf({files: {1: 'search.txt', 2: 'notes.txt'}, dirty: () => ['search.txt']});
  loopCommand(ctx(wt), {sub: 'start', name: 'p1', policy, host, startHost: () => ({kind: 'detached', pid: 4242})});
  const rec = record(wt);
  assert.deepEqual(rec.tasks.map(t => t.n), [2], 'the completed task is not queued');
  assert.deepEqual(rec.authorized, ['search.txt'], 'the completed task\'s own edit is seeded as authorized');
  const r = loopCommand(ctx(wt), {sub: 'run', name: 'p1', policy, host});
  assert.equal(r.state, 'finished');
  assert.deepEqual(calls.launch.map(x => x.task), [2], 'the first looped task advanced over the completed task\'s edit');
}));

test('a dirty file outside every completed task\'s Write list stays unauthorized and blocks with dirty-workspace', () => inRepo(repo => {
  const wt = mixedReady(repo);
  writeFileSync(join(wt, 'search.txt'), 'TASK-ONE-EDIT\n');
  writeFileSync(join(wt, 'stray.txt'), 'NOBODY-WROTE-THIS\n');
  draftEvidenceOf(wt, 1, 'done');
  const {policy, host, calls} = engineOf({files: {1: 'search.txt', 2: 'notes.txt'}, dirty: () => ['search.txt', 'stray.txt']});
  loopCommand(ctx(wt), {sub: 'start', name: 'p1', policy, host, startHost: () => ({kind: 'detached', pid: 4242})});
  assert.deepEqual(record(wt).authorized, ['search.txt'], 'only the completed task\'s own edit is authorized');
  const r = loopCommand(ctx(wt), {sub: 'run', name: 'p1', policy, host});
  assert.equal(r.state, 'blocked');
  assert.equal(record(wt).blocker.kind, 'dirty-workspace');
  assert.deepEqual(record(wt).blocker.paths, ['stray.txt'], 'the unrelated path is the one named');
  assert.deepEqual(calls.launch, [], 'no worker is started over an unrelated edit');
}));

// ---- run, stop, status
test('`loop run` adopts the record, passes each task, files one entry each and wakes the planner once', () => inRepo(repo => {
  const wt = ready(repo);
  const {policy, host, calls} = engineOf();
  loopCommand(ctx(wt), {sub: 'start', name: 'p1', policy, host, startHost: () => ({kind: 'detached', pid: 4242})});
  const r = loopCommand(ctx(wt), {sub: 'run', name: 'p1', policy, host});
  assert.equal(r.state, 'finished');
  assert.match(r.output, /loop started/, 'the loop process writes its started marker');
  assert.match(r.output, /task 1: passed/);
  assert.match(r.output, /task 2: passed/);
  assert.deepEqual(calls.filed.map(x => x.task), [1, 2]);
  assert.deepEqual(calls.launch.map(x => x.task), [1, 2]);
  assert.equal(calls.notify.length, 1);
  assert.match(calls.notify[0], /finished/);
  const saved = record(wt);
  assert.equal(saved.state, 'finished');
  assert.equal(saved.host.kind, 'detached');
  // A finished record is not run again.
  const again = loopCommand(ctx(wt), {sub: 'run', name: 'p1', policy, host});
  assert.equal(again.state, 'finished'); assert.match(again.output, /nothing is run/);
  assert.equal(calls.launch.length, 2, 'no worker is started for the finished run');
}));

test('`loop stop` ends the host and records the stop, so nothing goes on from the record', () => inRepo(repo => {
  const wt = ready(repo), x = ctx(wt);
  store(wt, saved());
  const asked = [];
  const r = loopCommand(x, {sub: 'stop', name: 'p1', stopHost: o => { asked.push(o); return {ok: true, did: true}; }});
  assert.equal(asked.length, 1); assert.equal(asked[0].host.id, 't1');
  assert.match(r.output, /stopped/);
  const rec = record(wt);
  assert.equal(rec.state, 'blocked'); assert.equal(rec.blocker.kind, 'stopped'); assert.equal(rec.notified, true);
  assert.match(rec.blocker.why, /stopped by a govkit command/);
  const idle = loopCommand(x, {sub: 'stop', name: 'p1', stopHost: () => ({ok: true, did: true})});
  assert.match(idle.output, /is blocked already/);
}));

test('`status` renders a ## Loop section from the record, with the state, the current task and attempt, and how many tasks passed', () => inRepo(repo => {
  const wt = ready(repo);
  const {l} = fake({'terminal ls --all --json': {out: [{id: 't1', name: 'loop · p1'}]}}), x = ctx(wt, {launcher: l});
  store(wt, saved());
  const out = status(x).output;
  assert.match(out, /## Loop/);
  const line = out.split('\n').find(l => l.startsWith('- p1: running'));
  assert.ok(line, 'the loop line names the plan and its state');
  assert.match(line, /run loop-20261213000000/);
  assert.match(line, /1 of 2 tasks passed/);
  assert.match(line, /task 2 · attempt 1 on the executor profile/);
  assert.match(line, /host running/);
  // A blocked record shows its blocker and how to settle it.
  store(wt, saved({state: 'blocked', current: null, blocker: {kind: 'escalated-failure', task: 2, why: 'the failure stands on the executor profile'}}));
  const blocked = status(x).output.split('\n').find(l => l.startsWith('- p1: blocked'));
  assert.match(blocked, /stopped: the failure stands on the executor profile/);
  assert.match(blocked, /settle it: govkit next p1/);
}));

test('`next` prints the loop before the next command, and names the loop command when the remaining mechanical work is all eligible', () => inRepo(repo => {
  const wt = ready(repo), x = ctx(wt);
  store(wt, saved());
  const out = next(x, {name: 'p1'}).output;
  assert.match(out, /^next: execute for plan p1/m);
  assert.match(out, /- p1: running \(run loop-20261213000000\)/);
  // With no record, the eligible tasks themselves are named as the loop's work.
  rmSync(join(wt, '.govkit', 'hand', 'loop-p1.json'));
  assert.match(next(x, {name: 'p1'}).output, /in the mechanical loop: govkit loop start p1/);
}));

// ---- the loop and the rest of the change
test('`execute` names the loop for pending worker tasks, including non-cheap and Mechanical: ineligible ones', () => inRepo(repo => {
  const wt = reviewed(repo, NONCHEAP);
  assert.deepEqual(loopTasks(wt, 'p1').map(t => [t.n, t.profile]), [[1, 'high.reviewer'], [2, 'executor']]);
  const out = start(ctx(wt), {action: 'execute', ...P}).output;
  assert.match(out, /by the mechanical loop/);
  assert.match(out, /- Start it: govkit loop start p1/);
  assert.match(out, /govkit loop status p1/);
  assert.ok(!/govkit hand p1 --unit tasks/.test(out), 'no single hand is named for work the loop takes');
}));

test('`loop start` admits non-cheap profiles and Mechanical: ineligible tasks in its unified queue', () => inRepo(repo => {
  const wt = reviewed(repo, NONCHEAP);
  start(ctx(wt), {action: 'execute', ...P});
  assert.deepEqual(executionPolicy({repo: wt, name: 'p1'}).tasks().map(t => [t.n, t.profile]), [[1, 'high.reviewer'], [2, 'executor']]);
  const {policy, host} = engineOf();
  const r = loopCommand(ctx(wt), {sub: 'start', name: 'p1', policy, host, startHost: () => ({kind: 'terminal', id: 't1'})});
  assert.match(r.output, /started in a terminal \(t1\)/);
  assert.deepEqual(record(wt).tasks.map(t => t.n), [1, 2]);
}));

test('`outFor` reports a loop between its workers, and leaves a worker still out to the hand record', () => inRepo(repo => {
  const wt = ready(repo), x = ctx(wt);
  store(wt, saved({state: 'running', current: {task: 2, attempt: 1, profile: 'executor'}}));
  const out = outFor(x, {target: 'plan p1', action: 'execute'});
  assert.equal(out.length, 1); assert.match(out[0].id, /the loop loop-20261213000000/);
  assert.match(out[0].unit, /mechanical loop, task 2 in hand/);
  assert.equal(outFor(x, {target: 'plan p1', action: 'plan-review'}).length, 0, 'another action is not the loop\'s');
  // A loop whose worker is out is reported by that hand; waiting adds nothing here.
  store(wt, saved({state: 'waiting'}));
  assert.equal(outFor(x, {target: 'plan p1', action: 'execute'}).length, 0);
  store(wt, saved({state: 'finished'}));
  assert.equal(outFor(x, {target: 'plan p1', action: 'execute'}).length, 0, 'a finished loop is not out');
  // A route for the change is refused while the loop works, naming the loop.
  store(wt, saved({state: 'running'}));
  refused('worker-out', () => route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}));
}));

test('the end of a change stops the loop\'s terminal and records that it ended', () => inRepo(repo => {
  const wt = ready(repo), x = ctx(wt);
  store(wt, saved({state: 'launching', current: null}));
  const {l, calls} = fake({'terminal kill': {out: {}}});
  const r = endHands(ctx(wt, {launcher: l}), {name: 'p1'});
  assert.ok(r.ended.some(line => /stopped the loop loop-20261213000000/.test(line)), r.ended.join(' | '));
  assert.ok(calls().some(c => c[0] === 'terminal' && c[1] === 'kill' && c[2] === 't1'), 'the loop terminal is killed');
  const rec = record(wt);
  assert.equal(rec.state, 'blocked'); assert.equal(rec.notified, true);
  assert.equal(rec.blocker.why, 'the change ended');
}));

// ---- the loop's evidence is internal: one settled entry per task, and no round counted against the owner
function doneResult(wt, id, mark, routeLine = 'pending') {
  const skel = skeleton(packetOf(wt, id));
  const proof = /## Proof observed\n([\s\S]*?)(?=\n## |$)/.exec(skel)[1].trim();
  return fillText(skel, {outcome: 'done', summary: mark}).replace(/## Proof observed\n[\s\S]*?(?=\n## |$)/, `## Proof observed\n${proof}`)
    .replace(/^route: .*$/m, `route: ${routeLine}`);
}
test('two loop attempts leave one settled evidence entry each, their route delivered, and count no round since the owner\'s last answer', () => inRepo(repo => {
  const wt = ready(repo);
  const {l} = fake(), x = ctx(wt, {launcher: l});
  const evidence = join(drafts(wt), 'plan-ledger.evidence.md');
  const before = existsSync(evidence) ? readFileSync(evidence, 'utf8') : '';
  const rounds = before ? roundsSince(before).count : 0;
  for (const n of [1, 2]) {
    const r = hand(x, {...P, unit: 'tasks', loop: {run: 'loop-20261213000000', task: n, attempt: 1, profile: 'executor'}});
    // A worker that names a route in its entry must not make the loop's internal attempt a findings round.
    writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), doneResult(wt, r.id, `LOOP-MARK-${n}`, 'findings'));
    const got = handWait(x, {id: r.id});
    assert.equal(got.state, 'returned'); assert.equal(got.filed, false);
    assert.equal(fileLoopEvidence(x, {id: r.id}).filed, true);
  }
  const text = readFileSync(evidence, 'utf8'), entries = parseLedger(text).entries;
  assert.equal(entries.length, 2, 'one settled evidence entry for each task');
  assert.match(text, /LOOP-MARK-1/); assert.match(text, /LOOP-MARK-2/);
  assert.equal((text.match(/^task: 1$/gm) ?? []).length, 1);
  assert.equal((text.match(/^task: 2$/gm) ?? []).length, 1);
  assert.equal((text.match(/^route: delivered$/gm) ?? []).length, 2, 'the loop files each outcome: done entry as delivered');
  assert.ok(!/^route: findings$/m.test(text), 'the worker\'s own route is not the loop\'s');
  assert.equal(roundsSince(text).count, rounds, 'a loop attempt counts no round since the owner last answered');
}));

test('`status` prints a blocked worker\'s own findings under the loop line, so the planner can settle the stop from it', () => inRepo(repo => {
  const wt = ready(repo), x = ctx(wt);
  const finding = "- [open] task 2's Write list misses the file it had to edit · evidence: its result · touches: tasks";
  const text = entry(2).replace('## Findings\n\nnone', `## Findings\n\n${finding}`);
  store(wt, saved({state: 'blocked', current: null, notified: true,
    blocker: {kind: 'worker-blocked', task: 2, why: 'the worker reports a blocker', findings: text}}));
  const lines = loopLines(x, {name: 'p1'});
  assert.ok(lines.some(l => l.startsWith('- p1: blocked')), 'the loop line itself is still one line');
  const shown = lines.filter(l => l.includes('Write list misses the file'));
  assert.equal(shown.length, 1, 'the blocked worker\'s finding is printed');
  assert.match(shown[0], /^ {2}/, 'it is indented under the loop line, not printed as another loop');
  assert.match(lines[0], /stopped: the worker reports a blocker/);
  // A stop that carries no findings prints none.
  store(wt, saved({state: 'blocked', current: null, blocker: {kind: 'timeout', task: 2, why: 'the worker did not come back'}}));
  assert.equal(loopLines(x, {name: 'p1'}).length, 1, 'nothing is invented for a stop with no findings');
}));

test('`loop start` and `loop run` read one task queue: the committed ledger plus the draft evidence, never a second reading of the ledger', () => inRepo(repo => {
  const wt = ready(repo), ledger = join(wt, 'plans', 'p1', 'ledger.md');
  const committed = readFileSync(ledger, 'utf8');
  const answer = (number, outcome) => `entry: ${number}
kind: evidence
record: plan-ledger
plan: p1
action: execute
route: pending
date: 2026-12-13
session: s1
base: abc1234
summary: task 1 is ${outcome}
task: 1
outcome: ${outcome}
worker: w1

## Done

edited 1

## Proof observed

passed

## Findings

none`;
  // Task 1's lettered answer is committed on the change branch, so it is delivered work and leaves the queue.
  writeFileSync(ledger, `${committed}\n\n---\n\n${answer(9, 'done')}`);
  git(wt, 'add', 'plans/p1/ledger.md'); git(wt, 'commit', '-q', '-m', 'evidence: task 1');
  assert.deepEqual(loopTasks(wt, 'p1').map(t => t.n), [2], 'the delivered task is not queued');
  // An uncommitted edit of the ledger file is not an answer: both selectors still read the committed ledger, so they never disagree.
  writeFileSync(ledger, `${readFileSync(ledger, 'utf8')}\n\n---\n\n${answer(10, 'partly done')}`);
  assert.deepEqual(loopTasks(wt, 'p1').map(t => t.n), [2], 'the uncommitted ledger edit is not read as a reopened task');
  assert.deepEqual(executionPolicy({repo: wt, name: 'p1'}).tasks().map(t => t.n), [2], '`loop run` reads the queue `loop start` was given');
  loopCommand(ctx(wt), {sub: 'start', name: 'p1', policy: executionPolicy({repo: wt, name: 'p1'}), host: engineOf().host, startHost: () => ({kind: 'detached', pid: 4242})});
  assert.deepEqual(record(wt).tasks.map(t => t.n), [2], 'the record holds the queue the run process reads back');
  // The answer the run does follow is the one drafted in this round: a drafted done entry takes its task out of both queues.
  writeFileSync(ledger, committed);
  draftEvidenceOf(wt, 1, 'done');
  assert.deepEqual(loopTasks(wt, 'p1').map(t => t.n), [2], 'the drafted answer is read by the start\'s selector');
  assert.deepEqual(executionPolicy({repo: wt, name: 'p1'}).tasks().map(t => t.n), [2], 'and by the run\'s');
}));

// ---- pure loop CLI formatting and policy decisions over plain records and tasks.
test('pure: loop file names, limits, states and notify text are fixed by loop-core', () => {
  assert.equal(loopFile('p1'), 'loop-p1.json');
  assert.match(loopPath('/repo', 'p1'), /\.govkit\/hand\/loop-p1\.json$/);
  assert.deepEqual(DEFAULT_LIMITS, {wait: 3600, proof: 120});
  assert.deepEqual(LOOP_STATES, ['launching', 'running', 'waiting', 'finished', 'blocked', 'unknown']);
  assert.equal(notifyText({state: 'finished', plan: 'p1', tasks: [{state: 'passed'}, {state: 'passed'}]}), 'The loop of p1 finished: 2 of 2 tasks passed. Run govkit next p1 to go on.');
  assert.equal(notifyText({state: 'blocked', plan: 'p1', blocker: {why: 'a blocker stands'}}), 'The loop of p1 stopped: a blocker stands. Run govkit next p1 to settle it.');
});


test('passing loop evidence clears earlier execution rounds before the next task', () => {
  const e = (n, task, route, outcome, summary) => `entry: ${n}\nkind: evidence\nrecord: plan-ledger\nplan: p1\naction: execute\nroute: ${route}\ndate: 2026-12-18\nsession: s\nauthority: none needed\nbase: abc\nsummary: ${summary}\ntask: ${task}\noutcome: ${outcome}\n\n## Findings\nnone\n`;
  const text = ['# Plan ledger: p1', e(1, 1, 'blocked', 'blocked', 'first'), e(2, 1, 'blocked', 'blocked', 'second'), e(3, 1, 'pending', 'done', 'passed'), e(4, 2, 'blocked', 'blocked', 'next')].join('\n\n---\n\n');
  assert.deepEqual(roundsSince(text), {count: 1, entries: [4]});
});

// ---- Task 2: prior ended loop terminal cleanup and dead-loop idle fence clearing
function fakeTerminalCli(repo, {ls = [], capture = {status: 0, out: ''}, kill = {status: 0, out: '{}'}, inspect = {status: 0, out: JSON.stringify({Status: 'idle'})}, archive = {status: 0, out: '{}'}, stop = {status: 0, out: '{}'}} = {}) {
  const log = join(repo, '.govkit', 'fake-cli.jsonl');
  const script = join(repo, '.govkit', 'fake-paseo.mjs');
  mkdirSync(join(repo, '.govkit'), {recursive: true});
  writeFileSync(log, '');
  const resp = {ls, capture, kill, inspect, archive, stop};
  writeFileSync(script, `#!/usr/bin/env node
import {appendFileSync} from 'node:fs';
const args = process.argv.slice(2);
appendFileSync(${JSON.stringify(log)}, JSON.stringify(args) + '\\n');
const R = ${JSON.stringify(resp)};
const send = r => { if (r.out) process.stdout.write(r.out); if (r.err) process.stderr.write(r.err); process.exit(r.status ?? 0); };
if (args[0] === 'terminal' && args[1] === 'ls') send({status: 0, out: JSON.stringify(R.ls)});
if (args[0] === 'terminal' && args[1] === 'capture') send(R.capture);
if (args[0] === 'terminal' && args[1] === 'kill') send(R.kill);
if (args[0] === 'inspect') send(R.inspect);
if (args[0] === 'archive') send(R.archive);
if (args[0] === 'stop') send(R.stop);
process.exit(0);
`, {mode: 0o755});
  const calls = () => readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
  return {launcher: {kind: 'paseo', cli: script}, calls};
}

test('prior ended loop terminal is cleaned after preserving readable output, and kept open when preservation fails', () => inRepo(repo => {
  const wt = ready(repo);
  store(wt, saved({state: 'finished', run: 'loop-old', host: {kind: 'terminal', id: 'term-old', pid: null, at: '2026-12-13T00:00:00.000Z', why: null}}));
  const okCli = fakeTerminalCli(wt, {
    ls: [{id: 'term-old', name: 'loop p1'}],
    capture: {status: 0, out: JSON.stringify({output: 'PRIOR-LOOP-OUTPUT-123'})},
    kill: {status: 0, out: '{}'},
  });
  loopCommand(ctx(wt, {launcher: okCli.launcher}), {sub: 'start', name: 'p1', policy: executionPolicy({repo: wt, name: 'p1'}), host: engineOf().host, startHost: () => ({kind: 'detached', pid: 4242})});
  assert.ok(okCli.calls().some(a => a[0] === 'terminal' && a[1] === 'kill' && a[2] === 'term-old'), 'ended prior terminal is killed after preservation');
  const logFile = join(wt, '.govkit', 'hand', 'loop-logs', 'p1-loop-old.log');
  assert.equal(existsSync(logFile), true, 'preserved log file exists');
  assert.equal(readFileSync(logFile, 'utf8'), 'PRIOR-LOOP-OUTPUT-123', 'preserved output is readable after disposal');

  // When capture fails, the prior terminal is kept open (no kill).
  store(wt, saved({state: 'blocked', run: 'loop-failcap', host: {kind: 'terminal', id: 'term-keep', pid: null, at: '2026-12-13T00:00:00.000Z', why: null}}));
  const failCli = fakeTerminalCli(wt, {
    ls: [{id: 'term-keep', name: 'loop p1'}],
    capture: {status: 1, err: 'capture unavailable'},
    kill: {status: 0, out: '{}'},
  });
  loopCommand(ctx(wt, {launcher: failCli.launcher}), {sub: 'start', name: 'p1', policy: executionPolicy({repo: wt, name: 'p1'}), host: engineOf().host, startHost: () => ({kind: 'detached', pid: 4243})});
  assert.equal(failCli.calls().some(a => a[0] === 'terminal' && a[1] === 'kill' && a[2] === 'term-keep'), false, 'terminal is kept open when capture fails');
}));

test('`loop stop` clears a dead-loop idle hand fence on confirmed close and admits a new loop, while retaining it on failed close', () => inRepo(repo => {
  const wt = ready(repo);
  const runId = 'loop-20261213000000';
  const handId = 'tasks-20261213000000';
  const handDir = join(wt, '.govkit', 'hand', handId);
  mkdirSync(handDir, {recursive: true});
  writeFileSync(join(handDir, 'hand.json'), JSON.stringify({
    id: handId, owner: 'loop', loop: {run: runId}, target: 'p1', unit: 'tasks 1', state: 'running', ref: 'sess-1', unresolved: true,
  }, null, 2) + '\n');
  store(wt, saved({run: runId, state: 'running', host: {kind: 'detached', pid: 99999999}}));

  // Failed close retains the unresolved fence.
  const refuseClose = fakeTerminalCli(wt, {
    inspect: {status: 0, out: JSON.stringify({Status: 'idle'})},
    archive: {status: 1, err: 'cannot archive'},
    stop: {status: 0, out: '{}'},
  });
  const r1 = loopCommand(ctx(wt, {launcher: refuseClose.launcher}), {
    sub: 'stop', name: 'p1',
    stopHost: () => ({ok: false, hostStopped: true, unresolved: [{id: handId, ref: 'sess-1', state: 'idle', detail: 'idle'}], why: 'unresolved'}),
  });
  assert.equal(r1.state, 'unresolved', 'failed close retains unresolved state');
  assert.equal(JSON.parse(readFileSync(join(handDir, 'hand.json'), 'utf8')).unresolved, true, 'hand fence remains unresolved');

  // Re-arm loop and succeed on close: fence clears and a new loop start is admitted.
  store(wt, saved({run: runId, state: 'running', host: {kind: 'detached', pid: 99999999}}));
  const okClose = fakeTerminalCli(wt, {
    inspect: {status: 0, out: JSON.stringify({Status: 'idle'})},
    archive: {status: 0, out: '{}'},
    stop: {status: 0, out: '{}'},
  });
  const r2 = loopCommand(ctx(wt, {launcher: okClose.launcher}), {
    sub: 'stop', name: 'p1',
    stopHost: () => ({ok: false, hostStopped: true, unresolved: [{id: handId, ref: 'sess-1', state: 'idle', detail: 'idle'}], why: 'unresolved'}),
  });
  assert.equal(r2.state, 'blocked', 'confirmed close clears unresolved state');
  const cleared = JSON.parse(readFileSync(join(handDir, 'hand.json'), 'utf8'));
  assert.equal(cleared.unresolved, false, 'hand fence cleared');
  assert.equal(cleared.closed, true, 'hand marked closed');
  const started = loopCommand(ctx(wt, {launcher: okClose.launcher}), {
    sub: 'start', name: 'p1', policy: executionPolicy({repo: wt, name: 'p1'}), host: engineOf().host, startHost: () => ({kind: 'detached', pid: 4244}),
  });
  assert.equal(started.state, 'running', 'new loop start is admitted after fence cleared');
}));


test('both status commands show recent progress and the active pause', () => inRepo(repo => {
  const wt = ready(repo), x = ctx(wt), state = saved({pause: {task: 2, attempt: 1, why: 'permission needed'}});
  store(wt, state);
  const dir = join(wt, '.govkit', 'hand', 'loop-logs');
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, `p1-${state.run}.log`), Array.from({length: 30}, (_, i) => `progress ${i}`).join('\n') + '\n');
  for (const output of [loopCommand(x, {sub: 'status', name: 'p1'}).output, status(x).output]) {
    assert.match(output, /permission needed/);
    assert.match(output, /progress 29/);
    assert.doesNotMatch(output, /progress 0\b/);
  }
}));
