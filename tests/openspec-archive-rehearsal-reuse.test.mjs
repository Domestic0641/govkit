import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { rehearse } from '../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { decideReuse } from '../.openspec-kit/lib/integration-check.mjs';
import { resolveRuntime, runRuntime } from '../.openspec-kit/lib/openspec-runtime/index.mjs';
import { git, commitAll } from './support/rehearsal-fixture.mjs';
import { passingCheck, declaredFixture } from './support/rehearsal-declared-fixture.mjs';

const listTree = (root, tree) => git(root, ['ls-tree', '-r', '-z', '--full-tree', tree]).split('\0').filter(Boolean).map(row => {
  const [head, path] = row.split('\t');
  const [mode, , blob] = head.split(' ');
  return { path, mode, blob };
});

test('a real rehearsal lists the checked tree, and the helper reuses it only when just archived evidence differs', async t => {
  const root = await declaredFixture(t, passingCheck);
  const target = git(root, ['rev-parse', 'HEAD']);
  const output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'passed', JSON.stringify(output.integrationCheck));
  const practice = { integrationCheck: output.integrationCheck };
  assert.equal(practice.integrationCheck.status, 'pass');
  assert.equal(practice.integrationCheck.change, 'canary-change');
  assert.equal(practice.integrationCheck.targetCommit, target);

  // Do the real archive on the same inputs. Its tree is the practice tree.
  const archived = runRuntime(resolveRuntime({ root }), ['archive', 'canary-change', '--yes'], { cwd: root });
  assert.equal(archived.status, 0, archived.stderr);
  await commitAll(root, 'Archive');
  const archiveTree = git(root, ['rev-parse', 'HEAD^{tree}']);
  assert.equal(archiveTree, practice.integrationCheck.treeId);
  // The listing is exactly the checked tree's `git ls-tree -r` rows.
  assert.deepEqual(practice.integrationCheck.checkedTree, listTree(root, archiveTree));

  const [dated] = (await readdir(join(root, 'openspec/changes/archive'))).filter(name => name.endsWith('-canary-change'));
  const archive = `openspec/changes/archive/${dated}`;
  const integrated = async edit => {
    git(root, ['checkout', '-q', '--detach', 'HEAD']);
    await edit();
    await commitAll(root, 'Integrated');
    const tree = git(root, ['rev-parse', 'HEAD^{tree}']);
    git(root, ['reset', '-q', '--hard', 'HEAD~1']);
    return git(root, ['commit-tree', tree, '-p', target, '-p', git(root, ['rev-parse', 'HEAD']), '-m', 'throwaway']);
  };

  const evidenceOnly = await integrated(async () => {
    await writeFile(join(root, archive, 'evidence.md'), 'final evidence\n');
    await mkdir(join(root, archive, 'evidence'), { recursive: true });
    await writeFile(join(root, archive, 'evidence/x.txt'), 'captured\n');
  });
  const reused = decideReuse({ root, ref: evidenceOnly, practice });
  assert.deepEqual(reused, { reuse: true, reusedFrom: practice.integrationCheck.treeId, reason: 'only-evidence-differs' });

  const other = await integrated(async () => {
    await writeFile(join(root, archive, 'evidence.md'), 'final evidence\n');
    await writeFile(join(root, archive, 'proposal.md'), 'edited after the practice run\n');
  });
  assert.deepEqual(decideReuse({ root, ref: other, practice }), { reuse: false, reason: `tree-differs:${archive}/proposal.md` });
  assert.equal(spawnSync('git', ['worktree', 'list'], { cwd: root, encoding: 'utf8' }).stdout.trim().split('\n').length, 1);
});
