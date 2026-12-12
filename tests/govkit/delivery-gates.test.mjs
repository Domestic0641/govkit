// The gates a delivery passes: what a reviewer's packet carries (packet), how far a correction goes (correction),
// what is known before the owner is asked (preflight), when a verdict may be given (verdict), and the recorded case replayed.
// Decisions in-process, a thin disposable Git boundary for packets and the proposed merge, and one sanitised case replay.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {start, next, STOP_AT} from '../../govkit/bin/lib/action.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import * as finding from '../../govkit/bin/lib/finding.mjs';
import * as complete from '../../govkit/bin/lib/complete.mjs';
import {appendEntry, parseLedger, SEP} from '../../govkit/bin/lib/records.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {git, inRepo, ctx, seed, approveIntent, PLAN, read, refused, route, fill} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from './flow.mjs';
import {delivered as handDelivered, fake, packetOf, planned, P, passReview, cleanup, ctx as hostCtx} from './hand-shared.mjs';
import {reviewed, commitOnMain} from './complete-shared.mjs';
import {built} from './fixtures.mjs';
import {findingsOnDelivery} from './action-shared.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {RESEARCH_FILE} from '../../govkit/bin/lib/paths.mjs';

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

const researchMarks = ['FIRST-TRIAL-RESULT', 'CONTINUED-CITATION-RESULT', 'LATER-TRIAL-RESULT'];
function withResearch(repo) {
  seed(repo); approveIntent(repo);
  const plan = PLAN().replace('- none needed, because nothing is unknown.', '- #1: first trial\n  also uses #2\n- #3: later trial');
  commitRecords({repo, files: [{path: RESEARCH_FILE, content: '# Research' + SEP + researchMarks.map((mark, i) =>
    entry(i + 1, `## Report\n\n${mark}`, {kind: 'report', route: 'returned'}).replace('record: plan-ledger', 'record: research')).join(SEP) + '\n'}], message: 'synthetic research reports'});
  return openAndPlan(repo, {plan});
}
const approvalCommit = wt => git(wt, 'log', '--format=%H', '--grep=^planning: plan written', '-1').trim();
const missingResearch = packet => researchMarks.filter(mark => !packet.includes(mark));

test('packet: the first reviewer packet locates the actual approval and every cited report', () => inRepo(repo => {
  const wt = withResearch(repo);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = packetOf(wt, hand(hostCtx(wt, {launcher: fake().l}), {...P, unit: 'plan-review'}).id);
  const commit = approvalCommit(wt);
  assert.ok(commit);
  const approved = parseLedger(git(wt, 'show', `${commit}:plans/p1/ledger.md`)).entries.find(e => e.header.some(h => h.key === 'kind' && h.value === 'approval'));
  assert.ok(approved);
  assert.deepEqual({approvalLocated: p.includes(commit.slice(0, 9)) && p.includes(`entry ${approved.number}`), missingResearch: missingResearch(p)}, {approvalLocated: true, missingResearch: []});
}));

test('packet: a repeat delivery packet locates the prior review and its evidence without restating everything', () => inRepo(repo => {
  const wt = withResearch(repo); passPlanReview(wt); execute(wt);
  start(ctx(wt), {action: 'delivery-review', ...P});
  const draft = join(draftsIn(wt), 'plan-ledger.delivery-review.md');
  fill(draft);
  const ledger = join(wt, 'plans/p1/ledger.md');
  writeFileSync(ledger, appendEntry(read(ledger), read(draft).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  commit(wt, 'a fresh review');
  const priorCommit = git(wt, 'rev-parse', 'HEAD').trim();
  const priorEntry = parseLedger(read(ledger)).entries.at(-1).number;
  writeFileSync(join(wt, 'alpha.txt'), 'a correction\n'); commit(wt, 'a correction');
  start(ctx(wt), {action: 'delivery-review', ...P, fresh: true});
  const p = packetOf(wt, hand(hostCtx(wt, {launcher: fake().l}), {...P, unit: 'delivery-review'}).id);
  assert.deepEqual({priorLocated: p.includes(priorCommit.slice(0, 9)) && p.includes(`entry ${priorEntry}`), taskEvidence: p.includes('EVIDENCE-MARK'), missingResearch: missingResearch(p)}, {priorLocated: true, taskEvidence: true, missingResearch: []});
}));

// ---- correction
function correctDelivery(wt, {incomplete = false} = {}) {
  findingsOnDelivery(wt);
  const c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md');
  const f = finding.findingsOf(read(ledger)).findLast(x => x.status === 'open');
  assert.ok(f, 'the delivery review recorded an open finding');
  if (incomplete) {
    const es = parseLedger(read(ledger)).entries;
    const worker = es.findLast(e => e.header.some(h => h.key === 'kind' && h.value === 'evidence'));
    assert.ok(worker);
    writeFileSync(ledger, appendEntry(read(ledger), worker.raw.replace(/^entry: .*$/m, `entry: ${es.at(-1).number + 1}`).replace(/^outcome: .*$/m, 'outcome: partly done')));
    commit(wt, 'record a later incomplete task');
  }
  start(c, {action: 'planning', name: 'p1'});
  finding.settle(c, {name: 'p1', ref: finding.idOf(f), status: 'corrected', touches: 'delivery', why: 'Only the missing timing evidence was supplied.'});
  const actual = route(c, {action: 'planning', name: 'p1', route: 'delivery corrected'});
  return {shown: actual.output, saved: next(c, {name: 'p1'})};
}

test('correction: an evidence-only settlement returns to the delivery review without a do-nothing execute', () => inRepo(repo => {
  const {shown, saved} = correctDelivery(delivered(repo));
  assert.equal(saved.action, 'delivery-review');
  assert.match(shown, /^next: delivery-review for plan p1$/m);
}));

test('correction: a later incomplete task is not skipped, and the displayed next action agrees', () => inRepo(repo => {
  const {shown, saved} = correctDelivery(delivered(repo), {incomplete: true});
  assert.equal(saved.action, 'execute');
  assert.match(shown, /^next: execute for plan p1$/m);
}));

test('correction: a later review carries the earlier conclusions and re-examines only what changed', () => inRepo(repo => {
  const wt = delivered(repo);
  findingsOnDelivery(wt);
  const ledger = join(wt, 'plans/p1/ledger.md');
  const prior = parseLedger(read(ledger)).entries.at(-1), priorBase = prior.header.find(h => h.key === 'base').value;
  // The finding is settled on its evidence before the correction; the later review carries that settlement.
  const open = finding.findingsOf(read(ledger)).findLast(x => x.status === 'open');
  finding.settle(ctx(wt), {name: 'p1', ref: finding.idOf(open), status: 'corrected', touches: 'delivery', why: 'the missing evidence was supplied'});
  commit(wt, 'settle the earlier finding');
  writeFileSync(join(wt, 'alpha.txt'), 'a correction\n'); commit(wt, 'a correction');
  start(ctx(wt), {action: 'delivery-review', ...P, fresh: true});
  const p = packetOf(wt, hand(hostCtx(wt, {launcher: fake().l}), {...P, unit: 'delivery-review'}).id);
  // The earlier review is carried by the existing packet sections: its entry, its settlement and the commit it read.
  assert.match(p, /## Earlier findings, with their settlements\n[\s\S]*Entry \d+ \(findings\):/);
  assert.ok(p.includes(`Entry ${prior.number} (findings):`), 'the earlier review is carried, not summarised away');
  assert.ok(p.includes(priorBase.slice(0, 9)), 'the commit the earlier review read stays locatable');
  assert.match(p, /- \[corrected\][^\n]*a finding/, 'the settled conclusion is carried with its outcome');
  // Only what changed is re-examined: the diff since names the corrected file, and unchanged evidence is not restated as new.
  assert.match(p, /Diff since the earlier review \([0-9a-f]+\.\.[0-9a-f]+\)[\s\S]*\balpha\.txt\b/);
  assert.match(p, /## Evidence added since\n\nnone/);
}));

test('correction: consecutive execute routes count attempts, not returned evidence rows', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md');
  passPlanReview(wt);
  for (let i = 1; i <= 2; i++) {
    start(c, {action: 'execute', name: 'p1'});
    const draft = join(draftsIn(wt), 'plan-ledger.evidence.md');
    fill(draft, {open: true, extra: {summary: `execute attempt ${i}`, task: '1', outcome: 'partly done'}});
    route(c, {action: 'execute', name: 'p1', route: 'findings'});
    const recorded = parseLedger(read(ledger)).entries.at(-1);
    assert.match(recorded.raw, /^action: execute$/m);
    if (i === 1) {
      writeFileSync(ledger, appendEntry(read(ledger), recorded.raw.replace(/^entry: .*$/m, `entry: ${recorded.number + 1}`)));
      commit(wt, 'second report from the same attempt');
      const refs = finding.findingsOf(read(ledger)).filter(x => x.status === 'open').map(finding.idOf);
      start(c, {action: 'planning', name: 'p1'});
      finding.settle(c, {name: 'p1', refs, status: 'corrected', touches: 'delivery', why: 'Retry with a different fixture input.'});
      route(c, {action: 'planning', name: 'p1', route: 'delivery corrected'});
    }
  }
  assert.equal(finding.roundsSince(read(ledger)).count, 2, 'two execute routes, three reports and no intervening review');
}));

test('correction: only a recorded answer at the stop resets the attempt count', () => {
  const answered = ledgerOf([
    entry(1, '## Findings\n\n- [open] bad', {kind: 'plan-review', route: 'findings'}),
    entry(2, '', {kind: 'evidence', route: 'delivered'}),
    entry(3, '## Rounds answered\n\n- entry 1\n\n## Report\n\nThe owner said: change the approach.', {kind: 'owner-answer', route: 'not accepted'}),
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
const snap = repo => ({refs: git(repo, 'for-each-ref'), index: git(repo, 'ls-files', '-s'), status: git(repo, 'status', '--porcelain', '-uall'), objects: readdirSync(join(git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'objects'), {recursive: true}).sort(), files: git(repo, 'ls-files', '-z').split('\0').filter(Boolean).map(f => [f, readFileSync(join(repo, f)).toString('base64')])});

test('preflight: the ready check reports no blocker and writes nothing at all', () => inRepo(repo => {
  const wt = reviewed(repo);
  assert.equal(typeof complete.preflight, 'function', 'the shared readiness evaluation is not yet built');
  const before = snap(wt), res = complete.preflight(ctx(wt), {name: 'p1'});
  assert.equal(res.ok, true);
  assert.deepEqual(res.blockers, []);
  assert.deepEqual(snap(wt), before, 'no ref, index, worktree or object is written');
  // The same proposed merge inputs give the same verdict without writing.
  const again = complete.preflight(ctx(wt), {name: 'p1'});
  assert.deepEqual({ok: again.ok, blockers: again.blockers}, {ok: res.ok, blockers: res.blockers});
  assert.deepEqual(snap(wt), before);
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
  // The default independently applied the requirement this plan proposes, and also
  // added a conflicting search file. Neither refusal should hide the other.
  const caps = read(join(repo, 'capabilities/notes.md'));
  commitOnMain(repo, {
    'search.txt': 'main made this file too\n',
    'capabilities/notes.md': `${caps}\n### Requirement: Notes can be searched (R2)\nAdded independently.\n\n#### Scenario: A word is given\n- WHEN a word is given\n- THEN notes are found\n\n(plan \`other\`)\n`
  }, 'default adds the planned requirement and conflicting search file');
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
