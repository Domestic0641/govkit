// Repository tests for what the serial loop needs of hand-over and delivery: failed hand-overs, delivered task stability, reworded tasks, review filing, directions and stale proof checks.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readFileSync, mkdirSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {deliveredTasks, proveStaleTasks} from '../../govkit/bin/lib/deliver.mjs';
import {git, seed, approveIntent, ctx, PLAN, built} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, commitDraft} from './flow.mjs';
import {advance, next, start} from '../../govkit/bin/lib/milestones.mjs';
import {loopCommand, loopTasks} from '../../govkit/bin/lib/loop.mjs';
import {nextStepOf} from '../../govkit/bin/lib/advance-core.mjs';
import {inRepo, ctx as handCtx, begin, question, drafts, handJson, writeResult, fakeResearch, fake, reviewed, packetOf, cleanup} from './hand-shared.mjs';
import {updateStart} from '../../govkit/bin/lib/target.mjs';

after(cleanup);

function buildDelivered(repo) { seed(repo); approveIntent(repo); const wt = openAndPlan(repo, {}); passPlanReview(wt); execute(wt, 'p1'); return wt; }

test('a hand-over whose worker wrote no result fails, and waiting again leaves it exactly as it failed', () => {
  inRepo(repo => {
    begin(repo); writeFileSync(join(drafts(repo), 'research.question.md'), question(1, 'Q1'));
    const idle = {Status: 'idle', CreatedAt: '2026-12-08T10:00:00.000Z', UpdatedAt: '2026-12-08T10:12:30.000Z'};
    const {l} = fakeResearch(repo, {stop: {out: {}}, archive: {out: {}}, inspect: {out: idle}});
    const x = handCtx(repo, {launcher: l, env: {}}), r = hand(x, {name: 'p1', unit: 'research', wait: true});
    const id = r.id, file = join(repo, '.govkit', 'hand', id, 'hand.json');
    assert.equal(handWait(x, {id}).state, 'failed', 'the worker wrote no result');
    // Nothing is written while the result stays as it was, and the failed state stands.
    const before = readFileSync(file, 'utf8');
    const still = handWait(x, {id});
    assert.equal(still.state, 'failed'); assert.equal(readFileSync(file, 'utf8'), before, 'an unrepaired hand-over is left exactly as it failed');
  });
});

test('a later task committing its own files leaves an earlier task delivered; a change to the earlier task\'s file does not', () => {
  inRepo(repo => {
    const wt = built(repo, buildDelivered), commit = m => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); }, planPath = join(wt, 'plans/p1/change.md');
    assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'the first task delivered');
    // A second task, with files of its own, written into the plan: the first task's own terms are untouched.
    writeFileSync(planPath, readFileSync(planPath, 'utf8').replace(/\n+$/, '') + `

### 2. Add a second file

Realizes: Notes can be searched
Write: \`new: second.txt\`
Read: \`capabilities/notes.md\`
Verify: command
- 2.1 new: \`second.txt\`: the second file is made
Proof: \`test -f second.txt\` shows the file
Where: a worker
`);
    commit('the second task');
    assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'a plan text change outside the first task');
    writeFileSync(join(wt, 'second.txt'), 'SECOND\n'); commit('the second task\'s own file');
    assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'a later task\'s commit of its own files');
    writeFileSync(join(wt, 'search.txt'), 'CHANGED\n'); commit('a change to the first task\'s file');
    assert.deepEqual([...deliveredTasks(wt, 'p1')], [], 'a change to a file the first task names');
  });
});

test('a delivered task since reworded is refused at advance and loop start until --unchanged names the ones still done', () => {
  inRepo(repo => {
    seed(repo); approveIntent(repo);
    const wt = openAndPlan(repo, {}), commit = m => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); }, planPath = join(wt, 'plans/p1/change.md');
    const edit = fn => writeFileSync(planPath, fn(readFileSync(planPath, 'utf8')));
    edit(s => s.replace(/\n+$/, '') + '\n\n### 2. Add a second file\n\nRealizes: Notes can be searched\nWrite: `new: second.txt`\nRead: `capabilities/notes.md`\nVerify: command\n- 2.1 new: `second.txt`: the second file is made\nProof: `test -f second.txt` shows the file\nWhere: a worker\n');
    edit(s => s.replace('Where: here', 'Where: a worker')); commit('the second task');
    passPlanReview(wt); execute(wt, 'p1');
    writeFileSync(join(wt, 'second.txt'), 'SECOND\n');
    const draft = join(repo, 'evidence.md');
    writeFileSync(draft, 'entry: ?\nkind: evidence\nrecord: plan-ledger\nsummary: two\ntask: 2\noutcome: done\n\n## Done\nit\n');
    commitDraft(wt, 'p1', draft, 'execute', 'delivered', 'delivery-review');
    edit(s => s.replace('the second file is made', 'the second file is written').replace(/(\n- 1\.1[^\n]*)/, '$1, reworded'));
    writeFileSync(join(wt, 'search.txt'), 'CHANGED\n');
    commit('both reworded, task 1 code changed'); passPlanReview(wt);
    const x = ctx(wt), run = opts => advance(x, 'p1', opts);
    run({owner: 'yes'});
    // Task 1's code moved in Git so it is reopen-only; task 2 can be kept with --unchanged.
    const msg = /reworded-tasks .*can be kept \(code unchanged\): 2; can only be reopened \(code changed too\): 1\./;
    assert.throws(() => run({}), msg);
    assert.throws(() => loopCommand(x, {sub: 'start', name: 'p1'}), msg);
    run({unchanged: '2: same work'});
    assert.deepEqual([...deliveredTasks(wt, 'p1').keys()], [2], 'task 2 kept delivered, task 1 reopened');
  });
});

test('--direction commits the direction and resumes the worker; --fresh or a failed reopening gives a fresh one the same direction', () => {
  inRepo(repo => {
    const wt = reviewed(repo);
    start(handCtx(wt), {action: 'execute', name: 'p1'});
    const ended = {inspect: {out: {Status: 'idle'}}, send: {out: {}}, archive: {out: {}}, stop: {out: {}}};
    const f = fake(ended);
    let now = 0, revive = true;
    const reopen = {clock: () => now, pause: ms => { now += ms; if (revive) f.set({...ended, inspect: {out: {Status: 'running'}}}); }};
    const x = handCtx(wt, {launcher: f.l, env: {}, reopen});
    const give = extra => hand(x, {name: 'p1', unit: 'tasks', tasks: '1', ...extra});
    const settle = (id, extra) => { f.set(ended); if (extra) writeResult(wt, id, extra); return handWait(x, {id}); };
    const head = () => git(wt, 'rev-parse', 'HEAD'), ledger = () => readFileSync(join(wt, 'plans/p1/ledger.md'), 'utf8');
    const draft = () => join(drafts(wt), 'plan-ledger.evidence.md');
    const runs = () => f.calls().filter(c => c[0] === 'run').length;
    const refused = (extra, why) => { const before = head(); assert.throws(() => give(extra), why); assert.equal(head(), before, 'nothing is written'); };
    refused({direction: 'go'}, /no result to direct/);
    const blank = readFileSync(draft(), 'utf8');
    writeFileSync(draft(), 'entry: ?\nkind: evidence\nrecord: plan-ledger\nsummary: s\ntask: 1\noutcome: blocked\n\n## Findings\n- [open] stuck\n');
    refused({direction: 'go'}, /open finding/);
    writeFileSync(draft(), blank);

    const first = give({}).id;
    settle(first, {outcome: 'partly done'});
    writeFileSync(draft(), readFileSync(draft(), 'utf8').replace(/\n*$/, '\n') + '\n---\n\nentry: ?\nkind: evidence\nrecord: plan-ledger\nsummary: other\ntask: 2\noutcome: done\n\n## Done\nit\n');
    refused({direction: '  '}, /takes the text/);

    const second = give({direction: 'use the WORD\nand stop'});
    assert.match(second.output, new RegExp(`resumed: the session of ${first}`));
    assert.equal(runs(), 1, 'no new worker');
    assert.equal(handJson(wt, second.id).resumedFrom, first);
    assert.match(f.calls().find(c => c[0] === 'send').at(-1), /^You worked on this task earlier.* Read the file /);
    assert.match(ledger(), /## Direction\n> use the WORD\n> and stop/);
    assert.equal(git(wt, 'status', '--porcelain', '--', 'plans'), '', 'the direction is committed');
    assert.deepEqual(parseLedger(readFileSync(draft(), 'utf8')).entries.map(e => e.header.find(h => h.key === 'task').value), ['2']);
    assert.match(packetOf(wt, second.id), /The planner's direction\n\n> use the WORD/);
    assert.equal(settle(second.id, {outcome: 'partly done'}).state, 'returned', 'the ledger commit is not taken for the worker\'s edit');

    const third = give({direction: 'NEWER', fresh: true});
    assert.equal(runs(), 2);
    assert.match(packetOf(wt, third.id), /The planner's direction\n\n> NEWER/);
    settle(third.id);
    const fourth = give({direction: 'FROM THE LEDGER', fresh: true});
    const last = parseLedger(ledger()).entries.at(-1).body;
    assert.ok(last.includes('> FROM THE LEDGER') && !last.includes('NEWER'), 'an entry already in the ledger takes the new direction only');
    settle(fourth.id);

    revive = false;
    const fifth = give({direction: 'AGAIN'});
    assert.match(fifth.output, /not reopened: a1: the session did not reopen within 30 s; a fresh worker was started/);
    assert.equal(runs(), 4);
    settle(fifth.id, {outcome: 'done'});
    // Directing a done task files partly done + route: pending, keeps it in execute even after a real execute: delivered commit, and puts the direction in the packet.
    git(wt, 'commit', '-q', '--allow-empty', '-m', 'execute: delivered (plan p1)\n\nGovkit-Action: execute\nGovkit-Route: delivered\nGovkit-Target: plan p1\nGovkit-To: delivery-review');
    const sixth = give({direction: 'ONE MORE CHECK', fresh: true});
    assert.match(packetOf(wt, sixth.id), /The planner's direction\n\n> ONE MORE CHECK/);
    const lastEntry = parseLedger(ledger()).entries.at(-1);
    assert.equal(lastEntry.header.find(h => h.key === 'outcome').value, 'partly done');
    assert.equal(lastEntry.header.find(h => h.key === 'route').value, 'pending');
    assert.equal(next(ctx(wt), {name: 'p1'}).milestone, 'execute', 'next stays on execute after real delivered commit');
    assert.equal(nextStepOf({name: 'p1', stage: 'open', accepted: false, twoRoundsStop: false, openFindings: [], hasPlan: true, planReviewRequired: false, planReviewCurrent: true, reviewPending: false, disposed: null, text: readFileSync(join(wt, 'plans/p1/change.md'), 'utf8'), ledger: parseLedger(ledger()).entries, last: {action: 'execute', route: 'delivered'}, deliveryDue: 'first', reviewCurrent: true, confirm: false, drafted: false, ev: {checkCurrent: true, readiness: {ready: true}, verdict: {milestones: {delivered: {reviewerMode: 'fresh'}, accepted: {mode: 'owner-accept'}}}}}).step, 'execute');
    settle(sixth.id, {outcome: 'done'});
    rmSync(draft());
    assert.match(packetOf(wt, give({}).id), /The planner's direction\n\n> ONE MORE CHECK/);
  });
});

test('an evidence draft recorded before the update (a sha1 only) is replaced by the result while blank, and kept once typed into', () => {
  for (const typed of [false, true]) inRepo(repo => {
    const wt = reviewed(repo);
    start(handCtx(wt), {action: 'execute', name: 'p1'});
    const x = handCtx(wt, {launcher: fake({inspect: {out: {Status: 'idle'}}, send: {out: {}}, archive: {out: {}}, stop: {out: {}}}).l, env: {}});
    const file = join(drafts(wt), 'plan-ledger.evidence.md'), blank = readFileSync(file, 'utf8');
    updateStart(drafts(wt), cur => ({...cur, drafts: {...cur.drafts, 'plan-ledger.evidence.md': {path: file, sha1: 'from-before-the-update'}}}));
    const {id} = hand(x, {name: 'p1', unit: 'tasks', tasks: '1'});
    if (typed) writeFileSync(file, blank.replace(/^outcome:.*$/m, 'outcome: blocked'));
    writeResult(wt, id, {outcome: 'done'});
    assert.equal(handWait(x, {id}).state, 'returned');
    const outcomes = parseLedger(readFileSync(file, 'utf8')).entries.map(e => e.header.find(h => h.key === 'outcome').value);
    assert.deepEqual(outcomes, typed ? ['blocked', 'done'] : ['done']);
  });
});

test('a worker\'s cost, returned or failed, names the model in the agent record of the caller\'s PASEO_HOME', () => {
  for (const returned of [true, false]) inRepo(repo => {
    const wt = reviewed(repo), home = join(repo, '.govkit', 'paseo-home'), agents = join(home, 'agents', 'folder');
    mkdirSync(agents, {recursive: true});
    writeFileSync(join(agents, 'a1.json'), JSON.stringify({config: {model: 'recorded-model'}}));
    start(handCtx(wt), {action: 'execute', name: 'p1'});
    const idle = {Status: 'idle', Model: 'inspected-model', LastUsage: {InputTokens: 1, OutputTokens: 2}};
    const x = handCtx(wt, {launcher: fake({inspect: {out: idle}, stop: {out: {}}, archive: {out: {}}}).l, env: {PASEO_HOME: home}});
    const {id} = hand(x, {name: 'p1', unit: 'tasks', tasks: '1'});
    if (returned) writeResult(wt, id, {outcome: 'done'});
    assert.equal(handWait(x, {id}).state, returned ? 'returned' : 'failed');
    assert.equal(handJson(wt, id).usage.model, 'recorded-model');
  });
});

test('a finished task whose code moved is proven again in a clean snapshot: pass files done evidence, fail files partly done once, dryRun writes nothing', () => {
  inRepo(repo => {
    const wt = built(repo, buildDelivered), commit = m => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
    const ledgerPath = join(wt, 'plans/p1/ledger.md'), count = () => parseLedger(readFileSync(ledgerPath, 'utf8')).entries.length;
    const stamp = {date: '2026-12-22', session: 's1', base: 'abc1234'};
    writeFileSync(join(wt, 'search.txt'), 'MOVED\n'); commit('code moved');
    const before = git(wt, 'rev-parse', 'HEAD'), n0 = count();
    const dry = proveStaleTasks(wt, 'p1', {dryRun: true, stamp});
    assert.deepEqual(dry.wouldRun, [1]); assert.deepEqual(dry.ran, []);
    assert.equal(git(wt, 'rev-parse', 'HEAD'), before, 'dryRun writes nothing');
    assert.equal(count(), n0, 'dryRun appends no entry');
    const pass = proveStaleTasks(wt, 'p1', {stamp});
    assert.deepEqual(pass.passed, [1]); assert.equal(count(), n0 + 1);
    const e1 = parseLedger(readFileSync(ledgerPath, 'utf8')).entries.at(-1);
    assert.equal(e1.header.find(h => h.key === 'outcome').value, 'done');
    assert.match(e1.body, /Re-check \(entry 3\):/);
    assert.deepEqual([...deliveredTasks(wt, 'p1').keys()], [1], 'passing re-check keeps task delivered');
    // Remove search.txt in HEAD but leave an unsaved copy in the worktree: clean snapshot must fail.
    git(wt, 'rm', '-q', 'search.txt'); commit('removed search.txt');
    writeFileSync(join(wt, 'search.txt'), 'UNSAVED\n');
    const fail = proveStaleTasks(wt, 'p1', {stamp});
    assert.deepEqual(fail.failed, [1]);
    const e2 = parseLedger(readFileSync(ledgerPath, 'utf8')).entries.at(-1);
    assert.equal(e2.header.find(h => h.key === 'outcome').value, 'partly done');
    assert.match(e2.body, /Re-check \(entry 4\):/);
    assert.deepEqual(proveStaleTasks(wt, 'p1', {stamp}).ran, [], 'failed task is not proven twice');
  });
});

test('a finished task whose proof uses Git passes its re-check', () => {
  inRepo(repo => {
    seed(repo); approveIntent(repo);
    const wt = openAndPlan(repo, {plan: PLAN().replace(/^Proof: .*/m, 'Proof: `git ls-files --error-unmatch search.txt` lists the file')});
    passPlanReview(wt); execute(wt, 'p1');
    writeFileSync(join(wt, 'search.txt'), 'MOVED\n'); git(wt, 'commit', '-qam', 'code moved');
    const before = git(repo, 'worktree', 'list');
    assert.deepEqual(proveStaleTasks(wt, 'p1', {stamp: {date: '2026-12-22', session: 's1', base: 'abc1234'}}).passed, [1]);
    assert.equal(git(repo, 'worktree', 'list').split('\n').length, before.split('\n').length);
  });
});

test('V2: unanswered plan-review test case refuses advance --check and --owner; answered shows beside case with no new review; review due is not refused', () => {
  inRepo(repo => {
    seed(repo); approveIntent(repo);
    const planWithTest = PLAN()
      .replace('Where: here', 'Where: a worker')
      .replace('## Actions that need a yes\n\n- none: a fixture', '## Actions that need a yes\n\n- Push to origin')
      .replace(/### Tests\n[\s\S]*?(?=\n### 1\.)/, '### Tests\n- V1 [suite everyday] file exists · harm · `test -f search.txt` passes · cheaper: pure check · task 1\n');
    const wt = openAndPlan(repo, {plan: planWithTest});
    const planPath = join(wt, 'plans/p1/change.md'), ledgerPath = join(wt, 'plans/p1/ledger.md');
    writeFileSync(ledgerPath, '# Plan ledger: p1\n');
    git(wt, 'commit', '-qam', 'unapproved plan');
    const x = ctx(wt);

    // While a plan review is still due, advance --check is not refused for unanswered cases.
    assert.match(advance(x, 'p1', {check: true}).output, /plan-review will be handed/);

    // Pass plan review with one [note] test: case.
    passPlanReview(wt);
    const prRaw = readFileSync(ledgerPath, 'utf8');
    const updatedLedger = prRaw.replace(/## Findings\nnone\s*$/, '## Findings\n- [note] test: missing file case at a.mjs:7\n');
    assert.notEqual(updatedLedger, prRaw, 'plan review findings updated');
    writeFileSync(ledgerPath, updatedLedger);
    const prNum = parseLedger(updatedLedger).entries.findLast(e => e.header.find(h => h.key === 'kind')?.value === 'plan-review').number;
    const caseId = `${prNum}.1`;
    git(wt, 'commit', '-qam', 'review with test note');

    // Both --check and --owner are refused and write nothing.
    const headBefore = git(wt, 'rev-parse', 'HEAD'), ledgerBefore = readFileSync(ledgerPath, 'utf8');
    const re = new RegExp(`${caseId.replace('.', '\\.')}.*missing file case at a\\.mjs:7.*- ${caseId.replace('.', '\\.')}: V<n>.*- ${caseId.replace('.', '\\.')}: none: <why>`);
    assert.throws(() => advance(x, 'p1', {check: true}), re);
    assert.throws(() => advance(x, 'p1', {owner: 'yes'}), re);
    assert.equal(git(wt, 'rev-parse', 'HEAD'), headBefore, 'nothing committed');
    assert.equal(readFileSync(ledgerPath, 'utf8'), ledgerBefore, 'ledger unchanged');

    // With the answer added, no new review starts and the stop shows the answer beside its case.
    writeFileSync(planPath, readFileSync(planPath, 'utf8').replace(
      '- V1 [suite everyday] file exists · harm · `test -f search.txt` passes · cheaper: pure check · task 1',
      `- V1 [suite everyday] file exists · harm · \`test -f search.txt\` passes · cheaper: pure check · task 1\n- ${caseId}: V1`,
    ));
    const check = advance(x, 'p1', {check: true});
    assert.equal(check.transition, 'plan approved');
    assert.match(check.output, new RegExp(`- ${caseId.replace('.', '\\.')} test: missing file case at a\\.mjs:7 — V1`));
    assert.doesNotMatch(check.output, /plan-review will be handed/);
  });
});

test('V3: a 4-task loop with an instruction-only task omitting Profile assigns that task the planner tier', () => {
  inRepo(repo => {
    seed(repo); approveIntent(repo);
    const fourTaskPlan = PLAN()
      .replace(/Risk: \w+/, 'Risk: middle')
      .replace(/Openness: \w+/, 'Openness: middle')
      .replace(/Reach: \w+/, 'Reach: low')
      .replace('Where: here', 'Where: a worker')
      .replace(/\n+$/, '') + `

### 2. Update agent instructions

Realizes: Notes can be searched
Write: \`AGENTS.md\`
Read: \`capabilities/notes.md\`
Verify: command
- 2.1 \`AGENTS.md\`: add note
Proof: \`test -f AGENTS.md\` shows the file
Where: a worker

### 3. Add third file

Realizes: Notes can be searched
Write: \`new: third.txt\`
Read: \`capabilities/notes.md\`
Verify: command
- 3.1 new: \`third.txt\`: third file
Proof: \`test -f third.txt\` shows the file
Where: a worker

### 4. Add fourth file

Realizes: Notes can be searched
Write: \`new: fourth.txt\`
Read: \`capabilities/notes.md\`
Verify: command
- 4.1 new: \`fourth.txt\`: fourth file
Proof: \`test -f fourth.txt\` shows the file
Where: a worker
`;
    const wt = openAndPlan(repo, {plan: fourTaskPlan});
    passPlanReview(wt);
    const tasks = loopTasks(wt, 'p1');
    assert.deepEqual(tasks.map(t => [t.n, t.profile]), [
      [1, 'strong-executor'],
      [2, 'medium.planner'],
      [3, 'strong-executor'],
      [4, 'strong-executor'],
    ]);
  });
});
