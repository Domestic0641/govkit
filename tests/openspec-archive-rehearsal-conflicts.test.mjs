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

test('synced spec conflict with T stops without changing the real repository', async t => {
  const root = await fixture(t);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, specPath), `${accepted}\n${requirement('Target behavior')}`);
  git(root, ['add', specPath]);
  git(root, ['commit', '-qm', 'Target addition']);
  git(root, ['checkout', '--detach', base]);
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'target');
  assert.equal(output.status, 'merge-conflict', JSON.stringify(output));
  assert.ok(output.paths.includes(specPath));
  assert.deepEqual(output.resolution, [{ path: specPath, class: 'judgment' }]);
  assert.equal(output.mechanical, false);
  assert.deepEqual(await snapshot(root), before);
});

test('over-length MODIFIED requirement passes change validation but reports specs-invalid', async t => {
  const long = `The system SHALL preserve behavior${' and keep it stable'.repeat(30)}.`;
  const root = await fixture(t, modified.replace('The system SHALL preserve behavior.', long));
  const runtime = resolveRuntime({ root });
  const change = runRuntime(runtime, ['validate', 'canary-change', '--strict'], { cwd: root });
  assert.equal(change.status, 0, change.stdout + change.stderr);
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'specs-invalid', JSON.stringify(output));
  assert.deepEqual(output.paths, [specPath]);
  assert.ok(output.detail.items[0].issues.some(issue => issue.path === 'requirements[0]'));
  assert.deepEqual(await snapshot(root), before);
});

// These real merge trees protect against accidentally treating semantic or
// indentation changes as Completion-owned formatting.
for (const example of [
  { name: 'Markdown trailing tab', path: 'note.md', left: 'same\t\n', right: 'same \n', classification: 'whitespace', rehearse: true },
  { name: 'generated output', path: '.openspec-kit/docs/generated/canary.html', left: 'left\n', right: 'right\n', classification: 'generated' },
  { name: 'accepted spec meaning', path: specPath, left: 'left\n', right: 'right\n', classification: 'judgment' },
  { name: 'Markdown indentation', path: 'note.md', left: ' same\n', right: '  same\n', classification: 'judgment' },
  { name: 'YAML indentation', path: 'note.yaml', left: ' key: value\n', right: '  key: value\n', classification: 'judgment' },
  { name: 'Markdown hard break', path: 'note.md', left: 'same  \n', right: 'same\n', classification: 'judgment', rehearse: true },
  { name: 'captured evidence', path: 'openspec/changes/canary-change/evidence/report.md', left: 'same\t\n', right: 'same \n', classification: 'judgment' },
]) {
  test(`conflict classification: ${example.name}, without repository writes`, async t => {
    const root = await fixture(t);
    await mkdir(join(root, example.path, '..'), { recursive: true });
    await writeFile(join(root, example.path), 'base\n');
    git(root, ['add', '.']);
    git(root, ['commit', '-qm', 'Conflict base']);
    const base = git(root, ['rev-parse', 'HEAD']);
    git(root, ['checkout', '-qb', 'target']);
    await writeFile(join(root, example.path), example.right);
    git(root, ['add', '.']);
    git(root, ['commit', '-qm', 'Target side']);
    git(root, ['checkout', '--detach', base]);
    await writeFile(join(root, example.path), example.left);
    git(root, ['add', '.']);
    git(root, ['commit', '-qm', 'Source side']);
    const before = await snapshot(root);
    const output = checkTree(root, 'HEAD', 'target');
    assert.equal(output.status, 'merge-conflict', JSON.stringify(output));
    assert.deepEqual(output.resolution, [{ path: example.path, class: example.classification }]);
    assert.equal(output.mechanical, example.classification !== 'judgment');
    assert.deepEqual(await snapshot(root), before);
    if (example.rehearse) { // the full rehearsal repeats the classification for one mechanical and one judgment case
      const rehearsal = await rehearse(root, 'canary-change', 'target');
      assert.equal(rehearsal.status, 'merge-conflict', JSON.stringify(rehearsal));
      assert.deepEqual(rehearsal.resolution, output.resolution);
      assert.equal(rehearsal.mechanical, output.mechanical);
      assert.deepEqual(await snapshot(root), before);
    }
  });
}
