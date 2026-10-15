const retained = (reason, facts) => ({ action: 'retain', reason, facts });

export function proveTerminalIntegration({ expectedTip, baseContainsTip = false, pullRequest = null, repository, branch, qualifiedBase, integrationPresent = false } = {}) {
  if (!expectedTip) return { terminal: false, method: null, reason: 'expected-tip-missing' };
  if (baseContainsTip) return { terminal: true, method: 'commit-containment' };
  const exactPr = pullRequest
    && pullRequest.repository === repository
    && pullRequest.headRef === branch
    && pullRequest.headSha === expectedTip
    && pullRequest.baseRef === qualifiedBase
    && pullRequest.state === 'MERGED'
    && integrationPresent === true;
  return exactPr
    ? { terminal: true, method: 'verified-merged-pr', pullRequest: pullRequest.number ?? null }
    : { terminal: false, method: null, reason: pullRequest?.state === 'CLOSED' ? 'closed-unmerged' : 'integration-unproved' };
}

export function assessLocalResidue(facts = {}) {
  const required = ['owned', 'tipUnchanged', 'clean', 'unoccupied', 'nondivergent', 'unambiguous', 'noDependency', 'noRecoveryValue'];
  for (const name of required) if (facts[name] !== true) return retained(name, facts);
  const integration = proveTerminalIntegration(facts);
  if (!integration.terminal) return retained(integration.reason, facts);
  if (!['improvement', 'roadmap', 'upgrade', 'install', 'completed-change'].includes(facts.producer)) return retained('producer-unsupported', facts);
  if (facts.producer === 'completed-change' && facts.workspaceReleased !== true) return retained('workspace-still-owned-by-paseo', facts);
  return { action: 'remove-local', branch: facts.branch, worktree: facts.worktree ?? null, expectedTip: facts.expectedTip, integration };
}

export function recheckLocalResidue(before, after) {
  if (before.action !== 'remove-local') return before;
  const current = assessLocalResidue(after);
  if (current.action !== 'remove-local' || current.expectedTip !== before.expectedTip || current.branch !== before.branch) {
    return retained('facts-changed-before-mutation', after);
  }
  return current;
}
