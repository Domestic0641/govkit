export const PASEO_COMPATIBILITY_BASELINES = Object.freeze([
  Object.freeze({
    baseline: Object.freeze({ cli: '0.8.0', daemon: '0.8.0', client: 'ios', clientVersion: '0.8.0' }),
    capabilities: Object.freeze({ workspaceCreate: true, workspaceReuse: true, providerPlacement: true, agentOpening: true, ownerInteraction: true, identityReporting: true, archive: true, history: true }),
    providers: Object.freeze({ codex: Object.freeze({}), pi: Object.freeze({ model: 'openai-codex/gpt-5.6-sol' }) }),
  }),
]);

export const REQUIRED_PASEO_CAPABILITIES = Object.freeze(['workspaceCreate', 'workspaceReuse', 'providerPlacement', 'agentOpening', 'ownerInteraction', 'identityReporting', 'archive', 'history']);
const issue = (code, observed, recovery) => ({ code, observed, recovery });
const compatibilityWarnings = (actual, baseline) => ['cli', 'daemon', 'client', 'clientVersion']
  .filter(key => actual?.[key] !== baseline[key])
  .map(key => issue(`unverified-compatibility:${key}`, actual?.[key] ?? null, `baseline ${key} is ${baseline[key]}; continue when required capabilities pass and no incompatible evidence is known`));

export function inspectGovernedComparison({ comparisonRef, governedTip, git }) {
  if (!comparisonRef || !governedTip || typeof git !== 'function') throw new Error('comparison ref, governed tip, and Git reader are required');
  const comparisonCheckpoint = git(['rev-parse', '--verify', `${comparisonRef}^{commit}`]);
  const resolvedTip = git(['rev-parse', '--verify', `${governedTip}^{commit}`]);
  const mergeBase = git(['merge-base', comparisonCheckpoint, resolvedTip]);
  const numstat = git(['diff', '--numstat', `${mergeBase}...${resolvedTip}`]);
  const commitsRaw = git(['log', '--reverse', '--format=%H%x09%s', `${mergeBase}..${resolvedTip}`]);
  const files = numstat ? numstat.split('\n').map(line => {
    const [added, deleted, ...pathParts] = line.split('\t');
    return { path: pathParts.join('\t'), additions: added === '-' ? null : Number(added), deletions: deleted === '-' ? null : Number(deleted) };
  }) : [];
  const commits = commitsRaw ? commitsRaw.split('\n').map(line => {
    const separator = line.indexOf('\t');
    return { sha: line.slice(0, separator), subject: line.slice(separator + 1) };
  }) : [];
  return {
    ref: comparisonRef,
    comparisonCheckpoint,
    mergeBase,
    governedTip: resolvedTip,
    verified: true,
    files,
    changedFiles: files.length,
    additions: files.reduce((sum, file) => sum + (file.additions ?? 0), 0),
    deletions: files.reduce((sum, file) => sum + (file.deletions ?? 0), 0),
    commits,
    commitCount: commits.length,
  };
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
  const available = availableProviders.some(candidate => (candidate.label ?? candidate.provider)?.toLowerCase() === provider?.toLowerCase() && candidate.status !== 'unavailable' && candidate.path !== 'unavailable');
  const modelMatches = !providerContract?.model || providerModel === providerContract.model;
  const capabilities = Object.fromEntries(REQUIRED_PASEO_CAPABILITIES.map(name => [name, Boolean(contract.capabilities?.[name] && available && modelMatches)]));
  return { contract, warnings: compatibilityWarnings(compatibility ?? {}, contract.baseline), provider: { name: provider ?? null, model: providerModel ?? null, requiredModel: providerContract?.model ?? null, available, supported: Boolean(providerContract && available && modelMatches) }, capabilities };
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
  const comparison = repository.comparison ?? {};
  if (!comparison.ref || !comparison.mergeBase || comparison.verified !== true || comparison.governedTip !== repository.checkpoint) issues.push(issue('unverified-comparison-base', comparison, 'supply the qualified comparison ref and independently reconstruct its Git relationship to the governed checkpoint'));
  if (repository.gitOperation) issues.push(issue('git-operation-active', repository.gitOperation, 'finish or safely abort the named Git operation'));
  if (repository.dirty) issues.push(issue('repository-dirty', true, 'preserve and disposition the exact dirt before admission'));
  if (repository.divergent) issues.push(issue('repository-divergent', true, 'reconcile the expected checkpoint without moving refs implicitly'));
  const workspace = input.workspace ?? {};
  if ((workspace.matchCount ?? 0) > 1 || workspace.ambiguous) issues.push(issue('workspace-ambiguous', workspace.matchCount, 'retain all candidates and choose no workspace'));
  if (workspace.divergent) issues.push(issue('workspace-divergent', true, 'restore the workspace to the qualified checkpoint'));
  if (workspace.nested) issues.push(issue('workspace-nested', true, 'use one non-nested Paseo-owned workspace'));
  if (issues.length) return { outcome: 'blocked', route: 'paseo', issues, warnings };
  if (workspace.matches && workspace.current) return { outcome: 'admitted-here', route: 'paseo', issues: [], warnings };
  if (workspace.matches) return { outcome: 'replacement-started', route: 'paseo', operation: workspace.reusableAgentId ? 'resume-provider' : 'start-provider', agentId: workspace.reusableAgentId, issues: [], warnings };
  if (input.initiation) return { outcome: 'workspace-created', route: 'paseo', operation: 'branch-off', issues: [], warnings };
  if (repository.establishedBranch && repository.checkpointAvailable) return { outcome: 'workspace-created', route: 'paseo', operation: 'checkout-branch', issues: [], warnings };
  return { outcome: 'blocked', route: 'paseo', issues: [issue('missing-established-workspace-or-checkpoint', null, 'restore the qualified branch checkpoint; do not branch from the default branch')], warnings };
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
  if (['branch-off', 'checkout-branch', 'start-provider'].includes(operation)) {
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
