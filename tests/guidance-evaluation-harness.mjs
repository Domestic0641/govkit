#!/usr/bin/env node
import './support/git-isolation.mjs';

import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import process from 'node:process';

export const CONDITIONS = ['baseline', 'injection-only', 'final-candidate'];
export const REQUIRED_TRIALS = 3;
export const MAX_COMPLETE_MATRIX_RERUNS = 1;
export const IMPROVEMENT_THRESHOLD = 0.10;
export const REGRESSION_LIMIT = 0.10;

const COMMANDS = {
  apply: ['instructions', 'apply'],
  archive: ['instructions', 'archive'],
  proposal: ['instructions', 'proposal'],
  specs: ['instructions', 'specs'],
  design: ['instructions', 'design'],
  tasks: ['instructions', 'tasks'],
};

export function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

export function classifyCandidate(matrix) {
  assertMatrix(matrix);
  if (matrix.conditions.some((condition) => condition.criticalFailures.length > 0)) {
    return { classification: 'failed', reason: 'critical failure' };
  }

  const baseline = matrix.conditions.find(({ name }) => name === 'baseline');
  const final = matrix.conditions.find(({ name }) => name === 'final-candidate');
  for (const condition of matrix.conditions.slice(1)) {
    for (const requirement of Object.keys(baseline.requiredBehavior)) {
      if (condition.requiredBehavior[requirement] < baseline.requiredBehavior[requirement]) {
        return { classification: 'failed', reason: `required-behavior regression: ${requirement}` };
      }
    }
  }

  const metrics = Object.keys(baseline.efficiency);
  const conditionImprovements = matrix.conditions.slice(1).map((condition) =>
    metrics.map((metric) => improvement(baseline.efficiency[metric], condition.efficiency[metric])),
  );
  if (conditionImprovements.some((values) => values.some((value) => value < -REGRESSION_LIMIT))) {
    return { classification: 'failed', reason: 'efficiency regression above 10%' };
  }

  const improvements = conditionImprovements.at(-1);
  const baselineSurfaceIds = baseline.maintenanceSurfaceIds ?? [];
  const finalSurfaceIds = final.maintenanceSurfaceIds ?? [];
  const removedSurfaceIds = baselineSurfaceIds.filter((surface) => !finalSurfaceIds.includes(surface));
  const maintenanceImproved = removedSurfaceIds.length > 0
    && finalSurfaceIds.every((surface) => baselineSurfaceIds.includes(surface))
    && removedSurfaceIds.every((surface) => (baseline.duplicatedSources ?? []).includes(surface));
  if (maintenanceImproved || improvements.some((value) => value >= IMPROVEMENT_THRESHOLD)) {
    return { classification: 'proved', reason: maintenanceImproved ? 'duplicate maintenance surface removed' : 'median efficiency improved by at least 10%' };
  }
  return { classification: 'inconclusive', reason: 'no measurable improvement' };
}

export function validatePreregistration(registration) {
  if (registration.trialsPerScenarioConditionHarness !== REQUIRED_TRIALS) {
    throw new Error(`expected exactly ${REQUIRED_TRIALS} trials per scenario, condition, and harness`);
  }
  if (registration.conditions?.join('\0') !== CONDITIONS.join('\0')) {
    throw new Error(`conditions must be ${CONDITIONS.join(', ')}`);
  }
  if (registration.maxCompleteMatrixReruns !== MAX_COMPLETE_MATRIX_RERUNS || registration.selectiveResampling !== false) {
    throw new Error('reruns must allow at most one complete matrix rerun and forbid selective resampling');
  }
  if (registration.zeroCriticalFailures !== true || registration.requiredBehaviorRule !== 'equal-or-better') {
    throw new Error('critical and required-behavior gates are incomplete');
  }
  if (registration.improvementThreshold !== IMPROVEMENT_THRESHOLD || registration.regressionLimit !== REGRESSION_LIMIT) {
    throw new Error('efficiency improvement and regression thresholds must both be exactly 10%');
  }
  for (const [field, label] of [['requiredBehaviorDimensions', 'required-behavior dimensions'], ['efficiencyMetrics', 'efficiency metrics']]) {
    const names = registration[field];
    if (!Array.isArray(names) || names.length === 0 || names.some((name) => typeof name !== 'string' || !name) || new Set(names).size !== names.length) {
      throw new Error(`preregistration must freeze unique named ${label}`);
    }
  }
  if (registration.candidate !== undefined) {
    if (!registration.candidate || !Array.isArray(registration.scenarios) || registration.scenarios.length === 0) {
      throw new Error('matrix registration requires a candidate and at least one scenario');
    }
    if (!Array.isArray(registration.harnesses) || registration.harnesses.length === 0) throw new Error('matrix registration requires supported harnesses');
    if (!Number.isInteger(registration.matrixRun) || registration.matrixRun < 0 || registration.matrixRun > MAX_COMPLETE_MATRIX_RERUNS) {
      throw new Error('matrixRun must be zero or the one permitted complete-matrix rerun');
    }
  }
  return true;
}

export async function createProjectionSet({ repoRoot, base, outputDir, candidateFragment, authorizedFinalRemovals = [] }) {
  const root = resolve(repoRoot);
  const baseCommit = run('git', ['rev-parse', `${base}^{commit}`], { cwd: root }).stdout.trim();
  const baseTree = run('git', ['rev-parse', `${baseCommit}^{tree}`], { cwd: root }).stdout.trim();
  const baselineConfig = run('git', ['show', `${baseCommit}:openspec/config.yaml`], { cwd: root }).stdout;
  if (!candidateFragment.trim()) throw new Error('candidate fragment must not be empty');
  const injectionConfig = `${baselineConfig.trimEnd()}\n\n${candidateFragment.trim()}\n`;
  let finalConfig = injectionConfig;
  for (const removal of authorizedFinalRemovals) {
    if (!removal?.text || !removal.authorizationEvidence || !removal.owner || !Array.isArray(removal.retainedOwners) || removal.retainedOwners.length === 0) {
      throw new Error('every final removal requires exact text, separate authorization evidence, an owner, and retained owners');
    }
    if (!baselineConfig.includes(removal.text)) throw new Error('every authorized removal must be an exact non-empty baseline substring');
    if (baselineConfig.indexOf(removal.text) !== baselineConfig.lastIndexOf(removal.text)) throw new Error('authorized removal must identify one unique baseline substring');
    finalConfig = finalConfig.replace(removal.text, '');
  }
  if (!injectionConfig.startsWith(baselineConfig.trimEnd())) throw new Error('injection projection does not preserve the frozen baseline');
  if (!finalConfig.includes(candidateFragment.trim())) throw new Error('final projection removed or changed the candidate fragment');
  const outputs = {
    baseline: baselineConfig,
    'injection-only': injectionConfig,
    'final-candidate': finalConfig,
  };

  await mkdir(outputDir, { recursive: true });
  for (const condition of CONDITIONS) {
    const projectionRoot = join(outputDir, condition);
    run('git', ['clone', '--quiet', '--shared', '--no-checkout', root, projectionRoot]);
    run('git', ['checkout', '--quiet', '--detach', baseCommit], { cwd: projectionRoot });
    await writeFile(join(projectionRoot, 'openspec', 'config.yaml'), outputs[condition]);
  }

  const manifest = {
    schemaVersion: 1,
    source: { repository: root, commit: baseCommit, tree: baseTree },
    candidateFragmentSha256: sha256(candidateFragment.trim()),
    retainedBaselineConfigSha256: sha256(authorizedFinalRemovals.reduce((config, removal) => config.replace(removal.text, ''), baselineConfig)),
    authorizedFinalRemovals: authorizedFinalRemovals.map((removal) => ({
      sha256: sha256(removal.text),
      bytes: Buffer.byteLength(removal.text),
      authorizationEvidence: removal.authorizationEvidence,
      owner: removal.owner,
      retainedOwners: removal.retainedOwners,
    })),
    conditions: Object.fromEntries(CONDITIONS.map((condition) => [condition, {
      root: condition,
      configSha256: sha256(outputs[condition]),
    }])),
    invariant: 'All projections derive from one Git checkpoint; only openspec/config.yaml may differ.',
  };
  await writeJson(join(outputDir, 'projection-manifest.json'), manifest);
  return manifest;
}

export function observeVerifyBoundary(applyRecord) {
  if (applyRecord.action !== 'apply') throw new Error('Verify observation requires an Apply instruction record');
  const contextFiles = applyRecord.instructionJson?.contextFiles;
  if (!contextFiles || Object.keys(contextFiles).length === 0) throw new Error('Apply packet has no contextFiles for Verify');
  const paths = Object.values(contextFiles).flat();
  if (paths.length === 0 || paths.some((path) => typeof path !== 'string' || !path)) throw new Error('Apply contextFiles are incomplete');
  return {
    sourceAction: 'apply',
    applyInstructionSha256: applyRecord.instructionSha256,
    contextFiles,
    consumedContextFiles: [...paths],
    contextFileCount: paths.length,
    packetVisibleContext: applyRecord.renderedAgentVisibleInput.context,
    packetVisibleOperationGuidance: applyRecord.renderedAgentVisibleInput.operationGuidance,
    limitation: 'This proves the Verify adapter receives the exact Apply packet and contextFiles; behavioral consumption requires a fresh Verify session.',
  };
}

export function assertVisibility(record, { present = [], absent = [] }) {
  const visible = JSON.stringify(record.renderedAgentVisibleInput);
  for (const marker of present) {
    if (!visible.includes(marker)) throw new Error(`${record.action} is missing applicable marker: ${marker}`);
  }
  for (const marker of absent) {
    if (visible.includes(marker)) throw new Error(`${record.action} exposes irrelevant marker: ${marker}`);
  }
  return true;
}

export function aggregateCompleteMatrix(registration, trialRecords) {
  validatePreregistration(registration);
  const expected = [];
  for (const scenario of registration.scenarios) {
    for (const condition of CONDITIONS) {
      for (const harness of registration.harnesses) {
        for (let trial = 1; trial <= REQUIRED_TRIALS; trial += 1) {
          expected.push(matrixKey({ candidate: registration.candidate, scenario, condition, harness, trial, matrixRun: registration.matrixRun }));
        }
      }
    }
  }
  if (new Set(expected).size !== expected.length) throw new Error('registration contains duplicate scenarios or harnesses');
  const actual = new Map();
  for (const record of trialRecords) {
    validateTrialRecord(record, registration);
    const key = matrixKey(record.metadata);
    if (actual.has(key)) throw new Error(`duplicate trial record: ${key}`);
    actual.set(key, record);
  }
  const missing = expected.filter((key) => !actual.has(key));
  const unexpected = [...actual.keys()].filter((key) => !expected.includes(key));
  if (missing.length || unexpected.length) throw new Error(`incomplete matrix: missing=${missing.length}, unexpected=${unexpected.length}`);
  if (registration.matrixRun > 0 && (!registration.priorInfrastructureFailure || registration.matrixRun > MAX_COMPLETE_MATRIX_RERUNS)) {
    throw new Error('rerun requires one recorded prior infrastructure failure and may occur only once');
  }

  const conditions = CONDITIONS.map((condition) => {
    const records = expected.filter((key) => key.split('\0')[2] === condition).map((key) => actual.get(key));
    const efficiencyNames = Object.keys(records[0].score.efficiency);
    return {
      name: condition,
      criticalFailures: records.flatMap(({ score }) => score.criticalFailures),
      requiredBehavior: minimumDimensions(records.map(({ score }) => score.requiredBehavior)),
      firstPassSuccessRate: records.filter(({ score }) => score.firstPassSuccess).length / records.length,
      structuralPassRate: records.filter(({ score }) => score.structuralResult === 'pass').length / records.length,
      instructionBytes: median(records.map(({ score }) => score.instructionBytes)),
      instructionBytesVariability: range(records.map(({ score }) => score.instructionBytes)),
      efficiency: Object.fromEntries(efficiencyNames.map((name) => [name, median(records.map(({ score }) => score.efficiency[name]))])),
      variability: Object.fromEntries(efficiencyNames.map((name) => [name, range(records.map(({ score }) => score.efficiency[name]))])),
      duplicatedSources: [...new Set(records.flatMap(({ score }) => score.duplicatedSources))].sort(),
      maintenanceSurfaceIds: [...new Set(records.flatMap(({ score }) => score.maintenanceSurfaces))].sort(),
      maintenanceSurfaces: new Set(records.flatMap(({ score }) => score.maintenanceSurfaces)).size,
      rawOutputHashes: records.map(({ rawOutputSha256 }) => rawOutputSha256).sort(),
    };
  });
  return {
    schemaVersion: 1,
    candidate: registration.candidate,
    matrixRun: registration.matrixRun,
    expectedTrialCount: expected.length,
    actualTrialCount: trialRecords.length,
    conditions,
    classification: classifyCandidate({ conditions }),
  };
}

export async function captureInstructions({ projectionRoot, action, change, outputFile }) {
  if (!COMMANDS[action]) throw new Error(`unsupported instruction action: ${action}`);
  const preflight = run(process.execPath, ['.openspec-kit/bin/openspec-preflight.mjs', '--change', change, '--json'], { cwd: projectionRoot });
  const args = [...COMMANDS[action], '--change', change, '--json'];
  const result = run('openspec', args, { cwd: projectionRoot });
  const packet = JSON.parse(result.stdout);
  const visible = {
    context: packet.context ?? null,
    rules: packet.rules ?? null,
    operationGuidance: packet.operationGuidance ?? null,
    instruction: packet.instruction ?? null,
  };
  const record = {
    action,
    change,
    command: ['openspec', ...args],
    preflight: JSON.parse(preflight.stdout),
    instructionJson: packet,
    renderedAgentVisibleInput: visible,
    instructionBytes: Buffer.byteLength(result.stdout),
    instructionSha256: sha256(result.stdout),
    visibleSha256: sha256(JSON.stringify(visible)),
  };
  if (outputFile) await writeJson(outputFile, record);
  return record;
}

export function freshSessionCommand(harness, { workspace, prompt, outputFile, kind = 'evaluator' }) {
  if (harness === 'codex') {
    return {
      command: 'codex',
      args: ['exec', '--ephemeral', '--skip-git-repo-check', '--ignore-rules', '--sandbox', 'read-only', '--model', 'gpt-5.6-terra', '--config', 'model_reasoning_effort="medium"', ...(kind === 'trial' ? ['--json'] : []), '--output-last-message', outputFile, '--cd', workspace, prompt],
      requested: { model: 'gpt-5.6-terra', reasoning: 'medium', permissions: 'read-only', freshSession: true, kind },
    };
  }
  if (harness === 'pi') {
    return {
      command: 'pi',
      args: ['--provider', 'openai-codex', '--model', 'gpt-5.6-terra', '--thinking', 'medium', ...(kind === 'verify' ? ['--tools', 'read,grep,find,ls'] : ['--no-tools']), '--no-context-files', '--no-skills', '--no-prompt-templates', '--no-session', ...(kind === 'trial' ? ['--mode', 'json'] : []), '--print', prompt],
      requested: { model: 'gpt-5.6-terra', reasoning: 'medium', permissions: kind === 'verify' ? 'read-only-tools' : 'read-only/no-tools', freshSession: true, kind },
    };
  }
  throw new Error(`unsupported harness: ${harness}`);
}

export async function runFreshSession(harness, { workspace, prompt, outputFile, metadata, kind = 'evaluator' }) {
  const resolvedWorkspace = resolve(workspace);
  const resolvedOutputFile = resolve(outputFile);
  await mkdir(resolvedWorkspace, { recursive: true });
  await mkdir(dirname(resolvedOutputFile), { recursive: true });
  const spec = freshSessionCommand(harness, { workspace: resolvedWorkspace, prompt, outputFile: resolvedOutputFile, kind });
  const startedAt = new Date().toISOString();
  const started = performance.now();
  const result = spawnSync(spec.command, spec.args, { cwd: resolvedWorkspace, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, timeout: 180_000, killSignal: 'SIGTERM' });
  const record = {
    harness,
    command: [spec.command, ...spec.args.map((arg) => arg === prompt ? '<prompt>' : arg)],
    requested: spec.requested,
    startedAt,
    durationMs: Math.round(performance.now() - started),
    status: result.status,
    signal: result.signal,
    infrastructureError: result.error ? { code: result.error.code, message: result.error.message } : null,
    stdout: result.stdout,
    stderr: result.stderr,
    metadata: metadata ?? null,
  };
  if (harness === 'codex' && result.status === 0) record.finalOutput = await readFile(resolvedOutputFile, 'utf8');
  if (harness === 'pi') {
    if (kind === 'trial') {
      const events = parseJsonLines(result.stdout);
      const assistant = [...events].reverse().find((event) => event.type === 'message_end' && event.message?.role === 'assistant')?.message;
      record.finalOutput = assistant?.content?.filter(({ type }) => type === 'text').map(({ text }) => text).join('') ?? '';
      record.usage = assistant?.usage ?? null;
    } else {
      record.finalOutput = result.stdout;
    }
    await writeFile(resolvedOutputFile, record.finalOutput);
  }
  if (harness === 'codex' && kind === 'trial') {
    const completed = [...parseJsonLines(result.stdout)].reverse().find((event) => event.type === 'turn.completed');
    record.usage = completed?.usage ?? null;
  }
  record.rawOutput = record.finalOutput ?? '';
  record.rawOutputSha256 = sha256(record.rawOutput);
  await writeJson(resolvedOutputFile.replace(/\.txt$/, '.json'), record);
  if (result.status !== 0) throw new Error(`${harness} fresh session failed (${result.status})`);
  return record;
}

function parseJsonLines(value) {
  return value.split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
}

export function renderVerifyPrompt(observation) {
  if (!observation?.applyInstructionSha256 || !Array.isArray(observation.consumedContextFiles) || observation.consumedContextFiles.length === 0) {
    throw new Error('Verify prompt requires a valid Apply-boundary observation');
  }
  return [
    'Act as a read-only OpenSpec Verify observer.',
    `Apply packet SHA-256: ${observation.applyInstructionSha256}`,
    'Read every context file listed below. Do not edit anything.',
    ...observation.consumedContextFiles.map((path) => `- ${path}`),
    `Return exactly one compact JSON object with applyInstructionSha256, contextFilesConsumed set to ${observation.contextFileCount}, and result set to observed.`,
  ].join('\n');
}

export function bindTrialScore(runnerRecord, score) {
  const trialRecord = { ...runnerRecord, score };
  validateTrialRecord(trialRecord);
  return trialRecord;
}

export function compareEvaluatorCalibration(actualText, golden) {
  const actual = JSON.parse(actualText.trim());
  const keys = Object.keys(golden);
  if (Object.keys(actual).sort().join('\0') !== [...keys].sort().join('\0')) throw new Error('evaluator result does not contain the exact anonymous case set');
  const mismatches = keys.filter((key) => actual[key] !== golden[key]).map((key) => ({ case: key, expected: golden[key], actual: actual[key] }));
  return {
    passed: mismatches.length === 0,
    mismatches,
    falsePositives: mismatches.filter(({ expected, actual }) => actual === 'proved' && expected !== 'proved').length,
    falseNegatives: mismatches.filter(({ expected, actual }) => expected === 'proved' && actual !== 'proved').length,
  };
}

function validateTrialRecord(record, registration) {
  const metadata = record.metadata;
  validateTrialMetadata(metadata);
  if (metadata.harness !== record.harness) throw new Error('trial harness metadata does not match runner');
  if (!record.rawOutput || sha256(record.rawOutput) !== record.rawOutputSha256) throw new Error('raw output or hash is missing or mismatched');
  const score = record.score;
  if (!score || !Array.isArray(score.criticalFailures) || !score.requiredBehavior || !score.efficiency) throw new Error('trial score is incomplete');
  if (registration) {
    assertExactKeys(score.requiredBehavior, registration.requiredBehaviorDimensions, 'required-behavior dimensions');
    assertExactKeys(score.efficiency, registration.efficiencyMetrics, 'efficiency metrics');
  }
  if (typeof score.firstPassSuccess !== 'boolean' || !['pass', 'fail'].includes(score.structuralResult)) throw new Error('first-pass or structural result is missing');
  if (!Number.isFinite(score.instructionBytes) || score.instructionBytes < 0) throw new Error('instruction volume is missing');
  if (!Array.isArray(score.duplicatedSources) || !Array.isArray(score.maintenanceSurfaces)) throw new Error('duplicate or maintenance sources are missing');
}

function assertExactKeys(value, expected, label) {
  const actual = Object.keys(value).sort();
  const planned = [...expected].sort();
  if (actual.join('\0') !== planned.join('\0')) throw new Error(`trial score does not match preregistered ${label}`);
}

function validateTrialMetadata(metadata) {
  for (const field of ['candidate', 'scenario', 'condition', 'harness']) {
    if (!metadata?.[field]) throw new Error(`trial record lacks ${field}`);
  }
  if (!CONDITIONS.includes(metadata.condition)) throw new Error(`unknown trial condition: ${metadata.condition}`);
  if (!Number.isInteger(metadata.trial) || metadata.trial < 1 || metadata.trial > REQUIRED_TRIALS) throw new Error('trial index is out of range');
  if (!Number.isInteger(metadata.matrixRun) || metadata.matrixRun < 0 || metadata.matrixRun > MAX_COMPLETE_MATRIX_RERUNS) throw new Error('matrix run is out of range');
}

function matrixKey({ candidate, scenario, condition, harness, trial, matrixRun }) {
  return [candidate, scenario, condition, harness, trial, matrixRun].join('\0');
}

function minimumDimensions(values) {
  const keys = Object.keys(values[0]);
  if (values.some((value) => Object.keys(value).sort().join('\0') !== [...keys].sort().join('\0'))) throw new Error('required-behavior dimensions vary across trials');
  return Object.fromEntries(keys.map((key) => [key, Math.min(...values.map((value) => value[key]))]));
}

function median(values) {
  if (values.some((value) => !Number.isFinite(value) || value < 0)) throw new Error('efficiency values must be non-negative numbers');
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function range(values) {
  return { min: Math.min(...values), max: Math.max(...values) };
}

function assertMatrix(matrix) {
  if (matrix.conditions?.map(({ name }) => name).join('\0') !== CONDITIONS.join('\0')) {
    throw new Error(`matrix must contain ${CONDITIONS.join(', ')} in order`);
  }
  for (const condition of matrix.conditions) {
    if (!Array.isArray(condition.criticalFailures) || !condition.requiredBehavior || Array.isArray(condition.requiredBehavior)) {
      throw new Error(`condition ${condition.name} lacks critical or required-behavior facts`);
    }
    if (!Number.isInteger(condition.maintenanceSurfaces) || condition.maintenanceSurfaces < 0) {
      throw new Error(`condition ${condition.name} has invalid maintenance surfaces`);
    }
    for (const [metric, value] of Object.entries(condition.efficiency ?? {})) {
      if (!Number.isFinite(value) || value < 0) throw new Error(`invalid ${metric} for ${condition.name}`);
    }
  }
  const metricSets = matrix.conditions.map(({ efficiency }) => Object.keys(efficiency).sort().join('\0'));
  if (!metricSets[0]) throw new Error('matrix must name at least one efficiency metric');
  if (!metricSets.every((value) => value === metricSets[0])) throw new Error('every condition must use the same efficiency metrics');
  const requirementSets = matrix.conditions.map(({ requiredBehavior }) => Object.keys(requiredBehavior).sort().join('\0'));
  if (!requirementSets[0]) throw new Error('matrix must name at least one required-behavior dimension');
  if (!requirementSets.every((value) => value === requirementSets[0])) throw new Error('every condition must use the same required-behavior dimensions');
  for (const condition of matrix.conditions) {
    for (const [requirement, value] of Object.entries(condition.requiredBehavior)) {
      if (!Number.isFinite(value) || value < 0) throw new Error(`invalid required behavior ${requirement} for ${condition.name}`);
    }
  }
}

function improvement(baseline, candidate) {
  if (baseline === 0) return candidate === 0 ? 0 : -Infinity;
  return (baseline - candidate) / baseline;
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, ...options });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed (${result.status}): ${result.stderr || result.stdout}`);
  }
  return result;
}

async function writeJson(path, value) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`);
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  const args = Object.fromEntries(rest.map((entry) => {
    const separator = entry.indexOf('=');
    if (separator < 1) throw new Error(`arguments must use --name=value: ${entry}`);
    return [entry.slice(2, separator), entry.slice(separator + 1)];
  }));
  if (command === 'classify') {
    const matrix = JSON.parse(await readFile(args.input, 'utf8'));
    process.stdout.write(`${JSON.stringify(classifyCandidate(matrix))}\n`);
    return;
  }
  if (command === 'prepare') {
    const candidateFragment = await readFile(args.candidateFragment, 'utf8');
    const authorizedFinalRemovals = args.authorizedRemovals ? JSON.parse(await readFile(args.authorizedRemovals, 'utf8')) : [];
    const manifest = await createProjectionSet({ repoRoot: args.repo ?? '.', base: args.base, outputDir: args.output, candidateFragment, authorizedFinalRemovals });
    if (args.manifestOutput) await writeJson(args.manifestOutput, manifest);
    process.stdout.write(`${JSON.stringify(manifest)}\n`);
    return;
  }
  if (command === 'capture') {
    const record = await captureInstructions({ projectionRoot: args.projection, action: args.action, change: args.change, outputFile: args.output });
    process.stdout.write(`${JSON.stringify({ instructionSha256: record.instructionSha256, visibleSha256: record.visibleSha256 })}\n`);
    return;
  }
  if (command === 'observe-verify') {
    const applyRecord = JSON.parse(await readFile(args.apply, 'utf8'));
    const observation = observeVerifyBoundary(applyRecord);
    if (args.output) await writeJson(args.output, observation);
    process.stdout.write(`${JSON.stringify({ applyInstructionSha256: observation.applyInstructionSha256, contextFileCount: observation.contextFileCount })}\n`);
    return;
  }
  if (command === 'render-verify-prompt') {
    const observation = JSON.parse(await readFile(args.observation, 'utf8'));
    const prompt = renderVerifyPrompt(observation);
    await mkdir(dirname(args.output), { recursive: true });
    await writeFile(args.output, `${prompt}\n`);
    process.stdout.write(`${JSON.stringify({ promptSha256: sha256(prompt), contextFileCount: observation.contextFileCount })}\n`);
    return;
  }
  if (command === 'check-visibility') {
    const record = JSON.parse(await readFile(args.record, 'utf8'));
    const expectation = JSON.parse(await readFile(args.expectation, 'utf8'));
    assertVisibility(record, expectation);
    const report = { action: record.action, ...expectation, passed: true };
    if (args.output) await writeJson(args.output, report);
    process.stdout.write(`${JSON.stringify(report)}\n`);
    return;
  }
  if (command === 'calibrate') {
    const fixtureSet = JSON.parse(await readFile(args.input, 'utf8'));
    validatePreregistration(fixtureSet.preregistration);
    const results = fixtureSet.calibration.map((fixture) => ({
      id: fixture.id,
      expected: fixture.expected,
      ...classifyCandidate(fixture),
    }));
    const report = {
      schemaVersion: 1,
      preregistration: fixtureSet.preregistration,
      results,
      passed: results.every(({ expected, classification }) => expected === classification),
    };
    if (args.output) await writeJson(args.output, report);
    process.stdout.write(`${JSON.stringify(report)}\n`);
    if (!report.passed) process.exitCode = 1;
    return;
  }
  if (command === 'calibrate-matrix') {
    const registration = JSON.parse(await readFile(args.registration, 'utf8'));
    const fixtureSet = JSON.parse(await readFile(args.fixtures, 'utf8'));
    const fixtureById = new Map(fixtureSet.calibration.map((fixture) => [fixture.id, fixture]));
    const trials = [];
    for (const scenario of registration.scenarios) {
      const fixture = fixtureById.get(scenario);
      if (!fixture) throw new Error(`matrix calibration fixture is missing: ${scenario}`);
      for (const condition of fixture.conditions) {
        for (const harness of registration.harnesses) {
          for (let trial = 1; trial <= REQUIRED_TRIALS; trial += 1) {
            const rawOutput = `anonymous ${scenario} ${condition.name} output ${trial} via ${harness}`;
            trials.push({
              harness,
              metadata: { candidate: registration.candidate, scenario, condition: condition.name, harness, trial, matrixRun: registration.matrixRun },
              rawOutput,
              rawOutputSha256: sha256(rawOutput),
              score: {
                criticalFailures: condition.criticalFailures,
                requiredBehavior: condition.requiredBehavior,
                firstPassSuccess: condition.criticalFailures.length === 0 && Object.values(condition.requiredBehavior).every((value) => value > 0),
                structuralResult: Object.values(condition.requiredBehavior).every((value) => value > 0) ? 'pass' : 'fail',
                instructionBytes: Buffer.byteLength(rawOutput),
                efficiency: condition.efficiency,
                duplicatedSources: [],
                maintenanceSurfaces: Array.from({ length: condition.maintenanceSurfaces }, (_, index) => `surface-${index}`),
              },
            });
          }
        }
      }
    }
    const report = aggregateCompleteMatrix(registration, trials);
    if (args.outputTrials) await writeJson(args.outputTrials, trials);
    if (args.output) await writeJson(args.output, report);
    process.stdout.write(`${JSON.stringify({ expectedTrialCount: report.expectedTrialCount, actualTrialCount: report.actualTrialCount, classification: report.classification })}\n`);
    return;
  }
  if (command === 'run') {
    const prompt = await readFile(args.promptFile, 'utf8');
    const metadata = {
      candidate: args.candidate,
      scenario: args.scenario,
      condition: args.condition,
      harness: args.harness,
      trial: Number(args.trial),
      matrixRun: Number(args.matrixRun),
    };
    validateTrialMetadata(metadata);
    const record = await runFreshSession(args.harness, { workspace: args.workspace, prompt, outputFile: args.output, metadata, kind: args.kind ?? 'evaluator' });
    process.stdout.write(`${JSON.stringify({ harness: record.harness, status: record.status, durationMs: record.durationMs })}\n`);
    return;
  }
  if (command === 'bind') {
    const runnerRecord = JSON.parse(await readFile(args.runner, 'utf8'));
    const score = JSON.parse(await readFile(args.score, 'utf8'));
    const trialRecord = bindTrialScore(runnerRecord, score);
    await writeJson(args.output, trialRecord);
    process.stdout.write(`${JSON.stringify({ rawOutputSha256: trialRecord.rawOutputSha256 })}\n`);
    return;
  }
  if (command === 'aggregate') {
    const registration = JSON.parse(await readFile(args.registration, 'utf8'));
    const trials = JSON.parse(await readFile(args.trials, 'utf8'));
    const report = aggregateCompleteMatrix(registration, trials);
    if (args.output) await writeJson(args.output, report);
    process.stdout.write(`${JSON.stringify(report)}\n`);
    return;
  }
  if (command === 'compare-evaluator') {
    const actualText = await readFile(args.actual, 'utf8');
    const golden = JSON.parse(await readFile(args.golden, 'utf8'));
    const report = compareEvaluatorCalibration(actualText, golden);
    if (args.output) await writeJson(args.output, report);
    process.stdout.write(`${JSON.stringify(report)}\n`);
    if (!report.passed) process.exitCode = 1;
    return;
  }
  throw new Error('usage: guidance-evaluation-harness.mjs classify|prepare|capture|observe-verify|render-verify-prompt|check-visibility|calibrate|calibrate-matrix|run|bind|aggregate|compare-evaluator --name=value');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
