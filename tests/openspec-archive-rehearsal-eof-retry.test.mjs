import './support/git-isolation.mjs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, readFile, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkTree, rehearse, compareSynced, rehearseFromRef } from '../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { resolveRuntime, runRuntime } from '../.openspec-kit/lib/openspec-runtime/index.mjs';
import { specPath, accepted, requirement, added, modified, git, fixture, bytes, snapshot, crlf, mixedFix, mixedText, commitAll, rehearsalCli, cli, prepareArchive } from './support/rehearsal-fixture.mjs';
import { roadmapPath, roadmap, roadmapFixture, roadmapSnapshot, capturedPath, capturedFixture } from './support/rehearsal-roadmap-fixture.mjs';
import { passingCheck, failingCheck, declaredFixture } from './support/rehearsal-declared-fixture.mjs';

// Writes and git status may refresh index stat metadata, so snapshots are compared without it.
const noIndex = snap => ({ ...snap, index: null });

test('EOF retry re-prepares the same roadmap overlay and restores entry state after failure', async t => {
  const root = await roadmapFixture(t);
  git(root, ['branch', 'target']);
  await mkdir(join(root, 'openspec/specs/untouched'), { recursive: true });
  await writeFile(join(root, 'openspec/specs/untouched/spec.md'), accepted + '\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Branch adds surplus spec EOF']);
  const entry = await readFile(join(root, roadmapPath));
  const done = roadmap.replace('Proposed', 'Done');
  await writeFile(join(root, roadmapPath), done);
  const prepared = await roadmapSnapshot(root);
  // First attempt, with the prepared overlay and without the EOF option: whitespace stops it.
  const first = await rehearse(root, 'canary-change', 'target', roadmapPath);
  assert.equal(first.status, 'whitespace-failed', JSON.stringify(first));
  assert.deepEqual(noIndex(await roadmapSnapshot(root)), noIndex(prepared));
  await writeFile(join(root, roadmapPath), entry);
  const restored = await roadmapSnapshot(root);
  // The same attempt at entry state differs only in the overlay, so the merged trees differ only by it.
  const withoutOverlay = await rehearse(root, 'canary-change', 'target', roadmapPath);
  assert.equal(withoutOverlay.status, 'whitespace-failed', JSON.stringify(withoutOverlay));
  assert.notEqual(first.whitespace.tree, withoutOverlay.whitespace.tree);
  assert.deepEqual(noIndex(await roadmapSnapshot(root)), noIndex(restored));
  await writeFile(join(root, roadmapPath), done);
  const retryBefore = await roadmapSnapshot(root);
  const retry = cli(root, ['--roadmap-file', roadmapPath, '--normalize-spec-eof']);
  assert.equal(retry.output.status, 'passed', JSON.stringify(retry));
  assert.equal(await readFile(join(root, roadmapPath), 'utf8'), done);
  assert.deepEqual(noIndex(await roadmapSnapshot(root)), noIndex(retryBefore));
  const failed = await rehearse(root, 'canary-change', 'target', roadmapPath,
    { normalizeSpecEof: true, preservedEvidence: ['openspec/changes/canary-change/evidence/missing.json'] });
  assert.equal(failed.status, 'setup-failed', JSON.stringify(failed));
  await writeFile(join(root, roadmapPath), entry);
  const afterRestore = await roadmapSnapshot(root);
  // Our writes and git status may refresh index stat metadata; compare staged
  // content separately rather than treating that metadata as restoration bytes.
  assert.equal(git(root, ['diff', '--cached']), '');
  assert.deepEqual({ ...afterRestore, index: null }, { ...restored, index: null });
});
