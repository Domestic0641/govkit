// Design D4 (governed cutover): a linked worktree's `osgk` runs the primary checkout's kit. That kit is the governing kit only
// while the primary checkout is on the default branch with a clean `.openspec-kit/`. This returns the warning for the kit the
// command runs from, or null. It never stops anything. It also warns when the command runs in the primary checkout itself (the
// kit is then its own, but off the default branch or with uncommitted kit changes it still is not the governing one). Quiet when
// the kit sits in a linked worktree (a worktree's own kit, which no other checkout governs).
import {spawnSync} from 'node:child_process';
import {realpathSync} from 'node:fs';
import {dirname, resolve} from 'node:path';

const git = (cwd, args) => { const r = spawnSync('git', ['-C', cwd, ...args], {encoding: 'utf8'}); return r.status === 0 ? r.stdout.trim() : null; };
const real = p => { try { return realpathSync(p); } catch { return resolve(p); } };

// The default branch: origin/HEAD when set; else what the origin reports for its HEAD (a short, bounded ask); else the one of
// `main`/`master` that exists here; else unknown (null), and then no branch comparison is made.
function defaultBranch(root) {
  const set = git(root, ['symbolic-ref', '--short', '-q', 'refs/remotes/origin/HEAD'])?.replace(/^origin\//, '');
  if (set) return set;
  const r = spawnSync('git', ['-C', root, 'ls-remote', '--symref', 'origin', 'HEAD'], {encoding: 'utf8', timeout: 5000, env: {...process.env, GIT_TERMINAL_PROMPT: '0'}});
  const asked = r.status === 0 ? r.stdout.match(/^ref: refs\/heads\/(\S+)\s+HEAD$/m)?.[1] : null;
  if (asked) return asked;
  const local = ['main', 'master'].filter(b => git(root, ['rev-parse', '--verify', '-q', `refs/heads/${b}`]) !== null);
  return local.length === 1 ? local[0] : null;
}

export function governingKitWarning({kit, cwd = process.cwd()}) {
  const root = real(dirname(kit)), kitName = kit.slice(root.length + 1) || kit.split('/').at(-1);
  const top = git(cwd, ['rev-parse', '--show-toplevel']);
  if (!top) return null;                                                       // not in a repository: the kit beside the wrapper
  const common = git(root, ['rev-parse', '--path-format=absolute', '--git-common-dir']), dir = git(root, ['rev-parse', '--path-format=absolute', '--git-dir']);
  if (!common || common !== dir) return null;                                  // the kit's checkout is not a primary checkout
  const why = [];
  const branch = git(root, ['symbolic-ref', '--short', '-q', 'HEAD']);
  const head = defaultBranch(root);
  if (head && branch !== head) why.push(`is on ${branch ?? 'a detached HEAD'}, not the default branch ${head}`);
  const dirty = git(root, ['status', '--porcelain', '--', kitName]);
  if (dirty) why.push(`has uncommitted changes under ${kitName}/`);
  return why.length ? `osgk (warning): the governing kit is the primary checkout's (${root}), which ${why.join(' and ')}. This command runs it anyway; settle the primary checkout before relying on governance from this worktree.` : null;
}
