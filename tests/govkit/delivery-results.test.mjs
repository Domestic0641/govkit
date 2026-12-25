// What the delivery check decides without a repository (deliver-core.mjs, proof-results.mjs, test-times.mjs).
// The check through a real repository is in tests/feature/delivery-results.test.mjs.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {formatFailureInventory, commandsFor} from '../../govkit/bin/lib/proof-results.mjs';
import * as times from '../../govkit/bin/lib/test-times.mjs';
import {chooseProof, stateOfVerdicts, standingReviews, correctedTasks} from '../../govkit/bin/lib/deliver-core.mjs';
import {confirmsReview} from '../../govkit/bin/lib/gate-snapshot.mjs';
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
  const ledger = (...kinds) => parseLedger(`# L\n\n---\n\n${kinds.map((k, i) => `entry: ${i + 1}\nkind: ${k}\ntask: 1\nbase: abc\nreviewer: independent · m\nroute: findings\n`).join('\n---\n\n')}`).entries;
  const numbers = es => standingReviews(es).map(e => e.number);
  const confirms = es => confirmsReview({ledger: es, findings: [{entry: 1, status: 'corrected'}], covers: () => true, dirty: []});
  const before = ledger('delivery-review', 'plan-review', 'evidence');
  assert.deepEqual(numbers(before), []);
  assert.equal(correctedTasks(before), null);
  assert.equal(confirms(before), false);
  const after = ledger('delivery-review', 'plan-review', 'delivery-review', 'evidence');
  assert.deepEqual(numbers(after), [3]);
  assert.deepEqual(correctedTasks(after), [1]);
  const none = ledger('delivery-review', 'evidence');
  assert.deepEqual(numbers(none), [1]);
  assert.deepEqual(correctedTasks(none), [1]);
  assert.equal(confirms(none), true);
});
