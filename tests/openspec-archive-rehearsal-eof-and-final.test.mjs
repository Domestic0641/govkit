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
import { roadmapPath, roadmap, roadmapFixture, roadmapSnapshot, capturedPath, capturedFixture } from './support/rehearsal-roadmap-fixture.mjs';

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
  const first = cli(root, ['--roadmap-file', roadmapPath]);
  assert.equal(first.output.status, 'whitespace-failed', JSON.stringify(first));
  assert.deepEqual(await roadmapSnapshot(root), prepared);
  await writeFile(join(root, roadmapPath), entry);
  const restored = await roadmapSnapshot(root);
  const withoutOverlay = cli(root, ['--roadmap-file', roadmapPath, '--normalize-spec-eof']);
  assert.equal(withoutOverlay.output.status, 'passed', JSON.stringify(withoutOverlay));
  await writeFile(join(root, roadmapPath), done);
  const retryBefore = await roadmapSnapshot(root);
  const retry = cli(root, ['--roadmap-file', roadmapPath, '--normalize-spec-eof']);
  assert.equal(retry.output.status, 'passed', JSON.stringify(retry));
  assert.notEqual(retry.output.whitespace.tree, withoutOverlay.output.whitespace.tree);
  assert.equal(await readFile(join(root, roadmapPath), 'utf8'), done);
  assert.deepEqual(await roadmapSnapshot(root), retryBefore);
  const failed = cli(root, ['--roadmap-file', roadmapPath, '--normalize-spec-eof',
    '--preserved-evidence', 'openspec/changes/canary-change/evidence/missing.json']);
  assert.equal(failed.output.status, 'setup-failed', JSON.stringify(failed));
  await writeFile(join(root, roadmapPath), entry);
  const afterRestore = await roadmapSnapshot(root);
  // Our writes and git status may refresh index stat metadata; compare staged
  // content separately rather than treating that metadata as restoration bytes.
  assert.equal(git(root, ['diff', '--cached']), '');
  assert.deepEqual({ ...afterRestore, index: null }, { ...restored, index: null });
});

test('standalone final checker preserves quarantine and rechecks trusted evidence after later edits', async t => {
  const root = await capturedFixture(t);
  const sourceRef = git(root, ['rev-parse', 'HEAD']);
  const archivePath = 'openspec/changes/archive/2026-01-01-canary-change';
  await mkdir(join(root, 'openspec/changes/archive'), { recursive: true });
  git(root, ['mv', 'openspec/changes/canary-change', archivePath]);
  git(root, ['commit', '-qm', 'Prepared archive']);
  const prepared = git(root, ['rev-parse', 'HEAD']);
  const options = { sourceRef, change: 'canary-change', archivePath, preservedEvidence: [capturedPath] };
  const before = await snapshot(root);
  const output = checkTree(root, prepared, 'target', process.env, options);
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.ok(output.whitespace.checks.some(check => check.status === 2));
  assert.deepEqual(await snapshot(root), before);
  await writeFile(join(root, archivePath, 'evidence/live-packet.json'), '{"captured":false}\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Later changed capture']);
  const changed = await snapshot(root);
  assert.equal(checkTree(root, 'HEAD', 'target', process.env, options).status, 'setup-failed');
  assert.deepEqual(await snapshot(root), changed);
});

test('archive destination attributes cannot silently transform preserved evidence', async t => {
  const root = await capturedFixture(t);
  await writeFile(join(root, capturedPath), '{"captured":true}\r\n\r\n');
  await writeFile(join(root, '.gitattributes'), 'openspec/changes/canary-change/evidence/* -text\nopenspec/changes/archive/** text eol=lf\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Different source and destination attributes']);
  const before = await snapshot(root);
  const output = cli(root, ['--preserved-evidence', capturedPath]);
  assert.equal(output.output.status, 'setup-failed', JSON.stringify(output));
  assert.match(output.output.detail, /bytes differ/);
  assert.deepEqual(await snapshot(root), before);
});
