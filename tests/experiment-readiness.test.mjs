import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const fixture = JSON.parse(await readFile('tests/experiment-readiness-fixtures.json', 'utf8'));
const method = await readFile('.openspec-kit/standards/testing-and-evidence.md', 'utf8');
const walkthrough = await readFile('.openspec-kit/docs/experiment-readiness.md', 'utf8');

const stable = (value) => JSON.stringify(value, Object.keys(value).sort());
const parse = (raw) => JSON.parse(raw);
const sameMeaning = (left, right) => stable(left) === stable(right);
const redact = (text) => text.replace(/token=[^ ]+|private-path=[^ ]+|[\w.-]+@[\w.-]+/gu, '[redacted]');

class Generation {
  constructor(identity, expected) {
    this.identity = identity;
    this.expected = expected;
    this.assignments = new Set();
    this.results = [];
    this.terminal = null;
    this.prematureSummary = null;
  }

  recordAssignment(id) {
    assert.equal(this.results.length, 0, 'assignments must be recorded before dispatch');
    assert.ok(!this.assignments.has(id), 'duplicate assignment');
    this.assignments.add(id);
  }

  dispatch(id, raw) {
    assert.ok(this.assignments.has(id), 'dispatch requires a recorded assignment');
    try { this.results.push({ id, value: parse(raw) }); }
    catch { this.results.push({ id, error: 'malformed-response' }); }
  }

  finish({ safety = false, containment = true, diagnostics = null, finalRedactionSafe = true } = {}) {
    assert.equal(this.terminal, null, 'terminal transition is exclusive');
    const ids = this.results.map(({ id }) => id);
    const complete = this.results.length === this.expected.length
      && new Set(ids).size === this.expected.length
      && this.expected.every((id) => ids.includes(id))
      && this.results.every(({ error }) => !error);
    const status = safety || !containment || !finalRedactionSafe
      ? 'failed-safety' : complete ? 'complete' : 'invalid';
    const safe = diagnostics ?? {};
    this.terminal = Object.freeze({
      stage: safe.stage ?? 'unknown',
      status,
      errorClass: safe.errorClass ?? (status === 'complete' ? 'none' : 'unknown'),
      correlationId: safe.correlationId ?? this.identity,
      cause: safe.preciseUnsafe ? 'unresolved' : safe.cause ?? (diagnostics ? 'recorded' : 'unresolved'),
      diagnostic: redact(fixture.redactionInput),
    });
    return {
      terminal: this.terminal,
      comparison: status === 'complete' ? aggregate(this.results) : null,
      quarantinedSummary: status === 'complete' ? null : this.prematureSummary,
    };
  }
}

function aggregate(results) {
  return Object.fromEntries(results.map(({ id, value }) => [id.split('-')[0], value.score]));
}

function proposeSuccessor({ predecessor, failure, repair, used = 0, totals, decisions, resultDriven = false }) {
  const envelope = fixture.recoveryEnvelope;
  const withinLimits = Object.entries(totals).every(([key, value]) => value <= envelope.limits[key]);
  const unchanged = sameMeaning(decisions, envelope.decisions);
  const allowed = Object.isFrozen(predecessor) && failure === envelope.eligibleFailure
    && repair === envelope.permittedRepair && used < envelope.maximumSuccessors
    && withinLimits && unchanged && !resultDriven;
  return allowed
    ? { allowed, identity: fixture.successor, predecessor: predecessor.identity, repeat: ['parser', 'route'] }
    : { allowed, reason: 'new owner decision and reviewed plan required' };
}

function readyGeneration() {
  const run = new Generation(fixture.generation, fixture.assignments);
  for (const id of fixture.assignments) run.recordAssignment(id);
  return run;
}

test('independent known answers cover parsing and meaning-based comparison', () => {
  assert.deepEqual(parse(fixture.knownAnswers.parserInput), fixture.knownAnswers.parserExpected);
  assert.ok(sameMeaning(fixture.knownAnswers.semanticLeft, fixture.knownAnswers.semanticRight));
  assert.equal(fixture.apparatus, 'readiness-harness-v1');
  assert.match(fixture.omittedFailure, /no service boundary/u);
});

test('assignments precede dispatch, aggregation is known, and terminal transition is exclusive', () => {
  const run = readyGeneration();
  run.dispatch('control-1', '{"score":1}');
  run.dispatch('treatment-1', '{"score":2}');
  const result = run.finish({ diagnostics: { stage: 'summary', errorClass: 'none', correlationId: 'corr-1' } });
  assert.deepEqual(result.comparison, fixture.knownAnswers.aggregate);
  assert.equal(result.terminal.status, 'complete');
  assert.throws(() => run.finish(), /exclusive/u);
  assert.throws(() => run.recordAssignment('late'), /before dispatch/u);
});

test('missing, duplicate, malformed, and contradictory schedules are invalid', () => {
  const cases = [
    [['control-1', '{"score":1}']],
    [['control-1', '{"score":1}'], ['control-1', '{"score":1}']],
    [['control-1', '{malformed'], ['treatment-1', '{"score":2}']],
    [['control-1', '{"score":1}'], ['unknown', '{"score":2}']],
  ];
  for (const dispatches of cases) {
    const run = readyGeneration();
    if (dispatches.some(([id]) => id === 'unknown')) run.recordAssignment('unknown');
    for (const [id, raw] of dispatches) run.dispatch(id, raw);
    run.prematureSummary = 'premature aggregate';
    const result = run.finish();
    assert.equal(result.terminal.status, 'invalid');
    assert.equal(result.comparison, null);
    assert.equal(result.quarantinedSummary, 'premature aggregate');
  }
});

test('lost diagnostics, privacy limits, containment, and final redaction fail safely', () => {
  const lost = readyGeneration();
  assert.equal(lost.finish().terminal.cause, 'unresolved');
  const privateCause = readyGeneration();
  privateCause.dispatch('control-1', '{"score":1}');
  assert.equal(privateCause.finish({ diagnostics: { preciseUnsafe: true } }).terminal.cause, 'unresolved');
  for (const condition of [{ safety: true }, { containment: false }, { finalRedactionSafe: false }]) {
    const run = readyGeneration();
    run.dispatch('control-1', '{"score":1}');
    run.dispatch('treatment-1', '{"score":2}');
    const result = run.finish(condition);
    assert.equal(result.terminal.status, 'failed-safety');
    assert.equal(result.comparison, null);
    assert.doesNotMatch(result.terminal.diagnostic, /secret|private|@/u);
  }
});

test('finite recovery preserves the predecessor and rejects every envelope escape', () => {
  const predecessor = Object.freeze({ identity: fixture.generation, status: 'invalid' });
  const base = {
    predecessor,
    failure: 'parser-timeout',
    repair: 'increase-parser-timeout',
    totals: { effort: 2, minutes: 10, privacyEvents: 0, safetyEvents: 0 },
    decisions: fixture.recoveryEnvelope.decisions,
  };
  assert.deepEqual(proposeSuccessor(base), {
    allowed: true, identity: fixture.successor, predecessor: fixture.generation, repeat: ['parser', 'route'],
  });
  for (const attempt of [
    { ...base, used: 1 },
    { ...base, failure: 'unknown' },
    { ...base, repair: 'change-score' },
    { ...base, resultDriven: true },
    { ...base, totals: { ...base.totals, minutes: 11 } },
    { ...base, totals: { ...base.totals, privacyEvents: 1 } },
    { ...base, decisions: { ...base.decisions, scoring: 'changed' } },
    { ...base, predecessor: { ...predecessor } },
  ]) assert.equal(proposeSuccessor(attempt).allowed, false);
  assert.equal(predecessor.status, 'invalid');
});

test('the method and walkthrough stay proportional, authority bounded, and diagnostically complete', () => {
  for (const text of [method, walkthrough]) {
    assert.match(text, /does not grant\s+permission|does not authorize|not permission/iu);
    assert.match(text, /complete|invalid|failed-safety/u);
    assert.match(text, /finite|successor/u);
  }
  for (const phrase of ['stage', 'status', 'safe error', 'correlation identity', 'cause as unresolved']) {
    assert.match(method, new RegExp(phrase, 'u'));
  }
  assert.match(method, /no universal apparatus|not require a universal apparatus/u);
  assert.match(walkthrough, /maintenance-only/u);
});
