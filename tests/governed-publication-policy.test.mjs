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
