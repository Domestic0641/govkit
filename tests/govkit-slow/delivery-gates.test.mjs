import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';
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
import {appendEntry} from '../../govkit/bin/lib/records.mjs';
import {parseLedger, SEP} from '../../govkit/bin/lib/records-core.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {RESEARCH_FILE} from '../../govkit/bin/lib/paths.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {freshDecision, deliveryCorrections, parseDeclaration, dispositionLine, stateOfVerdicts, currentResult, repairTasksFromPlan, pendingSelection, correctedTasks, entrySound, currentDeliveryReview, draftEvidenceEntries, draftOutcomes, repairEvidence, repairNamedTasks, repairEntryGenuine} from '../../govkit/bin/lib/deliver-core.mjs';
import {preflightBlockers} from '../../govkit/bin/lib/complete-core.mjs';
import {evaluateGates} from '../../govkit/bin/lib/gates-core.mjs';
import {loadGatesConfig} from '../../govkit/bin/lib/gates-config.mjs';
import {INPUT_VERSION} from '../../govkit/bin/lib/verification-inputs.mjs';
import {keyOf as inputKey, resultDigest} from '../../govkit/bin/lib/verification-run.mjs';
import {git, inRepo, ctx, seed, approveIntent, PLAN, read, fill, route, built} from '../govkit/fixtures.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {openAndPlan, passPlanReview, execute, passDeliveryReview, draftsIn} from '../govkit/flow.mjs';
import {fake, packetOf, cleanup as handCleanup, ctx as hostCtx} from '../govkit/hand-shared.mjs';
import {reviewed, commitOnMain, hv, cleanup as completeCleanup} from '../govkit/complete-shared.mjs';

after(() => { handCleanup(); completeCleanup(); });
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
function buildWithResearch(repo) {
  seed(repo); approveIntent(repo);
  const plan = PLAN().replace('- none needed, because nothing is unknown.', '- #1: first trial\n  also uses #2\n- #3: later trial');
  commitRecords({repo, files: [{path: RESEARCH_FILE, content: '# Research' + SEP + researchMarks.map((mark, i) =>
    entry(i + 1, `## Report\n\n${mark}`, {kind: 'report', route: 'returned'}).replace('record: plan-ledger', 'record: research')).join(SEP) + '\n'}], message: 'synthetic research reports'});
  return openAndPlan(repo, {plan});
}
const withResearch = repo => built(repo, buildWithResearch);
// Research cited, the plan reviewed and the task executed: built once and copied for the repeat-review packet case.
function buildDeliveredWithResearch(repo) {
  const wt = buildWithResearch(repo);
  passPlanReview(wt); execute(wt);
  return wt;
}
const deliveredWithResearch = repo => built(repo, buildDeliveredWithResearch);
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

test('packet: a repeat delivery packet locates the earlier review, its evidence, and cited research via records:research.md', () => inRepo(repo => {
  const wt = deliveredWithResearch(repo);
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
  assert.ok(p.includes('records:research.md'), 'the bounded packet locates cited research via records:research.md');
}));

// ---- correction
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
  const helpers = {keyOf: inputKey, digest: resultDigest};
  const current = currentResult(rec, {inputs, request}, helpers);
  assert.deepEqual([current.state, current.verdicts], ['passed', {project: 'passed', tasks: {1: 'passed'}}]);
  assert.equal(currentResult({...rec, digest: 'forged'}, {inputs, request}, helpers), null);
  assert.equal(currentResult({...rec, state: 'running'}, {inputs, request}, helpers), null);
  assert.equal(currentResult({...rec, request: {...request, limit: 60}}, {inputs, request}, helpers), null);
  assert.equal(currentResult(rec, {inputs: {...inputs, proofs: {1: 'e'.repeat(64)}}, request}, helpers), null);
});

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

test('pure: correction count only a recorded answer at the stop resets the attempt count', () => {
  const answered = ledgerOf([
    entry(1, '## Findings\n\n- [open] bad', {kind: 'delivery-review', route: 'findings'}),
    entry(2, '', {kind: 'evidence', route: 'delivered'}),
    entry(3, '## Rounds answered\n\n- entry 1\n\n## Report\n\nThe owner said: change the approach.', {kind: 'owner-answer', route: 'not accepted'}),
    entry(4, '## Findings\n\n- [open] still bad', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.equal(finding.roundsSince(answered).count, 1, 'an answer to the stop restarts the current count');
  const notAnAnswer = ledgerOf([
    entry(1, '## Findings\n\n- [open] bad', {kind: 'delivery-review', route: 'findings'}),
    entry(2, '', {kind: 'evidence', route: 'delivered'}),
    entry(3, '## Report\n\nThe owner said: nice work, carry on.', {kind: 'owner-answer', route: 'not accepted'}),
    entry(4, '## Findings\n\n- [open] still bad', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.equal(finding.roundsSince(notAnAnswer).count, 2, 'words recorded for another reason do not reset');
});

test('pure: correction count reaches the stop from the recorded entries, and the history survives an answer', () => {
  assert.equal(STOP_AT, 2);
  const rounds = ledgerOf([
    entry(1, '## Findings\n\n- [open] bad one', {kind: 'delivery-review', route: 'findings'}),
    entry(2, '## Findings\n\n- [open] bad one · recurred', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.deepEqual(finding.roundsSince(rounds), {count: 2, entries: [1, 2]}, 'two rounds are read from the same entries');
  // The owner's answer starts the count again and keeps the earlier entries in the ledger for the history.
  const answered = parseLedger(rounds).entries.length;
  const after = ledgerOf([
    ...rounds.split(SEP).slice(1).map(piece => piece.trim()).filter(Boolean),
    entry(answered + 1, '## Rounds answered\n\n- entry 1\n- entry 2\n\n## Report\n\nChange the approach.', {kind: 'owner-answer', route: 'delivery corrected'}),
    entry(answered + 2, '## Findings\n\n- [open] still bad', {kind: 'delivery-review', route: 'findings'}),
  ]);
  assert.equal(parseLedger(after).entries.length, 4, 'the earlier rounds are kept');
  assert.deepEqual(finding.roundsSince(after), {count: 1, entries: [4]}, 'no separate counter: the count is read from the recorded attempts and answers');
});

// ---- preflight (pure decision)
test('pure: preflight blockers are decided from plain plan, evidence and merge facts', () => {
  const plan = parsePlan(PLAN());
  let res = preflightBlockers({name: 'p1', plan, tip: 'abc1234'});
  assert.deepEqual([res.ok, res.blockers.map(b => b.code).sort()], [false, ['approval', 'evidence']]);
  res = preflightBlockers({name: 'p1', plan, tip: 'abc1234', es: [{header: [{key: 'kind', value: 'approval'}]}],
    got: {items: {}, notWanted: ['the item b is not on the records branch'], stale: ['the item a is stale: changed on main']},
    changes: [{capability: 'notes', problems: ['already exists R1']}], preview: {ok: false, code: 'merge-conflict', detail: ['search.txt']}});
  const codes = res.blockers.map(b => b.code).sort();
  assert.deepEqual([res.ok, codes], [false, ['duplicate', 'evidence', 'item-not-wanted', 'item-stale', 'merge-conflict']]);
  assert.match(res.blockers.find(b => b.code === 'merge-conflict').detail, /conflicts in search\.txt/);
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

// ---- verdict
const stopsWith = (fn, re) => assert.throws(fn, e => e instanceof Refusal && (!re || re.test(e.message)), 'the route stops');

test('verdict: current, complete evidence passes at the delivery route', () => inRepo(repo => {
  const wt = delivered(repo);
  assert.doesNotThrow(() => passDeliveryReview(wt));
  const passed = parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.findLast(e => e.header.some(h => h.key === 'route' && h.value === 'passed'));
  assert.ok(passed, 'the delivery review is recorded as passed');
}));

test('verdict: missing or incomplete evidence stops the pass', () => {
  for (const how of ['missing']) inRepo(repo => {
    const wt = delivered(repo, {evidence: how});
    stopsWith(() => passDeliveryReview(wt), /proof|evidence|verif|outcome/i);
  });
});

test('verdict: evidence read against an older base, or asserted without provenance, stops the pass', () => {
  for (const how of ['stale']) inRepo(repo => {
    const wt = delivered(repo, {evidence: how});
    stopsWith(() => passDeliveryReview(wt), /base|stale|authority|provenance|evidence/i);
  });
});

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
  for (const [o, why] of [[{after: 'forged'}, /\bevidence-stale\b/], [{after: 'code'}, /\bevidence-stale\b/]]) inRepo(repo => {
    const wt = revised(repo, o);
    stopsWith(() => passDeliveryReview(wt), why);
  });
});

// ---- case-replay
const fail = ['- [open] the proofs of tasks 1 and 2 fail the same way · cause: proof-capture · evidence: the check · touches: tasks', '- [open] the second proof also misses its file · cause: proof-capture · evidence: the check · touches: tasks'];
const slow = '- [open] the whole run is over its figure · cause: timing · evidence: the check · touches: delivery';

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
test('pure: disposition helpers decide named repairs and pending tasks from plain entries', () => {
  const pinned = {map: new Map([[1, {tasks: [1, 2]}]])};
  assert.deepEqual(repairTasksFromPlan(pinned, TWO_PLAN), [1, 2]);
  assert.deepEqual(repairTasksFromPlan(pinned, PLAN()), [1], 'a plan task the correction did not name is left alone');
  assert.deepEqual(repairTasksFromPlan(null, TWO_PLAN), []);
  const review = {header: [{key: 'kind', value: 'delivery-review'}]};
  const evidenceOf = task => ({header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: String(task)}]});
  assert.deepEqual(correctedTasks([evidenceOf(1), review]), null, 'no evidence after the newest delivery review');
  assert.deepEqual(correctedTasks([review, evidenceOf(1)]), [1]);
  const ev = (task, outcome) => ({header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: String(task)}, {key: 'outcome', value: outcome}]});
  assert.deepEqual(pendingSelection({tasks: [{n: 1}, {n: 2}], delivered: new Map([[1, 0], [2, 0]]), entries: [ev(1, 'done'), ev(2, 'partly done')]}).map(t => t.n), [2]);
  assert.equal(entrySound({header: [{key: 'authority', value: 'yes'}], body: '## Proof observed\n- the test passed'}), true);
  assert.equal(entrySound({header: [{key: 'authority', value: 'yes'}], body: '## Proof observed\nnot verified: nothing ran'}), false);
  assert.equal(entrySound({header: [{key: 'authority', value: 'the worker says it passed'}], body: '## Proof observed\n- the test passed'}), false);
});

test('pure: draft evidence, named repairs and genuine entries are decided from plain entries', () => {
  const h = o => Object.entries(o).map(([key, value]) => ({key, value}));
  const ev = (task, outcome, extra = {}) => ({number: Number(task),
    header: h({kind: 'evidence', task: String(task), outcome, summary: `task ${task}`, worker: 'w1', authority: 'yes', ...extra}),
    body: '## Proof observed\n- the test passed\n'});
  const ledger = ledgerOf([entry(1, '## Findings\n\n- [open] bad', {kind: 'delivery-review', route: 'findings'})]);
  assert.equal(hv(currentDeliveryReview(ledger), 'kind'), 'delivery-review');
  const draftedText = '# Plan ledger: p1' + SEP + [
    'entry: 1\nkind: evidence\nrecord: plan-ledger\naction: execute\nroute: delivered\ndate: 2026-12-12\nsession: s1\nauthority: yes\nbase: b\nsummary: task 1\noutcome: done\n\n## Proof observed\n- ran',
    'entry: 2\nkind: evidence\nrecord: plan-ledger\naction: execute\nroute: delivered\ndate: 2026-12-12\nsession: s1\nauthority: yes\nbase: b\nsummary: \n\n## Proof observed\n- empty template',
  ].join(SEP) + '\n';
  assert.equal(draftEvidenceEntries(draftedText).length, 1);
  const outcomes = draftOutcomes([ev(1, 'done'), ev(2, 'partly done')]);
  assert.equal(outcomes.latest.size, 2);
  assert.deepEqual([...outcomes.done], [1]);
  assert.equal(repairEvidence({text: ledger, extra: [ev(1, 'done')]}).length, 1);
  assert.equal(repairEvidence({text: ledger, extra: [ev(1, 'done')]})[0].drafted, true);
  assert.deepEqual(repairNamedTasks({map: new Map([[1, {tasks: [2, 1]}], [2, {tasks: [2]}]])}), [1, 2]);
  const base = {task: '1', e: ev(1, 'done'), at: 'a1', addedAt: 'a0', head: 'h', pinnedCommit: 'p',
    holds: () => true, termsHold: () => true, holdsNow: () => true};
  assert.equal(repairEntryGenuine(base), true);
  assert.equal(repairEntryGenuine({...base, e: ev(1, 'partly done')}), false);
  assert.equal(repairEntryGenuine({...base, holds: () => false}), false);
  assert.equal(repairEntryGenuine({...base, e: ev(1, 'done', {authority: 'the worker says it passed'})}), false);
  assert.equal(repairEntryGenuine({...base, e: {...ev(1, 'done'), body: '## Proof observed\nnot verified'}}), false);
});

// Two delivery findings, each settled as delivery and mapped to its own task; returns the two finding ids and the commit before the correction.
function buildRepairing(repo) {
  const wt = buildDeliveredTwo(repo), ledger = join(wt, 'plans/p1/ledger.md');
  deliveryReview(wt, ['- [open] the search fix was never made · evidence: the check · touches: delivery',
    '- [open] the notes fix was never made · evidence: the check · touches: delivery']);
  start(ctx(wt), {action: 'planning', ...P});
  const ids = finding.findingsOf(read(ledger)).filter(f => f.status === 'open').map(finding.idOf);
  assert.equal(ids.length, 2);
  for (const id of ids) finding.settle(ctx(wt), {name: 'p1', ref: id, status: 'corrected', touches: 'delivery', why: 'the mapped repair was not made'});
  const planFile = join(wt, 'plans/p1/plan.md');
  writeFileSync(planFile, `${read(planFile).trimEnd()}\n\n### 3. Remediate delivery findings\n\nRealizes: Delivery findings resolved\n\nWrite: \`README.md\`\n\n- 3.1 Fix both delivery findings\nProof: \`test -f README.md\` shows both delivery findings are fixed\nWhere: a worker\nProfile: executor: a mechanical edit a command proves\n`);
  const pre = git(wt, 'rev-parse', 'HEAD').trim();
  const shown = route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', disposition: [`${ids[0]}=3`, `${ids[1]}=3`]}).output;
  return {wt, ids, pre, shown};
}
const repairing = repo => built(repo, buildRepairing);
// An evidence entry for one task as a worker would leave it, with its base and outcome as the case breaks them.
function oneRepair(wt, task, {base = null, outcome = 'done'} = {}) {
  start(ctx(wt), {action: 'execute', ...P});
  const f = evidenceDraft(wt);
  fill(f, {extra: {summary: `REPAIR-${task}`, outcome, task: String(task), worker: 'w1 · test'}});
  writeFileSync(f, read(f).replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  if (base) writeFileSync(f, read(f).replace(/^base: .*$/m, `base: ${base}`));
}
const bothRepairs = wt => oneRepair(wt, 3);

test('delivery disposition: a mapped repair is not cleared at the delivered route by an unmapped task, a pre-round base or an incomplete result', () => {
  for (const [name, breakIt] of [
    ['an unmapped task instead of remediation task 3', wt => oneRepair(wt, 1)],
    ['a fresh-looking entry with a pre-round base', (wt, pre) => oneRepair(wt, 3, {base: pre.slice(0, 9)})],
    ['an incomplete result', wt => oneRepair(wt, 3, {outcome: 'partly done'})],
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
  stopsWith(() => route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', owner: 'carry on', disposition: ids.map(id => `${id}=review`)}), /no-disposition|bad-disposition/);
  stopsWith(() => route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', owner: 'carry on'}), /no-disposition/);
}));

// ---- correction evidence guard: the one round-scoped decision, at execute delivered and at the passing verdict.
// The approved, corrected, pre-repair state is built once and copied, as `built` requires; each case breaks its own copy.
const approvedRepair = repairing;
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
    assert.match(started, /govkit loop start p1/, 'the still-outstanding repair is dispatched through the unified loop');
    assert.match(started, /task 3, handed to its own worker/, 'only the still-outstanding repair is handed');
    assert.doesNotMatch(started, /task 2, handed to its own worker/, 'the already repaired task is not dispatched again');
  });
});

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

test('Gate 6/7 affirmative proof and mechanical floors from trusted gates config', () => inRepo(repo => {
  const loaded = loadGatesConfig(repo, {kitRoot: join(process.cwd(), 'govkit')});
  const base = {
    files: ['search.txt'],
    fileCount: 1,
    taskCount: 1,
    diffLines: 10,
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
    verify: 'command',
    capabilityDeltas: [],
    sections: ['intent', 'plan.meaning', 'plan.tasks', 'delivery'],
    records: {changeArtifact: true, planReview: true, planApproval: true, ownerApprovalForProtected: true},
    policyDigest: loaded.digest,
    priorPolicyDigest: loaded.digest,
    reusedProofs: true,
    allowedEdits: [{file: 'search.txt', withinScope: true, excludedEdit: false}],
    projectCheck: {status: 'passed'},
    taskProofs: [{task: 1, status: 'passed'}],
    scenarios: [{id: 's1', proofStatus: 'passed', task: 1}],
  };
  const pass = evaluateGates(base, loaded.config);
  assert.equal(pass.byGate[6].status, 'pass');
  assert.equal(pass.byGate[7].mode, 'auto-merge');
  assert.equal(pass.byGate[7].status, 'pass');

  for (const badStatus of ['missing', 'stale', 'human-only']) {
    const fail = evaluateGates({...base, scenarios: [{id: 's1', proofStatus: badStatus, task: 1}]}, loaded.config);
    assert.equal(fail.byGate[6].status, 'fail');
    assert.equal(fail.byGate[7].status, 'fail');
  }
  const reachFloor = evaluateGates({...base, ratings: {risk: 'low', openness: 'low', reach: 'middle'}}, loaded.config);
  assert.equal(reachFloor.byGate[7].mode, 'owner-accept');
  assert.equal(reachFloor.byGate[7].status, 'fail');

  const protectedFloor = evaluateGates({...base, files: ['govkit/bin/lib/complete.mjs']}, loaded.config);
  assert.equal(protectedFloor.protectedSurface.protected, true);
  assert.equal(protectedFloor.byGate[7].mode, 'owner-accept');
  assert.equal(protectedFloor.byGate[7].status, 'fail');
}));
test('a previous review cannot bypass current gate failures', () => {
  const cfg = readGatesConfigFromText(readFileSync(join(process.cwd(), 'govkit', 'config', 'gates.yaml'), 'utf8')).config;
  const result = freshDecision({name: 'p1', plan: parsePlan(PLAN()), dc: {verdicts: {project: 'failed', tasks: {1: 'stale'}}}, current: true, was: {number: 1}, since: 'abcdef123', moved: 1, lines: 10, gatesConfig: cfg});
  assert.equal(result.mode, 'isolated');
  assert.equal(result.gates.byGate[6].status, 'fail');
});

test('missing or stale proofs refuse Gate 6/7 and escalate freshDecision', () => {
  const cfg = readGatesConfigFromText(readFileSync(join(process.cwd(), 'govkit', 'config', 'gates.yaml'), 'utf8')).config;
  const missing = freshDecision({
    name: 'p1',
    plan: parsePlan(PLAN()),
    dc: {verdicts: {project: 'missing', tasks: {1: 'missing'}}},
    current: true,
    was: {number: 1},
    since: 'abcdef123',
    moved: 1,
    lines: 10,
    gatesConfig: cfg,
  });
  assert.equal(missing.mode, 'isolated');
  assert.equal(missing.gates.byGate[6].status, 'fail');
  assert.equal(missing.gates.byGate[7].status, 'fail');

  const stale = freshDecision({
    name: 'p1',
    plan: parsePlan(PLAN()),
    dc: {verdicts: {project: 'passed', tasks: {1: 'stale'}}},
    current: true,
    was: {number: 1},
    since: 'abcdef123',
    moved: 1,
    lines: 10,
    gatesConfig: cfg,
  });
  assert.equal(stale.mode, 'isolated');
  assert.equal(stale.gates.byGate[6].status, 'fail');
  assert.equal(stale.gates.byGate[7].status, 'fail');
  assert.ok(stale.gates.byGate[7].reasons.includes('stale-proof-veto'));
});

test('execution stop counts anew after passing a task and still requires an answer after two retries', () => {
  const ev = (n, task, route, outcome, summary) => entry(n, '', {kind: 'evidence', route}).replace('summary:', `task: ${task}\noutcome: ${outcome}\nsummary:`).replace(/^summary:.*$/m, `summary: ${summary}`);
  const es = [ev(1, 1, 'blocked', 'blocked', 'a'), ev(2, 1, 'blocked', 'blocked', 'b'), ev(3, 1, 'pending', 'done', 'pass'), ev(4, 2, 'blocked', 'blocked', 'c')];
  assert.equal(finding.roundsSince(ledgerOf(es)).count, 1);
  es.push(ev(5, 2, 'blocked', 'blocked', 'd'));
  assert.equal(finding.roundsSince(ledgerOf(es)).count, STOP_AT);
  es.push(entry(6, '## Rounds answered\n\n- entry 4\n- entry 5', {kind: 'owner-answer', route: 'corrected'}), ev(7, 2, 'blocked', 'blocked', 'e'));
  assert.equal(finding.roundsSince(ledgerOf(es)).count, 1);
});

// ---- Smoke: the plan's `## Smoke` declaration against the trusted smoke paths, as Gate 6 of `advance` judges it.
const SMOKE_CMD = 'test -f bin/tool.mjs';
const smokePlan = (smoke, write = 'bin/tool.mjs') => parsePlan(`# Plan: p1\n\nItems: alpha\nRisk: low: small\nOpenness: low: one way\nReach: low: one file\n\n## Meaning\n\nA thing.\n\n${smoke === null ? '' : `## Smoke\n\n${smoke}\n\n`}## Tasks\n\n### 1. T\n\nRealizes: Notes can be searched\nWrite: \`${write}\`\nRead: \`README.md\`\nVerify: command\n- 1.1 \`${write}\`: change\nProof: \`${SMOKE_CMD}\` passes\nWhere: here: the tool entry\n`);
const SMOKE_OK = `\`${SMOKE_CMD}\` (Task 1) runs the real tool file`;
const TRUSTED = {paths: ['bin/', 'cli/'], weaker: []};
const smokeFresh = (plan, {file = 'bin/tool.mjs', verdict = 'passed', trusted = TRUSTED, es = [], dc = {}} = {}) => {
  const cfg = readGatesConfigFromText(readFileSync(join(process.cwd(), 'govkit', 'config', 'gates.yaml'), 'utf8')).config;
  return freshDecision({name: 'p1', plan, es, dc: {flags: [], verdicts: {project: 'passed', tasks: {1: verdict}}, inputs: {proofs: {1: 'a'.repeat(64)}}, ...dc}, current: true, lines: 5, fileCount: 1, files: [file], gatesConfig: cfg, smokeTrusted: trusted});
};

const reviewEntry = proofId => ({header: [{key: 'kind', value: 'delivery-review'}, {key: 'route', value: 'passed'}], body: `## Mechanical check\n- Checked on: code ${'a'.repeat(40)} · default branch main · project check passed\n- Inputs: version ${INPUT_VERSION} · project ${'b'.repeat(64)} · proof 1 ${proofId.repeat(64).slice(0, 64)}\n- Verdicts: project passed; task 1 passed\n`});

test('smoke cannot be bypassed on a reused check or a no-review route', () => {
  // The route that would need no review (low rating, in-context, clean check): an applicable CLI change is still reviewed, an undeclared one is isolated.
  assert.equal(smokeFresh(smokePlan(null, 'docs/a.md'), {file: 'docs/a.md'}).none, true);
  for (const dc of [{}, {reused: true}]) {
    const undeclared = smokeFresh(smokePlan(null), {dc});
    assert.equal(undeclared.mode, 'isolated');
    assert.ok(undeclared.gates.byGate[6].reasons.includes('smoke:undeclared'));
    const exempt = smokeFresh(smokePlan('not applicable: reused clean check'), {dc});
    assert.ok(exempt.gates.byGate[6].reasons.includes('smoke:unjustified-exemption'));
    const declared = smokeFresh(smokePlan(SMOKE_OK), {dc});
    assert.notEqual(declared.mode, 'none');
    assert.equal(declared.none, undefined);
    assert.equal(declared.gates.byGate[6].reviewerMode, 'same-context');
  }
  // A reused result that is not the current proof is refused, never read as a pass.
  assert.ok(smokeFresh(smokePlan(SMOKE_OK), {verdict: 'stale', dc: {reused: true}}).gates.byGate[6].reasons.includes('smoke:stale-proof'));
});

test('smoke: a review that read another binding of the smoke proof is invalidated; the same binding is reusable', () => {
  const same = smokeFresh(smokePlan(SMOKE_OK), {es: [reviewEntry('a')]});
  assert.equal(same.gates.byGate[6].smoke.reviewReusable, true);
  assert.deepEqual(same.gates.byGate[6].reasons, []);
  const moved = smokeFresh(smokePlan(SMOKE_OK), {es: [reviewEntry('c')]});
  assert.equal(moved.gates.byGate[6].smoke.reviewReusable, false);
  assert.ok(moved.gates.byGate[6].reasons.includes('smoke:binding-changed:prior-review-invalidated'));
  assert.equal(moved.mode, 'isolated');
});
