// The gates a delivery passes: what a reviewer's packet carries (packet), how far a correction goes (correction),
// what is known before the owner is asked (preflight), when a verdict may be given (verdict), and the recorded case replayed.
// Decisions in-process; a thin disposable Git boundary for packets, the proposed merge and the recorded replay; synthetic case data.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readdirSync, readFileSync, existsSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {Refusal, start, next, STOP_AT} from '../../govkit/bin/lib/action.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import * as finding from '../../govkit/bin/lib/finding.mjs';
import * as complete from '../../govkit/bin/lib/complete.mjs';
import {appendEntry, parseLedger, SEP} from '../../govkit/bin/lib/records.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {RESEARCH_FILE} from '../../govkit/bin/lib/paths.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {deliveryCorrections, parseDeclaration, dispositionLine, stateOfVerdicts, currentResult} from '../../govkit/bin/lib/deliver.mjs';
import {INPUT_VERSION} from '../../govkit/bin/lib/verification-inputs.mjs';
import {keyOf as inputKey, resultDigest} from '../../govkit/bin/lib/verification-run.mjs';
import {git, inRepo, ctx, seed, approveIntent, PLAN, read, fill, route, built} from './fixtures.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {openAndPlan, passPlanReview, execute, passDeliveryReview, draftsIn} from './flow.mjs';
import {fake, packetOf, cleanup as handCleanup, ctx as hostCtx} from './hand-shared.mjs';
import {reviewed, commitOnMain, cleanup as completeCleanup} from './complete-shared.mjs';

after(() => { handCleanup(); completeCleanup(); });
// The verification-run module is what task 7 adds; until then an early verdict cannot be pinned to a real run.
const R = await import('../../govkit/bin/lib/verification-run.mjs').catch(() => null);
const commit = (wt, m) => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
const P = {name: 'p1'};
const PROOF = '`test -f search.txt` shows the file';

// A delivered change: its plan reviewed, its task run, its evidence recorded. `evidence` breaks that record in the named way.
function buildDelivered(repo, {proof = PROOF, evidence = 'done'} = {}) {
  seed(repo); approveIntent(repo);
  const plan = PLAN().replace(/^Proof: .*/m, `Proof: ${proof}`);
  const wt = openAndPlan(repo, {plan});
  passPlanReview(wt);
  execute(wt, 'p1');
  if (evidence !== 'done') breakEvidence(wt, evidence);
  return wt;
}
// The delivered state is built once and copied: its arguments stay plain data, as `built` requires.
const delivered = (repo, o = {}) => built(repo, buildDelivered, o);
// The evidence a reviewer would find wanting: not verified, partly done, read against an older base, or asserted without provenance.
function breakEvidence(wt, how) {
  const ledger = join(wt, 'plans/p1/ledger.md'), text = read(ledger);
  const ev = parseLedger(text).entries.findLast(e => e.header.some(h => h.key === 'kind' && h.value === 'evidence'));
  const root = git(wt, 'rev-list', '--max-parents=0', 'HEAD').trim();
  const raw = {
    missing: ev.raw.replace('## Proof observed\nFilled in.', '## Proof observed\nnot verified: nothing was run'),
    partial: ev.raw.replace(/^outcome: .*$/m, 'outcome: partly done'),
    stale: ev.raw.replace(/^base: .*$/m, `base: ${root.slice(0, 9)}`),
    invalid: ev.raw.replace(/^authority: .*$/m, 'authority: the worker says it passed'),
  }[how];
  assert.notEqual(raw, ev.raw, `the evidence entry is broken as "${how}"`);
  writeFileSync(ledger, text.replace(ev.raw, raw));
  commit(wt, `evidence: ${how}`);
}

// An entry of the plan ledger, as the tests below record one.
const entry = (n, body, {kind = 'delivery-review', route = 'findings'} = {}) =>
  `entry: ${n}\nkind: ${kind}\nrecord: plan-ledger\naction: delivery-review\nroute: ${route}\ndate: 2026-12-12\nsession: s1\nauthority: yes\nbase: b\nsummary: s\n\n${body}`;
const ledgerOf = entries => `# Plan ledger: p1${SEP}${entries.join(SEP)}\n`;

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
const names = (packet, kind, n) => new RegExp(`\\b${kind}(?:y|ies) .{0,20}\\b${n}\\b`, 'i').test(packet);

test('packet: the first reviewer packet locates the actual approval and every cited report', () => inRepo(repo => {
  const wt = withResearch(repo);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = packetOf(wt, hand(hostCtx(wt, {launcher: fake().l}), {...P, unit: 'plan-review'}).id);
  const sha = approvalCommit(wt);
  assert.ok(sha, 'the plan written commit is on the change branch');
  const approved = parseLedger(git(wt, 'show', `${sha}:plans/p1/ledger.md`)).entries.find(e => e.header.some(h => h.key === 'kind' && h.value === 'approval'));
  assert.ok(approved, 'the approval entry of this plan is recorded');
  // The approval is locatable by its commit and its entry: a limited review can trace the actual approval, not an author's account of it.
  assert.ok(p.includes(sha.slice(0, 9)), 'the packet names the commit that holds the approval');
  assert.ok(new RegExp(`\\bentr(y|ies) ${approved.number}\\b`, 'i').test(p), 'the packet names the approval entry');
  assert.deepEqual(missingResearch(p), [], 'the first packet carries every cited report, including the later bullet and its continuation');
}));

test('packet: a repeat delivery packet locates the earlier review and its evidence, and still carries the cited research', () => inRepo(repo => {
  const wt = withResearch(repo); passPlanReview(wt); execute(wt);
  start(ctx(wt), {action: 'delivery-review', ...P});
  const draft = join(draftsIn(wt), 'plan-ledger.delivery-review.md');
  fill(draft);
  const ledger = join(wt, 'plans/p1/ledger.md');
  writeFileSync(ledger, appendEntry(read(ledger), read(draft).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  commit(wt, 'a fresh review');
  const priorCommit = git(wt, 'rev-parse', 'HEAD').trim();
  const entries = parseLedger(read(ledger)).entries;
  const priorEntry = entries.at(-1).number;
  const evidenceEntry = entries.findLast(e => e.header.some(h => h.key === 'kind' && h.value === 'evidence')).number;
  writeFileSync(join(wt, 'alpha.txt'), 'a correction\n'); commit(wt, 'a correction');
  start(ctx(wt), {action: 'delivery-review', ...P, fresh: true});
  const p = packetOf(wt, hand(hostCtx(wt, {launcher: fake().l}), {...P, unit: 'delivery-review'}).id);
  // The earlier review is located by the commit it read and its own entry, not restated; its evidence is located by entry, not repeated whole.
  assert.ok(p.includes(priorCommit.slice(0, 9)), 'the earlier review commit is locatable');
  assert.ok(new RegExp(`\\bentr(y|ies) ${priorEntry}\\b`, 'i').test(p), 'the earlier review entry is named');
  assert.ok(names(p, 'evidence entr', evidenceEntry), 'the earlier evidence is located by its entry');
  assert.deepEqual(missingResearch(p), [], 'the bounded packet still carries the cited research');
}));

// ---- correction
function correctDelivery(wt, {incomplete = false, disposition = 'review'} = {}) {
  const c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md');
  deliveryReview(wt, ['- [open] the check has no timing evidence · evidence: the check · touches: delivery']);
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
  const actual = route(c, {action: 'planning', name: 'p1', route: 'delivery corrected', disposition: [`${finding.idOf(f)}=${disposition}`]});
  return {shown: actual.output, saved: next(c, {name: 'p1'})};
}

test('pure: correction declarations and delivery lines are decided from plain ledger text', () => {
  assert.deepEqual(parseDeclaration('1.2=review'), {id: '1.2', review: true, tasks: []});
  assert.deepEqual(parseDeclaration('1.2=2,1,2'), {id: '1.2', review: false, tasks: [1, 2]});
  assert.equal(parseDeclaration('1.2=0'), null);
  assert.equal(parseDeclaration('x=1'), null);
  assert.equal(parseDeclaration('1.2=review=more'), null);
  assert.equal(dispositionLine({id: '1.2', review: true, tasks: []}), '1.2=review');
  assert.equal(dispositionLine({id: '1.2', review: false, tasks: [1, 2]}), '1.2=1,2');
  const ledger = ledgerOf([entry(1, ['## Findings', '- [corrected] deliver me · evidence: x · touches: delivery', '- [accepted] keep me · evidence: x · touches: delivery', '- [corrected] not delivery · evidence: x · touches: tasks', '- [note] a note · evidence: x · touches: delivery'].join('\n'))]);
  const parsed = parseLedger(ledger).entries[0];
  assert.deepEqual(deliveryCorrections(parsed).map(f => f.text), ['deliver me · evidence: x · touches: delivery', 'keep me · evidence: x · touches: delivery']);
  assert.deepEqual(deliveryCorrections(null), []);
});

test('pure: verdict state and current result are decided from plain verdicts, inputs and output text', () => {
  assert.equal(stateOfVerdicts({project: 'passed', tasks: {1: 'passed', 2: 'observation'}}, true), 'passed');
  assert.equal(stateOfVerdicts({project: 'none declared', tasks: {}}, true), 'passed');
  assert.equal(stateOfVerdicts({project: 'not run', tasks: {1: 'passed'}}, false), 'passed');
  assert.equal(stateOfVerdicts({project: 'not run', tasks: {1: 'passed'}}, true), 'failed');
  assert.equal(stateOfVerdicts({project: 'passed', tasks: {1: 'failed'}}, true), 'failed');
  assert.equal(stateOfVerdicts({project: 'timed out', tasks: {1: 'passed'}}, true), 'timed out');
  assert.equal(stateOfVerdicts({project: 'failed', tasks: {1: 'timed out'}}, true), 'timed out');
  const id = 'a'.repeat(64), proof = 'b'.repeat(64), inputs = {version: INPUT_VERSION, project: id, proofs: {1: proof}};
  const text = '# Mechanical delivery check: plan p1\n\nTasks: all.\n\n## Proofs run\n\n- task 1 · ok\n\n## Mechanical check\n\n- Project check: `true` passed\n- Verdicts: project passed; task 1 passed\n- Checked on: code ' + 'c'.repeat(40) + ' · default branch ' + 'd'.repeat(40) + ' · project check passed\nflags: none\n';
  const request = {project: true, tasks: null, limit: 120};
  const rec = {state: 'passed', inputs: inputKey(inputs), request, output: text, digest: resultDigest(text)};
  const current = currentResult(rec, {inputs, request});
  assert.deepEqual([current.state, current.verdicts], ['passed', {project: 'passed', tasks: {1: 'passed'}}]);
  assert.equal(currentResult({...rec, digest: 'forged'}, {inputs, request}), null);
  assert.equal(currentResult({...rec, state: 'running'}, {inputs, request}), null);
  assert.equal(currentResult({...rec, request: {...request, limit: 60}}, {inputs, request}), null);
  assert.equal(currentResult(rec, {inputs: {...inputs, proofs: {1: 'e'.repeat(64)}}, request}), null);
});

test('correction: an evidence-only settlement returns to the delivery review without a do-nothing execute', () => inRepo(repo => {
  const {shown, saved} = correctDelivery(delivered(repo));
  assert.equal(saved.action, 'delivery-review', 'only evidence was missing, so no execute is saved as next');
  assert.match(shown, /^next: delivery-review for plan p1$/m, 'the shown next action agrees with the saved one');
}));

test('correction: a later incomplete task is not skipped, and the displayed next action agrees', () => inRepo(repo => {
  const {shown, saved} = correctDelivery(delivered(repo), {incomplete: true});
  assert.equal(saved.action, 'execute', 'an incomplete task still needs work');
  assert.match(shown, /^next: execute for plan p1$/m);
}));

test('correction: a later review carries the earlier conclusions and re-examines only what changed', () => inRepo(repo => {
  const wt = delivered(repo);
  deliveryReview(wt, ['- [open] the missing evidence was not supplied · evidence: the check · touches: delivery']);
  const ledger = join(wt, 'plans/p1/ledger.md');
  const prior = parseLedger(read(ledger)).entries.at(-1), priorBase = prior.header.find(h => h.key === 'base').value;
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
  assert.match(p, /- \[corrected\] the missing evidence was not supplied[^\n]*· why: the missing evidence was supplied/, 'the settled conclusion is carried with its outcome and its reason');
  // Only what changed is re-examined: the diff since names the corrected file, and unchanged evidence is not restated as new.
  assert.match(p, /Diff since the earlier review \([0-9a-f]+\.\.[0-9a-f]+\)[\s\S]*\balpha\.txt\b/);
  assert.match(p, /## Evidence added since\n\nnone/);
}));

// A delivery review that records the given finding lines and takes the `findings` route.
function deliveryReview(wt, lines) {
  start(ctx(wt), {action: 'delivery-review', ...P});
  const file = join(draftsIn(wt), 'plan-ledger.delivery-review.md');
  fill(file);
  writeFileSync(file, read(file).replace('## Findings\nFilled in.', `## Findings\n${lines.join('\n')}`));
  return route(ctx(wt), {action: 'delivery-review', ...P, route: 'findings'});
}
const settlementRoute = (wt, disposition = [], routeName = 'delivery corrected') => {
  const c = ctx(wt);
  start(c, {action: 'planning', name: 'p1'});
  const actual = route(c, {action: 'planning', name: 'p1', route: routeName, disposition});
  return {shown: actual.output, saved: next(c, {name: 'p1'})};
};

test('correction compatibility: consecutive execute attempts each count once, and two reports of one attempt count once', () => inRepo(repo => {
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
      // The same attempt reported again: a duplicate report, not a new attempt.
      writeFileSync(ledger, appendEntry(read(ledger), recorded.raw.replace(/^entry: .*$/m, `entry: ${recorded.number + 1}`)));
      commit(wt, 'second report from the same attempt');
      const refs = finding.findingsOf(read(ledger)).filter(x => x.status === 'open').map(finding.idOf);
      start(c, {action: 'planning', name: 'p1'});
      finding.settle(c, {name: 'p1', refs, status: 'corrected', touches: 'delivery', why: 'Retry with a different fixture input.'});
      // A pure execution retry is corrected on the plan's own route: it takes no delivery mapping, because no delivery review left a line.
      route(c, {action: 'planning', name: 'p1', route: 'corrected'});
    }
  }
  assert.equal(finding.roundsSince(read(ledger)).count, 2, 'two execute routes, three reports and no intervening review');
}));

test('pure: correction count only a recorded answer at the stop resets the attempt count', () => {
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

test('pure: correction count reaches the stop from the recorded entries, and the history survives an answer', () => {
  assert.equal(STOP_AT, 3);
  const rounds = ledgerOf([
    entry(1, '## Findings\n\n- [open] bad one', {kind: 'plan-review', route: 'findings'}),
    entry(2, '## Findings\n\n- [open] bad one · recurred', {kind: 'delivery-review', route: 'findings'}),
    entry(3, '## Findings\n\n- [open] bad one · recurred', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.deepEqual(finding.roundsSince(rounds), {count: 3, entries: [1, 2, 3]}, 'a third round is read from the same entries');
  // The owner's answer starts the count again and keeps the earlier entries in the ledger for the history.
  const answered = parseLedger(rounds).entries.length;
  const after = ledgerOf([
    ...rounds.split(SEP).slice(1).map(piece => piece.trim()).filter(Boolean),
    entry(answered + 1, '## Rounds answered\n\n- entry 1\n- entry 2\n- entry 3\n\n## Report\n\nChange the approach.', {kind: 'owner-answer', route: 'delivery corrected'}),
    entry(answered + 2, '## Findings\n\n- [open] still bad', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.equal(parseLedger(after).entries.length, 5, 'the earlier rounds are kept');
  assert.deepEqual(finding.roundsSince(after), {count: 1, entries: [5]}, 'no separate counter: the count is read from the recorded attempts and answers');
});

// ---- preflight
const snap = (repo, wt) => {
  const one = dir => ({refs: git(dir, 'for-each-ref'), index: git(dir, 'ls-files', '-s'), status: git(dir, 'status', '--porcelain', '-uall')});
  const common = git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim();
  const draftDir = draftsIn(wt);
  return {
    defaultBranch: one(repo), change: one(wt), common: git(repo, 'for-each-ref', '--format=%(refname) %(objectname)'),
    objects: readdirSync(join(common, 'objects'), {recursive: true}).sort(),
    drafts: (existsSync(draftDir) ? readdirSync(draftDir) : []).sort().map(f => [f, readFileSync(join(draftDir, f), 'utf8')]),
    records: git(repo, 'for-each-ref', '--format=%(refname) %(objectname)', 'refs/heads/records'),
  };
};

test('preflight: the ready check reports no blocker and writes nothing at all', () => inRepo(repo => {
  const wt = reviewed(repo);
  assert.equal(typeof complete.preflight, 'function', 'the shared readiness evaluation is not yet built');
  const before = snap(repo, wt), res = complete.preflight(ctx(wt), {name: 'p1'});
  assert.equal(res.ok, true);
  assert.deepEqual(res.blockers, []);
  assert.deepEqual(snap(repo, wt), before, 'no ref, index, worktree, object, draft or record is written, in either checkout');
  // The same proposed merge inputs give the same verdict without writing.
  const again = complete.preflight(ctx(wt), {name: 'p1'});
  assert.deepEqual({ok: again.ok, blockers: again.blockers}, {ok: res.ok, blockers: res.blockers});
  assert.deepEqual(snap(repo, wt), before);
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
  // The default independently applied the requirement this plan proposes, and also added a conflicting search file. Neither refusal hides the other.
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
const stopsWith = (fn, re) => assert.throws(fn, e => e instanceof Refusal && (!re || re.test(e.message)), 'the route stops');

test('verdict: current, complete evidence passes at the delivery route', () => inRepo(repo => {
  const wt = delivered(repo);
  assert.doesNotThrow(() => passDeliveryReview(wt));
  const passed = parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.findLast(e => e.header.some(h => h.key === 'route' && h.value === 'passed'));
  assert.ok(passed, 'the delivery review is recorded as passed');
}));

test('verdict: missing or incomplete evidence stops the pass', () => {
  for (const how of ['missing', 'partial']) inRepo(repo => {
    const wt = delivered(repo, {evidence: how});
    stopsWith(() => passDeliveryReview(wt), /proof|evidence|verif|outcome/i);
  });
});

test('verdict: evidence read against an older base, or asserted without provenance, stops the pass', () => {
  for (const how of ['stale', 'invalid']) inRepo(repo => {
    const wt = delivered(repo, {evidence: how});
    stopsWith(() => passDeliveryReview(wt), /base|stale|authority|provenance|evidence/i);
  });
});

test('verdict: a passing verdict is refused while a check generation is still running', () => inRepo(repo => {
  const wt = delivered(repo);
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  fill(join(draftsIn(wt), 'plan-ledger.delivery-review.md'));
  assert.ok(R, 'the verification-run module is not yet built');
  R.begin(wt, {name: 'p1', inputs: {}});
  stopsWith(() => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'test: the planner reviews it'}), /running|unfinished|check/i);
}));

// A plan delivered and then revised only in the plan: a raised rating needs a fresh review of the plan, which passes on the plan alone, and then a
// task-only correction commits the plan and its ledger. Both commits sit after the task's evidence; `evidence` breaks that entry as breakEvidence
// names, and `after` breaks what a pass must still refuse: a code change, or a changed task, after the evidence.
const RATED = () => PLAN()
  .replace(/^Review: .*\nWhy: .*/m, 'Risk: middle: it changes a file others read\nOpenness: low: one clear way\nReach: low: one file')
  .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered')
  .replaceAll('Where: here', 'Where: a worker');
// A first plan review by a fresh reviewer, as a hand-over would return it, so the reviews that follow may be made in this context.
function independentReview(wt) {
  const ledger = join(wt, 'plans/p1/ledger.md'), file = join(draftsIn(wt), 'plan-ledger.plan-review.md');
  start(ctx(wt), {action: 'plan-review', ...P, fresh: true});
  fill(file);
  writeFileSync(ledger, appendEntry(read(ledger), read(file).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  commit(wt, 'an independent review');
}
function buildRevised(repo, {evidence = 'done', after = null} = {}) {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: RATED()}), c = ctx(wt), plan = join(wt, 'plans/p1/plan.md');
  independentReview(wt);
  passPlanReview(wt);
  execute(wt, 'p1');
  if (evidence !== 'done') breakEvidence(wt, evidence);
  level(c, {name: 'p1', words: ['reach', 'high'], why: 'a later fact'});
  passPlanReview(wt);
  start(c, {action: 'planning', ...P});
  writeFileSync(plan, read(plan).replace('none, because no user-facing text changes.', 'none, because nothing user-facing changes.'));
  route(c, {action: 'planning', ...P, route: 'corrected'});
  if (after === 'code') { writeFileSync(join(wt, 'search.txt'), 'CHANGED-AFTER-EVIDENCE\n'); commit(wt, 'a later code change'); }
  if (after === 'task') { writeFileSync(plan, read(plan).replace('`test -f search.txt` shows the file', '`test -f search.txt` shows the file and it is not empty')); commit(wt, 'a later task change'); }
  // A base forged to the plan-only correction made after the evidence: the entry was added before it, so the claim is false.
  if (after === 'forged') {
    const ledger = join(wt, 'plans/p1/ledger.md'), text = read(ledger), later = git(wt, 'rev-parse', 'HEAD').trim();
    const ev = parseLedger(text).entries.findLast(e => e.header.some(h => h.key === 'kind' && h.value === 'evidence'));
    const raw = ev.raw.replace(/^base: .*$/m, `base: ${later.slice(0, 9)}`);
    assert.notEqual(raw, ev.raw, 'the evidence base is forged');
    writeFileSync(ledger, text.replace(ev.raw, raw));
    commit(wt, 'a forged base');
  }
  return wt;
}
const revised = (repo, o = {}) => built(repo, buildRevised, o);

test('verdict: a plan-only review and correction after the evidence keep an unchanged task\'s evidence valid', () => inRepo(repo => {
  const wt = revised(repo), ledger = join(wt, 'plans/p1/ledger.md');
  const base = parseLedger(read(ledger)).entries.findLast(e => e.header.some(h => h.key === 'kind' && h.value === 'evidence')).header.find(h => h.key === 'base').value;
  const corrected = git(wt, 'log', '--format=%H', '--grep=^Govkit-Route: corrected', '-1').trim();
  assert.ok(corrected && /[0-9a-f]{7,}/.test(base), 'the corrected commit and the evidence base are on the branch');
  assert.equal(git(wt, 'merge-base', '--is-ancestor', base, corrected), '', 'the correction follows the evidence');
  assert.doesNotThrow(() => passDeliveryReview(wt));
}));

test('verdict: forged, changed-code and changed-task evidence is still refused after a plan-only revision', () => {
  // Each refusal is named, not any refusal that happens to mention evidence: an out-of-window root base, an in-window base forged to the commit
  // after the evidence and a code change after it stop as stale evidence; a task change after it is caught first as a plan that moved.
  for (const [o, why] of [[{evidence: 'stale'}, /\bevidence-stale\b/], [{after: 'forged'}, /\bevidence-stale\b/], [{after: 'code'}, /\bevidence-stale\b/], [{after: 'task'}, /\b(plan-moved|evidence-stale)\b/]]) inRepo(repo => {
    const wt = revised(repo, o);
    stopsWith(() => passDeliveryReview(wt), why);
  });
});

// ---- case-replay
const fail = ['- [open] the proofs of tasks 1 and 2 fail the same way · cause: proof-capture · evidence: the check · touches: tasks', '- [open] the second proof also misses its file · cause: proof-capture · evidence: the check · touches: tasks'];
const slow = '- [open] the whole run is over its figure · cause: timing · evidence: the check · touches: delivery';

test('correction compatibility: case-replay: grouped findings, their own settlements, distinct send-backs, a timing-only resume and a duplicate requirement refused', () => inRepo(repo => {
  const wt = delivered(repo), ledger = join(wt, 'plans/p1/ledger.md');
  // Round 1 of the recorded case: two proof failures with one cause, diagnosed together, and a separate timing failure.
  deliveryReview(wt, [...fail, slow]);
  const found = finding.findingsOf(read(ledger)).filter(f => f.status === 'open');
  assert.equal(found.length, 3, 'every reported failure is kept, earliest included');
  assert.equal(typeof finding.groupRelated, 'function', 'grouped diagnosis has no shared read');
  assert.deepEqual(finding.groupRelated(found).map(g => g.map(f => f.n)), [[1, 2], [3]], 'the related failures are diagnosed together, the timing one apart');
  // Each is settled on its own evidence, with its own reason: a settlement does not stand for the whole group.
  start(ctx(wt), {action: 'planning', name: 'p1'});
  finding.settle(ctx(wt), {name: 'p1', refs: [finding.idOf(found[0]), finding.idOf(found[1])], status: 'corrected', touches: 'tasks', why: ['the proof now captures the check', 'the second proof names its file']});
  finding.settle(ctx(wt), {name: 'p1', ref: finding.idOf(found[2]), status: 'corrected', touches: 'delivery', why: 'the run is inside the owner timing range'});
  commit(wt, 'settle each finding on its own evidence');
  const settled = finding.findingsOf(read(ledger)).filter(f => f.status === 'corrected');
  assert.deepEqual(settled.map(f => /· why: (.*)$/.exec(f.text)[1]), ['the proof now captures the check', 'the second proof names its file', 'the run is inside the owner timing range'], 'each line keeps its own settlement');
  // Send-back 1: real implementation remains, so the plan is amended in planning and the correction goes to execute; the one delivery line
  // that needs no work is mapped to review, and the two task lines are never given a disposition.
  const planFile = join(wt, 'plans/p1/plan.md');
  writeFileSync(planFile, read(planFile).replace('Proof: `test -f search.txt` shows the file', 'Proof: `test -f search.txt && test -s search.txt` shows the file is not empty'));
  const one = settlementRoute(wt, [finding.idOf(found[2]) + '=review'], 'corrected');
  assert.equal(one.saved.action, 'execute', 'real corrections still go to execute');
  assert.match(one.shown, /^next: execute for plan p1$/m);
  // The retry returns nothing: a second delivery review with the timing failure alone. Round 2.
  execute(wt, 'p1');
  deliveryReview(wt, [slow]);
  // Send-back 2: only a decision was missing, so the correction resumes at the delivery review with no do-nothing execute.
  const alone = finding.findingsOf(read(ledger)).findLast(f => f.status === 'open');
  start(ctx(wt), {action: 'planning', name: 'p1'});
  finding.settle(ctx(wt), {name: 'p1', ref: finding.idOf(alone), status: 'corrected', touches: 'delivery', why: 'the timing range was recorded, and nothing else changed'});
  commit(wt, 'settle the timing finding alone');
  const two = settlementRoute(wt, [finding.idOf(alone) + '=review']);
  assert.equal(two.saved.action, 'delivery-review', 'a timing-only settlement resumes the review directly');
  assert.match(two.shown, /^next: delivery-review for plan p1$/m);
  assert.equal(finding.roundsSince(read(ledger)).count, 2, 'the two send-backs are counted separately');
  // Before the pass, the default independently applies the requirement this plan proposes: a refusal visible before the merge.
  const caps = read(join(repo, 'capabilities/notes.md'));
  commitOnMain(repo, {'capabilities/notes.md': `${caps}\n### Requirement: Notes can be searched (R2)\nAdded independently.\n\n#### Scenario: A word is given\n- WHEN a word is given\n- THEN notes are found\n\n(plan \`other\`)\n`}, 'the default applies the planned requirement');
  stopsWith(() => passDeliveryReview(wt), /duplicate|requirement|merge|blocker/i);
}));

// ---- delivery disposition: the round boundary at execute delivered and at the passing verdict.
const DTASK = (n, title, file) => `### ${n}. ${title}

Realizes: Notes can be searched

Write: \`${file}\`

Read: \`README.md\`

Mechanical: ineligible: it needs judgment about the wording
- ${n}.1 \`new: ${file}\`: the ${title.toLowerCase()} is made
Proof: \`test -f ${file}\` shows the file is there
Where: a worker
Profile: executor: the wording is judged
`;
const TWO_PLAN = PLAN().replace(/### 1\. Add search[\s\S]*$/, `${DTASK(1, 'Add search', 'search.txt')}${DTASK(2, 'Add notes', 'notes.txt')}`);
const evidenceDraft = wt => join(draftsIn(wt), 'plan-ledger.evidence.md');
function buildDeliveredTwo(repo) {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: TWO_PLAN});
  passPlanReview(wt);
  // One execution round: both tasks' settled entries, then the one delivered route.
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'search.txt'), 'SEARCH-DELIVERED\n'); writeFileSync(join(wt, 'notes.txt'), 'NOTES-DELIVERED\n');
  const f = evidenceDraft(wt);
  fill(f, {extra: {summary: 'ONE-EVIDENCE', outcome: 'done', task: '1', worker: 'w1 · test'}});
  writeFileSync(f, read(f).replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  const one = parseLedger(read(f)).entries[0].raw;
  writeFileSync(f, appendEntry(read(f), one.replace(/^task: .*$/m, 'task: 2').replace(/^summary: .*$/m, 'summary: TWO-EVIDENCE')));
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  return wt;
}
// Two delivery findings, each settled as delivery and mapped to its own task; returns the two finding ids and the commit before the correction.
function repairing(repo) {
  const wt = buildDeliveredTwo(repo), ledger = join(wt, 'plans/p1/ledger.md');
  deliveryReview(wt, ['- [open] the search fix was never made · evidence: the check · touches: delivery',
    '- [open] the notes fix was never made · evidence: the check · touches: delivery']);
  start(ctx(wt), {action: 'planning', ...P});
  const ids = finding.findingsOf(read(ledger)).filter(f => f.status === 'open').map(finding.idOf);
  assert.equal(ids.length, 2);
  for (const id of ids) finding.settle(ctx(wt), {name: 'p1', ref: id, status: 'corrected', touches: 'delivery', why: 'the mapped repair was not made'});
  const pre = git(wt, 'rev-parse', 'HEAD').trim();
  const shown = route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', disposition: [`${ids[0]}=1`, `${ids[1]}=2`]}).output;
  return {wt, ids, pre, shown};
}
// An evidence entry for one task as a worker would leave it, with its base and outcome as the case breaks them.
function oneRepair(wt, task, {base = null, outcome = 'done'} = {}) {
  start(ctx(wt), {action: 'execute', ...P});
  const f = evidenceDraft(wt);
  fill(f, {extra: {summary: `REPAIR-${task}`, outcome, task: String(task), worker: 'w1 · test'}});
  writeFileSync(f, read(f).replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  if (base) writeFileSync(f, read(f).replace(/^base: .*$/m, `base: ${base}`));
}
const bothRepairs = wt => {
  start(ctx(wt), {action: 'execute', ...P});
  const f = evidenceDraft(wt);
  fill(f, {extra: {summary: 'REPAIR-1', outcome: 'done', task: '1', worker: 'w1 · test'}});
  writeFileSync(f, read(f).replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  const one = parseLedger(read(f)).entries[0].raw;
  const two = one.replace(/^task: .*$/m, 'task: 2').replace(/^summary: .*$/m, 'summary: REPAIR-2');
  writeFileSync(f, appendEntry(read(f), two));
};

test('delivery disposition: a mixed round reopens only the corrected line\'s task and keeps the accepted line\'s review disposition', () => inRepo(repo => {
  const wt = buildDeliveredTwo(repo), ledger = join(wt, 'plans/p1/ledger.md');
  deliveryReview(wt, ['- [open] the search fix was never made · evidence: the check · touches: delivery',
    '- [open] the notes timing evidence is missing · evidence: the check · touches: delivery']);
  start(ctx(wt), {action: 'planning', ...P});
  const ids = finding.findingsOf(read(ledger)).filter(f => f.status === 'open').map(finding.idOf);
  assert.equal(ids.length, 2);
  finding.settle(ctx(wt), {name: 'p1', ref: ids[0], status: 'corrected', touches: 'delivery', why: 'the mapped repair was not made'});
  finding.settle(ctx(wt), {name: 'p1', ref: ids[1], status: 'accepted', touches: 'delivery', why: 'the timing evidence is accepted as it stands'});
  const shown = route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', disposition: [`${ids[0]}=1`, `${ids[1]}=review`]}).output;
  assert.match(shown, /^next: execute for plan p1$/m, 'the corrected line\'s task is the work this round');
  // Both settlements are recorded as they were made: the task mapping and the accepted line\'s return to the review.
  assert.match(git(wt, 'log', '-1', '--format=%B'), new RegExp(`Govkit-To: execute\\n[\\s\\S]*Govkit-Disposition: ${ids[0]}=1\\nGovkit-Disposition: ${ids[1]}=review\\n`), 'the review disposition stands beside the task mapping');
  const started = start(ctx(wt), {action: 'execute', ...P}).output;
  assert.match(started, /--tasks 1(?!,)/, 'only the corrected line\'s task reopens');
  assert.doesNotMatch(started, /--tasks 1,2\b|--tasks 2\b/, 'the accepted line reopens no task');
}));

test('delivery disposition: a mapped repair is not cleared at the delivered route by one of two repairs, a pre-round base or an incomplete result', () => {
  for (const [name, breakIt] of [
    ['one of two repairs', wt => oneRepair(wt, 1)],
    ['a fresh-looking entry with a pre-round base', (wt, pre) => oneRepair(wt, 1, {base: pre.slice(0, 9)})],
    ['an incomplete result', wt => oneRepair(wt, 1, {outcome: 'partly done'})],
  ]) inRepo(repo => {
    const {wt, pre, shown} = repairing(repo);
    assert.match(shown, /^next: execute for plan p1$/m, `${name}: the mapped repair goes to execute, not straight to review`);
    breakIt(wt, pre);
    const ledger = join(wt, 'plans/p1/ledger.md'), before = read(ledger);
    // The delivered route refuses over a repair that is still outstanding, and does not bounce to review.
    stopsWith(() => route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}), /repair|outstanding|evidence|record-missing|stale/i);
    assert.equal(read(ledger), before, `${name}: the refusal writes no delivered route`);
    assert.equal(next(ctx(wt), {name: 'p1'}).action, 'execute', `${name}: the repair stays outstanding instead of returning to review`);
  });
});

test('delivery disposition: the passing verdict refuses repair evidence read against a base before the round', () => inRepo(repo => {
  const {wt} = repairing(repo);
  bothRepairs(wt);
  const ledger = join(wt, 'plans/p1/ledger.md');
  assert.match(route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}).output, /^next: delivery-review for plan p1$/m);
  // The round's own entry, rewritten to a base taken before the correction: a pre-round entry still leaves the repair outstanding.
  const es = parseLedger(read(ledger)).entries, last = es.at(-1);
  const early = git(wt, 'rev-list', '--max-parents=0', 'HEAD').trim().slice(0, 9);
  assert.notEqual(last.header.find(h => h.key === 'base').value.slice(0, 9), early);
  writeFileSync(ledger, read(ledger).replace(last.raw, last.raw.replace(/^base: .*$/m, `base: ${early}`)));
  commit(wt, 'the repair evidence read against an older base');
  // The review itself is next, so reaching the verdict is not stopped by the stage: the gate has to refuse it.
  assert.match(start(ctx(wt), {action: 'delivery-review', ...P}).output, /delivery-review/);
  fill(join(draftsIn(wt), 'plan-ledger.delivery-review.md'), {extra: {summary: 'DELIVERY-REVIEW-MARK'}});
  stopsWith(() => route(ctx(wt), {action: 'delivery-review', ...P, route: 'passed', owner: 'test: the planner reviews it'}), /base|stale|repair|round|evidence/i);
  assert.equal(parseLedger(read(ledger)).entries.filter(e => e.header.some(h => h.key === 'kind' && h.value === 'delivery-review') && e.header.some(h => h.key === 'route' && h.value === 'passed')).length, 0, 'no passing verdict is recorded');
}));

test('delivery disposition: genuine current-round evidence completes the repair, and the next review round inherits no mapping', () => inRepo(repo => {
  const {wt, ids, shown} = repairing(repo);
  assert.match(shown, /^next: execute for plan p1$/m);
  bothRepairs(wt);
  assert.match(route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}).output, /^next: delivery-review for plan p1$/m);
  assert.doesNotThrow(() => passDeliveryReview(wt));
  assert.equal(parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.filter(e => e.header.some(h => h.key === 'kind' && h.value === 'delivery-review') && e.header.some(h => h.key === 'route' && h.value === 'passed')).length, 1, 'the passing verdict is recorded on genuine current-round evidence');
  // A later delivery review's finding is new work: the earlier round's mapping does not stand for it.
  deliveryReview(wt, ['- [open] the notes wording is still unclear · evidence: the check · touches: delivery']);
  start(ctx(wt), {action: 'planning', ...P});
  const next = finding.findingsOf(read(join(wt, 'plans/p1/ledger.md'))).filter(f => f.status === 'open').map(finding.idOf);
  assert.equal(next.length, 1);
  finding.settle(ctx(wt), {name: 'p1', ref: next[0], status: 'corrected', touches: 'delivery', why: 'the wording is plainer'});
  stopsWith(() => route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', disposition: ids.map(id => `${id}=review`)}), /no-disposition|bad-disposition/);
  stopsWith(() => route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected'}), /no-disposition/);
}));

test('delivery disposition: an unknown finding, an unknown task and a contradictory choice are refused, and nothing is written', () => inRepo(repo => {
  const wt = delivered(repo);
  deliveryReview(wt, ['- [open] the check has no timing evidence · evidence: the check · touches: delivery']);
  start(ctx(wt), {action: 'planning', ...P});
  const f = finding.findingsOf(read(join(wt, 'plans/p1/ledger.md'))).findLast(x => x.status === 'open'), id = finding.idOf(f);
  finding.settle(ctx(wt), {name: 'p1', ref: id, status: 'corrected', touches: 'delivery', why: 'the timing evidence was supplied'});
  const head = git(wt, 'rev-parse', 'HEAD');
  for (const bad of [[`99.1=review`], [`${id}=99`], [`${id}=review`, `${id}=1`]]) {
    stopsWith(() => route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', disposition: bad}), /bad-disposition|no-disposition/);
    assert.equal(git(wt, 'rev-parse', 'HEAD'), head, `${bad}: nothing is written`);
  }
}));

// ---- correction evidence guard: the one round-scoped decision, at execute delivered and at the passing verdict.
// The approved, corrected, pre-repair state is built once and copied, as `built` requires; each case breaks its own copy.
function buildApprovedRepair(repo) { return repairing(repo); }
const approvedRepair = repo => built(repo, buildApprovedRepair);
// The two repairs as committed evidence entries under the correction, without taking the delivered route: the state a route must judge.
function commitRepairs(wt, base) {
  bothRepairs(wt);
  const ledger = join(wt, 'plans/p1/ledger.md'), es = parseLedger(read(evidenceDraft(wt))).entries;
  let text = read(ledger), n = parseLedger(text).entries.at(-1).number;
  for (const e of es) {
    n += 1;
    text = appendEntry(text, e.raw.replace(/^entry: .*$/m, `entry: ${n}`).replace(/^base: .*$/m, `base: ${base.slice(0, 9)}`));
  }
  writeFileSync(ledger, text); commit(wt, 'the two repairs are recorded');
}

test('correction evidence guard: a committed pre-round entry is not genuine, and genuine evidence for one repair is not dispatched again', () => {
  // Task 2's latest committed entry predates the correction, so a genuine repair of task 1 alone cannot clear the round.
  inRepo(repo => {
    const {wt} = approvedRepair(repo);
    oneRepair(wt, 1);
    stopsWith(() => route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}), /repair-outstanding/);
    assert.equal(next(ctx(wt), {name: 'p1'}).action, 'execute', 'the repair stays outstanding');
  });
  // The reverse: genuine evidence for task 2, with task 1's committed pre-round entry still the latest. The admission does not hand task 2 again.
  inRepo(repo => {
    const {wt} = approvedRepair(repo);
    oneRepair(wt, 2);
    stopsWith(() => route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}), /repair-outstanding/);
    const started = start(ctx(wt), {action: 'execute', ...P}).output;
    assert.match(started, /--tasks 1(?!,)/, 'only the still-outstanding repair is handed');
    assert.doesNotMatch(started, /--tasks 1,2\b|--tasks 2\b/, 'the already repaired task is not dispatched again');
  });
});

test('correction evidence guard: a base forged after the repairs does not clear them at the delivered route', () => inRepo(repo => {
  const {wt} = approvedRepair(repo);
  const branch = git(wt, 'rev-parse', '--abbrev-ref', 'HEAD').trim();
  // A commit made beside the change, after the correction: a claim that names it is no parent of the evidence about to be committed.
  git(wt, 'checkout', '-q', '-b', 'elsewhere');
  git(wt, 'commit', '--allow-empty', '-q', '-m', 'a commit beside the change');
  const elsewhere = git(wt, 'rev-parse', 'HEAD').trim();
  git(wt, 'checkout', '-q', branch);
  bothRepairs(wt);
  const draft = evidenceDraft(wt), text = read(draft), es = parseLedger(text).entries;
  const one = es.find(e => e.header.some(h => h.key === 'task' && h.value === '1'));
  assert.ok(one, 'the repair entry of task 1 is in the draft');
  writeFileSync(draft, text.replace(one.raw, one.raw.replace(/^base: .*$/m, `base: ${elsewhere.slice(0, 9)}`)));
  const head = git(wt, 'rev-parse', 'HEAD');
  stopsWith(() => route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}), /evidence|base|repair|stale/i);
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head, 'the refused route writes nothing');
}));

test('correction evidence guard: an earlier valid-looking entry replaced by an incomplete result still refuses a passing verdict', () => inRepo(repo => {
  const {wt} = approvedRepair(repo);
  bothRepairs(wt);
  assert.match(route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}).output, /^next: delivery-review for plan p1$/m, 'both genuine repairs reach the review');
  const ledger = join(wt, 'plans/p1/ledger.md'), text = read(ledger);
  const es = parseLedger(text).entries, one = es.findLast(e => e.header.some(h => h.key === 'task' && h.value === '1'));
  // A later result for the same task, incomplete: the earlier done entry may not stand for it.
  writeFileSync(ledger, appendEntry(text, one.raw.replace(/^entry: .*$/m, `entry: ${es.at(-1).number + 1}`).replace(/^outcome: .*$/m, 'outcome: partly done')));
  commit(wt, 'a later incomplete result');
  start(ctx(wt), {action: 'delivery-review', ...P});
  fill(join(draftsIn(wt), 'plan-ledger.delivery-review.md'), {extra: {summary: 'DELIVERY-REVIEW-MARK'}});
  stopsWith(() => route(ctx(wt), {action: 'delivery-review', ...P, route: 'passed', owner: 'test: the planner reviews it'}), /repair|outstanding|incomplete|evidence/i);
  assert.equal(parseLedger(read(ledger)).entries.filter(e => e.header.some(h => h.key === 'kind' && h.value === 'delivery-review') && e.header.some(h => h.key === 'route' && h.value === 'passed')).length, 0, 'no passing verdict is recorded');
}));

// ---- the deliberately red baseline (plan delivery-check-coordination, task 8): a test-only red observation, kept with its
// original terms and provenance, stands after later implementation and a plan-only re-review while a current check proves the
// final behaviour; forged, changed or non-test evidence is still refused.
function buildRedBaseline(repo, {breakHow = null} = {}) {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: RATED()}), c = ctx(wt), plan = join(wt, 'plans/p1/plan.md'), ledger = join(wt, 'plans/p1/ledger.md');
  independentReview(wt); passPlanReview(wt);
  // The test alone comes first, and it fails as expected: that deliberate red observation is what the evidence records.
  writeFileSync(join(wt, 'red.test.mjs'), '// the test of the behaviour the task adds\n');
  start(c, {action: 'execute', ...P});
  const file = join(draftsIn(wt), 'plan-ledger.evidence.md');
  fill(file, {extra: {summary: 'RED-BASELINE-MARK', outcome: 'done', task: '1'}});
  writeFileSync(file, readFileSync(file, 'utf8').replace(/(## Proof observed\n)[^\n]*/,
    '$1- the test `red.test.mjs` failed as expected before the implementation: exit 1 · a deliberate red baseline, test only'));
  route(c, {action: 'execute', ...P, route: 'delivered'});
  // The implementation follows, outside the baseline's own commit.
  writeFileSync(join(wt, 'search.txt'), 'DELIVERED-FILE\n'); commit(wt, 'the implementation');
  // A plan-only revision after it: a raised rating and its review, then a correction that commits the plan alone.
  level(c, {name: 'p1', words: ['reach', 'high'], why: 'a later fact'});
  passPlanReview(wt);
  start(c, {action: 'planning', ...P});
  writeFileSync(plan, readFileSync(plan, 'utf8').replace('none, because no user-facing text changes.', 'none, because nothing user-facing changes.'));
  route(c, {action: 'planning', ...P, route: 'corrected'});
  if (breakHow === 'invalid') {
    const text = read(ledger), ev = parseLedger(text).entries.findLast(e => e.header.some(h => h.key === 'kind' && h.value === 'evidence'));
    writeFileSync(ledger, text.replace(ev.raw, ev.raw.replace(/^authority: .*$/m, 'authority: the worker says it passed')));
    commit(wt, 'evidence asserted without provenance');
  }
  return wt;
}
test('coordination: red baseline — a genuine deliberate red, test-only baseline survives a narrow re-review, with the current check proving the final behaviour', () => inRepo(repo => {
  const wt = buildRedBaseline(repo);
  assert.doesNotThrow(() => passDeliveryReview(wt), 'the red baseline stands, and the current evidence proves the final behaviour');
}));
test('coordination: red baseline — forged evidence is still refused after the narrow re-review', () => inRepo(repo => {
  const wt = buildRedBaseline(repo, {breakHow: 'invalid'});
  stopsWith(() => passDeliveryReview(wt), /evidence-authority|evidence-stale|evidence-unverified/);
}));
