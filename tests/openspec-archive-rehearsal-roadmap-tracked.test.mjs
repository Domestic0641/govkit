import './support/git-isolation.mjs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readdir, readFile, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkTree, rehearse, compareSynced, rehearseFromRef } from '../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { resolveRuntime, runRuntime } from '../.openspec-kit/lib/openspec-runtime/index.mjs';
import { specPath, accepted, requirement, added, modified, git, fixture, bytes, snapshot, crlf, commitAll, rehearsalCli, cli } from './support/rehearsal-fixture.mjs';
import { roadmapPath, roadmap, roadmapFixture, roadmapSnapshot } from './support/rehearsal-roadmap-fixture.mjs';

test('roadmap tracked only at T reaches add/add merge evaluation without touching the real repository', async t => {
  const root = await roadmapFixture(t);
  git(root, ['rm', roadmapPath]);
  git(root, ['commit', '-qm', 'Branch has no roadmap']);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await mkdir(join(root, 'roadmaps/strategy'), { recursive: true });
  await writeFile(join(root, roadmapPath), roadmap);
  git(root, ['add', roadmapPath]);
  git(root, ['commit', '-qm', 'Target introduces roadmap']);
  git(root, ['checkout', '--detach', base]);
  await mkdir(join(root, 'roadmaps/strategy'), { recursive: true });
  await writeFile(join(root, roadmapPath), roadmap.replace('Proposed', 'Done'));
  const before = await roadmapSnapshot(root);
  // The CLI prints the function's result as JSON, so one run covers both.
  const result = cli(root, ['--roadmap-file', roadmapPath]);
  assert.equal(result.code, 1);
  assert.equal(result.output.status, 'merge-conflict', JSON.stringify(result));
  assert.deepEqual(result.output.paths, [roadmapPath]);
  assert.deepEqual(await roadmapSnapshot(root), before);
  // Model the completion workflow's absence restoration, not a helper side effect.
  await rm(join(root, roadmapPath));
  const restored = await roadmapSnapshot(root);
  const retry = await rehearse(root, 'canary-change', 'target');
  assert.equal(retry.status, 'passed', JSON.stringify(retry));
  assert.deepEqual(await roadmapSnapshot(root), restored);
});

test('nonregular HEAD source cannot fall through to regular T, and nonregular T is rejected', async t => {
  const root = await roadmapFixture(t);
  // A committed symlink-mode entry can be modeled without host symlink privileges.
  const hash = git(root, ['rev-parse', `HEAD:${roadmapPath}`]);
  git(root, ['branch', 'target']);
  git(root, ['update-index', '--cacheinfo', `120000,${hash},${roadmapPath}`]);
  git(root, ['commit', '-qm', 'Nonregular HEAD entry']);
  const before = await roadmapSnapshot(root);
  const rejected = await rehearse(root, 'canary-change', 'target', roadmapPath);
  assert.equal(rejected.status, 'setup-failed');
  assert.deepEqual(await roadmapSnapshot(root), before);
  git(root, ['branch', 'nonregular-target']);
  git(root, ['rm', '--cached', roadmapPath]);
  git(root, ['commit', '-qm', 'No HEAD source']);
  const absent = await roadmapSnapshot(root);
  const targetRejected = await rehearse(root, 'canary-change', 'nonregular-target', roadmapPath);
  assert.equal(targetRejected.status, 'setup-failed');
  assert.deepEqual(await roadmapSnapshot(root), absent);
});

test('real CLI detects inherited archived JSON and non-spec branch whitespace before archive', async t => {
  const root = await fixture(t);
  git(root, ['branch', 'target']);
  await mkdir(join(root, 'openspec/changes/canary-change/evidence'), { recursive: true });
  await writeFile(join(root, 'openspec/changes/canary-change/evidence/live-packet.json'), '{"captured":true}\n\n');
  await writeFile(join(root, 'source.txt'), 'ordinary source  \n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Incident-shaped branch content']);
  const before = await snapshot(root);
  const output = cli(root);
  assert.equal(output.code, 1);
  assert.equal(output.output.status, 'whitespace-failed', JSON.stringify(output));
  assert.ok(output.output.paths.some(path => /archive\/.*canary-change\/evidence\/live-packet.json$/.test(path)));
  assert.ok(output.output.paths.includes('source.txt'));
  // The CLI reports the advisory hint that the in-process hints test checks in full.
  assert.deepEqual(output.output.whitespace.findings.find(item => /evidence\/live-packet\.json$/.test(item.path)).hint,
    { kind: 'preserved-evidence-candidate', sourcePath: 'openspec/changes/canary-change/evidence/live-packet.json' });
  assert.deepEqual(await snapshot(root), before);
});
