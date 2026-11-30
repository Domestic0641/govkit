// The integrated-tree builder (C6 design D3): the tree a change's integration would produce, built from objects only. No
// ref, reflog, index, HEAD or working tree is changed: `integration-check`, the rehearsal's gate and `integrate` all decide
// on this tree. Node built-ins only.
import {mkdtempSync, rmSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {git, isAncestor, draftPaths, excludeSpecs} from './git-store.mjs';

// The tree of the worktree's files (tracked and untracked, ignored ones left out), written through a temporary index
// (GIT_INDEX_FILE) seeded from the real one, so the real index is untouched. Returns the tree id.
export function worktreeTree(wt) {
  const dir = mkdtempSync(join(tmpdir(), 'osgk-tree-'));
  try {
    const env = {GIT_INDEX_FILE: join(dir, 'index')};
    git(wt, ['read-tree', 'HEAD'], {env});
    git(wt, ['add', '-A', '--', '.', ...excludeSpecs(draftPaths(wt))], {env});   // the ideas drafts stay out (C6 D1)
    return git(wt, ['write-tree'], {env}).trim();
  } finally { rmSync(dir, {recursive: true, force: true}); }
}

// The integrated tree of `tree` (the change's, with `parent` its commit) on the default commit. When the default is an
// ancestor of `parent`, that is `tree` itself. Otherwise an unreferenced commit object is made for `tree` (commit-tree: no
// ref, no reflog), and `git merge-tree --write-tree <default> <that commit>` gives the tree or the conflicted paths.
// Returns {ok: true, tree, merged} or {ok: false, conflicts: [path…], detail}.
export function integratedTree(repo, {defaultCommit, tree, parent}) {
  if (parent && isAncestor(repo, defaultCommit, parent)) return {ok: true, tree, merged: false};
  const args = ['commit-tree', tree, '-m', 'osgk integrated-tree probe'];
  if (parent) args.splice(2, 0, '-p', parent);
  const probe = git(repo, args, {env: identity()}).trim();
  // Exit 0: clean, exit 1: conflicts. The first NUL record is the tree; with conflicts the conflicted names follow.
  const r = spawnSync('git', ['-C', repo, 'merge-tree', '--write-tree', '--name-only', '-z', '--no-messages', defaultCommit, probe], {encoding: 'utf8', env: {...process.env, GIT_TERMINAL_PROMPT: '0'}});
  if (r.status === 0) return {ok: true, tree: r.stdout.split('\0')[0], merged: true};
  if (r.status !== 1) return {ok: false, conflicts: [], detail: `git merge-tree failed: ${(r.stderr || '').trim().split('\n')[0]}`};
  const [, ...paths] = r.stdout.split('\0').filter(Boolean);
  return {ok: false, conflicts: [...new Set(paths)], detail: `merge-tree reported ${paths.length} conflicted path(s)`};
}
// commit-tree needs an identity; a fixed one keeps the probe object deterministic and needs no user configuration.
const identity = () => ({GIT_AUTHOR_NAME: 'osgk', GIT_AUTHOR_EMAIL: 'osgk@localhost', GIT_COMMITTER_NAME: 'osgk', GIT_COMMITTER_EMAIL: 'osgk@localhost',
  GIT_AUTHOR_DATE: '1970-01-01T00:00:00Z', GIT_COMMITTER_DATE: '1970-01-01T00:00:00Z'});
