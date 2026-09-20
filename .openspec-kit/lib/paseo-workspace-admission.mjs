import { accessSync, constants, existsSync, realpathSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { basename, dirname, isAbsolute, relative, resolve, win32, posix } from 'node:path';

const pathApi = platform => platform === 'win32' ? win32 : posix;

export function resolveExecutableOnPath(name, { env = process.env, platform = process.platform, accessFn } = {}) {
  const api = pathApi(platform);
  const windows = platform === 'win32';
  const check = accessFn ?? (candidate => accessSync(candidate, windows ? constants.F_OK : constants.X_OK));
  const pathKey = Object.keys(env).find(key => key.toUpperCase() === 'PATH');
  const pathValue = pathKey ? env[pathKey] : '';
  const extensions = windows && !api.extname(name) ? ['', '.cmd', '.exe', '.bat'] : [''];
  for (const directory of String(pathValue).split(windows ? ';' : ':').filter(Boolean)) {
    for (const extension of extensions) {
      const candidate = api.join(directory, `${name}${extension}`);
      try { check(candidate); return candidate; } catch {}
    }
  }
  return null;
}

export function resolvePaseoLauncher({ env = process.env, platform = process.platform, resolveExecutable = resolveExecutableOnPath, accessFn } = {}) {
  const key = Object.keys(env).find(candidate => candidate === 'PASEO_CLI');
  const explicit = key === undefined ? null : env[key];
  if (explicit) {
    const windows = platform === 'win32';
    const check = accessFn ?? (candidate => accessSync(candidate, windows ? constants.F_OK : constants.X_OK));
    try { check(explicit); return { executable: explicit, source: 'PASEO_CLI', error: null }; }
    catch { return { executable: null, source: 'PASEO_CLI', error: 'invalid-explicit-launcher', observed: explicit }; }
  }
  let executable = null;
  try { executable = resolveExecutable('paseo', { env, platform }); } catch { executable = null; }
  return executable
    ? { executable, source: 'PATH', error: null }
    : { executable: null, source: 'PATH', error: 'launcher-not-found' };
}

const parsePublicPaseoResult = (result, expected, label) => {
  let detail = null;
  try { detail = JSON.parse(result.stdout ?? ''); } catch {}
  const valid = result.status === 0 && expected(detail);
  return {
    available: valid,
    status: result.status,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? result.error?.message ?? '',
    detail: valid ? detail : null,
    diagnostic: valid ? null : `${label}-${result.status === 0 ? 'malformed' : 'failed'}`,
  };
};

export function queryPaseoPublicEvidence(run, { target } = {}) {
  if (typeof target !== 'string' || target.trim() === '') return { available: false, target: target ?? null, diagnostic: 'paseo-target-missing' };
  const daemon = parsePublicPaseoResult(run(['ls', '--all', '--global', '--json']), Array.isArray, 'paseo-daemon-rpc');
  const providers = parsePublicPaseoResult(run(['provider', 'ls', '--json']), Array.isArray, 'paseo-provider-list');
  return {
    available: daemon.available && providers.available,
    target,
    daemon,
    providers,
    diagnostic: daemon.diagnostic ?? providers.diagnostic ?? null,
  };
}

export function probePaseoApplicability({ env = process.env, cwd = process.cwd(), platform = process.platform, resolveExecutable = resolveExecutableOnPath, accessFn } = {}) {
  const read = name => { const key = Object.keys(env).find(candidate => candidate === name); return key === undefined ? null : env[key]; };
  const agentId = read('PASEO_AGENT_ID');
  const agentCwd = read('PASEO_AGENT_CWD');
  const agentIdPresent = agentId !== null && agentId !== '';
  const agentCwdPresent = agentCwd !== null && agentCwd !== '';
  const observed = {
    agentIdPresent, agentCwdPresent, agentId: agentIdPresent ? agentId : null, agentCwd: agentCwdPresent ? agentCwd : null,
    processCwd: resolve(cwd), agentCwdMatchesProcessCwd: agentCwdPresent ? resolve(agentCwd) === resolve(cwd) : null,
  };
  if (!agentIdPresent && !agentCwdPresent) return { outcome: 'not-paseo', observed, executable: null, reason: 'no Paseo harness environment fields were present' };
  const launcher = resolvePaseoLauncher({ env, platform, resolveExecutable, accessFn });
  if (!launcher.executable) {
    const reason = launcher.error === 'invalid-explicit-launcher'
      ? 'PASEO_CLI does not identify a launchable file'
      : 'Paseo harness evidence is present but no Paseo launcher is available from PASEO_CLI or PATH';
    return { outcome: 'paseo-present-unusable', observed, executable: null, launcher, reason };
  }
  if (agentCwdPresent && !observed.agentCwdMatchesProcessCwd) return { outcome: 'paseo-present-unusable', observed, executable: launcher.executable, launcher, reason: 'PASEO_AGENT_CWD differs from the process working directory' };
  return { outcome: 'paseo-active', observed, executable: launcher.executable, launcher, reason: 'Paseo harness evidence is present and consistent with the process working directory' };
}

export function resolveRepositoryRoot({ root, commonDir }, platform = process.platform) {
  const api = pathApi(platform);
  return api.basename(commonDir) === '.git' ? api.dirname(commonDir) : api.resolve(root);
}

function gitRead(cwd, args) {
  const result = spawnSync('git', ['-C', cwd, ...args], { encoding: 'utf8' });
  return result.status === 0 && typeof result.stdout === 'string' ? result.stdout.trim() : null;
}

// One read-only Git identity reader shared by the admission entry point and the
// preflight gate, so workspace, branch, and checkpoint identity cannot drift.
export function inspectGitCheckout(cwd) {
  if (!cwd) return null;
  const root = gitRead(cwd, ['rev-parse', '--show-toplevel']);
  if (root === null) return null;
  const commonRaw = gitRead(cwd, ['rev-parse', '--git-common-dir']);
  if (commonRaw === null) return null;
  const commonDir = resolve(root, commonRaw);
  return {
    cwd: resolve(cwd),
    root: resolve(root),
    commonDir,
    repositoryRoot: resolveRepositoryRoot({ root, commonDir }),
    branch: gitRead(cwd, ['symbolic-ref', '--quiet', '--short', 'HEAD']),
    checkpoint: gitRead(cwd, ['rev-parse', 'HEAD']),
    dirty: Boolean(gitRead(cwd, ['status', '--porcelain=v1', '--untracked-files=all'])),
    gitOperation: ['MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'BISECT_LOG', 'rebase-merge', 'rebase-apply'].find(name => existsSync(resolve(commonDir, name))) ?? false,
  };
}

// One candidate matcher shared by the admission entry point and the preflight
// gate. It preserves ambiguity and divergence as facts rather than reducing
// them to a single matches boolean.
export function matchGovernedWorkspaces({ workspaces = [], repositoryRoot, expectedBranch, expectedCheckpoint, cwd, changeMutation = true } = {}) {
  const pathIdentity = value => {
    let normalized = resolve(value);
    try { normalized = realpathSync.native(normalized); } catch {}
    return process.platform === 'win32' ? normalized.toLowerCase() : normalized;
  };
  const sameRepository = workspace => Boolean(workspace.git && repositoryRoot && pathIdentity(workspace.git.repositoryRoot) === pathIdentity(repositoryRoot));
  const candidates = workspaces.filter(workspace => {
    if (changeMutation && workspace.isolation === 'local') return false;
    return sameRepository(workspace)
      && workspace.git.branch === expectedBranch
      && (!expectedCheckpoint || workspace.git.checkpoint === expectedCheckpoint);
  });
  const destination = candidates.length === 1 ? candidates[0] : null;
  const currentWorkspace = workspaces.find(workspace => workspace.cwd && cwd && pathIdentity(workspace.cwd) === pathIdentity(cwd));
  const divergent = workspaces.some(workspace => sameRepository(workspace)
    && workspace.git.branch === expectedBranch
    && Boolean(expectedCheckpoint)
    && workspace.git.checkpoint !== expectedCheckpoint);
  return {
    candidates,
    destination,
    currentWorkspace,
    divergent,
    workspace: {
      matches: candidates.length === 1,
      matchCount: candidates.length,
      current: Boolean(destination && cwd && pathIdentity(destination.cwd) === pathIdentity(cwd)),
      ambiguous: candidates.length > 1,
      divergent,
      id: destination?.workspaceId,
      cwd: destination?.cwd,
    },
  };
}

// Resolve the qualified publishing destination for an OSGK branch using the
// one shared precedence: branch pushRemote, remote.pushDefault, branch remote,
// then the sole remote whose fetch and push endpoints match. Stop on ambiguity.
export function resolvePublishingRemote({ repositoryRoot, branch } = {}) {
  if (!repositoryRoot || !branch) return null;
  const configured = gitRead(repositoryRoot, ['config', '--get', `branch.${branch}.pushRemote`])
    ?? gitRead(repositoryRoot, ['config', '--get', 'remote.pushDefault'])
    ?? gitRead(repositoryRoot, ['config', '--get', `branch.${branch}.remote`]);
  const remotes = (gitRead(repositoryRoot, ['remote']) ?? '').split('\n').map(name => name.trim()).filter(Boolean);
  const qualifies = name => {
    const fetches = (gitRead(repositoryRoot, ['config', '--get-all', `remote.${name}.url`]) ?? '').split('\n').filter(Boolean);
    const configuredPushes = (gitRead(repositoryRoot, ['config', '--get-all', `remote.${name}.pushurl`]) ?? '').split('\n').filter(Boolean);
    const pushes = configuredPushes.length > 0 ? configuredPushes : fetches;
    return fetches.length === 1 && pushes.length === 1 && fetches[0] === pushes[0];
  };
  if (configured && remotes.includes(configured) && qualifies(configured)) return configured;
  const matching = remotes.filter(qualifies);
  return matching.length === 1 ? matching[0] : null;
}

// The verified published change tip is the qualified publishing destination's
// remote-tracking ref for the same-named branch.
export function resolvePublishedChangeCheckpoint({ repositoryRoot, branch } = {}) {
  if (!repositoryRoot || !branch) return null;
  const remote = resolvePublishingRemote({ repositoryRoot, branch });
  if (!remote) return null;
  const ref = `refs/remotes/${remote}/${branch}`;
  const checkpoint = gitRead(repositoryRoot, ['rev-parse', '--verify', '--quiet', ref]);
  return checkpoint ? { remote, ref, checkpoint } : null;
}

export function isNestedPath(parent, child, platform = process.platform) {
  const api = pathApi(platform);
  const rel = api.relative(api.resolve(parent), api.resolve(child));
  return rel !== '' && !rel.startsWith('..') && !api.isAbsolute(rel);
}

export function verifyCreatedWorkspace(observed = {}, required = {}) {
  if (observed.branch !== required.branch) throw new Error('Paseo create postcondition failed: the created branch differs from the governed identity');
  if (observed.checkpoint !== required.checkpoint) throw new Error('Paseo create postcondition failed: the created checkpoint differs from the required checkpoint');
  if (observed.dirty) throw new Error('Paseo create postcondition failed: the created worktree is not clean');
  return true;
}

export const PASEO_COMPATIBILITY_BASELINES = Object.freeze([
  Object.freeze({
    baseline: Object.freeze({ cli: '0.8.0', daemon: '0.8.0', client: 'ios', clientVersion: '0.8.0' }),
    capabilities: Object.freeze({ workspaceCreate: true, workspaceReuse: true, providerPlacement: true, agentOpening: true, ownerInteraction: true, identityReporting: true, archive: true, history: true }),
    providers: Object.freeze({ codex: Object.freeze({}), pi: Object.freeze({}) }),
  }),
]);

export const REQUIRED_PASEO_CAPABILITIES = Object.freeze(['workspaceCreate', 'workspaceReuse', 'providerPlacement', 'agentOpening', 'ownerInteraction', 'identityReporting', 'archive', 'history']);
const issue = (code, observed, recovery) => ({ code, observed, recovery });
const compatibilityWarnings = (actual, baseline) => ['cli', 'daemon', 'client', 'clientVersion']
  .filter(key => actual?.[key] !== baseline[key])
  .map(key => issue(`unverified-compatibility:${key}`, actual?.[key] ?? null, `baseline ${key} is ${baseline[key]}; continue when required capabilities pass and no incompatible evidence is known`));

// One ambiguity/divergence/nesting classifier shared by the canonical decision
// and the preflight gate.
export function paseoWorkspaceIssues(workspace = {}) {
  const issues = [];
  if ((workspace.matchCount ?? 0) > 1 || workspace.ambiguous) issues.push(issue('workspace-ambiguous', workspace.matchCount, 'retain all candidates and choose no workspace'));
  if (workspace.divergent) issues.push(issue('workspace-divergent', true, 'restore the workspace to the qualified checkpoint'));
  if (workspace.nested) issues.push(issue('workspace-nested', true, 'use one non-nested Paseo-owned workspace'));
  if ((workspace.activeAgentCount ?? 0) > 1) issues.push(issue('workspace-agent-ambiguous', workspace.activeAgentCount, 'retain the workspace and let the owner select one fresh continuation'));
  return issues;
}

export function selectExactPaseoAgent({ agents = [], agentId, workspaceCwd, provider } = {}) {
  if (!agentId || !workspaceCwd || !provider) return null;
  return agents.find(candidate => candidate.id === agentId
    && candidate.cwd === workspaceCwd
    && (candidate.provider ?? '').startsWith(provider)) ?? null;
}

export function observePaseoCompatibility({ compatibility, provider, providerModel, availableProviders = [] } = {}) {
  const contract = PASEO_COMPATIBILITY_BASELINES[0];
  const providerContract = contract.providers?.[provider];
  const available = availableProviders.some(candidate => {
    const identity = (candidate.provider ?? candidate.label)?.toLowerCase();
    const enabled = candidate.enabled === undefined || candidate.enabled === true || String(candidate.enabled).toLowerCase() === 'enabled';
    const status = String(candidate.status ?? candidate.path ?? '').toLowerCase();
    return identity === provider?.toLowerCase() && enabled && status === 'available';
  });
  const capabilities = Object.fromEntries(REQUIRED_PASEO_CAPABILITIES.map(name => [name, Boolean(contract.capabilities?.[name] && available)]));
  return { contract, warnings: compatibilityWarnings(compatibility ?? {}, contract.baseline), capabilityBasis: 'declared-baseline+provider-availability', provider: { name: provider ?? null, model: providerModel ?? null, available, supported: Boolean(providerContract && available) }, capabilities };
}

export function evaluatePaseoPlacement({ changeMutation = false, initiation = false, repository = {}, workspace = {} } = {}) {
  if (changeMutation && repository.localCheckout) {
    if (workspace.matches && !workspace.current) {
      return { outcome: 'manual-handoff', operation: 'handoff', workspaceId: workspace.id ?? null, cwd: workspace.cwd ?? null, reason: 'local-checkout-mutation-refused' };
    }
    if (initiation) return { outcome: 'workspace-created', operation: 'branch-off', reason: 'local-checkout-mutation-refused' };
    if (repository.establishedBranch && repository.checkpointAvailable) return { outcome: 'workspace-created', operation: 'checkout-branch', reason: 'local-checkout-mutation-refused' };
    return { outcome: 'blocked', reason: 'local-checkout-mutation-refused', issues: [issue('local-checkout-mutation-refused', repository.localCheckout, 'move the run to a Paseo-owned workspace on the qualified change branch and checkpoint')] };
  }
  if (workspace.matches && workspace.current) return { outcome: 'admitted-here' };
  if (workspace.matches) return { outcome: 'manual-handoff', operation: 'handoff', workspaceId: workspace.id ?? null, cwd: workspace.cwd ?? null };
  if (initiation) return { outcome: 'workspace-created', operation: 'branch-off' };
  if (repository.establishedBranch && repository.checkpointAvailable) return { outcome: 'workspace-created', operation: 'checkout-branch' };
  return { outcome: 'blocked', issues: [issue('missing-established-workspace-or-checkpoint', null, 'restore the qualified branch checkpoint; do not branch from the default branch')] };
}

export function decidePaseoWorkspaceAdmission(input = {}) {
  if (!input.paseoActive) return { outcome: 'admitted-here', route: 'native', issues: [] };
  if (input.readOnlyRemote) return { outcome: 'read-only-remote', route: 'paseo', issues: [] };
  const issues = [];
  const compatibility = input.compatibility ?? {};
  const warnings = input.compatibilityWarnings ?? compatibilityWarnings(compatibility, PASEO_COMPATIBILITY_BASELINES[0].baseline);
  if (input.daemonEvidence?.available === false) issues.push(issue('paseo-daemon-evidence-unavailable', input.daemonEvidence, 'restore the explicit-target public daemon RPC evidence'));
  if (input.providerEvidence?.available === false) issues.push(issue('paseo-provider-evidence-unavailable', input.providerEvidence, 'restore the explicit-target public provider inventory'));
  if (input.compatibilityEvidence?.compatible === false) issues.push(issue('known-incompatible-paseo-contract', input.compatibilityEvidence, 'use a compatible Paseo combination or return through Plan Review and Change Update'));
  for (const name of REQUIRED_PASEO_CAPABILITIES) if (input.capabilities?.[name] !== true) issues.push(issue(`missing-capability:${name}`, input.capabilities?.[name] ?? null, `restore and re-observe ${name}`));
  if (input.provider && input.providerQualification?.supported !== true) issues.push(issue('unsupported-provider-contract', input.providerQualification ?? input.provider, 'select an available provider and its evidence-backed model'));
  if (input.commandOnlyRebinding) issues.push(issue('command-only-rebinding-refused', true, 'start or resume the provider with the canonical workspace as its startup directory'));
  const repository = input.repository ?? {};
  if (!repository.root || !repository.commonDir || !repository.branch || !repository.checkpoint) issues.push(issue('missing-lineage', repository, 'restore the exact repository, branch, and checkpoint'));
  if (repository.gitOperation) issues.push(issue('git-operation-active', repository.gitOperation, 'finish or safely abort the named Git operation'));
  if (repository.dirty) issues.push(issue('repository-dirty', true, 'preserve and disposition the exact dirt before admission'));
  if (repository.divergent) issues.push(issue('repository-divergent', true, 'reconcile the expected checkpoint without moving refs implicitly'));
  const workspace = input.workspace ?? {};
  issues.push(...paseoWorkspaceIssues(workspace));
  if (issues.length) return { outcome: 'blocked', route: 'paseo', issues, warnings };
  const placement = evaluatePaseoPlacement({ changeMutation: input.changeMutation === true, initiation: input.initiation === true, repository, workspace });
  return { route: 'paseo', warnings, ...placement, issues: placement.issues ?? [] };
}

export function planPaseoWorkspaceOperation({ phase, admission, branch, base, provider, archiveEligible = false, archiveAuthorized = false, internalStage1 = false }) {
  if (internalStage1) return { operation: 'none', reason: 'checkout-free-internal-review' };
  if (admission?.outcome === 'blocked') return { operation: 'stop', issues: admission.issues };
  if (phase === 'completion' && archiveEligible && archiveAuthorized) return { operation: 'archive', verify: ['inactive', 'worktree-released', 'history-retained'] };
  if (phase === 'completion' && archiveEligible) return { operation: 'retain', reason: 'workspace-archive-direction-required' };
  if (phase === 'initiation' && admission?.outcome === 'workspace-created') return { operation: admission.operation ?? 'branch-off', base, branch, then: ['verify-workspace', 'manual-handoff'], provider };
  if (admission?.outcome === 'workspace-created') return { operation: admission.operation ?? 'checkout-branch', branch, then: ['verify-workspace', 'manual-handoff'], provider };
  if (admission?.outcome === 'manual-handoff') return { operation: 'handoff', provider, verify: ['cwd', 'branch', 'checkpoint', 'clean'] };
  return { operation: 'continue', verify: ['cwd', 'branch', 'checkpoint'] };
}

export function assessPaseoArchive(facts = {}) {
  const guards = ['integrated', 'published', 'clean', 'noRecovery', 'unoccupied', 'noSharedReference', 'noTerminal', 'noService', 'unlocked', 'noGitOperation'];
  const failed = guards.filter(name => facts[name] !== true);
  if (failed.length) return { action: 'retain', failed, recovery: 'retain the exact workspace and report the failed guards and recovery owner' };
  const exactDirection = facts.archiveDirected === true && facts.workspaceId && facts.directedWorkspaceId === facts.workspaceId;
  return exactDirection
    ? { action: 'archive', workspaceId: facts.workspaceId, verify: ['inactive', 'worktree-released', 'history-retained'] }
    : { action: 'retain', failed: [], decisionRequired: true, workspaceId: facts.workspaceId ?? null, recovery: 'retain the workspace until the owner directs archival of this exact workspace after consequence disclosure' };
}

export function paseoOperationCommands({ operation, projectId, workspaceId, agentId, branch, base, slug, title, provider, providerModel, prompt }) {
  const commands = [];
  if (operation === 'branch-off') commands.push(['paseo', ['workspace', 'create', '--json', '--project', projectId, '--isolation', 'worktree', '--mode', 'branch-off', '--new-branch', branch, '--base', base, '--worktree-slug', slug, '--title', title]]);
  if (operation === 'checkout-branch') commands.push(['paseo', ['workspace', 'create', '--json', '--project', projectId, '--isolation', 'worktree', '--mode', 'checkout-branch', '--branch', branch, '--worktree-slug', slug, '--title', title]]);
  if (operation === 'archive') commands.push(['paseo', ['workspace', 'archive', '--json', workspaceId]]);
  if (operation === 'resume-provider') commands.push(['paseo', ['agent', 'send', '--json', agentId, prompt]]);
  if (operation === 'start-provider') {
    const args = ['agent', 'run', '--json', '--background', '--provider', provider];
    if (providerModel) args.push('--model', providerModel);
    args.push('--workspace', workspaceId ?? '$createdWorkspaceId', '--title', title, prompt);
    commands.push(['paseo', args]);
  }
  return commands;
}

export function executePaseoOperation(spec, run) {
  const results = [];
  let createdWorkspaceId;
  let createdAgentId;
  for (const [command, originalArgs] of paseoOperationCommands(spec)) {
    const args = originalArgs.map(value => value === '$createdWorkspaceId' ? createdWorkspaceId : value);
    const result = run(command, args);
    results.push(result);
    if (args[0] === 'workspace' && args[1] === 'create') createdWorkspaceId = result.workspaceId;
    if (args[0] === 'agent' && args[1] === 'run') createdAgentId = result.agentId;
  }
  return { operation: spec.operation, workspaceId: createdWorkspaceId ?? spec.workspaceId, agentId: createdAgentId ?? spec.agentId, results };
}
