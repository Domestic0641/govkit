// What the delivery check decides without a repository (deliver-core.mjs, proof-results.mjs, test-times.mjs).
// The check through a real repository is in tests/feature/delivery-results.test.mjs.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {formatFailureInventory, commandsFor} from '../../govkit/bin/lib/proof-results.mjs';
import * as times from '../../govkit/bin/lib/test-times.mjs';
import {chooseProof, stateOfVerdicts, standingReviews, correctedTasks, proofsByTask, taskVerdicts, mechanicalCheck, recordedCheck, recordedLines, timingTexts, sameInputs, staleRefreshTasks} from '../../govkit/bin/lib/deliver-core.mjs';
import {projectResult} from '../../govkit/bin/lib/delivery-report-core.mjs';
import {deliveryReviewDue} from '../../govkit/bin/lib/plan-state-core.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';

// Shortened from Node 22 reporter output: the TAP and the spec form of one failure.
const TAP = `TAP version 13
# Subtest: case 1
not ok 1 - case 1
  ---
  location: '/candidate/tests/a.test.mjs:3:1'
  error: 'boom'
  ...
1..1
# fail 1
`;
const SPEC = `✖ case 1 (1.495928ms)
ℹ tests 1
ℹ fail 1

✖ failing tests:

test at tests/a.test.mjs:3:1
✖ case 1 (1.495928ms)
  AssertionError [ERR_ASSERTION]: boom
`;

test('result: a failed run is shown by its exit, its failing tests and its last lines', () => {
  for (const sample of [TAP, SPEC]) {
    const text = formatFailureInventory(sample, {exit: 1});
    assert.match(text, /^Exit: 1/);
    assert.match(text, /case 1\b/);
    assert.match(text, /boom/);
  }
  assert.match(formatFailureInventory('TAP version 13\nok 1 - ok\n', {exit: 0, truncated: true}), /Truncated output/);
  assert.match(formatFailureInventory('something went wrong\n', {exit: 1}), /something went wrong/);
  assert.match(formatFailureInventory('TAP version 13\nnot ok 1 - lone failure\n', {exit: 1}), /not ok 1 - lone failure/);
});

test('result: quoted non-command text is an observation and is never run', () => {
  const commands = commandsFor('The worker observed the text `touch /tmp/quoted-text-ran`.');
  assert.deepEqual(commands, []);
  assert.deepEqual(chooseProof({commands}), {kind: 'observation'});
});

test('result: the run\'s state is the worst of its verdicts', () => {
  const state = (project, ...tasks) => stateOfVerdicts({project, tasks: {...tasks}}, true);
  assert.equal(state('passed', 'passed', 'observation'), 'passed');
  assert.equal(state('passed', 'failed'), 'failed');
  assert.equal(state('failed', 'passed'), 'failed');
  assert.equal(state('passed', 'failed', 'timed out'), 'timed out');
  assert.equal(state('not run', 'passed'), 'failed', 'a project check that should have run');
});

test('timing: measured warnings with the same cause are grouped with every measurement', () => {
  const what = 'proof `slow-proof` of task 1';
  const warnings = times.groupWarnings([
    {what, expected: 1, seconds: 380, tests: 2},
    {what, expected: 1, seconds: 390, tests: 2},
  ]);
  assert.equal(warnings.length, 1);
  assert.deepEqual(warnings[0].measurements.map(m => m.seconds), [380, 390]);
  assert.equal(times.warningLine(warnings[0]), `${what} took 380 s and 390 s (expected 1 s)`);
});

test('V9: only a delivery review filed after the first independent plan review is one to build on', () => {
  const ledger = (...kinds) => parseLedger(`# L\n\n---\n\n${kinds.map((k, i) => `entry: ${i + 1}\nkind: ${k}\ntask: 1\nbase: abc\nreviewer: independent · m\nroute: findings\n\n## Findings\n- [corrected] result: a.mjs:1 bad · instead: fix · why: fixed · elsewhere: b.mjs\n`).join('\n---\n\n')}`).entries;
  const numbers = es => standingReviews(es).map(e => e.number);
  const text = '# Intent\n\n## Purpose\nA.\n\n## Not included\nNone.\n\n## Ratings\n- Risk: low\n- Openness: low\n- Reach: low\n\n## Capability deltas\nNone.\n';
  const due = es => deliveryReviewDue({ledger: es, text, thenText: text});
  const before = ledger('delivery-review', 'plan-review', 'evidence');
  assert.deepEqual(numbers(before), []);
  assert.equal(correctedTasks(before), null);
  assert.equal(due(before), 'first');
  const after = ledger('delivery-review', 'plan-review', 'delivery-review', 'evidence');
  assert.deepEqual(numbers(after), [3]);
  assert.deepEqual(correctedTasks(after), [1]);
  assert.equal(due(after), 'check');
  const none = ledger('delivery-review', 'evidence');
  assert.deepEqual(numbers(none), [1]);
  assert.deepEqual(correctedTasks(none), [1]);
  assert.equal(due(none), 'check');
});

test('V1: a task verdict needs every command passed, and worse results win in any order', () => {
  const verdict = (...vs) => taskVerdicts(vs.map(v => ({task: 1, verdict: v})))[1];
  assert.equal(verdict('passed', 'passed'), 'passed');
  assert.equal(verdict('failed', 'passed'), 'failed');
  assert.equal(verdict('passed', 'failed'), 'failed');
  assert.equal(verdict('failed', 'timed out'), 'timed out');
  assert.equal(verdict('timed out', 'failed'), 'timed out');
  assert.equal(verdict('unknown', 'passed'), 'unknown');
  assert.equal(verdict('passed', 'unknown'), 'unknown');
  assert.equal(verdict('unknown', 'failed'), 'failed');
  assert.equal(verdict('failed', 'unknown'), 'failed');
  assert.equal(verdict('observation', 'timed out'), 'timed out');
  assert.equal(verdict('observation', 'failed'), 'failed');
  assert.equal(verdict('observation', 'unknown'), 'unknown');
  assert.equal(verdict('observation'), 'observation');
  assert.equal(verdict('observation', 'passed'), 'passed');
});

test('V2: proofsByTask judges recorded exits against expected exit, including expected output and slow passes', () => {
  const one = line => proofsByTask(line, new Map([[1, 'aaaaaaaaaaaa']])).get(1).results[0];
  assert.deepEqual(
    [one('- task 1 · `cmd` · exit 3 · 0.1 s · expected exit 3').exit, one('- task 1 · `cmd` · exit 3 · 0.1 s · expected exit 3').verdict],
    [3, 'passed'],
  );
  const okOut = one('- task 1 · `cmd` · exit 3 · 0.1 s · expected exit 3 · expected `ok`\n    ok');
  assert.deepEqual([okOut.exit, okOut.expectedExit, okOut.expected, okOut.verdict], [3, 3, 'ok', 'passed']);
  const badExit = one('- task 1 · `cmd` · exit 4 · 0.1 s · expected exit 3');
  assert.deepEqual([badExit.exit, badExit.expectedExit, badExit.verdict], [4, 3, 'failed']);
  const badOut = one('- task 1 · `cmd` · exit 4 · 0.1 s · expected exit 3 · expected `ok`\n    ok');
  assert.deepEqual([badOut.exit, badOut.expectedExit, badOut.expected, badOut.verdict], [4, 3, 'ok', 'failed']);
  const slow = one('- task 1 · `cmd` · passed · 1.5 s (expected 0.1 s) · expected exit 3');
  assert.deepEqual([slow.exit, slow.expectedExit, slow.verdict], [3, 3, 'passed']);
  const slowOut = one('- task 1 · `cmd` · passed · 1.5 s (expected 0.1 s) · expected exit 3 · expected `ok`\n    ok');
  assert.deepEqual([slowOut.exit, slowOut.expectedExit, slowOut.expected, slowOut.verdict], [3, 3, 'ok', 'passed']);
  assert.equal(one('- task 1 · `cmd` · exit 0 · 0.1 s').verdict, 'passed');
  assert.equal(one('- task 1 · `cmd` · exit 1 · 0.1 s').verdict, 'failed');
});

test('V2: check inputs round-trip fixes, differ when fixes change, and omit fixes when none', () => {
  const proj = 'a'.repeat(64), f1 = 'b'.repeat(64), f2 = 'c'.repeat(64), code = 'd'.repeat(40);
  const without = {version: 1, project: proj, proofs: {}};
  const mechNo = mechanicalCheck({inputs: without, code, onto: 'main', state: 'passed'});
  assert.doesNotMatch(mechNo, /· fixes /);
  const recNo = recordedCheck({header: [{key: 'kind', value: 'delivery-review'}, {key: 'base', value: 'abc'}], body: `## Proofs run\nnone\n\n## Mechanical check\n${mechNo}\n`});
  assert.equal('fixes' in recNo.inputs, false);
  assert.equal(sameInputs(without, recNo.inputs), true);

  const withFixes = {version: 1, project: proj, fixes: f1, proofs: {}};
  const fixLines = ['- Fix proof: 4.1 · `node --test a.test.mjs` · passed with the correction (0.1 s), failed without it (0.1 s)\n    Exit: 1', '- Fix with no test: 4.2 · comment only'];
  const mechYes = mechanicalCheck({inputs: withFixes, fixLines, code, onto: 'main', state: 'passed'});
  assert.match(mechYes, new RegExp(`· fixes ${f1}`));
  const recYes = recordedCheck({header: [{key: 'kind', value: 'delivery-review'}, {key: 'base', value: 'abc'}], body: `## Proofs run\nnone\n\n## Mechanical check\n${mechYes}\n`});
  assert.equal(recYes.inputs.fixes, f1);
  assert.deepEqual(recYes.fixLines, fixLines);
  assert.equal(sameInputs(withFixes, recYes.inputs), true);
  assert.equal(sameInputs(withFixes, {...withFixes, fixes: f2}), false);
  assert.equal(sameInputs(withFixes, without), false);
});

test('staleRefreshTasks re-runs draft-finished and stale committed tasks while skipping fresh and manual tasks', () => {
  const tasks = [
    {n: 1, proof: '`node -e "ok"`', verify: 'command', actions: []},
    {n: 2, proof: '`node -e "ok"`', verify: 'command', actions: []},
    {n: 3, proof: '`node -e "ok"`', verify: 'command', actions: []},
    {n: 4, proof: 'observe output', verify: 'observation', actions: []},
    {n: 5, proof: 'check structure', verify: 'structural', actions: []},
  ];
  const delivered = new Map([[1, {at: 'c1', was: 'old'}], [2, {at: 'c2', was: 'now'}], [4, {at: 'c4', was: 'old'}]]);
  const picked = staleRefreshTasks({tasks, delivered, draftedDone: new Set([3, 5]), code: 'now'});
  assert.deepEqual(picked.map(x => x.task.n), [1, 3]);
});

test('V1: projectResult emits Set lines and keeps separate slowest lists for two over-budget feature sets', () => {
  const check = {command: ['everyday'], timeout: 15, ceiling: 60, feature: {command: ['feature'], timeout: 100, ceiling: 400}};
  const res = projectResult({
    project: true, check, bad: null, projectPrior: null,
    runData: {
      r: {code: 0, timedOut: false, seconds: 10, text: ''},
      got: {files: {}, slowest: []},
      sets: [
        {set: 'tests/feature/a', command: 'feature tests/feature/a', r: {ok: true, code: 0, timedOut: false, seconds: 120, text: ''}, got: {slowest: [{name: 'slow-a', file: 'a.test.mjs', seconds: 80}]}},
        {set: 'tests/feature/b', command: 'feature tests/feature/b', r: {ok: true, code: 0, timedOut: false, seconds: 130, text: ''}, got: {slowest: [{name: 'slow-b', file: 'b.test.mjs', seconds: 90}]}},
      ],
      picked: {run: ['tests/feature/a', 'tests/feature/b'], why: 'all'},
      load: '1.5 / 4 CPUs',
      prior: {everyday: 9, 'tests/feature/a': 95},
      diagnostics: null, root: '/repo',
    },
  });
  assert.equal(res.state, 'passed');
  assert.match(res.proj, /Set everyday: 10 s, budget 15 s, last 9 s/);
  assert.match(res.proj, /Set tests\/feature\/a: 120 s, budget 100 s, last 95 s/);
  assert.match(res.proj, /Set tests\/feature\/b: 130 s, budget 100 s, last none/);
  assert.match(res.proj, /Over budget: feature set tests\/feature\/a took 120 s, budget 100 s \(load 1\.5 \/ 4 CPUs\)/);
  assert.match(res.proj, /Slowest: a\.test\.mjs · slow-a 80 s/);
  assert.match(res.proj, /Over budget: feature set tests\/feature\/b took 130 s, budget 100 s \(load 1\.5 \/ 4 CPUs\)/);
  assert.match(res.proj, /Slowest: b\.test\.mjs · slow-b 90 s/);
});

test('V1: first pass over budget and failing second run counts as failed', () => {
  const check = {command: ['everyday'], timeout: 15, ceiling: 60, feature: {command: ['feature'], timeout: 100, ceiling: 400}};
  const res = projectResult({
    project: true, check, bad: null, projectPrior: null,
    runData: {
      r: {code: 0, timedOut: false, seconds: 10, text: ''},
      got: {files: {}},
      sets: [{set: 'tests/feature/a', command: 'feature tests/feature/a', r: {ok: false, code: 1, timedOut: false, seconds: 105, text: 'boom'}}],
      picked: {run: ['tests/feature/a'], why: 'tests/feature/a'},
      load: '1.0 / 4 CPUs', prior: {}, diagnostics: null, root: '/repo',
    },
  });
  assert.equal(res.state, 'failed');
  assert.match(res.proj, /Feature set `feature tests\/feature\/a` failed \(exit 1\)/);
});

test('V1: recordedLines repeats Set lines and prefers a quieter same-code run over a stale busy review', () => {
  const code = 'a'.repeat(40), other = 'b'.repeat(40);
  const busyMech = `- Project check: \`everyday\` passed · 20 s\n    Set everyday: 20 s, budget 15 s, last none\n    Over budget: the everyday run took 20 s, budget 15 s; trimming the slowest tests is offered\n- Checked on: code ${code} · default branch main · project check passed`;
  const quietMech = `- Project check: \`everyday\` passed · 12 s\n    Set everyday: 12 s, budget 15 s, last none\n- Checked on: code ${code} · default branch main · project check passed`;
  const busyOther = `- Project check: \`everyday\` passed · 25 s\n    Set everyday: 25 s, budget 15 s, last none\n- Checked on: code ${other} · default branch main · project check passed`;
  const review = {header: [{key: 'kind', value: 'delivery-review'}, {key: 'base', value: 'abc'}], body: `## Proofs run\nnone\n\n## Mechanical check\n${busyMech}\n`};
  assert.equal(recordedLines([review], quietMech, code), '- Set everyday: 12 s, budget 15 s, last none');
  assert.deepEqual(timingTexts(busyMech, quietMech, code), [busyMech, quietMech]);
  // Different code on current tip: current full run replaces the old review for both stop and ask.
  assert.deepEqual(timingTexts(busyMech, busyOther, other), [busyOther]);
  assert.equal(recordedLines([review], busyOther, other), '- Set everyday: 25 s, budget 15 s, last none');
  // Stale current run that does not match tipCode falls back to the review.
  assert.deepEqual(timingTexts(busyMech, quietMech, other), [busyMech]);
});
