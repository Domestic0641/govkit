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

test('a CR LF delta merged into an LF accepted spec leaves a consistent result that passes', async t => {
  // Observed: the pinned OpenSpec merge writes the whole synchronized spec with LF endings,
  // so this incident shape does not reach the mixed-ending result with this runtime.
  // The plain rehearse() of the same tree is the CR LF case of the EOF correction test.
  const root = await fixture(t, crlf(added));
  const out = await mkdtemp(join(tmpdir(), 'osgk-rehearsal-export-'));
  t.after(() => rm(out, { recursive: true, force: true }));
  const output = await rehearseFromRef(root, 'canary-change', 'HEAD', join(out, 'specs'));
  assert.equal(output.status, 'passed', JSON.stringify(output));
  const merged = await readFile(join(out, 'specs', specPath), 'utf8');
  assert.ok(merged.includes('Added behavior') && !merged.includes('\r'));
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

test('skip_specs change without a specs folder rehearses to passed, and the opt-in check reports none declared', async t => {
  const root = await fixture(t);
  const change = join(root, 'openspec/changes/canary-change');
  await rm(join(change, 'specs'), { recursive: true });
  await writeFile(join(change, '.openspec.yaml'), 'schema: spec-driven\nskip_specs: true\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'No-spec change']);
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.deepEqual(output.specCombination.comparisons, []);
  assert.equal(output.integrationCheck.status, 'none-declared');
  assert.equal(output.integrationCheck.runs.length, 1);
  assert.deepEqual(await snapshot(root), before);
});
