// The gates a delivery passes: what a reviewer's packet carries (packet), how far a correction goes (correction),
// what is known before the owner is asked (preflight), when a verdict may be given (verdict), and the recorded case replayed.
// Decisions in-process, a thin disposable Git boundary for packets and the proposed merge, and one sanitised case replay.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {start, next, STOP_AT} from '../../govkit/bin/lib/action.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import * as finding from '../../govkit/bin/lib/finding.mjs';
import * as complete from '../../govkit/bin/lib/complete.mjs';
import {appendEntry, SEP} from '../../govkit/bin/lib/records.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {git, inRepo, ctx, seed, approveIntent, PLAN, read, refused, route, fill} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from './flow.mjs';
import {delivered as handDelivered, fake, packetOf, planned, P, passReview, cleanup, ctx as hostCtx} from './hand-shared.mjs';
import {reviewed} from './complete-shared.mjs';
import {built} from './fixtures.mjs';

after(cleanup);
const R = await import('../../govkit/bin/lib/verification-run.mjs').catch(() => null);
const commit = (wt, m) => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
const target = {name: 'p1', label: 'plan p1'};
const PROOF = '`test -f search.txt` shows the file';
function buildDelivered(repo, {proof = PROOF, twoTasks = false} = {}) {
  seed(repo); approveIntent(repo);
  const plan = PLAN().replace(/^Proof: .*/m, `Proof: ${proof}`) + (twoTasks ? TWO : '');
  const wt = openAndPlan(repo, {plan});
  passPlanReview(wt); execute(wt, 'p1');
  return wt;
}
const delivered = (repo, o = {}) => built(repo, buildDelivered, o);
const TWO = "\n### 2. Do more\n\nRealizes: Notes can be searched\nRead: `README.md`\n- 2.1 `README.md`: it stays described\nProof: `test -f search.txt` shows the file\nWhere: here\n";
const entry = (n, body, {kind = 'delivery-review', route = 'findings'} = {}) =>
  `entry: ${n}\nkind: ${kind}\nrecord: plan-ledger\naction: delivery-review\nroute: ${route}\ndate: 2026-12-12\nsession: s1\nauthority: yes\nbase: b\nsummary: s\n\n${body}`;
const ledgerOf = entries => `# Plan ledger: p1${SEP}${entries.join(SEP)}\n`;
const fail = ['- [open] the proofs of tasks 1 and 2 fail the same way · cause: proof-capture · evidence: the check', '- [open] the second proof also misses its file · cause: proof-capture · evidence: the check'];
const other = '- [open] the whole run is over its figure · cause: timing · evidence: the check';

// ---- packet
test('packet: every citation in Research relied on is read, including later bullets and continuation lines', () => {
  const plan = PLAN().replace('- none needed, because nothing is unknown.', ['- #1: the trials, kept in entry 1', '  a continuation line citing #2', '- #3: a later bullet'].join('\n'));
  const p = parsePlan(plan);
  assert.deepEqual(p.research.cited, [1, 2, 3]);
  assert.equal(p.research.none, false);
});

test('packet: the first reviewer packet locates the actual approval by commit and entry', () => inRepo(repo => {
  const wt = planned(repo);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = packetOf(wt, hand(hostCtx(wt, {launcher: fake().l}), {...P, unit: 'plan-review'}).id);
  assert.match(p, /### Approval\n\nThe owner approved the Meaning at [0-9a-f]{7,} \(approval entry \d+\)/);
  assert.match(p, /### Purpose: notes/);
}));

test('packet: a repeat delivery packet locates the prior review and its evidence without restating everything', () => inRepo(repo => {
  const wt = planned(repo); passReview(wt); handDelivered(wt);
  start(ctx(wt), {action: 'delivery-review', ...P});
  const draft = join(draftsIn(wt), 'plan-ledger.delivery-review.md');
  fill(draft);
  const ledger = join(wt, 'plans/p1/ledger.md');
  writeFileSync(ledger, appendEntry(read(ledger), read(draft).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  commit(wt, 'a fresh review');
  writeFileSync(join(wt, 'alpha.txt'), 'a correction\n'); commit(wt, 'a correction');
  start(ctx(wt), {action: 'delivery-review', ...P, fresh: true});
  const p = packetOf(wt, hand(hostCtx(wt, {launcher: fake().l}), {...P, unit: 'delivery-review'}).id);
  assert.match(p, /### Earlier findings, with their settlements\n\nEntry \d+ \(findings\):/);
  assert.match(p, /- Prior review: entry \d+ at [0-9a-f]{7,}/);
  assert.match(p, /### Evidence entry \d+ \(added since\)|### Evidence added since/);
}));

// ---- correction
test('correction: an evidence-only settlement returns to the delivery review without a do-nothing execute', () => inRepo(repo => {
  const wt = delivered(repo);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'corrected'}).output;
  assert.match(out, /delivery.review/);
  assert.match(next(ctx(wt), {name: 'p1'}).output, /^next: delivery-review for plan p1/);
}));

test('correction: a correction that still leaves a task unfinished goes back to execute, and the next action agrees', () => inRepo(repo => {
  const wt = delivered(repo, {twoTasks: true});
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'corrected'}).output;
  assert.match(out, /task 2|tasks 2/);
  assert.match(next(ctx(wt), {name: 'p1'}).output, /^next: execute for plan p1/);
}));

test('correction: only the affected conclusions reopen, and each reopened one says why', () => inRepo(repo => {
  const wt = planned(repo); passReview(wt); handDelivered(wt);
  start(ctx(wt), {action: 'delivery-review', ...P});
  const draft = join(draftsIn(wt), 'plan-ledger.delivery-review.md');
  fill(draft);
  const ledger = join(wt, 'plans/p1/ledger.md');
  writeFileSync(ledger, appendEntry(read(ledger), read(draft).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  commit(wt, 'a fresh review');
  writeFileSync(join(wt, 'alpha.txt'), 'a correction\n'); commit(wt, 'a correction');
  start(ctx(wt), {action: 'delivery-review', ...P, fresh: true});
  const again = read(join(draftsIn(wt), 'plan-ledger.delivery-review.md'));
  assert.match(again, /^## Carried forward\n/m);
  assert.match(again, /^## Reopened\n\n- [^\n]* · why: /m);
}));

test('correction: reports of one attempt count once, separate attempts each, and a non-answer cannot reset', () => {
  const round = (kind, route, extra = '', body = '') => entry(0, body, {kind, route}).replace(/^entry: 0$/m, '');
  const text = ledgerOf([
    entry(1, '## Findings\n\n- [open] bad', {kind: 'plan-review', route: 'findings'}),
    entry(2, '', {kind: 'evidence', route: 'delivered'}),
    entry(3, '', {kind: 'evidence', route: 'delivered'}),
    entry(4, '## Findings\n\n- [open] still bad', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.deepEqual(finding.roundsSince(text), {count: 2, entries: [1, 4]}, 'two reports of one execute attempt are one round');
  const answered = ledgerOf([
    entry(1, '## Findings\n\n- [open] bad', {kind: 'plan-review', route: 'findings'}),
    entry(2, '', {kind: 'evidence', route: 'delivered'}),
    entry(3, '## Report\n\n- entry 2: the owner answered here\n\nThe owner said: change the approach.', {kind: 'owner-answer', route: 'not accepted'}),
    entry(4, '## Findings\n\n- [open] still bad', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.equal(finding.roundsSince(answered).count, 1, 'an answer to the stop restarts the current count');
  const notAnAnswer = ledgerOf([
    entry(1, '## Findings\n\n- [open] bad', {kind: 'plan-review', route: 'findings'}),
    entry(2, '', {kind: 'evidence', route: 'delivered'}),
    entry(3, '## Report\n\nThe owner said: nice work, carry on.', {kind: 'owner-answer', route: 'not accepted'}),
    entry(4, '## Findings\n\n- [open] still bad', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.equal(finding.roundsSince(notAnAnswer).count, 2, 'words recorded for another reason do not reset');
});

test('correction: a third round stops for the owner and the history says what recurred', () => {
  assert.equal(STOP_AT, 3);
  const text = ledgerOf([
    entry(1, '## Findings\n\n- [open] bad one', {kind: 'plan-review', route: 'findings'}),
    entry(2, '## Findings\n\n- [open] bad one · recurred', {kind: 'delivery-review', route: 'findings'}),
    entry(3, '## Findings\n\n- [open] bad one · recurred', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.equal(finding.roundsSince(text).count, 3);
  assert.equal(typeof finding.attemptsOf, 'function', 'the history is read from the recorded attempts');
  const history = finding.attemptsOf(text);
  assert.equal(history.length, 3);
  assert.ok(history[2].recurred.length, 'the third entry shows what recurred, so a changed approach is demanded');
});

// ---- preflight
const snap = repo => ({refs: git(repo, 'for-each-ref'), index: git(repo, 'ls-files', '-s'), status: git(repo, 'status', '--porcelain', '-uall'), objects: git(repo, 'count-objects', '-v')});

test('preflight: the ready check reports no blocker and writes nothing at all', () => inRepo(repo => {
  const wt = reviewed(repo);
  assert.equal(typeof complete.preflight, 'function', 'the shared readiness evaluation is not yet built');
  const before = snap(wt), res = complete.preflight(ctx(wt), {name: 'p1'});
  assert.equal(res.ok, true);
  assert.deepEqual(res.blockers, []);
  assert.deepEqual(snap(wt), before, 'no ref, index, worktree or object is written');
}));

test('preflight: a moved default branch changes the verdict and keeps the earlier delivery evidence', () => inRepo(repo => {
  const wt = reviewed(repo);
  assert.equal(typeof complete.preflight, 'function', 'the shared readiness evaluation is not yet built');
  const a = complete.preflight(ctx(wt), {name: 'p1'});
  assert.equal(a.ok, true);
  writeFileSync(join(repo, 'README.md'), 'the default branch moved\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'main moved');
  const b = complete.preflight(ctx(wt), {name: 'p1'});
  assert.equal(b.ok, false);
  assert.ok(b.blockers.some(x => /default|base/i.test(`${x.code} ${x.detail}`)), 'the moved base is named');
  assert.ok(b.evidence, 'what the earlier delivery review found is still readable');
}));

test('preflight: a duplicate requirement and an incompatible merge are both listed before a pass', () => inRepo(repo => {
  const wt = reviewed(repo);
  assert.equal(typeof complete.preflight, 'function', 'the shared readiness evaluation is not yet built');
  writeFileSync(join(repo, 'search.txt'), 'main made this file too\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'main made the same file');
  writeFileSync(join(wt, 'capabilities/notes.md'), `${read(join(wt, 'capabilities/notes.md'))}\n### Requirement: Notes survive a restart (R1)\nNotes are kept in a file, again.\n`);
  commit(wt, 'a duplicate requirement');
  const res = complete.preflight(ctx(wt), {name: 'p1'});
  const codes = res.blockers.map(x => x.code).join(' ');
  assert.match(codes, /duplicate/);
  assert.match(codes, /merge-conflict/);
  assert.equal(res.ok, false);
}));

// ---- verdict
test('verdict: a passing verdict is refused while a check generation is still running', () => inRepo(repo => {
  const wt = delivered(repo);
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  fill(join(draftsIn(wt), 'plan-ledger.delivery-review.md'));
  assert.ok(R, 'the verification-run module is not yet built');
  R.begin(wt, {name: 'p1', inputs: {}});
  refused('check-running', () => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'test: the planner reviews it'}), 'stop');
}));

// ---- case-replay
test('case-replay: related symptoms are grouped together while each finding keeps its own outcome', () => {
  const text = ledgerOf([entry(1, `## Findings\n\n${[...fail, other].join('\n')}`, {kind: 'delivery-review', route: 'findings'})]);
  const found = finding.findingsOf(text);
  assert.equal(found.length, 3);
  assert.equal(typeof finding.groupRelated, 'function', 'grouped diagnosis has no shared read');
  const groups = finding.groupRelated(found);
  assert.deepEqual(groups.map(g => g.map(f => f.n)), [[1, 2], [3]], 'the two proof failures are diagnosed together');
  assert.deepEqual(groups.flat().map(f => f.status), ['open', 'open', 'open'], 'each finding keeps its own outcome');
});
