// Fixtures split out of openspec-archive-rehearsal-roadmap-evidence.test.mjs so each resulting test file stays inside the per-file time limit.
import './git-isolation.mjs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readdir, readFile, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkTree, rehearse, compareSynced, rehearseFromRef } from '../../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { resolveRuntime, runRuntime } from '../../.openspec-kit/lib/openspec-runtime/index.mjs';
import { specPath, accepted, requirement, added, modified, git, fixture, bytes, snapshot, crlf, commitAll, rehearsalCli, cli } from './rehearsal-fixture.mjs';

export const roadmapPath = 'roadmaps/strategy/roadmap.md';

export const roadmap = '# Strategy\n\n## Item 1\n\n- **Status:** Proposed\n';

export async function roadmapFixture(t) {
  const root = await fixture(t);
  await mkdir(join(root, 'roadmaps/strategy'), { recursive: true });
  await writeFile(join(root, roadmapPath), roadmap);
  await writeFile(join(root, 'unrelated.txt'), 'base\n');
  git(root, ['add', roadmapPath, 'unrelated.txt']);
  git(root, ['commit', '-qm', 'Roadmap base']);
  return root;
}

export async function roadmapSnapshot(root) {
  return { ...await snapshot(root), roadmap: await bytes(join(root, 'roadmaps')),
    unrelated: await readFile(join(root, 'unrelated.txt'), 'utf8') };
}

export const capturedPath = 'openspec/changes/canary-change/evidence/live-packet.json';

export async function capturedFixture(t) {
  const root = await fixture(t);
  git(root, ['branch', 'target']);
  await mkdir(join(root, 'openspec/changes/canary-change/evidence'), { recursive: true });
  await writeFile(join(root, capturedPath), '{"captured":true}\n\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Captured output']);
  return root;
}
