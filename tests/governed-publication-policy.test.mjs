import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { assessPreMergeHeadCleanup, decidePostMergeHeadCleanup, inspectGitHubRepositoryPolicy } from '../.openspec-kit/lib/github-repository-policy.mjs';

const response = (status, body = null) => ({ status, body });
const fixture = ({ metadata = {}, rules = [], branch = {}, protection = response(200, {}) } = {}) => {
  const values = new Map([
    ['/repos/acme/project', response(200, { full_name: 'acme/project', default_branch: 'main', allow_merge_commit: true, delete_branch_on_merge: false, ...metadata })],
    ['/repos/acme/project/rules/branches/main', response(200, rules)],
    ['/repos/acme/project/branches/main', response(200, { name: 'main', protected: false, ...branch })],
    ['/repos/acme/project/branches/main/protection', protection],
  ]);
  return endpoint => Promise.resolve(values.get(endpoint) ?? response(404));
};

test('publication policy distinguishes direct, PR, incompatible and unresolved routes', async () => {
  assert.equal((await inspectGitHubRepositoryPolicy({ repository: 'acme/project', request: fixture() })).route, 'direct-eligible');
  assert.equal((await inspectGitHubRepositoryPolicy({ repository: 'acme/project', request: fixture({ rules: [{ type: 'pull_request', parameters: { allowed_merge_methods: ['merge'] } }], branch: { protected: true } }) })).route, 'pull-request');
  assert.equal((await inspectGitHubRepositoryPolicy({ repository: 'acme/project', request: fixture({ metadata: { allow_merge_commit: false }, rules: [{ type: 'pull_request', parameters: { allowed_merge_methods: ['merge'] } }], branch: { protected: true } }) })).route, 'incompatible');
  assert.equal((await inspectGitHubRepositoryPolicy({ repository: 'acme/project', request: fixture({ branch: { protected: true }, protection: response(403) }) })).route, 'unresolved');
});

test('automatic remote deletion never substitutes for recovery and local safety', () => {
  assert.equal(assessPreMergeHeadCleanup({ deleteBranchOnMerge: true, recoveryNeeded: true }).action, 'stop');
  assert.equal(decidePostMergeHeadCleanup({ refState: 'absent', cleanupAuthorized: true, eligible: true }).action, 'record-absent');
  assert.equal(decidePostMergeHeadCleanup({ refState: 'present', cleanupAuthorized: false, eligible: true }).action, 'retain');
  assert.equal(decidePostMergeHeadCleanup({ refState: 'present', cleanupAuthorized: true, eligible: true }).action, 'delete');
});

test('publication documentation retains cadence and separates workspace provisioning', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  const guide = await readFile('.openspec-kit/docs/governed-git-lineage.md', 'utf8');
  const harness = await readFile('.openspec-kit/standards/harness-workspaces.md', 'utf8');
  for (const policy of ['manual', 'balanced', 'always']) assert.match(`${operations}\n${guide}`, new RegExp(`\`${policy}\``, 'u'));
  assert.match(harness, /## Paseo workspace provisioning/u);
  assert.match(harness, /Do not start, resume,\s+configure, wait for, or monitor a replacement agent/u);
  assert.doesNotMatch(`${operations}\n${guide}\n${harness}`, /paseo-workspace-admission|missing-capability:|providerQualification/u);
});

test('checkpoint guidance preserves reliance and permits only qualified coherent successors', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  assert.match(operations, /Narration alone does not freeze the identity/u);
  assert.match(operations, /Once review uses that identity as its baseline\n?\s*or result, preserve it/u);
  assert.match(operations, /later independently authorized coherent batch may use the next explicitly linked successor/u);
  assert.match(operations, /or create a commit\s+per finding/u);
});

test('lifecycle consumers use generic placement and keep provisioning bounded', async () => {
  const names = ['change-initiate', 'change-update', 'change-execute', 'plan-review', 'change-review', 'change-complete'];
  const skills = await Promise.all(names.map(name => readFile(`.agents/skills/osgk-${name}/SKILL.md`, 'utf8')));
  assert.match(skills[0], /workspace provisioning/u);
  assert.match(skills[1], /workspace provisioning/u);
  for (const skill of skills.slice(2)) assert.match(skill, /generic Git placement/u);
  for (const skill of skills) assert.doesNotMatch(skill, /paseo-workspace-admission/u);
});
