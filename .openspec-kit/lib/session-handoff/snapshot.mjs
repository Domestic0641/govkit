import { createHash } from 'node:crypto';
import { lstat, readdir, readFile, readlink } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

export const RESIDUE_ALLOWLIST = Object.freeze({ version: 1, paths: Object.freeze(['.pi/git/']) });
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

/** Read-only guard, not a sandbox: cannot detect pushes or external writes. */
export async function snapshotRepository(repository) {
  const git = (...args) => execFileSync('git', ['-C', repository, ...args], { encoding: 'utf8' });
  const root = git('rev-parse', '--show-toplevel').trim();
  const files = {};
  async function walk(directory, relative = '') {
    const entries = await readdir(directory, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const path = relative ? `${relative}/${entry.name}` : entry.name;
      if (path === '.git' || RESIDUE_ALLOWLIST.paths.some(allowed => path === allowed.slice(0, -1) || path.startsWith(allowed))) continue;
      const absolute = join(directory, entry.name);
      const stat = await lstat(absolute);
      if (stat.isDirectory()) {
        if (path !== '.pi') files[path] = { type: 'directory', mode: stat.mode };
        await walk(absolute, path);
      } else if (stat.isSymbolicLink()) {
        files[path] = { type: 'symlink', target: await readlink(absolute), mode: stat.mode };
      } else if (stat.isFile()) {
        files[path] = { type: 'file', digest: digest(await readFile(absolute)), mode: stat.mode };
      } else throw new Error(`unsupported-repository-entry: ${path}`);
    }
  }
  await walk(root);
  const gitPath = name => resolve(root, git('rev-parse', '--git-path', name).trim());
  async function optionalDigest(path) {
    try { return digest(await readFile(path)); }
    catch (error) { if (error.code === 'ENOENT') return null; throw error; }
  }
  // Only the reviewed worktree's own branch and worktree entry: parallel sessions move other refs, worktrees and the stash.
  let ownRef = null;
  try { ownRef = git('symbolic-ref', '-q', 'HEAD').trim() || null; } catch { ownRef = null; }
  const refs = ownRef ? git('for-each-ref', '--format=%(refname) %(objectname)', ownRef).trim().split('\n').filter(Boolean) : [];
  const ownWorktree = git('worktree', 'list', '--porcelain', '-z').split('\0\0')
    .find(entry => entry.split('\0')[0] === `worktree ${root}`) ?? null;
  return {
    schema: 1, residueAllowlistVersion: RESIDUE_ALLOWLIST.version, root,
    head: git('rev-parse', 'HEAD').trim(),
    symbolicHead: await optionalDigest(gitPath('HEAD')),
    refs, index: await optionalDigest(gitPath('index')),
    files, worktrees: ownWorktree,
    sharedConfig: await optionalDigest(gitPath('config')),
  };
}

export function compareSnapshots(before, after) {
  const differences = [...new Set([...Object.keys(before), ...Object.keys(after)])]
    .filter(key => JSON.stringify(before[key]) !== JSON.stringify(after[key]));
  return { status: differences.length ? 'refused' : 'completed', differences,
    limitation: 'Cannot detect pushes, writes outside the reviewed worktree, or changes to other branches, worktrees or the stash.' };
}
