const OUTCOMES = new Set(['admitted-here', 'replacement-started', 'workspace-created', 'read-only-remote', 'blocked']);

export const SUPPORTED_PASEO_TUPLES = Object.freeze([
  Object.freeze({ cli: '0.8.0', daemon: '0.8.0', client: 'ios', clientVersion: '0.8.0' }),
]);

const sameTuple = (actual, supported) => ['cli', 'daemon', 'client', 'clientVersion'].every(key => actual?.[key] === supported[key]);

export function decidePaseoWorkspaceAdmission(input) {
  if (!input?.paseoActive) return { outcome: 'admitted-here', route: 'native', reasons: [] };
  if (input.readOnlyRemote) return { outcome: 'read-only-remote', route: 'paseo', reasons: [] };

  const reasons = [];
  if (!SUPPORTED_PASEO_TUPLES.some(tuple => sameTuple(input.compatibility, tuple))) reasons.push('unsupported-compatibility-tuple');
  for (const [name, passed] of Object.entries(input.capabilities ?? {})) if (passed !== true) reasons.push(`missing-capability:${name}`);
  if (input.repository?.gitOperation) reasons.push('git-operation-active');
  if (input.repository?.dirty) reasons.push('repository-dirty');
  if (!input.repository?.branch || !input.repository?.checkpoint) reasons.push('missing-lineage');
  if (input.workspace?.ambiguous) reasons.push('workspace-ambiguous');
  if (input.workspace?.divergent) reasons.push('workspace-divergent');
  if (input.workspace?.occupiedByOtherChange) reasons.push('workspace-occupied');
  if (reasons.length) return { outcome: 'blocked', route: 'paseo', reasons };

  let outcome;
  if (input.workspace?.matches && input.workspace?.current) outcome = 'admitted-here';
  else if (input.workspace?.matches) outcome = 'replacement-started';
  else if (input.repository.establishedBranch) outcome = 'workspace-created';
  else outcome = 'blocked';
  const result = { outcome, route: 'paseo', reasons: outcome === 'blocked' ? ['missing-established-workspace-or-branch'] : [] };
  if (!OUTCOMES.has(result.outcome)) throw new Error('invalid-admission-outcome');
  return result;
}
