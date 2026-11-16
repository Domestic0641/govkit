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

test('a CR LF delta merged into an LF accepted spec leaves a consistent result that passes', async t => {
  // Observed: the pinned OpenSpec merge writes the whole synchronized spec with LF endings,
  // so this incident shape does not reach the mixed-ending result with this runtime.
  const root = await fixture(t, crlf(added));
  const out = await mkdtemp(join(tmpdir(), 'osgk-rehearsal-export-'));
  t.after(() => rm(out, { recursive: true, force: true }));
  const output = await rehearseFromRef(root, 'canary-change', 'HEAD', join(out, 'specs'));
  assert.equal(output.status, 'passed', JSON.stringify(output));
  const merged = await readFile(join(out, 'specs', specPath), 'utf8');
  assert.ok(merged.includes('Added behavior') && !merged.includes('\r'));
  assert.equal((await rehearse(root, 'canary-change', 'HEAD')).status, 'passed');
});

test('a mixed synchronized spec returns specs-invalid with its path and the fix', async t => {
  const root = await fixture(t);
  const other = 'openspec/specs/other/spec.md';
  await mkdir(join(root, 'openspec/specs/other'), { recursive: true });
  await writeFile(join(root, other), accepted.replace('canary', 'other') + '\r\n');
  await commitAll(root, 'Unrelated mixed accepted spec');
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'specs-invalid', JSON.stringify(output));
  assert.deepEqual(output.paths, [other]);
  assert.deepEqual(output.detail, { reason: 'mixed-line-endings', fix: mixedFix });
});

test('the source-ref rehearsal reports mixed artifacts and mixed synchronized specs the same way', async t => {
  const root = await fixture(t);
  const out = await mkdtemp(join(tmpdir(), 'osgk-rehearsal-export-'));
  t.after(() => rm(out, { recursive: true, force: true }));
  const change = join(root, 'openspec/changes/canary-change');
  await writeFile(join(change, 'tasks.md'), mixedText);
  await commitAll(root, 'Mixed artifact');
  const artifact = await rehearseFromRef(root, 'canary-change', 'HEAD', join(out, 'one'));
  assert.equal(artifact.status, 'archive-blocked', JSON.stringify(artifact));
  assert.deepEqual(artifact.paths, ['openspec/changes/canary-change/tasks.md']);
  assert.deepEqual(artifact.detail, { reason: 'mixed-line-endings', fix: mixedFix });
  await writeFile(join(change, 'tasks.md'), '- [x] 1. Complete\n');
  await mkdir(join(root, 'openspec/specs/other'), { recursive: true });
  await writeFile(join(root, 'openspec/specs/other/spec.md'), accepted.replace('canary', 'other') + '\r\n');
  await commitAll(root, 'Mixed accepted spec');
  const spec = await rehearseFromRef(root, 'canary-change', 'HEAD', join(out, 'two'));
  assert.equal(spec.status, 'specs-invalid', JSON.stringify(spec));
  assert.deepEqual(spec.paths, ['openspec/specs/other/spec.md']);
  assert.deepEqual(spec.detail, { reason: 'mixed-line-endings', fix: mixedFix });
});

test('skip_specs change without a specs folder rehearses to passed', async t => {
  const root = await fixture(t);
  const change = join(root, 'openspec/changes/canary-change');
  await rm(join(change, 'specs'), { recursive: true });
  await writeFile(join(change, '.openspec.yaml'), 'schema: spec-driven\nskip_specs: true\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'No-spec change']);
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.deepEqual(output.specCombination.comparisons, []);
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
