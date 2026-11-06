import { accessSync, constants, existsSync, readFileSync, realpathSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { basename, delimiter, dirname, isAbsolute, posix, resolve, win32 } from 'node:path';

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
    return { workspaceId: item.workspaceId, cwd: resolve(item.cwd), title: String(item.name ?? item.title ?? ''), isolation: item.isolation ?? null, project: item.project ?? null };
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

export function validateBranchPrefix(prefix) {
  if (typeof prefix !== 'string' || !prefix || /[/~^:?*[\]\\\x00-\x20]|\.\.|@\{|^[-.]|\.lock$|\.$/u.test(prefix)) throw new Error(`Unsafe --branch-prefix: ${JSON.stringify(prefix)}`);
  return prefix;
}

export function prepareCanonicalBranch({ repositoryRoot, change, branch, checkpoint, apply = false, branchPrefix = 'change', spawn = spawnSync } = {}) {
  const expectedBranch = change ? `${branchPrefix}/${change}` : null;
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

export function inspectPaseoCreationState({ repositoryRoot, change, branch, checkpoint, branchPrefix = 'change', spawn = spawnSync } = {}) {
  if (!repositoryRoot || !change || !branch || !checkpoint) throw new Error('Creation inspection requires repository, change, branch, and checkpoint');
  if (branch !== `${branchPrefix}/${change}`) throw new Error(`Canonical branch mismatch: expected ${branchPrefix}/${change}`);
  const git = args => spawn('git', ['-C', repositoryRoot, ...args], { encoding: 'utf8' });
  const object = git(['rev-parse', '--verify', `${checkpoint}^{commit}`]);
  if (object.status !== 0 || object.stdout.trim() !== checkpoint) throw new Error('Checkpoint is not an exact commit object');
  const primaryBranch = git(['symbolic-ref', '--quiet', '--short', 'HEAD']);
  const defaultBranch = primaryBranch.status === 0 ? primaryBranch.stdout.trim() || null : null;
  const defaultRef = defaultBranch ? `refs/heads/${defaultBranch}` : null;
  const defaultTip = defaultRef ? git(['rev-parse', '--verify', defaultRef]) : { status: 1, stdout: '' };
  const branchRef = `refs/heads/${branch}`;
  const branchTip = git(['rev-parse', '--verify', '--quiet', branchRef]);
  if (![0, 1].includes(branchTip.status)) throw new Error('Canonical branch lookup failed');
  return {
    defaultBranch,
    defaultRef,
    defaultCheckpoint: defaultTip.status === 0 ? defaultTip.stdout.trim() : null,
    branchRef,
    branchCheckpoint: branchTip.status === 0 ? branchTip.stdout.trim() : null,
  };
}

export function inspectPaseoComparison(worktreeRoot, { spawn = spawnSync } = {}) {
  const git = args => spawn('git', ['-C', worktreeRoot, ...args], { encoding: 'utf8' });
  const gitDirResult = git(['rev-parse', '--absolute-git-dir']);
  const metadataResult = git(['rev-parse', '--git-path', 'paseo/worktree.json']);
  if (gitDirResult.status !== 0 || metadataResult.status !== 0) return { status: 'unavailable', reason: 'git-metadata-path-unavailable' };
  const gitDir = resolve(gitDirResult.stdout.trim());
  const metadataPath = resolve(worktreeRoot, metadataResult.stdout.trim());
  const expectedPath = resolve(gitDir, 'paseo', 'worktree.json');
  if (metadataPath !== expectedPath) return { status: 'unavailable', reason: 'unsafe-metadata-path', metadataPath };
  let metadata;
  try {
    if (realpathSync.native(metadataPath) !== metadataPath) return { status: 'unavailable', reason: 'unsafe-metadata-path', metadataPath };
    metadata = JSON.parse(readFileSync(metadataPath, 'utf8'));
  }
  catch { return { status: 'unavailable', reason: 'metadata-unreadable', metadataPath }; }
  if (!metadata || ![1, 2].includes(metadata.version) || typeof metadata.baseRefName !== 'string' || !metadata.baseRefName || typeof metadata.baseRef !== 'string' || !metadata.baseRef) {
    return { status: 'unavailable', reason: 'metadata-shape-unsupported', metadataPath, version: metadata?.version ?? null };
  }
  return { status: 'observed', baseRefName: metadata.baseRefName, baseRef: metadata.baseRef, version: metadata.version, metadataPath };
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

export function workspaceCreateArgs({ route = 'branch-off', repository, branch, baseRef, slug, title, project }) {
  for (const [name, value] of Object.entries({ repository, branch, slug, title })) if (typeof value !== 'string' || !value) throw new Error(`${name} is required`);
  const projectArgs = project ? ['--project', project] : [];
  if (route === 'checkout-branch') {
    return ['workspace', 'create', '--json', '--path', repository, '--isolation', 'worktree', '--mode', 'checkout-branch', '--branch', branch, '--worktree-slug', slug, '--title', title, ...projectArgs];
  }
  if (route !== 'branch-off') throw new Error(`Unsupported workspace creation route: ${route}`);
  if (typeof baseRef !== 'string' || !baseRef) throw new Error('baseRef is required');
  return ['workspace', 'create', '--json', '--path', repository, '--isolation', 'worktree', '--mode', 'branch-off', '--base', baseRef, '--new-branch', branch, '--worktree-slug', slug, '--title', title, ...projectArgs];
}

const quotePosix = value => `'${String(value).replaceAll("'", "'\\''")}'`;
const quoteWindows = value => {
  // Deliberate CR/LF rejection (safety check, not line-ending normalization).
  if (/[\r\n%]/u.test(value)) throw new Error('Manual command contains an unsupported Windows token');
  return `"${String(value).replaceAll('"', '""')}"`;
};

export function renderManualCommand({ launcher, args, platform = process.platform }) {
  if (!launcher?.executable) throw new Error('A validated Paseo launcher is required');
  const quote = platform === 'win32' ? quoteWindows : quotePosix;
  const command = [launcher.executable, ...args].map(quote).join(' ');
  return launcher.invocation === 'cmd' ? `${quote(process.env.ComSpec ?? 'cmd.exe')} /d /s /v:off /c "${command}"` : command;
}

export function reconcileProvisioning({ inventory, worktrees, repositoryRoot, branch, checkpoint, title, slug = null, route = 'branch-off', attempted = false, branchCheckpoint = null, defaultCheckpoint = null, baseRef = null, baseName = null, comparison = null } = {}) {
  const branchTrees = worktrees.filter(item => item.branch === branch);
  if (branchTrees.length > 1) return { status: 'conflict', reason: 'branch-worktree-ambiguous', manualEligible: false };
  if (branchTrees.length === 1) {
    const tree = branchTrees[0];
    const matches = inventory.filter(item => samePath(item.cwd, tree.cwd));
    if (tree.checkpoint !== checkpoint) return { status: 'conflict', reason: 'checkpoint-mismatch', manualEligible: false };
    if (matches.length !== 1) return { status: attempted ? 'unresolved' : 'conflict', reason: attempted ? 'create-result-unproved' : 'existing-checkout-without-workspace', manualEligible: false, worktree: tree };
    if (matches[0].title !== title) return { status: 'conflict', reason: 'title-mismatch', workspace: matches[0], manualEligible: false };
    if (attempted && matches[0].isolation !== 'worktree') return { status: 'conflict', reason: 'isolation-mismatch', workspace: matches[0], manualEligible: false };
    if (attempted && route === 'branch-off') {
      if (comparison?.status !== 'observed') return { status: 'conflict', reason: comparison?.reason ?? 'comparison-unproved', workspace: matches[0], worktree: tree, comparison, manualEligible: false };
      if (comparison.baseRef !== baseRef || comparison.baseRefName !== baseName) return { status: 'conflict', reason: 'comparison-mismatch', workspace: matches[0], worktree: tree, comparison, manualEligible: false };
    }
    return { status: 'ready', route, workspace: matches[0], worktree: tree, comparison: attempted && route === 'branch-off' ? comparison : undefined, comparisonLimited: route !== 'branch-off', reused: !attempted, manualEligible: false };
  }
  if (route === 'occupied') return { status: 'conflict', reason: 'existing-checkout-without-workspace', manualEligible: false };
  if (route === 'checkout-branch' && branchCheckpoint !== checkpoint) return { status: 'conflict', reason: 'checkpoint-mismatch', branchCheckpoint, manualEligible: false };
  if (route === 'branch-off' && branchCheckpoint) return { status: 'conflict', reason: 'branch-unexpectedly-exists', branchCheckpoint, manualEligible: false };
  if (!attempted && route === 'branch-off' && defaultCheckpoint !== checkpoint) return { status: 'conflict', reason: 'default-checkpoint-mismatch', defaultCheckpoint, manualEligible: false };
  if (!attempted && inventory.some(item => item.title === title)) return { status: 'conflict', reason: 'target-workspace-occupied', workspaces: inventory.filter(item => item.title === title), manualEligible: false };
  if (!attempted && slug && worktrees.some(item => apiFor(process.platform).basename(item.cwd) === slug)) return { status: 'conflict', reason: 'target-path-occupied', worktrees: worktrees.filter(item => apiFor(process.platform).basename(item.cwd) === slug), manualEligible: false };
  return attempted
    ? { status: 'unresolved', reason: 'create-result-unproved', inventory, worktrees, branchCheckpoint, defaultCheckpoint, manualEligible: false }
    : { status: 'absent', route, manualEligible: true, repositoryRoot };
}

export async function provisionWorkspace({ readState, create, request, timeoutMs = 120_000, intervalMs = 2_000, now = Date.now, wait = ms => new Promise(resolve => setTimeout(resolve, ms)) } = {}) {
  if (typeof readState !== 'function' || typeof create !== 'function') throw new Error('Provisioning requires readState and create functions');
  const before = await readState();
  const initial = reconcileProvisioning({ ...before, ...request, attempted: false });
  if (initial.status !== 'absent') return { ...initial, createAttempts: 0 };
  const fresh = reconcileProvisioning({ ...(await readState()), ...request, attempted: false });
  if (fresh.status !== 'absent') return { ...fresh, createAttempts: 0 };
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


export function parseProjectInventory(value) {
  const input = typeof value === 'string' ? JSON.parse(value) : value;
  if (!Array.isArray(input)) throw new Error('Paseo project inventory must be an array');
  return input.map((item, index) => {
    if (!item || typeof item.projectId !== 'string' || !item.projectId ||
        typeof item.path !== 'string' || !item.path || typeof item.name !== 'string' || !item.name) {
      throw new Error(`Paseo project inventory item ${index} is malformed`);
    }
    return { projectId: item.projectId, path: resolve(item.path), name: item.name };
  });
}

export function resolveProjectWorkspace({ projects, inventory = [], repositoryRoot, worktreeRoot } = {}) {
  const matches = projects.filter(item => samePath(item.path, repositoryRoot));
  if (matches.length > 1) return { status: 'conflict', reason: 'duplicate-projects', projects: matches };
  if (!matches.length) return { status: 'missing', reason: 'project-missing' };
  const project = matches[0];
  if (project.name !== basename(repositoryRoot)) return { status: 'conflict', reason: 'project-name-mismatch', project };
  // The public workspace listing exposes the project name, not its ID.
  if (projects.some(item => item.projectId !== project.projectId && item.name === project.name)) {
    return { status: 'conflict', reason: 'ambiguous-project-name', project };
  }
  if (!worktreeRoot) return { status: 'ready', project, workspace: null };
  const workspaces = inventory.filter(item => samePath(item.cwd, worktreeRoot));
  if (workspaces.length > 1) return { status: 'conflict', reason: 'duplicate-workspaces', project, workspaces };
  if (!workspaces.length) return { status: 'missing', reason: 'workspace-missing', project };
  const workspace = workspaces[0];
  if (workspace.project !== project.name) return { status: 'conflict', reason: 'workspace-project-mismatch', project, workspace };
  return { status: 'ready', project, workspace };
}

/** Create at most once, then reconcile only by reading, including ambiguous returns. */
export async function resolveOrCreateProject({ readProjects, createProject, repositoryRoot, apply = false } = {}) {
  const read = async () => resolveProjectWorkspace({ projects: parseProjectInventory(await readProjects()), repositoryRoot });
  const before = await read();
  if (before.status !== 'missing' || !apply) return { ...before, createAttempts: 0 };
  const fresh = await read();
  if (fresh.status !== 'missing') return { ...fresh, createAttempts: 0 };
  let createResult;
  try { createResult = await createProject(repositoryRoot); }
  catch (error) { createResult = { error: error.message }; }
  let after;
  try { after = await read(); }
  catch (error) { after = { status: 'ambiguous', reason: 'project-reconciliation-unavailable', error: error.message }; }
  return { ...after, ...(after.status === 'missing' ? { status: 'ambiguous', reason: 'project-create-unproved' } : {}), createAttempts: 1, createResult };
}
