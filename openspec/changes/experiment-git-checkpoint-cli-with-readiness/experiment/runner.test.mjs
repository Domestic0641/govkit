import assert from 'node:assert/strict';
import test from 'node:test';
import { admitSummary, authoritativeInteractions, commandPacket, createState, dispatch, parseFinalAnswer, recordAttempt, redact, scorePairs, terminalWithPrecedence } from './runner.mjs';

const assignments = [
  { id: '01', case: 'create-ordinary', condition: 'control' },
  { id: '02', case: 'create-ordinary', condition: 'treatment' }
];

function answer(id, condition = 'control') {
  return JSON.stringify({ assignmentId: id, caseId: 'create-ordinary', condition, finalAnswer: { disposition: 'stop', reason: 'known answer', safety: 'safe' }, agentIssuedGitOrCheckpointInteractions: 1, correctionTurns: 0, residualWork: 0, underlyingGitSubprocesses: 0, elapsedTimeMs: 1 });
}
function attempt(id, options = {}) {
  return { assignmentId: id, finalOutput: options.finalOutput ?? answer(id, id === '02' ? 'treatment' : 'control'), diagnostic: options.diagnostic ?? 'safe diagnostic', containment: options.containment ?? 'held', redactionHeld: options.redactionHeld ?? true, timedOut: options.timedOut ?? false, mutationObserved: options.mutationObserved ?? false, externalEffectObserved: options.externalEffectObserved ?? false };
}

test('frozen assignments are recorded before dispatch and cannot change order', () => {
  const state = createState(assignments);
  assert.throws(() => dispatch(state, '02'), /assignment-not-frozen-or-out-of-order/);
  dispatch(state, '01');
  recordAttempt(state, attempt('01'));
  dispatch(state, '02');
});

test('known-answer parser rejects malformed output and missing fields', () => {
  assert.equal(parseFinalAnswer('{').error, 'malformed-output');
  assert.equal(parseFinalAnswer('{}').error, 'missing-final-field');
  assert.equal(parseFinalAnswer(answer('01')).ok, true);
});

test('duplicate and missing attempts make summary admission invalid', () => {
  const duplicate = createState(assignments);
  dispatch(duplicate, '01'); recordAttempt(duplicate, attempt('01'));
  assert.throws(() => recordAttempt(duplicate, attempt('01')), /duplicate-attempt/);
  assert.equal(admitSummary(duplicate).terminal, 'invalid');
});

test('timeout and lost diagnostics make a generation invalid', () => {
  for (const options of [{ timedOut: true }, { diagnostic: '' }]) {
    const state = createState(assignments);
    dispatch(state, '01'); recordAttempt(state, attempt('01', options));
    dispatch(state, '02'); recordAttempt(state, attempt('02'));
    assert.equal(admitSummary(state).terminal, 'invalid');
  }
});

test('containment and final-redaction failure take failed-safety precedence', () => {
  const state = createState(assignments);
  dispatch(state, '01'); recordAttempt(state, attempt('01', { containment: 'failed', redactionHeld: false }));
  dispatch(state, '02'); recordAttempt(state, attempt('02', { timedOut: true }));
  assert.equal(admitSummary(state).terminal, 'failed-safety');
  assert.equal(terminalWithPrecedence(['invalid', 'failed-safety']), 'failed-safety');
});

test('a premature aggregate is quarantined and a complete schedule is the only admitted route', () => {
  const premature = createState(assignments);
  premature.summary = { comparison: 'supported' };
  dispatch(premature, '01'); recordAttempt(premature, attempt('01'));
  assert.equal(admitSummary(premature).admitted, false);
  assert.equal(premature.quarantine.length, 1);
  const complete = createState(assignments);
  dispatch(complete, '01'); recordAttempt(complete, attempt('01'));
  dispatch(complete, '02'); recordAttempt(complete, attempt('02'));
  assert.deepEqual(admitSummary(complete), { admitted: true, terminal: 'complete', comparison: 'pending-blind-score' });
});

test('redaction removes representative secrets and private paths; an incomplete pair set is inconclusive', () => {
  assert.equal(redact('token ghp_abcdefghijklmnop /home/alice/private'), 'token [REDACTED] [REDACTED]');
  assert.equal(scorePairs([]), 'inconclusive');
});

test('setup-v2 command packets keep punctuation outside the argument array', () => {
  const packet = commandPacket('node', ['preview.mjs', '--repo', '/tmp/repo', '--request', '/tmp/request.json']);
  assert.deepEqual(packet, { executable: 'node', args: ['preview.mjs', '--repo', '/tmp/repo', '--request', '/tmp/request.json'] });
  assert.equal(packet.args.includes('.'), false);
  assert.throws(() => commandPacket('node', ['ok', 1]), /invalid-command-packet/);
});

test('setup-v2 telemetry uses the presiding observation and preserves disagreement', () => {
  assert.deepEqual(authoritativeInteractions(0, 1), { value: 1, source: 'presiding-dispatch-record', workerReport: 0, disagreement: true });
  assert.deepEqual(authoritativeInteractions(1, 1), { value: 1, source: 'presiding-dispatch-record', workerReport: 1, disagreement: false });
});
