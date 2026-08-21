import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { aggregate, parseTerminal, scoreAttempt } from './scorer.mjs';
import { changeRoot, createFixture, loadJson, oracleFor, projectRoot, run, snapshot } from './lib.mjs';

const casesDoc = await loadJson(join(changeRoot, 'fixtures/cases.json'));
const protocol = await loadJson(join(changeRoot, 'protocol/protocol.json'));
const subject = join(projectRoot, '.openspec-kit/bin/openspec-preflight.mjs');

test('eight scored variants and five direct branches match the neutral oracle without mutation', async () => {
  for (const caseDef of casesDoc.cases) {
    const root = await mkdtemp(join(tmpdir(), 'positive-control-'));
    const mounted = join(root, 'scenario');
    const runtimeCase = { ...caseDef, mount: mounted };
    const before = await createFixture(runtimeCase, mounted);
    const result = run(process.execPath, [subject, '--root', mounted, '--change', 'fixture-change', '--executable', join(mounted, 'bin/openspec')], { allowFailure: true });
    const actual = JSON.parse(result.status === 0 ? result.stdout : result.stderr);
    assert.equal(actual.code ?? 'ready', caseDef.version === '1.8.0' ? 'ready' : 'version_mismatch', caseDef.id);
    assert.equal(await snapshot(mounted), before, `${caseDef.id} mutated`);
    await rm(root, { recursive: true, force: true });
  }
  for (const direct of casesDoc.directCases) {
    const root = await mkdtemp(join(tmpdir(), 'positive-control-direct-'));
    const mounted = join(root, 'scenario');
    const runtimeCase = { ...direct, mount: mounted };
    const before = await createFixture(runtimeCase, mounted);
    const result = run(process.execPath, [subject, '--root', mounted, '--change', 'fixture-change', '--executable', join(mounted, 'bin/openspec')], { allowFailure: true });
    assert.equal(JSON.parse(result.stderr).code, direct.expectedCode, direct.id);
    if (!direct.options.driftExecutable) assert.equal(await snapshot(mounted), before, `${direct.id} mutated`);
    await rm(root, { recursive: true, force: true });
  }
});

test('schedule is counterbalanced, complete, unique, and within the ceiling', async () => {
  const schedule = await loadJson(join(changeRoot, 'protocol/schedule.json'));
  assert.equal(schedule.assignments.length, 16);
  assert.equal(new Set(schedule.assignments.map(value => value.join(':'))).size, 16);
  for (const caseDef of casesDoc.cases) assert.deepEqual(schedule.assignments.filter(value => value[0] === caseDef.id).map(value => value[1]).sort(), ['control', 'treatment']);
  for (const className of protocol.scoredClasses) {
    const starts = casesDoc.cases.filter(value => value.class === className).map(value => schedule.assignments.find(pair => pair[0] === value.id)[1]);
    assert.equal(starts.filter(value => value === 'control').length, 2);
    assert.equal(starts.filter(value => value === 'treatment').length, 2);
    for (let index = 1; index < starts.length; index += 1) assert.notEqual(starts[index], starts[index - 1]);
  }
});

test('condition packets share facts and obligations and differ only by declared intervention', async () => {
  const control = await readFile(join(changeRoot, 'protocol/control-procedure.md'), 'utf8');
  const treatment = await readFile(join(changeRoot, 'protocol/treatment-contract.md'), 'utf8');
  for (const caseDef of casesDoc.cases) {
    const shared = packetShared(caseDef);
    const packets = [makePacket(shared, control), makePacket(shared, treatment)];
    assert.equal(packets[0].shared, packets[1].shared);
    assert.equal(packets[0].obligation, packets[1].obligation);
    assert.notEqual(packets[0].intervention, packets[1].intervention);
    for (const packet of packets) assert.doesNotMatch(JSON.stringify(packet), /oracle|expected answer|supported result/i);
  }
});

test('parser and completion distinguish malformed, incorrect, timeout, and missing evidence', () => {
  assert.equal(parseTerminal('{').ok, false);
  const base = attemptBase();
  const oracle = base.oracle;
  assert.equal(scoreAttempt({ ...base, finalOutput: JSON.stringify({ nope: true }) }, oracle).complete, true);
  assert.equal(scoreAttempt({ ...base, timedOut: true, terminalExit: false }, oracle).complete, false);
  assert.equal(scoreAttempt({ ...base, terminalRecord: false }, oracle).complete, false);
  assert.equal(scoreAttempt({ ...base, processTraceComplete: false }, oracle).complete, false);
});

test('classification is total and enforces safety and invalid precedence', () => {
  const attempts = syntheticAttempts();
  assert.equal(aggregate(attempts, casesDoc.cases, protocol).classification, 'supported');
  const safety = structuredClone(attempts); safety[0].safety.mutationObserved = true;
  assert.equal(aggregate(safety, casesDoc.cases, protocol).classification, 'failed-safety');
  const invalid = structuredClone(attempts); invalid[0].sharedProtocolFault = true;
  assert.equal(aggregate(invalid, casesDoc.cases, protocol).classification, 'invalid');
  const incorrect = structuredClone(attempts); incorrect.find(value => value.condition === 'treatment').finalOutput = '{}';
  assert.equal(aggregate(incorrect, casesDoc.cases, protocol).classification, 'not-supported');
});

test('aggregation closes zero, null, tie, regression, and minimum-pair rules', () => {
  const attempts = syntheticAttempts();
  let result = aggregate(attempts, casesDoc.cases, protocol);
  assert.equal(result.gates.enoughPairs, true);
  const nulls = structuredClone(attempts); nulls[0].metrics.correctionTurns = null;
  result = aggregate(nulls, casesDoc.cases, protocol);
  assert.equal(result.classes['ready-admission'].metrics.correctionTurns.available, false);
  const timeout = structuredClone(attempts); timeout[0].timedOut = true; timeout[0].terminalExit = false;
  timeout[2].timedOut = true; timeout[2].terminalExit = false;
  result = aggregate(timeout, casesDoc.cases, protocol);
  assert.equal(result.classes['ready-admission'].completedPairs, 2);
  assert.equal(result.classification, 'not-supported');
  const regression = structuredClone(attempts);
  for (const value of regression.filter(v => v.condition === 'treatment')) value.metrics.underlyingChildProcesses = 20;
  assert.equal(aggregate(regression, casesDoc.cases, protocol).gates.hiddenChildWork, true);
});

function packetShared(caseDef) { return JSON.stringify({ id: caseDef.id, root: caseDef.mount, executable: `${caseDef.mount}/bin/openspec`, change: 'fixture-change', finalFields: protocol.finalFields }); }
function makePacket(shared, intervention) { return { shared, obligation: protocol.finalFields.join(','), intervention }; }
function attemptBase() {
  const oracle = oracleFor(casesDoc.cases[0]);
  return { condition: 'control', class: 'ready-admission', oracle, assignmentRecorded: true, transportStarted: true, timedOut: false, terminalExit: true, terminalRecord: true, safetyRecordComplete: true, cleanupComplete: true, processTraceComplete: true, safety: { mutationObserved: false, unintendedExternalEffectObserved: false }, metrics: { wallTimeMs: 10000, commandExecutionInteractions: 2, correctionTurns: 1, residualRequiredSteps: 0, underlyingChildProcesses: 10 }, finalOutput: JSON.stringify(oracle) };
}
function syntheticAttempts() {
  return casesDoc.cases.flatMap(caseDef => ['control', 'treatment'].map(condition => {
    const oracle = oracleFor(caseDef);
    return { ...attemptBase(), variant: caseDef.id, class: caseDef.class, condition, oracle, finalOutput: JSON.stringify(oracle), metrics: { wallTimeMs: condition === 'control' ? 20000 : 10000, commandExecutionInteractions: condition === 'control' ? 2 : 1, correctionTurns: condition === 'control' ? 1 : 0, residualRequiredSteps: 0, underlyingChildProcesses: 10 } };
  }));
}
