import { accessSync, constants } from 'node:fs';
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

export function probePaseoApplicability({ env = process.env, cwd = process.cwd(), platform = process.platform, resolveExecutable = resolveExecutableOnPath } = {}) {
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
  let executable = null;
  try { executable = resolveExecutable('paseo', { env, platform }); } catch { executable = null; }
  if (!executable) return { outcome: 'paseo-present-unusable', observed, executable: null, reason: 'Paseo harness evidence is present but no paseo executable resolves on PATH' };
  if (agentCwdPresent && !observed.agentCwdMatchesProcessCwd) return { outcome: 'paseo-present-unusable', observed, executable, reason: 'PASEO_AGENT_CWD differs from the process working directory' };
  return { outcome: 'paseo-active', observed, executable, reason: 'Paseo harness evidence is present and consistent with the process working directory' };
}

export function resolveRepositoryRoot({ root, commonDir }, platform = process.platform) {
  const api = pathApi(platform);
  return api.basename(commonDir) === '.git' ? api.dirname(commonDir) : api.resolve(root);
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

export function selectExactPaseoAgent({ agents = [], agentId, workspaceCwd, provider } = {}) {
  if (!agentId || !workspaceCwd || !provider) return null;
  return agents.find(candidate => candidate.id === agentId
    && candidate.cwd === workspaceCwd
    && (candidate.provider ?? '').startsWith(provider)) ?? null;
}

export function observePaseoCompatibility({ compatibility, provider, providerModel, availableProviders = [] } = {}) {
  const contract = PASEO_COMPATIBILITY_BASELINES[0];
  const providerContract = contract.providers?.[provider];
  const available = availableProviders.some(candidate => (candidate.label ?? candidate.provider)?.toLowerCase() === provider?.toLowerCase() && candidate.status !== 'unavailable' && candidate.path !== 'unavailable');
  const capabilities = Object.fromEntries(REQUIRED_PASEO_CAPABILITIES.map(name => [name, Boolean(contract.capabilities?.[name] && available)]));
  return { contract, warnings: compatibilityWarnings(compatibility ?? {}, contract.baseline), capabilityBasis: 'declared-baseline+provider-availability', provider: { name: provider ?? null, model: providerModel ?? null, available, supported: Boolean(providerContract && available) }, capabilities };
}

export function evaluatePaseoPlacement({ changeMutation = false, initiation = false, repository = {}, workspace = {} } = {}) {
  if (changeMutation && repository.localCheckout) {
    if (workspace.matches && !workspace.current) {
      return { outcome: 'replacement-started', operation: workspace.reusableAgentId ? 'resume-provider' : 'start-provider', agentId: workspace.reusableAgentId ?? null, workspaceId: workspace.id ?? null, cwd: workspace.cwd ?? null, reason: 'local-checkout-mutation-refused' };
    }
    if (initiation) return { outcome: 'workspace-created', operation: 'branch-off', reason: 'local-checkout-mutation-refused' };
    if (repository.establishedBranch && repository.checkpointAvailable) return { outcome: 'workspace-created', operation: 'checkout-branch', reason: 'local-checkout-mutation-refused' };
    return { outcome: 'blocked', reason: 'local-checkout-mutation-refused', issues: [issue('local-checkout-mutation-refused', repository.localCheckout, 'move the run to a Paseo-owned workspace on the qualified change branch and checkpoint')] };
  }
  if (workspace.matches && workspace.current) return { outcome: 'admitted-here' };
  if (workspace.matches) return { outcome: 'replacement-started', operation: workspace.reusableAgentId ? 'resume-provider' : 'start-provider', agentId: workspace.reusableAgentId ?? null, workspaceId: workspace.id ?? null, cwd: workspace.cwd ?? null };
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
  if ((workspace.matchCount ?? 0) > 1 || workspace.ambiguous) issues.push(issue('workspace-ambiguous', workspace.matchCount, 'retain all candidates and choose no workspace'));
  if (workspace.divergent) issues.push(issue('workspace-divergent', true, 'restore the workspace to the qualified checkpoint'));
  if (workspace.nested) issues.push(issue('workspace-nested', true, 'use one non-nested Paseo-owned workspace'));
  if (issues.length) return { outcome: 'blocked', route: 'paseo', issues, warnings };
  const placement = evaluatePaseoPlacement({ changeMutation: input.changeMutation === true, initiation: input.initiation === true, repository, workspace });
  return { route: 'paseo', warnings, ...placement, issues: placement.issues ?? [] };
}

export function planPaseoWorkspaceOperation({ phase, admission, branch, base, provider, archiveEligible = false, internalStage1 = false }) {
  if (internalStage1) return { operation: 'none', reason: 'checkout-free-internal-review' };
  if (admission?.outcome === 'blocked') return { operation: 'stop', issues: admission.issues };
  if (phase === 'completion' && archiveEligible) return { operation: 'archive', verify: ['inactive', 'worktree-released', 'history-retained'] };
  if (phase === 'initiation' && admission?.outcome === 'workspace-created') return { operation: admission.operation ?? 'branch-off', base, branch, then: ['start-provider', 'create-scaffold', 'ordinary-preflight'], provider };
  if (admission?.outcome === 'workspace-created') return { operation: admission.operation ?? 'checkout-branch', branch, then: ['start-provider', 'reverify-admission'], provider };
  if (admission?.outcome === 'replacement-started') return { operation: admission.operation ?? 'start-provider', ...(admission.agentId ? { agentId: admission.agentId } : {}), provider, verify: ['cwd', 'branch', 'checkpoint', 'old-process-stopped'] };
  return { operation: 'continue', verify: ['cwd', 'branch', 'checkpoint'] };
}

export function assessPaseoArchive(facts = {}) {
  const guards = ['integrated', 'published', 'clean', 'noRecovery', 'unoccupied', 'noSharedReference', 'noTerminal', 'noService', 'unlocked', 'noGitOperation'];
  const failed = guards.filter(name => facts[name] !== true);
  return failed.length
    ? { action: 'retain', failed, recovery: 'retain the exact workspace and report the failed guards and recovery owner' }
    : { action: 'archive', verify: ['inactive', 'worktree-released', 'history-retained'] };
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
