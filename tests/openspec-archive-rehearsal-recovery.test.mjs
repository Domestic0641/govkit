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

for (const [name, delta, status] of [
  ['scenario loss', modified.split('\n#### Scenario: Second')[0] + '\n', 'archive-blocked'],
  ['changed Purpose', '## Purpose\nDifferent delta purpose.\n\n' + modified, 'archive-warning'],
]) {
  test(`${name} reports ${status} and leaves the real repository unchanged`, async t => {
    const root = await fixture(t, delta);
    const before = await snapshot(root);
    const output = await rehearse(root, 'canary-change', 'HEAD');
    assert.equal(output.status, status, JSON.stringify(output));
    if (status === 'archive-warning') assert.ok(output.detail.archive.warnings.some(value => /delta Purpose ignored/.test(value)));
    assert.deepEqual(await snapshot(root), before);
  });
}

test('recovery walkthrough preserves A and C across divergence, whitespace and generated integration', async t => {
  const root = await fixture(t);
  const generated = '.openspec-kit/docs/generated/recovery.html';
  await mkdir(join(root, generated, '..'), { recursive: true });
  await writeFile(join(root, generated), 'base\n');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Accepted A']);
  const A = git(root, ['rev-parse', 'HEAD']);
  // The accepted rehearsal comes from A's committed content: it supplies the saved digests
  // and, because it reads only Git, the same restored specs after the divergence below.
  const outside = await mkdtemp(join(tmpdir(), 'osgk-walkthrough-'));
  t.after(() => rm(outside, { recursive: true, force: true }));
  const expected = await rehearseFromRef(root, 'canary-change', A, join(outside, 'specs'));
  assert.equal(expected.status, 'passed');
  const archived = runRuntime(resolveRuntime({ root }), ['archive', 'canary-change', '--json', '--yes'], { cwd: root });
  assert.equal(archived.status, 0, archived.stdout);
  await writeFile(join(root, specPath), (await readFile(join(root, specPath), 'utf8')) + 'divergence');
  assert.equal((await compareSynced(root, expected)).status, 'archive-divergence');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Recovery after divergence']);
  const recovery = git(root, ['rev-parse', 'HEAD']);
  git(root, ['merge-base', '--is-ancestor', A, recovery]);
  await cp(join(outside, 'specs', specPath), join(root, specPath));
  assert.equal((await compareSynced(root, expected)).status, 'passed');
  const clean = await readFile(join(root, specPath));
  await writeFile(join(root, specPath), Buffer.concat([clean, Buffer.from('\n')]));
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Recovery after whitespace']);
  await writeFile(join(root, specPath), clean);
  assert.equal((await readFile(join(root, specPath))).toString().replace(/\n+$/, ''), clean.toString().replace(/\n+$/, ''));
  await writeFile(join(root, generated), 'completion\n');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Completion C']);
  const C = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target', A]);
  await writeFile(join(root, generated), 'target\n');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Concurrent generated output']);
  const T = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '--detach', C]);
  git(root, ['commit', '--allow-empty', '-qm', 'Recovery above C']);
  const aboveC = git(root, ['rev-parse', 'HEAD']);
  const classified = checkTree(root, aboveC, T, process.env, { sourceRef: A });
  assert.equal(classified.status, 'merge-conflict');
  assert.deepEqual(classified.resolution, [{ path: generated, class: 'generated' }]);
  assert.equal(classified.mechanical, true);
  const merge = spawnSync('git', ['merge', '--no-commit', '--no-ff', T], { cwd: root });
  assert.equal(merge.status, 1);
  // This fixture's deterministic generator has one fixed projection. Production
  // generation and --check are covered by the existing catalog checks.
  await writeFile(join(root, generated), 'regenerated\n');
  git(root, ['add', generated]); git(root, ['commit', '-qm', 'Mechanical generated merge']);
  git(root, ['merge-base', '--is-ancestor', C, 'HEAD']);
  git(root, ['merge-base', '--is-ancestor', recovery, 'HEAD']);
  assert.equal(checkTree(root, 'HEAD', T, process.env, { sourceRef: A }).status, 'passed');
  assert.equal(git(root, ['rev-list', '--first-parent', '--merges', `${A}..HEAD`]).split('\n').filter(Boolean).length, 1);
  git(root, ['diff', '--check']);
});

test('judgment conflict leaves recovery lineage unmerged', async t => {
  const root = await fixture(t);
  const A = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, specPath), accepted.replace('preserve behavior.', 'preserve target behavior.'));
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Target meaning']);
  git(root, ['checkout', '--detach', A]);
  await writeFile(join(root, specPath), accepted.replace('preserve behavior.', 'preserve source behavior.'));
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Recovery meaning']);
  const before = await snapshot(root);
  const output = checkTree(root, 'HEAD', 'target');
  assert.equal(output.status, 'merge-conflict');
  assert.deepEqual(output.resolution, [{ path: specPath, class: 'judgment' }]);
  assert.equal(output.mechanical, false);
  assert.deepEqual(await snapshot(root), before);
  assert.equal(git(root, ['rev-list', '--first-parent', '--merges', `${A}..HEAD`]), '');
});
