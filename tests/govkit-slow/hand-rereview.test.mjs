// `govkit hand`, `govkit hand wait`, `govkit status`, the workspaces of open and withdrawn, and the independent review at the route; on scratch
// repositories with a fake `paseo` in the OS temp folder. The real `paseo` and `pi` are never called.
// This file: a re-review bounded to what changed, packet parts, costs, follow-ups, sessions.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {Refusal, start} from '../../govkit/bin/lib/action.mjs';
import {nextUnit} from '../../govkit/bin/lib/action-core.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {needsFresh, deliverCheckCommand} from '../../govkit/bin/lib/deliver.mjs';
import {parseLedger, appendEntry} from '../../govkit/bin/lib/records.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {hold, level} from '../../govkit/bin/lib/level.mjs';
import {hand, handWait, status} from '../../govkit/bin/lib/hand.mjs';
import {sizeOf, packetDiffSection, settledFindings, meaningReReview, costLine} from '../../govkit/bin/lib/hand-core.mjs';
import {findingsOf, settle} from '../../govkit/bin/lib/finding.mjs';
import {readLedger} from '../../govkit/bin/lib/ledger-state.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up-state.mjs';
import {git, built, fill as fillFile, seed, checked, openChange, route, rateStartingItems, writeItem, itemBody, toMeaning, PLAN, kitRoot} from '../govkit/fixtures.mjs';
import {draftPlan} from '../../govkit/bin/lib/place-state.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {openAndPlan, passPlanReview, planSimple, draftsIn, seededIntent} from '../govkit/flow.mjs';
import {made, fake, fakeResearch, inRepo, ctx, fill, HPLAN, begin, question, planned, reviewed, deliveredAt, P, drafts, passReview, delivered, packetOf, handJson, skeleton, writeResult, cleanup, reviewDraft, service} from '../govkit/hand-shared.mjs';
import {started} from '../govkit/action-shared.mjs';

after(cleanup);

// ---- a re-review is bounded to what changed; a packet is read once
const findings = (wt, action) => { start(ctx(wt), {action, ...P}); fillFile(join(drafts(wt), `plan-ledger.${action}.md`), {open: true}); route(ctx(wt), {action, ...P, route: 'findings', owner: 'test: the planner reviews it'}); };
// Every open finding in the plan's ledger settled as the planner does, before a route that refuses an open one.
const settleOpen = (wt, touches) => { for (const f of findingsOf(readLedger(wt, 'p1')).filter(x => x.status === 'open')) settle(ctx(wt), {name: 'p1', ref: `${f.entry}.${f.n}`, status: 'corrected', touches, why: 'done in the test'}); };
// planning again after findings: the plan edited, `corrected` taken for a tasks edit (it goes to execute, with no new plan review), `plan written` for a Meaning edit.
function sendBack(wt, edit, meaning = false, unchanged, recheck) {
  start(ctx(wt), {action: 'planning', ...P});
  settleOpen(wt, meaning ? 'meaning' : 'tasks');
  const f = join(wt, 'plans', 'p1', 'plan.md'); writeFileSync(f, edit(readFileSync(f, 'utf8')));
  if (unchanged) return route(ctx(wt), {action: 'planning', ...P, route: 'plan written', unchanged});
  if (!meaning) return route(ctx(wt), {action: 'planning', ...P, route: 'corrected'});
  fillFile(join(drafts(wt), 'plan-ledger.approval.md'), {extra: {approved: 'revised meaning', ...(recheck ? {'re-check': recheck} : {})}});
  return checked(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'the revision, yes'});
}
// The packet of a hand-over. The worker is not run, so its hand-over is recorded as ended (failed) at once: a route is refused while a worker handed for its action is out.
const handed = (wt, unit, extra = {}) => {
  const id = hand(ctx(wt, {launcher: fake().l}), {...P, unit, ...extra}).id, file = join(wt, '.govkit', 'hand', id, 'hand.json');
  writeFileSync(file, JSON.stringify({...JSON.parse(readFileSync(file, 'utf8')), state: 'failed', why: 'not run in this test'}));
  return packetOf(wt, id);
};
const fixTask = t => t.replace('TASK-TWO-MARK', 'TASK-TWO-FIXED'), fixMeaning = t => t.replace('- **Choice:** plain grep.', '- **Choice:** plain grep and an index.');
const count = (text, re) => (text.match(re) ?? []).length;
// The plan delivered, its delivery review returned findings, the plan corrected and passed again, and the correction delivered, with the
// delivery review started again. Returns the packet of the first delivery review.
function redelivered(wt, edit, meaning) {
  passReview(wt); delivered(wt);
  start(ctx(wt), {action: 'delivery-review', ...P});
  const first = handed(wt, 'delivery-review');
  findings(wt, 'delivery-review');
  sendBack(wt, edit, meaning); if (meaning) passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'fix.txt'), 'FIX-MARK\n');
  fillFile(join(drafts(wt), 'plan-ledger.evidence.md'), {extra: {summary: 'EVIDENCE-TWO', outcome: 'done', task: '1'}});
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  start(ctx(wt), {action: 'delivery-review', ...P});
  return first;
}

const replaceMeaning = t => t.replace(/^Items:[\s\S]*?\n## Tasks/m, `Items: alpha
Review: check
Why: a fixture plan, reviewed in the test's own context

## Executive summary

- Other.
- Another thing.
- And one more.

## Simpler alternatives considered

- Another route altogether: far too big.

## Decisions

### Search
- **Choice:** an index.
- **Why:** it is faster.
- **Rejected:** plain grep.

### Storage
- **Choice:** one file.
- **Why:** it is simple.
- **Rejected:** a database.

## Risks and assumptions

- Assumes: nobody else writes the file (not checked)
- Risk: two writers clash → the last write wins

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| alpha | Notes can be searched | A word finds a note | a test finds milk | proof |

## Not included

- nothing.
- no colour.
- no sync.

## Research relied on

- none needed, since the notes are small.
- and nothing else.

## Tasks`);

test('packet: a short packet is one file; a long one is part files cut at a heading or blank line, the result section in the last', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, HPLAN().replace('TASK-ONE-MARK', `TASK-ONE-MARK\n${'filler line of some length\n\n'.repeat(1500)}`));
  start(ctx(wt), {action: 'plan-review', ...P});
  const {l, calls} = fake(), r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), p = packetOf(wt, r.id), dir = join(wt, '.govkit', 'hand', r.id);
  const files = readdirSync(dir).filter(f => /^packet\.\d+\.md$/.test(f)).sort().map(f => join(dir, f));
  assert.ok(p.length > 36000 && files.length >= 2);
  assert.equal(files.map(f => readFileSync(f, 'utf8')).join(''), p);
  assert.ok(files.every(f => readFileSync(f, 'utf8').length <= 36000) && readFileSync(files.at(-1), 'utf8').includes('## Result to fill'));
  assert.ok(files.slice(0, -1).every(f => !readFileSync(f, 'utf8').includes('## Result to fill')));
  const prompt = calls().find(c => c[0] === 'run').at(-1);
  assert.ok(prompt.includes(` Commit nothing in the change worktree. ${sizeOf(p, files)} When you are done`) && prompt.includes(`It is in ${files.length} parts: read ${files[0]}, `), prompt);
  writeResult(wt, r.id); handWait(ctx(wt, {launcher: l}), {id: r.id});
  assert.ok(files.every(f => !existsSync(f)) && existsSync(join(dir, 'packet.md')), 'the part files go when the hand is taken');
}));

test('wait: when the launcher reports no cost, the worker\'s session log gives it, and says so; with no log, not reported', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo, {inspect: {out: {Status: 'idle', LastUsage: {CostUsd: 0}}}});
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'REPORT-MARK', outcome: 'answered'});
  const home = mkdtempSync(join(tmpdir(), 'kit-home-')); made.push(home);
  const logs = join(home, '.pi', 'agent', 'sessions', `--${repo.replace(/^\//, '').replace(/\//g, '-')}--`);
  mkdirSync(logs, {recursive: true});
  const line = o => JSON.stringify(o) + '\n';
  writeFileSync(join(logs, 'w.jsonl'), line({type: 'session', id: 'w1'}) + line({message: {role: 'user', content: `Read the file ${repo}/.govkit/hand/${r.id}/packet.md in full`}}) + line({message: {role: 'assistant', model: 'none-priced', usage: {input: 11, output: 7}}}));
  const out = handWait(ctx(repo, {launcher: l, env: {GOVKIT_SESSION: 's1', HOME: home}}), {id: r.id}).output;
  assert.match(out, /cost: [^\n]*\(from the session log: 11 in, 0 cache-write, 0 cache-read, 7 out\)/);
  assert.ok(!out.includes('not reported'));
}));

test('a taken worker result files its improvements as offered follow-ups, once, and reports them', () => inRepo(repo => {
  const wt = reviewed(repo);
  start(ctx(wt), {action: 'execute', ...P});
  const {l} = fake(), t = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}), rf = join(wt, '.govkit', 'hand', t.id, 'result.md');
  const proof = /## Proof observed\n([\s\S]*?)(?=\n## |$)/.exec(skeleton(packetOf(wt, t.id)))[1].trim();
  writeResult(wt, t.id, {outcome: 'done'});
  writeFileSync(rf, readFileSync(rf, 'utf8').replace(/## Proof observed\n[\s\S]*?(?=\n## |$)/, `## Proof observed\n${proof}\n`).replace(/(## What could be improved\n)[\s\S]*?(\n## |$)/, '$1- The notes list is slow · why: it reads every file · seen: task 1 · for: notes\n- none of the others\n$2'));
  const out = handWait(ctx(wt, {launcher: l}), {id: t.id}).output;
  assert.match(out, /filed follow-up: \S+ · offered · for notes: The notes list is slow/);
  const found = followUpsOf(repo);
  assert.equal(found.length, 1); assert.equal(found[0].status, 'offered'); assert.equal(found[0].seenIn, 'p1');
  assert.equal(handWait(ctx(wt, {launcher: l}), {id: t.id}).state, 'returned');
  assert.equal(followUpsOf(repo).length, 1, 'taking the result again files nothing more');
}));

test('C sessions: planning and open rename the calling session; a hand-over is independent, titled by role, and runs in the change\'s one workspace after open', async () => { const svc = await service(); inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me', ...svc.env}, {l, calls} = fakeResearch(repo, {'agent update': {out: {}}, 'agent detach': {out: {}}});
  const s = start(ctx(repo, {launcher: l, env}), {action: 'planning', name: 'p1'});
  assert.match(s.output, /^session: renamed to main · p1$/m);
  assert.deepEqual(calls().find(c => c[0] === 'agent' && c[1] === 'update'), ['agent', 'update', 'me', '--name', 'main · p1']);
  writeFileSync(join(drafts(repo), 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l, env}), {name: 'p1', unit: 'research'});
  // Started from inside a session without --wait, the worker is started with the notice to that session and is not detached: a detached one gives no notice.
  assert.equal(svc.requests().length, 1);
  assert.match(svc.requests()[0].url, /callerAgentId=me$/);
  assert.equal(JSON.parse(svc.requests()[0].body).params.arguments.notifyOnFinish, true);
  assert.ok(!calls().some(c => c[0] === 'agent' && c[1] === 'detach'), 'not detached');
  assert.ok(!calls().some(c => c[0] === 'run'), 'not started a second time by the plain start');
  assert.match(r.output, /^session: n1$/m);
  assert.equal(handJson(repo, r.id).notice, true);
  assert.equal(JSON.parse(svc.requests()[0].body).params.arguments.workspaceId, 'primary');
  assert.ok(!calls().some(c => c[0] === 'workspace' && c[1] === 'create'), 'no change workspace before open');
  assert.match(r.output, /^workspace: primary checkout \(primary\)$/m);
  const none = start(ctx(repo, {launcher: fake().l}), {action: 'planning', name: 'p1'});
  assert.ok(!none.output.includes('session:'), 'no session id, no rename line');
  rateStartingItems(ctx(repo), 'p1');
  const o = openChange(ctx(repo, {launcher: l, env}), {name: 'p1', items: 'alpha'});
  assert.match(o.output, /^workspace: p1 \(w1\)$/m);
  assert.match(o.output, /^The change's workspace is p1; this session cannot be moved into it and stays where it is/m);
  // A host that cannot name the session a command runs in (plain pi) has no session to rename, whatever its environment holds.
  const bad = start(ctx(o.worktree, {launcher: {kind: 'cli', cli: 'pi'}, env}), {action: 'planning', name: 'p1'});
  assert.ok(!/^session: /m.test(bad.output));
}); });

test('C sessions at the yes: the caller is not renamed planning and is told the planner; the planner it started opens the change in its own folder and is not told it stays where it is', () => inRepo(repo => {
  const {l, calls} = fake({'agent update': {out: {}}, 'agent detach': {out: {}}}), me = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
  const d = started(repo);
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(d, 'item.alpha.md'), itemBody()); fillFile(join(d, 'governance-ledger.approval.md'));
  rateStartingItems(ctx(repo), 'p1', ['risk', 'middle', 'openness', 'low', 'reach', 'low']);
  route(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', check: true});
  const out = route(ctx(repo, {launcher: l, env: me}), {action: 'planning', name: 'p1', route: 'intent approved and planning', owner: 'yes'}).output;
  assert.ok(!calls().some(c => c[0] === 'agent' && c[1] === 'update' && c[2] === 'me'), 'the caller is not renamed');
  assert.match(out, /^planner: planning · p1 \(session a1\)/m);
  const wt = join(repo, '.govkit', 'worktrees', 'p1');
  const o = openChange(ctx(wt, {launcher: l, env: {GOVKIT_SESSION: 's2', PASEO_AGENT_ID: 'a1'}}), {name: 'p1', items: 'alpha'});
  assert.equal(o.worktree, wt);
  assert.doesNotMatch(o.output, /stays where it is/, 'the planner already sits in the change\'s workspace');
}));

test('C after open a hand-over starts in the change\'s workspace, found and not made again; with the notice refused, the worker is detached as before and a failed detach is said', async () => { const svc = await service({status: 403, text: 'no'}); inRepo(repo => {
  const wt = reviewed(repo);
  start(ctx(wt), {action: 'execute', ...P});
  const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me', ...svc.env};
  const {l, calls} = fake({'workspace ls': {out: [{workspaceId: 'wX', name: 'p1', cwd: wt}]}, 'agent detach': {err: 'nope', code: 1}});
  const r = hand(ctx(wt, {launcher: l, env}), {...P, unit: 'tasks', tasks: '1'});
  const run = calls().find(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--workspace') + 1], 'wX');
  assert.ok(!calls().some(c => c[0] === 'workspace' && c[1] === 'create'));
  assert.match(r.output, /^not detached: .*\(nope\)$/m);
  assert.equal(handJson(wt, r.id).notice, false, 'the refusal is recorded');
  assert.match(handJson(wt, r.id).noticeWhy, /refused the call \(HTTP 403/);
}); });

// ---- the routes start the reviewer that is due, and refuse a step whose worker is out (task 5 of session-orchestration)
const ME = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
const runs = calls => calls().filter(c => c[0] === 'run');
// The plan opened and written up to its `plan written` route, which is taken by the caller. Returns the worktree.
function buildReadyToWrite(repo, review) {
  begin(repo); start(ctx(repo), {action: 'planning', name: 'p1'}); rateStartingItems(ctx(repo), 'p1');
  return openChange(ctx(repo), {name: 'p1', items: 'alpha', plan: HPLAN(review)}).worktree;
}
const readyToWrite = (repo, review) => built(repo, buildReadyToWrite, review);
const planWritten = (wt, extra) => checked(ctx(wt, extra), {action: 'planning', ...P, route: 'plan written', owner: 'the meaning, yes'});
const handDirs = wt => { try { return readdirSync(join(wt, '.govkit', 'hand')); } catch { return []; } };

test('route starts the plan review when a fresh reviewer is due, and says what to do when it is back', () => inRepo(repo => {
  const wt = readyToWrite(repo, 'review'), {l, calls} = fake();
  const out = planWritten(wt, {launcher: l, env: ME}).output;
  assert.equal(runs(calls).length, 1, 'one reviewer started');
  const [id] = handDirs(wt), h = handJson(wt, id);
  assert.equal(h.unit, 'plan-review'); assert.equal(h.session, 'me'); assert.equal(h.state, 'running');
  assert.match(out, /^the plan review, by a fresh reviewer was handed:$/m);
  assert.ok(out.includes(`handed: ${id}`));
  assert.match(out, /When the review is back .*run govkit next p1.*routes: passed/);
  assert.ok(!/Its card is as printed earlier|started plan-review for .* again/.test(out), 'the session is not said to have been shown the review card');
  assert.match(out, /was not shown the review's card/);
  assert.ok(!out.includes('Run: govkit start plan-review'), 'the next command is replaced by what the route started');
}));

test('route starts nothing, and names the command, with no launcher, outside a session, or when the start fails; the route stands', () => {
  inRepo(repo => {
    const wt = readyToWrite(repo, 'review');
    const out = planWritten(wt, {env: ME}).output;
    assert.match(out, /^commit: /m);
    assert.match(out, /is due, and it is not started from here \(this call has no launcher\); run: govkit hand p1 --unit plan-review/);
    assert.deepEqual(handDirs(wt), []);
  });
  inRepo(repo => {
    const wt = readyToWrite(repo, 'review'), {l, calls} = fake();
    const out = planWritten(wt, {launcher: l, env: {GOVKIT_SESSION: 's1'}}).output;
    assert.match(out, /not inside a session/); assert.match(out, /run: govkit hand p1 --unit plan-review/);
    assert.equal(runs(calls).length, 0);
  });
  inRepo(repo => {
    const wt = readyToWrite(repo, 'review'), {l, calls} = fake({run: {err: 'no room', code: 1}});
    const out = planWritten(wt, {launcher: l, env: ME}).output;
    assert.match(out, /^commit: /m);
    assert.match(out, /was not started: .*could not be started.*; the route stands; run: govkit hand p1 --unit plan-review/);
    assert.ok(runs(calls).length >= 1); assert.deepEqual(handDirs(wt), [], 'no hand-over is left behind');
    assert.match(git(wt, 'log', '-1', '--format=%s').trim(), /^planning: plan written/);
  });
});

// The plan written and passed on the fixture plan (its proof is real), the work done in the worktree and the execute action started with its evidence filled in;
// `worker` is the evidence's worker ("this session" makes a fresh delivery review due).
function buildDeliverable(repo, worker, plan, extraLines = 1) {
  seededIntent(repo);
  const wt = openAndPlan(repo, plan ? {plan} : undefined); passPlanReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'search.txt'), 'DELIVERED-FILE\n'.repeat(extraLines));
  const file = join(draftsIn(wt, 'p1'), 'plan-ledger.evidence.md');
  fillFile(file, {extra: {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1', worker}});
  writeFileSync(file, readFileSync(file, 'utf8').replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  return wt;
}
const deliverable = (repo, worker, plan, extraLines) => built(repo, buildDeliverable, worker, plan, extraLines);
test('route starts the delivery review, after its mechanical check, when a fresh session is due, and otherwise prints the next command', () => {
  inRepo(repo => {
    const wt = deliverable(repo, 'this session', undefined, 200), {l, calls} = fake();
    const out = route(ctx(wt, {launcher: l, env: ME}), {action: 'execute', ...P, route: 'delivered'}).output;
    assert.equal(runs(calls).length, 1);
    const [id] = handDirs(wt), h = handJson(wt, id);
    assert.equal(h.unit, 'delivery-review'); assert.equal(h.session, 'me');
    assert.match(out, /^the delivery review, by a fresh reviewer was handed:$/m);
    assert.match(out, /When the review is back .*routes: passed/); assert.match(out, /was not shown the review's card/);
    assert.ok(!out.includes('Run: govkit start delivery-review'));
  });
  inRepo(repo => {
    const wt = deliverable(repo, 'w1 · test'), {l, calls} = fake();
    const out = route(ctx(wt, {launcher: l, env: ME}), {action: 'execute', ...P, route: 'delivered'}).output;
    assert.equal(runs(calls).length, 0, out); assert.deepEqual(handDirs(wt), []);
    assert.match(out, /govkit start delivery-review p1/);
  });
  inRepo(repo => {
    const wt = deliverable(repo, 'this session', undefined, 200);
    const out = route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}).output;
    assert.match(out, /^commit: /m); assert.match(out, /a fresh reviewer, if one is due, is not started from here \(this call has no launcher\)/);
    assert.deepEqual(handDirs(wt), []);
  });
});

test('route never hands tasks: after the plan review passes, no worker starts and the next command is printed', () => inRepo(repo => {
  const wt = planned(repo, 'review'), {l, calls} = fake();
  start(ctx(wt, {launcher: l, env: ME}), {action: 'plan-review', ...P});
  fill(join(drafts(wt), 'plan-ledger.plan-review.md'), {reviewer: 'same context · model unknown'});
  let out; try { out = route(ctx(wt, {launcher: l, env: ME}), {action: 'plan-review', ...P, route: 'passed', owner: 'test: the planner reviews it'}).output; } catch (e) { out = e.message; }
  assert.equal(runs(calls).length, 0); assert.deepEqual(handDirs(wt), []);
  assert.ok(!/execute .*handed|tasks-/.test(out));
}));

// ---- atomic task lifecycle: the next task or group the command names (plan atomic-task-slicing)
const GTASK = (n, o = {}) => `### ${n}. Small job ${n}

Realizes: Notes can be searched
Write: \`new: notes.md\`
Read: \`README.md\`
Mechanical: ${o.mechanical ?? 'ineligible: it needs judgment about the wording'}
- ${n}.1 new: \`notes.md\`: it changes
Proof: \`test -f README.md\` prints ok
Where: ${o.where ?? 'a worker'}
Profile: ${o.profile ?? 'executor: it needs care'}

`;
const GTPLAN = (...tasks) => `# Plan: p1

Items: alpha

## Tasks

${tasks.join('')}`;
const groupTasks = (...tasks) => parsePlan(GTPLAN(...tasks)).tasks;

test('atomic task lifecycle: the next pending worker task is selected alone, never batched', () => {
  const g = nextUnit(groupTasks(
    GTASK(1, {mechanical: 'eligible', profile: 'executor: one mechanical edit'}),
    GTASK(2, {mechanical: 'eligible', profile: 'executor: one mechanical edit'}),
    GTASK(3, {profile: 'high.reviewer: final wording'})));
  assert.equal(g.kind, 'worker'); assert.equal(g.task.n, 1, 'the next worker task goes alone');
  assert.equal(g.remaining, true, 'the task after it still remains');
  assert.equal(nextUnit([]).kind, 'none');
});

test('atomic task lifecycle: Where: here yields to the planner at the first pending task', () => {
  const g = nextUnit(groupTasks(GTASK(1, {where: 'here: one small correction'}), GTASK(2), GTASK(3)));
  assert.equal(g.kind, 'planner'); assert.equal(g.task.n, 1);
  assert.equal(nextUnit(groupTasks(GTASK(1), GTASK(2, {where: 'here: one small correction'}))).task.n, 1);
});

// ---- atomic mixed execute: the command that prints the next hand names the eligible worker task beside planner-only work, and never
// hands a task across work the planner has yet to do (plan atomic-task-slicing, task 2.5).
const MX = (n, o = {}) => `### ${n}. Small job ${n}

Realizes: Notes can be searched

Write: \`new: notes.md\`

Read: \`README.md\`

Mechanical: ${o.mechanical ?? 'ineligible: it needs judgment about the wording'}

- ${n}.1 new: \`notes.md\`: it changes
Proof: \`test -f README.md\` prints ok
Where: ${o.where ?? 'a worker'}
Profile: ${o.profile ?? 'executor: it needs care'}
`;
const MIXED = first => HPLAN().replace(/## Tasks[\s\S]*$/, `## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${first === 'worker' ? MX(1, {mechanical: 'eligible', profile: 'executor: one mechanical edit'}) : MX(1, {where: 'here: one small correction'})}
${first === 'worker' ? MX(2, {where: 'here: one small correction'}) : MX(2, {mechanical: 'eligible', profile: 'executor: one mechanical edit'})}
`);

// ---- correction evidence guard: each repair hand gets its own linked lines and its approved assignment, and no planner-only task.
const failHand = (wt, id) => {
  const f = join(wt, '.govkit', 'hand', id, 'hand.json');
  writeFileSync(f, JSON.stringify({...JSON.parse(readFileSync(f, 'utf8')), state: 'failed', why: 'not run in this test'}));
};
// Two repair tasks: task 1 is handed to a worker, task 2 is the planner's own work.
const REPAIR_MIXED = HPLAN()
  .replace(/Where: a worker(\n?)$/, 'Where: here$1')
  .replace('Mechanical: ineligible: the find command needs judgment about its wording', 'Mechanical: eligible\nProfile: executor: a mechanical edit a command proves');
test('correction evidence guard: an ordinary and a loop repair hand carry only their task\'s own lines, keep the assignment, and refuse the planner-only task', () => inRepo(repo => {
  const wt = reviewed(repo, REPAIR_MIXED);
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'search.txt'), 'SEARCH\n'); writeFileSync(join(wt, 'README.md'), 'README\n');
  const evidence = join(drafts(wt), 'plan-ledger.evidence.md');
  fillFile(evidence, {extra: {summary: 'ONE-EVIDENCE', outcome: 'done', task: '1', worker: 'w1 · test'}});
  writeFileSync(evidence, readFileSync(evidence, 'utf8').replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  const one = parseLedger(readFileSync(evidence, 'utf8')).entries[0].raw;
  writeFileSync(evidence, appendEntry(readFileSync(evidence, 'utf8'), one.replace(/^task: .*$/m, 'task: 2').replace(/^summary: .*$/m, 'summary: TWO-EVIDENCE')));
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  start(ctx(wt), {action: 'delivery-review', ...P});
  const review = join(drafts(wt), 'plan-ledger.delivery-review.md'); fillFile(review);
  writeFileSync(review, readFileSync(review, 'utf8').replace('## Findings\nFilled in.',
    '## Findings\n- [open] REPAIR-ONE-MARK the search fix · evidence: the check · touches: delivery\n- [open] REPAIR-TWO-MARK the notes fix · evidence: the check · touches: delivery'));
  route(ctx(wt), {action: 'delivery-review', ...P, route: 'findings', owner: 'test: the planner reviews it'});
  start(ctx(wt), {action: 'planning', ...P});
  const ids = findingsOf(readLedger(wt, 'p1')).filter(f => f.status === 'open').map(f => `${f.entry}.${f.n}`);
  assert.deepEqual(ids.length, 2);
  for (const ref of ids) settle(ctx(wt), {name: 'p1', ref, status: 'corrected', touches: 'delivery', why: 'the mapped repair was not made'});
  const planFile = join(wt, 'plans/p1/plan.md');
  writeFileSync(planFile, `${readFileSync(planFile, 'utf8').trimEnd()}\n\n### 3. Remediate delivery findings\n\nRealizes: Delivery findings resolved\n\nWrite: \`README.md\`\n\n- 3.1 Fix both delivery findings\nProof: passes\nWhere: a worker\nProfile: executor: a mechanical edit a command proves\n`);
  route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', disposition: [`${ids[0]}=3`, `${ids[1]}=3`]});
  start(ctx(wt), {action: 'execute', ...P});
  const x = ctx(wt, {launcher: fake().l});
  // The ordinary hand of the grouped remediation task 3 carries both mapped repair lines under the assignment the plan pins for it.
  const ordinary = hand(x, {...P, unit: 'tasks', tasks: '3'}).id, op = packetOf(wt, ordinary);
  assert.match(op, /REPAIR-ONE-MARK/); assert.match(op, /REPAIR-TWO-MARK/, 'both repair lines are grouped in this packet');
  assert.match(op, /The pinned terms of task 3[\s\S]*Write: [^\n]*README\.md/, 'the remediation assignment is given unchanged');
  failHand(wt, ordinary);
  // The loop's own hand of task 3 carries both mapped repair lines as well.
  const looped = hand(x, {...P, unit: 'tasks', loop: {run: 'loop-repair', task: 3, attempt: 1, profile: 'executor'}}).id, lp = packetOf(wt, looped);
  assert.match(lp, /REPAIR-ONE-MARK/); assert.match(lp, /REPAIR-TWO-MARK/, 'the loop packet carries both grouped repair lines');
  failHand(wt, looped);
  // A non-reopened planner-only (Where: here: small local edit, Verify: command) task is refused by both the loop hand and the ordinary hand.
  inRepo(r2 => {
    const wt2 = reviewed(r2, REPAIR_MIXED.replace('Proof: passes', 'Proof: `test -f README.md` shows it').replace(/Where: here(\n?)$/, 'Where: here: small local edit$1'));
    start(ctx(wt2), {action: 'execute', ...P});
    const x2 = ctx(wt2, {launcher: fake().l});
    assert.throws(() => hand(x2, {...P, unit: 'tasks', loop: {run: 'loop-repair', task: 2, attempt: 1, profile: 'executor'}}), e => e instanceof Refusal && /^(planner-only|not-eligible|hand-not-allowed) \(/.test(e.message), 'the loop hand cannot take a planner-only task');
    assert.throws(() => hand(x2, {...P, unit: 'tasks', tasks: '2'}), e => e instanceof Refusal && /^(planner-only|not-eligible|hand-not-allowed) \(/.test(e.message), 'the ordinary hand cannot take a planner-only task');
  });
}));

// ---- hold and release (plan delivery-check-coordination, task 5): the completed check and the passing review stand while
// nothing they judged has changed, and a substantive change still takes them away.
test('coordination: hold continuity — a hold and its release keep the completed check and the passing review, and a substantive change still invalidates them', () => inRepo(repo => {
  // One task, whose proof the delivered file satisfies: the check has a passed proof and no flag.
  const plan = HPLAN().replace('`test -f search.txt` shows the file', '`test -f alpha.txt` shows the file').replace(/### 2\. Do more[\s\S]*$/, '');
  const wt = deliveredAt(repo, plan);
  const c = ctx(wt);
  start(c, {action: 'delivery-review', ...P});
  fill(join(drafts(wt), 'plan-ledger.delivery-review.md'));
  route(c, {action: 'delivery-review', ...P, route: 'passed', owner: 'test: the planner reviews it'});
  const held = deliverCheckCommand(c, {name: 'p1'}).dc;
  assert.ok(['passed', 'none declared'].includes(held.state), `the delivery check of this code completed: ${held.state}`);
  const base = reviewedPlan(wt, {name: 'p1', label: 'plan p1'}).commit, esOf = () => parseLedger(readFileSync(join(wt, 'plans/p1/ledger.md'), 'utf8')).entries;
  const before = needsFresh(wt, {name: 'p1', es: esOf(), dc: held, base});
  assert.ok(!before.missing, `the completed check is current before the hold: ${JSON.stringify(before)}`);
  // The owner holds the work and lets it go again: two commits, the same tree, so nothing reviewed has changed.
  hold(c, {name: 'p1', owner: 'stop for a day'});
  hold(c, {name: 'p1', go: true, owner: 'go ahead now'});
  const after = needsFresh(wt, {name: 'p1', es: esOf(), dc: held, base});
  assert.ok(!after.missing, `the completed check is not lost by a hold and release: ${JSON.stringify(after)}`);
  assert.deepEqual(after, before, 'a hold and its release alone change nothing the review is judged by');
  // A substantive change to reviewed inputs still invalidates the check.
  writeFileSync(join(wt, 'alpha.txt'), 'CHANGED-AFTER-THE-REVIEW\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'a substantive change');
  assert.equal(needsFresh(wt, {name: 'p1', es: esOf(), dc: held, base}).missing, true, 'a changed input needs a check of its own');
}));


// ---- pure re-review packet diff, finding and cost text over plain data.
test('pure packet diff section: heading names both ends, diff is fenced, no changes is said', () => {
  const d = packetDiffSection({from: 'aaaaaaa', to: 'bbbbbbb', diff: '--- a/x\n+++ b/x\n+new'});
  assert.equal(d.heading, 'Diff since the earlier review (aaaaaaa..bbbbbbb)');
  assert.match(d.body, /^`{4}diff\n--- a\/x\n\+\+\+ b\/x\n\+new\n`{4}$/);
  assert.deepEqual(packetDiffSection({from: 'a', to: 'b', diff: ''}), {heading: 'Diff since the earlier review (a..b)', body: 'no changes'});
});

test('pure finding section: newest entry gives finding lines, earlier entries are named, empty says none', () => {
  const entry = (number, route, body) => ({number, body, header: [{key: 'kind', value: 'plan-review'}, {key: 'route', value: route}]});
  const last = entry(5, 'findings', 'kind: plan-review\n- [open] FIVE · evidence: x\n- [note] NOTE · evidence: y\n');
  const earlier = [entry(2, 'findings', ''), entry(3, 'passed', ''), last];
  assert.deepEqual(settledFindings(earlier, last), [
    'Entry 5 (findings):',
    '- [open] FIVE · evidence: x',
    '- [note] NOTE · evidence: y',
    '',
    'The findings of the earlier entries 2, 3 were settled before entry 5.',
  ]);
  assert.deepEqual(settledFindings([last], last), ['Entry 5 (findings):', '- [open] FIVE · evidence: x', '- [note] NOTE · evidence: y']);
  const empty = entry(4, 'passed', 'kind: plan-review\n');
  assert.deepEqual(settledFindings([empty], empty), ['Entry 4 (passed):', 'no finding lines']);
});

test('pure cost text: launcher cost wins, zero reports none, session log prices or says unpriced, no log reports none', () => {
  assert.equal(costLine('$0.25', {tokens: {}}), 'cost: $0.25');
  assert.equal(costLine(null, null), 'cost: not reported by the launcher');
  assert.equal(costLine(null, {cost: 0.5, model: 'm', tokens: {input: 11, cacheWrite: 2, cacheRead: 3, output: 7}}),
    'cost: $0.50 (from the session log: 11 in, 2 cache-write, 3 cache-read, 7 out)');
  assert.equal(costLine(null, {cost: null, model: 'none-priced', tokens: {input: 1, cacheWrite: 0, cacheRead: 0, output: 2}}),
    'cost: unpriced, no price for none-priced (from the session log: 1 in, 0 cache-write, 0 cache-read, 2 out)');
  assert.equal(costLine(null, {cost: null, model: '', tokens: {input: 0, cacheWrite: 0, cacheRead: 0, output: 0}}),
    'cost: unpriced, no price for the model (from the session log: 0 in, 0 cache-write, 0 cache-read, 0 out)');
});

test('pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line', () => {
  const approved = {text: 'old', reasons: ['the reason']};
  let M = meaningReReview({meaningMoved: true, sinceMeaning: {text: '--- a\n+++ b\n-old\n+new'}, approved, meaningNow: 'new', meaningAtFrom: 'old', unapproved: false});
  assert.match(M.join('\n'), /The Meaning changed since the earlier review/);
  assert.match(M.join('\n'), /`{4}diff\n--- a\n\+\+\+ b\n-old\n\+new\n`{4}/);
  M = meaningReReview({meaningMoved: false, sinceMeaning: null, approved, meaningNow: 'new', meaningAtFrom: 'old', unapproved: false});
  const t = M.join('\n');
  assert.match(t, /Changed in wording only, as the planner says: the reason\. Judge that reason\./);
  assert.match(t, /Against the Meaning the owner last approved:/);
  assert.ok(!t.includes('Unchanged since its approval'));
  M = meaningReReview({meaningMoved: false, sinceMeaning: null, approved: {text: 'same', reasons: []}, meaningNow: 'same', meaningAtFrom: 'same', unapproved: false});
  assert.equal(M.join('\n'), 'Unchanged since its approval: yes.');
  M = meaningReReview({meaningMoved: false, sinceMeaning: null, approved: {text: 'same', reasons: []}, meaningNow: 'same', meaningAtFrom: 'same', unapproved: true});
  assert.equal(M.join('\n'), 'Unchanged since the earlier review; the owner has not approved it yet.');
});

test('grouped remediation: repairFindingsByTask and clearedFindingsFromFresh deduplicate multiple findings onto one task', async () => {
  const {repairFindingsByTask, clearedFindingsFromFresh} = await import('../../govkit/bin/lib/deliver-core.mjs');
  const pinned = {
    reviewEntry: 5,
    map: new Map([
      ['5.1', {id: '5.1', tasks: [3]}],
      ['5.2', {id: '5.2', tasks: [3]}],
      ['5.3', {id: '5.3', tasks: [4]}],
    ]),
  };
  const byTask = repairFindingsByTask(pinned);
  assert.deepEqual(byTask.get(3), ['5.1', '5.2']);
  assert.deepEqual(byTask.get(4), ['5.3']);
  assert.deepEqual(clearedFindingsFromFresh(pinned, {genuine: new Map([[3, {number: 7, drafted: false}]])}), ['5.1', '5.2']);
  assert.deepEqual(clearedFindingsFromFresh(pinned, {genuine: new Map([[3, {number: 7, drafted: false}], [4, {number: 8, drafted: false}]])}), ['5.1', '5.2', '5.3']);
});

test('grouped remediation: tasksPacket and loopInputsOf include all mapped findings for one remediation task and refuse Where: here', async () => {
  const {tasksPacket, loopInputsOf} = await import('../../govkit/bin/lib/hand-core.mjs');
  const {loadGatesConfig} = await import('../../govkit/bin/lib/gates-config.mjs');
  const {sha1} = await import('../../govkit/bin/lib/target.mjs');
  return inRepo(repo => {
  const planText = [
    '# Plan: grouped',
    '',
    'Status: approved',
    'Items: alpha',
    'Review: check',
    '',
    '## Executive summary',
    '- Grouped remediation.',
    '',
    '## Tasks',
    '',
    '### 1. Original task',
    '- Write: a.txt',
    '- Read: none',
    '- Proof: `echo ok`',
    '- Where: worker',
    '',
    '### 2. Grouped remediation',
    '- Write: b.txt',
    '- Read: none',
    '- Proof: `echo fixed`',
    '- Where: worker',
    '',
    '### 3. In-context remediation',
    'Write: c.txt',
    'Read: none',
    'Verify: command',
    'Proof: `echo here`',
    'Where: here: c.txt',
    '',
  ].join('\n');
  const plan = parsePlan(planText);
  const ledgerText = [
    'entry: 5',
    'kind: delivery-review',
    'record: plan-ledger',
    'plan: grouped',
    'action: delivery-review',
    'route: findings',
    'date: 2026-12-18',
    'session: s',
    'authority: none needed',
    'base: abc1234',
    'summary: two findings for remediation',
    '',
    '## Findings',
    '- [corrected] First issue · evidence: e1 · touches: delivery · settled: grouped into task 2',
    '- [corrected] Second issue · evidence: e2 · touches: delivery · settled: grouped into task 2',
    '- [corrected] Unrelated issue · evidence: e3 · touches: delivery · settled: task 1',
    '',
  ].join('\n');
  const pinned = {
    reviewEntry: 5,
    map: new Map([
      ['5.1', {id: '5.1', tasks: [2]}],
      ['5.2', {id: '5.2', tasks: [2]}],
      ['5.3', {id: '5.3', tasks: [1]}],
    ]),
  };
  const gatesConfig = loadGatesConfig(repo, {kitRoot}).config;
  const pkt = tasksPacket({
    text: planText,
    plan,
    tasks: [2],
    commit: 'abc1234',
    planFormat: 'plan',
    ledgerText,
    pinned,
    gatesConfig,
    pendingCount: 1,
    reopenedTasks: [2],
    freshWarmTasks: [],
  }, {sha1});
  const fixSection = pkt.inputs.find(i => i.heading === 'Delivery review entry 5: the lines to fix');
  assert.ok(fixSection);
  assert.match(fixSection.body, /First issue/);
  assert.match(fixSection.body, /Second issue/);
  assert.doesNotMatch(fixSection.body, /Unrelated issue/);

  const lp = loopInputsOf({
    text: planText,
    plan,
    loop: {run: 'r1', task: 2, attempt: 1, profile: 'executor', failure: null, diff: null},
    commit: 'abc1234',
    ledgerText,
    pinned,
    gatesConfig,
    pendingCount: 1,
    reopenedTasks: [2],
    freshWarmTasks: [],
  }, {sha1});
  assert.match(lp.inputs[0].body, /First issue/);
  assert.match(lp.inputs[0].body, /Second issue/);
  assert.doesNotMatch(lp.inputs[0].body, /Unrelated issue/);

  assert.throws(() => tasksPacket({
    text: planText,
    plan,
    tasks: [3],
    commit: 'abc1234',
    planFormat: 'plan',
    ledgerText,
    pinned,
    gatesConfig,
    pendingCount: 1,
    reopenedTasks: [],
    freshWarmTasks: [3],
  }, {sha1}), /planner-only/);
  assert.equal(plan.tasks.find(t => t.n === 3).where, 'here: c.txt');
  assert.throws(() => loopInputsOf({
    text: planText,
    plan,
    loop: {run: 'r1', task: 3, attempt: 1, profile: 'executor', failure: null, diff: null},
    commit: 'abc1234',
    ledgerText,
    pinned,
    gatesConfig,
    pendingCount: 1,
    reopenedTasks: [],
    freshWarmTasks: [3],
  }, {sha1}), /planner-only/);
  });
});
