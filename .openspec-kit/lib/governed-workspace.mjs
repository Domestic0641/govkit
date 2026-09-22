import { accessSync, constants, existsSync, realpathSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { delimiter, dirname, isAbsolute, posix, resolve, win32 } from 'node:path';

const apiFor = platform => platform === 'win32' ? win32 : posix;

export function resolvePaseoLauncher({ env = process.env, platform = process.platform, access = accessSync } = {}) {
  const api = apiFor(platform);
  const windows = platform === 'win32';
  const explicitKey = Object.keys(env).find(key => key === 'PASEO_CLI');
  const explicit = explicitKey === undefined ? null : env[explicitKey];
  const check = candidate => access(candidate, windows ? constants.F_OK : constants.X_OK);
  if (explicit !== null) {
    if (!explicit || !isAbsoluteFor(explicit, platform)) return { executable: null, source: 'PASEO_CLI', error: 'invalid-explicit-launcher' };
    try { check(explicit); return { executable: explicit, source: 'PASEO_CLI', invocation: windowsCmd(explicit, platform) }; }
    catch { return { executable: null, source: 'PASEO_CLI', error: 'invalid-explicit-launcher' }; }
  }
  const pathKey = Object.keys(env).find(key => key.toUpperCase() === 'PATH');
  const path = pathKey ? env[pathKey] : '';
  const extensions = windows ? (env.PATHEXT ?? '.COM;.EXE;.BAT;.CMD').split(';').filter(Boolean) : [''];
  for (const directory of String(path).split(windows ? ';' : delimiter).filter(Boolean)) {
    for (const extension of extensions) {
      const candidate = api.join(directory, windows ? `paseo${extension}` : 'paseo');
      try { check(candidate); return { executable: candidate, source: 'PATH', invocation: windowsCmd(candidate, platform) }; } catch {}
    }
  }
  return { executable: null, source: 'PATH', error: 'launcher-not-found' };
}

function isAbsoluteFor(value, platform) {
  return apiFor(platform).isAbsolute(value);
}

function windowsCmd(executable, platform) {
  return platform === 'win32' && /\.(?:cmd|bat)$/iu.test(executable) ? 'cmd' : 'direct';
}

export function parseWorkspaceInventory(value) {
  const input = typeof value === 'string' ? JSON.parse(value) : value;
  if (!Array.isArray(input)) throw new Error('Paseo workspace inventory must be an array');
  return input.map((item, index) => {
    if (!item || typeof item !== 'object' || typeof item.workspaceId !== 'string' || typeof item.cwd !== 'string') {
      throw new Error(`Paseo workspace inventory item ${index} is malformed`);
    }
    return { workspaceId: item.workspaceId, cwd: resolve(item.cwd), title: String(item.name ?? item.title ?? ''), isolation: item.isolation ?? null };
  });
}

export function inspectGitCheckout(cwd, { spawn = spawnSync } = {}) {
  const git = args => {
    const result = spawn('git', ['-C', cwd, ...args], { encoding: 'utf8' });
    return result.status === 0 ? result.stdout.trim() : null;
  };
  const root = git(['rev-parse', '--show-toplevel']);
  const commonRaw = git(['rev-parse', '--git-common-dir']);
  if (!root || !commonRaw) return null;
  const commonDir = resolve(root, commonRaw);
  const operationMarkers = [
    ['merge', 'MERGE_HEAD'], ['cherry-pick', 'CHERRY_PICK_HEAD'],
    ['revert', 'REVERT_HEAD'], ['bisect', 'BISECT_LOG'],
    ['rebase', 'rebase-merge'], ['rebase', 'rebase-apply'],
  ];
  const activeOperation = operationMarkers.find(([, marker]) => {
    const path = git(['rev-parse', '--git-path', marker]);
    return path && existsSync(resolve(root, path));
  })?.[0] ?? null;
  return {
    cwd: resolve(cwd), root: resolve(root), commonDir,
    repositoryRoot: commonDir.endsWith(`${apiFor(process.platform).sep}.git`) ? dirname(commonDir) : resolve(root),
    branch: git(['symbolic-ref', '--quiet', '--short', 'HEAD']),
    checkpoint: git(['rev-parse', 'HEAD']),
    dirty: Boolean(git(['status', '--porcelain=v1', '--untracked-files=all'])),
    activeOperation,
  };
}

export function inspectRegisteredWorktrees(repositoryRoot, { spawn = spawnSync } = {}) {
  const result = spawn('git', ['-C', repositoryRoot, 'worktree', 'list', '--porcelain', '-z'], { encoding: 'utf8' });
  if (result.status !== 0) throw new Error('Registered Git worktrees are unavailable');
  return result.stdout.split('\0\0').filter(Boolean).map(block => {
    const fields = Object.fromEntries(block.split('\0').filter(Boolean).map(line => [line.split(' ')[0], line.includes(' ') ? line.slice(line.indexOf(' ') + 1) : true]));
    return { cwd: resolve(fields.worktree), checkpoint: fields.HEAD, branch: fields.branch?.replace(/^refs\/heads\//u, '') ?? null, detached: 'detached' in fields };
  });
}

export function prepareCanonicalBranch({ repositoryRoot, change, branch, checkpoint, apply = false, spawn = spawnSync } = {}) {
  const expectedBranch = change ? `change/${change}` : null;
  if (!repositoryRoot || !change || !branch || !checkpoint) throw new Error('Branch preparation requires repository, change, branch, and checkpoint');
  if (branch !== expectedBranch) throw new Error(`Canonical branch mismatch: expected ${expectedBranch}`);
  const git = args => spawn('git', ['-C', repositoryRoot, ...args], { encoding: 'utf8' });
  const object = git(['rev-parse', '--verify', `${checkpoint}^{commit}`]);
  if (object.status !== 0 || object.stdout.trim() !== checkpoint) throw new Error('Checkpoint is not an exact commit object');
  const ref = `refs/heads/${branch}`;
  const existing = git(['rev-parse', '--verify', '--quiet', ref]);
  if (existing.status === 0) {
    const tip = existing.stdout.trim();
    if (tip !== checkpoint) throw new Error(`Canonical branch checkpoint mismatch: expected ${checkpoint}, found ${tip}`);
    return { status: 'existing', ref, checkpoint, mutated: false };
  }
  if (existing.status !== 1) throw new Error('Canonical branch lookup failed');
  if (!apply) return { status: 'absent', ref, checkpoint, mutated: false };
  const zero = '0000000000000000000000000000000000000000';
  const updated = git(['update-ref', ref, checkpoint, zero]);
  if (updated.status !== 0) throw new Error(updated.stderr?.trim() || 'Atomic canonical branch creation failed');
  return { status: 'created', ref, checkpoint, mutated: true };
}

export function evaluateGitPlacement({ checkout, worktrees, branch, checkpoint, requireChangeWorktree = true } = {}) {
  if (!checkout || !branch || !checkpoint) return { outcome: 'blocked', reason: 'missing-lineage' };
  const candidates = worktrees.filter(item => item.branch === branch);
  if (candidates.length !== 1) return { outcome: 'blocked', reason: candidates.length ? 'branch-worktree-ambiguous' : 'branch-worktree-missing', candidates };
  const target = candidates[0];
  if (target.checkpoint !== checkpoint) return { outcome: 'blocked', reason: 'checkpoint-mismatch', target };
  if (requireChangeWorktree && resolve(target.cwd) === resolve(checkout.repositoryRoot)) return { outcome: 'blocked', reason: 'primary-checkout-mutation-refused', target };
  if (resolve(target.cwd) !== resolve(checkout.root) || checkout.branch !== branch || checkout.checkpoint !== checkpoint) return { outcome: 'blocked', reason: 'wrong-worktree', target };
  if (checkout.activeOperation) return { outcome: 'blocked', reason: 'active-git-operation', operation: checkout.activeOperation, target };
  return { outcome: 'placed-here', target, dirty: checkout.dirty };
}

export function workspaceCreateArgs({ repository, branch, slug, title }) {
  for (const [name, value] of Object.entries({ repository, branch, slug, title })) if (typeof value !== 'string' || !value) throw new Error(`${name} is required`);
  return ['workspace', 'create', '--json', '--path', repository, '--isolation', 'worktree', '--mode', 'checkout-branch', '--branch', branch, '--worktree-slug', slug, '--title', title];
}

const quotePosix = value => `'${String(value).replaceAll("'", "'\\''")}'`;
const quoteWindows = value => {
  if (/[\r\n%]/u.test(value)) throw new Error('Manual command contains an unsupported Windows token');
  return `"${String(value).replaceAll('"', '""')}"`;
};

export function renderManualCommand({ launcher, args, platform = process.platform }) {
  if (!launcher?.executable) throw new Error('A validated Paseo launcher is required');
  const quote = platform === 'win32' ? quoteWindows : quotePosix;
  const command = [launcher.executable, ...args].map(quote).join(' ');
  return launcher.invocation === 'cmd' ? `${quote(process.env.ComSpec ?? 'cmd.exe')} /d /s /v:off /c "${command}"` : command;
}

export function reconcileProvisioning({ inventory, worktrees, repositoryRoot, branch, checkpoint, title, isolation = 'worktree', attempted = false } = {}) {
  const branchTrees = worktrees.filter(item => item.branch === branch);
  if (branchTrees.length > 1) return { status: 'conflict', reason: 'branch-worktree-ambiguous', manualEligible: false };
  if (branchTrees.length === 1) {
    const tree = branchTrees[0];
    const matches = inventory.filter(item => samePath(item.cwd, tree.cwd));
    if (tree.checkpoint !== checkpoint || matches.length !== 1) return { status: 'conflict', reason: tree.checkpoint !== checkpoint ? 'checkpoint-mismatch' : 'workspace-ambiguous', manualEligible: false };
    if (matches[0].title !== title) return { status: 'conflict', reason: 'title-mismatch', workspace: matches[0], manualEligible: false };
    if (matches[0].isolation !== isolation) return { status: 'conflict', reason: 'isolation-mismatch', workspace: matches[0], manualEligible: false };
    return { status: 'ready', workspace: matches[0], worktree: tree, reused: !attempted, manualEligible: false };
  }
  return attempted
    ? { status: 'unresolved', reason: 'create-result-unproved', manualEligible: false }
    : { status: 'absent', manualEligible: true, repositoryRoot };
}

export async function provisionWorkspace({ readState, create, request, timeoutMs = 120_000, intervalMs = 2_000, now = Date.now, wait = ms => new Promise(resolve => setTimeout(resolve, ms)) } = {}) {
  if (typeof readState !== 'function' || typeof create !== 'function') throw new Error('Provisioning requires readState and create functions');
  const before = await readState();
  const initial = reconcileProvisioning({ ...before, ...request, attempted: false });
  if (initial.status !== 'absent') return { ...initial, createAttempts: 0 };
  let result;
  try { result = await create(); }
  catch (error) {
    if (error?.beforeLaunch === true) return { ...initial, createAttempts: 0, createResult: { error: error.message, beforeLaunch: true } };
    result = { error: error instanceof Error ? error.message : String(error) };
  }
  const deadline = now() + timeoutMs;
  do {
    const after = reconcileProvisioning({ ...(await readState()), ...request, attempted: true });
    if (after.status === 'ready' || after.status === 'conflict') return { ...after, createAttempts: 1, createResult: result };
    if (now() >= deadline) return { ...after, createAttempts: 1, createResult: result };
    await wait(Math.min(intervalMs, Math.max(0, deadline - now())));
  } while (true);
}

export function classifyPrimaryWorkspaces({ inventory, primaryCwd, activeWorkspaceIds = [] } = {}) {
  const candidates = inventory.filter(item => samePath(item.cwd, primaryCwd));
  const active = new Set(activeWorkspaceIds);
  const canonical = candidates.filter(item => item.title === 'default');
  const useful = candidates.filter(item => active.has(item.workspaceId));
  const preserved = canonical.length === 1 ? canonical[0] : useful.length === 1 ? useful[0] : candidates.length === 1 ? candidates[0] : null;
  if (!preserved) return { status: candidates.length ? 'ambiguous' : 'missing', candidates, preserve: null, archive: [] };
  const archive = candidates.filter(item => item !== preserved && !active.has(item.workspaceId));
  const unresolved = candidates.filter(item => item !== preserved && active.has(item.workspaceId));
  return { status: unresolved.length ? 'ambiguous' : 'ready', candidates, preserve: preserved, archive, unresolved, rename: preserved.title === 'default' ? null : { workspaceId: preserved.workspaceId, title: 'default' } };
}

function samePath(left, right) {
  const canonical = value => { try { return realpathSync.native(value); } catch { return resolve(value); } };
  return canonical(left) === canonical(right);
}
