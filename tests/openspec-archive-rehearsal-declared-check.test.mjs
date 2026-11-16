import './support/git-isolation.mjs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, readFile, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { specPath, accepted, requirement, added, modified, git, fixture, bytes, snapshot, crlf, mixedFix, mixedText, commitAll, rehearsalCli, cli } from './support/rehearsal-fixture.mjs';
import test from 'node:test';
import { checkTree, rehearse, compareSynced, rehearseFromRef } from '../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { resolveRuntime, runRuntime } from '../.openspec-kit/lib/openspec-runtime/index.mjs';
import { passingCheck, failingCheck, declaredFixture } from './support/rehearsal-declared-fixture.mjs';

test('opt-in pre-archive check reports the merged tree, T and digests, and a failure leaves the change unarchived', async t => {
  let root = await declaredFixture(t, passingCheck);
  const treeBefore = git(root, ['rev-parse', 'HEAD^{tree}']);
  let output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'passed', JSON.stringify(output.integrationCheck));
  assert.equal(output.integrationCheck.status, 'pass');
  assert.equal(output.integrationCheck.treeId, output.whitespace.tree);
  assert.equal(output.integrationCheck.targetCommit, git(root, ['rev-parse', 'HEAD']));
  assert.equal(output.integrationCheck.runs.length, 1);
  assert.equal(output.integrationCheck.runs[0].status, 'pass');
  assert.equal(output.integrationCheck.runs[0].declarationFrom, git(root, ['rev-parse', 'HEAD']));
  assert.equal(output.integrationCheck.runs[0].declarationDigest, createHash('sha256').update(passingCheck).digest('hex'));
  // Without the flag the output is unchanged and nothing runs.
  const plain = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(plain.status, 'passed');
  assert.equal('integrationCheck' in plain, false);
  // The pass is on the merged tree, not the change branch's own tree.
  assert.notEqual(output.integrationCheck.treeId, treeBefore);

  root = await declaredFixture(t, failingCheck);
  output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'integration-check-failed', JSON.stringify(output.integrationCheck));
  assert.deepEqual(output.paths, []);
  assert.equal(output.integrationCheck.status, 'fail');
  assert.equal(output.integrationCheck.runs[0].record.exitCode, 7);
  assert.equal(output.integrationCheck.treeId, output.whitespace.tree);

  root = await declaredFixture(t, null);
  output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'passed');
  assert.equal(output.integrationCheck.status, 'none-declared');
  assert.equal(output.integrationCheck.runs.length, 1);

  // An earlier practice failure returns unchanged and runs no declared command.
  root = await declaredFixture(t, failingCheck);
  const change = join(root, 'openspec/changes/canary-change');
  await writeFile(join(change, 'design.md'), crlf(await readFile(join(change, 'design.md'), 'utf8')) + 'tail\n');
  await commitAll(root, 'Mixed artifact');
  output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'archive-blocked', JSON.stringify(output));
  assert.equal('integrationCheck' in output, false);
});
