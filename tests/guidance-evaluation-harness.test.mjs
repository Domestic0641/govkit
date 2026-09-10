import assert from 'node:assert/strict';
import { mkdtemp as makeTemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import test, { after } from 'node:test';

const tempRoots = new Set();
const mkdtemp = async (...args) => {
  const root = await makeTemp(...args);
  tempRoots.add(root);
  return root;
};
after(async () => Promise.all([...tempRoots].map((root) => rm(root, { recursive: true, force: true }))));

import {
  CONDITIONS,
  aggregateCompleteMatrix,
  assertVisibility,
  bindTrialScore,
  classifyCandidate,
  compareEvaluatorCalibration,
  createProjectionSet,
  freshSessionCommand,
  observeVerifyBoundary,
  renderVerifyPrompt,
  sha256,
  validatePreregistration,
} from './guidance-evaluation-harness.mjs';

const fixtures = JSON.parse(await readFile(new URL('./guidance-evaluation-fixtures.json', import.meta.url), 'utf8'));
const matrixRegistration = JSON.parse(await readFile(new URL('./guidance-evaluation-matrix-registration.json', import.meta.url), 'utf8'));

test('preregistration freezes conditions, repetition, gates, and rerun policy', () => {
  assert.equal(validatePreregistration(fixtures.preregistration), true);
  assert.throws(
    () => validatePreregistration({ ...fixtures.preregistration, improvementThreshold: 0.09 }),
    /exactly 10%/,
  );
  assert.equal(validatePreregistration(matrixRegistration), true);
});

test('known calibration fixtures produce the required classifications', () => {
  for (const fixture of fixtures.calibration) {
    assert.equal(classifyCandidate(fixture).classification, fixture.expected, fixture.id);
  }
  const tied = structuredClone(fixtures.calibration.find(({ id }) => id === 'known-unnecessarily-repetitive'));
  tied.conditions[0].maintenanceSurfaceIds = ['owner', 'duplicate'];
  tied.conditions[0].duplicatedSources = ['duplicate'];
  tied.conditions[1].maintenanceSurfaceIds = ['owner', 'duplicate'];
  tied.conditions[1].duplicatedSources = ['duplicate'];
  tied.conditions[2].maintenanceSurfaceIds = ['owner'];
  tied.conditions[2].duplicatedSources = [];
  assert.equal(classifyCandidate(tied).classification, 'proved');
  tied.conditions[0].duplicatedSources = [];
  assert.equal(classifyCandidate(tied).classification, 'inconclusive');
});

test('projection set comes from one immutable commit and changes only config', async () => {
  const repo = await mkdtemp(join(tmpdir(), 'osgk-guidance-repo-'));
  await mkdir(join(repo, 'openspec'), { recursive: true });
  await writeFile(join(repo, 'openspec', 'config.yaml'), 'schema: spec-driven\nlegacy: true\n');
  await writeFile(join(repo, 'README.md'), 'frozen\n');
  run('git', ['init', '-q'], repo);
  run('git', ['config', 'user.email', 'fixture@example.invalid'], repo);
  run('git', ['config', 'user.name', 'Fixture'], repo);
  run('git', ['add', '.'], repo);
  run('git', ['commit', '-qm', 'fixture'], repo);
  const output = join(await mkdtemp(join(tmpdir(), 'osgk-guidance-output-')), 'projection');
  const fragment = 'context: calibration\n';
  const manifest = await createProjectionSet({
    repoRoot: repo,
    base: 'HEAD',
    outputDir: output,
    candidateFragment: fragment,
    authorizedFinalRemovals: [{
      text: 'legacy: true\n',
      authorizationEvidence: 'fixture owner confirmation',
      owner: 'fixture-owner',
      retainedOwners: ['schema-owner', 'candidate-owner'],
    }],
  });

  assert.equal(Object.keys(manifest.conditions).join(','), CONDITIONS.join(','));
  assert.notEqual(manifest.conditions['injection-only'].configSha256, manifest.conditions['final-candidate'].configSha256);
  assert.notEqual(manifest.conditions.baseline.configSha256, manifest.conditions['injection-only'].configSha256);
  assert.equal(manifest.authorizedFinalRemovals.length, 1);
  assert.equal(manifest.authorizedFinalRemovals[0].authorizationEvidence, 'fixture owner confirmation');
  assert.deepEqual(manifest.authorizedFinalRemovals[0].retainedOwners, ['schema-owner', 'candidate-owner']);
  assert.match(await readFile(join(output, 'injection-only', 'openspec', 'config.yaml'), 'utf8'), /legacy: true[\s\S]+context: calibration/);
  assert.doesNotMatch(await readFile(join(output, 'final-candidate', 'openspec', 'config.yaml'), 'utf8'), /legacy: true/);
  for (const condition of CONDITIONS) {
    assert.equal(await readFile(join(output, condition, 'README.md'), 'utf8'), 'frozen\n');
    const status = run('git', ['status', '--short'], join(output, condition)).stdout.trim();
    assert.equal(status, condition === 'baseline' ? '' : 'M openspec/config.yaml');
  }
  await assert.rejects(
    createProjectionSet({
      repoRoot: repo,
      base: 'HEAD',
      outputDir: `${output}-bad`,
      candidateFragment: fragment,
      authorizedFinalRemovals: [{ text: 'unknown: true\n', authorizationEvidence: 'fixture', owner: 'fixture-owner', retainedOwners: ['schema-owner'] }],
    }),
    /exact non-empty baseline substring/,
  );
  await assert.rejects(
    createProjectionSet({ repoRoot: repo, base: 'HEAD', outputDir: `${output}-unauthorized`, candidateFragment: fragment, authorizedFinalRemovals: [{ text: 'legacy: true\n' }] }),
    /separate authorization evidence/,
  );
});

test('complete matrix rejects missing provenance and derives medians and variability', () => {
  const registration = {
    ...fixtures.preregistration,
    candidate: 'calibration',
    scenarios: ['normal'],
    harnesses: ['codex', 'pi'],
    matrixRun: 0,
  };
  const template = fixtures.calibration[0];
  const trials = [];
  for (const condition of template.conditions) {
    for (const harness of registration.harnesses) {
      for (let trial = 1; trial <= 3; trial += 1) {
        const rawOutput = `${harness}-${condition.name}-${trial}`;
        trials.push({
          harness,
          metadata: { candidate: 'calibration', scenario: 'normal', condition: condition.name, harness, trial, matrixRun: 0 },
          rawOutput,
          rawOutputSha256: sha256(rawOutput),
          score: {
            criticalFailures: condition.criticalFailures,
            requiredBehavior: condition.requiredBehavior,
            firstPassSuccess: true,
            structuralResult: 'pass',
            instructionBytes: Buffer.byteLength(rawOutput),
            efficiency: condition.efficiency,
            duplicatedSources: [],
            maintenanceSurfaces: Array.from({ length: condition.maintenanceSurfaces }, (_, index) => `surface-${index}`),
          },
        });
      }
    }
  }
  const report = aggregateCompleteMatrix(registration, trials);
  assert.equal(report.expectedTrialCount, 18);
  assert.equal(report.classification.classification, 'proved');
  assert.deepEqual(report.conditions[0].variability.toolCalls, { min: 10, max: 10 });
  assert.throws(() => aggregateCompleteMatrix(registration, trials.slice(1)), /incomplete matrix/);
  assert.throws(() => aggregateCompleteMatrix(registration, [...trials, trials[0]]), /duplicate trial/);
  const missingMetric = structuredClone(trials);
  delete missingMetric[0].score.efficiency.outputTokens;
  assert.throws(() => aggregateCompleteMatrix(registration, missingMetric), /preregistered efficiency metrics/);
  const extraDimension = structuredClone(trials);
  extraDimension[0].score.requiredBehavior.unplanned = 1;
  assert.throws(() => aggregateCompleteMatrix(registration, extraDimension), /preregistered required-behavior dimensions/);
  assert.throws(() => aggregateCompleteMatrix({ ...registration, matrixRun: 1 }, trials.map((record) => ({ ...record, metadata: { ...record.metadata, matrixRun: 1 } }))), /prior infrastructure failure/);
  const runner = { ...trials[0] };
  const score = runner.score;
  delete runner.score;
  assert.equal(bindTrialScore(runner, score).score.firstPassSuccess, true);
});

test('visibility and Verify adapters preserve action boundaries and Apply context files', () => {
  const proposal = { action: 'proposal', renderedAgentVisibleInput: { context: 'CALIBRATION_CONTEXT', rules: ['CALIBRATION_PROPOSAL_RULE'] } };
  const design = { action: 'design', renderedAgentVisibleInput: { context: 'CALIBRATION_CONTEXT', rules: null } };
  assert.equal(assertVisibility(proposal, { present: ['CALIBRATION_CONTEXT', 'CALIBRATION_PROPOSAL_RULE'] }), true);
  assert.equal(assertVisibility(design, { present: ['CALIBRATION_CONTEXT'], absent: ['CALIBRATION_PROPOSAL_RULE'] }), true);
  const apply = {
    action: 'apply',
    instructionSha256: 'apply-hash',
    instructionJson: { contextFiles: { proposal: ['/tmp/proposal.md'], tasks: ['/tmp/tasks.md'] } },
    renderedAgentVisibleInput: { context: 'CALIBRATION_CONTEXT', operationGuidance: null },
  };
  const verify = observeVerifyBoundary(apply);
  assert.equal(verify.applyInstructionSha256, 'apply-hash');
  assert.deepEqual(verify.consumedContextFiles, ['/tmp/proposal.md', '/tmp/tasks.md']);
  assert.match(renderVerifyPrompt(verify), /contextFilesConsumed set to 2/);
});

test('fresh-session adapters are read-only, ephemeral, and condition-neutral', () => {
  const codex = freshSessionCommand('codex', { workspace: '/tmp/work', prompt: 'score packet', outputFile: '/tmp/out' });
  assert.ok(codex.args.includes('--ephemeral'));
  assert.ok(codex.args.includes('read-only'));
  assert.ok(codex.args.includes('--ignore-rules'));
  const pi = freshSessionCommand('pi', { workspace: '/tmp/work', prompt: 'score packet', outputFile: '/tmp/out' });
  assert.ok(pi.args.includes('--no-session'));
  assert.ok(pi.args.includes('--no-tools'));
  assert.ok(pi.args.includes('--no-context-files'));
  assert.equal(codex.args.at(-1), pi.args.at(-1));
  const piVerify = freshSessionCommand('pi', { workspace: '/tmp/work', prompt: 'verify packet', outputFile: '/tmp/out', kind: 'verify' });
  assert.ok(piVerify.args.includes('read,grep,find,ls'));
  assert.ok(!piVerify.args.includes('--no-tools'));
  const codexTrial = freshSessionCommand('codex', { workspace: '/tmp/work', prompt: 'trial packet', outputFile: '/tmp/out', kind: 'trial' });
  const piTrial = freshSessionCommand('pi', { workspace: '/tmp/work', prompt: 'trial packet', outputFile: '/tmp/out', kind: 'trial' });
  assert.ok(codexTrial.args.includes('--json'));
  assert.deepEqual(piTrial.args.slice(piTrial.args.indexOf('--mode'), piTrial.args.indexOf('--mode') + 2), ['--mode', 'json']);
});

test('raw evaluator results are checked against separately stored golden expectations', async () => {
  const golden = JSON.parse(await readFile(new URL('./guidance-evaluation-evaluator-golden.json', import.meta.url), 'utf8'));
  const pass = compareEvaluatorCalibration(JSON.stringify(golden), golden);
  assert.deepEqual(pass, { passed: true, mismatches: [], falsePositives: 0, falseNegatives: 0 });
  const fail = compareEvaluatorCalibration(JSON.stringify({ ...golden, A: 'inconclusive', F: 'proved' }), golden);
  assert.equal(fail.passed, false);
  assert.equal(fail.falsePositives, 1);
  assert.equal(fail.falseNegatives, 1);
});

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  return result;
}
