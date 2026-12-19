// The execution loop with none of its outside world stubbed: the real execution policy, the real execution host (real snapshots and a real
// comparison of the worktree), the real file store and a real hand-over to a fake `paseo` CLI, over a committed two-task plan whose Write targets
// are folders. It drives one failed-proof escalation of the first task and a second task whose start must not be stopped by the first task's own
// uncommitted edit, and it interleaves routine worker checks and reads the loop's worker sessions as closed once filed. The unit tests stub
// `snapshot`/`changed` to null, so nothing else proves these pieces fit together.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {start, handCheck, loopCommand} from '../../govkit/bin/lib/action.mjs';
import {engine, progress, recover, executionPolicy, executionHost} from '../../govkit/bin/lib/loop.mjs';
import {fileStore} from '../../govkit/bin/lib/loop-host.mjs';
import {inRepo, ctx, planned, passReview, P, drafts, packetOf, handJson, skeleton, fillText, fake, cleanup, HPLAN} from './hand-shared.mjs';

after(cleanup);

// Two eligible tasks, each writing one file inside a subdirectory of its own, so a Write target and the path a worker edits both carry a folder
// component and the loop and the hand-over checks compare the same paths.
const FOLDER_TASK = (n, title, folder, file, mark) => `### ${n}. ${title}

Realizes: Notes can be searched

Write: \`${folder}/${file}\`

Read: \`README.md\`

Mechanical: eligible

- ${n}.1 \`new: ${folder}/${file}\`: ${mark}
Proof: \`test -f ${folder}/${file}\` shows the file is there
Where: a worker
Profile: executor: a mechanical edit a command proves
`;
const PLAN_TEXT = HPLAN().replace(/## Tasks[\s\S]*$/, `## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${FOLDER_TASK(1, 'Add notes', 'notes', 'a.txt', 'INTEGRATION-ONE')}
${FOLDER_TASK(2, 'Add docs', 'docs', 'b.txt', 'INTEGRATION-TWO')}`);

// The result a worker would write for the hand it was given: every section answered, and the pinned proof fields returned as the packet gave them.
function doneResult(wt, id, mark) {
  const skel = skeleton(packetOf(wt, id));
  const proof = /## Proof observed\n([\s\S]*?)(?=\n## |$)/.exec(skel)[1].trim();
  return fillText(skel, {outcome: 'done', summary: mark}).replace(/## Proof observed\n[\s\S]*?(?=\n## |$)/, `## Proof observed\n${proof}`);
}

test('the real execution loop runs a retried task and a following task over subdirectory Write targets, with routine worker checks interleaved', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, PLAN_TEXT); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  // The fake host CLI answers every question the hand-over and the worker check ask; the loop's hands are launched through it as real ones.
  const {l, calls} = fake({wait: {out: {status: 'idle', message: 'the worker is idle'}}, archive: {out: {}}});
  const x = ctx(wt, {launcher: l});
  const base = executionPolicy({repo: wt, name: 'p1', ctx: x});
  let wakes = 0; const policy = {...base, notify: () => { wakes++; return {ok: true}; }};
  const host = executionHost({repo: wt, ctx: x});
  const loop = engine({plan: 'p1', policy, host, store: fileStore(wt, 'p1'), repo: wt});
  const file = join(wt, '.govkit', 'hand', 'loop-p1.json');
  const handIdOf = n => loop.state.tasks.find(t => t.n === n).attempts.at(-1).hand;

  // ---- task 1, attempt 1: the worker returns a valid result but writes nothing, so the task's own proof fails and a stronger worker is selected.
  assert.equal(progress(loop).action, 'dispatched');
  const first = handIdOf(1);
  assert.ok(first, 'the first attempt is a real hand-over');
  // A routine worker check in the middle of a loop attempt leaves the loop's own hand alone: no line, no filing, no timer.
  assert.equal(handCheck(x, {name: 'p1'}).output, '', 'a routine check says nothing about a loop-owned hand');
  assert.ok(!calls().some(c => c[0] === 'heartbeat' || c[0] === 'schedule'), 'no planner timer is set for a loop worker');
  writeFileSync(join(wt, '.govkit', 'hand', first, 'result.md'), doneResult(wt, first, 'INTEGRATION-FIRST-TRY'));
  const failed = progress(loop);
  assert.equal(failed.action, 'escalate', 'an executor proof failure escalates directly');
  assert.equal(loop.state.blocker, null, 'a failed proof is not a blocker');

  // ---- task 1, attempt 2: the worker writes the task's own file and the proof passes.
  assert.equal(progress(loop).action, 'dispatched');
  const second = handIdOf(1);
  assert.notEqual(second, first, 'the retry is a fresh hand-over');
  assert.equal(handCheck(x, {name: 'p1'}).output, '');
  mkdirSync(join(wt, 'notes'), {recursive: true});
  writeFileSync(join(wt, 'notes', 'a.txt'), 'the notes file\n');
  writeFileSync(join(wt, '.govkit', 'hand', second, 'result.md'), doneResult(wt, second, 'INTEGRATION-SECOND-TRY'));
  const accepted = progress(loop);
  assert.equal(accepted.action, 'accepted', 'the real proof passes against the real worktree');
  assert.equal(handJson(wt, second).closed, true, 'the finished loop worker session is closed once filed');

  // ---- task 2: the first task's uncommitted edit is this run's own work, so the second start is not stopped as a dirty workspace.
  const next = progress(loop);
  assert.equal(next.action, 'dispatched', 'the task after a passing one still starts');
  assert.equal(loop.state.blocker, null, 'no spurious dirty-workspace stop on the run\'s own work');
  const third = handIdOf(2);
  assert.equal(handCheck(x, {name: 'p1'}).output, '');
  mkdirSync(join(wt, 'docs'), {recursive: true});
  writeFileSync(join(wt, 'docs', 'b.txt'), 'the docs file\n');
  writeFileSync(join(wt, '.govkit', 'hand', third, 'result.md'), doneResult(wt, third, 'INTEGRATION-THIRD'));
  assert.equal(progress(loop).action, 'accepted');
  assert.equal(handJson(wt, third).closed, true, 'the second loop worker session is closed when filed');
  assert.equal(progress(loop).action, 'finished');

  // ---- the run is what the record says, and every worker it made is closed once.
  assert.equal(loop.state.state, 'finished');
  assert.deepEqual(loop.state.tasks.map(t => t.state), ['passed', 'passed']);
  assert.deepEqual(loop.state.tasks[0].attempts.map(a => a.verdict), ['failed', 'passed'], 'the retry is recorded as a second attempt');
  assert.ok(!['dirty-workspace', 'out-of-scope'].includes(loop.state.blocker?.kind), 'no boundary stop was taken');
  const saved = JSON.parse(readFileSync(file, 'utf8'));
  assert.equal(saved.state, 'finished', 'the real file store holds the finished run');
  assert.equal(handCheck(x, {name: 'p1'}).output, '', 'a loop hand is never taken in by a routine check');
  const archived = calls().filter(c => c[0] === 'archive').map(c => c[1]);
  const refs = [first, second, third].map(id => handJson(wt, id).ref);
  assert.deepEqual(archived.sort(), refs.sort(), 'all three loop workers were closed (failed attempt and two filed passes)');
  assert.ok(!calls().some(c => c[0] === 'heartbeat' || c[0] === 'schedule'), 'no worker check was hijacked into a planner timer');
  assert.match(readFileSync(join(drafts(wt), 'plan-ledger.evidence.md'), 'utf8'), /INTEGRATION-THIRD/);
  assert.equal(wakes, 1, 'the planner is woken once, at the finished boundary');
}));

test('a recovered unfiled return without a baseline stops before filing or starting the next task', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, PLAN_TEXT); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l, calls} = fake({wait: {out: {status: 'idle', message: 'the worker is idle'}}, archive: {out: {}}});
  const x = ctx(wt, {launcher: l});
  const policy = {...executionPolicy({repo: wt, name: 'p1', ctx: x}), notify: () => ({ok: true})};
  const loop = engine({plan: 'p1', policy, host: executionHost({repo: wt, ctx: x}), store: fileStore(wt, 'p1'), repo: wt});
  assert.equal(progress(loop).action, 'dispatched');
  const id = loop.state.tasks[0].attempts[0].hand;
  mkdirSync(join(wt, 'notes'), {recursive: true});
  writeFileSync(join(wt, 'notes', 'a.txt'), 'unverifiable edit\n');
  const text = doneResult(wt, id, 'UNVERIFIABLE');
  loop.state.baseline = null;
  loop.state.tasks[0].attempts[0].baseline = null;
  recover(loop, [{id, owner: 'loop', state: 'returned', awaitingFiling: true,
    loop: {run: loop.state.run, task: 1, attempt: 1, profile: 'executor'}, result: {text}}]);
  assert.equal(progress(loop).blocker.kind, 'no-baseline');
  assert.equal(loop.state.tasks[0].state === 'passed', false);
  assert.equal(loop.state.tasks[1].attempts.length, 0);
  assert.equal(handJson(wt, id).filed === true, false);
  assert.equal(calls().filter(c => c[0] === 'archive').length, 0);
}));

const YIELD_TASK_TWO = `### 2. Check the notes wording

Realizes: Notes can be searched

Write: \`notes/b.md\`

Read: \`README.md\`

Mechanical: ineligible: it needs judgment about the wording

- 2.1 \`new: notes/b.md\`: the planner checks the wording
Proof: \`test -f notes/b.md\` shows the file is there
Where: here: check the notes wording
`;
const YIELD_PLAN = HPLAN().replace(/## Tasks[\s\S]*$/, `## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${FOLDER_TASK(1, 'Add notes', 'notes', 'a.txt', 'INTEGRATION-YIELD-ONE').replace('Mechanical: eligible', 'Mechanical: ineligible: it needs judgment').replace('Profile: executor: a mechanical edit a command proves', 'Profile: strong-executor: the wording is judged')}
${YIELD_TASK_TWO}`);

test('the real execution loop runs one non-cheap worker task, then yields at Where: here with one planner wake', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, YIELD_PLAN); passReview(wt);
  const shown = start(ctx(wt), {action: 'execute', ...P}).output;
  assert.match(shown, /govkit loop start p1/, 'the pending worker task goes through loop start');
  const {l} = fake({wait: {out: {status: 'idle', message: 'the worker is idle'}}, archive: {out: {}}});
  const x = ctx(wt, {launcher: l}), base = executionPolicy({repo: wt, name: 'p1', ctx: x});
  let wakes = 0; const policy = {...base, notify: () => { wakes++; return {ok: true}; }};
  assert.deepEqual(policy.tasks().map(t => [t.n, t.profile]), [[1, 'strong-executor']], 'the loop queues only the worker before the yield');
  const loop = engine({plan: 'p1', policy, host: executionHost({repo: wt, ctx: x}), store: fileStore(wt, 'p1'), repo: wt});
  assert.equal(progress(loop).action, 'dispatched');
  const first = loop.state.tasks[0].attempts.at(-1).hand;
  mkdirSync(join(wt, 'notes'), {recursive: true});
  writeFileSync(join(wt, 'notes', 'a.txt'), 'the notes file\n');
  writeFileSync(join(wt, '.govkit', 'hand', first, 'result.md'), doneResult(wt, first, 'INTEGRATION-YIELD-RESULT'));
  const boundary = progress(loop);
  assert.equal(boundary.action, 'blocked');
  assert.equal(boundary.blocker.kind, 'where-here');
  assert.equal(boundary.blocker.task, 2);
  assert.equal(loop.state.state, 'blocked');
  assert.equal(wakes, 1, 'the planner is woken once at the yield boundary');
  progress(loop);
  assert.equal(wakes, 1, 'further steps do not wake it again');
}));


test('the loop writes progress before each worker returns and wakes only at the boundary', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, PLAN_TEXT); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l} = fake({wait: {out: {status: 'idle'}}, archive: {out: {}}});
  const x = ctx(wt, {launcher: l});
  let wakes = 0;
  const policy = {...executionPolicy({repo: wt, name: 'p1', ctx: x}), notify: () => { wakes++; return {ok: true}; }};
  const host = executionHost({repo: wt, ctx: x}), result = host.result;
  host.result = (loop, req) => {
    const live = loopCommand(x, {sub: 'status', name: 'p1'}).output;
    assert.match(live, new RegExp(`task ${req.task}: attempt 1 started`));
    assert.equal(wakes, 0);
    const folder = req.task === 1 ? 'notes' : 'docs';
    const file = req.task === 1 ? 'a.txt' : 'b.txt';
    mkdirSync(join(wt, folder), {recursive: true});
    writeFileSync(join(wt, folder, file), 'done\n');
    writeFileSync(join(wt, '.govkit', 'hand', req.hand, 'result.md'), doneResult(wt, req.hand, 'LIVE'));
    return result(loop, req);
  };
  loopCommand(x, {sub: 'start', name: 'p1', policy, host, startHost: () => ({kind: 'detached', pid: 4242})});
  assert.equal(loopCommand(x, {sub: 'run', name: 'p1', policy, host}).state, 'finished');
  assert.equal(wakes, 1);
}));
