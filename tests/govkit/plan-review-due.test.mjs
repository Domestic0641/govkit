// V1, V2, V3: when a plan review is due, the form of findings and filing guard, and "Since the plan review" in the Plan ask.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {planReviewDue, deliveryReviewDue, sincePlanReview, approvalStands, testAnswerProblems} from '../../govkit/bin/lib/plan-state-core.mjs';
import {findingsOf, blockersOf, joinFindings, blockingProblem, reviewFindingProblems, ownerWordsOf, ownerAccepted, withLine, roundsSince, fixesToProve, parseFixProofs} from '../../govkit/bin/lib/finding-core.mjs';
import {parseLedger, newEntry} from '../../govkit/bin/lib/records.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {resultProblem, findingLinesOf, tasksPacket} from '../../govkit/bin/lib/hand-core.mjs';
import {reviewPacket} from '../../govkit/bin/lib/hand-lifecycle-core.mjs';
import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';
import {readFileSync} from 'node:fs';
import {decideOpen} from '../../govkit/bin/lib/advance-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {plannedProofs} from '../../govkit/bin/lib/change-artifact.mjs';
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
  assert.equal(due([], base), 'first', 'none');
  assert.equal(due(ledger(ap(1, base, {approved: 'intent'})), base), 'first', 'only intent approval');
  assert.equal(due(ledger(pr(1, 'passed')), below, base), null, 'passed, then edited below Intent');
  assert.equal(due(ledger(pr(1, 'passed')), revIntent, base), 'intent', 'passed, then Intent changed');
  for (const o of [{risk: 'high', openness: 'low', reach: 'low'}, {risk: 'middle', openness: 'high', reach: 'low'}, {risk: 'middle', openness: 'low', reach: 'high'}, {risk: 'high', openness: 'high', reach: 'low'}, {risk: 'high', openness: 'low', reach: 'high'}]) {
    const p = planWith(o); assert.equal(due(ledger(pr(1, 'findings')), p, p), 'check', JSON.stringify(o));
  }

  assert.equal(due(ledger(pr(1, 'findings')), revIntent, base), 'check', 'blocked, then fixed in Intent');
  assert.equal(due(ledger(ap(1, base, {approved: 'intent'}), pr(2, 'findings'), ap(3, revIntent, {approved: 'intent'})), revIntent, base), 'intent', 'blocked, then yes to changed Intent');
  assert.equal(due(ledger(ap(1, base, {approved: 'intent'}), pr(2, 'findings'), ap(3, base, {approved: 'intent'})), base, base), 'check', 'blocked, then yes to unchanged Intent');
  assert.equal(roundsSince(parseLedger, `# L\n\n---\n\n${[ap(1, base, {approved: 'intent'}), pr(2, 'findings'), ap(3, base, {approved: 'intent'}), pr(4, 'findings')].join('\n\n---\n\n')}`, 'plan-review').count, 2, 'unchanged Intent yes does not reset roundsSince');

  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'passed', {level: 'check'})), base, base), null, 'blocked, checked and passed');
  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'findings', {level: 'check'})), base, base), 'check', '1st re-check technical continues');
  for (const f of ['- [open] agreed: x', '- [open] harm: x', '- [open] design: x · harm: y', '- [open] design: x · again: 1.1', '- [dropped] agreed: x'])
    assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'findings', {level: 'check', body: `## Findings\n${f}\n`})), base, base), 'owner', f);
  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'findings', {level: 'check'}), pr(3, 'findings', {level: 'check'})), base, base), 'owner', '2nd re-check stops');
  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'findings', {level: 'check'}), pr(3, 'findings', {level: 'check'}), ans(4, [1, 2, 3])), base, base), null, 'answered clears');
  assert.equal(due(ledger(pr(1, 'findings'), pr(2, 'findings', {level: 'check'}), pr(3, 'findings', {level: 'check'}), ans(4, [1, 2, 3])), revIntent, base), 'intent', 'answered, then Intent changed');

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
  assert.equal(due(ledger(pr(1, 'findings')), base, null), 'intent', 'blocked review whose commit is gone');
  assert.equal(due(ledger(pr(1, 'passed')), base, null), 'intent', 'passed review whose commit is gone');
});

test('V1 & V2: delivery blocking reasons and deliveryReviewDue', () => {
  for (const r of ['agreed', 'requirement', 'result', 'proof', 'design'])
    assert.equal(blockingProblem(`${r}: a.mjs:1 breaks · in use: wrong output · instead: fix it`, 'delivery-review'), null, r);
  assert.match(blockingProblem('harm: a.mjs:1 breaks · in use: wrong output · instead: fix it', 'delivery-review'), /its reason\.[\s\S]*agreed \| requirement \| result \| proof \| design/);
  assert.match(blockingProblem('result: a.mjs:1 breaks · in use: wrong output', 'delivery-review'), /what to do instead \(`instead:`\)/);
  assert.match(blockingProblem('result: a.mjs:1 breaks · instead: fix it', 'delivery-review'), /what goes wrong in ordinary use \(`in use:`\)/);
  assert.equal(blockingProblem('harm: a.mjs:1 breaks · in use: wrong output · instead: fix it'), null, 'plan keeps harm');
  assert.match(blockingProblem('result: a.mjs:1 breaks · in use: wrong output · instead: fix it'), /agreed \| requirement \| harm \| design/);
  assert.match(blockingProblem('proof: a.mjs:1 breaks · in use: wrong output · instead: fix it'), /agreed \| requirement \| harm \| design/);
  for (const unit of ['plan-review', 'delivery-review']) {
    for (const bad of ['none', 'none.', 'no', 'no.', 'NO.', 'nothing', 'nothing.', 'Nothing', 'n/a', 'n/a.', ''])
      assert.match(blockingProblem(`design: a.mjs:1 breaks · in use: ${bad} · instead: fix it`, unit), /in use:/, `${unit} bad in use: "${bad}"`);
    assert.equal(blockingProblem('design: a.mjs:1 breaks · in use: no error is shown when the file is missing · instead: fix it', unit), null, `${unit} harm starting with no`);
  }
  assert.match(blockingProblem('design: a.mjs:1 breaks · in use: · instead: fix it'), /in use:/, 'empty before · separator');
  assert.match(blockingProblem('x.mjs:1 breaks'), /its reason, what goes wrong in ordinary use \(`in use:`\), what to do instead \(`instead:`\)/, 'all three missing');
  assert.equal(blockingProblem('design: a.mjs:1 breaks · instead: fix it · in use: wrong output'), null, 'instead before in use');
  assert.equal(blockingProblem('result: a.mjs:1 breaks · instead: fix it · in use: wrong output', 'delivery-review'), null, 'delivery instead before in use');
  assert.match(blockingProblem('design: a.mjs:1 breaks · instead: fix it'), /A finding with no such harm is a `\[note\]`\./);

  const base = planWith(), revIntent = planWith({intent: 'Revised intent.'});
  const dr = (n, route, body = '## Findings\nnone\n', baseRef = 'abc') => ent(n, 'delivery-review', `reviewer: independent · m\nroute: ${route}\nbase: ${baseRef}`, body);
  const dDue = (es, text = base, thenText = base) => deliveryReviewDue({ledger: es, text, thenText});

  assert.equal(dDue([]), 'first');
  assert.equal(dDue(ledger(dr(1, 'findings'), pr(2, 'passed'))), 'first', 'delivery review before first independent plan review');
  assert.equal(dDue(ledger(dr(1, 'passed'))), 'again');
  assert.equal(dDue(ledger(dr(1, 'passed')), revIntent, base), 'intent');
  assert.equal(dDue(ledger(dr(1, 'passed')), base, null), 'intent');
  assert.equal(dDue(ledger(dr(1, 'findings', '## Findings\nnone\n'))), 'check', 'route: findings with no finding lines');
  assert.equal(dDue(ledger(dr(1, 'findings', '## Findings\n- [open] result: bad · instead: fix\n'))), 'check');
  assert.equal(dDue(ledger(dr(1, 'findings', '## Findings\n- [corrected] result: bad · instead: fix · why: fixed · elsewhere: a.mjs\n'))), 'check');
  assert.equal(dDue(ledger(dr(1, 'findings', '## Findings\n- [accepted] result: bad · instead: fix · why: ok\n'))), 'check', 'accepted without owner words');
  assert.equal(dDue(ledger(dr(1, 'findings', '## Findings\n- [accepted] result: bad · instead: fix · why: ok · owner: "leave it"\n- [note] minor\n'))), 'accepted');
  assert.equal(dDue(ledger(dr(1, 'findings', '## Findings\n- [accepted] result: bad · instead: fix · why: ok · owner: "leave it"\n')), revIntent, base), 'intent', 'intent wins over accepted');
  assert.equal(dDue(ledger(dr(1, 'findings', '## Shape\n- [open] `a.mjs` · one owner: not met · `a.mjs:1` · split\n## Findings\nnone\n'))), 'check', 'open shape answer stops');
  assert.equal(dDue(ledger(dr(1, 'findings', '## Shape\n- [accepted] `a.mjs` · one owner: not met · `a.mjs:1` · split · why: small · owner: "leave it"\n## Findings\nnone\n'))), 'accepted', 'accepted shape answer');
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
  assert.equal(blockingProblem('design: x.mjs:1 breaks · in use: crashes · instead: fix it'), null);
  assert.ok(blockingProblem('x.mjs:1 breaks · in use: crashes · instead: fix it'), 'no reason');
  assert.ok(blockingProblem('style: x.mjs:1 looks bad · in use: ugly · instead: rename it'), 'unknown reason');
  assert.ok(blockingProblem('design: x.mjs:1 breaks · in use: crashes'), 'no instead:');
  assert.ok(blockingProblem('design: x.mjs:1 breaks · instead: fix it'), 'no in use:');

  const wrapped = 'entry: ?\nkind: plan-review\nrecord: plan-ledger\nplan: p1\naction: plan-review\nroute: pending\nsummary: ok\n\n## Findings\n- [open] design: a.mjs:10 misses guard\n  · in use: crashes on null · instead: add guard\n';
  const joined = joinFindings(wrapped);
  assert.equal(resultProblem({unit: 'plan-review', action: 'plan-review', plan: 'p1'}, joined), null);
  assert.equal(resultProblem({unit: 'plan-review', action: 'plan-review', plan: 'p1'}, wrapped), null);
  assert.match(resultProblem({unit: 'plan-review', action: 'plan-review', plan: 'p1'}, wrapped.replace('  · in use: crashes on null · instead: add guard\n', '')), /this blocking finding does not say/);
  assert.equal(findingLinesOf(parseLedger(wrapped).entries[0])[0], '- [open] design: a.mjs:10 misses guard · in use: crashes on null · instead: add guard');

  // Delivery review card appears in full packet only; bad reason, missing in use:, settlement status refused; wrapped finding & note-only pass.
  const card = readFileSync(join(kit, 'cards', 'delivery-review.md'), 'utf8');
  const whatBlocks = readFileSync(join(kit, 'rules', 'findings.md'), 'utf8').split(/^## What blocks\s*$/m)[1].split(/^## /m)[0].trim();
  const lastDr = ledger(ent(1, 'delivery-review', 'route: findings', '## Findings\nnone\n'))[0];
  const basePkt = {unit: 'delivery-review', planName: 'p1', files: [], plan: parsePlan(PLAN()), text: PLAN(), repo: '/r', rel: 'plans/p1/change.md', whatBlocks, cardText: card, levelTextStr: '', evidence: [], last: lastDr, earlier: [lastDr], fromRef: 'a', headRef: 'b', sinceDiff: '', recordsDiff: ''};
  const fullPkt = reviewPacket({...basePkt, due: 'first', known: false, forcedFresh: false});
  const checkPkt = reviewPacket({...basePkt, due: 'check', known: true, forcedFresh: false});
  assert.ok(fullPkt.inputs.some(i => i.heading === 'What blocks' && i.body === whatBlocks));
  assert.ok(fullPkt.inputs.some(i => i.heading === 'Steps to do' && i.body.includes(card)));
  assert.ok(checkPkt.inputs.some(i => i.heading === 'What blocks' && i.body === whatBlocks));
  assert.ok(!checkPkt.inputs.some(i => i.heading === 'Steps to do'));
  const drRes = body => `entry: ?\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: pending\nsummary: ok\n\n## Findings\n${body}\n`;
  assert.match(resultProblem({unit: 'delivery-review', action: 'delivery-review', plan: 'p1'}, drRes('- [open] no reason here')), /agreed \| requirement \| result \| proof \| design/);
  assert.match(resultProblem({unit: 'delivery-review', action: 'delivery-review', plan: 'p1'}, drRes('- [open] result: a.mjs:1 missing harm · instead: fix it')), /in use:/);
  assert.match(resultProblem({unit: 'delivery-review', action: 'delivery-review', plan: 'p1'}, drRes('- [accepted] result: bad total')), /only `- \[open\]` or `- \[note\]`/);
  assert.equal(resultProblem({unit: 'delivery-review', action: 'delivery-review', plan: 'p1'}, drRes('- [open] result: a.mjs:1 wrapped across\n  two lines · in use: wrong output · instead: keep it together')), null);
  assert.equal(resultProblem({unit: 'delivery-review', action: 'delivery-review', plan: 'p1'}, drRes('- [note] minor observation')), null);

  const draft = newEntry(kit, 'plan-ledger', 'plan-review', {plan: 'p1', action: 'plan-review', route: 'pending', date: '2026-12-24', session: 's1', base: 'abc', summary: 's'});
  assert.doesNotMatch(draft, /evidence: <what> · touches:/, 'no general finding hint in plan-review entry');

  const oldText = '# L\n\n---\n\nentry: 1\nkind: plan-review\nroute: findings\n\n## Findings\n- [open] plain old finding\n- [corrected] old settled · why: fixed\n';
  const old = parseLedger(oldText);
  assert.deepEqual(findingsOf(parseLedger, oldText).map(f => [f.status, f.text]), [['open', 'plain old finding'], ['corrected', 'old settled · why: fixed']]);
  assert.deepEqual(blockersOf(parseLedger, oldText).map(b => [b.id, b.reason]), [['1.1', 'no reason'], ['1.2', 'no reason']]);
  assert.deepEqual(roundsSince(parseLedger, oldText, 'plan-review'), {count: 1, entries: [1]});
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
  assert.match(lines, /Remarks of the plan review, which stop nothing:\n- 1\.5 minor remark/);
  assert.match(lines, /Changed since the last full review: Tasks/);

  const remarkOnly = ledger(pr(1, 'passed', {body: '## Findings\n- [note] small note\n'}));
  assert.match(sincePlanReview({ledger: remarkOnly, reviewedText: before, text: before}).join('\n'), /Remarks of the plan review, which stop nothing:\n- 1\.1 small note/);

  const two = (x, y) => `# Intent\n\n## Not included\n${x}\n\n# Plan\n\n## Not included\n${y}\n\n## Tasks\nt\n`;
  assert.match(sincePlanReview({reviewedText: two('a', 'b'), text: two('CHANGED', 'b')}).join('\n'), /Changed since the last full review: Not included \(Intent\)$/);
  assert.match(sincePlanReview({reviewedText: two('a', 'b'), text: two('a', 'CHANGED')}).join('\n'), /: Not included \(Plan\)$/);

  const afterAp = ledger(ap(1, after));
  assert.deepEqual(sincePlanReview({ledger: [...es, ...afterAp], reviewedText: after, text: after}), [], 'nothing since the last plan approval');
});

test('delivery review entry 10: returned statuses, indented bullets, quoted owner words, and rework notes', () => {
  // Finding 1: returned delivery review rejects settlement statuses
  for (const status of ['accepted', 'corrected', 'dropped', 'narrowed', 'rejected']) {
    const body = `## Findings\n- [${status}] result: a.mjs:1 bad total\n`;
    const probs = reviewFindingProblems(body, 'delivery-review');
    assert.equal(probs.length, 1, status);
    assert.match(probs[0], /only `- \[open\]` or `- \[note\]`/);
    const res = `entry: ?\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: pending\nsummary: ok\n\n${body}`;
    assert.match(resultProblem({unit: 'delivery-review', action: 'delivery-review', plan: 'p1'}, res), /only `- \[open\]` or `- \[note\]`/);
  }
  assert.deepEqual(reviewFindingProblems('## Shape\n- [accepted] `a.mjs` · one owner: not met · `a.mjs:1` · ok · owner: "yes"\n## Findings\n- [note] minor\n', 'delivery-review'), [], 'Shape excluded from findings validator');

  // Finding 2: indented finding bullets normalized before joining prose, wrapped continuations preserved
  const indFindings = '## Findings\n- [note] first remark\n  - [open] no reason here\n';
  assert.equal(findingsOf(parseLedger, `entry: 1\nkind: delivery-review\n\n${indFindings}`).length, 2);
  assert.match(reviewFindingProblems(indFindings, 'delivery-review')[0], /agreed \| requirement \| result \| proof \| design/);
  assert.equal(withLine(indFindings, 1, '- [corrected] fixed'), '## Findings\n- [note] first remark\n- [corrected] fixed\n');
  const indShape = '## Shape\n  - [open] `a.mjs` · one owner: not met · `a.mjs:1` · split\n## Findings\nnone\n';
  assert.equal(findingsOf(parseLedger, `entry: 1\nkind: delivery-review\n\n${indShape}`)[0].status, 'open');
  const wrapped = '## Findings\n- [open] result: a.mjs:10 wrapped across\n  two lines · in use: wrong output · instead: keep it together\n';
  assert.deepEqual(reviewFindingProblems(wrapped, 'delivery-review'), []);

  // Finding 8: final owner field preserves internal quotes, requires nonblank, rejects unanchored example
  assert.equal(ownerWordsOf('result: x · why: ok · owner: ""Keep it" for now"'), '"Keep it" for now');
  assert.equal(ownerAccepted({status: 'accepted', text: 'result: x · why: ok · owner: ""Keep it" for now"'}), true);
  assert.equal(ownerAccepted({status: 'accepted', text: 'result: x · why: ok · owner: "   "'}), false);
  assert.equal(ownerAccepted({status: 'accepted', text: 'result: example · owner: "fake" · touches: delivery · why: no owner'}), false);
  assert.equal(ownerWordsOf('result: example · owner: "fake" · in use: bad'), '');
  assert.equal(ownerWordsOf('result: example · owner: "fake" · again: 1.1'), '');

  assert.equal(ownerWordsOf('result: writes · owner: "fake" · touches: delivery · why: ok · owner: "real"'), 'real', 'the last field, not an example before it');
  assert.equal(ownerWordsOf('result: writes · owner: "fake" · touches: delivery · why: they said "no"'), '', 'an example is no yes, even when the line ends in a quote');

  // Finding 6: rework packet keeps notes out of "the lines to fix" and its trigger
  const gatesConfig = readGatesConfigFromText(readFileSync(join(kit, 'config', 'gates.yaml'), 'utf8'), 'gates.yaml').config;
  const planText = PLAN().replace('Where: here', 'Where: a worker'), plan = parsePlan(planText);
  const pktWith = lText => tasksPacket({text: planText, plan, tasks: [1], commit: 'abc', ledgerText: lText, gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}).inputs;
  const mixed = pktWith('# L\n\n---\n\nentry: 2\nkind: delivery-review\nroute: findings\n\n## Findings\n- [open] result: bad · instead: fix\n- [note] context note\n');
  assert.match(mixed.find(i => i.heading === 'Delivery review entry 2: the lines to fix').body, /bad/);
  assert.doesNotMatch(mixed.find(i => i.heading === 'Delivery review entry 2: the lines to fix').body, /context note/);
  assert.match(mixed.find(i => /notes \(for context only/.test(i.heading)).body, /context note/);
  const notesOnly = pktWith('# L\n\n---\n\nentry: 2\nkind: delivery-review\nroute: findings\n\n## Findings\n- [accepted] result: bad · instead: fix · why: rare · owner: "keep"\n- [note] shape note\n');
  assert.equal(notesOnly.find(i => i.heading === 'Before you fix'), undefined);
  assert.equal(notesOnly.find(i => /the lines to fix/.test(i.heading)), undefined);
  assert.match(notesOnly.find(i => /notes \(for context only/.test(i.heading)).body, /shape note/);
});

test('V1: fixesToProve picks corrected findings of a standing non-passed delivery review, ## Shape included; parseFixProofs strips fence indent', () => {
  const dr = (n, route, body) => ent(n, 'delivery-review', `reviewer: independent · m\nroute: ${route}\nbase: abc`, body);
  assert.deepEqual(fixesToProve(null), []);
  assert.deepEqual(fixesToProve(ledger(dr(4, 'passed', '## Findings\n- [corrected] a · why: w · elsewhere: x\n'))[0]), []);
  const body = [
    '## Shape',
    '- [corrected] `a.mjs` · one owner: not met · `a.mjs:1` · split · why: fixed · elsewhere: all',
    '- [accepted] `b.mjs` · one owner: not met · `b.mjs:1` · ok · owner: "keep"',
    '## Findings',
    '- [corrected] result: c.mjs:2 wrong · instead: fix · why: fixed · elsewhere: all',
    '- [dropped] design: d.mjs:3 ok · instead: drop · why: agreed',
    '- [note] minor remark',
  ].join('\n');
  assert.deepEqual(fixesToProve(ledger(dr(4, 'findings', body))[0]), ['4.1', '4.3']);

  const text = [
    '- 4.1: `node --test a.test.mjs`',
    '  ```diff',
    '  --- a/src/a.mjs',
    '  +++ b/src/a.mjs',
    '  @@ -1,3 +1,3 @@',
    '   keep',
    '  -new line',
    '  +old line',
    '  ```',
    '- 4.3: no test: comment wording only',
  ].join('\n');
  const parsed = parseFixProofs(text);
  assert.deepEqual(parsed, [
    {id: '4.1', test: 'node --test a.test.mjs', patch: '--- a/src/a.mjs\n+++ b/src/a.mjs\n@@ -1,3 +1,3 @@\n keep\n-new line\n+old line\n'},
    {id: '4.3', reason: 'comment wording only'},
  ]);
});

test('V4: blockersOf lists plan and delivery review blockers with reason, keeps whole text when none, skips notes, dropped and evidence', () => {
  const planReview = ent(1, 'plan-review', 'route: findings', [
    '## Findings',
    '- [open]   design: a.mjs:1 split it · instead: split',
    '- [open] result: cross-kind in plan review · instead: fix',
    '- [note] minor remark',
    '- [dropped] agreed: turned down · instead: keep',
  ].join('\n'));
  const evidence = ent(2, 'evidence', 'outcome: done', '## Findings\n- [open] design: from evidence\n');
  const deliveryReview = ent(3, 'delivery-review', 'route: findings', [
    '## Shape',
    '- [open] `a.mjs` · one owner: not met · `a.mjs:1` · split',
    '- [corrected] `b.mjs` · pure core: not met · `b.mjs:2` · extract · why: done · elsewhere: none',
    '## Findings',
    '- [corrected] result: b.mjs:5 wrong sum · instead: fix · why: fixed · elsewhere: all',
    '- [open] harm: cross-kind in delivery review · instead: guard',
    '- [open] src/a.mjs:42 missing null check',
    '- [note] context note',
    '- [dropped] proof: dropped one · instead: drop',
  ].join('\n'));
  const text = `# Plan ledger: p1\n\n---\n\n${[planReview, evidence, deliveryReview].join('\n\n---\n\n')}`;
  assert.deepEqual(blockersOf(parseLedger, text), [
    {id: '1.1', kind: 'plan-review', reason: 'design', text: 'a.mjs:1 split it · instead: split'},
    {id: '1.2', kind: 'plan-review', reason: 'no reason', text: 'result: cross-kind in plan review · instead: fix'},
    {id: '3.1', kind: 'delivery-review', reason: 'no reason', text: '`a.mjs` · one owner: not met · `a.mjs:1` · split'},
    {id: '3.2', kind: 'delivery-review', reason: 'no reason', text: '`b.mjs` · pure core: not met · `b.mjs:2` · extract · why: done · elsewhere: none'},
    {id: '3.3', kind: 'delivery-review', reason: 'result', text: 'b.mjs:5 wrong sum · instead: fix · why: fixed · elsewhere: all'},
    {id: '3.4', kind: 'delivery-review', reason: 'no reason', text: 'harm: cross-kind in delivery review · instead: guard'},
    {id: '3.5', kind: 'delivery-review', reason: 'no reason', text: 'src/a.mjs:42 missing null check'},
  ]);
  assert.deepEqual(blockersOf(parseLedger, '---\n\nnot a ledger'), []);
});

test('V9: govkit/rules/findings.md holds a filled ## What blocks section', () => {
  const rules = readFileSync(join(kit, 'rules', 'findings.md'), 'utf8');
  const section = rules.split(/^## What blocks\s*$/m)[1]?.split(/^## /m)[0]?.trim() ?? '';
  assert.ok(section.length > 0, '## What blocks section is present and filled');
});

test('V1: plan-review test cases require one valid answer in ### Tests, and tasksPacket attaches matching answers', () => {
  const twoTaskPlan = testsBody => PLAN()
    .replace('Where: here', 'Where: a worker')
    .replace(/### Tests\n[\s\S]*?(?=\n### 1\.)/, `### Tests\n${testsBody}\n`)
    .replace(/\n+$/, '') + '\n\n### 2. Second task\n\nRealizes: Notes can be searched\nWrite: `new: second.txt`\nRead: `capabilities/notes.md`\nVerify: command\n- 2.1 new: `second.txt`: made\nProof: `test -f second.txt` exists\nWhere: a worker\n';
  const v1 = '- V1 [suite everyday] first case · harm · `test -f search.txt` passes · task 1';
  const v2 = '- V2 [suite everyday] second case · harm · `test -f second.txt` passes · task 2';
  const vOwner = '- V3 [owner] owner check · harm · look · task 1';
  const fiveCases = ledger(pr(2, 'passed', {body: [
    '## Findings',
    '- [note] test: case one at a.mjs:1',
    '- [note] test: case two at a.mjs:2',
    '- [note] test: case three at a.mjs:3',
    '- [note] test: case four at a.mjs:4',
    '- [note] test: case five at a.mjs:5',
  ].join('\n')}));

  // No cases asked -> passes even with no answers.
  assert.deepEqual(testAnswerProblems({ledger: ledger(pr(1, 'passed')), testsText: v1}), []);
  // Case asked before the last Plan approval -> passes.
  const basePlan = twoTaskPlan(v1);
  assert.deepEqual(testAnswerProblems({ledger: [...fiveCases, ...ledger(ap(3, basePlan))], testsText: v1}), []);

  // Of five cases, one has no answer -> refused, naming that case and both forms.
  const fourAnswered = [v1, v2, '- 2.1: V1', '- 2.2: V2', '- 2.3: V1, V2', '- 2.4: none: unreachable here'].join('\n');
  const oneMissing = testAnswerProblems({ledger: fiveCases, testsText: fourAnswered});
  assert.equal(oneMissing.length, 1);
  assert.match(oneMissing[0], /2\.5.*case five at a\.mjs:5.*- 2\.5: V<n>.*- 2\.5: none: <why>/);

  // Two answers -> refused.
  const dup = testAnswerProblems({ledger: fiveCases, testsText: [fourAnswered, '- 2.5: V1', '- 2.5: V2'].join('\n')});
  assert.equal(dup.length, 1);
  assert.match(dup[0], /2\.5.*2 answers.*- 2\.5: V<n>.*- 2\.5: none: <why>/);

  // Missing test -> refused.
  const missingTest = testAnswerProblems({ledger: fiveCases, testsText: [fourAnswered, '- 2.5: V99'].join('\n')});
  assert.equal(missingTest.length, 1);
  assert.match(missingTest[0], /2\.5.*V99.*- 2\.5: V<n>.*- 2\.5: none: <why>/);

  // Good and missing test -> refused.
  const mixed = testAnswerProblems({ledger: fiveCases, testsText: [fourAnswered, '- 2.5: V1, V99'].join('\n')});
  assert.equal(mixed.length, 1);
  assert.match(mixed[0], /2\.5.*V99/);

  // Only words -> refused.
  const words = testAnswerProblems({ledger: fiveCases, testsText: [fourAnswered, '- 2.5: covered by task 1'].join('\n')});
  assert.equal(words.length, 1);
  assert.match(words[0], /2\.5.*no planned test/);

  // none: with no reason -> refused.
  const emptyNone = testAnswerProblems({ledger: fiveCases, testsText: [fourAnswered, '- 2.5: none:   '].join('\n')});
  assert.equal(emptyNone.length, 1);
  assert.match(emptyNone[0], /2\.5.*no reason/);

  // All five answered well -> passes, and plannedProofs treats answers as well-formed (not bad).
  const allGood = [fourAnswered, '- 2.5: V1'].join('\n');
  assert.deepEqual(testAnswerProblems({ledger: fiveCases, testsText: allGood}), []);
  assert.deepEqual(plannedProofs(allGood).bad, []);
  assert.equal(plannedProofs(allGood).answers.length, 5);

  // `- none: <why>` for Tests itself stands beside `- <entry>.<n>: none: <why>` without harm.
  const noneTests = '- none: pure wording change\n- 2.1: none: no tests in plan';
  const oneCase = ledger(pr(2, 'passed', {body: '## Findings\n- [note] test: single case\n'}));
  assert.deepEqual(testAnswerProblems({ledger: oneCase, testsText: noneTests}), []);

  // sincePlanReview shows the answer beside its case.
  const sr = sincePlanReview({ledger: oneCase, reviewedText: twoTaskPlan(v1), text: twoTaskPlan(`${v1}\n- 2.1: V1`)}).join('\n');
  assert.match(sr, /- 2\.1 test: single case — V1/);
  assert.doesNotMatch(sr, /Tell the owner which planned test covers it/);

  // tasksPacket attaches only answers matching that task's non-owner planned tests; multi-test answer reaches both tasks; none: omitted.
  const gatesConfig = readGatesConfigFromText(readFileSync(join(kit, 'config', 'gates.yaml'), 'utf8'), 'gates.yaml').config;
  const pktText = twoTaskPlan([v1, v2, vOwner, '- 2.1: V1', '- 2.2: V2', '- 2.3: V1, V2', '- 2.4: none: unreachable', '- 2.5: V3'].join('\n'));
  const pktPlan = parsePlan(pktText);
  const terms = n => tasksPacket({text: pktText, plan: pktPlan, tasks: [n], commit: 'abc', gatesConfig, pendingCount: 2, reopenedTasks: [], freshWarmTasks: []}).inputs.find(i => i.heading === `The terms of task ${n}`).body;
  const t1 = terms(1), t2 = terms(2);
  assert.match(t1, /- 2\.1: V1/);
  assert.doesNotMatch(t1, /- 2\.2: V2/);
  assert.match(t1, /- 2\.3: V1, V2/);
  assert.doesNotMatch(t1, /- 2\.4: none:/);
  assert.doesNotMatch(t1, /- 2\.5: V3/);
  assert.doesNotMatch(t2, /- 2\.1: V1/);
  assert.match(t2, /- 2\.2: V2/);
  assert.match(t2, /- 2\.3: V1, V2/);
  assert.doesNotMatch(t2, /- 2\.4: none:/);
  assert.doesNotMatch(t2, /- 2\.5: V3/);
});
