import assert from 'node:assert/strict';
import { mkdtemp as makeTemp, mkdir, readFile, rm, stat, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { existsSync, realpathSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import test, { after } from 'node:test';

const tempRoots = new Set();
const mkdtemp = async (...args) => {
  const root = await makeTemp(...args);
  tempRoots.add(root);
  return root;
};
after(async () => Promise.all([...tempRoots].map((root) => rm(root, { recursive: true, force: true }))));

test('OpenSpec archive transaction covers success, warnings, blocking, and retirement', async () => {
  const success = await fixture('success', { delta: addedDelta() });
  const successResult = archive(success.root, 'success', ['--yes']);
  assert.equal(successResult.status, 0, successResult.stderr);
  const successJson = JSON.parse(successResult.stdout).archive;
  assert.equal(successJson.specsUpdated, true);
  assert.equal(await exists(join(success.root, 'openspec', 'changes', 'success')), false);
  assert.equal(await exists(successJson.path), true);
  assert.match(await readFile(join(success.root, 'openspec', 'specs', 'canary', 'spec.md'), 'utf8'), /Requirement: Added behavior/);

  const warning = await fixture('warning', { accepted: acceptedSpec('Original purpose.'), delta: modifiedDelta('Different delta purpose.') });
  const warningResult = archive(warning.root, 'warning', ['--yes']);
  assert.equal(warningResult.status, 0, warningResult.stderr);
  const warningJson = JSON.parse(warningResult.stdout).archive;
  assert.ok(warningJson.warnings.some(value => /delta Purpose ignored/.test(value)));
  assert.match(await readFile(join(warning.root, 'openspec', 'specs', 'canary', 'spec.md'), 'utf8'), /Original purpose/);

  const loss = await fixture('scenario-loss', { accepted: acceptedSpec(), delta: modifiedScenarioLoss() });
  const acceptedBeforeLoss = await readFile(join(loss.root, 'openspec', 'specs', 'canary', 'spec.md'), 'utf8');
  const lossResult = archive(loss.root, 'scenario-loss', ['--yes']);
  assert.notEqual(lossResult.status, 0);
  assert.match(`${lossResult.stdout}\n${lossResult.stderr}`, /validation|scenario/i);
  assert.equal(await readFile(join(loss.root, 'openspec', 'specs', 'canary', 'spec.md'), 'utf8'), acceptedBeforeLoss);
  assert.equal(await exists(join(loss.root, 'openspec', 'changes', 'scenario-loss')), true);

  const declared = await fixture('retire-declared', { accepted: acceptedSpec(), delta: removedDelta(), retireCapabilities: true });
  const declaredResult = archive(declared.root, 'retire-declared', ['--yes']);
  assert.equal(declaredResult.status, 0, declaredResult.stderr);
  assert.equal(await exists(join(declared.root, 'openspec', 'specs', 'canary', 'spec.md')), false);

  const refused = await fixture('retire-refused', { accepted: acceptedSpec(), delta: removedDelta() });
  const refusedResult = archive(refused.root, 'retire-refused', ['--yes']);
  assert.notEqual(refusedResult.status, 0);
  assert.match(`${refusedResult.stdout}\n${refusedResult.stderr}`, /retire_capabilities/);
  assert.equal(await exists(join(refused.root, 'openspec', 'specs', 'canary', 'spec.md')), true);
  assert.equal(await exists(join(refused.root, 'openspec', 'changes', 'retire-refused')), true);
});

test('noninteractive diagnostics preserve flags and collision leaves no partial state', async () => {
  const incomplete = await fixture('incomplete', { skipSpecs: true, incompleteTask: true });
  const blocked = archive(incomplete.root, 'incomplete');
  assert.notEqual(blocked.status, 0);
  const blockedJson = JSON.parse(blocked.stdout).status[0];
  assert.equal(blockedJson.code, 'archive_tasks_incomplete');
  assert.match(blockedJson.fix, /rerun with --yes/);
  assert.equal(await exists(join(incomplete.root, 'openspec', 'changes', 'incomplete')), true);
  const resumed = archive(incomplete.root, 'incomplete', ['--yes']);
  assert.equal(resumed.status, 0, resumed.stderr);

  const skipped = await fixture('skip-update', { accepted: acceptedSpec(), delta: modifiedDelta(), incompleteTask: false });
  const acceptedBeforeSkip = await readFile(join(skipped.root, 'openspec', 'specs', 'canary', 'spec.md'), 'utf8');
  const skippedResult = archive(skipped.root, 'skip-update', ['--yes', '--skip-specs']);
  assert.equal(skippedResult.status, 0, skippedResult.stderr);
  assert.equal(await readFile(join(skipped.root, 'openspec', 'specs', 'canary', 'spec.md'), 'utf8'), acceptedBeforeSkip);

  const collision = await fixture('collision', { delta: addedDelta() });
  const date = new Date().toISOString().slice(0, 10);
  const collisionPath = join(collision.root, 'openspec', 'changes', 'archive', `${date}-collision`);
  await mkdir(collisionPath, { recursive: true });
  const collisionResult = archive(collision.root, 'collision', ['--yes']);
  assert.notEqual(collisionResult.status, 0);
  assert.equal(await exists(join(collision.root, 'openspec', 'changes', 'collision')), true);
  assert.equal(await exists(join(collision.root, 'openspec', 'specs', 'canary', 'spec.md')), false);
});

test('qualified runtime contains snapshot rollback and partial-state recovery paths', async () => {
  const executable = spawnSync('sh', ['-c', 'command -v openspec'], { encoding: 'utf8' }).stdout.trim();
  // Walk up from the real executable to the package that holds dist/core/archive.js;
  // a `find` over the install prefix took 6-30 s and checked nothing more.
  let source = '';
  for (let dir = dirname(realpathSync(executable)); dir !== dirname(dir); dir = dirname(dir)) {
    const candidate = join(dir, 'dist', 'core', 'archive.js');
    if (existsSync(candidate)) { source = candidate; break; }
  }
  assert.notEqual(source, '');
  const text = await readFile(source, 'utf8');
  assert.match(text, /captureSpecSnapshots/);
  assert.match(text, /restoreSpecSnapshots/);
  assert.match(text, /moveDirectory\(archivePath, changeDir\)/);
  assert.match(text, /Rollback also failed/);
});

test('injected cross-device move failure restores specs and active change', async () => {
  const rollback = await fixture('rollback', { accepted: acceptedSpec(), delta: modifiedDelta() });
  const acceptedPath = join(rollback.root, 'openspec', 'specs', 'canary', 'spec.md');
  const acceptedBefore = await readFile(acceptedPath, 'utf8');
  const archiveTarget = await mkdtemp('/dev/shm/osgk-archive-rollback-');
  await symlink(archiveTarget, join(rollback.root, 'openspec', 'changes', 'archive'));
  const fifo = join(rollback.root, 'openspec', 'changes', 'rollback', 'unsupported-fifo');
  const fifoResult = spawnSync('mkfifo', [fifo], { encoding: 'utf8' });
  assert.equal(fifoResult.status, 0, fifoResult.stderr);

  const result = archive(rollback.root, 'rollback', ['--yes']);
  assert.notEqual(result.status, 0);
  assert.equal(await readFile(acceptedPath, 'utf8'), acceptedBefore);
  assert.equal(await exists(join(rollback.root, 'openspec', 'changes', 'rollback')), true);
  assert.equal(await exists(join(archiveTarget, `${new Date().toISOString().slice(0, 10)}-rollback`)), false);
});

async function fixture(name, options = {}) {
  const root = await mkdtemp(join(tmpdir(), 'osgk-archive-'));
  const change = join(root, 'openspec', 'changes', name);
  await mkdir(change, { recursive: true });
  const metadata = ['schema: spec-driven'];
  if (options.skipSpecs) metadata.push('skip_specs: true');
  if (options.retireCapabilities) metadata.push('retire_capabilities: true');
  await writeFile(join(change, '.openspec.yaml'), `${metadata.join('\n')}\n`);
  await writeFile(join(change, 'proposal.md'), proposal());
  await writeFile(join(change, 'design.md'), '## Context\n\nCanary.\n\n## Goals / Non-Goals\n\n- Goal: archive safely.\n\n## Decisions\n\n- Use the transaction.\n\n## Risks / Trade-offs\n\n- Isolated only.\n');
  await writeFile(join(change, 'tasks.md'), options.incompleteTask ? '- [ ] 1. Pending\n' : '- [x] 1. Complete\n');
  if (options.delta) {
    await mkdir(join(change, 'specs', 'canary'), { recursive: true });
    await writeFile(join(change, 'specs', 'canary', 'spec.md'), options.delta);
  }
  if (options.accepted) {
    await mkdir(join(root, 'openspec', 'specs', 'canary'), { recursive: true });
    await writeFile(join(root, 'openspec', 'specs', 'canary', 'spec.md'), options.accepted);
  }
  return { root };
}

function archive(root, name, flags = []) {
  return spawnSync('openspec', ['archive', name, '--json', ...flags], { cwd: root, encoding: 'utf8' });
}

async function exists(path) {
  try { await stat(path); return true; } catch { return false; }
}

function proposal() {
  return '## Why\n\nCanary.\n\n## What Changes\n\n- Exercise archive.\n\n## Capabilities\n\n### New Capabilities\n\n- `canary`: Canary behavior.\n\n## Impact\n\nIsolated temporary root only.\n';
}

function acceptedSpec(purpose = 'Canary purpose.') {
  return `# canary Specification\n\n## Purpose\n${purpose}\n\n## Requirements\n\n### Requirement: Existing behavior\nThe system SHALL preserve behavior.\n\n#### Scenario: First\n- **WHEN** one\n- **THEN** preserve\n\n#### Scenario: Second\n- **WHEN** two\n- **THEN** preserve\n`;
}

function addedDelta() {
  return '## Purpose\nCanary purpose.\n\n## ADDED Requirements\n\n### Requirement: Added behavior\nThe system SHALL add behavior.\n\n#### Scenario: Added\n- **WHEN** invoked\n- **THEN** add\n';
}

function modifiedDelta(purpose = '') {
  return `${purpose ? `## Purpose\n${purpose}\n\n` : ''}## MODIFIED Requirements\n\n### Requirement: Existing behavior\nThe system SHALL preserve improved behavior.\n\n#### Scenario: First\n- **WHEN** one\n- **THEN** preserve\n\n#### Scenario: Second\n- **WHEN** two\n- **THEN** preserve\n`;
}

function modifiedScenarioLoss() {
  return '## MODIFIED Requirements\n\n### Requirement: Existing behavior\nThe system SHALL preserve behavior.\n\n#### Scenario: First\n- **WHEN** one\n- **THEN** preserve\n';
}

function removedDelta() {
  return '## REMOVED Requirements\n\n### Requirement: Existing behavior\n**Reason**: Retire canary.\n**Migration**: Restore the isolated fixture.\n';
}
