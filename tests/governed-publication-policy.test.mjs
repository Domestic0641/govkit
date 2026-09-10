import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

const git = (cwd, args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();

test('publication policy retains its bounded cadence and recovery safeguards', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  const guide = await readFile('.openspec-kit/docs/governed-git-lineage.md', 'utf8');
  assert.match(operations, /`manual`, `balanced`, or `always`/u);
  for (const text of [operations, guide]) {
    for (const policy of ['manual', 'balanced', 'always']) assert.match(text, new RegExp('`' + policy + '`', 'u'));
    assert.match(text, /`local-only`, `publish-on-reliance`, and `pull-request`/u);
    assert.match(text, /never force|No policy permits force/u);
  }
  assert.match(operations, /exactly one successor/u);
  assert.match(operations, /comparison base/u);
});

test('a disposable remote proves integrated-base publication and eligible topic cleanup', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-publication-'));
  const remote = join(root, 'remote.git');
  const first = join(root, 'first');
  const second = join(root, 'second');
  try {
    git(root, ['init', '--bare', remote]);
    git(root, ['clone', remote, first]);
    git(first, ['config', 'user.email', 'fixture@example.test']);
    git(first, ['config', 'user.name', 'Fixture']);
    await writeFile(join(first, 'base.txt'), 'base\n');
    git(first, ['add', 'base.txt']);
    git(first, ['commit', '-m', 'base']);
    git(first, ['branch', '-M', 'main']);
    git(first, ['push', 'origin', 'main']);
    git(remote, ['symbolic-ref', 'HEAD', 'refs/heads/main']);
    git(first, ['checkout', '-b', 'change/first']);
    await writeFile(join(first, 'first.txt'), 'first\n');
    git(first, ['add', 'first.txt']);
    git(first, ['commit', '-m', 'first change']);
    const topic = git(first, ['rev-parse', 'HEAD']);
    git(first, ['push', 'origin', 'HEAD:refs/heads/change/first']);
    git(first, ['checkout', 'main']);
    git(first, ['merge', '--no-ff', 'change/first', '-m', 'merge first']);
    const integrated = git(first, ['rev-parse', 'HEAD']);
    git(first, ['push', 'origin', 'HEAD:refs/heads/main']);
    assert.equal(git(first, ['merge-base', '--is-ancestor', topic, integrated]), '');
    git(first, ['push', 'origin', ':refs/heads/change/first']);
    assert.equal(git(first, ['ls-remote', '--heads', 'origin', 'refs/heads/change/first']), '');
    await writeFile(join(first, 'completion-evidence.md'), 'published first completion\n');
    git(first, ['add', 'completion-evidence.md']);
    git(first, ['commit', '-m', 'completion evidence']);
    const finalTip = git(first, ['rev-parse', 'HEAD']);
    git(first, ['push', 'origin', 'HEAD:refs/heads/main']);
    assert.match(git(first, ['ls-remote', '--heads', 'origin', 'refs/heads/main']), new RegExp(`^${finalTip}\\s`));
    git(root, ['clone', remote, second]);
    git(second, ['checkout', '-b', 'change/second', 'origin/main']);
    await writeFile(join(second, 'second.txt'), 'second\n');
    git(second, ['add', 'second.txt']);
    git(second, ['-c', 'user.email=fixture@example.test', '-c', 'user.name=Fixture', 'commit', '-m', 'second change']);
    assert.equal(git(second, ['diff', '--name-only', 'origin/main...HEAD']), 'second.txt');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('manual retains remote state until an exact authorized update and refuses divergence', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-manual-'));
  const remote = join(root, 'remote.git');
  const local = join(root, 'local');
  const rival = join(root, 'rival');
  try {
    git(root, ['init', '--bare', remote]);
    git(root, ['clone', remote, local]);
    git(local, ['config', 'user.email', 'fixture@example.test']);
    git(local, ['config', 'user.name', 'Fixture']);
    await writeFile(join(local, 'base.txt'), 'base\n');
    git(local, ['add', 'base.txt']);
    git(local, ['commit', '-m', 'base']);
    git(local, ['branch', '-M', 'main']);
    git(local, ['push', 'origin', 'main']);
    git(remote, ['symbolic-ref', 'HEAD', 'refs/heads/main']);
    const base = git(local, ['rev-parse', 'HEAD']);
    git(local, ['checkout', '-b', 'change/manual']);
    await writeFile(join(local, 'manual.txt'), 'local only\n');
    git(local, ['add', 'manual.txt']);
    git(local, ['commit', '-m', 'manual checkpoint']);
    assert.equal(git(local, ['ls-remote', '--heads', 'origin', 'refs/heads/change/manual']), '');
    assert.equal(git(local, ['merge-base', '--is-ancestor', base, 'origin/main']), '');
    git(local, ['push', 'origin', 'HEAD:refs/heads/change/manual']);
    const published = git(local, ['rev-parse', 'HEAD']);
    assert.match(git(local, ['ls-remote', '--heads', 'origin', 'refs/heads/change/manual']), new RegExp(`^${published}\\s`));
    git(root, ['clone', remote, rival]);
    git(rival, ['checkout', '-b', 'rival', 'origin/change/manual']);
    await writeFile(join(rival, 'rival.txt'), 'rival\n');
    git(rival, ['add', 'rival.txt']);
    git(rival, ['-c', 'user.email=fixture@example.test', '-c', 'user.name=Fixture', 'commit', '-m', 'rival']);
    git(rival, ['push', 'origin', 'HEAD:refs/heads/change/manual']);
    git(local, ['fetch', 'origin']);
    assert.notEqual(git(local, ['rev-parse', 'origin/change/manual']), published);
    assert.throws(
      () => git(local, ['push', 'origin', 'HEAD:refs/heads/change/manual']),
      /non-fast-forward/u,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('historical-cleanup predicates distinguish eligible and retained temporary state', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-cleanup-'));
  const worktree = join(root, 'clean-worktree');
  try {
    git(root, ['init']);
    git(root, ['config', 'user.email', 'fixture@example.test']);
    git(root, ['config', 'user.name', 'Fixture']);
    await writeFile(join(root, 'base.txt'), 'base\n');
    git(root, ['add', 'base.txt']);
    git(root, ['commit', '-m', 'base']);
    git(root, ['branch', 'merged']);
    git(root, ['worktree', 'add', worktree, 'merged']);
    assert.equal(git(worktree, ['status', '--porcelain=v1', '--untracked-files=all']), '');
    assert.equal(git(root, ['merge-base', '--is-ancestor', 'merged', 'HEAD']), '');
    await writeFile(join(worktree, 'dirty.txt'), 'retain\n');
    assert.match(git(worktree, ['status', '--porcelain=v1', '--untracked-files=all']), /\?\? dirty.txt/u);
    assert.equal(git(root, ['worktree', 'prune', '--dry-run']), '');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
