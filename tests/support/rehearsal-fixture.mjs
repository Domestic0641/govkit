// Fixtures shared by tests/openspec-archive-rehearsal*.test.mjs: a disposable
// repository with an accepted spec and one change, byte snapshots of it, and the
// rehearsal CLI. Split out of the original single file so each file stays inside
// the default file budget.
import './git-isolation.mjs';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const specPath = 'openspec/specs/canary/spec.md';
export const accepted = '# canary Specification\n\n## Purpose\nCanary purpose long enough for strict spec validation to accept it.\n\n## Requirements\n\n### Requirement: Existing behavior\nThe system SHALL preserve behavior.\n\n#### Scenario: First\n- **WHEN** one\n- **THEN** preserve\n\n#### Scenario: Second\n- **WHEN** two\n- **THEN** preserve\n';
export const requirement = name => `### Requirement: ${name}\nThe system SHALL add behavior.\n\n#### Scenario: Added\n- **WHEN** invoked\n- **THEN** add\n`;
export const added = `## ADDED Requirements\n\n${requirement('Added behavior')}`;
export const modified = '## MODIFIED Requirements\n\n' + accepted.split('## Requirements\n\n')[1];

export function git(root, args) {
  const output = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
  assert.equal(output.status, 0, output.stderr);
  return output.stdout.trim();
}
export async function fixture(t, delta = added) {
  const root = await mkdtemp(join(tmpdir(), 'osgk-rehearsal-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  git(root, ['init', '-q', '-b', 'main']);
  await cp(new URL('../../.openspec-kit/config/', import.meta.url), join(root, '.openspec-kit/config'), { recursive: true });
  await mkdir(join(root, 'openspec/specs/canary'), { recursive: true });
  await writeFile(join(root, specPath), accepted);
  const change = join(root, 'openspec/changes/canary-change');
  await mkdir(join(change, 'specs/canary'), { recursive: true });
  await writeFile(join(change, '.openspec.yaml'), 'schema: spec-driven\n');
  await writeFile(join(change, 'proposal.md'), '## Why\n\nCanary.\n\n## What Changes\n\n- Add behavior.\n\n## Capabilities\n\n### Modified Capabilities\n\n- `canary`: Add behavior.\n\n## Impact\n\nIsolated fixture.\n');
  await writeFile(join(change, 'design.md'), '## Context\n\nCanary.\n\n## Goals / Non-Goals\n\n- Goal: archive safely.\n\n## Decisions\n\n- Use the transaction.\n\n## Risks / Trade-offs\n\n- Isolated only.\n');
  await writeFile(join(change, 'tasks.md'), '- [x] 1. Complete\n');
  await writeFile(join(change, 'specs/canary/spec.md'), delta);
  await writeFile(join(root, 'openspec/config.yaml'), 'schema: spec-driven\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Fixture base']);
  return root;
}
export async function bytes(root, prefix = '') {
  const snapshot = {};
  for (const entry of await readdir(join(root, prefix), { withFileTypes: true })) {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) Object.assign(snapshot, await bytes(root, path));
    else snapshot[path] = (await readFile(join(root, path))).toString('base64');
  }
  return snapshot;
}
export async function snapshot(root) {
  return {
    openspec: await bytes(join(root, 'openspec')),
    refs: git(root, ['show-ref']),
    index: (await readFile(join(root, '.git/index'))).toString('base64'),
    objects: Object.keys(await bytes(join(root, '.git/objects'))).sort(),
    status: git(root, ['status', '--porcelain']),
  };
}
export const crlf = text => text.replaceAll('\n', '\r\n');
export const mixedFix = "Convert each listed file to LF line endings (this repository's .gitattributes uses eol=lf), then rerun the rehearsal.";
export const mixedText = 'first\r\nsecond\n';
export async function commitAll(root, message) { git(root, ['add', '.']); git(root, ['commit', '-qm', message]); }
export const rehearsalCli = fileURLToPath(new URL('../../.openspec-kit/bin/openspec-archive-rehearsal.mjs', import.meta.url));
export function cli(root, extra = []) {
  const run = spawnSync(process.execPath, [rehearsalCli, '--change', 'canary-change', '--target-ref', 'target', '--json', ...extra], { cwd: root, encoding: 'utf8' });
  assert.ifError(run.error);
  return { code: run.status, output: JSON.parse(run.stdout) };
}
// A committed stand-in for the archive step: moves the active change to its archive
// destination so checkTree (the whitespace, evidence and merge logic that rehearse()
// calls last) can be exercised in-process, without the three runtime spawns of a full
// rehearsal. rewrite(archivePath) may edit the moved files before the commit.
export async function prepareArchive(root, rewrite) {
  const sourceRef = git(root, ['rev-parse', 'HEAD']);
  const archivePath = 'openspec/changes/archive/2026-01-01-canary-change';
  await mkdir(join(root, 'openspec/changes/archive'), { recursive: true });
  git(root, ['mv', 'openspec/changes/canary-change', archivePath]);
  if (rewrite) await rewrite(archivePath);
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Prepared archive']);
  return { sourceRef, archivePath, prepared: git(root, ['rev-parse', 'HEAD']) };
}
