// `govkit hand`, `govkit hand wait`, `govkit status`, the workspaces of open and withdrawn, and the independent review at the route; on scratch
// repositories with a fake `paseo` in the OS temp folder. The real `paseo` and `pi` are never called.
// This file: the packets, refusals, waits, review levels, workspaces and the corrections after the review of the hand-over.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {rmSync, readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, chmodSync, mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync, spawn} from 'node:child_process';
import {Refusal, start, holdsOfDraft, targetOf, sha1} from '../../govkit/bin/lib/action.mjs';
import {changedFilesLines} from '../../govkit/bin/lib/inputs.mjs';
import {hand, handWait, handStop, status, plannerHolds, refuseWhilePlanner, changeLockPath, researchPacket, tasksPacket, loopPacket, loopInputsOf, splitPacket, sizeOf} from '../../govkit/bin/lib/hand.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {renderCard} from '../../govkit/bin/lib/render.mjs';
import {newEntry, SEP, parseLedger, validateEntry} from '../../govkit/bin/lib/records.mjs';
import {git, intentDir, researchDraft, fill as fillFile, seed, approveIntent, checked, kitRoot, openChange, route, NO_HOST_CONFIG, firstLook, writeItem, itemBody} from './fixtures.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {draftsIn} from './flow.mjs';
import {modelsSet} from '../../govkit/bin/lib/models.mjs';
import {fake, fakeResearch, inRepo, ctx, refused, fillText, fill, HPLAN, begin, question, planned, P, drafts, passReview, delivered, packetOf, handJson, skeleton, writeResult, templates, cleanup, reviewDraft} from './hand-shared.mjs';

after(cleanup);

test('render: only keeps the templates listed; without it the worker card shows all four', () => {
  const doc = load(kitRoot);
  assert.equal(templates(renderCard(doc, 'worker', kitRoot, {whole: true})).length, 4);
  assert.deepEqual(templates(renderCard(doc, 'worker', kitRoot, {whole: true, only: [{id: 'plan-ledger', entry: 'evidence'}]})), ['plan-ledger › evidence']);
  assert.deepEqual(templates(renderCard(doc, 'worker', kitRoot, {whole: true, only: []})), [], 'a packet prints its template once, as the skeleton');
});

test('Phase 1 research uses verified primary placement', () => inRepo(repo => {
  const dir = begin(repo), {l, calls} = fakeResearch(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'QUESTION-ONE') .replace(/\n$/, '') + SEP + question(2, 'QUESTION-TWO'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research', questions: '2'});
  assert.match(r.id, /^research-\d{14}$/);
  const p = packetOf(repo, r.id);
  assert.deepEqual(templates(p), []);
  assert.ok(p.includes('QUESTION-TWO') && !p.includes('QUESTION-ONE'));
  assert.ok(!p.includes('## Why') && !p.includes('governance-ledger'), 'nothing of the other drafts');
  assert.ok(p.includes('## Rule `research` · Research') && p.includes('## Rule `findings` · Findings') && !p.includes('govkit rule'), 'a worker gets its rules whole: it cannot run a command to read one');
  assert.match(p, /^# Inputs\n\n- Target: plan p1\n- Unit: research 2\n/);
  assert.ok(p.includes(`- Work in: ${repo}\n- Commit nothing in the change worktree.\n- Write your result to: ${join(repo, '.govkit', 'hand', r.id, 'result.md')}`));
  assert.match(skeleton(p), /^entry: \?\nkind: report\nrecord: research\naction: planning\nroute: pending\n/);
  const run = calls().find(c => c[0] === 'run');
  assert.deepEqual(run.slice(run.indexOf('--title'), run.indexOf('--title') + 2), ['--title', 'research 2 · p1']);
  assert.ok(run.includes('--workspace'));
  assert.equal(run[run.indexOf('--workspace') + 1], 'primary');
  assert.equal(run[run.indexOf('--cwd') + 1], repo);
  assert.ok(!run.includes('--new-workspace') && run.includes('govkit-unit=research') && run.includes(`govkit-hand=${r.id}`) && run.includes('govkit-plan=p1'));
  assert.ok(run.includes('claude-bridge/claude-sonnet-5-5'));
  assert.match(run.at(-1), /^Read the file .*packet\.md in full and do exactly what it says\. Commit nothing in the change worktree\./);
  assert.ok(!calls().some(c => c[0] === 'workspace' && c[1] === 'create'), 'the verified primary workspace is reused');
  assert.match(r.output, /^workspace: primary checkout \(primary\)$/m);
  const h = handJson(repo, r.id);
  assert.equal(h.state, 'running'); assert.equal(h.ref, 'a1'); assert.equal(h.workspace, 'primary'); assert.deepEqual(h.numbers, [2]); assert.equal(h.action, 'planning');
  assert.match(r.output, /Then: govkit hand wait research-\d{14}\n$/);
}));

test('B packet tasks: the tasks asked, their actions line, the Meaning they realize, Tests and Documentation; evidence entries per task', () => inRepo(repo => {
  const wt = planned(repo); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l, calls} = fake(), r = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '2'}), p = packetOf(wt, r.id);
  assert.deepEqual(templates(p), []);
  assert.ok(p.includes('TASK-TWO-MARK') && !p.includes('TASK-ONE-MARK') && p.includes('TESTS-MARK'));
  assert.ok(p.includes('### Meaning: Decisions') && p.includes('### Meaning: Executive summary') && !p.includes('### Meaning: How each scenario is shown') && !p.includes('### Meaning: Not included'), 'task 2 realizes Decisions: no scenario rows');
  assert.ok(p.includes('### Tests') && p.includes('### Documentation'));
  assert.match(skeleton(p), /\ntask: 2\n/);
  assert.ok(p.includes('\nActions: ACTION-TWO-MARK\n') && p.includes('take only those actions'), 'the task\'s Actions line reaches the packet, which says the worker takes only those');
  const one = packetOf(wt, hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'tasks', tasks: '1'}).id);
  assert.ok(one.includes('### Meaning: How each scenario is shown (the rows for the requirements these tasks realize)\n\n| Item |') && one.includes('| alpha | Notes can be searched | A word finds a note |') && !one.includes('### Meaning: Decisions'));
  assert.equal(calls().find(c => c[0] === 'run').at(calls().find(c => c[0] === 'run').indexOf('--title') + 1), 'execution · tasks 2 · p1');
  assert.ok(calls().some(c => c[0] === 'workspace' && c[1] === 'create' && c.includes(wt) && c.includes('p1')));
  const two = hand(ctx(wt, {launcher: fake({inspect: {out: {Status: 'idle'}}}).l}), {...P, unit: 'tasks', tasks: '1,2'});
  assert.equal(skeleton(packetOf(wt, two.id)).split(SEP).length, 2);
}));

test('B packet plan-review and delivery-review: purpose, items, requirements now, plan; evidence, range and stat for delivery', () => inRepo(repo => {
  const wt = planned(repo);
  start(ctx(wt), {action: 'plan-review', ...P});
  const {l, calls} = fake(), r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), p = packetOf(wt, r.id);
  assert.deepEqual(templates(p), []);
  // The packet's unit, in order: the purpose of each capability the items touch, each item's file, the requirements now, the plan.
  const unit = p.slice(p.indexOf('## The unit'));
  const heads = [...unit.matchAll(/^### (.+)$/gm)].map(m => m[1]).filter(h => !/^((Added|Changed|Removed) requirements|Requirement:|Scenario:|R\d)/.test(h));
  assert.deepEqual(heads.slice(0, 5), ['Review level', 'Purpose: notes', 'Item: alpha', 'Requirements now: notes', 'The plan']);
  assert.match(unit, /at the level check\. Do these steps/);
  assert.ok(unit.includes('Check the tasks against the meaning') && !unit.includes('Review the risks') && !unit.includes('Challenge the'), 'a check packet holds the check steps only');
  assert.match(unit, /### Purpose: notes\n\n`{4}markdown\n# notes\n[\s\S]*keeps notes\./);
  assert.match(unit, /### Item: alpha\n\n`{4}markdown\n# It works\n[\s\S]*#### Requirement: Notes can be searched\n[\s\S]*- status: wanted\n/);
  assert.ok(!unit.includes('Notes have tags'), 'beta is not an item of the plan');
  assert.match(unit, /### Requirements now: notes\n\n`{4}markdown\n# notes\n[\s\S]*### Requirement: Notes survive a restart \(R1\)\n/);
  assert.ok(unit.includes('TASK-ONE-MARK') && !unit.includes('### Evidence'));
  assert.ok(calls().find(c => c[0] === 'run').includes('claude-bridge/claude-fable-5-2'));
  assert.equal(handJson(wt, r.id).role, 'plan-reviewer');
  // the hand is taken, then the review passes, then delivery
  writeResult(wt, r.id); handWait(ctx(wt, {launcher: l}), {id: r.id});
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  delivered(wt);
  const sd = start(ctx(wt), {action: 'delivery-review', ...P, full: true}).output;
  assert.match(sd, /## Changed files\n\n- alpha\.txt · no task\n\n/);
  assert.ok(!/plans\/p1/.test(sd.slice(sd.indexOf('## Changed files'), sd.indexOf('## Requirements now'))));
  const d = hand(ctx(wt, {launcher: l}), {...P, unit: 'delivery-review'}), q = packetOf(wt, d.id);
  assert.deepEqual(templates(q), []);
  assert.ok(q.includes('### Item: alpha') && q.includes('### Requirements now: notes'));
  assert.ok(q.includes('### Evidence entry') && q.includes('EVIDENCE-MARK') && q.includes('### Range') && /[0-9a-f]+\.\.[0-9a-f]+/.test(q) && q.includes('alpha.txt'));
  assert.equal(handJson(wt, d.id).role, 'delivery-reviewer');
  assert.ok(q.includes('# Standards'));
  assert.match(q, /### Changed files\n\n- alpha\.txt · no task\n/);
  // The packet carries the mechanical check, the steps of the card, and a skeleton with the check already written in.
  assert.match(q, /### Mechanical check\n\n`{4}text\nTasks: all\.[\s\S]*unplanned file \(1\)/);
  assert.ok(q.includes('### Steps to do') && q.includes('This is the delivery review. Do these steps'));
  assert.match(skeleton(q), /## Proofs run\n- task 1 · `test -f search\.txt` · exit 1[\s\S]*observation: not run by the command[\s\S]*## Mechanical check\n- Size: 1 file changed/);
  // A file named in a task's prose alone is not its writable step; only a task that writes that exact file is credited.
  const text = readFileSync(join(wt, 'plans', 'p1', 'plan.md'), 'utf8');
  assert.deepEqual(changedFilesLines(wt, 'p1', text.replace('shows the file', 'shows the file for alpha.txt')), ['- alpha.txt · no task']);
  assert.deepEqual(changedFilesLines(wt, 'p1', text.replace('shows the file', 'see xalpha.txt')), ['- alpha.txt · no task']);
  assert.deepEqual(changedFilesLines(wt, 'p1', text.replace('`new: search.txt`', '`new: search.txt` `new: alpha.txt`')), ['- alpha.txt · task 1']);
}));


// A plan with ratings that leave the simple path: its delivery draft holds no section only simple work is asked, and the handed packet's skeleton must agree.
const RATED_HPLAN = () => HPLAN().replace(/^Review: .*\nWhy: .*/m, 'Risk: low: nothing is published\nOpenness: low: one clear way\nReach: high: more files')
  .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered');
test('B packet delivery-review: the handed skeleton holds the headings due for the plan, the same as its delivery draft, so record submit refuses none of them', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, RATED_HPLAN()), {l} = fake();
  // the plan has ratings, so its first review is a fresh reviewer's
  start(ctx(wt), {action: 'plan-review', ...P});
  const pr = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  writeResult(wt, pr.id); handWait(ctx(wt, {launcher: l}), {id: pr.id});
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  delivered(wt);
  start(ctx(wt), {action: 'delivery-review', ...P, full: true});
  const d = hand(ctx(wt, {launcher: l}), {...P, unit: 'delivery-review'}), sk = skeleton(packetOf(wt, d.id));
  const heads = text => [...text.matchAll(/^## (.+)$/gm)].map(m => m[1]);
  const draftText = readFileSync(join(drafts(wt), 'plan-ledger.delivery-review.md'), 'utf8');
  assert.deepEqual(heads(sk), heads(draftText), 'the handed skeleton has the plan draft\'s due headings, in its order');
  assert.ok(!heads(sk).includes('Does the result stay within its listed parts, its ratings and every requirement the item did not name?'), 'the section asked only of simple work is not in it');
  // Filled as a worker leaves it, the skeleton passes the heading check `record submit` makes for this plan and scope: no heading is refused.
  const entry = parseLedger(fillText(sk)).entries[0], holds = holdsOfDraft(wt, targetOf('p1'), 'plan-ledger.delivery-review.md');
  assert.deepEqual(validateEntry(kitRoot, entry, holds).filter(m => /headings?/.test(m)), []);
}));

const noHand = repo => !existsSync(join(repo, '.govkit', 'hand')) || readdirSync(join(repo, '.govkit', 'hand')).length === 0;
test('B refusals: not-started, wrong-unit, wrong-checkout, no-launcher, no-questions, no-such-task, dirty-worktree, no-such-model; nothing written', () => inRepo(repo => {
  const {l, calls} = fake();
  refused('not-started', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}));
  const dir = begin(repo);
  for (const k of ['question', 'report', 'note']) researchDraft(repo, k);
  refused('wrong-unit', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'tasks', tasks: '1'}), /planning cannot hand tasks; it can hand planning, research/);
  refused('no-launcher', () => hand(ctx(repo), {name: 'p1', unit: 'research'}));
  refused('no-questions', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), /not filled in/);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  refused('no-questions', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research', questions: '2'}), /no question 2/);
  writeFileSync(join(dir, 'research.question.md'), 'not a ledger\n\n---\n\nentry: ?\nbad line here\n');
  refused('no-questions', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}));
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  refused('no-such-model', () => hand(ctx(repo, {launcher: fake({'provider models pi': {out: ['other']}}).l}), {name: 'p1', unit: 'research'}));
  hand(ctx(repo, {launcher: fakeResearch(repo, {'provider models pi': {err: 'cannot say', code: 1}}).l}), {name: 'p1', unit: 'research'});   // null: accepted
  rmSync(join(repo, '.govkit', 'hand'), {recursive: true});
  const wt = planned(repo, undefined, true);
  refused('wrong-checkout', () => hand(ctx(repo, {launcher: l}), {...P, unit: 'plan-review'}));
  start(ctx(wt), {action: 'plan-review', ...P});
  writeFileSync(join(wt, 'README.md'), 'changed\n');
  refused('dirty-worktree', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), /README\.md/);
  git(wt, 'checkout', 'README.md');
  passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  refused('no-such-task', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks'}), /give --tasks/);
  refused('no-such-task', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '3'}), /no task 3/);
  assert.ok(noHand(wt) && noHand(repo));
  assert.ok(!calls().some(c => c[0] === 'run'));
}));

test('model: --model runs one hand-over on that model, a change\'s choice reaches its hand-overs, a refused model names its level and writes nothing', () => inRepo(repo => {
  const wt = planned(repo); passReview(wt); start(ctx(wt), {action: 'execute', ...P});
  const used = f => { const run = f.calls().find(c => c[0] === 'run'); return [run[run.indexOf('--model') + 1], run[run.indexOf('--thinking') + 1]]; };
  const handOnce = (extra, over) => { const f = fake(over); const r = hand(ctx(wt, {launcher: f.l}), {...P, unit: 'tasks', tasks: '1', ...extra}); return {f, r}; };
  const one = handOnce({model: 'claude-bridge/claude-opus-5-5', thinking: 'high'});
  assert.deepEqual(used(one.f), ['claude-bridge/claude-opus-5-5', 'high']);
  assert.equal(handJson(wt, one.r.id).modelLevel, 'hand-over'); assert.equal(handJson(wt, one.r.id).thinkingLevel, 'hand-over');
  const next = handOnce({});
  assert.deepEqual(used(next.f), ['claude-bridge/claude-sonnet-5-5', 'medium'], 'the next hand-over is back on the role\'s choice');
  assert.equal(handJson(wt, next.r.id).modelLevel, 'kit');
  modelsSet(ctx(repo), {plan: 'p1', role: 'worker', model: 'claude-bridge/claude-fable-5-2', owner: 'fable for p1'});
  const changed = handOnce({});
  assert.deepEqual(used(changed.f), ['claude-bridge/claude-fable-5-2', 'medium']);
  assert.equal(handJson(wt, changed.r.id).modelLevel, 'change');
  const count = () => readdirSync(join(wt, '.govkit', 'hand')).length, before = count();
  refused('no-such-model', () => hand(ctx(wt, {launcher: fake({'provider models pi': {out: ['other']}}).l}), {...P, unit: 'tasks', tasks: '1'}), /claude-fable-5-2.*chosen at the change level/);
  refused('no-such-model', () => hand(ctx(wt, {launcher: fake({'provider models pi': {out: ['other']}}).l}), {...P, unit: 'tasks', tasks: '1', model: 'gone'}), /gone.*chosen at the hand-over level/);
  assert.equal(count(), before, 'nothing was written');
  writeFileSync(join(repo, 'govkit.yaml'), 'models:\n  worker: {model: x}\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'bad models');
  refused('bad-model-choice', () => hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'tasks', tasks: '1'}), /govkit\.yaml.*inline/);
  assert.equal(count(), before);
}));

test('B launch-failed leaves no hand folder; worker-out blocks a second hand, a stale one is marked failed', () => inRepo(repo => {
  const dir = begin(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  refused('launch-failed', () => hand(ctx(repo, {launcher: fakeResearch(repo, {run: {err: 'daemon down', code: 1}}).l}), {name: 'p1', unit: 'research'}), /daemon down/);
  assert.ok(noHand(repo));
  const {l, set} = fakeResearch(repo, {inspect: {out: {Status: 'running'}}});
  const first = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  refused('worker-out', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), new RegExp(first.id));
  set({inspect: {out: {Status: 'idle'}}});
  const second = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  assert.notEqual(second.id, first.id);
  assert.equal(handJson(repo, first.id).state, 'failed');
}));

test('wait: running at the timeout changes nothing; failed with no result and with a wrong entry, with the last words', () => inRepo(repo => {
  const dir = begin(repo);
  for (const k of ['question', 'report', 'note']) researchDraft(repo, k);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const {l, set} = fakeResearch(repo, {inspect: {out: {Status: 'running'}}});
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), before = readFileSync(join(repo, '.govkit', 'hand', r.id, 'hand.json'), 'utf8');
  const w = handWait(ctx(repo, {launcher: l}), {id: r.id, timeout: 0});
  assert.equal(w.state, 'running'); assert.match(w.output, /still running after \d+ s \(session a1\); wait again: govkit hand wait /);
  assert.equal(readFileSync(join(repo, '.govkit', 'hand', r.id, 'hand.json'), 'utf8'), before);
  set({inspect: {out: {Status: 'idle'}}});
  const f = handWait(ctx(repo, {launcher: l}), {id: r.id});
  assert.equal(f.state, 'failed'); assert.match(f.output, /no result file[\s\S]*the last words/);
  assert.equal(handJson(repo, r.id).state, 'failed');
  assert.equal(handWait(ctx(repo, {launcher: l}), {id: r.id}).state, 'failed');
  // a wrong entry: the fake worker writes an evidence entry for a research hand
  const wrong = fillText(newEntry(kitRoot, 'plan-ledger', 'evidence', {plan: 'p1', action: 'planning', route: 'pending', date: 'd', session: 's', base: 'b'}));
  const {l: l2} = fakeResearch(repo, {run: {out: {id: 'a2', cwd: repo}, result: wrong}});
  const r2 = hand(ctx(repo, {launcher: l2}), {name: 'p1', unit: 'research'});
  const f2 = handWait(ctx(repo, {launcher: l2}), {id: r2.id});
  assert.equal(f2.state, 'failed'); assert.match(f2.output, /"kind" is "evidence", not "report"/);
  assert.equal(readFileSync(join(dir, 'research.report.md'), 'utf8').includes('Filled in.'), false);
}));

test('wait: a result in a code fence, or with CRLF line ends and a BOM, is taken as the entries; prose before the entry still fails', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo, {inspect: {out: {Status: 'idle'}}});
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const text = () => fillText(skeleton(packetOf(repo, id)), {summary: 'RESULT-MARK'});
  let id;
  for (const [wrap, want] of [[t => '```markdown\n' + t + '```\n', 'returned'], [t => '\uFEFF\n' + t.replace(/\n/g, '\r\n'), 'returned'], [t => 'Here is the result:\n\n' + t, 'failed']]) {
    id = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}).id;
    writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), wrap(text()));
    const w = handWait(ctx(repo, {launcher: l}), {id});
    assert.equal(w.state, want);
    if (want === 'failed') assert.match(w.output, /the result holds text before its first entry/);
    else { const r = readFileSync(join(dir, 'research.report.md'), 'utf8'); assert.ok(r.includes('RESULT-MARK') && !r.includes('```') && !r.includes('\r')); rmSync(join(dir, 'research.report.md')); }
  }
  assert.ok(packetOf(repo, id).includes('The result file is plain text that begins with the line "entry:"; do not put it in a code fence.'));
}));

test('wait: returned and taken for research and tasks (appended to a touched draft); a second wait changes nothing', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'REPORT-MARK', outcome: 'answered'});
  const w = handWait(ctx(repo, {launcher: l}), {id: r.id});
  assert.equal(w.state, 'returned'); assert.match(w.output, /\ncost: 0\.25\n/);
  const report = readFileSync(join(dir, 'research.report.md'), 'utf8');
  assert.ok(report.startsWith('entry: ?\nkind: report') && report.includes('summary: REPORT-MARK') && report.split(SEP).length === 1);
  const h = handJson(repo, r.id); assert.equal(h.taken, true); assert.equal(h.cost, 0.25); assert.equal(h.state, 'returned');
  assert.equal(handWait(ctx(repo, {launcher: l}), {id: r.id}).state, 'returned');
  assert.equal(readFileSync(join(dir, 'research.report.md'), 'utf8'), report);
  // tasks: the evidence draft already holds an entry, so the returned ones are appended
  const wt = planned(repo, undefined, true); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const ev = join(drafts(wt), 'plan-ledger.evidence.md');
  fill(ev, {summary: 'MINE', outcome: 'done', task: '1'});
  const {l: taskHost} = fake();
  const t = hand(ctx(wt, {launcher: taskHost}), {...P, unit: 'tasks', tasks: '1,2'});
  writeResult(wt, t.id, {outcome: 'done'});
  assert.equal(handWait(ctx(wt, {launcher: taskHost}), {id: t.id}).state, 'returned');
  const text = readFileSync(ev, 'utf8');
  assert.equal(text.split(SEP).length, 3); assert.ok(text.includes('summary: MINE') && text.includes('task: 2'));
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  assert.equal((git(wt, 'show', 'HEAD:plans/p1/ledger.md').match(/kind: evidence/g) ?? []).length, 3);
}));

test('a taken evidence entry names its worker', () => inRepo(repo => {
  const {l} = fake(), wt = planned(repo, undefined, false); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const t = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1,2'});
  assert.match(skeleton(packetOf(wt, t.id)), /^outcome:.*\nworker:\n/m);
  writeResult(wt, t.id, {outcome: 'done', worker: 'made up'});
  assert.equal(handWait(ctx(wt, {launcher: l}), {id: t.id}).state, 'returned');
  const entries = readFileSync(join(drafts(wt), 'plan-ledger.evidence.md'), 'utf8').split(SEP);
  assert.equal(entries.length, 2);
  for (const e of entries) assert.ok(e.includes(`\nworker: ${t.id} · claude-bridge/claude-sonnet-5-5\n`), e.slice(0, 400));
}));

test('D independent review: needs-independent; the returned review committed as written; review-edited', () => inRepo(repo => {
  const wt = planned(repo, 'review'), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  fill(reviewDraft(wt));
  refused('needs-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}), /run: govkit hand p1 --unit plan-review/);
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  writeResult(wt, r.id);
  handWait(ctx(wt, {launcher: l}), {id: r.id});
  const taken = readFileSync(reviewDraft(wt), 'utf8');
  assert.match(taken, /^reviewer: independent · claude-bridge\/claude-fable-5-2$/m);
  writeFileSync(reviewDraft(wt), taken.replace('Filled in.', 'Edited.'));
  refused('review-edited', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}));
  writeFileSync(reviewDraft(wt), taken);
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /kind: plan-review[\s\S]*reviewer: independent · claude-bridge\/claude-fable-5-2/);
}));

for (const [level, challenge] of [['challenge', true], ['review', false]]) test(`B the plan-review packet at the level ${level} holds ${challenge ? 'every step' : 'the steps up to review'}`, () => inRepo(repo => {
  const wt = planned(repo, level);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = packetOf(wt, hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'plan-review'}).id);
  assert.ok(p.includes(`at the level ${level}. Do these steps`) && p.includes('Review the risks and assumptions') && p.includes('Challenge the alternatives') === challenge);
  assert.match(p, new RegExp(`^level: ${level}$`, 'm'));
}));

test('D a plan at the level check needs no independent review, and refuses a draft that claims one', () => inRepo(repo => {
  const wt = planned(repo);
  start(ctx(wt), {action: 'plan-review', ...P});
  fill(reviewDraft(wt), {reviewer: 'independent · someone'});
  refused('not-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}));
  start(ctx(wt), {action: 'plan-review', ...P, fresh: true});
  fill(reviewDraft(wt));
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /reviewer: same context · model unknown/);
}));

test('C workspaces: start makes none; open prints the workspace line on the worktree with a launcher; no line and no call without one', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'});
  const {l, calls} = fake();
  const s = start(ctx(repo, {launcher: l}), {action: 'planning', name: 'p1'});
  assert.ok(!s.output.includes('workspace:'));
  assert.equal(calls().length, 0);
  firstLook(ctx(repo), 'p1');
  const o = openChange(ctx(repo, {launcher: fake({'workspace create': {err: 'no daemon', code: 1}}).l}), {name: 'p1', items: 'alpha'});
  assert.match(o.output, /^workspace: not made \(no daemon\)$/m);
  assert.ok(existsSync(o.worktree));
}));

test('C withdrawn archives the plan\'s workspace on the primary and leaves the one on the change\'s folder', () => inRepo(repo => {
  begin(repo);
  firstLook(ctx(repo), 'p1');
  const o = openChange(ctx(repo), {name: 'p1', items: 'alpha'}), wt = o.worktree;
  const list = [{workspaceId: 'wA', name: 'p1', cwd: repo}, {workspaceId: 'wB', name: 'p1', cwd: wt}, {workspaceId: 'wC', name: 'other', cwd: repo}, {workspaceId: 'wD', name: 'p1', cwd: '/elsewhere'}];
  const {l, calls} = fake({'project ls': {out: [{projectId: 'p1', path: repo}]}, 'workspace ls': {out: list}, 'workspace archive': {out: ''}, 'workspace archive wB': {err: 'busy', code: 1}});
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const out = route(ctx(wt, {launcher: l}), {action: 'planning', name: 'p1', route: 'withdrawn', owner: 'drop this plan'}).output;
  assert.deepEqual(calls().filter(c => c[1] === 'archive').map(c => c[2]), ['wA']);
  assert.match(out, /^removed: workspace p1 \(wA, archived\)$/m);
  assert.doesNotMatch(out, /wB/, 'the workspace on the change\'s folder is left, not archived');
}));

test('C open with a launcher names the plan workspace on the worktree; status lists capabilities, wanted items, open plans and workers', () => inRepo(repo => {
  begin(repo);
  firstLook(ctx(repo), 'p1');
  const {l, calls} = fake(), o = openChange(ctx(repo, {launcher: l}), {name: 'p1', items: 'alpha'});
  assert.match(o.output, /^workspace: p1 \(w1\)$/m);
  assert.ok(calls().some(c => c[0] === 'workspace' && c[1] === 'create' && c.includes(o.worktree) && c.includes('p1')));
  const wt = o.worktree;
  writeFileSync(join(wt, 'plans/p1/plan.md'), HPLAN());
  fillFile(join(drafts(wt), 'plan-ledger.approval.md'));
  checked(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'yes'});
  start(ctx(wt), {action: 'plan-review', ...P});
  const {l: l2} = fake({inspect: {out: {Status: 'running'}}}), r = hand(ctx(wt, {launcher: l2}), {...P, unit: 'plan-review'});
  const out = status(ctx(repo, {launcher: l2})).output;
  assert.match(out, /^## Capabilities\n\n- notes: 1 requirement\n\n## Wanted items\n\n- alpha: outcome of alpha — in progress: plan p1 · touches notes · depends on nothing\n- beta: outcome of beta — ready · touches notes · depends on nothing\n\n/);
  assert.match(out, /## Open plans\n\n- p1 \(items alpha\): next plan-review\n {2}- cost so far: /);
  assert.ok(out.includes(`## Workers\n\n- ${r.id}: plan-review for plan p1 · out for 0 minutes · session a1 · claude-bridge/claude-fable-5-2`));
}));

test('status with nothing says none under each heading', () => inRepo(repo => {
  assert.equal(status(ctx(repo)).output, '## Capabilities\n\nnone\n\n## Wanted items\n\nnone\n\n## Open plans\n\nnone\n\n## Workers\n\nnone\n');
}));

test('govkit.mjs: hand and status verbs, with GOVKIT_LAUNCHER=none', () => inRepo(repo => {
  const KIT = join(kitRoot, 'bin', 'govkit.mjs'), run = (...a) => spawnSync('node', [KIT, ...a], {cwd: repo, encoding: 'utf8', env: {...process.env, PI_MODEL: '', GOVKIT_LAUNCHER: 'none', XDG_CONFIG_HOME: NO_HOST_CONFIG}});
  const s = run('status'); assert.equal(s.status, 0); assert.match(s.stdout, /^## Capabilities\n\nnone\n/);
  assert.match(run('hand', 'p1').stderr, /hand needs --unit/);
  assert.match(run('hand', 'wait', 'research-20260101000000', '--unit', 'x').stderr, /--unit is not an option of hand/);
  assert.match(run('hand', 'wait', 'nope').stderr, /^no-such-hand \(retry-safe\)/);
  assert.match(run('hand', 'p1', '--unit', 'research').stderr, /^not-started \(retry-safe\)/);
  begin(repo);
  writeFileSync(join(intentDir(repo, 'p1'), 'research.question.md'), question(1, 'Q1'));
  assert.match(run('hand', 'p1', '--unit', 'research').stderr, /^no-launcher \(stop\)/);
  assert.match(run('help').stdout, /govkit hand wait <id>/);
}));

// ---- the corrections after the review of the hand-over
const startJson = wt => JSON.parse(readFileSync(join(drafts(wt), '.start.json'), 'utf8'));
const commitFile = (wt, name) => { writeFileSync(join(wt, name), 'x\n'); git(wt, 'add', name); git(wt, 'commit', '-q', '-m', name); };
const takeReview = (wt, l) => { const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}); writeResult(wt, r.id); handWait(ctx(wt, {launcher: l}), {id: r.id}); return r; };

test('fix 1: a review whose branch moved since it was handed is failed and not taken; the record keeps the hand head', () => inRepo(repo => {
  const wt = planned(repo, 'review'), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  const before = readFileSync(reviewDraft(wt), 'utf8');
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  writeResult(wt, r.id);
  commitFile(wt, 'moved.txt');
  const w = handWait(ctx(wt, {launcher: l}), {id: r.id});
  assert.equal(w.state, 'failed'); assert.match(w.output, /branch moved since the review was handed; hand it again/);
  assert.equal(handJson(wt, r.id).state, 'failed');
  assert.equal(readFileSync(reviewDraft(wt), 'utf8'), before);
  assert.equal(startJson(wt).independent, undefined);
  const r2 = takeReview(wt, l);
  assert.equal(startJson(wt).independent.head, handJson(wt, r2.id).head);
}));

test('fix 2: a taken review is committed as written even when the plan says no; the caller may review in its own name', () => inRepo(repo => {
  const wt = planned(repo), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  takeReview(wt, l);
  const taken = readFileSync(reviewDraft(wt), 'utf8');
  writeFileSync(reviewDraft(wt), taken.replace('Filled in.', 'Edited.'));
  refused('review-edited', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}));
  refused('review-edited', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'blocked'}));
  writeFileSync(reviewDraft(wt), taken.replace('Filled in.', 'Edited.').replace(/^reviewer: .*$/m, 'reviewer: same context · model unknown'));
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /reviewer: same context · model unknown/);
}));

test('fix 3: a draft claiming an independent review needs one taken at this HEAD, on every route (blocked included)', () => inRepo(repo => {
  const wt = planned(repo), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  fill(reviewDraft(wt), {reviewer: 'independent · someone'});
  refused('not-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'blocked'}));
  start(ctx(wt), {action: 'plan-review', ...P, fresh: true});
  takeReview(wt, l);
  commitFile(wt, 'later.txt');
  refused('not-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'blocked'}));
  refused('not-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}));
}));

test('fix 4: an uncertain start keeps the hand in state unknown, refuses launch-uncertain, blocks a new hand until waited', () => inRepo(repo => {
  const dir = begin(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const {l, set} = fakeResearch(repo, {run: {out: 'started, maybe'}});
  let id;
  assert.throws(() => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}),
    e => e instanceof Refusal && e.message.startsWith('launch-uncertain (stop)') && Boolean(id = /govkit-hand=(\S+?) before/.exec(e.message)?.[1]));
  const h = handJson(repo, id); assert.equal(h.state, 'unknown'); assert.equal('ref' in h, false);
  set({});
  refused('worker-out', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), new RegExp(`then run govkit next p1`));
  assert.match(status(ctx(repo, {launcher: l})).output, new RegExp(`${id}: .*unknown`));
  assert.equal(handWait(ctx(repo, {launcher: l}), {id}).state, 'failed');
  assert.equal(handJson(repo, id).state, 'failed');
  hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
}));

test('fix 5: an unknown worker state counts as out; wait polls through it and changes nothing at the timeout; status shows it', () => inRepo(repo => {
  const dir = begin(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const {l, set} = fakeResearch(repo, {inspect: {out: {Status: 'running'}}});
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  set({inspect: {err: 'daemon down', code: 1}});
  refused('worker-out', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), /unknown \(daemon down\)/);
  const before = readFileSync(join(repo, '.govkit', 'hand', r.id, 'hand.json'), 'utf8');
  const w = handWait(ctx(repo, {launcher: l}), {id: r.id, timeout: 0});
  assert.equal(w.state, 'unknown'); assert.match(w.output, /unknown: daemon down/);
  assert.equal(readFileSync(join(repo, '.govkit', 'hand', r.id, 'hand.json'), 'utf8'), before);
  assert.match(status(ctx(repo, {launcher: l})).output, /unknown: daemon down/);
}));

test('fix 6: an ended worker whose result is waiting blocks a new hand; it is not marked failed', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'WAITING'});
  refused('worker-out', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), /result is waiting: run govkit next p1 first/);
  assert.equal(handJson(repo, r.id).state, 'running');
}));

test('fix 7: a result taken twice (a wait cut short) is not appended twice', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'ONCE'});
  handWait(ctx(repo, {launcher: l}), {id: r.id});
  const report = readFileSync(join(dir, 'research.report.md'), 'utf8'), file = join(repo, '.govkit', 'hand', r.id, 'hand.json');
  writeFileSync(file, JSON.stringify({...handJson(repo, r.id), state: 'running', taken: undefined, taking: true}));
  assert.equal(handWait(ctx(repo, {launcher: l}), {id: r.id}).state, 'returned');
  assert.equal(readFileSync(join(dir, 'research.report.md'), 'utf8'), report);
}));

test('fix 8: a task the plan text has no "### <n>." block for refuses no-such-task', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, HPLAN().replace('### 1. Add search', '### 01. Add search')), {l} = fake();
  passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  refused('no-such-task', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}), /no block "### 1\."/);
}));

test('fix 9: starting the same review again keeps the independent record while the draft is as taken', () => inRepo(repo => {
  const wt = planned(repo, 'review'), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  takeReview(wt, l);
  const ind = startJson(wt).independent;
  start(ctx(wt), {action: 'plan-review', ...P});
  assert.deepEqual(startJson(wt).independent, ind);
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
}));

test('research handed at the intent stage is taken in the primary checkout; once the plan is opened meanwhile, in its worktree', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {...P, unit: 'research'});
  assert.equal(handJson(repo, r.id).action, 'planning');
  writeResult(repo, r.id, {summary: 'AT-INTENT', outcome: 'answered'});
  assert.equal(handWait(ctx(repo, {launcher: l}), {id: r.id}).state, 'returned');
  assert.match(readFileSync(join(dir, 'research.report.md'), 'utf8'), /summary: AT-INTENT/);
  // A second question handed at the intent stage; the change is opened before the worker returns.
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q2'));
  const r2 = hand(ctx(repo, {launcher: l}), {...P, unit: 'research'});
  firstLook(ctx(repo), 'p1');
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha'}).worktree;
  writeResult(repo, r2.id, {summary: 'AFTER-OPEN', outcome: 'answered'});
  const w = handWait(ctx(repo, {launcher: l}), {id: r2.id});
  assert.equal(w.state, 'returned', w.output);
  assert.ok(w.output.includes(`taken into: ${join(draftsIn(wt), 'research.report.md').slice(repo.length + 1)}`), w.output);
  assert.match(readFileSync(join(draftsIn(wt), 'research.report.md'), 'utf8'), /summary: AFTER-OPEN/);
}));

test('hand starts the action itself when this session started it before; the wait prints findings and what was done; the report header answers the questions handed', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo);
  rmSync(join(dir, '.start.json'));   // the start record is gone; the session still remembers it
  assert.throws(() => hand(ctx(repo, {launcher: l}), {...P, unit: 'research'}), e => e instanceof Refusal && e.message.startsWith('no-questions'), 'past the start check: the action was started again');
  assert.ok(existsSync(join(dir, '.start.json')));
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {...P, unit: 'research', questions: '1'});
  assert.match(packetOf(repo, r.id), /^answers: 1$/m);
  writeResult(repo, r.id, {summary: 'S', outcome: 'answered'});
  const result = join(repo, '.govkit', 'hand', r.id, 'result.md');
  writeFileSync(result, readFileSync(result, 'utf8').replace(/## Answer\n[^\n]*/, '## Answer\nTHE-ANSWER-LINE\n- [open] a finding the reader must see'));
  const w = handWait(ctx(repo, {launcher: l}), {id: r.id});
  assert.ok(w.output.includes('findings:\n- [open] a finding the reader must see') && w.output.includes('THE-ANSWER-LINE') && w.output.includes('cost: 0.25'), w.output);
}));

// ---- a plan with ratings (task 9): its first review is a fresh reviewer's, and the packet names the ratings
const RATED_PARTS = '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n';
const ratedHplan = (risk = 'middle', openness = 'low') => HPLAN('check').replace(/^Review: .*\nWhy: .*/m, `Risk: ${risk}: REASON-OF-RISK\nOpenness: ${openness}: REASON-OF-OPENNESS\nReach: low: REASON-OF-REACH`)
  .replace('## Simpler alternatives considered', RATED_PARTS + '## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker');

test('E a plan with ratings: the first review is handed to a fresh reviewer and a draft made in context is refused; the packet names the three ratings', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ratedHplan()), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  fill(reviewDraft(wt));
  refused('needs-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}), /the plan has ratings, so its first review is by a fresh reviewer/);
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), p = packetOf(wt, r.id);
  assert.match(p, /at the level review\. Do these steps/);
  assert.match(p, /- Risk: middle: REASON-OF-RISK\n- Openness: low: REASON-OF-OPENNESS\n- Reach: low: REASON-OF-REACH/);
  assert.match(p, /Parts affected lists every part the work touches/);
  assert.ok(!p.includes('Challenge the alternatives') && !p.includes('Challenge the research'), 'no open problem, no challenge steps');
  assert.match(p, /^level: review$/m);
  writeResult(wt, r.id);
  handWait(ctx(wt, {launcher: l}), {id: r.id});
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /kind: plan-review[\s\S]*reviewer: independent · claude-bridge\/claude-opus-5-5/);   // a normal planner's plan (openness and reach low) is reviewed by the strong planner
}));

for (const [openness, open] of [['middle', true], ['low', false]]) test(`E a plan with openness ${openness} is reviewed at the level ${open ? 'challenge' : 'review'}: the packet and the entry ${open ? 'ask about the research and a better way' : 'do not'}`, () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ratedHplan('low', openness));
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = packetOf(wt, hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'plan-review'}).id);
  assert.equal(p.includes('at the level challenge. Do these steps'), open);
  assert.equal(p.includes('Challenge the alternatives'), open);
  assert.equal(skeleton(p).includes('## Is there a better way the plan did not list?'), open);
  assert.equal(skeleton(p).includes('## Is the research enough to judge the approach?'), open);
  assert.match(skeleton(p), /## Is the plan's level right\?/);
  assert.match(p, new RegExp(`^level: ${open ? 'challenge' : 'review'}$`, 'm'));
}));

test('hand starts the next action itself though this session never started it, and prints no card; when it is not the next, the refusal names the command', () => inRepo(repo => {
  const wt = planned(repo), {l} = fake();
  refused('not-started', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}), /the next action is plan-review: run govkit start plan-review p1\./);
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  assert.ok(existsSync(join(wt, '.govkit', 'hand', r.id)));
  assert.equal(startJson(wt).action, 'plan-review');
  assert.doesNotMatch(r.output, /^# |## /m, 'no card is printed');
}));

// ---- profiles: a hand-over lands on the picked model, and tasks that call for different profiles are not handed together
test('profile: a tasks hand-over lands on the task\'s Profile line, else the executor; the hand record and the output say which profile and why', () => inRepo(repo => {
  const text = HPLAN().replace('### 2. Do more', 'Profile: cheap-executor: a mechanical edit a command proves\n\n### 2. Do more');
  const wt = planned(repo, undefined, false, text); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const a = fake(), one = hand(ctx(wt, {launcher: a.l}), {...P, unit: 'tasks', tasks: '1'});
  assert.match(one.output, /^model: claude-bridge\/claude-haiku-5-5 · medium \(profile cheap-executor: the plan's line on the task: a mechanical edit a command proves\)$/m);
  assert.equal(handJson(wt, one.id).profile, 'cheap-executor');
  assert.ok(a.calls().find(c => c[0] === 'run').includes('claude-bridge/claude-haiku-5-5'));
  const b = fake({inspect: {out: {Status: 'idle'}}}), two = hand(ctx(wt, {launcher: b.l}), {...P, unit: 'tasks', tasks: '2'});
  assert.match(two.output, /^model: claude-bridge\/claude-sonnet-5-5 · medium \(profile executor: /m);
  assert.equal(handJson(wt, two.id).profile, 'executor');
}));
test('profile: tasks that call for different profiles are refused together, the refusal naming which go together', () => inRepo(repo => {
  const text = HPLAN().replace('### 2. Do more', 'Profile: cheap-executor: a mechanical edit a command proves\n\n### 2. Do more');
  const wt = planned(repo, undefined, false, text); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  refused('no-such-task', () => hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'tasks', tasks: '1,2'}), /call for different profiles.*1 \(cheap-executor\); 2 \(executor\)/);
}));
test('profile: a plan\'s ratings pick the reviewer\'s profile at the hand-over (a normal planner\'s plan: the strong planner; openness and reach high: the strong architect)', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ratedHplan('middle', 'low'));
  start(ctx(wt), {action: 'plan-review', ...P});
  const r = hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'plan-review'});
  assert.match(r.output, /^model: claude-bridge\/claude-opus-5-5 · medium \(profile strong-planner: /m);
  assert.equal(handJson(wt, r.id).profile, 'strong-planner');
}));

test('profile: planning is handed on to one session on the planner\'s profile, in the change\'s workspace, titled for planning, with the brief as its first message; it is recorded and not waited for', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ratedHplan('low', 'high')), {l, calls} = fake(), brief = join(wt, '.govkit', 'brief.md');
  writeFileSync(brief, 'BRIEF-MARK: the owner wants search; the Phase 1 ratings are risk low, openness high, reach low.\n');
  start(ctx(wt), {action: 'planning', ...P});
  refused('no-brief', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'planning'}), /--brief/);
  refused('no-brief', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'planning', brief: join(wt, 'nope.md')}), /cannot be read/);
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'planning', brief});
  assert.match(r.id, /^planning-\d{14}$/);
  const run = calls().find(c => c[0] === 'run');
  assert.deepEqual(run.slice(run.indexOf('--title'), run.indexOf('--title') + 2), ['--title', 'planning · p1']);
  assert.equal(run.at(-1), 'BRIEF-MARK: the owner wants search; the Phase 1 ratings are risk low, openness high, reach low.\n', 'the brief is the first message');
  assert.ok(run.includes('--workspace') && calls().some(c => c[0] === 'workspace' && c[1] === 'create' && c.includes(wt)), 'the change\'s workspace');
  assert.ok(run.includes('claude-bridge/claude-opus-5-5') && run[run.indexOf('--thinking') + 1] === 'medium', 'openness high, reach low: the strong planner');
  const h = handJson(wt, r.id);
  assert.deepEqual([h.unit, h.state, h.profile], ['planning', 'handed-on', 'strong-planner']);
  assert.match(r.output, /^model: claude-bridge\/claude-opus-5-5 · medium \(profile strong-planner: /m);
  assert.doesNotMatch(r.output, /^Then: govkit hand wait/m, 'not waited for');
  refused('no-brief-here', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'research', brief}), /goes with --unit planning/);
  assert.equal(startJson(wt).action, 'planning', 'the start record stays for the new session');
}));

test('profile: planning is handed on from inside another action too, and with no action started', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ratedHplan('low', 'low')), {l, calls} = fake(), brief = join(wt, '.govkit', 'brief.md');
  mkdirSync(join(wt, '.govkit'), {recursive: true}); writeFileSync(brief, 'BRIEF-MARK\n');
  const none = hand(ctx(wt, {launcher: l}), {...P, unit: 'planning', brief});
  assert.match(none.output, /^handed planning on: planning-\d{14}/, 'no action started');
  assert.match(none.output, /runs govkit next p1 itself/);
  start(ctx(wt), {action: 'plan-review', ...P});
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'planning', brief});
  assert.equal(handJson(wt, r.id).state, 'handed-on', 'from inside plan-review');
  assert.equal(calls().filter(c => c[0] === 'run').length, 2);
  assert.equal(startJson(wt).action, 'plan-review', 'the start record is left as it is');
}));

// ---- the planner started at the yes (the change's place and its one planner)
// Work beyond simple taken to the yes to the item with `intent approved and planning`, the route run with `c` (a launcher, a session).
function yesToPlan(repo, c, words = ['risk', 'middle', 'openness', 'low', 'reach', 'low']) {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1', words);
  const d = intentDir(repo);
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(d, 'item.alpha.md'), itemBody()); fillFile(join(d, 'governance-ledger.approval.md'));
  route(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', check: true});
  return route(c, {action: 'planning', name: 'p1', route: 'intent approved and planning', owner: 'yes, plan it now'}).output;
}
const DETACH = {'agent detach': {out: {}}, 'agent update': {out: {}}};
const handsIn = dir => { try { return readdirSync(join(dir, '.govkit', 'hand')); } catch { return []; } };

test('planner: at the yes, work beyond simple gets one independent planner in the change\'s workspace, on the ratings\' profile, its first message from the records, the handing session recorded', () => inRepo(repo => {
  const {l, calls} = fake(DETACH), env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
  const out = yesToPlan(repo, ctx(repo, {launcher: l, env})), wt = join(repo, '.govkit', 'worktrees', 'p1');
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'), 'nothing committed on the branch');
  const runs = calls().filter(c => c[0] === 'run');
  assert.equal(runs.length, 1, 'one planner');
  const run = runs[0], arg = k => run[run.indexOf(k) + 1];
  assert.equal(arg('--title'), 'planning · p1'); assert.equal(arg('--cwd'), wt); assert.equal(arg('--workspace'), 'w1');
  assert.ok(calls().some(c => c[0] === 'workspace' && c[1] === 'create' && c.includes(wt) && c.includes('p1')), 'the change\'s workspace, on its folder');
  assert.ok(calls().some(c => c[0] === 'agent' && c[1] === 'detach' && c[2] === 'a1'), 'not a child of the caller: detached');
  assert.match(run.at(-1), /planner of the change p1, for the item alpha/); assert.match(run.at(-1), /"yes, plan it now"/);
  assert.match(run.at(-1), /risk middle: risk assessed for this fixture; openness low: openness assessed for this fixture; reach low: reach assessed for this fixture/); assert.match(run.at(-1), /govkit start planning p1/);
  assert.doesNotMatch(run.at(-1), /nothing is committed/, 'the review-first planner follows the planning card for commit timing');
  assert.ok(!calls().some(c => c[0] === 'agent' && c[1] === 'update' && c[2] === 'me'), 'the caller is not renamed planning');
  const [id] = handsIn(wt), h = handJson(wt, id);
  assert.deepEqual([h.unit, h.state, h.ref, h.handedBy, h.workspace, h.profile], ['planning', 'handed-on', 'a1', 'me', 'w1', 'normal-planner']);
  assert.deepEqual(JSON.parse(readFileSync(join(drafts(wt), '.start.json'), 'utf8')).planner, {hand: id, ref: 'a1', handedBy: 'me'});
  assert.match(out, /^planner: planning · p1 \(session a1\), started for p1$/m);
  assert.match(out, /^workspace: p1 \(w1\)$/m);
  assert.match(out, /^This session writes nothing more for p1: its planner owns it from here/m);
  assert.doesNotMatch(out, /Then: govkit draft p1 plan|## The meaning stage, now/, 'the caller does not carry on');
}));

test('planner: simple work gets its place and its planner at the yes to its item, told that yes covers the plan; a host that cannot start a session carries on as today; intent approved starts nothing', () => inRepo(repo => {
  const {l, calls} = fake(DETACH);
  const out = yesToPlan(repo, ctx(repo, {launcher: l}), ['risk', 'low', 'openness', 'low', 'reach', 'low']), wt = join(repo, '.govkit', 'worktrees', 'p1');
  const runs = calls().filter(c => c[0] === 'run');
  assert.equal(runs.length, 1, 'simple work: one planner');
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'), 'nothing committed on the branch');
  const msg = runs[0].at(-1);
  assert.match(msg, /planner of the change p1, for the item alpha/);
  assert.match(msg, /"yes, plan it now"/);
  assert.match(msg, /risk low: risk assessed for this fixture; openness low: openness assessed for this fixture; reach low: reach assessed for this fixture/);
  assert.match(msg, /govkit start planning p1/);
  assert.doesNotMatch(msg, /nothing is committed|plan written with no --owner|records them with no second ask/);
  assert.equal(JSON.parse(readFileSync(join(drafts(wt), '.start.json'), 'utf8')).itemYes.words, 'yes, plan it now', 'the yes its plan is recorded under');
  assert.match(out, /^planner: planning · p1 \(session a1\), started for p1$/m);
  inRepo(r2 => {
    const o2 = yesToPlan(r2, ctx(r2, {launcher: {kind: 'cli', cli: 'pi-not-called'}}), ['risk', 'low', 'openness', 'low', 'reach', 'low']);
    assert.match(o2, /^planner: not started \(this host cannot start a session the owner can talk to\); this session carries on as the planner$/m);
    assert.match(o2, /^Go on in the change's folder: cd /m); assert.match(o2, /\nThen: govkit draft p1 plan --items alpha\n$/);
  });
  inRepo(r3 => {
    const {l: l3, calls: c3} = fake(DETACH);
    seed(r3); approveIntent(r3, {env: {launcher: l3}});
    assert.ok(!c3().some(c => c[0] === 'run'), 'intent approved starts nothing');
  });
}));

test('planner: a failed or uncertain start leaves the place, records the hand-over as such and says how to go on', () => inRepo(repo => {
  const {l} = fake({...DETACH, run: {err: 'no room', code: 1}});
  const out = yesToPlan(repo, ctx(repo, {launcher: l})), wt = join(repo, '.govkit', 'worktrees', 'p1');
  assert.ok(existsSync(wt) && git(repo, 'branch', '--list', 'change/p1').trim(), 'the place stays');
  const [id] = handsIn(wt);
  assert.equal(handJson(wt, id).state, 'failed');
  assert.match(out, /^planner: not started \(.*no room.*\); recorded as failed in the hand-over planning-\d{14}; the change's place stays$/m);
  assert.match(out, /^To go on: start it again \(govkit hand p1 --unit planning --items alpha\), or carry on as its planner in the change's folder: cd /m);
  inRepo(r2 => {
    const {l: l2} = fake({...DETACH, run: {out: {}}});
    const o2 = yesToPlan(r2, ctx(r2, {launcher: l2})), wt2 = join(r2, '.govkit', 'worktrees', 'p1');
    assert.ok(existsSync(wt2) && git(r2, 'branch', '--list', 'change/p1').trim(), 'the place stays');
    const [id2] = handsIn(wt2);
    assert.equal(handJson(wt2, id2).state, 'unknown');
    assert.ok(o2.includes(id2), 'the recorded hand-over is identified');
    assert.match(o2, /Do not retry or continue locally while the launch is unverified/);
  });
}));

test('planner: hand --unit planning --items starts the planner of an item already wanted, as at a yes; refused without a first look', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'});
  const {l, calls} = fake(DETACH);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  refused('no-first-look', () => hand(ctx(repo, {launcher: l}), {...P, unit: 'planning', items: 'alpha'}), /govkit start planning p1/);
  firstLook(ctx(repo), 'p1', ['risk', 'middle', 'openness', 'high', 'reach', 'low']);
  refused('no-such-item', () => hand(ctx(repo, {launcher: l}), {...P, unit: 'planning', items: 'nope'}));
  refused('no-items-here', () => hand(ctx(repo, {launcher: l}), {...P, unit: 'research', items: 'alpha'}));
  const r = hand(ctx(repo, {launcher: l}), {...P, unit: 'planning', items: 'alpha'}), wt = join(repo, '.govkit', 'worktrees', 'p1');
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'));
  const run = calls().find(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--title') + 1], 'planning · p1'); assert.equal(run[run.indexOf('--cwd') + 1], wt);
  assert.equal(handJson(wt, r.id).profile, 'strong-planner', 'openness high: the strong planner');
  assert.equal(handJson(wt, r.id).state, 'handed-on');
  assert.match(r.output, /^made: change\/p1/m); assert.match(r.output, /^planner: planning · p1/m);
  refused('planner-exists', () => hand(ctx(repo, {launcher: l}), {...P, unit: 'planning', items: 'alpha'}), /talk to it/);
}));

// ---- the session that handed the change on is refused while the planner is there
test('planner: the session that handed the change on is refused while the planner\'s session is there, and allowed once it is closed, gone, failed or unreadable; the planner and a third session are never held', () => inRepo(repo => {
  const {l, set} = fake(DETACH), mine = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
  yesToPlan(repo, ctx(repo, {launcher: l, env: mine}));
  const as = (id, launcher = l) => ctx(repo, {launcher, env: {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: id}});
  refused('planner-holds', () => refuseWhilePlanner(as('me'), 'p1'), /planning · p1 \(session a1\).*workspace p1 \(w1\)/);
  assert.equal(plannerHolds(as('me'), 'p1').ref, 'a1');
  assert.equal(plannerHolds(as('a1'), 'p1'), null, 'the planner itself');
  assert.equal(plannerHolds(as('other'), 'p1'), null, 'a third session');
  assert.equal(plannerHolds(as('me'), 'p2'), null, 'another change');
  assert.equal(plannerHolds(as('me'), '../x'), null);
  set({...DETACH, inspect: {out: {Status: 'running'}}}); assert.ok(plannerHolds(as('me'), 'p1'), 'running counts as there');
  for (const [what, inspect] of [['closed', {out: {Status: 'closed'}}], ['archived', {out: {Status: 'idle', Archived: true}}], ['gone', {err: 'agent not found', code: 1}], ['failed', {out: {Status: 'error'}}], ['unreadable', {err: 'boom', code: 1}], ['no status', {out: {}}]]) {
    set({...DETACH, inspect}); assert.equal(plannerHolds(as('me'), 'p1'), null, what);
  }
  set(DETACH);
  assert.equal(plannerHolds(as('me', null), 'p1'), null, 'no launcher: nothing can be read');
  assert.equal(plannerHolds(ctx(repo, {launcher: l, env: {}}), 'p1'), null, 'a caller that cannot be named');
}));

test('planner: every command that writes for the change is refused from the session that handed it on, naming the planner; commands that only read are not', () => inRepo(repo => {
  const {l, set, calls} = fake(DETACH);
  yesToPlan(repo, ctx(repo, {launcher: l, env: {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'}}));
  const head = git(repo, 'rev-parse', 'change/p1'), before = calls().length;
  const KIT = join(kitRoot, 'bin', 'govkit.mjs');
  const run = (id, ...a) => spawnSync('node', [KIT, ...a], {cwd: repo, encoding: 'utf8', env: {...process.env, PI_MODEL: '', GOVKIT_LAUNCHER: 'paseo', GOVKIT_PASEO_CLI: l.cli, PASEO_AGENT_ID: id, GOVKIT_SESSION: 's1', XDG_CONFIG_HOME: NO_HOST_CONFIG}});
  const WRITES = [['route', 'planning', 'p1', 'plan written'], ['record', 'new', 'p1', 'plan'], ['record', 'submit', 'p1', 'plan'], ['open', 'p1', '--items', 'alpha', '--approved', 'yes'], ['draft', 'p1', 'plan', '--items', 'alpha'],
    ['level', 'p1', 'risk', 'low', '--why', 'x'], ['hold', 'p1', '--owner', 'yes'], ['models', 'set', 'p1', 'worker', '--model', 'm', '--owner', 'yes'], ['finding', 'settle', 'p1', '1.1', 'corrected', '--touches', 'tasks', '--why', 'x'],
    ['hand', 'p1', '--unit', 'research'], ['start', 'planning', 'p1']];
  for (const w of WRITES) {
    const r = run('me', ...w);
    assert.match(r.stderr, /^planner-holds \(stop\): p1 is owned by its planner planning · p1 \(session a1\).*workspace p1 \(w1\)/, w.join(' '));
    assert.notEqual(r.status, 0);
  }
  assert.equal(git(repo, 'rev-parse', 'change/p1'), head, 'nothing committed');
  assert.ok(!calls().slice(before).some(c => c[0] === 'run'), 'no worker started');
  for (const r of [run('me', 'status'), run('me', 'next', 'p1'), run('me', 'finding', 'list', 'p1'), run('me', 'record', 'show', 'p1'), run('me', 'models', 'p1'), run('me', 'items')])
    assert.doesNotMatch(r.stderr, /planner-holds/);
  assert.doesNotMatch(run('a1', 'hold', 'p1', '--owner', 'yes').stderr, /planner-holds/, 'the planner');
  assert.doesNotMatch(run('third', 'hold', 'p1', '--owner', 'yes').stderr, /planner-holds/, 'a third session');
  set({...DETACH, inspect: {out: {Status: 'closed'}}});
  assert.doesNotMatch(run('me', 'hold', 'p1', '--owner', 'yes').stderr, /planner-holds/, 'once the planner is closed');
}));

// ---- research workers side by side (parallel-research-workers)
const threeQuestions = dir => writeFileSync(join(dir, 'research.question.md'), [1, 2, 3].map(n => question(n, `Q${n}`).replace(/\n$/, '')).join(SEP) + '\n');
const runsOf = calls => calls().filter(c => c[0] === 'run').length;
// A hand-over record planted as one that is out, for the pairs of units that cannot be reached with real hand-overs from one started action.
const plant = (repo, id, unit, extra = {}) => {
  const folder = join(repo, '.govkit', 'hand', id); mkdirSync(folder, {recursive: true});
  writeFileSync(join(folder, 'hand.json'), JSON.stringify({id, unit, action: unit === 'research' ? 'planning' : 'execute', target: 'plan p1', plan: 'p1', state: 'running', ref: 'a9', started: new Date().toISOString(), ...extra}));
};
// A process that removes `lock` after `ms`, and is the lock's live holder until then.
const heldFor = (lock, ms) => {
  const child = spawn(process.execPath, ['-e', `setTimeout(() => require('fs').rmSync(${JSON.stringify(lock)}, {force: true}), ${ms})`], {stdio: 'ignore'});
  writeFileSync(lock, `${child.pid} ${new Date().toISOString()}\n`);
  return child;
};

test('side by side: a second research worker on other questions starts; a held question is refused naming its worker, and nothing starts', () => inRepo(repo => {
  const dir = begin(repo); threeQuestions(dir);
  const {l, calls} = fakeResearch(repo, {inspect: {out: {Status: 'running'}}}), x = () => ctx(repo, {launcher: l});
  const one = hand(x(), {...P, unit: 'research', questions: '1,2'});
  const two = hand(x(), {...P, unit: 'research', questions: '3'});
  assert.notEqual(one.id, two.id);
  assert.equal(handJson(repo, one.id).state, 'running'); assert.equal(handJson(repo, two.id).state, 'running');
  assert.deepEqual(handJson(repo, two.id).numbers, [3]);
  assert.equal(runsOf(calls), 2);
  const folders = readdirSync(join(repo, '.govkit', 'hand')).length;
  refused('worker-out', () => hand(x(), {...P, unit: 'research', questions: '2,3'}), new RegExp(`worker (${one.id}|${two.id}) \\(research, questions? (1,2|3)\\)`));
  refused('worker-out', () => hand(x(), {...P, unit: 'research', questions: '1'}), new RegExp(`worker ${one.id} \\(research, questions 1,2\\) .*is still out`));
  refused('worker-out', () => hand(x(), {...P, unit: 'research'}), /research, questions? /);
  assert.equal(runsOf(calls), 2, 'nothing started'); assert.equal(readdirSync(join(repo, '.govkit', 'hand')).length, folders, 'and nothing written');
}));

test('side by side: a question whose result is waiting, or whose start is uncertain, is still held; one whose worker ended with no result is not', () => inRepo(repo => {
  const dir = begin(repo); threeQuestions(dir);
  const {l, set} = fakeResearch(repo, {inspect: {out: {Status: 'running'}}}), x = () => ctx(repo, {launcher: l});
  const one = hand(x(), {...P, unit: 'research', questions: '1'});
  hand(x(), {...P, unit: 'research', questions: '2'});
  set({inspect: {out: {Status: 'idle'}}});
  writeResult(repo, one.id, {summary: 'WAITING'});
  refused('worker-out', () => hand(x(), {...P, unit: 'research', questions: '1'}), /result is waiting: run govkit next p1 first/);
  set({inspect: {err: 'daemon down', code: 1}});
  refused('worker-out', () => hand(x(), {...P, unit: 'research', questions: '2'}), /unknown \(daemon down\)/);
  rmSync(join(repo, '.govkit', 'hand', one.id, 'result.md'));
  set({inspect: {out: {Status: 'idle'}}});
  const again = hand(x(), {...P, unit: 'research', questions: '1'});
  assert.equal(handJson(repo, one.id).state, 'failed'); assert.equal(handJson(repo, again.id).state, 'running');
}));

test('side by side: a task or a review is refused beside research, and research beside a task; nothing starts', () => inRepo(repo => {
  // Research beside a task, at the stage research is handed from.
  const dir = begin(repo); threeQuestions(dir);
  plant(repo, 'tasks-20261209000000', 'tasks', {numbers: [1]});
  const f = fake({inspect: {out: {Status: 'running'}}});
  refused('worker-out', () => hand(ctx(repo, {launcher: f.l}), {...P, unit: 'research', questions: '1'}), /worker tasks-20261209000000 \(tasks\)/);
  assert.equal(runsOf(f.calls), 0);
}));

test('side by side: a task or a review is refused beside a research worker out for the change', () => inRepo(repo => {
  const wt = planned(repo);
  plant(wt, 'research-20261209000000', 'research', {numbers: [1]});
  const {l, calls} = fake({inspect: {out: {Status: 'running'}}});
  start(ctx(wt), {action: 'plan-review', ...P});
  refused('worker-out', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), /worker research-20261209000000 \(research, question 1\)/);
  rmSync(join(wt, '.govkit', 'hand', 'research-20261209000000'), {recursive: true});
  fill(join(drafts(wt), 'plan-ledger.plan-review.md')); route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  start(ctx(wt), {action: 'execute', ...P});
  plant(wt, 'research-20261209000000', 'research', {numbers: [1]});
  refused('worker-out', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}), /worker research-20261209000000 \(research, question 1\)/);
  assert.equal(runsOf(calls), 0);
}));

test('side by side: a second hand-over waits on the change lock held by another process, and then starts', () => inRepo(repo => {
  const dir = begin(repo); threeQuestions(dir);
  const {l, calls} = fakeResearch(repo, {inspect: {out: {Status: 'running'}}}), lock = changeLockPath(repo, 'p1');
  const child = heldFor(lock, 600);
  try {
    const t0 = Date.now(), r = hand(ctx(repo, {launcher: l}), {...P, unit: 'research', questions: '1'});
    assert.ok(Date.now() - t0 >= 400, 'it waited for the lock');
    assert.equal(handJson(repo, r.id).state, 'running'); assert.equal(runsOf(calls), 1);
    assert.equal(existsSync(lock), false, 'and released it');
  } finally { child.kill(); }
}));

// ---- the requirements of kit text reach every session of a plan that names kit text, whatever capability its items belong to
const KIT_HEAD = '### Kit text requirements (this plan changes kit text)';
const withKitList = repo => {
  mkdirSync(join(repo, 'govkit'), {recursive: true}); mkdirSync(join(repo, 'capabilities'), {recursive: true});
  writeFileSync(join(repo, 'govkit', 'text-limits.txt'), 'file cards/a.md 1\n');
  writeFileSync(join(repo, 'capabilities', 'kit-text.md'), '# kit-text\n\n## Requirements\n\n### Requirement: KIT-TEXT-MARK (K1)\nKit text is held.\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'size list and kit-text requirements');
};
const KIT_PLAN = HPLAN('check').replace('Write: `README.md` `new: search.txt`', 'Write: `govkit/cards/new-card.md` `new: search.txt`')
  .replace('- 1.1 `README.md`: TASK-ONE-MARK', '- 1.1 new: `govkit/cards/new-card.md`: TASK-ONE-MARK')
  .replace('## Simpler alternatives considered', '## Kit text proof\n\n| File | Change | Sentence | Place | Why |\n|---|---|---|---|---|\n| `govkit/cards/new-card.md` | add | A card sentence. | card | because |\n\n## Simpler alternatives considered');
test('B packet kit text: a plan under another capability that names a card gets the kit-text requirements once in its review and task packets', () => inRepo(repo => {
  withKitList(repo);
  const wt = planned(repo, undefined, false, KIT_PLAN);
  passReview(wt); start(ctx(wt), {action: 'execute', ...P});
  const tasks = packetOf(wt, hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'tasks', tasks: '1'}).id);
  assert.equal(tasks.split(KIT_HEAD).length - 1, 1);
  assert.ok(tasks.includes('KIT-TEXT-MARK') && tasks.includes('bind it whatever capability its items belong to'));
}));
test('B packet kit text: the review packet of such a plan holds them once', () => inRepo(repo => {
  withKitList(repo);
  const wt = planned(repo, undefined, false, KIT_PLAN);
  start(ctx(wt), {action: 'plan-review', ...P});
  const review = packetOf(wt, hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'plan-review'}).id);
  assert.equal(review.split(KIT_HEAD).length - 1, 1);
  assert.ok(review.includes('KIT-TEXT-MARK'));
}));
test('B packet kit text: a plan that names no kit text, in a project with a size list, gets no kit-text requirements', () => inRepo(repo => {
  withKitList(repo);
  const wt = planned(repo); start(ctx(wt), {action: 'plan-review', ...P});
  const review = packetOf(wt, hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'plan-review'}).id);
  assert.ok(!review.includes('KIT-TEXT-MARK') && !review.includes('Kit text requirements'));
}));

// ---- atomic task dispatch: one committed task pinned with its terms and baseline (plan atomic-task-slicing)
const ATASK1 = `### 1. Add search

Realizes: Notes can be searched

Write: \`search.txt\`

Read: \`README.md\`

Mechanical: eligible

- 1.1 \`new: search.txt\`: the search file is made
Proof: \`test -f search.txt\` shows the file is there
Where: a worker
Profile: cheap-executor: a mechanical edit a command proves
`;
const ATASK2 = (o = {}) => `### 2. Do more

Realizes: Decisions

Write: \`README.md\`

Read: \`capabilities/notes.md\`

Mechanical: ${o.mechanical ?? 'ineligible: it needs judgment about the wording'}

- 2.1 \`README.md\`: TASK-TWO-MARK
Proof: \`test -f README.md\` shows the file is there
Where: a worker
Profile: ${o.profile ?? 'cheap-executor: a mechanical edit'}
`;
const ATOMIC_PLAN = (o = {}) => HPLAN().replace(/## Tasks[\s\S]*$/, `## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${ATASK1}
${ATASK2(o)}`);
const pinned = h => { const a = h.assignment ?? {}; return {task: a.task, write: a.write, read: a.read, mechanical: a.mechanical, command: a.proof?.command, expected: a.proof?.expected, baseline: a.commit, actions: a.actions}; };
const headOf = wt => git(wt, 'rev-parse', 'HEAD').trim();

test('atomic task dispatch: a committed eligible task is pinned with its terms, actions and baseline, and the packet asks for Command and Expected', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ATOMIC_PLAN()); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l} = fake(), r = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'});
  assert.deepEqual(pinned(handJson(wt, r.id)), {task: 1, write: ['search.txt'], read: ['README.md'], mechanical: 'eligible',
    command: 'test -f search.txt', expected: 'shows the file is there', baseline: headOf(wt), actions: []});
  const p = packetOf(wt, r.id);
  assert.match(p, /Command: `test -f search\.txt`/, 'the packet generates the Command field the return is checked against');
  assert.match(p, /Expected: shows the file is there/, 'the packet generates the Expected field the return is checked against');
}));

test('atomic task dispatch: a mixed batch is refused before anything starts', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ATOMIC_PLAN({mechanical: 'ineligible: it needs judgment about the wording'})); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l, calls} = fake();
  refused('no-such-task', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1,2'}), /eligible|single|one task/);
  assert.ok(!calls().some(c => c[0] === 'run'), 'no worker is started for a mixed batch');
  assert.ok(noHand(wt), 'no hand folder is left');
}));

test('atomic task dispatch: a snapshot that cannot be taken stops the hand before it launches', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ATOMIC_PLAN()); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'search.txt'), 'NEW\n');
  chmodSync(join(wt, 'search.txt'), 0o000);   // its content cannot be read for the baseline
  const {l, calls} = fake();
  assert.throws(() => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}), e => e instanceof Refusal);
  assert.ok(!calls().some(c => c[0] === 'run'), 'nothing is launched without a baseline');
  chmodSync(join(wt, 'search.txt'), 0o644);
}));

test('atomic task dispatch: an uncertain start keeps the same pinned contract', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ATOMIC_PLAN()); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l} = fake({run: {out: 'started, maybe'}});
  let id;
  assert.throws(() => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}),
    e => e instanceof Refusal && e.message.startsWith('launch-uncertain (stop)') && Boolean(id = /govkit-hand=(\S+?) before/.exec(e.message)?.[1]));
  const h = handJson(wt, id);
  assert.equal(h.state, 'unknown');
  assert.deepEqual({task: h.assignment?.task, baseline: h.assignment?.commit, command: h.assignment?.proof?.command}, {task: 1, baseline: headOf(wt), command: 'test -f search.txt'});
}));

test('atomic task dispatch: an eligible task runs on cheap-executor, and an authorized model override wins', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ATOMIC_PLAN()); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const a = fake(), one = hand(ctx(wt, {launcher: a.l}), {...P, unit: 'tasks', tasks: '1'});
  assert.equal(handJson(wt, one.id).profile, 'cheap-executor');
  const run = a.calls().find(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--model') + 1], 'claude-bridge/claude-haiku-5-5');
  const b = fake(), two = hand(ctx(wt, {launcher: b.l}), {...P, unit: 'tasks', tasks: '1', model: 'claude-bridge/claude-opus-5-5', thinking: 'high'});
  const over = b.calls().find(c => c[0] === 'run');
  assert.deepEqual([over[over.indexOf('--model') + 1], over[over.indexOf('--thinking') + 1]], ['claude-bridge/claude-opus-5-5', 'high']);
  assert.notEqual(two.id, one.id);
}));

// ---- atomic prelaunch pin: the saved assignment and its baseline are on disk before the launcher can act (plan atomic-task-slicing)
// The launcher is a fake `paseo` that answers in-process calls: its `run` answer reads the hand folder in the same call that starts the worker,
// so what it sees is what was there when the launcher was invoked, not what a later write put beside it.
const PIN_FAKE = `#!/usr/bin/env node
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2);
fs.appendFileSync(path.join(dir, 'calls.jsonl'), JSON.stringify(argv) + '\\n');
const answers = JSON.parse(fs.readFileSync(path.join(dir, 'answers.json'), 'utf8'));
if (argv[0] === 'run') {
  const m = /Read the file (\\S+) in full/.exec(argv.at(-1) || '');
  let hand = null;
  try { hand = JSON.parse(fs.readFileSync(path.join(path.dirname(m[1]), 'hand.json'), 'utf8')); } catch (e) { hand = null; }
  fs.writeFileSync(path.join(dir, 'seen.json'), JSON.stringify({packet: Boolean(m), hand}));
}
for (let n = argv.length; n > 0; n--) {
  const a = answers[argv.slice(0, n).join(' ')];
  if (!a) continue;
  if (a.out !== undefined) process.stdout.write(typeof a.out === 'string' ? a.out : JSON.stringify(a.out));
  if (a.err) process.stderr.write(a.err);
  process.exit(a.code ?? 0);
}
process.stderr.write('fake paseo: no answer for ' + argv.join(' ') + '\\n'); process.exit(2);
`;
const PIN_ANSWERS = {'project ls': {out: []}, 'project create': {out: {projectId: 'p1'}}, 'workspace ls': {out: []}, 'workspace create': {out: {id: 'w1'}},
  run: {out: {id: 'a1'}}, inspect: {out: {Status: 'idle'}}, 'agent detach': {out: {}}, archive: {out: {}}};

test('atomic prelaunch pin: the saved assignment, its immutable terms and the original baseline are there before the start can act', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ATOMIC_PLAN()); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const dir = mkdtempSync(join(tmpdir(), 'kit-pin-launch-')), cli = join(dir, 'paseo');
  try {
    writeFileSync(cli, PIN_FAKE); chmodSync(cli, 0o755); writeFileSync(join(dir, 'answers.json'), JSON.stringify(PIN_ANSWERS));
    const r = hand(ctx(wt, {launcher: {kind: 'paseo', cli}}), {...P, unit: 'tasks', tasks: '1'});
    const at = JSON.parse(readFileSync(join(dir, 'seen.json'), 'utf8'));
    assert.equal(at.packet, true, 'the packet was written before the launcher ran');
    assert.ok(at.hand, 'the hand record is saved before the launcher is invoked, so an interrupted start still has its pin');
    assert.deepEqual({task: at.hand.assignment?.task, write: at.hand.assignment?.write, read: at.hand.assignment?.read, mechanical: at.hand.assignment?.mechanical,
      command: at.hand.assignment?.proof?.command, expected: at.hand.assignment?.proof?.expected},
    {task: 1, write: ['search.txt'], read: ['README.md'], mechanical: 'eligible', command: 'test -f search.txt', expected: 'shows the file is there'},
    'the terms the return is checked against are already saved');
    assert.equal(at.hand.assignment?.commit, headOf(wt), 'the baseline is the commit the hand was taken at, saved before the start');
    assert.equal(at.hand.id, r.id, 'the record seen at the launcher is the hand this command reports');
    assert.equal(handJson(wt, r.id).assignment?.commit, at.hand.assignment?.commit, 'the same assignment is kept after the start returns');
  } finally { rmSync(dir, {recursive: true, force: true}); }
}));

// ---- atomic launch intent guard (plan atomic-task-slicing, task 3.4): the saved launch, left by a command killed after it wrote the intent and before
// the launcher answered, is visible and fences a second hand in that form; a stop that has no verified worker reference may not clear either.
test('atomic launch intent guard: a saved launch is visible, fences a second hand, and a stop with no worker keeps the pin and the fence', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ATOMIC_PLAN()); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l, calls} = fake(), runs = () => runsOf(calls);
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'});
  const file = join(wt, '.govkit', 'hand', r.id, 'hand.json'), saved = handJson(wt, r.id);
  // The record the kit writes at the launch intent and no later: the pin on disk, and no worker reference to read, because the launcher never answered.
  const intent = {...saved, state: 'launching', why: 'the launcher was invoked and has not answered'};
  for (const k of ['ref', 'session', 'notice', 'noticeWhy', 'wakeups', 'firstCheck', 'wakeupWhy']) delete intent[k];
  writeFileSync(file, JSON.stringify(intent, null, 2));
  const pin = () => { const a = handJson(wt, r.id).assignment ?? {}; return JSON.stringify([a.task, a.commit, a.write, a.read, a.mechanical, a.proof, a.actions]); };
  const before = pin(), started = runs(), shown = status(ctx(wt, {launcher: l})).output;
  let stopSaid = '';
  try { handStop(ctx(wt, {launcher: l}), {id: r.id, why: 'no worker can be found to stop'}); } catch (e) { stopSaid = e.message; }
  const kept = handJson(wt, r.id), keptPin = pin() === before, unresolved = !['failed', 'returned', 'taken'].includes(kept.state);
  let said = '';
  try { hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}); } catch (e) { said = e.message; }
  assert.deepEqual({visible: new RegExp(`${r.id}: .*(interrupted|not answered|may have started|unresolved|uncertain)`, 'i').test(shown),
    pinKept: keptPin && unresolved, relaunched: runs() > started, fenced: /interrupted|may have started|uncertain|unresolved|may still/i.test(said)},
  {visible: true, pinKept: true, relaunched: false, fenced: true},
  `a saved launch is visible and fences the next hand until it is settled, and a stop with no verified worker keeps its pin and its fence (stop said: ${stopSaid || 'nothing'}; status said: ${shown})`);
}));

// ---- atomic unresolved launch (plan atomic-task-slicing, task 3.3): a start whose answer never came cannot be waited into a failure, and
// handed again, while the first worker may still be running. It stays unresolved and visible until it is settled.
test('atomic unresolved launch: a wait with no result leaves the launch unresolved, and a second hand refuses without launching', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, ATOMIC_PLAN()); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l, calls} = fake({run: {out: 'started, maybe'}}), runs = () => runsOf(calls);
  let id;
  assert.throws(() => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}),
    e => e instanceof Refusal && Boolean(id = /govkit-hand=(\S+?) before/.exec(e.message)?.[1]), 'the start is uncertain, with its hand recorded');
  assert.equal(handJson(wt, id).state, 'unknown');
  // The worker is gone from the host and no result came back: the intent before the launch is kept, and the launch is unresolved, not failed.
  // Then the same task is handed again, whatever the wait decided.
  const w = handWait(ctx(wt, {launcher: l}), {id}), shown = status(ctx(wt, {launcher: l})).output, before = runs();
  let said = '';
  try { hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}); } catch (e) { said = e.message; }
  assert.deepEqual({state: handJson(wt, id).state, visible: new RegExp(`${id}: .*(unknown|uncertain)`).test(shown),
    refused: /uncertain|unresolved|may still|may have started|still out/i.test(said), launched: runs() > before},
  {state: 'unknown', visible: true, refused: true, launched: false},
  `a missing result leaves the first launch unresolved and visible, and a second hand refuses without launching: ${w.output}`);
}));


// ---- pure packet composition: plain inputs, no repository or launcher.
test('pure research packet: selected questions are fenced, and missing, unfilled, unparsable or out-of-range questions are refused', () => {
  const dir = '/plain/drafts', text = question(1, 'Q-ONE').replace(/\n$/, '') + SEP + question(2, 'Q-TWO');
  const r = researchPacket({dir, text, drafts: {}, questions: [2]});
  assert.deepEqual(r.numbers, [2]);
  assert.equal(r.inputs.length, 1);
  assert.equal(r.inputs[0].heading, 'Question 2');
  assert.match(r.inputs[0].body, /Q-TWO/);
  assert.ok(!r.inputs[0].body.includes('Q-ONE'));
  const all = researchPacket({dir, text, drafts: {}, questions: undefined});
  assert.deepEqual(all.numbers, [1, 2]);
  assert.throws(() => researchPacket({dir, text: null, drafts: {}, questions: undefined}), e => e.message.startsWith('no-questions (') && /no draft/.test(e.message));
  assert.throws(() => researchPacket({dir, text, drafts: {'research.question.md': {sha1: sha1(text)}}, questions: undefined}), e => /not filled in/.test(e.message));
  assert.throws(() => researchPacket({dir, text: 'not a ledger', drafts: {}, questions: undefined}), e => e.message.startsWith('no-questions ('));
  assert.throws(() => researchPacket({dir, text, drafts: {}, questions: [3]}), e => /no question 3/.test(e.message));
  assert.throws(() => researchPacket({dir, text, drafts: {}, questions: null}), e => /--questions takes positions/.test(e.message));
});

test('pure tasks packet: task scope, pinned eligible terms, related meaning and plan-review notes over plain plan and ledger data', () => {
  const text = ATOMIC_PLAN(), plan = parsePlan(text);
  const note = `entry: 2\nkind: plan-review\nrecord: plan-ledger\nplan: p1\naction: plan-review\nroute: findings\ndate: 2026-12-14\nsession: s\nbase: a\nsummary: s\n\n- [note] NOTE-MARK · evidence: x\n`;
  const r = tasksPacket({text, plan, tasks: [1], commit: 'abc123', planFormat: '', itemCaps: ['notes'], kt: null, ledgerText: note, pinned: null});
  assert.deepEqual(r.numbers, [1]);
  assert.deepEqual(r.taskProfile, plan.tasks[0].profile);
  assert.equal(r.assignment.commit, 'abc123');
  assert.equal(r.assignment.proof.command, 'test -f search.txt');
  assert.equal(r.assignment.taskSha1.length, 40);
  const heads = r.inputs.map(x => x.heading);
  assert.ok(heads.includes('Task 1'));
  assert.ok(heads.includes('The pinned terms of task 1'));
  assert.ok(heads.includes('Meaning: Executive summary'));
  assert.ok(heads.includes('Notes from the plan review'));
  assert.ok(r.intro.includes('Actions:" line are approved'));
  assert.match(r.inputs.find(x => x.heading === 'Task 1').body, /search\.txt/);
  assert.throws(() => tasksPacket({text, plan, tasks: [9], commit: 'abc', planFormat: ''}), e => e.message.startsWith('no-such-task ('));
  assert.throws(() => tasksPacket({text, plan, tasks: undefined, commit: 'abc', planFormat: ''}), e => e.message.startsWith('no-such-task ('));
  const noBlock = text.replace(/### 1\. [^\n]*/, '### One');
  assert.throws(() => tasksPacket({text: noBlock, plan, tasks: [1], commit: 'abc', planFormat: ''}), e => e.message.startsWith('no-such-task ('));
});

test('pure loop packet and inputs: minimal eligible packet, bounded previous attempt, and delivery correction lines over plain data', () => {
  const text = ATOMIC_PLAN(), plan = parsePlan(text);
  const packet = loopPacket({task: 1, title: 'Add search', proof: {command: 'test -f search.txt', expected: 'shows it'}, write: ['search.txt'], read: ['README.md'], actions: ['A']},
    {steps: 'do it', attempt: 2, failure: 'x'.repeat(4100), diff: '+line', corrections: ['- [corrected] fix it']});
  assert.match(packet, /^Nothing else of the change is given to you/);
  assert.match(packet, /## Task 1\. Add search/);
  assert.match(packet, /The delivery review's lines to fix for task 1/);
  assert.match(packet, new RegExp(`## The previous attempt \\(attempt 2\\)`));
  assert.ok(packet.includes('… (cut after 4000 characters)'));
  assert.ok(!packet.includes('x'.repeat(4001)));
  assert.throws(() => loopPacket(null), /needs the task it dispatches/);
  const r = loopInputsOf({text, plan, loop: {task: 1, attempt: 2, failure: 'boom', diff: '+x'}, commit: 'c1', ledgerText: '', pinned: null});
  assert.deepEqual(r.numbers, [1]);
  assert.equal(r.assignment.commit, 'c1');
  assert.equal(r.inputs[0].heading, 'Task 1');
  assert.match(r.inputs[0].body, /## Task 1/);
  assert.match(r.inputs[0].body, /## The previous attempt \(attempt 2\)/);
  assert.throws(() => loopInputsOf({text, plan, loop: {task: 2, attempt: 1}, commit: 'c1'}), e => e.message.startsWith('not-eligible ('));
  assert.throws(() => loopInputsOf({text: text.replace('Where: a worker', 'Where: here', 1), plan: parsePlan(text.replace('Where: a worker', 'Where: here', 1)), loop: {task: 1, attempt: 1}, commit: 'c1'}), e => e.message.startsWith('planner-only ('));
});

test('pure packet split and size: short and long packets cut consistently and report their size', () => {
  const body = Array.from({length: 20}, (_, k) => `## Part ${k}\n\n${'w '.repeat(80)}\n`).join('\n'), tail = '## Result to fill\n\nTAIL\n';
  assert.deepEqual(splitPacket('short\n', 'tail\n'), ['short\ntail\n']);
  const parts = splitPacket(body, tail, 2000);
  assert.ok(parts.length > 1 && parts.join('') === body + tail && parts.every(x => x.length <= 2000));
  assert.equal(sizeOf('a\n'.repeat(12)), 'It is 12 lines.');
  assert.equal(sizeOf('x', ['/a/p1.md', '/a/p2.md']), 'It is in 2 parts: read /a/p1.md, /a/p2.md in order, each whole.');
});
