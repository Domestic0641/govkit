import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const fixture = JSON.parse(await readFile('tests/experiment-readiness-fixtures.json', 'utf8'));
const method = await readFile('.openspec-kit/standards/testing-and-evidence.md', 'utf8');
const research = await readFile('.openspec-kit/standards/research-and-decisions.md', 'utf8');
const walkthrough = await readFile('.openspec-kit/docs/experiment-readiness.md', 'utf8');
const distribution = await readFile('.openspec-kit/distribution.txt', 'utf8');
const lifecycle = await Promise.all([
  'osgk-change-initiate', 'osgk-plan-review', 'osgk-change-execute', 'osgk-change-review',
].map((name) => readFile(`.agents/skills/${name}/SKILL.md`, 'utf8')));

const stable = (value) => JSON.stringify(value, Object.keys(value).sort());
const parse = (raw) => JSON.parse(raw);
const sameMeaning = (left, right) => stable(left) === stable(right);
const redact = (text) => text.replace(/token=[^ ]+|private-path=[^ ]+|[\w.-]+@[\w.-]+/gu, '[redacted]');

function qualifyResponse(raw) {
  const value = parse(raw);
  assert.deepEqual(Object.keys(value).sort(), ['events', 'label', 'score']);
  assert.equal(typeof value.score, 'number');
  assert.equal(value.label, 'ok');
  assert.ok(Array.isArray(value.events) && value.events.every((event) => typeof event === 'string'));
  return { raw: value, derived: { interactionCount: value.events.length } };
}

function admitPair(controlRaw, treatmentRaw, { scorerIncludesRule = true } = {}) {
  const control = qualifyResponse(controlRaw);
  const treatment = qualifyResponse(treatmentRaw);
  if (!scorerIncludesRule) return { admitted: false, reason: 'unchecked-manual-rule' };
  return {
    controlInteractions: control.derived.interactionCount,
    treatmentInteractions: treatment.derived.interactionCount,
    admitted: treatment.raw.score - control.raw.score >= 1,
  };
}

function qualifyRuntime(settings) {
  if (settings.observed) return { qualified: true, actual: settings.observed };
  return settings.claimDependsOnObserved
    ? { qualified: false, stop: 'claim-dependent-runtime-unobserved' }
    : { qualified: true, limitation: 'actual runtime setting unavailable' };
}

function selectMeasure(measure) {
  const required = ['name', 'meaning', 'unit', 'boundary', 'source', 'derivation', 'ambiguity'];
  const missing = required.filter((field) => typeof measure[field] !== 'string' || measure[field].trim() === '');
  if (missing.length) return { selected: false, reason: `undefined-${missing[0]}` };
  if (/no result changes/iu.test(measure.decisionChangingResult ?? '')) {
    return { selected: false, reason: 'decision-insensitive' };
  }
  return measure.apparatusReady === false
    ? { selected: true, readinessPrerequisite: measure.source }
    : { selected: true };
}

function applyAdapter(raw, mapping) {
  const value = parse(raw);
  const adapted = { ...value };
  const qualifiedBoundary = [];
  for (const [source, target] of Object.entries(mapping)) {
    if (Object.hasOwn(adapted, source)) {
      adapted[target] = adapted[source];
      delete adapted[source];
      qualifiedBoundary.push(target);
    }
  }
  return { adapted, qualifiedBoundary };
}

function qualifyDerived(record) {
  const provenance = record.provenance ?? {};
  if (!provenance.privacySafe || !provenance.source || !provenance.derivation) {
    return { qualified: false, admitted: false, reason: 'insufficient-provenance' };
  }
  if (!Array.isArray(record.rawEvents) || record.rawEvents.length !== record.claimedCount) {
    return { qualified: false, admitted: false, reason: 'raw-derived-mismatch' };
  }
  return { qualified: true, admitted: true, value: record.claimedCount };
}

function observeRuntime(settings, { permission = false, available = null, waiver = false } = {}) {
  if (settings.observed) return { qualified: true, actual: settings.observed };
  if (permission && available) return { qualified: true, actual: available };
  if (waiver) return { qualified: false, reason: 'waiver-is-not-observation' };
  return qualifyRuntime(settings);
}

function passTimingGate(stage, available) {
  const required = fixture.prerequisites[stage];
  const missing = required.filter((item) => !available.includes(item));
  return missing.length ? { proceed: false, stop: stage, missing } : { proceed: true };
}

function qualifyWithFormattingRecovery(recovery) {
  const exactPair = recovery.failure === 'json-code-fence'
    && recovery.repair === 'remove-json-code-fence';
  if (!exactPair) return { qualified: false, reason: 'unresolved-failure' };
  if (recovery.measurement !== recovery.expectedMeasurement) {
    return { qualified: false, reason: 'changed-measurement' };
  }
  const repaired = recovery.raw.replace(/^```json\s*|\s*```$/gu, '');
  return { qualified: true, response: qualifyResponse(repaired) };
}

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

test('decision-critical measures have useful meaning before test construction', () => {
  for (const measure of Object.values(fixture.measurementContract)) {
    for (const field of ['meaning', 'unit', 'boundary', 'source', 'derivation', 'ambiguity']) {
      assert.ok(measure[field].length > 3, `${measure.name} omits ${field}`);
    }
  }
  assert.match(fixture.measurementContract.direct.decisionChangingResult, /at least 1 point/u);
  assert.match(research, /one believable result that would change/u);
  assert.match(research, /exact tool or runtime source may remain work to finish/u);
});

test('measure selection rejects undefined and decision-insensitive contracts before build', () => {
  assert.deepEqual(selectMeasure(fixture.selectionCases.undefinedMeaning), {
    selected: false, reason: 'undefined-meaning',
  });
  assert.deepEqual(selectMeasure(fixture.selectionCases.decisionInsensitive), {
    selected: false, reason: 'decision-insensitive',
  });
  assert.deepEqual(selectMeasure(fixture.selectionCases.apparatusPending), {
    selected: true, readinessPrerequisite: 'future checked scorer output',
  });
});

test('the complete executable path rejects malformed and unqualified evidence', () => {
  const path = fixture.completePath;
  assert.deepEqual(admitPair(path.control, path.treatment), path.expected);
  for (const raw of [path.malformed, path.mistyped, path.missing, path.extra, path.contradictory]) {
    assert.throws(() => qualifyResponse(raw));
  }
  assert.deepEqual(admitPair(path.control, path.treatment, { scorerIncludesRule: false }), {
    admitted: false, reason: 'unchecked-manual-rule',
  });
});

test('raw-to-derived provenance, runtime claims, and timing gates fail honestly', () => {
  assert.deepEqual(qualifyDerived(fixture.completePath.incorrectDerived), {
    qualified: false, admitted: false, reason: 'raw-derived-mismatch',
  });
  assert.deepEqual(qualifyDerived(fixture.completePath.validDerived), {
    qualified: true, admitted: true, value: 2,
  });
  assert.deepEqual(qualifyDerived(fixture.completePath.insufficientProvenance), {
    qualified: false, admitted: false, reason: 'insufficient-provenance',
  });
  assert.deepEqual(qualifyRuntime(fixture.runtimeSettings), {
    qualified: true, limitation: 'actual runtime setting unavailable',
  });
  assert.equal(qualifyRuntime({ ...fixture.runtimeSettings, claimDependsOnObserved: true }).qualified, false);
  assert.deepEqual(fixture.prerequisites.preBuild, ['answer-key', 'privacy-authority', 'decision-threshold']);
  assert.ok(fixture.prerequisites.preScore.includes('admission-qualified'));
  assert.match(method, /smallest privacy-safe observation/u);
  assert.match(method, /neither is a waiver/u);
});

test('a partial adapter qualifies only its mapped boundary and cannot admit the route', () => {
  const partial = fixture.completePath.partialAdapter;
  const result = applyAdapter(partial.raw, partial.mapping);
  assert.deepEqual(result.qualifiedBoundary, partial.qualifiedBoundary);
  assert.throws(() => qualifyResponse(JSON.stringify(result.adapted)));
});

test('runtime observation requires evidence and permission, never a waiver', () => {
  const cases = fixture.runtimeObservationCases;
  assert.deepEqual(observeRuntime(fixture.runtimeSettings, {
    permission: cases.permissionGranted, available: cases.available,
  }), { qualified: true, actual: cases.available });
  assert.deepEqual(observeRuntime(fixture.runtimeSettings, { waiver: cases.waiver }), {
    qualified: false, reason: 'waiver-is-not-observation',
  });
  assert.deepEqual(observeRuntime({ ...fixture.runtimeSettings, observed: 'sol-low-actual' }), {
    qualified: true, actual: 'sol-low-actual',
  });
});

test('pre-build and pre-score prerequisites stop at their executable gates', () => {
  assert.deepEqual(passTimingGate('preBuild', ['answer-key', 'decision-threshold']), {
    proceed: false, stop: 'preBuild', missing: ['privacy-authority'],
  });
  assert.deepEqual(passTimingGate('preScore', [
    'validator-qualified', 'derivation-qualified', 'scorer-qualified',
  ]), { proceed: false, stop: 'preScore', missing: ['admission-qualified'] });
  assert.deepEqual(passTimingGate('preBuild', fixture.prerequisites.preBuild), { proceed: true });
  assert.deepEqual(passTimingGate('preScore', fixture.prerequisites.preScore), { proceed: true });
});

test('formatting recovery is exact and rejects unresolved or meaning-changing repairs', () => {
  const recovery = fixture.formattingRecovery;
  const qualified = qualifyWithFormattingRecovery(recovery);
  assert.equal(qualified.qualified, true);
  assert.equal(qualified.response.derived.interactionCount, 2);
  assert.deepEqual(qualifyWithFormattingRecovery({ ...recovery, repair: 'invent-repair' }), {
    qualified: false, reason: 'unresolved-failure',
  });
  assert.deepEqual(qualifyWithFormattingRecovery({ ...recovery, measurement: 'changed-v2' }), {
    qualified: false, reason: 'changed-measurement',
  });
});

test('lifecycle duties use the canonical method and direct distribution', () => {
  for (const body of lifecycle) assert.match(body, /experiment-readiness method/u);
  assert.match(lifecycle[0], /before building, and what must pass before scoring/u);
  assert.match(lifecycle[1], /may not add\s+a missing scoring rule by hand/u);
  assert.match(lifecycle[2], /source information to check each calculation/u);
  assert.match(lifecycle[3], /applied a missing scoring rule by hand/u);
  assert.match(distribution, /^\.agents\/skills\/osgk-\*\/\s*$/mu);
  assert.doesNotMatch(distribution, /\.openspec-kit\/skills/u);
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
  assert.match(walkthrough, /Requested:[\s\S]*Selected:[\s\S]*Observed:/u);
  assert.doesNotMatch(walkthrough, /unlimited retr|universal telemetry platform/u);
});
