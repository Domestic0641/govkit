// The hand-over half of the serial execution loop: the minimal packet of an eligible task, the loop-owned hand identity (no planner notice or
// timer, its result returned to the loop, filing gated behind the loop), and the single escalation step from executor to strong-executor. Unit tests on the
// packet and the identity, and one scratch-repository hand with a fake `paseo` for the loop-owned take-in; no session is started.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync, writeFileSync, mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {Refusal, start, route, sha1, ensureExcluded} from '../../govkit/bin/lib/action.mjs';
import {engine, memoryStore, emptyLoop, runLoop, taskRec, executionPolicy, recover, readLoopHands, acceptedExtraFilesOf, resumePausedScopeMiss} from '../../govkit/bin/lib/loop.mjs';
import {decideAttempt, failureSignature, writeBoundary, dirtyBlocker, authorizedPaths, validate, notifyText, evaluateLoopOutside} from '../../govkit/bin/lib/loop-core.mjs';
import {loopPacket, loopIdentity, isLoopHand, LOOP_MAX} from '../../govkit/bin/lib/hand-core.mjs';
import {pinnedProblem, retryProblem} from '../../govkit/bin/lib/hand.mjs';
import {escalateProfile} from '../../govkit/bin/lib/models-core.mjs';
import {hand, handWait, fileLoopEvidence, closeLoopTerminal} from '../../govkit/bin/lib/hand.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {roundsSince} from '../../govkit/bin/lib/finding-core.mjs';
import {parsePlan, assignmentOf, checkPlan} from '../../govkit/bin/lib/plan.mjs';
import {snapshotOf} from '../../govkit/bin/lib/deliver.mjs';
import {inRepo, ctx, planned, reviewed, passReview, P, drafts, packetOf, handJson, skeleton, fillText, fake, cleanup, refused, HPLAN} from '../govkit/hand-shared.mjs';
import {built} from '../govkit/fixtures.mjs';

after(cleanup);

// The result of a pinned eligible task, filled in as a worker would: every section answered, and the pinned proof fields returned exactly as the
// packet gave them (a plain fill of every section would replace them).
function doneResult(wt, id, mark) {
  const skel = skeleton(packetOf(wt, id));
  const proof = /## Proof observed\n([\s\S]*?)(?=\n## |$)/.exec(skel)[1].trim();
  return fillText(skel, {outcome: 'done', summary: mark}).replace(/## Proof observed\n[\s\S]*?(?=\n## |$)/, `## Proof observed\n${proof}`);
}

const ASSIGNMENT = {
  task: 4, title: 'Add search', write: ['search.txt'], read: ['README.md'], mechanical: 'eligible',
  proof: {command: 'test -f search.txt', expected: 'shows the file is there'}, actions: [],
};

test('the loop packet holds the task scope, its Write and Read files and its approved proof, and nothing of the plan, ledger or history', () => {
  const p = loopPacket(ASSIGNMENT, {steps: '4.1 `new: search.txt`: the search file is made'});
  for (const want of ['## Task 4. Add search', 'the search file is made', '- Command: `test -f search.txt`', '- Expected: shows the file is there',
    '- Write: search.txt', '- Read: README.md', '- Actions: none', 'Commit nothing in the change worktree.'])
    assert.ok(p.includes(want), `the packet holds ${want}`);
  for (const unwanted of ['Executive summary', 'How each scenario is shown', '## Result to fill', 'plan-ledger', 'conversation history:'])
    assert.ok(!p.includes(unwanted), `the packet omits ${unwanted}`);
  assert.ok(!p.includes('The previous attempt'), 'a first attempt carries no failure or diff');
});

test('a retrying or escalated loop packet carries the bounded failure output and the current diff, and cuts both', () => {
  const failure = 'E'.repeat(LOOP_MAX + 500), diff = 'D'.repeat(LOOP_MAX + 500);
  const p = loopPacket(ASSIGNMENT, {attempt: 2, failure, diff});
  assert.match(p, /## The previous attempt \(attempt 2\)/);
  assert.match(p, /The failure:/); assert.match(p, /The current diff:/);
  assert.ok(p.includes(`… (cut after ${LOOP_MAX} characters)`), 'both are cut at the bound');
  assert.ok(p.includes('E'.repeat(LOOP_MAX)) && p.includes('D'.repeat(LOOP_MAX)));
  assert.ok(!p.includes('E'.repeat(LOOP_MAX + 1)), 'no unbounded failure output');
});

test('a loop hand is identified by its run, task, attempt and any policy profile, and an unknown profile is refused', () => {
  assert.deepEqual(loopIdentity({run: 'r1', task: 3, attempt: 1, profile: 'executor', failure: 'x', diff: 'y'}),
    {run: 'r1', task: 3, attempt: 1, profile: 'executor', failure: 'x', diff: 'y'});
  assert.equal(loopIdentity({run: 'r1', task: 3, attempt: 2, profile: 'executor'}).attempt, 2);
  for (const profile of ['executor', 'strong-executor', 'low.planner', 'low.reviewer', 'medium.planner', 'medium.reviewer', 'high.planner', 'high.reviewer'])
    assert.equal(loopIdentity({run: 'r1', task: 3, attempt: 1, profile}).profile, profile);
  for (const bad of [{run: 'r1', task: 3, attempt: 1, profile: 'unknown-profile'}, {run: 'r1', task: 3, attempt: 1, profile: 'normal-planner'}, {run: 'r1', task: 3, attempt: 1},
    {run: 'r1', task: 0, attempt: 1, profile: 'executor'}, {run: '', task: 3, attempt: 1, profile: 'executor'}, {task: 3, attempt: 1, profile: 'executor'}])
    assert.throws(() => loopIdentity(bad), e => e instanceof Refusal && e.message.startsWith('bad-loop-hand ('), JSON.stringify(bad));
});

test('escalation is one step from executor to strong-executor and no further', () => {
  assert.equal(escalateProfile('executor'), 'strong-executor');
  for (const profile of ['strong-executor', 'low.planner', 'low.reviewer', 'medium.planner', 'medium.reviewer', 'high.planner', 'high.reviewer', 'unknown', undefined])
    assert.equal(escalateProfile(profile), null, `${profile} does not escalate`);
});

// ---- a loop-owned hand on a scratch repository: its result returns to the loop, and only the loop's own filing appends the evidence
const ATASK1 = `### 1. Add search

Realizes: Notes can be searched

Write: \`search.txt\`

Read: \`README.md\`

Mechanical: eligible

- 1.1 \`new: search.txt\`: TASK-ONE-MARK
Proof: \`test -f search.txt\` shows the file is there
Where: a worker
Profile: executor: a mechanical edit a command proves
`;
const ATASK2 = `### 2. Do more

Realizes: Decisions

Write: \`README.md\`

Read: \`capabilities/notes.md\`

Mechanical: ineligible: it needs judgment about the wording

- 2.1 \`README.md\`: TASK-TWO-MARK
Proof: \`test -f README.md\` shows the file is there
Where: a worker
Profile: executor: a mechanical edit
`;
const PLAN_TEXT = HPLAN().replace(/## Tasks[\s\S]*$/, `## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${ATASK1}
${ATASK2}`);
// Planned, reviewed and execute started: one cached snapshot per plan text, copied per case.
function buildReady(repo, text) { const wt = reviewed(repo, text); start(ctx(wt), {action: 'execute', ...P}); return wt; }
const ready = (repo, text = PLAN_TEXT) => built(repo, buildReady, text);

test('a loop-owned hand sets no planner notice or timer, its packet is minimal, and its valid result returns to the loop unfiled', () => inRepo(repo => {
  const wt = ready(repo);
  const {l, calls} = fake(), x = ctx(wt, {launcher: l});
  const r = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  const h = handJson(wt, r.id);
  assert.equal(h.owner, 'loop'); assert.deepEqual(h.loop, {run: 'r1', task: 1, attempt: 1, profile: 'executor'});
  assert.equal(h.profile, 'executor');
  assert.equal(h.notice, undefined, 'no planner notice'); assert.equal(h.wakeups, undefined, 'no planner timer');
  assert.ok(!calls().some(c => c[0] === 'heartbeat' || c[0] === 'schedule'), 'the host is asked for no timer');
  const p = packetOf(wt, r.id);
  assert.ok(p.includes('TASK-ONE-MARK') && !p.includes('TASK-TWO-MARK'), 'the packet carries its own task only');
  // The result is taken and validated, but the evidence draft is left alone.
  writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), doneResult(wt, r.id, 'LOOP-EVIDENCE-MARK'));
  const got = handWait(x, {id: r.id});
  assert.equal(got.state, 'returned'); assert.equal(got.filed, false);
  const after = handJson(wt, r.id);
  assert.equal(after.passed, true); assert.equal(after.awaitingFiling, true);
  const evidence = join(drafts(wt), 'plan-ledger.evidence.md');
  assert.ok(!existsSync(evidence) || !readFileSync(evidence, 'utf8').includes('LOOP-EVIDENCE-MARK'), 'the loop files nothing by itself');
  // The loop's own filing appends the one settled entry, and a second call writes nothing.
  const filed = fileLoopEvidence(x, {id: r.id});
  assert.equal(filed.filed, true);
  const text = readFileSync(evidence, 'utf8');
  assert.match(text, /LOOP-EVIDENCE-MARK/);
  assert.equal(handJson(wt, r.id).filed, true);
  const again = fileLoopEvidence(x, {id: r.id});
  assert.equal(again.filed, true); assert.match(again.output, /already filed/);
  assert.equal(readFileSync(evidence, 'utf8'), text, 'filing twice appends nothing twice');
}));

// Task 4: the loop's worker has finished its task, so filing the one settled entry closes its session and records that it was closed.
test('filing a loop-owned result closes the loop worker\'s session and marks it closed', () => inRepo(repo => {
  const wt = ready(repo);
  const {l, calls} = fake({archive: {out: {}}}), x = ctx(wt, {launcher: l});
  const r = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  const ref = handJson(wt, r.id).ref;
  writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), doneResult(wt, r.id, 'CLOSE-MARK'));
  assert.equal(handWait(x, {id: r.id}).state, 'returned');
  assert.equal(handJson(wt, r.id).closed, undefined, 'taking it in for the loop leaves the session open');
  assert.equal(calls().filter(c => c[0] === 'archive').length, 0, 'and closes nothing');
  const filed = fileLoopEvidence(x, {id: r.id});
  assert.equal(filed.filed, true); assert.match(filed.output, new RegExp(`session ${ref} closed`));
  assert.equal(handJson(wt, r.id).closed, true);
  assert.deepEqual(calls().filter(c => c[0] === 'archive').map(c => c[1]), [ref], 'the loop worker\'s session is closed once');
}));

test('a valid result is still only the loop\'s to file: another hand is not loop-owned and its filing is refused by the loop', () => inRepo(repo => {
  const wt = ready(repo);
  const {l} = fake(), x = ctx(wt, {launcher: l});
  const r = hand(x, {...P, unit: 'tasks', tasks: '1'});
  assert.equal(isLoopHand(handJson(wt, r.id)), false);
  writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), doneResult(wt, r.id, 'ORDINARY-MARK'));
  const ord = handWait(x, {id: r.id});
  assert.equal(ord.filed, true, 'an ordinary hand is filed by its own take-in');
  assert.throws(() => fileLoopEvidence(x, {id: r.id}), e => e instanceof Refusal && e.message.startsWith('not-loop-hand ('));
}));

// A cycle's filed evidence is part of the draft from then on: a later start of execute (a loop stop, a `--fresh` restart) makes the next cycle's
// skeleton without discarding it, and a later filing is appended to it rather than put in its place.
test('task evidence filed by the loop survives a later start of execute and a later filing, without loss or duplication', () => inRepo(repo => {
  const wt = ready(repo);
  const {l} = fake(), x = ctx(wt, {launcher: l}), evidence = join(drafts(wt), 'plan-ledger.evidence.md');
  const pieces = t => t.replace(/\n+$/, '').split('\n\n---\n\n');
  const fileTask = (run, mark) => {
    const r = hand(x, {...P, unit: 'tasks', loop: {run, task: 1, attempt: 1, profile: 'executor'}});
    writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), doneResult(wt, r.id, mark));
    assert.equal(handWait(x, {id: r.id}).state, 'returned');
    assert.equal(fileLoopEvidence(x, {id: r.id}).filed, true);
  };
  fileTask('r1', 'FIRST-EVIDENCE-MARK');
  assert.match(readFileSync(evidence, 'utf8'), /FIRST-EVIDENCE-MARK/);
  // A new execution cycle regenerates the draft: the filed entry is kept, and the fresh skeleton comes after it.
  start(ctx(wt), {action: 'execute', ...P, fresh: true});
  const restarted = readFileSync(evidence, 'utf8');
  assert.equal(restarted.match(/FIRST-EVIDENCE-MARK/g).length, 1, 'the filed entry is kept once');
  assert.equal(pieces(restarted).length, 2, 'the filed entry and one fresh skeleton');
  assert.match(pieces(restarted)[0], /FIRST-EVIDENCE-MARK/, 'the filed entry comes before the skeleton');
  // A later filing is appended to the kept entry, not put in its place.
  fileTask('r2', 'SECOND-EVIDENCE-MARK');
  const both = readFileSync(evidence, 'utf8');
  assert.equal(both.match(/FIRST-EVIDENCE-MARK/g).length, 1, 'the earlier entry is neither lost nor duplicated');
  assert.equal(both.match(/SECOND-EVIDENCE-MARK/g).length, 1);
  assert.ok(both.indexOf('FIRST-EVIDENCE-MARK') < both.indexOf('SECOND-EVIDENCE-MARK'), 'the earlier entry stays first');
  // The skeleton the restart put after the kept entry carries no result: filing drops it rather than leaving it between the filed entries,
  // where submission would read it as another unanswered entry and refuse the draft.
  const filed = parseLedger(both).entries;
  assert.equal(filed.length, 2, 'the two filed entries and no stray skeleton');
  for (const e of filed) assert.notEqual((e.header.find(h => h.key === 'summary')?.value ?? '').trim(), '', 'every entry left holds a result');
}));

// ---- real filing receipt: the engine drives the execution policy's own filing over the real draft store, through the scratch hand fixture.
const ETASK = (n, title, file, mark) => `### ${n}. ${title}

Realizes: Notes can be searched

Write: \`${file}\`

Read: \`README.md\`

Mechanical: eligible

- ${n}.1 \`new: ${file}\`: ${mark}
Proof: \`test -f ${file}\` shows the file is there
Where: a worker
Profile: executor: a mechanical edit a command proves
`;
const TWO_TEXT = HPLAN().replace(/## Tasks[\s\S]*$/, `## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${ETASK(1, 'Add search', 'search.txt', 'REAL-FILING-ONE')}
${ETASK(2, 'Add notes', 'notes.txt', 'REAL-FILING-TWO')}`);
// A fake host over the real hand-over: each launch makes the loop's own hand in the scratch repository and writes the worker's filled result; reading
// it back takes the hand exactly as the execution host does. The proof and the wake are fake; the filing and the draft are real.
function realHost(wt, x, taken = true) {
  const launches = [], calls = {launch: [], notify: [], sleep: 0};
  const host = {
    snapshot: () => ({ok: true}), usable: () => true, changed: () => [], dirty: () => [], diff: () => '',
    launch(loop, req) {
      const r = hand(x, {...P, unit: 'tasks', loop: {run: loop.run, task: req.task, attempt: req.attempt, profile: req.profile}});
      writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), doneResult(wt, r.id, `REAL-FILING-TASK-${req.task}`));
      launches.push({task: req.task, id: r.id});
      calls.launch.push({...req});
      return {ok: true, hand: r.id, ref: `ref-${req.task}`};
    },
    result(loop, req) {
      const id = launches.find(l => l.task === req.task)?.id;
      if (!taken) return {state: 'returned', text: readFileSync(join(wt, '.govkit', 'hand', id, 'result.md'), 'utf8'), hand: id, run: loop.run, task: req.task};
      const got = handWait(x, {id, timeout: 0});
      return {state: 'returned', text: got.text ?? readFileSync(join(wt, '.govkit', 'hand', id, 'result.md'), 'utf8'), hand: id, run: loop.run, task: req.task};
    },
    notify(loop, state, text) { calls.notify.push(text); return {ok: true}; },
    sleep() { calls.sleep += 1; },
  };
  return {host, launches, calls};
}
const realPolicy = (wt, x, over = {}) => ({...executionPolicy({repo: wt, name: 'p1', ctx: x}),
  proof: () => ({ok: true, verdict: 'passed', boundedOutput: 'the proof passed in the test', command: 'true'}),
  refreshCompletedProofs: () => ({ok: true}), ...over});

test('real filing receipt: two real filings each advance the loop and leave one identified evidence entry per task', () => inRepo(repo => {
  const wt = ready(repo, TWO_TEXT);
  const x = ctx(wt, {launcher: fake().l}), {host, launches, calls} = realHost(wt, x);
  const loop = engine({plan: 'p1', policy: realPolicy(wt, x), host, store: memoryStore()});
  const r = runLoop(loop);
  assert.equal(r.state, 'finished', 'a real filing receipt is accepted, so the run finishes');
  assert.deepEqual(launches.map(l => l.task), [1, 2], 'the second task is dispatched after the first filing');
  assert.deepEqual(loop.state.tasks.map(t => t.state), ['passed', 'passed']);
  assert.equal(calls.notify.length, 1);
  const evidence = join(drafts(wt), 'plan-ledger.evidence.md'), entries = parseLedger(readFileSync(evidence, 'utf8')).entries;
  assert.equal(entries.length, 2, 'one settled evidence entry for each task, and no duplicate');
  assert.deepEqual(entries.map(e => Number(e.header.find(h => h.key === 'task').value)), [1, 2]);
  assert.deepEqual(entries.map(e => e.header.find(h => h.key === 'summary').value), ['REAL-FILING-TASK-1', 'REAL-FILING-TASK-2']);
  // Replay: filing the same hand again is a success that writes nothing.
  const before = readFileSync(evidence, 'utf8');
  const replay = loop.policy.file(loop, taskRec(loop.state, 1), {hand: launches[0].id});
  assert.equal(replay.ok, true, 'an already-filed receipt is a success, not a failure');
  assert.equal(readFileSync(evidence, 'utf8'), before, 'replay adds no duplicate');
}));

test('real filing receipt: a real negative receipt blocks without filing or advancing, and says why it was refused', () => inRepo(repo => {
  const wt = ready(repo, TWO_TEXT);
  const x = ctx(wt, {launcher: fake().l}), {host, launches, calls} = realHost(wt, x, false);
  const loop = engine({plan: 'p1', policy: realPolicy(wt, x), host, store: memoryStore()});
  const r = runLoop(loop);
  assert.equal(r.state, 'blocked'); assert.equal(loop.state.blocker.kind, 'filing-failed');
  // The refusal is the hand's own reason (the hand has not returned), not the adapter failing to understand the receipt.
  assert.match(loop.state.blocker.why, /nothing is filed/, 'the receipt reason is carried, not a bare adapter failure');
  assert.match(loop.state.blocker.why, new RegExp(launches[0].id));
  assert.equal(launches.length, 1, 'nothing is dispatched after the refused filing');
  assert.deepEqual(loop.state.tasks.map(t => t.state), ['blocked', 'pending']);
  const evidence = join(drafts(wt), 'plan-ledger.evidence.md');
  assert.ok(!existsSync(evidence) || !readFileSync(evidence, 'utf8').includes('REAL-FILING-TASK-1'), 'the refused entry is not filed');
  // The receipt itself, read on the same fixture, carries its reason.
  const receipt = realPolicy(wt, x).file(loop, taskRec(loop.state, 1), {hand: launches[0].id});
  assert.equal(receipt.ok, false);
  assert.match(receipt.why, /nothing is filed/);
  assert.equal(calls.notify.length, 1);
}));

// A failed attempt is compared with the retry only while both pin the plan's terms at the same commit: a task revised and committed since is a
// fresh chain, and a hand pinned at this very commit whose terms drifted is still refused.
test('a task revised on a new commit after a failed attempt is handed again rather than refused by retry-boundary', () => inRepo(repo => {
  const wt = ready(repo);
  const {l} = fake(), x = ctx(wt, {launcher: l});
  const first = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  const result = doneResult(wt, first.id, 'FIRST-ATTEMPT').replace(/^outcome: done$/m, 'outcome: partly done');
  writeFileSync(join(wt, '.govkit', 'hand', first.id, 'result.md'), result);
  assert.equal(handWait(x, {id: first.id}).state, 'returned');
  assert.equal(handJson(wt, first.id).passed, false, 'the attempt did not pass');
  // The planner revises the task and commits it: the retry pins different terms at a new commit.
  const planPath = join(wt, 'plans', 'p1', 'plan.md');
  writeFileSync(planPath, readFileSync(planPath, 'utf8').replace('TASK-ONE-MARK', 'TASK-ONE-MARK-REVISED'));
  execFileSync('git', ['-C', wt, 'commit', '-q', '-am', 'planning: task 1 revised'], {stdio: 'ignore'});
  start(ctx(wt), {action: 'plan-review', ...P, fresh: true});
  const review = join(drafts(wt), 'plan-ledger.plan-review.md');
  writeFileSync(review, fillText(readFileSync(review, 'utf8')));
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  start(ctx(wt), {action: 'execute', ...P});
  const again = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 2, profile: 'strong-executor'}});
  assert.ok(again.id, 'the retry starts a fresh attempt chain');
}));

test('a failed attempt pinned at the same commit still refuses a retry whose pinned terms drifted', () => inRepo(repo => {
  const wt = ready(repo);
  const {l} = fake(), x = ctx(wt, {launcher: l});
  const first = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  writeFileSync(join(wt, '.govkit', 'hand', first.id, 'result.md'), doneResult(wt, first.id, 'FIRST-ATTEMPT').replace(/^outcome: done$/m, 'outcome: partly done'));
  assert.equal(handWait(x, {id: first.id}).state, 'returned');
  // The same hand-over read as pinned at the current commit while its pinned terms are the ones the plan no longer holds.
  const head = handJson(wt, first.id), id = 'tasks-20260101000000', dir = join(wt, '.govkit', 'hand', id);
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'hand.json'), JSON.stringify({...head, id, started: '2027-01-01T00:00:00.000Z', state: 'returned', taken: true, passed: false,
    assignment: {...head.assignment, taskSha1: 'the terms the plan no longer holds'}}, null, 2));
  refused('retry-boundary', () => hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 2, profile: 'strong-executor'}}), /taskSha1/);
}));

// A folder Write target reads the same on both sides of a hand-over: the return check and the retry check both accept a file under it, and both still
// refuse a path outside it. The plan is read straight from HEAD here, so the two checks are given their own pinned assignment without a review.
const FOLDER_PLAN = `# Plan: p1

## Tasks

### 1. Add notes

Realizes: Notes can be searched

Write: \`notes/\`

Read: \`README.md\`

Mechanical: eligible

- 1.1 \`new: notes/a.txt\`: the notes file is made

Proof: \`test -f notes/a.txt\` shows the notes file is there
Where: a worker
Profile: executor: a mechanical edit a command proves
`;
const pinnedReturn = () => `entry: 1
kind: evidence
record: plan-ledger
plan: p1
action: execute
route: pending
date: 2026-12-14
session: s1
base: abc1234
summary: notes

task: 1
outcome: done
worker: hand-1

## Proof observed

- Command: test -f notes/a.txt
- Expected: shows the notes file is there

## Findings

none
`;
test('coordination: write scope — an explicit folder passes planning and hand pinning, a child is allowed and a sibling refused by both the return and the retry check', () => inRepo(repo => {
  mkdirSync(join(repo, 'plans', 'p1'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'p1', 'plan.md'), FOLDER_PLAN);
  const folder = join(repo, '.govkit', 'hand', 'tasks-20260101000000');
  mkdirSync(folder, {recursive: true});
  ensureExcluded(repo);   // the hand folder is outside the comparison, as it is in a change's worktree
  execFileSync('git', ['-C', repo, 'add', '-A'], {stdio: 'ignore'});
  execFileSync('git', ['-C', repo, 'commit', '-q', '-m', 'plan'], {stdio: 'ignore'});
  const head = execFileSync('git', ['-C', repo, 'rev-parse', 'HEAD'], {encoding: 'utf8'}).trim();
  const task = parsePlan(FOLDER_PLAN).tasks[0], block = FOLDER_PLAN.slice(FOLDER_PLAN.indexOf('### 1.')).trimEnd();
  const terms = {...assignmentOf(task, {actions: task.actions}), taskSha1: sha1(block)};
  const before = snapshotOf(repo), assignment = {...terms, snapshot: before};
  const previous = {id: 'tasks-20260101000000', plan: 'p1', target: 'p1', unit: 'tasks', head, state: 'returned', passed: false,
    started: '2026-01-01T00:00:00.000Z', assignment};
  writeFileSync(join(folder, 'hand.json'), JSON.stringify(previous));
  mkdirSync(join(repo, 'notes'));
  writeFileSync(join(repo, 'notes', 'a.txt'), 'the notes file\n');
  // Planning accepts the same grant: the folder entry is a named subtree, so the step's child is inside it and is not refused as a tree.
  const planning = checkPlan(parsePlan(FOLDER_PLAN), {items: {}, format: 'atomic-1'}).filter(m => /^task 1: (Write|Read|step)/.test(m));
  assert.deepEqual(planning, [], 'the explicit folder grant passes planning');
  assert.deepEqual(assignment.write, ['notes/'], 'the grant is pinned literally, not widened into its files');
  // The return check: the edit under the folder is inside the task's Write list.
  assert.equal(pinnedProblem(repo, {plan: 'p1', head, assignment}, pinnedReturn()), null, 'a file under the folder is inside the Write list');
  // The retry check: the same edit is compared the same way with the state the earlier attempt pinned.
  assert.equal(retryProblem(repo, {label: 'p1'}, assignment, snapshotOf(repo)), null, 'the retry reads the folder the same way');
  // A path outside the folder is still outside, on both checks, including a name that only looks like it.
  writeFileSync(join(repo, 'loose.txt'), 'outside the task\n');
  mkdirSync(join(repo, 'notes2')); writeFileSync(join(repo, 'notes2', 'a.txt'), 'a sibling folder\n');
  assert.match(pinnedProblem(repo, {plan: 'p1', head, assignment}, pinnedReturn()).why, /outside the task's Write list/);
  assert.match(retryProblem(repo, {label: 'p1'}, assignment, snapshotOf(repo)), /outside task 1's Write list/);
}));

// ---- corrective regressions for the close after a filing (plan execution-loop-fixes, task 9): a close that an interrupted or refused filing
// never made is retried, a host that cannot close is reported rather than skipped, and neither retry appends the evidence again.

test('a close refused after the filing is retried by the next filing, and the evidence is not appended again', () => inRepo(repo => {
  const wt = ready(repo);
  const {l, calls, set} = fake({archive: {code: 1, err: 'the daemon refused the archive'}}), x = ctx(wt, {launcher: l});
  const r = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  const ref = handJson(wt, r.id).ref, evidence = join(drafts(wt), 'plan-ledger.evidence.md');
  writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), doneResult(wt, r.id, 'REFUSED-CLOSE-MARK'));
  assert.equal(handWait(x, {id: r.id}).state, 'returned');
  const first = fileLoopEvidence(x, {id: r.id});
  assert.equal(first.filed, true);
  assert.match(first.output, /was not closed: the daemon refused the archive/, 'the refused close is said, not swallowed');
  assert.equal(handJson(wt, r.id).filed, true);
  assert.equal(handJson(wt, r.id).closed, undefined, 'the session is still open');
  const filedOnce = readFileSync(evidence, 'utf8');
  // The host is there again: the same filing writes no second entry and finishes the close it did not make.
  set({archive: {out: {}}});
  const again = fileLoopEvidence(x, {id: r.id});
  assert.equal(again.filed, true);
  assert.match(again.output, new RegExp(`session ${ref} closed`), 'the interrupted close is retried by the later filing');
  assert.equal(handJson(wt, r.id).closed, true);
  assert.equal(readFileSync(evidence, 'utf8'), filedOnce, 'retrying the close files nothing again');
  assert.deepEqual(calls().filter(c => c[0] === 'archive').map(c => c[1]), [ref, ref], 'one refused close, then the close that worked');
}));

test('a filing on a host that cannot close a session says the worker was left open, and still files the entry once', () => inRepo(repo => {
  const wt = ready(repo);
  const {l} = fake(), x = ctx(wt, {launcher: l});
  const r = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  const ref = handJson(wt, r.id).ref;
  writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), doneResult(wt, r.id, 'NO-CLOSE-MARK'));
  assert.equal(handWait(x, {id: r.id}).state, 'returned');
  // A launcher whose adapter has no close at all, as a plain `cli` host is: the filing stands, and the open worker is reported.
  const filed = fileLoopEvidence(ctx(wt, {launcher: {kind: 'cli', cli: process.execPath}}), {id: r.id});
  assert.equal(filed.filed, true);
  assert.match(filed.output, new RegExp(`session ${ref}`));
  assert.match(filed.output, /cannot close a session/, 'the host that cannot close is named, not skipped silently');
  assert.match(readFileSync(join(drafts(wt), 'plan-ledger.evidence.md'), 'utf8'), /NO-CLOSE-MARK/);
  assert.equal(handJson(wt, r.id).filed, true);
  assert.equal(handJson(wt, r.id).closed, undefined);
}));

test('a recovered filed pass retries the close its filing never finished, without filing the entry again', () => inRepo(repo => {
  const wt = ready(repo);
  const {l, calls, set} = fake({archive: {code: 1, err: 'the daemon refused the archive'}}), x = ctx(wt, {launcher: l});
  const r = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  const ref = handJson(wt, r.id).ref, evidence = join(drafts(wt), 'plan-ledger.evidence.md');
  writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), doneResult(wt, r.id, 'RECOVERED-CLOSE-MARK'));
  assert.equal(handWait(x, {id: r.id}).state, 'returned');
  assert.equal(fileLoopEvidence(x, {id: r.id}).filed, true);
  assert.equal(handJson(wt, r.id).closed, undefined, 'the filing stands and its close did not happen');
  const before = readFileSync(evidence, 'utf8');
  // A loop restart reconciles the filed hand as a pass, and the close that was never made is finished there.
  set({archive: {out: {}}});
  const host = {snapshot: () => null, usable: () => false, changed: () => [], dirty: () => [], diff: () => '', notify: () => ({ok: true})};
  // The record the interrupted run left: its first task is out, and the hand it was given is the one filed above.
  const store = memoryStore(), saved = emptyLoop({plan: 'p1', run: 'r1', tasks: [{n: 1, write: ['search.txt']}], now: 1000});
  saved.started = true; saved.state = 'running'; store.save(saved);
  const loop = engine({plan: 'p1', run: 'r1', policy: realPolicy(wt, x), host, store, clock: () => 2000});
  const rec = recover(loop, readLoopHands(wt, 'r1'));
  assert.deepEqual(rec.passed, [1], 'the filed pass is never repeated');
  assert.equal(readFileSync(evidence, 'utf8'), before, 'recovery files nothing again');
  assert.equal(handJson(wt, r.id).closed, true, 'the close the filing never finished is retried on recovery');
  assert.deepEqual(calls().filter(c => c[0] === 'archive').map(c => c[1]), [ref, ref]);
}));

test('execute blocked route preserves passing route on code-verified loop task evidence and counts only blocked task', () => inRepo(repo => {
  const wt = ready(repo);
  const {l} = fake(), x = ctx(wt, {launcher: l});
  const r1 = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  writeFileSync(join(wt, '.govkit', 'hand', r1.id, 'result.md'), doneResult(wt, r1.id, 'TASK-1-PASS'));
  assert.equal(handWait(x, {id: r1.id}).state, 'returned');
  assert.equal(fileLoopEvidence(x, {id: r1.id}).filed, true);
  // Append a genuinely blocked Task 2 draft entry in the same execute run.
  const evidencePath = join(drafts(wt), 'plan-ledger.evidence.md');
  const blockedEntry = [
    'entry: ?',
    'kind: evidence',
    'record: plan-ledger',
    'plan: p1',
    'action: execute',
    'route: pending',
    'date: 2026-12-18',
    'session: unknown',
    'authority: none needed',
    'base: 0000000',
    'summary: TASK-2-BLOCKED',
    'task: 2',
    'outcome: blocked',
    'worker: w2',
    '',
    '## Done',
    'nothing',
    '',
    '## Proof observed',
    'not applicable: blocked',
    '',
    '## Differs from the task',
    'no',
    '',
    '## Actions that needed a yes',
    'none',
    '',
    '## What could be improved',
    'none',
    '',
    '## Findings',
    '- [open] task 2 blocked · evidence: test · touches: tasks',
    '',
  ].join('\n');
  const t1Raw = parseLedger(readFileSync(evidencePath, 'utf8')).entries[0].raw.trimEnd();
  writeFileSync(evidencePath, `${t1Raw}\n\n---\n\n${blockedEntry}`);
  route(x, {action: 'execute', ...P, route: 'blocked'});
  const ledgerText = readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8');
  const entries = parseLedger(ledgerText).entries.filter(e => e.header.find(h => h.key === 'kind')?.value === 'evidence');
  const t1 = entries.find(e => e.header.find(h => h.key === 'task')?.value === '1');
  const t2 = entries.find(e => e.header.find(h => h.key === 'task')?.value === '2');
  assert.ok(t1 && t2, 'both task entries are committed');
  const h = (e, k) => (e.header.find(x => x.key === k)?.value ?? '').trim();
  assert.equal(h(t1, 'route'), 'delivered', 'code-verified passing task retains its passing route');
  assert.equal(h(t2, 'route'), 'blocked', 'genuinely blocked task is stamped blocked');
  const rounds = roundsSince(parseLedger, ledgerText, 'execution');
  assert.deepEqual(rounds.entries, [t2.number], 'only Task 2 is counted in execution blocked rounds');
}));

// ---- pure loop decisions over plain tasks, attempts and records, with no repository, host or clock.
test('pure: decideAttempt accepts a pass, stops on timeout or the same failure, retries once, escalates once, then stops', () => {
  assert.deepEqual(decideAttempt({attempts: [], verdict: 'passed'}), {action: 'accept'});
  assert.equal(decideAttempt({attempts: [{profile: 'executor', verdict: 'failed'}], verdict: 'timed out'}).blocker.kind, 'timeout');
  assert.equal(decideAttempt({attempts: [{profile: 'executor', verdict: 'failed', signature: 'same'}, {profile: 'executor', verdict: 'failed', signature: 'same'}], verdict: 'failed', signature: 'same'}).blocker.kind, 'same-failure');
  assert.deepEqual(decideAttempt({attempts: [{profile: 'executor', verdict: 'failed'}], verdict: 'failed', signature: 's1', retries: 0}), {action: 'escalate', profile: 'strong-executor'});
  assert.deepEqual(decideAttempt({attempts: [{profile: 'executor', verdict: 'failed'}, {profile: 'executor', verdict: 'failed'}], verdict: 'failed', signature: null, retries: 1}), {action: 'escalate', profile: 'strong-executor'});
  assert.equal(decideAttempt({attempts: [{profile: 'executor', verdict: 'failed'}, {profile: 'strong-executor', verdict: 'failed'}], verdict: 'failed', signature: null, retries: 0}).blocker.kind, 'escalated-failure');
  assert.equal(decideAttempt({attempts: [{profile: 'executor', verdict: 'failed'}, {profile: 'executor', verdict: 'failed'}], verdict: 'failed', signature: null, retries: 1, escalate: false}).blocker.kind, 'escalated-failure');
});

test('pure: failureSignature drops timing lines, keeps three lines and caps the text', () => {
  assert.equal(failureSignature('line one\n  12.5s elapsed\nsecond\nthird\nfourth\n'), 'line one\nsecond\nthird');
  assert.equal(failureSignature('  \n\n'), null);
  const long = 'x'.repeat(600);
  assert.equal(failureSignature(long).length, 500);
});

test('pure: dirtyBlocker, authorizedPaths and writeBoundary decide scope from plain paths and tasks', () => {
  assert.deepEqual(dirtyBlocker({paths: ['a', 'b'], authorized: ['a']}), {blocked: true, external: ['b'], why: 'the worktree holds a change from outside this run: b'});
  assert.deepEqual(dirtyBlocker({paths: ['a'], authorized: ['a']}), {blocked: false, external: []});
  assert.deepEqual(dirtyBlocker({paths: ['a', 'b'], authorized: ['a', 'b']}), {blocked: false, external: []});
  const tasks = [{n: 1, write: ['search.txt']}, {n: 2, write: ['notes/']}];
  const entries = [{header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: '1'}, {key: 'outcome', value: 'done'}]}];
  assert.deepEqual(authorizedPaths({dirty: ['search.txt', 'notes/a.txt', 'stray.txt'], entries, tasks}), ['search.txt']);
  assert.deepEqual(writeBoundary({changed: ['search.txt', 'notes/a.txt'], write: ['search.txt', 'notes/']}), {ok: true, outside: []});
  const outside = writeBoundary({changed: ['loose.txt', 'notes2/a.txt'], write: ['notes/']});
  assert.equal(outside.ok, false); assert.deepEqual(outside.outside, ['loose.txt', 'notes2/a.txt']);
  assert.match(outside.why, /outside the task's Write list/);
});

test('pure: validate accepts a settled evidence result and tells duplicate, malformed, mismatch, blocked and failed results apart', () => {
  const state = {plan: 'p1', run: 'r1', seen: ['h0']};
  const rec = {n: 1, attempts: []};
  const text = () => `entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: p1\naction: execute\nroute: pending\ndate: 2026-12-15\nsession: s\nbase: c1\nsummary: s\ntask: 1\noutcome: done\nworker: w\n\n## Done\nx\n`;
  const returned = {state: 'returned', hand: 'h1', run: 'r1', task: 1, text: text()};
  assert.equal(validate(state, rec, returned).verdict, 'returned');
  assert.equal(validate(state, rec, {...returned, hand: 'h0'}).verdict, 'duplicate');
  assert.equal(validate(state, rec, {state: 'waiting'}).verdict, 'malformed');
  assert.equal(validate(state, rec, {...returned, run: 'r2'}).verdict, 'mismatch');
  assert.equal(validate(state, rec, {...returned, task: 2}).verdict, 'mismatch');
  assert.equal(validate(state, rec, {...returned, text: ''}).verdict, 'malformed');
  assert.equal(validate(state, rec, {...returned, text: 'not a ledger'}).verdict, 'malformed');
  assert.equal(validate(state, rec, {...returned, text: 'title\n' + text()}).verdict, 'malformed');
  assert.equal(validate(state, rec, {...returned, text: text() + '\n---\n\n' + text().replace(/^entry: 1$/m, 'entry: 2')}).verdict, 'malformed');
  assert.equal(validate(state, rec, {...returned, text: text().replace('kind: evidence', 'kind: report')}).verdict, 'mismatch');
  assert.equal(validate(state, rec, {...returned, text: text().replace('plan: p1', 'plan: p2')}).verdict, 'mismatch');
  assert.equal(validate(state, rec, {...returned, text: text().replace('outcome: done', 'outcome: blocked')}).verdict, 'blocked');
  assert.equal(validate(state, rec, {...returned, text: text().replace('outcome: done', 'outcome: partly done')}).verdict, 'failed');
  const authority = validate(state, rec, {...returned, text: text().replace('## Done\nx\n', '## Findings\n- [open] the items changed · evidence: x · touches: items\n')});
  assert.equal(authority.verdict, 'blocked'); assert.match(authority.why, /only the owner decides/);
});

test('pure: notification text names the finished or stopped loop and its next step', () => {
  assert.match(notifyText({state: 'finished', plan: 'p1', tasks: [{state: 'passed'}, {state: 'pending'}]}), /The loop of p1 finished: 1 of 2 tasks passed\. Run govkit next p1 to go on\./);
  assert.match(notifyText({state: 'blocked', plan: 'p1', blocker: {why: 'a blocker stands'}}), /The loop of p1 stopped: a blocker stands\. Run govkit next p1 to settle it\./);
});

test('task 7: acceptedExtraFilesOf collects deduplicated accepted extra files and reasons', () => {
  const extras = acceptedExtraFilesOf({
    tasks: [
      {n: 1, attempts: [{acceptedExtraFiles: [{path: 'src/helper.js', reason: 'shared helper'}, {path: 'src/helper.js', reason: 'dup'}]}]},
      {n: 2, attempts: [{acceptedExtraFiles: [{path: 'src/util.js', reason: 'needed util'}]}]},
    ],
  });
  assert.deepEqual(extras, [
    {task: 1, path: 'src/helper.js', reason: 'shared helper'},
    {task: 2, path: 'src/util.js', reason: 'needed util'},
  ]);
});

test('task 7: evaluateLoopOutside hard-stops on govkit/text-limits.txt even on passing proof', () => {
  const res = evaluateLoopOutside({
    outside: ['govkit/text-limits.txt'],
    declared: [{path: 'govkit/text-limits.txt', reason: 'size update'}],
    write: ['src/app.js'],
    gatesConfig: {protectedSurfaces: {prefixes: ['govkit/'], capabilityDeltasAlwaysProtected: true}},
    proof: {ok: true, verifiedPaths: ['govkit/text-limits.txt']},
  });
  assert.equal(res.action, 'blocked');
  assert.equal(res.kind, 'protected-surface');
});

test('task 7: roundsSince ignores recoverable write-scope-miss entries while counting hard blocked entries', () => {
  const mk = (n, extraHeader, routeName = 'blocked') => [
    `entry: ${n}`,
    'kind: evidence',
    'record: plan-ledger',
    'plan: p1',
    'action: execute',
    `route: ${routeName}`,
    'date: 2026-12-18',
    'session: s1',
    'authority: none needed',
    `base: c${n}`,
    `summary: task ${n}`,
    `task: ${n}`,
    ...extraHeader,
    'worker: w1',
    '',
    '## Done',
    'x',
  ].join('\n');
  const ledger = [
    mk(1, ['outcome: paused', 'blocker: write-scope-miss']),
    mk(2, ['outcome: blocked']),
  ].join('\n\n---\n\n');
  const rounds = roundsSince(parseLedger, ledger, 'execution');
  assert.deepEqual(rounds.entries, [2]);
});

test('task 7: resumePausedScopeMiss validates pins, delta, independent proof, one-time filing, and explicit refusals', () => {
  const makePausedLoop = ({proofOk = true} = {}) => {
    const store = memoryStore();
    const state = emptyLoop({plan: 'p1', run: 'r1', tasks: [{n: 1, write: ['a.js'], read: [], profile: 'executor', verify: 'command'}]});
    state.state = 'blocked';
    state.tasks[0].state = 'blocked';
    state.tasks[0].attempts.push({attempt: 1, hand: 'h1', settled: true, state: 'failed'});
    state.blocker = {
      kind: 'write-scope-miss',
      task: 1,
      paths: ['b.js'],
      head: 'abc123',
      diffHash: 'diff1',
      terms: {write: ['a.js'], proof: 'node test.js'},
      resumed: false,
    };
    store.save(state);
    let filedCount = 0;
    const loop = engine({
      plan: 'p1',
      run: 'r1',
      store,
      policy: {
        proof: () => (proofOk ? {ok: true, verdict: 'passed'} : {ok: false, verdict: 'failed', boundedOutput: 'boom'}),
        file: () => { filedCount += 1; return {ok: true, filed: true}; },
      },
      host: {},
    });
    return {loop, filed: () => filedCount};
  };

  // Refusals
  const lDrift = makePausedLoop().loop;
  assert.equal(resumePausedScopeMiss(lDrift, {head: 'abc123', diffHash: 'diff2', terms: {write: ['a.js', 'b.js'], proof: 'node test.js'}, deltaWrite: ['b.js']}).reason, 'content-drift');
  assert.equal(resumePausedScopeMiss(lDrift, {head: 'abc123', diffHash: 'diff1', terms: {write: ['a.js', 'b.js'], proof: 'node OTHER.js'}, deltaWrite: ['b.js']}).reason, 'terms-changed');
  assert.equal(resumePausedScopeMiss(lDrift, {head: 'abc123', diffHash: 'diff1', terms: {write: ['a.js', 'b.js'], proof: 'node test.js'}, deltaWrite: ['b.js'], outcome: 'blocked'}).reason, 'blocked-return');
  assert.equal(resumePausedScopeMiss(lDrift, {head: 'abc123', diffHash: 'diff1', terms: {write: ['a.js', 'b.js'], proof: 'node test.js'}, deltaWrite: ['c.js']}).reason, 'scope-delta-mismatch');

  const lFail = makePausedLoop({proofOk: false}).loop;
  assert.equal(resumePausedScopeMiss(lFail, {head: 'abc123', diffHash: 'diff1', terms: {write: ['a.js', 'b.js'], proof: 'node test.js'}, deltaWrite: ['b.js']}).reason, 'proof-failed');

  // Happy path + duplicate refusal
  const ok = makePausedLoop();
  const r1 = resumePausedScopeMiss(ok.loop, {head: 'abc123', diffHash: 'diff1', terms: {write: ['a.js', 'b.js'], proof: 'node test.js'}, deltaWrite: ['b.js'], hand: 'h1'});
  assert.equal(r1.ok, true);
  assert.equal(r1.action, 'resumed-accepted');
  assert.equal(ok.filed(), 1);
  assert.equal(ok.loop.state.state, 'finished');
  assert.deepEqual(ok.loop.state.tasks[0].write, ['a.js', 'b.js']);
  const r2 = resumePausedScopeMiss(ok.loop, {head: 'abc123', diffHash: 'diff1', terms: {write: ['a.js', 'b.js'], proof: 'node test.js'}, deltaWrite: ['b.js'], hand: 'h1'});
  assert.equal(r2.ok, false);
  assert.equal(ok.filed(), 1);
});

test('task 15: executionPolicy.proof strictly parses single-file node --test commands', () => {
  inRepo(repo => {
    writeFileSync(join(repo, 'foo.test.mjs'), "import {test} from 'node:test'; import assert from 'node:assert/strict'; test('ok', () => assert.equal(1, 1));\n");
    writeFileSync(join(repo, 'bar.test.mjs'), "import {test} from 'node:test'; import assert from 'node:assert/strict'; test('ok2', () => assert.equal(2, 2));\n");
    writeFileSync(join(repo, 'skip.test.mjs'), "import {test} from 'node:test'; import assert from 'node:assert/strict'; test('ok', () => assert.equal(1, 1)); test.skip('skip', () => {});\n");
    const mkPolicy = (name, proofCmd) => {
      const planDir = join(repo, 'plans', name);
      mkdirSync(planDir, {recursive: true});
      const planText = [
        '# Intent',
        'Items: alpha',
        '## Ratings & models',
        'Risk: low',
        '# Plan',
        '## Tasks',
        '### 1. Check proof parsing',
        'Write: a.js',
        'Read: none',
        'Verify: command',
        `Proof: \`${proofCmd}\``,
        'Where: worker',
        '',
      ].join('\n');
      writeFileSync(join(planDir, 'change.md'), planText);
      execFileSync('git', ['add', join('plans', name, 'change.md'), 'foo.test.mjs', 'bar.test.mjs', 'skip.test.mjs'], {cwd: repo});
      execFileSync('git', ['commit', '-m', `add ${name}`], {cwd: repo});
      return executionPolicy({
        repo,
        name,
        ctx: ctx(repo),
      });
    };

    const prev = process.env.NODE_TEST_CONTEXT;
    delete process.env.NODE_TEST_CONTEXT;
    try {
      const singleOk = mkPolicy('p-single', 'node --test foo.test.mjs');
      const rSingle = singleOk.proof({}, {n: 1, verify: 'command'});
      assert.deepEqual(rSingle.verifiedPaths, ['foo.test.mjs']);
      assert.deepEqual(rSingle.coveredPaths, ['foo.test.mjs']);

      const compound = mkPolicy('p-compound', 'node --test foo.test.mjs && echo bar.test.mjs');
      assert.deepEqual(compound.proof({}, {n: 1, verify: 'command'}).verifiedPaths, []);

      const multiFile = mkPolicy('p-multi', 'node --test foo.test.mjs bar.test.mjs');
      assert.deepEqual(multiFile.proof({}, {n: 1, verify: 'command'}).verifiedPaths, []);

      const skipped = mkPolicy('p-skipped', 'node --test skip.test.mjs');
      assert.deepEqual(skipped.proof({}, {n: 1, verify: 'command'}).verifiedPaths, []);
    } finally {
      if (prev === undefined) delete process.env.NODE_TEST_CONTEXT;
      else process.env.NODE_TEST_CONTEXT = prev;
    }
  });
});


test('terminal loop close retries a refusal, keeps logs and does not close an ordinary failed hand', () => inRepo(repo => {
  const wt = ready(repo);
  const {l, calls, set} = fake({archive: {code: 1, err: 'refused'}}), x = ctx(wt, {launcher: l});
  const r = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
  const dir = join(wt, '.govkit', 'hand', r.id), log = join(dir, 'kept.log');
  writeFileSync(log, 'worker log remains readable');
  writeFileSync(join(dir, 'result.md'), doneResult(wt, r.id, 'TERMINAL'));
  assert.equal(handWait(x, {id: r.id}).state, 'returned');
  assert.equal(closeLoopTerminal(x, {id: r.id}).closed, false);
  set({archive: {out: {}}});
  assert.equal(closeLoopTerminal(x, {id: r.id}).closed, true);
  assert.equal(closeLoopTerminal(x, {id: r.id}).closed, true);
  assert.equal(readFileSync(log, 'utf8'), 'worker log remains readable');
  assert.equal(calls().filter(c => c[0] === 'archive').length, 2);
  const path = join(dir, 'hand.json'), h = JSON.parse(readFileSync(path, 'utf8'));
  writeFileSync(path, JSON.stringify({...h, owner: 'ordinary', state: 'failed', closed: false}));
  assert.equal(closeLoopTerminal(x, {id: r.id}).closed, false);
  assert.equal(calls().filter(c => c[0] === 'archive').length, 2);
}));

test('loop task packet stays lean, omits research/unrelated sections, delivers kit-text, and keeps essentials', () => inRepo(repo => {
  const wt = ready(repo);
  const {l} = fake();
  const x = ctx(wt, {launcher: l});
  const r = hand(x, {...P, unit: 'tasks', loop: {run: 'r-lean', task: 1, attempt: 2, profile: 'executor', failure: 'PREV-FAIL-SENTINEL', diff: 'DIFF-SENTINEL'}});
  const packet = readFileSync(join(wt, '.govkit', 'hand', r.id, 'packet.md'), 'utf8');
  assert.ok(packet.includes('## Task 1'), 'retains task steps');
  assert.ok(packet.includes('## The pinned terms of task 1'), 'retains pinned terms');
  assert.ok(packet.includes('PREV-FAIL-SENTINEL'), 'retains retry failure context');
  assert.ok(packet.includes('DIFF-SENTINEL'), 'retains retry diff context');
  assert.ok(packet.includes('## Result to fill'), 'retains result contract');
  assert.ok(!packet.includes('## Not included here'), 'omits research rule placeholder from task worker card');
  assert.ok(!packet.includes('Meaning: Executive summary'), 'omits whole-plan Executive summary');
  assert.ok(!packet.includes('drafts `research`'), 'omits non-task return entries');
  assert.ok(packet.includes('drafts `plan-ledger`: › evidence'), 'retains task evidence return entry');
}));
