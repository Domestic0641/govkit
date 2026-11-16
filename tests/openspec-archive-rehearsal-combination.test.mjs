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

for (const mode of ['different requirements', 'same requirement', 'clean merge wrong result']) {
  test(`spec combination: ${mode}`, async t => {
    const baseSpec = `${accepted}\n${requirement('Independent behavior')}`;
    const delta = '## MODIFIED Requirements\n\n' + accepted.split('## Requirements\n\n')[1].replace('SHALL preserve behavior.', 'SHALL preserve changed behavior.');
    const root = await fixture(t, delta);
    await writeFile(join(root, specPath), baseSpec);
    git(root, ['add', specPath]);
    git(root, ['commit', '-qm', 'Two accepted requirements']);
    const base = git(root, ['rev-parse', 'HEAD']);
    git(root, ['checkout', '-qb', 'target']);
    const targetSpec = mode === 'different requirements'
      ? baseSpec.replace('SHALL add behavior.', 'SHALL add independent behavior.')
      : mode === 'same requirement'
        ? baseSpec.replace('SHALL preserve behavior.', 'SHALL preserve target behavior.')
        : baseSpec.replace('- **THEN** preserve', '- **THEN** preserve target');
    await writeFile(join(root, specPath), targetSpec);
    git(root, ['add', specPath]);
    git(root, ['commit', '-qm', 'Moved target']);
    git(root, ['checkout', '--detach', base]);
    const before = await snapshot(root);
    const output = await rehearse(root, 'canary-change', 'target');
    if (mode === 'different requirements') {
      assert.equal(output.status, 'passed', JSON.stringify(output));
      assert.equal(output.specCombination.status, 'passed');
      assert.deepEqual(output.specCombination.comparisons.map(item => item.path), [specPath]);
    } else if (mode === 'same requirement') {
      assert.equal(output.status, 'merge-conflict', JSON.stringify(output));
      assert.equal(output.mechanical, false);
      assert.ok(output.paths.includes(specPath));
    } else {
      assert.equal(output.status, 'spec-combination-mismatch', JSON.stringify(output));
      assert.deepEqual(output.paths, [specPath]);
      assert.match(output.detail[0].merged, /^[a-f0-9]{64}$/);
      assert.match(output.detail[0].expected, /^[a-f0-9]{64}$/);
      assert.notEqual(output.detail[0].merged, output.detail[0].expected);
    }
    assert.deepEqual(await snapshot(root), before);
  });
}

test('spec combination: comparison archive failure identifies its phase', async t => {
  const root = await fixture(t, modified);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, specPath), accepted.replace('### Requirement: Existing behavior', '### Requirement: Renamed on target'));
  git(root, ['add', specPath]); git(root, ['commit', '-qm', 'Rename target requirement']);
  git(root, ['checkout', '--detach', base]);
  const output = await rehearse(root, 'canary-change', 'target');
  assert.equal(output.status, 'archive-blocked', JSON.stringify(output));
  assert.deepEqual(output.specCombination, { status: 'archive-blocked', phase: 'comparison-archive' });
});
