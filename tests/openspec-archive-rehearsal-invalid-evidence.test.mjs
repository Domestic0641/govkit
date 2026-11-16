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
import { capturedPath, capturedFixture } from './support/rehearsal-roadmap-fixture.mjs';

test('invalid evidence claims fail closed even without raw whitespace findings', async t => {
  const root = await capturedFixture(t);
  for (const path of ['source.txt', capturedPath + '.missing', capturedPath.replace('/evidence/', '/evidence/../evidence/')]) {
    assert.equal(cli(root, ['--preserved-evidence', path]).output.status, 'setup-failed');
  }
  assert.equal(cli(root, ['--preserved-evidence', capturedPath, '--preserved-evidence', capturedPath]).output.status, 'setup-failed');
  await writeFile(join(root, capturedPath), '{"captured":false}\n');
  const before = await snapshot(root);
  const changed = cli(root, ['--preserved-evidence', capturedPath]);
  assert.equal(changed.output.status, 'setup-failed');
  assert.match(changed.output.detail, /bytes differ/);
  assert.deepEqual(await snapshot(root), before);
  const hash = git(root, ['rev-parse', `HEAD:${capturedPath}`]);
  git(root, ['update-index', '--cacheinfo', `120000,${hash},${capturedPath}`]);
  git(root, ['commit', '-qm', 'Nonregular evidence']);
  assert.equal(cli(root, ['--preserved-evidence', capturedPath]).output.status, 'setup-failed');
});
