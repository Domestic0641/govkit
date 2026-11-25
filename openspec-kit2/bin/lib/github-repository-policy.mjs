// github-repository-policy (C6 D2): ported from .openspec-kit/lib/github-repository-policy.mjs almost verbatim; synchronous, because
// the gh reader is (spawnSync), so integrate and checkpoint-publish call it without await. Node built-ins only.
import { spawnSync } from 'node:child_process';

export const POLICY_SCHEMA = 'osgk-github-repository-policy/v1';

export function inspectGitHubRepositoryPolicy({ repository, branch, request }) {
  validateRepository(repository);
  if (branch !== undefined) validateBranch(branch);
  if (typeof request !== 'function') throw new TypeError('request must be a function');

  const metadataResult = request(`/repos/${repository}`);
  const problems = [];
  const metadata = requireObject(metadataResult, 'repository metadata', problems);
  const qualifiedName = metadata?.full_name;
  if (metadata && (typeof qualifiedName !== 'string' || qualifiedName.toLowerCase() !== repository.toLowerCase())) problems.push(`repository identity mismatch: expected ${repository}, received ${qualifiedName ?? 'missing'}`);

  const targetBranch = branch ?? metadata?.default_branch;
  if (typeof targetBranch !== 'string' || !targetBranch) problems.push('qualified default branch is unavailable');

  let rules = null;
  let branchState = null;
  let classicProtection = null;
  if (targetBranch) {
    rules = requireArray(request(`/repos/${repository}/rules/branches/${encodeURIComponent(targetBranch)}`, { paginate: true }), 'active branch rules', problems);
    branchState = requireObject(request(`/repos/${repository}/branches/${encodeURIComponent(targetBranch)}`), 'branch metadata', problems);
    if (branchState && branchState.name !== targetBranch) problems.push(`branch identity mismatch: expected ${targetBranch}, received ${branchState.name ?? 'missing'}`);
    if (branchState?.protected === false && Array.isArray(rules) && rules.length > 0) problems.push('branch protection state contradicts active branch rules');
    if (branchState?.protected) {
      const protectionResult = request(`/repos/${repository}/branches/${encodeURIComponent(targetBranch)}/protection`);
      classicProtection = requireObject(protectionResult, 'classic branch protection', problems);
    }
  }

  const pullRequestRules = Array.isArray(rules) ? rules.filter(rule => rule?.type === 'pull_request') : [];
  const rulesetRequiresPullRequest = pullRequestRules.length > 0;
  const classicRequiresPullRequest = classicProtection?.required_pull_request_reviews != null;
  const requiresPullRequest = rulesetRequiresPullRequest || classicRequiresPullRequest;
  const allowedByRules = pullRequestRules.every(rule => rule.parameters?.allowed_merge_methods?.includes('merge'));
  const linearHistory = (Array.isArray(rules) && rules.some(rule => rule?.type === 'required_linear_history'))
    || classicProtection?.required_linear_history?.enabled === true;
  const unsupportedIntegrationRules = Array.isArray(rules)
    ? rules.filter(rule => rule?.type === 'update' || rule?.type === 'merge_queue').map(rule => rule.type)
    : [];
  const repositoryAllowsMergeCommit = metadata?.allow_merge_commit;
  if (metadata && typeof repositoryAllowsMergeCommit !== 'boolean') problems.push('repository merge-commit setting is unavailable');
  if (metadata && typeof metadata.delete_branch_on_merge !== 'boolean') problems.push('automatic head-branch deletion setting is unavailable');

  const mergeCommitCompatible = unsupportedIntegrationRules.length === 0
    && !linearHistory
    && (!requiresPullRequest || (repositoryAllowsMergeCommit === true && allowedByRules));
  const route = problems.length > 0
    ? 'unresolved'
    : !mergeCommitCompatible
      ? 'incompatible'
      : requiresPullRequest
        ? 'pull-request'
        : 'direct-eligible';

  return {
    schema: POLICY_SCHEMA,
    repository,
    branch: targetBranch ?? null,
    route,
    requiresPullRequest,
    mergeCommitCompatible,
    deleteBranchOnMerge: typeof metadata?.delete_branch_on_merge === 'boolean' ? metadata.delete_branch_on_merge : null,
    sources: {
      activeRuleCount: Array.isArray(rules) ? rules.length : null,
      rulesetRequiresPullRequest,
      classicProtectionInspected: branchState?.protected === true,
      classicRequiresPullRequest,
      unsupportedIntegrationRules,
      protected: typeof branchState?.protected === 'boolean' ? branchState.protected : null,
    },
    problems,
    attentionRequired: route === 'unresolved' || route === 'incompatible',
  };
}

export function createGhApiReader({ executable = 'gh', cwd = process.cwd(), spawn = spawnSync } = {}) {
  return (endpoint, { paginate = false } = {}) => {
    const args = paginate ? ['api', '--paginate', '--slurp', endpoint] : ['api', endpoint];
    const result = spawn(executable, args, { cwd, encoding: 'utf8' });
    if (result.error) return { status: null, error: result.error.code ?? result.error.message };
    let body = null;
    if (result.stdout?.trim()) {
      try {
        body = JSON.parse(result.stdout);
        if (paginate && Array.isArray(body) && body.every(page => Array.isArray(page))) body = body.flat();
      }
      catch { return { status: result.status, error: 'invalid JSON response' }; }
    }
    return { status: result.status === 0 ? 200 : extractStatus(result.stderr), body, error: result.status === 0 ? null : cleanError(result.stderr) };
  };
}

export function assessPreMergeHeadCleanup({ deleteBranchOnMerge, recoveryNeeded }) {
  if (deleteBranchOnMerge !== true && deleteBranchOnMerge !== false) return { action: 'stop', reason: 'automatic deletion setting is unresolved' };
  if (deleteBranchOnMerge && recoveryNeeded) return { action: 'stop', reason: 'preserve required recovery state before merge' };
  return { action: 'merge-eligible', reason: deleteBranchOnMerge ? 'automatic deletion anticipated' : 'automatic deletion disabled' };
}

export function decidePostMergeHeadCleanup({ refState, cleanupAuthorized, eligible }) {
  if (refState === 'absent') return { action: 'record-absent', issueDelete: false };
  if (refState !== 'present') return { action: 'retain', issueDelete: false, reason: 'post-merge ref state is unresolved' };
  if (!cleanupAuthorized) return { action: 'retain', issueDelete: false, reason: 'cleanup authority is unavailable' };
  if (!eligible) return { action: 'retain', issueDelete: false, reason: 'cleanup safety predicates did not pass' };
  return { action: 'delete', issueDelete: true };
}

function requireObject(result, label, problems) {
  if (result?.status !== 200 || !result.body || Array.isArray(result.body) || typeof result.body !== 'object') {
    problems.push(`${label} unavailable${formatFailure(result)}`);
    return null;
  }
  return result.body;
}

function requireArray(result, label, problems) {
  if (result?.status !== 200 || !Array.isArray(result.body)) {
    problems.push(`${label} unavailable${formatFailure(result)}`);
    return null;
  }
  return result.body;
}

function formatFailure(result) {
  if (result?.status) return ` (HTTP ${result.status})`;
  if (result?.error) return ` (${result.error})`;
  return '';
}

function extractStatus(stderr = '') {
  const match = stderr.match(/HTTP\s+(\d{3})/iu);
  return match ? Number(match[1]) : null;
}

function cleanError(stderr = '') {
  const first = stderr.trim().split('\n')[0];
  return first || 'GitHub API request failed';
}

function validateRepository(value) {
  if (typeof value !== 'string' || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/u.test(value) || value.split('/').some(part => part === '.' || part === '..')) throw new Error('repository must be OWNER/REPO');
}

function validateBranch(value) {
  if (typeof value !== 'string' || !value || /[\u0000-\u001f~^:?*[\\]/u.test(value) || value.includes('..') || value.startsWith('/') || value.endsWith('/')) throw new Error('branch is invalid');
}
