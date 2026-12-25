// V1, V2, V3: when a plan review is due, the form of findings and filing guard, and "Since the plan review" in the Plan ask.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {planReviewDue, sincePlanReview, approvalStands} from '../../govkit/bin/lib/plan-state-core.mjs';
import {findingsOf, joinFindings, blockingProblem, roundsSince} from '../../govkit/bin/lib/finding-core.mjs';
import {parseLedger, newEntry} from '../../govkit/bin/lib/records.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {resultProblem, findingLinesOf} from '../../govkit/bin/lib/hand-core.mjs';
import {decideOpen} from '../../govkit/bin/lib/advance-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {PLAN} from './fixtures.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const t = {name: 'p1', label: 'plan p1'};
const planWith = ({risk = 'low', openness = 'middle', reach = 'low', intent = 'A sample intent.', task = 'Proof: `test -f search.txt` shows the file'} = {}) =>
  PLAN()
    .replace(/Risk: \w+/, `Risk: ${risk}`)
    .replace(/Openness: \w+/, `Openness: ${openness}`)
    .replace(/Reach: \w+/, `Reach: ${reach}`)
    .replace('A sample intent.', intent)
    .replace('Proof: `test -f search.txt` shows the file', task);

const ent = (n, kind, extra = '', body = '') => `entry: ${n}\nkind: ${kind}\n${extra}\n\n${body}`;
const pr = (n, route, {reviewer = 'independent · test', level = 'review', base = 'abc', body = '## Findings\nnone\n'} = {}) =>
  ent(n, 'plan-review', `reviewer: ${reviewer}\nroute: ${route}\nlevel: ${level}\nbase: ${base}`, body);
const ap = (n, text, {approved = 'meaning', authority = 'yes'} = {}) => {
  const h = hashSections(text);
  const lines = approved === 'intent'
    ? `intent: ${h.intent}\nratings: ${h.ratings}`
    : `intent: ${h.intent}\nratings: ${h.ratings}\nplan.meaning: ${h.plan.meaning}\nplan.exceptions: ${h.plan.exceptions}\nplan.tasks: ${h.plan.tasks}`;
  return ent(n, 'approval', `approved: ${approved}\nauthority: ${authority}`, `## Approved\n${lines}\n`);
};
const ans = (n, entries, {route = 'answered', authority = 'go on', body = null} = {}) =>
  ent(n, 'owner-answer', `route: ${route}\nauthority: ${authority}`, body ?? `## Rounds answered\n${entries.map(i => `- entry ${i}`).join('\n')}\n`);
const ledger = (...parts) => parseLedger(`# Plan ledger: p1\n\n---\n\n${parts.join('\n\n---\n\n')}`).entries;
const due = (es, text, thenText = text) => planReviewDue({ledger: es, text, thenText});

test('V1: when a plan review is due, for each ledger', () => {
  const base = planWith(), below = planWith({task: 'Proof: `test -s search.txt` shows the file'}), revIntent = planWith({intent: 'Revised intent.'});
  const rHigh = planWith({risk: 'high', openness: 'low', reach: 'low'});
  const oHigh = planWith({risk: 'middle', openness: 'high', reach: 'low'});
  const rcHigh = planWith({risk: 'middle', openness: 'low', reach: 'high'});
  const roHigh = planWith({risk: 'high', openness: 'high', reach: 'low'});
  const rrcHigh = planWith({risk: 'high', openness: 'low', reach: 'high'});

  assert.equal(due([], base), 'first', 'none');
  assert.equal(due(ledger(ap(1, base, {approved: 'intent'})), base), 'first', 'only intent approval');
  assert.equal(due(ledger(pr(1, 'passed')), below, base), null, 'passed, then edited below Intent');
  assert.equal(due(ledger(pr(1, 'passed')), revIntent, base), 'intent', 'passed, then Intent changed');

  assert.equal(due(ledger(pr(1, 'findings')), rHigh, rHigh), 'check', 'blocked, only Risk high');
  assert.equal(due(ledger(pr(1, 'findings')), oHigh, oHigh), 'check', 'blocked, only Openness high');
  assert.equal(due(ledger(pr(1, 'findings')), rcHigh, rcHigh), 'check', 'blocked, only Reach high');
  assert.equal(due(ledger(pr(1, 'findings')), roHigh, roHigh), 'second', 'blocked, Risk + Openness high');
  assert.equal(due(ledger(pr(1, 'findings')), rrcHigh, rrcHigh), 'second', 'blocked, Risk + Reach high');

  assert.equal(due(ledger(pr(1, 'findings')), revIntent, base), 'check', 'blocked, then fixed in Intent');
  assert.equal(due(ledger(ap(1, base, {approved: 'intent'}), pr(2, 'findings'), ap(3, revIntent, {approved: 'intent'})), revIntent, base), 'intent', 'blocked, then yes to changed Intent');
  assert.equal(due(ledger(ap(1, base, {approved: 'intent'}), pr(2, 'findings'), ap(3, base, {approved: 'intent'})), base, base), 'check', 'blocked, then yes to unchanged Intent');
  assert.equal(roundsSince(parseLedger, `# L\n\n---\n\n${[ap(1, base, {approved: 'intent'}), pr(2, 'findings'), ap(3, base, {approved: 'intent'}), pr(4, 'findings')].join('\n\n---\n\n')}`, 'plan-review').count, 2, 'unchanged Intent yes does not reset roundsSince');

  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'passed', {level: 'check'})), base, base), null, 'blocked, checked and passed');
  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'findings', {level: 'check'})), base, base), 'owner', 'blocked twice');
  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'findings', {level: 'check'}), ans(3, [1, 2])), base, base), null, 'blocked twice and answered');
  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'findings', {level: 'check'}), ans(3, [1, 2])), revIntent, base), 'intent', 'answered, then Intent changed');

  assert.equal(due(ledger(pr(1, 'passed'), ap(2, base)), base, base), null, 'plan approval that binds');
  assert.equal(due(ledger(pr(1, 'findings'), ap(2, base)), base, base), null, 'plan approval after findings that binds');
  assert.equal(due(ledger(pr(1, 'findings'), ap(2, base)), below, base), null, 'plan approval answers blocked review');
  assert.equal(due(ledger(pr(1, 'findings'), ap(2, base)), revIntent, base), 'intent', 'plan approval that does not bind after Intent changed');

  assert.equal(due(ledger(pr(1, 'passed', {reviewer: 'same context · planner'})), base, base), 'first', 'in-session pass alone');
  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'passed', {reviewer: 'same context · planner'})), base, base), 'check', 'in-session pass after blocked review');
  assert.equal(due(ledger(pr(1, 'findings'), ans(2, [], {route: 'waived', body: '- waived: something\n'})), base, base), 'check', 'waiver clears nothing');
  assert.equal(due(ledger(pr(1, 'findings'), ans(2, [], {route: 'single-hand exception', body: '- none: single-hand execution exception\n'})), base, base), 'check', 'worker exception clears nothing');
  assert.equal(due(ledger(pr(1, 'findings', {reviewer: 'same context · planner'})), base, base), 'first', 'in-session review with findings counts for nothing');
  assert.equal(due(ledger(pr(1, 'findings', {reviewer: 'same context · planner'}), pr(2, 'findings')), base, base), 'check', 'in-session findings before independent do not trigger owner stop');
  assert.equal(due(ledger(pr(1, 'findings')), base, null), 'second', 'blocked review whose commit is gone');
  assert.equal(due(ledger(pr(1, 'passed')), base, null), 'intent', 'passed review whose commit is gone');
});

test('V3: an approval stands after recorded changes of reach alone, and after nothing else', () => {
  const at = o => planWith(o), base = at({reach: 'middle'}), up = at({reach: 'high'}), risky = at({risk: 'high', reach: 'middle'}), both = at({risk: 'high', reach: 'high'});
  const step = (n, from, to, what, name = 'p1') => ent(n, 'owner-answer', `action: level\nroute: raised\nauthority: none needed\nsummary: level: ${what} (plan ${name})`,
    `## Rounds answered\n- ${what}\n- ratings before: ${hashSections(from).ratings}\n- ratings: ${hashSections(to).ratings}\n`);
  const stands = (text, ...after) => approvalStands(ledger(ap(1, base))[0], ledger(ap(1, base), ...after).slice(1), text);
  assert.equal(stands(base), true);
  assert.equal(stands(up, step(2, base, up, 'reach high')), true);
  for (const name of ['risk-fix', 'reach-fix']) assert.equal(stands(up, step(2, base, up, 'reach high', name)), true, name);
  assert.equal(stands(risky, step(2, base, risky, 'risk high', 'reach-fix')), false, 'risk raised');
  assert.equal(stands(at({openness: 'high', reach: 'middle'}), step(2, base, at({openness: 'high', reach: 'middle'}), 'openness high')), false, 'openness raised');
  assert.equal(stands(both, step(2, base, both, 'risk high, reach high')), false, 'risk and reach together');
  assert.equal(stands(up), false, 'edited by hand');
  assert.equal(stands(up, step(2, risky, up, 'reach high')), false, 'a hand edit before the step');
  assert.equal(stands(both, step(2, base, up, 'reach high')), false, 'a hand edit after the step');
  assert.equal(stands(at({reach: 'high', task: 'Proof: `test -s search.txt` shows the file'}), step(2, base, up, 'reach high')), false, 'another edit of the plan');
  const auto = ledger(ap(1, base, {authority: 'auto-approved (all-low unprotected)'}), step(2, base, up, 'reach high'));
  assert.equal(approvalStands(auto[0], auto.slice(1), up), false, 'the kit approved the plan by itself');
  assert.equal(due(ledger(pr(1, 'findings'), ap(2, base), step(3, base, up, 'reach high')), up, up), null, 'no plan review comes due');
});

test('V2: blocking form, wrapped finding joining, packet guidance, tamper refusal and old ledgers', () => {
  assert.equal(blockingProblem('design: x.mjs:1 breaks · instead: fix it'), null);
  assert.ok(blockingProblem('x.mjs:1 breaks · instead: fix it'), 'no reason');
  assert.ok(blockingProblem('style: x.mjs:1 looks bad · instead: rename it'), 'unknown reason');
  assert.ok(blockingProblem('design: x.mjs:1 breaks'), 'no instead:');

  const wrapped = 'entry: ?\nkind: plan-review\nrecord: plan-ledger\nplan: p1\naction: plan-review\nroute: pending\nsummary: ok\n\n## Findings\n- [open] design: a.mjs:10 misses guard\n  · instead: add guard\n';
  const joined = joinFindings(wrapped);
  assert.equal(resultProblem({unit: 'plan-review', action: 'plan-review', plan: 'p1'}, joined), null);
  assert.equal(resultProblem({unit: 'plan-review', action: 'plan-review', plan: 'p1'}, wrapped), null);
  assert.match(resultProblem({unit: 'plan-review', action: 'plan-review', plan: 'p1'}, wrapped.replace('  · instead: add guard\n', '')), /a blocking finding names its reason and what to do instead/);
  assert.equal(findingLinesOf(parseLedger(wrapped).entries[0])[0], '- [open] design: a.mjs:10 misses guard · instead: add guard');

  const draft = newEntry(kit, 'plan-ledger', 'plan-review', {plan: 'p1', action: 'plan-review', route: 'pending', date: '2026-12-24', session: 's1', base: 'abc', summary: 's'});
  assert.doesNotMatch(draft, /evidence: <what> · touches:/, 'no general finding hint in plan-review entry');

  const old = parseLedger('# L\n\n---\n\nentry: 1\nkind: plan-review\n\n## Findings\n- [open] plain old finding\n');
  assert.equal(findingsOf(parseLedger, '# L\n\n---\n\nentry: 1\nkind: plan-review\n\n## Findings\n- [open] plain old finding\n')[0].text, 'plain old finding');
  assert.equal(old.entries.length, 1);

  const facts = {verdict: {allLowUnprotected: false, milestones: {intent_agreed: {name: 'intent agreed', status: 'pass'}, plan_approved: {name: 'plan approved', status: 'fail', review: 'required'}, delivered: {name: 'delivered', status: 'fail'}, accepted: {name: 'accepted', status: 'fail'}}}, digest: 'sha256:x', plan: parsePlan(PLAN()), bad: [], def: 'main', branch: 'change/p1'};
  assert.throws(() => decideOpen(t, 'plan-review', {...facts, review: {returned: true, draft: '/d', tamper: 'a plan review is done by an independent reviewer: remove the draft and run `govkit advance` again', checked: {complete: false, problems: ['missing'], text: ''}}}, {}), e => e instanceof Refusal && /independent reviewer: remove the draft/.test(e.message));
  assert.throws(() => decideOpen(t, 'plan-review', {...facts, review: {returned: true, draft: '/d', tamper: 'this finding is not as the reviewer wrote it: - [note] lowered. Restore it and use `govkit finding settle`.', checked: {complete: true, problems: [], text: ''}}}, {}), e => e instanceof Refusal && /not as the reviewer wrote it: - \[note\] lowered/.test(e.message));
});

test('V3: "Since the plan review" lists settled accepted/dropped, [note] test:, and changed sections; empty when none', () => {
  const before = planWith(), after = planWith({task: 'Proof: `test -s search.txt` shows the file'});
  assert.deepEqual(sincePlanReview({ledger: [], reviewedText: before, text: before}), []);
  const es = ledger(
    pr(1, 'findings', {body: '## Findings\n- [accepted] design: a.mjs:1 risk · instead: split · touches: tasks · why: too big\n- [dropped] agreed: b.mjs:2 ok · instead: remove · touches: meaning · why: agreed\n- [corrected] harm: c.mjs:3 fixed · instead: guard · touches: tasks · why: fixed\n- [note] test: empty input at a.mjs:9\n- [note] minor remark\n'}),
    pr(2, 'passed', {level: 'check', base: 'def'}),
  );
  const lines = sincePlanReview({ledger: es, reviewedText: before, text: after}).join('\n');
  assert.match(lines, /^### Since the plan review/m);
  assert.match(lines, /Blocking findings made smaller or turned down:/);
  assert.match(lines, /\[accepted\] design: a\.mjs:1 risk.*why: too big/);
  assert.match(lines, /\[dropped\] agreed: b\.mjs:2 ok.*why: agreed/);
  assert.doesNotMatch(lines, /corrected/);
  assert.match(lines, /Cases the reviewer asked to test/);
  assert.match(lines, /test: empty input at a\.mjs:9/);
  assert.doesNotMatch(lines, /minor remark/);
  assert.match(lines, /Changed since the last full review: Tasks/);

  const two = (x, y) => `# Intent\n\n## Not included\n${x}\n\n# Plan\n\n## Not included\n${y}\n\n## Tasks\nt\n`;
  assert.match(sincePlanReview({reviewedText: two('a', 'b'), text: two('CHANGED', 'b')}).join('\n'), /Changed since the last full review: Not included \(Intent\)$/);
  assert.match(sincePlanReview({reviewedText: two('a', 'b'), text: two('a', 'CHANGED')}).join('\n'), /: Not included \(Plan\)$/);

  const afterAp = ledger(ap(1, after));
  assert.deepEqual(sincePlanReview({ledger: [...es, ...afterAp], reviewedText: after, text: after}), [], 'nothing since the last plan approval');
});
