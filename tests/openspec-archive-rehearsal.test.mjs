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

test('clean practice archive passes without changing specs, active change, refs, index or objects', async t => {
  const root = await fixture(t);
  // Neither unrelated active nor archived changes belong in the copy.
  await mkdir(join(root, 'openspec/changes/unrelated'), { recursive: true });
  await writeFile(join(root, 'openspec/changes/unrelated/tasks.md'), '- [ ] Pending\n');
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.deepEqual(await snapshot(root), before);
});

test('consistent LF or CR LF change artifacts pass the mixed-ending check', async t => {
  const root = await fixture(t);
  assert.equal((await rehearse(root, 'canary-change', 'HEAD')).status, 'passed');
  const change = join(root, 'openspec/changes/canary-change');
  for (const path of ['proposal.md', 'design.md', 'tasks.md', '.openspec.yaml', 'specs/canary/spec.md']) await writeFile(join(change, path), crlf(await readFile(join(change, path), 'utf8')));
  await commitAll(root, 'CR LF change');
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'passed', JSON.stringify(output));
});

test('a mixed change artifact returns archive-blocked with its path and the fix before the practice archive', async t => {
  const root = await fixture(t);
  const change = join(root, 'openspec/changes/canary-change');
  await writeFile(join(change, 'design.md'), crlf(await readFile(join(change, 'design.md'), 'utf8')) + 'tail\n');
  await commitAll(root, 'Mixed artifact');
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'archive-blocked', JSON.stringify(output));
  assert.deepEqual(output.paths, ['openspec/changes/canary-change/design.md']);
  assert.deepEqual(output.detail, { reason: 'mixed-line-endings', fix: mixedFix });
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
