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

test('selected uncommitted roadmap conflict participates in function and CLI rehearsal, but no-option keeps HEAD behavior', async t => {
  const root = await roadmapFixture(t);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, roadmapPath), roadmap.replace('Proposed', 'Proposed; T-side note'));
  git(root, ['add', roadmapPath]);
  git(root, ['commit', '-qm', 'Target status change']);
  git(root, ['checkout', '--detach', base]);
  await writeFile(join(root, roadmapPath), roadmap.replace('Proposed', 'Done; [canary-change](../../openspec/changes/archive/example).'));
  const before = await roadmapSnapshot(root);
  const omitted = await rehearse(root, 'canary-change', 'target');
  assert.equal(omitted.status, 'passed', JSON.stringify(omitted));
  const included = await rehearse(root, 'canary-change', 'target', roadmapPath);
  assert.equal(included.status, 'merge-conflict', JSON.stringify(included));
  assert.deepEqual(included.paths, [roadmapPath]);
  const publicResult = cli(root, ['--roadmap-file', roadmapPath]);
  assert.equal(publicResult.code, 1);
  assert.equal(publicResult.output.status, 'merge-conflict');
  assert.deepEqual(publicResult.output.paths, [roadmapPath]);
  assert.deepEqual(await roadmapSnapshot(root), before);
});

test('selected roadmap passes while unrelated conflicting working-tree and index edits stay excluded', async t => {
  const root = await roadmapFixture(t);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, 'unrelated.txt'), 'target\n');
  git(root, ['add', 'unrelated.txt']);
  git(root, ['commit', '-qm', 'Target unrelated change']);
  git(root, ['checkout', '--detach', base]);
  await writeFile(join(root, roadmapPath), roadmap.replace('Proposed', 'Done'));
  await writeFile(join(root, 'unrelated.txt'), 'conflicting local text\n');
  git(root, ['add', 'unrelated.txt']);
  const before = await roadmapSnapshot(root);
  const result = cli(root, ['--roadmap-file', roadmapPath]);
  assert.equal(result.code, 0, JSON.stringify(result));
  assert.equal(result.output.status, 'passed');
  assert.deepEqual(await roadmapSnapshot(root), before);
});

test('roadmap input rejects missing, untracked, outside, duplicate and symlink selections without real effects', async t => {
  const root = await roadmapFixture(t);
  git(root, ['branch', 'target']);
  await mkdir(join(root, 'roadmaps/untracked'), { recursive: true });
  await writeFile(join(root, 'roadmaps/untracked/roadmap.md'), roadmap);
  const before = await roadmapSnapshot(root);
  for (const input of ['../roadmaps/strategy/roadmap.md', '/roadmaps/strategy/roadmap.md', 'unrelated.txt', 'roadmaps/strategy/../strategy/roadmap.md', 'roadmaps/missing/roadmap.md', 'roadmaps/untracked/roadmap.md', [], '']) {
    const result = await rehearse(root, 'canary-change', 'target', input);
    assert.equal(result.status, 'setup-failed', JSON.stringify({ input, result }));
  }
  for (const args of [['--roadmap-file'], ['--roadmap-file', roadmapPath, '--roadmap-file', roadmapPath]]) {
    const result = cli(root, args);
    assert.equal(result.code, 1);
    assert.equal(result.output.status, 'setup-failed');
  }
  assert.deepEqual(await roadmapSnapshot(root), before);
  if (process.platform === 'win32') return; // Symlink privilege is not assumed on Windows.
  await rm(join(root, roadmapPath));
  await symlink(join(root, 'unrelated.txt'), join(root, roadmapPath));
  assert.equal((await rehearse(root, 'canary-change', 'target', roadmapPath)).status, 'setup-failed');
  await rm(join(root, roadmapPath));
  await writeFile(join(root, roadmapPath), roadmap);
  await symlink(join(root, 'roadmaps/strategy'), join(root, 'roadmaps/linked'));
  assert.equal((await rehearse(root, 'canary-change', 'target', 'roadmaps/linked/roadmap.md')).status, 'setup-failed');
});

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
  const result = await rehearse(root, 'canary-change', 'target', roadmapPath);
  assert.equal(result.status, 'merge-conflict', JSON.stringify(result));
  assert.deepEqual(result.paths, [roadmapPath]);
  const publicResult = cli(root, ['--roadmap-file', roadmapPath]);
  assert.equal(publicResult.code, 1);
  assert.equal(publicResult.output.status, 'merge-conflict');
  assert.deepEqual(publicResult.output.paths, [roadmapPath]);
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
  assert.deepEqual(await snapshot(root), before);
});
