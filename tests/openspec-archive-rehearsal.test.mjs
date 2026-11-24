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
import { passingCheck, failingCheck, nestedShallowCloneCheck, declaredFixture } from './support/rehearsal-declared-fixture.mjs';

test('clean practice archive passes without changing specs, active change, refs, index or objects, and runs no declared check without the flag', async t => {
  // A declared check that would fail is committed: without --run-integration-check
  // nothing runs and the output carries no integrationCheck.
  const root = await declaredFixture(t, failingCheck);
  // Neither unrelated active nor archived changes belong in the copy.
  await mkdir(join(root, 'openspec/changes/unrelated'), { recursive: true });
  await writeFile(join(root, 'openspec/changes/unrelated/tasks.md'), '- [ ] Pending\n');
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.equal('integrationCheck' in output, false);
  assert.deepEqual(await snapshot(root), before);
});

test('a mixed change artifact returns archive-blocked with its path and the fix before the practice archive, and an earlier failure runs no declared command', async t => {
  const root = await declaredFixture(t, failingCheck);
  const change = join(root, 'openspec/changes/canary-change');
  await writeFile(join(change, 'design.md'), crlf(await readFile(join(change, 'design.md'), 'utf8')) + 'tail\n');
  await commitAll(root, 'Mixed artifact');
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'archive-blocked', JSON.stringify(output));
  assert.deepEqual(output.paths, ['openspec/changes/canary-change/design.md']);
  assert.deepEqual(output.detail, { reason: 'mixed-line-endings', fix: mixedFix });
  assert.equal('integrationCheck' in output, false);
  assert.deepEqual(await snapshot(root), before);
});

test('tree whitespace check reports the spec path and Git line diagnostic', async t => {
  const root = await fixture(t);
  const base = git(root, ['rev-parse', 'HEAD']);
  await writeFile(join(root, specPath), `${accepted}\n`);
  git(root, ['add', specPath]);
  git(root, ['commit', '-qm', 'Craft trailing blank line']);
  const crafted = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '--detach', base]);
  const output = checkTree(root, crafted, base);
  assert.equal(output.status, 'whitespace-failed', JSON.stringify(output));
  assert.deepEqual(output.paths, [specPath]);
  assert.match(output.detail, /spec\.md:\d+: new blank line at EOF/);
});

test('a declared check that makes a nested shallow clone passes in the practice archive', async t => {
  // The check runs in a private repository, so the rehearsal's temporary
  // object-store variables never reach the repositories the command creates.
  const root = await declaredFixture(t, nestedShallowCloneCheck);
  const output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.equal(output.integrationCheck.status, 'pass', JSON.stringify(output.integrationCheck));
});
