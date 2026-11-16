// Fixtures split out of openspec-archive-rehearsal.test.mjs so each resulting test file stays inside the per-file time limit.
import './git-isolation.mjs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, readFile, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { specPath, accepted, requirement, added, modified, git, fixture, bytes, snapshot, crlf, mixedFix, mixedText, commitAll, rehearsalCli, cli } from './rehearsal-fixture.mjs';
import test from 'node:test';
import { checkTree, rehearse, compareSynced, rehearseFromRef } from '../../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { resolveRuntime, runRuntime } from '../../.openspec-kit/lib/openspec-runtime/index.mjs';

export const passingCheck = 'version: 1\ncommand: [node, -e, process.exit(0)]\n';

export const failingCheck = 'version: 1\ncommand: [node, -e, process.exit(7)]\n';

export async function declaredFixture(t, declaration) {
  const root = await fixture(t);
  if (declaration) {
    await mkdir(join(root, '.osgk'), { recursive: true });
    await writeFile(join(root, '.osgk/integration-check.yaml'), declaration);
    await commitAll(root, 'Declared check');
  }
  return root;
}
