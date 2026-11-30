// Design D4 (governed cutover): a linked worktree's `osgk` runs the primary checkout's kit. That kit is the governing kit only
// while the primary checkout is on the default branch with a clean `.openspec-kit/`. This returns the warning for the kit the
// command runs from, or null. It never stops anything. Quiet when the kit is the project's own (the kit sits in the
// checkout the command runs in).
import {spawnSync} from 'node:child_process';
import {realpathSync} from 'node:fs';
import {dirname, resolve} from 'node:path';

const git = (cwd, args) => { const r = spawnSync('git', ['-C', cwd, ...args], {encoding: 'utf8'}); return r.status === 0 ? r.stdout.trim() : null; };
const real = p => { try { return realpathSync(p); } catch { return resolve(p); } };

export function governingKitWarning({kit, cwd = process.cwd()}) {
  const root = real(dirname(kit)), kitName = kit.slice(root.length + 1) || kit.split('/').at(-1);
  const top = git(cwd, ['rev-parse', '--show-toplevel']);
  if (!top || real(top) === root) return null;                                 // the kit is this checkout's own
  const common = git(root, ['rev-parse', '--path-format=absolute', '--git-common-dir']), dir = git(root, ['rev-parse', '--path-format=absolute', '--git-dir']);
  if (!common || common !== dir) return null;                                  // the kit's checkout is not a primary checkout
  const why = [];
  const branch = git(root, ['symbolic-ref', '--short', '-q', 'HEAD']);
  const head = git(root, ['symbolic-ref', '--short', '-q', 'refs/remotes/origin/HEAD'])?.replace(/^origin\//, '') ?? null;
  if (head && branch !== head) why.push(`is on ${branch ?? 'a detached HEAD'}, not the default branch ${head}`);
  const dirty = git(root, ['status', '--porcelain', '--', kitName]);
  if (dirty) why.push(`has uncommitted changes under ${kitName}/`);
  return why.length ? `osgk (warning): the governing kit is the primary checkout's (${root}), which ${why.join(' and ')}. This command runs it anyway; settle the primary checkout before relying on governance from this worktree.` : null;
}
