import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { resolveExecutable, run } from '../.openspec-kit/bin/openspec-preflight.mjs';

const openspecExecutable = await resolveExecutable('openspec');

const skills = {
  initiate: '.agents/skills/osgk-change-initiate/SKILL.md',
  planReview: '.agents/skills/osgk-plan-review/SKILL.md',
  update: '.agents/skills/osgk-change-update/SKILL.md',
  execute: '.agents/skills/osgk-change-execute/SKILL.md',
  changeReview: '.agents/skills/osgk-change-review/SKILL.md',
  complete: '.agents/skills/osgk-change-complete/SKILL.md'
};

test('lifecycle owners preserve the reviewed feature-policy chain', async () => {
  const text = Object.fromEntries(await Promise.all(Object.entries(skills).map(async ([name, path]) => [name, await readFile(path, 'utf8')])));
  assert.match(text.initiate, /Set `skip_specs: true` only when the outcome preserves every\s+accepted behavior contract/);
  assert.match(text.planReview, /Verify the plan's `skip_specs` classification against accepted behavior/);
  assert.match(text.update, /Reassess `skip_specs` after every complete-plan correction/);
  assert.match(text.execute, /compare actual behavior with the reviewed\r?\n   `skip_specs` classification/);
  assert.match(text.changeReview, /compare delivered behavior with the `skip_specs`\r?\n   classification approved by the latest valid Plan Review/);
  assert.match(text.complete, /`retire_capabilities: true` is consumed only for an\r?\n  explicitly planned and accepted retirement/);
  for (const value of Object.values(text)) assert.doesNotMatch(value, /readdir.*tasks|glob.*specs|top-level task parser/i);
});

test('isolated OpenSpec canaries expose skip, conflict, nested progress, and scenario loss', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-feature-policy-'));
  await mkdir(join(root, 'openspec', 'changes'), { recursive: true });
  await mkdir(join(root, 'openspec', 'specs', 'nested', 'capability'), { recursive: true });
  await writeFile(join(root, 'openspec', 'specs', 'nested', 'capability', 'spec.md'), acceptedSpec());

  await createChange(root, 'valid-skip', { skipSpecs: true });
  const validStatus = command(root, ['status', '--change', 'valid-skip', '--json']);
  assert.equal(validStatus.status, 0, validStatus.stderr);
  const valid = JSON.parse(validStatus.stdout);
  assert.equal(valid.isPlanningComplete, true);
  assert.equal(valid.artifacts.find(artifact => artifact.id === 'specs').status, 'skipped');
  assert.equal(command(root, ['validate', 'valid-skip', '--strict', '--json']).status, 0);
  const skippedInstructions = command(root, ['instructions', 'specs', '--change', 'valid-skip', '--json']);
  assert.equal(skippedInstructions.status, 0, skippedInstructions.stderr);
  const skipped = JSON.parse(skippedInstructions.stdout);
  assert.equal(skipped.skipped, true);
  assert.match(skipped.warning, /Do not create spec files/);

  await createChange(root, 'skip-conflict', { skipSpecs: true, delta: addedDelta() });
  const conflict = command(root, ['validate', 'skip-conflict', '--strict', '--json']);
  assert.notEqual(conflict.status, 0);
  assert.match(`${conflict.stdout}\n${conflict.stderr}`, /skip_specs.*spec files exist/i);

  await createChange(root, 'nested-progress', { delta: addedDelta(), incompleteNestedTask: true });
  const apply = command(root, ['instructions', 'apply', '--change', 'nested-progress', '--json']);
  assert.equal(apply.status, 0, apply.stderr);
  const applyValue = JSON.parse(apply.stdout);
  assert.equal(applyValue.progress.remaining, 1);
  assert.ok(applyValue.contextFiles.specs.some(path => path.replaceAll('\\', '/').endsWith('/specs/area/nested-capability/spec.md')));

  await createChange(root, 'scenario-loss', { delta: modifiedWithScenarioLoss() });
  const loss = command(root, ['validate', 'scenario-loss', '--strict', '--json']);
  assert.notEqual(loss.status, 0);
  assert.match(`${loss.stdout}\n${loss.stderr}`, /scenario/i);

  await createChange(root, 'complete-modification', { delta: completeModification() });
  assert.equal(command(root, ['validate', 'complete-modification', '--strict', '--json']).status, 0);

  await createChange(root, 'supported-rename', { delta: renamedRequirement() });
  assert.equal(command(root, ['validate', 'supported-rename', '--strict', '--json']).status, 0);

  await createChange(root, 'retirement-declared', { retireCapabilities: true, delta: removedRequirement() });
  await createChange(root, 'retirement-refused', { delta: removedRequirement() });
  const declared = await readFile(join(root, 'openspec', 'changes', 'retirement-declared', '.openspec.yaml'), 'utf8');
  const refused = await readFile(join(root, 'openspec', 'changes', 'retirement-refused', '.openspec.yaml'), 'utf8');
  assert.match(declared, /retire_capabilities: true/);
  assert.doesNotMatch(refused, /retire_capabilities/);
});

async function createChange(root, name, options = {}) {
  const change = join(root, 'openspec', 'changes', name);
  await mkdir(change, { recursive: true });
  const metadata = ['schema: spec-driven'];
  if (options.skipSpecs) metadata.push('skip_specs: true');
  if (options.retireCapabilities) metadata.push('retire_capabilities: true');
  await writeFile(join(change, '.openspec.yaml'), `${metadata.join('\n')}\n`);
  await writeFile(join(change, 'proposal.md'), '## Why\n\nCanary.\n\n## What Changes\n\n- Test policy.\n\n## Capabilities\n\n### New Capabilities\n\n- `canary`: Test.\n\n## Impact\n\nNone.\n');
  await writeFile(join(change, 'design.md'), '## Context\n\nCanary.\n\n## Goals / Non-Goals\n\n- Goal: test.\n\n## Decisions\n\n- Use upstream.\n\n## Risks / Trade-offs\n\n- None.\n');
  const tasks = options.incompleteNestedTask ? '- [x] 1. Parent\n  - [ ] 1.1 Nested proof\n' : '- [x] 1. Complete\n';
  await writeFile(join(change, 'tasks.md'), tasks);
  if (options.delta) {
    const path = options.delta.includes('Nested behavior')
      ? join(change, 'specs', 'nested', 'capability', 'spec.md')
      : join(change, 'specs', 'area', 'nested-capability', 'spec.md');
    await mkdir(resolve(path, '..'), { recursive: true });
    await writeFile(path, options.delta);
  }
}

function command(root, args) {
  return run(openspecExecutable, args, false, { cwd: root });
}

function acceptedSpec() {
  return '# nested/capability Specification\n\n## Purpose\nTest.\n\n## Requirements\n\n### Requirement: Nested behavior\nThe system SHALL preserve nesting.\n\n#### Scenario: First\n- **WHEN** one\n- **THEN** preserve\n\n#### Scenario: Second\n- **WHEN** two\n- **THEN** preserve\n';
}

function addedDelta() {
  return '## ADDED Requirements\n\n### Requirement: Canary behavior\nThe system SHALL test policy.\n\n#### Scenario: Works\n- **WHEN** invoked\n- **THEN** pass\n';
}

function modifiedWithScenarioLoss() {
  return '## MODIFIED Requirements\n\n### Requirement: Nested behavior\nThe system SHALL preserve nesting.\n\n#### Scenario: First\n- **WHEN** one\n- **THEN** preserve\n';
}

function completeModification() {
  return '## MODIFIED Requirements\n\n### Requirement: Nested behavior\nThe system SHALL preserve nesting and report it.\n\n#### Scenario: First\n- **WHEN** one\n- **THEN** preserve\n\n#### Scenario: Second\n- **WHEN** two\n- **THEN** preserve\n';
}

function renamedRequirement() {
  return '## RENAMED Requirements\n\n- FROM: `### Requirement: Nested behavior`\n- TO: `### Requirement: Renamed nested behavior`\n';
}

function removedRequirement() {
  return '## REMOVED Requirements\n\n### Requirement: Nested behavior\n**Reason**: Canary retirement.\n**Migration**: Restore from the isolated fixture.\n';
}
