// What `govkit advance` decides at each milestone, from plain facts and with no repository; and that a check never carries an effect.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decideIntent, decideRounds, guardOpen, nextStepOf, decideOpen, planStopOf, deliveryStopOf, planStopReasons, planNeedsOwner, validateSequenceOrder} from '../../govkit/bin/lib/advance-core.mjs';
import {planStopFlags} from '../../govkit/bin/lib/milestones.mjs';
import {isReviewConfirmable, isReviewCurrent, testAnswersDue, sincePlanReview} from '../../govkit/bin/lib/plan-state-core.mjs';
import {roundsSince, isAgain} from '../../govkit/bin/lib/finding-core.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {checkPlan} from '../../govkit/bin/lib/plan-check-core.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {unprovenProofs, unchangedEntries, recheckEntry, allowanceToApprove} from '../../govkit/bin/lib/deliver-core.mjs';
import {tasksPacket} from '../../govkit/bin/lib/hand-core.mjs';
import {plannedProofs} from '../../govkit/bin/lib/change-artifact.mjs';
import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';
import {readFileSync} from 'node:fs';
import {PLAN, INTENT} from './fixtures.mjs';

const t = {name: 'p1', label: 'plan p1'};
const refused = (code, fn, re) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (`) && (!re || re.test(e.message)), `expected ${code}`);
const kinds = d => d.effects.map(e => e.kind);

// ---- Milestone 1: Intent agreed
const intent = (o = {}) => { const text = INTENT(), plan = parsePlan(text); return {text, plan, bad: [], warnings: [], done: [], queuedYes: false, queuedLedger: undefined, drift: [], seq: [], ...o}; };

test('Intent: a missing draft and an invalid Intent are refused, in that order', () => {
  refused('no-plan-draft', () => decideIntent(t, {text: ''}, {}));
  refused('plan-invalid', () => decideIntent(t, intent({bad: ['Purpose: missing']}), {}), /Purpose: missing/);
});

test('Intent: a queued item with the owner\'s yes opens on it, unless it waits or moved on', () => {
  const queued = o => intent({queuedYes: true, queuedLedger: '# Plan ledger: p1\n', ...o});
  refused('item-waiting', () => decideIntent(t, queued({plan: parsePlan(INTENT({deps: ['other']}))}), {}), /is queued and waits on other/);
  refused('item-stale', () => decideIntent(t, queued({drift: ['notes R1 changed']}), {}), /notes R1 changed/);
  assert.match(decideIntent(t, queued(), {check: true}).result.output, /queued with the owner's Intent approval/);
  const d = decideIntent(t, queued(), {});
  assert.deepEqual(d.effects, [{kind: 'open-intent', ledger: '# Plan ledger: p1\n'}], 'opened on the queued ledger, with no new approval');
});

test('Intent: a sequence that cannot be queued is refused before the item waits', () => {
  const seqRefusal = new Refusal('intent-invalid (retry-safe): change.q2.md: bad.');
  assert.throws(() => decideIntent(t, intent({seq: {refusal: seqRefusal}, plan: parsePlan(INTENT({deps: ['other']}))}), {}), e => e === seqRefusal);
  refused('item-waiting', () => decideIntent(t, intent({plan: parsePlan(INTENT({deps: ['other']}))}), {}), /opens first, but waits on other/);
  const firstText = INTENT({deps: ['second']}), secondText = INTENT({deps: ['first'], add: 'Notes have tags'});
  const first = parsePlan(firstText), second = parsePlan(secondText);
  const seq = {second: {id: 'second', text: secondText, plan: second}};
  const items = [{id: 'second', validName: true, exists: false, text: secondText, plan: second, intentProblems: []}];
  assert.throws(
    () => validateSequenceOrder({firstName: 'first', first, seq, items, order: ['first', 'second'], knownDeps: new Set()}),
    e => e instanceof Refusal && /^intent-invalid \(retry-safe\):/.test(e.message) && /cycle \((first, second|second, first)\)/.test(e.message),
  );
});

test('Intent: the ask shows the draft, the queued items and the notes, and needs the owner\'s yes', () => {
  const f = intent({seq: [{id: 'q2', text: 'Q2 TEXT'}], warnings: ['a warning'], drift: ['moved']});
  const {result} = decideIntent(t, f, {check: true});
  assert.match(result.output, /## Queued after it, in order \(only p1 opens now\)\n\n### q2\n\nQ2 TEXT/);
  assert.match(result.output, /note: a warning\nnote: moved on since the earlier approval, check the Capability deltas: moved/);
  assert.match(result.output, /Ask the owner, then: govkit advance p1 --owner "<their words>"\n$/);
  refused('owner-action', () => decideIntent(t, f, {}), /Intent agreed needs the owner's yes/);
  const d = decideIntent(t, f, {owner: 'yes'});
  assert.deepEqual(kinds(d), ['record-sequence', 'open-intent']);
  assert.equal(d.effects[1].owner, 'yes');
  assert.deepEqual(d.result.queued, ['q2']);
});

// ---- Milestones 2 to 4: the guards on an open change
const approvalFor = text => { const h = hashSections(text); return parseLedger(`# Plan ledger: p1\n\n---\n\nentry: 1\nkind: approval\napproved: intent\n\n## Approved\nintent: ${h.intent}\nratings: ${h.ratings}\n`).entries; };
const open = (o = {}) => { const text = PLAN(); return {text, plan: parsePlan(text), ledgerText: '', ledger: approvalFor(text), floor: null, ...o}; };

const reviewLedger = (kind = 'delivery-review') => { const ledgerText = `# Plan ledger: p1\n\n---\n\nentry: 2\nkind: ${kind}\nroute: findings\n\n## Findings\n- [open] the plan misses a test\n- [open] a wrong result\n`; return {ledgerText, ledger: parseLedger(ledgerText).entries}; };

test('an open change is refused while its change.md is missing or a finding is open, naming both ways on', () => {
  refused('no-plan-file', () => guardOpen(t, open({text: ''}), {}), /plans\/p1\/change\.md is missing/);
  refused('open-findings', () => guardOpen(t, open(reviewLedger()), {}), /2 open finding.*finding settle p1.*--disposition <entry>\.<n>=<task\|review>/);
  const draftOpen = [{id: 'evidence.1', status: 'open'}];
  refused('open-findings', () => guardOpen(t, open({draftOpen}), {}), /1 open finding\(s\).*evidence\.1/);
  assert.equal(guardOpen(t, open({draftOpen: []}), {}), undefined);
});

test('a disposition names every open finding of the last delivery review and only those, and settles no other finding', () => {
  const f = open(reviewLedger());
  assert.deepEqual(guardOpen(t, f, {disposition: ['2.1=1', '2.2=review']}), {'2.1': 1, '2.2': 'review'});
  assert.deepEqual(guardOpen(t, f, {disposition: ['2.1=1', '2.2=1'], owner: 'yes'}), {'2.1': 1, '2.2': 1});
  refused('bad-disposition', () => guardOpen(t, f, {disposition: '2.1=1'}), /2\.1, 2\.2/);
  refused('bad-disposition', () => guardOpen(t, f, {disposition: ['2.1=1', '2.2=1', '2.3=1']}));
  refused('bad-disposition', () => guardOpen(t, f, {disposition: ['2.1=9', '2.2=review']}));
  refused('open-findings', () => guardOpen(t, open(reviewLedger('plan-review')), {disposition: ['2.1=review', '2.2=review']}), /2\.1, 2\.2/);
  refused('open-findings', () => guardOpen(t, open({...reviewLedger(), draftOpen: [{id: 'evidence.1', status: 'open'}]}), {disposition: ['2.1=1', '2.2=1']}), /evidence\.1/);
});

test('# Intent changed since its approval does not refuse in guardOpen; decideOpen handles joint ask, --intent-only, and no Plan ready', () => {
  const revised = PLAN().replace('A sample intent.', 'A revised intent.');
  assert.doesNotThrow(() => guardOpen(t, open({text: revised, plan: parsePlan(revised)}), {}));
  const f = facts({plan: parsePlan(revised), intentChanged: true, intentBad: [], verdict: verdict({allLow: true})});
  refused('owner-action', () => decideOpen(t, 'plan', f, {}), /Plan approved needs the owner's yes/);
  assert.match(decideOpen(t, 'plan', f, {check: true}).result.output, /both the revised Intent and the Plan/);
  const only = decideOpen(t, 'plan', f, {owner: 'yes to intent', intentOnly: true});
  assert.deepEqual(only.effects.map(e => e.kind), ['approve-intent', 'commit']);
  const noPlan = decideOpen(t, 'plan', {...f, plan: parsePlan(INTENT())}, {owner: 'yes to intent'});
  assert.deepEqual(noPlan.effects.map(e => e.kind), ['approve-intent', 'commit']);
});

test('V4: each ask for a revised refactor shows its removals before the shape; an unchanged Intent is not shown again', () => {
  const text = PLAN().replace('## Capability deltas', '## Removals\n- Unused: `dead.mjs` · old helper · 0 imports · remove\n\n## Target shape\n- `a.mjs` · I/O · reads\n\n## Capability deltas');
  const f = facts({plan: parsePlan(text), intentChanged: true, intentBad: []}), inOrder = /### Removals to decide first\n[\s\S]*`dead\.mjs`[\s\S]*### Target shape\n[\s\S]*`a\.mjs`/;
  for (const opts of [{}, {intentOnly: true}]) {
    assert.match(decideOpen(t, 'plan', f, {...opts, check: true}).result.output, inOrder);
    refused('owner-action', () => decideOpen(t, 'plan', f, opts), inOrder);
    assert.match(decideOpen(t, 'plan', f, {...opts, owner: 'yes'}).effects[0].shown, inOrder);
  }
  assert.doesNotMatch(decideOpen(t, 'plan', {...f, intentChanged: false}, {check: true}).result.output, /Removals to decide/);
});

test('V2: two review rounds with findings stop advance; owner words restart count, auto- and non-round answers do not, pass clears it', () => {
  const e = (n, kind, route, extra = '', body = '- [open] still broken\n') => `entry: ${n}\nkind: ${kind}\nroute: ${route}\n${extra}\n\n## Findings\n${body}`;
  const led = (...parts) => `# Plan ledger: p1\n\n---\n\n${parts.join('\n\n---\n\n')}`;
  const twoPlan = led(e(1, 'plan-review', 'findings', 'reviewer: independent · m', '- [open] first\n'), e(2, 'plan-review', 'findings', 'reviewer: independent · m', '- [open] second\n'));
  const threePlan = twoPlan + '\n\n---\n\n' + e(3, 'plan-review', 'findings', 'reviewer: independent · m', '- [open] third\n');
  assert.deepEqual(roundsSince(parseLedger, twoPlan, 'plan-review'), {count: 2, entries: [1, 2]});
  assert.equal(decideRounds(t, twoPlan, {}), null, '1st technical re-check continues');
  assert.equal(roundsSince(parseLedger, twoPlan + '\n\n---\n\n' + e(3, 'approval', 'plan approved', 'authority: auto-approved (all-low unprotected)', 'x'), 'plan-review').count, 2);
  assert.equal(roundsSince(parseLedger, twoPlan + '\n\n---\n\n' + e(3, 'owner-answer', 'single-hand exception', 'authority: yes', '- none: worker exception\n'), 'plan-review').count, 2);
  assert.equal(roundsSince(parseLedger, twoPlan + '\n\n---\n\n' + e(3, 'plan-review', 'passed', 'reviewer: independent · m'), 'plan-review').count, 0);
  assert.equal(roundsSince(parseLedger, twoPlan + '\n\n---\n\n' + e(3, 'owner-answer', 'answered', 'authority: fix both', '- entry 1\n- entry 2\n'), 'plan-review').count, 0);
  refused('two-rounds', () => decideRounds(t, threePlan, {}), /This review still has blocking findings:[\s\S]*third/);
  const ans = decideRounds(t, threePlan, {owner: 'try a simpler design'});
  assert.deepEqual(ans.effects.map(x => x.kind), ['owner-answer', 'commit']);
  assert.deepEqual(ans.effects[0].entries, [1, 2, 3]);
});

test('a rating lowered below the branch\'s floor is refused without the owner\'s words', () => {
  refused('rating-lowered', () => guardOpen(t, open({floor: {risk: 'high'}}), {}), /risk was lowered from high to/);
  assert.doesNotThrow(() => guardOpen(t, open({floor: {risk: 'high'}}), {owner: 'yes'}));
});

// ---- which step, and what each step decides
const verdict = ({review = 'skipped', reviewerMode = 'fresh', accept = 'owner-accept', mode = 'in-context', allLow = false} = {}) => ({allLowUnprotected: allLow, execution: {mode},
  milestones: {intent_agreed: {name: 'Intent agreed', status: 'pass'}, plan_approved: {name: 'Plan approved', status: 'fail', review}, delivered: {name: 'Delivered', status: 'fail', reviewerMode}, accepted: {name: 'Accepted', status: 'fail', mode: accept}}});
const planYes = parseLedger('# L\n\n---\n\nentry: 1\nkind: approval\napproved: meaning\n').entries;

const evOf = ({checkCurrent = true, readiness = {ready: true}, reviewerMode = 'fresh', accept = 'owner-accept'} = {}) => ({checkCurrent, readiness, verdict: {milestones: {delivered: {reviewerMode}, accepted: {mode: accept}}}});
const ns = (o = {}) => nextStepOf({name: 'p1', stage: 'open', accepted: false, twoRoundsStop: false, openFindings: [], hasPlan: true, planReviewRequired: false, planReviewCurrent: true, reviewPending: false, disposed: null, deliveryDue: 'first', reviewCurrent: true, confirm: false, drafted: false, last: null, ...o});

test('V2: an approved plan whose due review is missing goes to plan review from every later step', () => {
  const text = PLAN(), h = hashSections(text), ledger = parseLedger(`# L\n\n---\n\nentry: 1\nkind: approval\napproved: meaning\n\n## Approved\nintent: ${h.intent}\nratings: ${h.ratings}\nplan.meaning: ${h.plan.meaning}\nplan.tasks: ${h.plan.tasks}\n`).entries;
  const delivered = {action: 'execute', route: 'delivered'}, passed = {action: 'delivery-review', route: 'passed'};
  const cases = {execute: {}, 'deliver-check': {last: delivered, ev: evOf({checkCurrent: false})}, 'delivery-review': {last: delivered, ev: evOf()}, accept: {last: passed, ev: evOf()}};
  const step = (o, review, planReview) => ns({text, ledger, last: null, planReviewRequired: review === 'required', planReviewCurrent: planReview, ev: evOf(), ...o}).step;
  for (const [expected, o] of Object.entries(cases)) {
    assert.equal(step(o, 'required', false), 'plan-review', expected);
    assert.equal(step(o, 'required', true), expected, 'the review made, it goes on');
    assert.equal(step(o, 'skipped', false), expected, 'no review needed');
  }
});

test('nextStepOf: plan, plan review, execute, delivery check, delivery review and accept', () => {
  const s = (o = {}) => ns({text: '', ledger: planYes, ev: evOf(), ...o}).step;
  assert.equal(s({ledger: []}), 'plan');
  const text = PLAN(), h = hashSections(text), yes = parseLedger(`# L\n\n---\n\nentry: 1\nkind: approval\napproved: meaning\n\n## Approved\nintent: ${h.intent}\nratings: ${h.ratings}\nplan.meaning: ${h.plan.meaning}\nplan.tasks: ${h.plan.tasks}\n`).entries;
  assert.equal(s({text, ledger: yes}), 'execute', 'the plan as approved stands');
  assert.equal(s({text: text.replace('Proof:', 'Proof: changed,'), ledger: yes}), 'plan', 'a plan changed after its yes asks the owner again');
  assert.equal(s({ledger: [], planReviewRequired: true, planReviewCurrent: false}), 'plan-review');
  assert.equal(s({ledger: [], planReviewRequired: true, planReviewCurrent: true}), 'plan');
  assert.equal(s(), 'execute');
  assert.equal(s({last: {action: 'execute', route: 'delivered'}, ev: evOf({checkCurrent: false})}), 'deliver-check');
  assert.equal(s({last: {action: 'execute', route: 'delivered'}}), 'delivery-review');
  const review = {action: 'delivery-review', route: 'findings'};
  assert.equal(s({last: review}), 'execute', 'findings go back through execute');
  assert.equal(s({last: review, disposed: {'2.1': 'review', '2.2': 1}}), 'execute');
  assert.equal(s({last: review, disposed: {'2.1': 'review'}}), 'delivery-review');
  assert.equal(s({last: {action: 'execute', route: 'delivered'}, ev: evOf({reviewerMode: 'none'})}), 'accept');
  const passed = {action: 'delivery-review', route: 'passed'};
  assert.equal(s({last: passed, ev: evOf({checkCurrent: false})}), 'accept', 'the review covers the code');
  assert.equal(s({last: passed, reviewCurrent: false, ev: evOf({checkCurrent: false})}), 'deliver-check', 'unreviewed code is checked again');
  assert.equal(s({last: passed, reviewCurrent: false}), 'delivery-review', 'and reviewed again');
  const droppedDir = [...yes, {header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: '99'}, {key: 'outcome', value: 'partly done'}, {key: 'route', value: 'pending'}], body: ''}];
  assert.equal(s({text, ledger: droppedDir, last: {action: 'execute', route: 'delivered'}}), 'delivery-review', 'directed partly-done task dropped from revised plan does not trap nextStepOf in execute');
});

const facts = (o = {}) => ({verdict: verdict(), digest: 'sha256:abc', plan: parsePlan(PLAN()), def: 'main', branch: 'change/p1', bad: [], slots: null, loop: null, out: [], pending: [], loopTaskCount: 0, evidence: '/d/plan-ledger.evidence.md', readiness: {state: 'none'}, ...o});

test('Plan approved: an invalid plan is refused, stop reasons ask the owner, and clean plans auto-approve', () => {
  refused('plan-invalid', () => decideOpen(t, 'plan', facts({bad: ['Tests: missing']}), {}), /Tests: missing/);
  refused('plan-invalid', () => decideOpen(t, 'plan-review', facts({bad: ['Tests: missing']}), {}));
  assert.match(decideOpen(t, 'plan', facts({hasAsk: true}), {check: true}).result.output, /^Milestones \[sha256:abc\]: intent agreed pass · .*\n\nWhy this plan stops for the owner:\n- a decision question for the owner needs an answer\n\n### Decisions for you\n[\s\S]*Build this plan, or a smaller one\?[\s\S]*### How it will be built[\s\S]*Ask the owner, then: govkit advance p1/);
  refused('owner-action', () => decideOpen(t, 'plan', facts({hasAsk: true}), {}), /Why this plan stops for the owner:\n- a decision question/);
  assert.match(decideOpen(t, 'plan', facts(), {check: true}).result.output, /No owner stop:.*\nNext: govkit advance p1\n/);
  const inside = decideOpen(t, 'plan', facts(), {});
  assert.deepEqual(inside.effects.map(e => e.kind), ['approve-plan', 'commit']);
  assert.equal(inside.effects[0].owner, 'auto-approved (inside intent)');
  const auto = decideOpen(t, 'plan', facts({verdict: verdict({allLow: true})}), {});
  assert.equal(auto.effects[0].owner, 'auto-approved (all-low unprotected)');
  assert.match(auto.effects[1].message, /^planning: plan approved \(plan p1\)\n\nGovkit-Action: planning\nGovkit-Route: plan approved\nGovkit-Target: plan p1\nGovkit-To: execute\n$/);
  assert.equal(decideOpen(t, 'plan', facts({hasAsk: true}), {owner: 'yes'}).effects[0].owner, 'yes');
});

test('an unwritten plan gives the next step and starts nothing; the plan and plan-review steps show the notes', () => {
  const unwritten = facts({plan: parsePlan(INTENT()), bad: ['the change has no # Plan section']});
  for (const step of ['plan', 'plan-review']) {
    const d = decideOpen(t, step, unwritten, {});
    assert.match(d.result.output, /The plan is not written yet\.\nNext: write # Plan in plans\/p1\/change\.md/);
    assert.deepEqual(d.effects, []);
  }
  const gappy = facts({plan: parsePlan(PLAN().replace('- **Rejected:** an index, as too big.\n', '')), review: {returned: false, out: []}, hasAsk: true});
  for (const step of ['plan', 'plan-review']) assert.match(decideOpen(t, step, gappy, {check: true}).result.output, /note: Decisions: "Search" has no Rejected/);
  assert.doesNotMatch(decideOpen(t, 'plan', facts({hasAsk: true}), {check: true}).result.output, /note: /);
});

const REVIEW = route => `entry: ?\nkind: plan-review\nroute: pending\n\n## Findings\n${route === 'findings' ? '- [open] issue' : 'none'}\n`;
const returned = (route, draft = '/d/plan-ledger.plan-review.md') => ({returned: true, draft, checked: {complete: true, problems: [], text: REVIEW(route)}});

test('a review: a returned draft is recorded on its route, an incomplete one refused, else the review is handed once', () => {
  refused('record-incomplete', () => decideOpen(t, 'plan-review', facts({review: {returned: true, checked: {complete: false, problems: ['no Judgment']}}}), {}), /plan-review draft is incomplete: no Judgment/);
  assert.match(decideOpen(t, 'plan-review', facts({review: returned('findings')}), {check: true}).result.output, /Ready to record plan-review \(findings\)/);
  const rec = decideOpen(t, 'plan-review', facts({review: returned('findings')}), {});
  assert.deepEqual(kinds(rec), ['append', 'remove', 'commit']);
  assert.match(rec.effects[0].text, /^route: findings$/m);
  assert.match(rec.effects[2].message, /Govkit-Route: findings\nGovkit-Target: plan p1\nGovkit-To: planning\n$/);
  assert.equal(rec.result.transition, 'plan-review: findings');
  const passed = decideOpen(t, 'delivery-review', facts({review: returned('passed', null)}), {});
  assert.deepEqual(kinds(passed), ['append', 'commit'], 'a worker result has no draft to remove');
  assert.match(passed.effects[1].message, /Govkit-Route: passed\n[\s\S]*Govkit-To: completion\n$/);
  assert.match(decideOpen(t, 'delivery-review', facts({review: returned('findings', null)}), {}).effects[1].message, /Govkit-To: planning\n$/);
  assert.match(decideOpen(t, 'plan-review', facts({review: {returned: false, out: []}}), {check: true}).result.output, /plan-review will be handed to a fresh reviewer/);
  assert.equal(decideOpen(t, 'plan-review', facts({review: {returned: false, out: [{id: 'h1'}]}}), {}).result.handId, 'h1');
  assert.deepEqual(decideOpen(t, 'plan-review', facts({review: {returned: false, out: []}}), {}).effects, [{kind: 'commit', message: 'plan-review: records corrected (plan p1)\n', paths: ['plans/p1'], ifChanged: true}, {kind: 'hand', unit: 'plan-review'}]);
});

test('Execute: a running loop or hand is reused; pending tasks go to the loop, a worker or this session; none left records delivery', () => {
  const pending = [{n: 1}, {n: 2}];
  assert.match(decideOpen(t, 'execute', facts({loop: {state: {run: 'r1'}}}), {}).result.output, /reused active loop r1/);
  assert.match(decideOpen(t, 'execute', facts({out: [{id: 'tasks-1'}]}), {}).result.output, /reused active execute hand tasks-1/);
  assert.deepEqual(kinds(decideOpen(t, 'execute', facts({pending, verdict: verdict({mode: 'loop'})}), {})), ['loop']);
  assert.deepEqual(kinds(decideOpen(t, 'execute', facts({pending, verdict: verdict({mode: 'worker'}), loopTaskCount: 2}), {})), ['loop'], 'two loop tasks for a worker go to the loop');
  assert.deepEqual(decideOpen(t, 'execute', facts({pending, verdict: verdict({mode: 'worker'}), loopTaskCount: 1}), {}).effects, [{kind: 'hand', unit: 'tasks', tasks: '1'}]);
  assert.match(decideOpen(t, 'execute', facts({pending, verdict: verdict({mode: 'worker'}), loopTaskCount: 2}), {check: true}).result.output, /Execution \(loop\): 2 pending task\(s\): 1, 2\./);
  const here = decideOpen(t, 'execute', facts({pending}), {});
  assert.equal(here.result.mode, 'in-context');
  assert.match(here.result.output, /complete task 1 in this session, record its evidence in \/d\/plan-ledger\.evidence\.md \(and update # Delivery in plans\/p1\/change\.md\)/);
  assert.match(decideOpen(t, 'execute', facts(), {check: true}).result.output, /Ready to record delivery for plan p1/);
  const done = decideOpen(t, 'execute', facts(), {});
  assert.deepEqual(done.effects, [{kind: 'file-evidence', path: '/d/plan-ledger.evidence.md'}, {kind: 'commit', message: 'execute: delivered (plan p1)\n\nGovkit-Action: execute\nGovkit-Route: delivered\nGovkit-Target: plan p1\nGovkit-To: delivery-review\n', paths: ['.']}]);
});

test('Execute: disposed code tasks go to one worker round, never looped; instruction-only and above-ceiling tasks split; review-only leaves nothing pending', () => {
  const gatesConfig = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8'), 'gates.yaml').config;
  const base = parsePlan(PLAN()), task = (n, extra = {}) => ({...base.tasks[0], n, write: [{path: `f${n}.mjs`, isNew: false}], profile: null, ...extra});
  const plan = {...base, tasks: [task(1), task(2), task(3), task(4)]};
  const f = o => facts({plan, gatesConfig, verdict: verdict({mode: 'loop'}), ...o});
  assert.deepEqual(decideOpen(t, 'execute', f({disposed: {'2.1': 2, '2.2': 3}}), {}).effects, [{kind: 'hand', unit: 'tasks', tasks: '2,3', reopenTask: 2, findingIds: ['2.1', '2.2'], findingTasks: {'2.1': 2, '2.2': 3}}]);
  assert.deepEqual(decideOpen(t, 'execute', f({disposed: {'2.1': 1, '2.2': 2, '2.3': 3, '2.4': 3}}), {}).effects, [{kind: 'hand', unit: 'tasks', tasks: '1,2,3', reopenTask: 3, findingIds: ['2.1', '2.2', '2.3', '2.4'], findingTasks: {'2.1': 1, '2.2': 2, '2.3': 3, '2.4': 3}}]);
  assert.match(decideOpen(t, 'execute', f({disposed: {'2.1': 2}}), {check: true}).result.output, /Execution \(worker\): 1 pending task\(s\): 2\./);
  assert.equal(decideOpen(t, 'execute', f({disposed: {'2.1': 'review'}}), {}).result.transition, 'delivered');

  // Split instruction-only and above-ceiling exception tasks into their own round
  const slots = {executor: {provider: 'pi', model: 'm-exec', thinking: 'low'}, 'strong-executor': {provider: 'pi', model: 'm-strong', thinking: 'high'}, 'high.planner': {provider: 'pi', model: 'm-plan', thinking: 'high'}};
  const mixedPlan = {...base, tasks: [task(1, {write: [{path: 'AGENTS.md', isNew: false}]}), task(2, {write: [{path: 'src/a.mjs', isNew: false}]}), task(3, {write: [{path: 'src/b.mjs', isNew: false}], profile: {name: 'high.planner', reason: 'hard'}}), task(4, {write: [{path: 'src/c.mjs', isNew: false}]})]};
  const fm = o => facts({plan: mixedPlan, gatesConfig, slots, verdict: verdict({mode: 'loop'}), ...o});
  assert.deepEqual(decideOpen(t, 'execute', fm({disposed: {'2.1': 1, '2.2': 2, '2.3': 3, '2.4': 4}}), {}).effects, [{kind: 'hand', unit: 'tasks', tasks: '2,4', reopenTask: 2, findingIds: ['2.2', '2.4'], findingTasks: {'2.2': 2, '2.4': 4}}]);
  assert.deepEqual(decideOpen(t, 'execute', fm({disposed: {'2.1': 1, '2.2': 3}}), {}).effects, [{kind: 'hand', unit: 'tasks', tasks: '1', findingIds: ['2.1'], findingTasks: {'2.1': 1}}]);
  assert.deepEqual(decideOpen(t, 'execute', fm({disposed: {'2.1': 3}}), {}).effects, [{kind: 'hand', unit: 'tasks', tasks: '3', findingIds: ['2.1'], findingTasks: {'2.1': 3}}]);
});

test('Verify and Accept: the delivery check is started, and acceptance needs the owner\'s yes unless it auto-merges', () => {
  assert.match(decideOpen(t, 'deliver-check', facts({readiness: {state: 'stale'}}), {check: true}).result.output, /Delivery check is stale; run govkit deliver-check p1\./);
  for (const state of ['passed', 'failed', 'timed out']) {
    const old = decideOpen(t, 'deliver-check', facts({readiness: {state}}), {check: true}).result.output;
    assert.ok(old.endsWith(`The last delivery check (${state}) was for older code or settings; run it again: govkit deliver-check p1.\n`), old);
  }
  assert.deepEqual(decideOpen(t, 'deliver-check', facts(), {}).effects, [{kind: 'commit', message: 'deliver-check: records corrected (plan p1)\n', paths: ['plans/p1'], ifChanged: true}, {kind: 'deliver-check'}]);
  assert.deepEqual(kinds(decideOpen(t, 'delivery-review', facts({review: {...returned('passed', null), hand: '/h/r1'}}), {})), ['append', 'take-hand', 'commit']);
  assert.match(decideOpen(t, 'accept', facts(), {check: true}).result.output, /Ask the owner, then: govkit advance p1/);
  refused('owner-action', () => decideOpen(t, 'accept', facts(), {}), /Accepted needs the owner's yes/);
  const auto = decideOpen(t, 'accept', facts({verdict: verdict({accept: 'auto-merge'})}), {});
  assert.deepEqual(auto.effects, [{kind: 'accept', message: 'completion: accepted (plan p1)\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan p1\nGovkit-To: integrated\n', owner: ''}]);
  assert.equal(decideOpen(t, 'accept', facts(), {owner: 'Yes'}).effects[0].owner, 'Yes');
  const cleanup = facts({plan: {intent: {strategy: 'Kind: simplify\nDepth: light'}}});
  assert.match(decideOpen(t, 'accept', cleanup, {owner: 'Yes'}).effects[0].message, /Govkit-To: integrated\nGovkit-Kind: simplify\n$/);
});

test('a check carries no effect at any milestone, even where the same call would write', () => {
  const pending = [{n: 1}, {n: 2}], yes = {owner: 'yes'};
  const cases = [
    () => decideIntent(t, intent({queuedYes: true}), {check: true}),
    () => decideIntent(t, intent({seq: [{id: 'q2', text: 'x'}]}), {check: true, ...yes}),
    () => decideOpen(t, 'plan', facts({verdict: verdict({allLow: true})}), {check: true, ...yes}),
    () => decideOpen(t, 'plan-review', facts({review: returned('passed')}), {check: true}),
    () => decideOpen(t, 'plan-review', facts({review: {returned: false, out: []}}), {check: true}),
    () => decideOpen(t, 'delivery-review', facts({review: returned('findings')}), {check: true}),
    ...['loop', 'worker', 'in-context'].map(mode => () => decideOpen(t, 'execute', facts({pending, verdict: verdict({mode})}), {check: true})),
    () => decideOpen(t, 'execute', facts(), {check: true}),
    () => decideOpen(t, 'deliver-check', facts(), {check: true}),
    () => decideOpen(t, 'accept', facts({verdict: verdict({accept: 'auto-merge'})}), {check: true, ...yes}),
  ];
  for (const c of cases) { const d = c(); assert.deepEqual(d.effects, []); assert.equal(d.result.check, true); }
});

test('Execute: delivery waits for every planned unit, one-off and inspect item to have a real result; owner items never wait', () => {
  const {items} = plannedProofs('- V1 [suite everyday] a · r · p · task 1\n- V2 [one-off] b · r · p · task 2\n- V3 [owner] c · r · p · task 2\n- V10 [inspect] d · r · p · task 2');
  const ev = (outcome, proof) => parseLedger(`entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: p1\naction: execute\nroute: done\ndate: 2026-12-21\nsession: s\nauthority: none\nbase: abc\nsummary: s\ntask: 1\noutcome: ${outcome}\n\n## Proof observed\n${proof}\n`).entries[0];
  assert.deepEqual(unprovenProofs(items, [ev('done', '- V1: ran it → ok\n- V2: not run\n- V10: read → fine')]).map(x => x.id), [2]);
  assert.deepEqual(unprovenProofs(items, [ev('done', '- V1: ran → skipped'), ev('partly done', '- V2: ran → ok')]).map(x => x.id), [1, 2, 10]);
  const f = facts({planned: items, entries: [ev('done', '- V1: ran → ok')]});
  refused('proof-missing', () => decideOpen(t, 'execute', f, {}), /V2 \(task 2\), V10 \(task 2\)/);
  refused('proof-missing', () => decideOpen(t, 'execute', f, {check: true}));
  assert.equal(decideOpen(t, 'execute', {...f, planned: items.slice(0, 1)}, {}).result.transition, 'delivered');
});

// ---- reworded delivered tasks
const lastEntry = n => parseLedger(`entry: ${n}\nkind: evidence\nsummary: old\nbase: a\ntask: ${n}\noutcome: done\n\n## Done\nit\n`).entries[0];
const reworded = (two = true) => new Map([[1, {entry: lastEntry(1), keep: true}], [2, {entry: lastEntry(2), keep: two}]]);

test('an --unchanged answer keeps the named tasks done and leaves the others to do; anything else is invalid', () => {
  const [one, two] = unchangedEntries(' 2 : same work ', reworded(), {base: 'b'});
  assert.match(one, /summary: reworded task 1, to do again: same work\nbase: b\ntask: 1\noutcome: partly done\n/);
  assert.match(two, /summary: reworded task 2, unchanged: same work\nbase: b\ntask: 2\noutcome: done\n\n## Done\nit/);
  assert.equal(unchangedEntries('none: all moved', reworded()).filter(x => /outcome: done/.test(x)).length, 0);
  for (const bad of ['', '1', '1:', '3: why', '1,3: why', 'all: why']) assert.equal(unchangedEntries(bad, reworded()), null, bad);
  assert.equal(unchangedEntries('none: why', new Map()), null);
  assert.equal(unchangedEntries('1,2: why', reworded(false)), null, 'a task whose code changed cannot be kept');
  assert.match(unchangedEntries('1: why', reworded(false))[1], /outcome: partly done/);
  // V5: recheckEntry preserves $' and $$ literally without duplicating ## Findings.
  const entry = parseLedger('entry: 4\nkind: evidence\nsummary: ok\nbase: a\ntask: 1\noutcome: done\n\n## Proof observed\n- V1: ok\n\n## Findings\nnone\n').entries[0];
  const out = recheckEntry({entry, task: {n: 1}, result: {ok: true, command: 'node --test', verdict: 'passed', boundedOutput: "cost $' and $$"}, stamp: {base: 'b'}});
  assert.ok(out.includes("cost $' and $$"), out);
  assert.equal((out.match(/^## Findings$/gm) ?? []).length, 1, out);
});

test('execute waits for the answer on reworded tasks, after a worker already out; a check and an invalid answer write nothing', () => {
  const run = (opts, more = {}) => decideOpen(t, 'execute', facts({reworded: reworded(), stamp: {}, ...more}), opts);
  assert.equal(run({}, {out: [{id: 'h1'}]}).result.handId, 'h1');
  refused('reworded-tasks', () => run({}), /1, 2/);
  refused('reworded-tasks', () => run({}, {reworded: reworded(false)}), /can be kept \(code unchanged\): 1; can only be reopened \(code changed too\): 2\./);
  for (const step of ['plan', 'plan-review', 'delivery-review', 'deliver-check', 'accept']) refused('bad-unchanged', () => decideOpen(t, step, facts(), {unchanged: '1: why', owner: 'yes'}));
  refused('bad-unchanged', () => decideIntent(t, intent(), {unchanged: '1: why'}));
  refused('bad-unchanged', () => run({unchanged: '3: why'}));
  for (const opts of [{check: true}, {check: true, unchanged: '1: why'}]) assert.deepEqual(run(opts).effects, []);
  assert.deepEqual(kinds(run({unchanged: '1: why'})), ['append', 'append', 'commit']);
});

test('--unchanged while a loop or worker is out is refused, with and without --check', () => {
  for (const more of [{out: [{id: 'h1'}]}, {loop: {state: {run: 'r1'}}}]) for (const check of [false, true])
    refused('bad-unchanged', () => decideOpen(t, 'execute', facts({reworded: reworded(), stamp: {}, ...more}), {unchanged: '1: why', check}), /while a loop or worker is out/);
});

// ---- V3: delivery rounds stop after a check with stopping findings, keep the last round after an answer, and do not stop when all are accepted
test('V3: delivery rounds stop after a check, stop again after an owner answer, skip accepted-only, and clear on pass', () => {
  const e = (n, route, body, extra = '') => `entry: ${n}\nkind: delivery-review\nroute: ${route}\nbase: abc\nreviewer: independent · m\n${extra}\n\n## Findings\n${body}`;
  const ans = (n, ids, owner = 'fix it once more') => `entry: ${n}\nkind: owner-answer\nroute: answered\nauthority: ${owner}\n\n## Rounds answered\n${ids.map(i => `- entry ${i}`).join('\n')}\n`;
  const led = (...parts) => `# Plan ledger: p1\n\n---\n\n${parts.join('\n\n---\n\n')}`;
  const two = led(e(1, 'findings', '- [corrected] result: a.mjs:1 bad · instead: fix · why: fixed · elsewhere: b.mjs\n'), e(2, 'findings', '- [open] proof: test weak · instead: tighten\n'));
  assert.deepEqual(roundsSince(parseLedger, two, 'delivery-review'), {count: 2, entries: [1, 2]});
  assert.equal(decideRounds(t, two, {}), null, '1st technical re-check continues');
  for (const f of ['- [open] agreed: x', '- [open] harm: x', '- [open] proof: x · harm: loses data', '- [open] proof: x · again: 1.1', '- [dropped] agreed: x'])
    refused('two-rounds', () => decideRounds(t, led(e(1, 'findings', '- [corrected] first\n'), e(2, 'findings', `${f}\n`)), {}), /The check of the fixes still has findings that stop delivery:/);
  const afterAns = led(e(1, 'findings', '- [corrected] first\n'), e(2, 'findings', '- [open] agreed: second\n'), ans(3, [1, 2]));
  assert.deepEqual(roundsSince(parseLedger, afterAns, 'delivery-review'), {count: 2, entries: [1, 2]}, 'owner answer keeps last two delivery rounds');
  assert.equal(decideRounds(t, afterAns, {}), null, 'answered entry does not re-stop');
  const thirdCheck = led(e(1, 'findings', '- [corrected] first\n'), e(2, 'findings', '- [corrected] second\n'), ans(3, [1, 2]), e(4, 'findings', '- [open] third\n'));
  assert.deepEqual(roundsSince(parseLedger, thirdCheck, 'delivery-review'), {count: 3, entries: [1, 2, 4]}, 'stops again on first check after answer');
  refused('two-rounds', () => decideRounds(t, thirdCheck, {}), /- 4\.1 \[open\] third/);
  const accepted = led(e(1, 'findings', '- [corrected] first\n'), e(2, 'findings', '- [accepted] second · owner: "leave it"\n'));
  assert.equal(decideRounds(t, accepted, {}), null, 'does not stop when all stopping findings of last check are accepted');
  const passed = led(e(1, 'findings', '- [corrected] first\n'), e(2, 'findings', '- [corrected] second\n'), ans(3, [1, 2]), e(4, 'passed', 'none\n'));
  assert.deepEqual(roundsSince(parseLedger, passed, 'delivery-review'), {count: 0, entries: []}, 'pass clears delivery rounds');
  const apEntry = (n, approved, intentHash) => `entry: ${n}\nkind: approval\napproved: ${approved}\nauthority: owner yes\n\n## Approved\nintent: ${intentHash}\n`;
  const reapprovedSame = led(apEntry(1, 'intent', 'sha256:aaa'), e(2, 'findings', '- [corrected] first\n'), apEntry(3, 'meaning', 'sha256:aaa'), e(4, 'findings', '- [open] agreed: second after reapproval\n'));
  assert.equal(roundsSince(parseLedger, reapprovedSame, 'plan-review').count, 0, 'plan approval resets plan rounds');
  assert.deepEqual(roundsSince(parseLedger, reapprovedSame, 'delivery-review'), {count: 2, entries: [2, 4]}, 'same-Intent plan reapproval preserves delivery check count');
  refused('two-rounds', () => decideRounds(t, reapprovedSame, {}), /second after reapproval/);
  const acceptedCycle = led(apEntry(1, 'intent', 'sha256:aaa'), e(2, 'findings', '- [accepted] first · owner: "keep it"\n'), e(3, 'findings', '- [open] later code change review\n'));
  assert.deepEqual(roundsSince(parseLedger, acceptedCycle, 'delivery-review'), {count: 1, entries: [3]}, 'all-accepted ends prior delivery cycle');
  assert.equal(decideRounds(t, acceptedCycle, {}), null);
  const changedIntent = led(apEntry(1, 'intent', 'sha256:aaa'), e(2, 'findings', '- [corrected] first\n'), apEntry(3, 'intent', 'sha256:bbb'), e(4, 'findings', '- [open] fresh after intent change\n'));
  assert.deepEqual(roundsSince(parseLedger, changedIntent, 'delivery-review'), {count: 1, entries: [4]}, 'changed Intent resets delivery rounds');
});

test('openRefusal names the elsewhere and owner requirements for delivery findings', () => {
  refused('open-findings', () => guardOpen(t, open(reviewLedger('delivery-review')), {}), /For a delivery finding, corrected needs `· elsewhere: <where you looked, and what you found>` at the end of --why, and accepted needs --owner "<their words>"\./);
});

test('accepted delivery findings go straight to acceptance while current, and back to check when stale', () => {
  const s = (o = {}) => ns({text: '', ledger: planYes, last: {action: 'delivery-review', route: 'findings'}, deliveryDue: 'accepted', reviewCurrent: true, confirm: false, drafted: false, ev: evOf(), ...o}).step;
  assert.equal(s(), 'accept', 'accepted and current goes to acceptance');
  assert.equal(s({last: {action: 'planning', route: 'plan approved'}}), 'execute', 'a plan approved since goes to its tasks first');
  assert.equal(s({reviewCurrent: false, ev: evOf({checkCurrent: false})}), 'deliver-check', 'accepted but code changed goes to deliver-check');
  assert.equal(s({reviewCurrent: false, ev: evOf({checkCurrent: true})}), 'delivery-review', 'accepted but code changed goes to delivery-review, not execute');
  assert.equal(s({deliveryDue: 'check', confirm: true, ev: evOf({readiness: {ready: true}})}), 'delivery-review');
  assert.equal(s({deliveryDue: 'check', confirm: true, ev: evOf({readiness: {ready: false}})}), 'deliver-check', 'a recorded check with no ready run');
  assert.equal(s({deliveryDue: 'check', confirm: false, last: {action: 'execute', route: 'delivered'}, ev: evOf({readiness: {ready: false}})}), 'deliver-check');
  assert.equal(s({deliveryDue: 'check', confirm: true, drafted: true}), 'execute');
  assert.equal(s({deliveryDue: 'check', confirm: false}), 'execute');
  assert.equal(s({deliveryDue: 'check', confirm: true, disposed: {'2.1': 1}}), 'execute', 'a disposition keeps its route');
  assert.equal(s({deliveryDue: 'check', confirm: true, last: {action: 'planning', route: 'plan approved'}}), 'execute');
  const f = facts({review: {returned: false, out: []}, confirm: true});
  assert.match(decideOpen(t, 'delivery-review', f, {check: true}).result.output, /reopened to confirm the corrections/);
  const {effects} = decideOpen(t, 'delivery-review', f, {});
  assert.deepEqual(effects.map(e => e.kind), ['commit', 'hand']);
  assert.doesNotMatch(effects[0].message, /Govkit-/);
  assert.equal(effects[1].confirm, undefined);
  assert.match(decideOpen(t, 'delivery-review', {...f, confirm: false}, {check: true}).result.output, /handed to a fresh reviewer\./);
});

test('V2: a queued item opens on its yes with the gap in its evidence noted, on the check and on the opening', () => {
  const queued = o => intent({queuedYes: true, queuedLedger: '# Plan ledger: p1\n', ...o});
  const gap = /^note: GAP\. It opens on the approval it already has, but this must be put right once its Intent is edited\.$/m;
  for (const check of [true, false]) {
    assert.match(decideIntent(t, queued({citation: 'GAP'}), {check}).result.output, gap);
    assert.doesNotMatch(decideIntent(t, queued({citation: ''}), {check}).result.output, /note:/);
  }
  assert.deepEqual(decideIntent(t, queued({citation: 'GAP'}), {}).effects, decideIntent(t, queued(), {}).effects);
  assert.match(decideIntent(t, queued({citation: 'GAP'}), {check: true, owner: 'yes'}).result.output, /^note: GAP$/m);
  assert.match(decideIntent(t, queued({citation: 'GAP'}), {owner: 'yes'}).effects[0].shown, /^note: GAP$/m);
});

test('V2: a revised Intent beside a written plan is refused with its own problems, each once; one that stands is not', () => {
  const block = 'put this under "## Strategy check" in # Intent:\nKind: <fix>';
  const f = facts({intentChanged: true, intentBad: ['uncited', 'shared', block], bad: ['shared', 'Tests: missing']});
  for (const step of ['plan', 'plan-review']) assert.throws(() => decideOpen(t, step, f, {check: true}), e => e.message.includes(`uncited; shared; Tests: missing.\n${block}`), step);
  assert.doesNotThrow(() => decideOpen(t, 'plan', {...f, intentChanged: false, bad: []}, {check: true}));
});

test('V3: repeated fault marked with again: triggers redesign offer at plan and delivery stop, also when corrected; none/absent says none', () => {
  assert.equal(isAgain({text: 'design: x · again: 1.1 · touches: tasks · why: fixed'}), true);
  assert.equal(isAgain({text: 'design: x · again: none'}), false);
  assert.equal(isAgain({text: 'design: x · again: no'}), false);
  for (const no of ['nothing', 'n/a', 'None.']) assert.equal(isAgain({text: `design: x · again: ${no}`}), false, no);
  assert.equal(isAgain({text: 'design: x · again: '}), false);
  assert.equal(isAgain({text: 'design: x'}), false);

  const led = (...parts) => `# Plan ledger: p1\n\n---\n\n${parts.join('\n\n---\n\n')}`;
  const pr = (n, body) => `entry: ${n}\nkind: plan-review\nroute: findings\nreviewer: independent · m\n\n## Findings\n${body}`;
  const dr = (n, body) => `entry: ${n}\nkind: delivery-review\nroute: findings\nbase: abc\nreviewer: independent · m\n\n## Findings\n${body}`;

  const offer = 'The same kind of fault as before: 2.1. Tell the owner whether the design is at fault or a place was missed. Offer to change the design or to take the part out. Recommend keeping it only if one fix removes the cause everywhere, and say what shows that.';
  const noneMsg = 'The reviewer marked none of these as the same kind of fault as before.';

  assert.ok(planStopOf(led(pr(1, '- [open] first\n'), pr(2, '- [corrected] second · again: 1.1 · touches: tasks · why: fixed\n')), '').msg.includes(offer));
  assert.ok(planStopOf(led(pr(1, '- [open] first\n'), pr(2, '- [open] second · again: none\n'), pr(3, '- [open] third\n')), '').msg.includes(noneMsg));
  assert.ok(planStopOf(led(pr(1, '- [open] first\n'), pr(2, '- [open] second\n')), '') === null);
  assert.ok(deliveryStopOf(t, led(dr(1, '- [corrected] first\n'), dr(2, '- [corrected] second · again: 1.1 · touches: delivery · why: fixed · elsewhere: all\n'))).msg.includes(offer));
  assert.ok(deliveryStopOf(t, led(dr(1, '- [corrected] first\n'), dr(2, '- [open] second · again: none\n'), dr(3, '- [open] third\n'))).msg.includes(noneMsg));
  assert.equal(deliveryStopOf(t, led(dr(1, '- [corrected] first\n'), dr(2, '- [open] second\n'))), null);
});

test('V1: nextStepOf demand-driven loop covers every row of the step table, unified verify, all-low ev, confirm, and {need}', () => {
  const text = PLAN(), h = hashSections(text);
  const approved = parseLedger(`# L\n\n---\n\nentry: 1\nkind: approval\napproved: meaning\n\n## Approved\nintent: ${h.intent}\nratings: ${h.ratings}\nplan.meaning: ${h.plan.meaning}\nplan.tasks: ${h.plan.tasks}\n`).entries;
  const delivered = {action: 'execute', route: 'delivered', to: 'delivery-review'};
  const passed = {action: 'delivery-review', route: 'passed', to: 'completion'};
  const base = (o = {}) => ({name: 'p1', stage: 'open', accepted: false, openFindings: [], twoRoundsStop: false, text, ledger: approved, last: {action: 'planning', route: 'plan approved', to: 'execute'}, disposed: null, hasPlan: true, planReviewRequired: false, planReviewCurrent: true, deliveryDue: 'first', reviewCurrent: false, confirm: false, drafted: false, reviewPending: false, acceptMode: 'owner-accept', ...o});

  // Step table rows
  assert.deepEqual(nextStepOf({name: 'p1'}), {need: 'stage'});
  assert.deepEqual(nextStepOf(base({stage: 'meaning'})), {step: 'intent', milestone: 'intent', action: 'planning', next: 'govkit advance p1 --check'});
  assert.deepEqual(nextStepOf(base({accepted: true})), {step: 'integrated', milestone: 'integrated', action: null, next: null});
  assert.deepEqual(nextStepOf(base({twoRoundsStop: true})), {step: 'owner-answer', milestone: 'findings', action: 'planning', next: 'govkit advance p1 --owner "<their words>"'});
  assert.deepEqual(nextStepOf(base({openFindings: [{id: 'evidence.1', status: 'open'}]})), {step: 'findings', milestone: 'findings', action: 'planning', next: 'govkit finding list p1'});
  assert.deepEqual(nextStepOf(base({hasPlan: false, planReviewRequired: true, planReviewCurrent: false})), {step: 'plan', milestone: 'plan', action: 'planning', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({planReviewRequired: true, planReviewCurrent: false})), {step: 'plan-review', milestone: 'plan', action: 'plan-review', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({ledger: [], planReviewRequired: true, planReviewCurrent: true})), {step: 'plan', milestone: 'plan', action: 'planning', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({ledger: [], reviewPending: true})), {step: 'plan-review', milestone: 'plan', action: 'plan-review', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({text: text.replace('Proof:', 'Proof: changed,'), ledger: approved})), {step: 'plan', milestone: 'plan', action: 'planning', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base()), {step: 'execute', milestone: 'execute', action: 'execute', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: {action: 'delivery-review', route: 'findings', to: 'planning'}})), {step: 'execute', milestone: 'execute', action: 'execute', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: {action: 'plan-review', route: 'findings', to: 'planning'}, ledger: [], planReviewRequired: true, planReviewCurrent: false})), {step: 'plan-review', milestone: 'plan', action: 'plan-review', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: delivered, planReviewRequired: true})), {step: 'verify', milestone: 'verify', action: 'delivery-review', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: delivered, ev: evOf({checkCurrent: false, reviewerMode: 'isolated', readiness: {ready: false}})})), {step: 'deliver-check', milestone: 'verify', action: 'delivery-review', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: delivered, ev: evOf({checkCurrent: true, reviewerMode: 'isolated', readiness: {ready: true}})})), {step: 'delivery-review', milestone: 'verify', action: 'delivery-review', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: passed, reviewCurrent: true, ev: evOf({accept: 'auto-merge'})})), {step: 'accept', milestone: 'accept', action: 'completion', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: passed, reviewCurrent: true, ev: evOf({accept: 'owner-accept'})})), {step: 'accept', milestone: 'accept', action: 'completion', next: 'govkit advance p1 --owner "<their words>"'});
  assert.deepEqual(nextStepOf(base({last: passed, reviewCurrent: true, planReviewRequired: true})), {step: 'accept', milestone: 'accept', action: 'completion', next: 'govkit advance p1 --owner "<their words>"'});

  // All-low !planReviewRequired at verify asks for ev, and returns accept when reviewerMode === 'none'
  assert.deepEqual(nextStepOf(base({last: delivered})), {need: 'ev'});
  assert.deepEqual(nextStepOf(base({last: delivered, ev: evOf({checkCurrent: true, reviewerMode: 'none', accept: 'auto-merge'})})), {step: 'accept', milestone: 'accept', action: 'completion', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: delivered, ev: evOf({checkCurrent: true, reviewerMode: 'none', accept: 'owner-accept'})})), {step: 'accept', milestone: 'accept', action: 'completion', next: 'govkit advance p1 --owner "<their words>"'});
  // Low-risk / middle-openness / low-reach keeps --owner at accept (workflow R4)
  assert.deepEqual(nextStepOf(base({last: passed, reviewCurrent: true, planReviewRequired: true, acceptMode: 'owner-accept'})), {step: 'accept', milestone: 'accept', action: 'completion', next: 'govkit advance p1 --owner "<their words>"'});
  assert.deepEqual(nextStepOf(base({last: passed, reviewCurrent: true, planReviewRequired: true, ev: evOf({accept: 'owner-accept'})})), {step: 'accept', milestone: 'accept', action: 'completion', next: 'govkit advance p1 --owner "<their words>"'});

  // Demand-driven {need: 'ev'} for all-low accept and confirm
  assert.deepEqual(nextStepOf(base({last: passed, reviewCurrent: true})), {need: 'ev'});
  assert.deepEqual(nextStepOf(base({last: {action: 'delivery-review', route: 'findings', to: 'planning'}, deliveryDue: 'check', confirm: true, drafted: false})), {need: 'ev'});
  assert.deepEqual(nextStepOf(base({last: {action: 'delivery-review', route: 'findings', to: 'planning'}, deliveryDue: 'check', confirm: true, drafted: false, planReviewRequired: true})), {step: 'verify', milestone: 'verify', action: 'delivery-review', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: {action: 'delivery-review', route: 'findings', to: 'planning'}, deliveryDue: 'check', confirm: true, drafted: true})), {step: 'execute', milestone: 'execute', action: 'execute', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: {action: 'delivery-review', route: 'findings', to: 'planning'}, deliveryDue: 'check', confirm: true, drafted: false, ev: evOf({readiness: {ready: false}})})), {step: 'deliver-check', milestone: 'verify', action: 'delivery-review', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf(base({last: {action: 'delivery-review', route: 'findings', to: 'planning'}, deliveryDue: 'check', confirm: true, drafted: false, ev: evOf({readiness: {ready: true}})})), {step: 'delivery-review', milestone: 'verify', action: 'delivery-review', next: 'govkit advance p1'});
  assert.deepEqual(nextStepOf({stage: 'open'}), {need: 'accepted'});
  assert.deepEqual(nextStepOf({stage: 'open', accepted: false}), {need: 'twoRoundsStop'});

  // Pin exact ordered {need: '<fact>'} sequence requested for each answer so redundant reads cannot return
  const traceNeeds = pool => {
    const state = {name: 'p1'}, asked = [];
    for (;;) {
      const d = nextStepOf(state);
      if (!d.need) return {decision: d, needs: asked};
      assert.ok(!asked.includes(d.need), `duplicate need: ${d.need}`);
      assert.ok(d.need in pool, `unexpected need: ${d.need}`);
      asked.push(d.need);
      state[d.need] = pool[d.need];
    }
  };
  const common = {stage: 'open', accepted: false, twoRoundsStop: false, openFindings: [], hasPlan: true, planReviewRequired: false, planReviewCurrent: true, text, ledger: approved, last: {action: 'planning', route: 'plan approved'}, deliveryDue: 'first', reviewCurrent: false, confirm: false, drafted: false, reviewPending: false, acceptMode: 'owner-accept', ev: evOf()};
  for (const [label, pool, expectedStep, expectedNeeds] of [
    ['intent', {...common, stage: 'meaning'}, 'intent', ['stage']], ['integrated', {...common, accepted: true}, 'integrated', ['stage', 'accepted']],
    ['owner-answer', {...common, twoRoundsStop: true}, 'owner-answer', ['stage', 'accepted', 'twoRoundsStop']], ['findings', {...common, openFindings: [{id: 'e.1', status: 'open'}]}, 'findings', ['stage', 'accepted', 'twoRoundsStop', 'openFindings']],
    ['no # Plan', {...common, hasPlan: false}, 'plan', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan']], ['plan-review needed', {...common, planReviewRequired: true, planReviewCurrent: false}, 'plan-review', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'planReviewCurrent']],
    ['plan unapproved (all-low)', {...common, ledger: [], reviewPending: false}, 'plan', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'text', 'ledger', 'reviewPending']], ['execute (all-low)', common, 'execute', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'text', 'ledger', 'last']],
    ['verify non-all-low (no ev)', {...common, planReviewRequired: true, last: delivered}, 'verify', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'planReviewCurrent', 'text', 'ledger', 'last', 'deliveryDue']], ['verify all-low (loads ev)', {...common, last: delivered, ev: evOf({checkCurrent: true, reviewerMode: 'none', accept: 'auto-merge'})}, 'accept', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'text', 'ledger', 'last', 'deliveryDue', 'ev']],
    ['accept all-low (loads ev)', {...common, last: passed, reviewCurrent: true, ev: evOf({accept: 'auto-merge'})}, 'accept', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'text', 'ledger', 'last', 'reviewCurrent', 'ev']], ['accept non-all-low (no ev)', {...common, planReviewRequired: true, last: passed, reviewCurrent: true}, 'accept', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'planReviewCurrent', 'text', 'ledger', 'last', 'reviewCurrent']],
    ['confirm non-all-low (no ev)', {...common, planReviewRequired: true, last: {action: 'delivery-review', route: 'findings'}, deliveryDue: 'check', confirm: true, drafted: false}, 'verify', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'planReviewCurrent', 'text', 'ledger', 'last', 'deliveryDue', 'confirm', 'drafted']], ['confirm drafted (no ev)', {...common, last: {action: 'delivery-review', route: 'findings'}, deliveryDue: 'check', confirm: true, drafted: true}, 'execute', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'text', 'ledger', 'last', 'deliveryDue', 'confirm', 'drafted']],
    ['confirm all-low (loads ev)', {...common, last: {action: 'delivery-review', route: 'findings'}, deliveryDue: 'check', confirm: true, drafted: false, ev: evOf({readiness: {ready: true}})}, 'delivery-review', ['stage', 'accepted', 'twoRoundsStop', 'openFindings', 'hasPlan', 'planReviewRequired', 'text', 'ledger', 'last', 'deliveryDue', 'confirm', 'drafted', 'ev']],
  ]) { const {decision, needs} = traceNeeds(pool); assert.equal(decision.step, expectedStep, label); assert.deepEqual(needs, expectedNeeds, `${label}: exact {need} keys`); }
});

test('pure review/plan helpers, narrowed planStopReasons/planStopFlags, guards, allowance, and worker action quote', () => {
  for (const [o, want] of [[{includeDirty: true, due: 'check', revCovered: true, hasDirty: false}, true], [{includeDirty: true, due: 'check', revCovered: true, hasDirty: true}, false], [{includeDirty: false, due: 'check', revCovered: true, hasDirty: false}, false], [{includeDirty: true, due: 'first', revCovered: true, hasDirty: false}, false]]) assert.equal(isReviewConfirmable(o), want);
  for (const [o, want] of [[{due: 'again', revCovered: true}, true], [{due: 'accepted', revCovered: true}, true], [{due: 'first', revCovered: true}, false], [{due: 'check', revCovered: true}, false], [{due: 'again', revCovered: false}, false]]) assert.equal(isReviewCurrent(o), want);
  assert.deepEqual([testAnswersDue([]), testAnswersDue([{header: [{key: 'kind', value: 'approval'}, {key: 'approved', value: 'intent'}]}]), testAnswersDue([{header: [{key: 'kind', value: 'plan-review'}]}]), testAnswersDue([{header: [{key: 'kind', value: 'approval'}, {key: 'approved', value: 'plan'}]}])], [false, true, false, false]);
  assert.equal(planNeedsOwner({}), false);
  for (const k of ['intentChanged', 'reviewFailed', 'newAllowance', 'hasGroups', 'hasSeq', 'hasAsk', 'hasActions', 'hasExceptions']) assert.equal(planStopReasons({[k]: true}).length, 1, k);
  refused('owner-action', () => decideOpen(t, 'plan', facts({verdict: verdict({allLow: true}), seq: [{id: 'q2', text: 'Q2'}]}), {}));
  // planStopFlags: reviewFailed, indented/numbered Ask, plan-approved action, exceptions, and approved groups
  const ap = (n, route, authority, body) => parseLedger(`entry: ${n}\nkind: approval\nroute: ${route}\nauthority: ${authority}\n\n## Shown to the owner\n${body}\n`).entries[0];
  const revFail = parseLedger('entry: 1\nkind: plan-review\nroute: findings\n\n## Findings\n- [note] remark\n').entries[0];
  const shownAsk = '  **1. Which store?**\n\n  - Recommended: SQLite\n  - Other options, not recommended: JSON\n  - Why: atomic\n\n  ### Actions that need your yes\n\n  1. push to origin\n';
  const planAsk = parsePlan(PLAN().replace('## Actions that need a yes\n\n- none: a fixture', '## Actions that need a yes\n\n- push to origin').replace('### Search', '### Storage\n- **Choice:** SQLite\n- **Why:** atomic\n- **Rejected:** JSON\n- **Ask:** Which store?\n\n### Search'));
  const shownAlt = '  **1. Which store?**\n\n  - Recommended: JSON\n  - Other options, not recommended: SQLite\n  - Why: simple\n\n  ### Actions that need your yes\n\n  1. None are needed.\n';
  assert.equal(planStopFlags({ledger: [revFail], plan: parsePlan(PLAN())}).reviewFailed, true);
  assert.equal(planStopFlags({ledger: [revFail, ap(2, 'plan approved', 'auto-approved (inside intent)', '')], plan: parsePlan(PLAN())}).reviewFailed, true);
  assert.equal(planStopFlags({ledger: [revFail, ap(2, 'plan approved', 'yes', shownAsk)], plan: parsePlan(PLAN())}).reviewFailed, false);
  assert.equal(planStopFlags({ledger: [ap(1, 'plan approved', 'yes', shownAsk)], plan: planAsk}).hasAsk, false);
  assert.equal(planStopFlags({ledger: [ap(1, 'plan approved', 'yes', shownAsk)], plan: planAsk}).hasActions, false);
  assert.equal(planStopFlags({ledger: [ap(1, 'plan approved', 'yes', shownAsk), ap(2, 'plan approved', 'yes', shownAlt)], plan: planAsk}).hasAsk, true, 'revert asks again');
  assert.equal(planStopFlags({ledger: [ap(1, 'plan approved', 'yes', shownAsk), ap(2, 'plan approved', 'yes', shownAlt)], plan: planAsk}).hasActions, true, 'revert action stops again');
  assert.equal(planStopFlags({ledger: [], plan: planAsk}).hasActions, true);
  assert.equal(planStopFlags({ledger: [], plan: {...parsePlan(PLAN()), executionExceptions: {none: false, text: '- task 1: x'}}}).hasExceptions, true);
  const grpPlan = parsePlan(PLAN().replace('## Tasks', '## Tests that go\n- Group `old-g` · checks: x · not worth keeping (no-contract): internal · unnoticed: none\n- `a.test.mjs` › t · checks: x · not worth keeping: group `old-g`\n\n## Tasks'));
  assert.equal(planStopFlags({ledger: [], plan: grpPlan}).hasGroups, true);
  assert.equal(planStopFlags({ledger: [ap(1, 'plan approved', 'yes', '  - Group `old-g` (1 test): no-contract — checks: x · why: internal · unnoticed: none')], plan: grpPlan}).hasGroups, false);
  const gatesConfig = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8'), 'gates.yaml').config;
  const nonLow = PLAN().replace('Risk: low:', 'Risk: middle:').replace(/## Actions that need a yes\n\n- none: a fixture\n\n/, '').replace('Proof:', 'Actions: push\nProof:');
  const badChecks = checkPlan(parsePlan(nonLow), {gatesConfig, forAsk: false});
  assert.ok(badChecks.some(m => /Actions that need a yes.*missing/.test(m)) && badChecks.some(m => /not quoted verbatim/.test(m)), badChecks.join('\n'));
  assert.ok(checkPlan(parsePlan(PLAN().replace(/Risk: low:([^\n]+)/, 'Risk: middle (first guess):$1')), {gatesConfig, forAsk: false}).some(m => /still marked as a first guess/.test(m)));
  const actText = PLAN().replace('Where: here', 'Where: a worker').replace('Proof:', 'Actions: push to origin\nProof:');
  const actLed = '# L\n\n---\n\nentry: 1\nkind: approval\nroute: intent approved\napproved: intent\nauthority: yes intent\n\n---\n\nentry: 2\nkind: approval\nroute: plan approved\napproved: meaning\nauthority: auto-approved (inside intent)\n';
  assert.match(tasksPacket({text: actText, plan: parsePlan(actText), tasks: [1], commit: 'abc', ledgerText: actLed, gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}).inputs.find(i => i.heading === 'The terms of task 1').body, /ledger entry 1\): "yes intent"/);
  const sum = n => `- Code size: govkit/bin/ +${n} lines: fix`, intentAp = ap(1, 'intent approved', 'yes', '');
  for (const [n, txt, want] of [[30, 'govkit/bin/ grows by at most 40 lines', false], [50, 'govkit/bin/ grows by at most 40 lines', true], [30, '`govkit/bin/` does not grow and `tests/` grows by at most 60 lines', true], [30, 'govkit/bin/ shrinks by up to 200 lines', true]]) assert.equal(allowanceToApprove(sum(n), [intentAp], txt), want, txt);
  assert.equal(allowanceToApprove(sum(30), [], 'govkit/bin/ grows by at most 40 lines'), true);
  assert.ok(sincePlanReview({ledger: [revFail, ap(2, 'plan approved', 'auto-approved (inside intent)', '')], text: PLAN()}).join('\n').includes('1.1 remark'));
});
