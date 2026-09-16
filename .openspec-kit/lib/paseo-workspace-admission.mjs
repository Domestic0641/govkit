export const SUPPORTED_PASEO_TUPLES = Object.freeze([
  Object.freeze({ cli: '0.8.0', daemon: '0.8.0', client: 'ios', clientVersion: '0.8.0' }),
]);

const REQUIRED_CAPABILITIES = ['workspaceCreate', 'workspaceReuse', 'providerPlacement', 'ownerInteraction', 'archive', 'history'];
const sameTuple = (actual, supported) => ['cli', 'daemon', 'client', 'clientVersion'].every(key => actual?.[key] === supported[key]);
const issue = (code, observed, recovery) => ({ code, observed, recovery });

export function decidePaseoWorkspaceAdmission(input = {}) {
  if (!input.paseoActive) return { outcome: 'admitted-here', route: 'native', issues: [] };
  if (input.readOnlyRemote) return { outcome: 'read-only-remote', route: 'paseo', issues: [] };
  const issues = [];
  const compatibility = input.compatibility ?? {};
  for (const key of ['cli', 'daemon', 'client', 'clientVersion']) if (!compatibility[key]) issues.push(issue(`missing-identity:${key}`, null, `supply observed ${key} identity`));
  if (!SUPPORTED_PASEO_TUPLES.some(tuple => sameTuple(compatibility, tuple))) issues.push(issue('unsupported-compatibility-tuple', compatibility, 'use an evidence-backed exact tuple or return through Plan Review and Change Update'));
  for (const name of REQUIRED_CAPABILITIES) if (input.capabilities?.[name] !== true) issues.push(issue(`missing-capability:${name}`, input.capabilities?.[name] ?? null, `restore and re-observe ${name}`));
  if (input.commandOnlyRebinding) issues.push(issue('command-only-rebinding-refused', true, 'start or resume the provider with the canonical workspace as its startup directory'));
  const repository = input.repository ?? {};
  if (!repository.root || !repository.commonDir || !repository.branch || !repository.checkpoint) issues.push(issue('missing-lineage', repository, 'restore the exact repository, branch, and checkpoint'));
  if (repository.gitOperation) issues.push(issue('git-operation-active', repository.gitOperation, 'finish or safely abort the named Git operation'));
  if (repository.dirty) issues.push(issue('repository-dirty', true, 'preserve and disposition the exact dirt before admission'));
  if (repository.divergent) issues.push(issue('repository-divergent', true, 'reconcile the expected checkpoint without moving refs implicitly'));
  if (repository.localCheckout && input.changeMutation) issues.push(issue('local-change-mutation-refused', repository.branch, 'create or reuse the canonical Paseo change workspace'));
  const workspace = input.workspace ?? {};
  if ((workspace.matchCount ?? 0) > 1 || workspace.ambiguous) issues.push(issue('workspace-ambiguous', workspace.matchCount, 'retain all candidates and choose no workspace'));
  if (workspace.divergent) issues.push(issue('workspace-divergent', true, 'restore the workspace to the qualified checkpoint'));
  if (workspace.occupiedByOtherChange) issues.push(issue('workspace-occupied', workspace.occupants, 'stop the unrelated occupant through its owning workflow'));
  if (workspace.nested) issues.push(issue('workspace-nested', true, 'use one non-nested Paseo-owned workspace'));
  if (issues.length) return { outcome: 'blocked', route: 'paseo', issues };
  if (workspace.matches && workspace.current) return { outcome: 'admitted-here', route: 'paseo', issues: [] };
  if (workspace.matches) return { outcome: 'replacement-started', route: 'paseo', issues: [] };
  if (repository.establishedBranch && (repository.published || repository.checkpointAvailable)) return { outcome: 'workspace-created', route: 'paseo', operation: 'checkout-branch', issues: [] };
  return { outcome: 'blocked', route: 'paseo', issues: [issue('missing-established-workspace-or-checkpoint', null, 'restore the qualified branch checkpoint; do not branch from the default branch')] };
}

export function planPaseoWorkspaceOperation({ phase, admission, branch, base, provider, archiveEligible = false, internalStage1 = false }) {
  if (internalStage1) return { operation: 'none', reason: 'checkout-free-internal-review' };
  if (admission?.outcome === 'blocked') return { operation: 'stop', issues: admission.issues };
  if (phase === 'initiation') return { operation: 'branch-off', base, branch, then: ['start-provider', 'create-scaffold', 'ordinary-preflight'], provider };
  if (phase === 'completion' && archiveEligible) return { operation: 'archive', verify: ['inactive', 'worktree-released', 'history-retained'] };
  if (admission?.outcome === 'workspace-created') return { operation: 'checkout-branch', branch, then: ['start-provider', 'reverify-admission'], provider };
  if (admission?.outcome === 'replacement-started') return { operation: 'start-provider', provider, verify: ['cwd', 'branch', 'checkpoint', 'old-process-stopped'] };
  return { operation: 'continue', verify: ['cwd', 'branch', 'checkpoint'] };
}

export function assessPaseoArchive(facts = {}) {
  const guards = ['integrated', 'published', 'clean', 'noRecovery', 'unoccupied', 'noSharedReference', 'noTerminal', 'noService', 'unlocked', 'noGitOperation'];
  const failed = guards.filter(name => facts[name] !== true);
  return failed.length
    ? { action: 'retain', failed, recovery: 'retain the exact workspace and report the failed guards and recovery owner' }
    : { action: 'archive', verify: ['inactive', 'worktree-released', 'history-retained'] };
}
