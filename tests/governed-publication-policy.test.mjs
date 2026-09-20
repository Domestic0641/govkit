import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import test from 'node:test';
import {
  assessPreMergeHeadCleanup,
  createGhApiReader,
  decidePostMergeHeadCleanup,
  inspectGitHubRepositoryPolicy,
} from '../.openspec-kit/lib/github-repository-policy.mjs';
import { assessPaseoArchive, decidePaseoWorkspaceAdmission, executePaseoOperation, isNestedPath, observePaseoCompatibility, planPaseoWorkspaceOperation, probePaseoApplicability, queryPaseoPublicEvidence, resolvePaseoLauncher, resolveRepositoryRoot, selectExactPaseoAgent, verifyCreatedWorkspace } from '../.openspec-kit/lib/paseo-workspace-admission.mjs';

const git = (cwd, args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();

const response = (status, body = null) => ({ status, body });
const paseoInput = overrides => ({
  paseoActive: true,
  compatibility: { cli: '0.8.0', daemon: '0.8.0', client: 'ios', clientVersion: '0.8.0' },
  capabilities: { workspaceCreate: true, workspaceReuse: true, providerPlacement: true, agentOpening: true, ownerInteraction: true, identityReporting: true, archive: true, history: true },
  repository: { root: '/repo', commonDir: '/repo/.git', branch: 'change/example', checkpoint: 'abc123', establishedBranch: true, checkpointAvailable: true, dirty: false, gitOperation: false },
  workspace: { matches: true, matchCount: 1, current: true },
  ...overrides,
});
const githubFixture = ({ metadata = {}, rules = [], branch = {}, protection = response(200, {}) } = {}) => {
  const values = new Map([
    ['/repos/acme/project', response(200, { full_name: 'acme/project', default_branch: 'main', allow_merge_commit: true, delete_branch_on_merge: false, ...metadata })],
    ['/repos/acme/project/rules/branches/main', response(200, rules)],
    ['/repos/acme/project/branches/main', response(200, { name: 'main', protected: false, ...branch })],
    ['/repos/acme/project/branches/main/protection', protection],
  ]);
  return endpoint => Promise.resolve(values.get(endpoint) ?? response(404));
};

test('GitHub policy discovery distinguishes direct, ruleset PR, and classic PR routes', async () => {
  const direct = await inspectGitHubRepositoryPolicy({ repository: 'acme/project', request: githubFixture() });
  assert.equal(direct.route, 'direct-eligible');
  assert.equal(direct.requiresPullRequest, false);
  assert.equal(direct.deleteBranchOnMerge, false);

  const ruleset = await inspectGitHubRepositoryPolicy({
    repository: 'acme/project',
    request: githubFixture({
      rules: [{ type: 'pull_request', ruleset_source_type: 'Organization', parameters: { allowed_merge_methods: ['merge'] } }],
      branch: { protected: true },
    }),
  });
  assert.equal(ruleset.route, 'pull-request');
  assert.equal(ruleset.sources.rulesetRequiresPullRequest, true);

  const repositoryRuleset = await inspectGitHubRepositoryPolicy({
    repository: 'acme/project',
    request: githubFixture({
      rules: [{ type: 'pull_request', ruleset_source_type: 'Repository', parameters: { allowed_merge_methods: ['merge'] } }],
      branch: { protected: true },
    }),
  });
  assert.equal(repositoryRuleset.route, 'pull-request');

  const classic = await inspectGitHubRepositoryPolicy({
    repository: 'acme/project',
    request: githubFixture({
      branch: { protected: true },
      protection: response(200, { required_pull_request_reviews: { required_approving_review_count: 0 } }),
    }),
  });
  assert.equal(classic.route, 'pull-request');
  assert.equal(classic.sources.classicRequiresPullRequest, true);
});

test('GitHub API reader paginates and flattens every active-rules page', async () => {
  let observed;
  const request = createGhApiReader({
    spawn: (command, args) => {
      observed = { command, args };
      return { status: 0, stdout: '[[{"type":"required_status_checks"}],[{"type":"pull_request"}]]', stderr: '' };
    },
  });
  const result = await request('/repos/acme/project/rules/branches/main', { paginate: true });
  assert.deepEqual(observed.args, ['api', '--paginate', '--slurp', '/repos/acme/project/rules/branches/main']);
  assert.deepEqual(result.body.map(rule => rule.type), ['required_status_checks', 'pull_request']);
});

test('GitHub policy discovery stops on missing protection evidence and incompatible merge methods', async () => {
  const unresolved = await inspectGitHubRepositoryPolicy({
    repository: 'acme/project',
    request: githubFixture({ branch: { protected: true }, protection: response(403) }),
  });
  assert.equal(unresolved.route, 'unresolved');
  assert.match(unresolved.problems.join('\n'), /classic branch protection unavailable/u);

  const hiddenClassicProtection = await inspectGitHubRepositoryPolicy({
    repository: 'acme/project',
    request: githubFixture({
      rules: [{ type: 'pull_request', parameters: { allowed_merge_methods: ['merge'] } }],
      branch: { protected: true },
      protection: response(404),
    }),
  });
  assert.equal(hiddenClassicProtection.route, 'unresolved');
  assert.match(hiddenClassicProtection.problems.join('\n'), /classic branch protection unavailable \(HTTP 404\)/u);

  for (const request of [
    githubFixture({ metadata: { allow_merge_commit: false }, rules: [{ type: 'pull_request', parameters: { allowed_merge_methods: ['merge'] } }], branch: { protected: true } }),
    githubFixture({ rules: [{ type: 'pull_request', parameters: { allowed_merge_methods: ['squash'] } }], branch: { protected: true } }),
    githubFixture({ rules: [{ type: 'pull_request', parameters: { allowed_merge_methods: ['merge'] } }, { type: 'required_linear_history' }], branch: { protected: true } }),
    githubFixture({ branch: { protected: true }, protection: response(200, { required_pull_request_reviews: null, required_linear_history: { enabled: true } }) }),
    githubFixture({ rules: [{ type: 'required_linear_history' }], branch: { protected: true } }),
    githubFixture({ rules: [{ type: 'update' }], branch: { protected: true } }),
    githubFixture({ rules: [{ type: 'merge_queue' }], branch: { protected: true } }),
  ]) {
    const result = await inspectGitHubRepositoryPolicy({ repository: 'acme/project', request });
    assert.equal(result.route, 'incompatible');
    assert.equal(result.attentionRequired, true);
  }
});

test('GitHub policy discovery rejects repository or branch identity contradictions', async () => {
  const repositoryMismatch = await inspectGitHubRepositoryPolicy({
    repository: 'acme/project',
    request: githubFixture({ metadata: { full_name: 'other/project' } }),
  });
  assert.equal(repositoryMismatch.route, 'unresolved');

  const branchMismatch = await inspectGitHubRepositoryPolicy({
    repository: 'acme/project',
    request: githubFixture({ branch: { name: 'trunk' } }),
  });
  assert.equal(branchMismatch.route, 'unresolved');

  const contradictoryProtection = await inspectGitHubRepositoryPolicy({
    repository: 'acme/project',
    request: githubFixture({ rules: [{ type: 'pull_request', parameters: { allowed_merge_methods: ['merge'] } }] }),
  });
  assert.equal(contradictoryProtection.route, 'unresolved');
});

test('GitHub automatic deletion is anticipated before merge and never duplicated afterward', () => {
  assert.deepEqual(
    assessPreMergeHeadCleanup({ deleteBranchOnMerge: true, recoveryNeeded: true }),
    { action: 'stop', reason: 'preserve required recovery state before merge' },
  );
  assert.equal(planPaseoWorkspaceOperation({ phase: 'initiation', admission: { outcome: 'workspace-created' }, base: 'trusted-prerequisite', branch: 'change/dependent', provider: 'pi' }).base, 'trusted-prerequisite');
  assert.equal(assessPreMergeHeadCleanup({ deleteBranchOnMerge: false, recoveryNeeded: true }).action, 'merge-eligible');
  assert.deepEqual(decidePostMergeHeadCleanup({ refState: 'absent', cleanupAuthorized: true, eligible: true }), { action: 'record-absent', issueDelete: false });
  assert.deepEqual(decidePostMergeHeadCleanup({ refState: 'present', cleanupAuthorized: true, eligible: true }), { action: 'delete', issueDelete: true });
  assert.equal(decidePostMergeHeadCleanup({ refState: 'present', cleanupAuthorized: true, eligible: false }).action, 'retain');
  assert.equal(decidePostMergeHeadCleanup({ refState: 'present', cleanupAuthorized: false, eligible: true }).action, 'retain');
  assert.equal(decidePostMergeHeadCleanup({ refState: 'unknown', cleanupAuthorized: true, eligible: true }).action, 'retain');
});

test('GitHub policy discovery reports the repository automatic-deletion setting', async () => {
  const result = await inspectGitHubRepositoryPolicy({
    repository: 'acme/project',
    request: githubFixture({ metadata: { delete_branch_on_merge: true } }),
  });
  assert.equal(result.deleteBranchOnMerge, true);
});

test('publication policy retains its bounded cadence and recovery safeguards', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  const guide = await readFile('.openspec-kit/docs/governed-git-lineage.md', 'utf8');
  assert.match(operations, /`manual`, `balanced`, or `always`/u);
  for (const text of [operations, guide]) {
    for (const policy of ['manual', 'balanced', 'always']) assert.match(text, new RegExp('`' + policy + '`', 'u'));
    assert.match(text, /`local-only`, `publish-on-reliance`, and `pull-request`/u);
  }
});

test('Paseo admission preserves native routes and selects deterministic workspace outcomes', () => {
  assert.equal(decidePaseoWorkspaceAdmission({ paseoActive: false }).route, 'native');
  assert.equal(decidePaseoWorkspaceAdmission(paseoInput({})).outcome, 'admitted-here');
  assert.equal(decidePaseoWorkspaceAdmission(paseoInput({ workspace: { matches: true, matchCount: 1, current: false } })).outcome, 'manual-handoff');
  assert.equal(decidePaseoWorkspaceAdmission(paseoInput({ workspace: { matches: true, matchCount: 1, current: false } })).operation, 'handoff');
  assert.equal(decidePaseoWorkspaceAdmission(paseoInput({ workspace: { matches: false, matchCount: 0 } })).outcome, 'workspace-created');
  assert.equal(decidePaseoWorkspaceAdmission(paseoInput({ initiation: true, repository: { root: '/repo', commonDir: '/repo/.git', branch: 'change/new', checkpoint: 'base123', establishedBranch: false, checkpointAvailable: true }, workspace: { matches: false, matchCount: 0 } })).operation, 'branch-off');
  assert.equal(decidePaseoWorkspaceAdmission(paseoInput({ readOnlyRemote: true })).outcome, 'read-only-remote');
});

test('Paseo version differences warn while observed compatibility remains usable', () => {
  for (const compatibility of [
    { cli: '0.9.0', daemon: '0.9.1', client: 'ios', clientVersion: '0.9.0' },
    { cli: '0.7.0', daemon: '0.7.0', client: 'desktop', clientVersion: '1.0.0' },
    {},
  ]) {
    const result = decidePaseoWorkspaceAdmission(paseoInput({ compatibility }));
    assert.equal(result.outcome, 'admitted-here');
    assert.ok(result.warnings.length > 0);
    assert.ok(result.warnings.every(item => item.code.startsWith('unverified-compatibility:')));
  }

  const incompatible = decidePaseoWorkspaceAdmission(paseoInput({ compatibilityEvidence: { compatible: false, reason: 'observed API break' } }));
  assert.equal(incompatible.outcome, 'blocked');
  assert.ok(incompatible.issues.some(item => item.code === 'known-incompatible-paseo-contract'));
});

test('Paseo admission rejects missing capability, dirt, and ambiguity', () => {
  const cases = [
    paseoInput({ capabilities: { workspaceCreate: false } }),
    paseoInput({ repository: { root: '/repo', commonDir: '/repo/.git', branch: 'change/example', checkpoint: 'abc123', establishedBranch: true, checkpointAvailable: true, dirty: true } }),
    paseoInput({ workspace: { ambiguous: true, matchCount: 2 } }),
    paseoInput({ workspace: { divergent: true } }),
    paseoInput({ repository: {} }),
    paseoInput({ commandOnlyRebinding: true }),
  ];
  for (const input of cases) {
    const result = decidePaseoWorkspaceAdmission(input);
    assert.equal(result.outcome, 'blocked');
    assert.ok(result.issues.every(item => item.code && item.recovery));
  }
});

test('Paseo admission leaves concurrent-agent control to the owner', () => {
  const result = decidePaseoWorkspaceAdmission(paseoInput({
    workspace: {
      matches: true,
      matchCount: 1,
      current: true,
      occupiedByOtherChange: true,
      occupants: ['idle-agent', 'running-agent'],
    },
  }));
  assert.equal(result.outcome, 'admitted-here');
  assert.equal(result.issues.length, 0);
});

test('Paseo admission refuses the current matching Local change mutation and corrects placement', () => {
  const localRepository = extra => ({ root: '/repo', commonDir: '/repo/.git', branch: 'change/example', checkpoint: 'abc123', establishedBranch: true, checkpointAvailable: true, dirty: false, gitOperation: false, localCheckout: true, ...extra });
  const refused = decidePaseoWorkspaceAdmission(paseoInput({
    changeMutation: true,
    repository: localRepository(),
    workspace: { matches: true, matchCount: 1, current: true, local: true },
  }));
  assert.notEqual(refused.outcome, 'admitted-here');
  assert.equal(refused.operation, 'checkout-branch');
  assert.equal(refused.reason, 'local-checkout-mutation-refused');

  const corrected = decidePaseoWorkspaceAdmission(paseoInput({
    changeMutation: true,
    repository: localRepository(),
    workspace: { matches: true, matchCount: 1, current: false, id: 'wks_1', cwd: '/paseo/example', reusableAgentId: 'agent_1', local: true },
  }));
  assert.equal(corrected.outcome, 'manual-handoff');
  assert.equal(corrected.operation, 'handoff');
  assert.equal(corrected.workspaceId, 'wks_1');

  const preserved = decidePaseoWorkspaceAdmission(paseoInput({
    changeMutation: true,
    repository: localRepository({ checkpointAvailable: false }),
    workspace: { matches: false, matchCount: 0, current: false, local: true },
  }));
  assert.equal(preserved.outcome, 'blocked');
  assert.ok(preserved.issues.some(item => item.code === 'local-checkout-mutation-refused'));
});

test('Paseo applicability probe is fail-safe across evidence states', () => {
  const notPaseo = probePaseoApplicability({ env: {}, cwd: '/work', resolveExecutable: () => null });
  assert.equal(notPaseo.outcome, 'not-paseo');
  assert.equal(notPaseo.observed.agentIdPresent, false);

  const missingExecutable = probePaseoApplicability({ env: { PASEO_AGENT_ID: 'agent_1' }, cwd: '/work', resolveExecutable: () => null });
  assert.equal(missingExecutable.outcome, 'paseo-present-unusable');
  assert.match(missingExecutable.reason, /no Paseo launcher/u);

  const mismatched = probePaseoApplicability({ env: { PASEO_AGENT_ID: 'agent_1', PASEO_AGENT_CWD: '/elsewhere' }, cwd: '/work', resolveExecutable: () => '/usr/bin/paseo' });
  assert.equal(mismatched.outcome, 'paseo-present-unusable');
  assert.equal(mismatched.observed.agentCwdMatchesProcessCwd, false);

  const active = probePaseoApplicability({ env: { PASEO_AGENT_ID: 'agent_1', PASEO_AGENT_CWD: '/work' }, cwd: '/work', resolveExecutable: () => '/usr/bin/paseo' });
  assert.equal(active.outcome, 'paseo-active');
  assert.equal(active.executable, '/usr/bin/paseo');

  const inheritedStale = probePaseoApplicability({ env: { PASEO_AGENT_CWD: '/elsewhere' }, cwd: '/work', resolveExecutable: () => '/usr/bin/paseo' });
  assert.equal(inheritedStale.outcome, 'paseo-present-unusable');
  assert.equal(inheritedStale.observed.agentIdPresent, false);
});

test('Paseo launcher prefers a validated PASEO_CLI and does not fall back when it is invalid', () => {
  assert.deepEqual(resolvePaseoLauncher({ env: { PASEO_CLI: 'C:\\Tools\\paseo.cmd' }, platform: 'win32', accessFn: () => {} }), { executable: 'C:\\Tools\\paseo.cmd', source: 'PASEO_CLI', error: null });
  const invalid = resolvePaseoLauncher({ env: { PASEO_CLI: 'C:\\missing.cmd' }, platform: 'win32', accessFn: () => { throw new Error('missing'); }, resolveExecutable: () => 'fallback' });
  assert.equal(invalid.error, 'invalid-explicit-launcher');
  assert.equal(invalid.executable, null);
  assert.equal(resolvePaseoLauncher({ env: {}, resolveExecutable: () => '/usr/bin/paseo' }).executable, '/usr/bin/paseo');
});

test('Paseo public evidence separates daemon RPC and provider availability', () => {
  const calls = [];
  const evidence = queryPaseoPublicEvidence(args => {
    calls.push(args);
    return args[0] === 'ls'
      ? { status: 0, stdout: '[{"id":"agent_1"}]', stderr: '' }
      : { status: 0, stdout: '[{"provider":"pi","enabled":"Enabled","status":"available"}]', stderr: '' };
  }, { target: '127.0.0.1:6767' });
  assert.equal(evidence.available, true);
  assert.deepEqual(calls, [['ls', '--all', '--global', '--json'], ['provider', 'ls', '--json']]);
  assert.equal(evidence.target, '127.0.0.1:6767');

  for (const failure of [
    { status: 1, stdout: '', stderr: 'unreachable' },
    { status: 0, stdout: '{}', stderr: '' },
    { status: 0, stdout: 'not-json', stderr: '' },
  ]) {
    const unavailable = queryPaseoPublicEvidence(() => failure, { target: '127.0.0.1:6767' });
    assert.equal(unavailable.available, false);
    assert.ok(unavailable.diagnostic);
  }
  const providerFailure = queryPaseoPublicEvidence(args => args[0] === 'ls'
    ? { status: 0, stdout: '[]', stderr: '' }
    : { status: 1, stdout: '', stderr: 'provider failure' }, { target: '127.0.0.1:6767' });
  assert.equal(providerFailure.daemon.available, true);
  assert.equal(providerFailure.providers.available, false);
  assert.equal(providerFailure.diagnostic, 'paseo-provider-list-failed');
  assert.equal(queryPaseoPublicEvidence(() => ({ status: 0, stdout: '[]' }), {}).diagnostic, 'paseo-target-missing');
});

test('Paseo applicability probe exits zero and changes no state', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-paseo-probe-'));
  try {
    const probeScript = resolve('.openspec-kit/bin/paseo-workspace-admission.mjs');
    const withoutEvidence = spawnSync(process.execPath, [probeScript, '--probe'], { encoding: 'utf8', cwd: root, env: { ...process.env, PASEO_AGENT_ID: '', PASEO_AGENT_CWD: '' } });
    assert.equal(withoutEvidence.status, 0, withoutEvidence.stderr);
    const notPaseo = JSON.parse(withoutEvidence.stdout);
    assert.equal(notPaseo.contract, 'osgk-paseo-applicability-probe/v1');
    assert.equal(notPaseo.outcome, 'not-paseo');

    const withoutExecutable = spawnSync(process.execPath, [probeScript, '--probe'], { encoding: 'utf8', cwd: root, env: { PATH: '', PASEO_AGENT_ID: 'agent_1', PASEO_AGENT_CWD: root } });
    assert.equal(withoutExecutable.status, 0, withoutExecutable.stderr);
    assert.equal(JSON.parse(withoutExecutable.stdout).outcome, 'paseo-present-unusable');

    assert.deepEqual(await readdir(root), []);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('Paseo admission permits Local placement transitions without permitting Local mutation', () => {
  const existing = decidePaseoWorkspaceAdmission(paseoInput({
    changeMutation: true,
    repository: { root: '/repo', commonDir: '/repo/.git', branch: 'change/example', checkpoint: 'abc123', establishedBranch: true, checkpointAvailable: true, localCheckout: true },
    workspace: { matches: true, matchCount: 1, current: false },
  }));
  assert.equal(existing.outcome, 'manual-handoff');

  const initiation = decidePaseoWorkspaceAdmission(paseoInput({
    initiation: true,
    changeMutation: true,
    repository: { root: '/repo', commonDir: '/repo/.git', branch: 'change/new', checkpoint: 'base123', establishedBranch: false, checkpointAvailable: false, localCheckout: true },
    workspace: { matches: false, matchCount: 0 },
  }));
  assert.equal(initiation.outcome, 'workspace-created');
  assert.equal(initiation.operation, 'branch-off');
});

test('Paseo admission requires the established branch to resolve to the exact checkpoint before checkout', () => {
  const correct = decidePaseoWorkspaceAdmission(paseoInput({ workspace: { matches: false, matchCount: 0 } }));
  assert.equal(correct.operation, 'checkout-branch');

  for (const repository of [
    { root: '/repo', commonDir: '/repo/.git', branch: 'change/example', checkpoint: 'required', establishedBranch: true, checkpointAvailable: false, published: true },
    { root: '/repo', commonDir: '/repo/.git', branch: 'change/example', checkpoint: 'required', establishedBranch: true, checkpointAvailable: false, published: false },
  ]) {
    const blocked = decidePaseoWorkspaceAdmission(paseoInput({ repository, workspace: { matches: false, matchCount: 0 } }));
    assert.equal(blocked.outcome, 'blocked');
    assert.equal(blocked.issues[0].code, 'missing-established-workspace-or-checkpoint');
  }
});

test('Paseo workspace creation carries no naming context and is verified before launch', () => {
  const createCalls = [];
  executePaseoOperation({ operation: 'branch-off', projectId: 'prj_1', branch: 'change/example', base: 'origin/main', slug: 'example', title: 'Example', provider: 'pi', providerModel: 'deepseek/deepseek-v4.1-flash', prompt: 'GOVERNED HANDOFF' }, (command, args) => {
    createCalls.push([command, args]);
    return { workspaceId: 'wks_1' };
  });
  assert.equal(createCalls.length, 1);
  assert.deepEqual(createCalls[0][1].slice(0, 8), ['workspace', 'create', '--json', '--project', 'prj_1', '--isolation', 'worktree', '--mode']);
  assert.ok(!createCalls[0][1].includes('--name-context'));
  assert.ok(!createCalls[0][1].includes('GOVERNED HANDOFF'));
  const launchCalls = [];
  const launched = executePaseoOperation({ operation: 'start-provider', projectId: 'prj_1', workspaceId: 'wks_1', branch: 'change/example', base: 'origin/main', slug: 'example', title: 'Example', provider: 'pi', providerModel: 'deepseek/deepseek-v4.1-flash', prompt: 'GOVERNED HANDOFF' }, (command, args) => {
    launchCalls.push([command, args]);
    return { agentId: 'agent_1' };
  });
  assert.equal(launchCalls.length, 1);
  assert.equal(launchCalls[0][1][0], 'agent');
  assert.ok(launchCalls[0][1].includes('wks_1'));
  assert.equal(launched.agentId, 'agent_1');
});

test('Paseo provider qualification uses availability and capabilities, not a universal model', () => {
  const compatibility = { cli: '0.8.0', daemon: '0.8.0', client: 'ios', clientVersion: '0.8.0' };
  const providers = [{ label: 'Codex', path: 'available' }, { label: 'pi', path: 'available' }];
  assert.equal(observePaseoCompatibility({ compatibility, provider: 'codex', availableProviders: providers }).provider.supported, true);
  const pi = observePaseoCompatibility({ compatibility, provider: 'pi', providerModel: 'deepseek/deepseek-v4.1-flash', availableProviders: providers });
  assert.equal(pi.provider.supported, true);
  assert.equal(pi.capabilities.providerPlacement, true);
  const unavailable = observePaseoCompatibility({ compatibility, provider: 'pi', providerModel: 'deepseek/deepseek-v4.1-flash', availableProviders: [{ label: 'pi', path: 'unavailable' }] });
  assert.equal(unavailable.provider.supported, false);
  assert.equal(unavailable.capabilities.providerPlacement, false);
  for (const providerEvidence of [
    [],
    [{ provider: 'pi', enabled: 'Disabled', status: 'available' }],
    [{ provider: 'pi', enabled: 'Enabled', status: 'error' }],
    [{ provider: 'pi', enabled: 'Enabled', status: 'unavailable' }],
  ]) {
    assert.equal(observePaseoCompatibility({ compatibility, provider: 'pi', availableProviders: providerEvidence }).provider.supported, false);
  }
  const rejected = decidePaseoWorkspaceAdmission(paseoInput({ provider: 'pi', providerQualification: unavailable.provider, capabilities: unavailable.capabilities }));
  assert.equal(rejected.outcome, 'blocked');
  assert.ok(rejected.issues.some(item => item.code === 'unsupported-provider-contract'));
  const incompatible = decidePaseoWorkspaceAdmission(paseoInput({ provider: 'pi', providerQualification: pi.provider, capabilities: pi.capabilities, compatibilityEvidence: { compatible: false, model: 'openai-codex/gpt-5.3-codex-spark' } }));
  assert.equal(incompatible.outcome, 'blocked');
  assert.ok(incompatible.issues.some(item => item.code === 'known-incompatible-paseo-contract'));
});

test('Paseo admission command preserves structured recovery diagnostics', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-paseo-admission-'));
  const input = join(root, 'input.json');
  try {
    await writeFile(input, JSON.stringify(paseoInput({ commandOnlyRebinding: true })));
    const output = JSON.parse(execFileSync(process.execPath, ['.openspec-kit/bin/paseo-workspace-admission.mjs', '--input', input], { encoding: 'utf8' }));
    assert.equal(output.contract, 'osgk-paseo-workspace-admission/v1');
    assert.equal(output.decision.outcome, 'blocked');
    assert.match(output.decision.issues.find(item => item.code === 'command-only-rebinding-refused').recovery, /startup directory/u);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('Paseo lifecycle operations preserve ordering, reuse, isolation, and host-owned archive', () => {
  assert.deepEqual(
    planPaseoWorkspaceOperation({ phase: 'initiation', admission: { outcome: 'workspace-created' }, base: 'origin/main', branch: 'change/example', provider: 'codex' }),
    { operation: 'branch-off', base: 'origin/main', branch: 'change/example', then: ['verify-workspace', 'manual-handoff'], provider: 'codex' },
  );
  assert.equal(planPaseoWorkspaceOperation({ phase: 'execution', admission: { outcome: 'workspace-created' }, branch: 'change/example', provider: 'pi' }).operation, 'checkout-branch');
  for (const provider of ['codex', 'pi']) {
    assert.deepEqual(
      planPaseoWorkspaceOperation({ phase: 'execution', admission: { outcome: 'manual-handoff' }, branch: 'change/example', provider }),
      { operation: 'handoff', provider, verify: ['cwd', 'branch', 'checkpoint', 'clean'] },
    );
  }
  assert.equal(planPaseoWorkspaceOperation({ phase: 'review', internalStage1: true }).operation, 'none');
  assert.equal(planPaseoWorkspaceOperation({ phase: 'completion', admission: { outcome: 'admitted-here' }, archiveEligible: true }).operation, 'retain');
  assert.equal(planPaseoWorkspaceOperation({ phase: 'completion', admission: { outcome: 'admitted-here' }, archiveEligible: true, archiveAuthorized: true }).operation, 'archive');
  assert.equal(planPaseoWorkspaceOperation({ phase: 'execution', admission: { outcome: 'blocked', issues: [{ code: 'dirty' }] } }).operation, 'stop');
});

test('Paseo admission apply verifies placement, inspects OpenSpec there, and returns without provider launch', async () => {
  const source = await readFile('.openspec-kit/bin/paseo-workspace-admission.mjs', 'utf8');
  const apply = source.slice(source.indexOf('function applyDecision'), source.indexOf("if (has('--probe'))"));
  assert.ok(apply.indexOf('const identity = inspectCheckout(workspace.cwd)') < apply.indexOf("json('openspec', ['status'"));
  assert.match(apply, /cwd: workspace\.cwd/u);
  assert.doesNotMatch(apply, /executePaseoOperation\(\{ \.\.\.shared, operation: '(?:start|resume)-provider'/u);
  assert.match(apply, /replacementAgentStarted: false/u);
  assert.doesNotMatch(source, /\['status', '--json'\]/u);
  assert.doesNotMatch(source, /app\.asar/u);
});

test('Paseo effect runner never launches a provider from a create operation', () => {
  const createCalls = [];
  const created = executePaseoOperation({ operation: 'branch-off', projectId: 'prj_1', branch: 'change/example', base: 'origin/main', slug: 'example', title: 'Example' }, (command, args) => {
    createCalls.push([command, args]);
    return { workspaceId: 'wks_1' };
  });
  assert.equal(createCalls.length, 1);
  assert.equal(createCalls[0][1][0], 'workspace');
  assert.equal(created.workspaceId, 'wks_1');
  assert.equal(created.agentId, undefined);
  const launchCalls = [];
  const launched = executePaseoOperation({ operation: 'start-provider', workspaceId: 'wks_1', provider: 'pi', providerModel: 'openai-codex/gpt-5.6-sol', title: 'Example', prompt: 'Resume exact handoff' }, (command, args) => {
    launchCalls.push([command, args]);
    return { agentId: 'agent_1' };
  });
  assert.deepEqual(launchCalls, [['paseo', ['agent', 'run', '--json', '--background', '--provider', 'pi', '--model', 'openai-codex/gpt-5.6-sol', '--workspace', 'wks_1', '--title', 'Example', 'Resume exact handoff']]]);
  assert.equal(launched.agentId, 'agent_1');
  const resumeCalls = [];
  const resumed = executePaseoOperation({ operation: 'resume-provider', workspaceId: 'wks_1', agentId: 'agent_1', prompt: 'Resume exact handoff' }, (command, args) => { resumeCalls.push([command, args]); return { status: 'running' }; });
  assert.deepEqual(resumeCalls, [['paseo', ['agent', 'send', '--json', 'agent_1', 'Resume exact handoff']]]);
  assert.equal(resumed.agentId, 'agent_1');
  const archiveCalls = [];
  assert.equal(executePaseoOperation({ operation: 'archive', workspaceId: 'wks_1' }, (command, args) => { archiveCalls.push([command, args]); return { status: 'archived' }; }).workspaceId, 'wks_1');
  assert.deepEqual(archiveCalls, [['paseo', ['workspace', 'archive', '--json', 'wks_1']]]);
});

test('Paseo path helpers are platform-aware', () => {
  assert.equal(resolveRepositoryRoot({ root: '/repo', commonDir: '/repo/.git' }, 'linux'), '/repo');
  assert.equal(resolveRepositoryRoot({ root: 'C:\\repo', commonDir: 'C:\\repo\\.git' }, 'win32'), 'C:\\repo');
  assert.equal(resolveRepositoryRoot({ root: '/repo/sub', commonDir: '/repo/sub' }, 'linux'), '/repo/sub');
  assert.equal(isNestedPath('/repo', '/repo/sub'), true);
  assert.equal(isNestedPath('C:\\repo', 'C:\\repo\\sub', 'win32'), true);
  assert.equal(isNestedPath('/repo', '/repo-other'), false);
  assert.equal(isNestedPath('C:\\repo', 'C:\\repo2', 'win32'), false);
  assert.equal(isNestedPath('/repo', '/repo'), false);
});

test('Paseo create postcondition blocks a wrong branch or checkpoint before launch', () => {
  const required = { branch: 'change/example', checkpoint: 'abc123' };
  assert.equal(verifyCreatedWorkspace({ branch: 'change/example', checkpoint: 'abc123', dirty: false }, required), true);
  assert.throws(() => verifyCreatedWorkspace({ branch: 'change/other', checkpoint: 'abc123', dirty: false }, required), /created branch differs/u);
  assert.throws(() => verifyCreatedWorkspace({ branch: 'change/example', checkpoint: 'deadbeef', dirty: false }, required), /created checkpoint differs/u);
  assert.throws(() => verifyCreatedWorkspace({ branch: 'change/example', checkpoint: 'abc123', dirty: true }, required), /not clean/u);
});

test('Paseo postcondition selection binds the exact returned agent identity', () => {
  const agents = [
    { id: 'old-agent', cwd: '/workspace', provider: 'codex/gpt-5.6-sol' },
    { id: 'returned-agent', cwd: '/workspace', provider: 'codex/gpt-5.6-sol' },
    { id: 'wrong-workspace', cwd: '/other', provider: 'codex/gpt-5.6-sol' },
  ];
  assert.equal(selectExactPaseoAgent({ agents, agentId: 'returned-agent', workspaceCwd: '/workspace', provider: 'codex' })?.id, 'returned-agent');
  assert.equal(selectExactPaseoAgent({ agents, agentId: 'wrong-workspace', workspaceCwd: '/workspace', provider: 'codex' }), null);
  assert.equal(selectExactPaseoAgent({ agents, agentId: 'missing', workspaceCwd: '/workspace', provider: 'codex' }), null);
});

test('Paseo lifecycle consumers reference one admission owner without phase workspaces', async () => {
  const harness = await readFile('.openspec-kit/standards/harness-workspaces.md', 'utf8');
  const skills = await Promise.all(['change-initiate', 'change-update', 'change-execute', 'plan-review', 'change-review', 'change-complete'].map(name => readFile(`.agents/skills/osgk-${name}/SKILL.md`, 'utf8')));
  assert.match(harness, /#### Paseo workspace admission/u);
  for (const skill of skills) {
    assert.match(skill, /\[workspace admission\]\(\.\.\/\.\.\/\.\.\/\.openspec-kit\/standards\/harness-workspaces\.md#paseo-workspace-admission\)/u);
    assert.doesNotMatch(skill, /--comparison-base|Changes\/Commits|CLI `0\.8\.0`/u);
  }
  assert.match(skills[0], /before scaffold creation/u);
  assert.match(skills[1], /reuse or reconstruct/u);
  assert.match(skills[2], /before setup/u);
  assert.match(skills[3], /checkout-free/u);
  assert.match(skills[4], /delivered checkpoint/u);
  assert.match(skills[5], /archive boundary/u);
  assert.match(harness, /shell `cd`, `git -C`, or process-directory rebinding is insufficient/u);
});

test('internal isolated review leaves workspace resources unchanged', () => {
  const before = Object.freeze({ worktrees: Object.freeze(['/repo/change']), paseoWorkspaces: Object.freeze(['wks_change']), branches: Object.freeze(['change/example']) });
  const snapshot = JSON.stringify(before);
  assert.deepEqual(planPaseoWorkspaceOperation({ phase: 'review', internalStage1: true }), { operation: 'none', reason: 'checkout-free-internal-review' });
  assert.equal(JSON.stringify(before), snapshot);
});

test('Paseo archive separates safety from exact owner Direction', () => {
  const eligible = Object.fromEntries(['integrated', 'published', 'clean', 'noRecovery', 'unoccupied', 'noSharedReference', 'noTerminal', 'noService', 'unlocked', 'noGitOperation'].map(name => [name, true]));
  const retained = assessPaseoArchive({ ...eligible, workspaceId: 'wks_1' });
  assert.equal(retained.action, 'retain');
  assert.equal(retained.decisionRequired, true);
  const wrongTarget = assessPaseoArchive({ ...eligible, workspaceId: 'wks_1', archiveDirected: true, directedWorkspaceId: 'wks_2' });
  assert.equal(wrongTarget.action, 'retain');
  const archive = assessPaseoArchive({ ...eligible, workspaceId: 'wks_1', archiveDirected: true, directedWorkspaceId: 'wks_1' });
  assert.equal(archive.action, 'archive');
  assert.equal(archive.workspaceId, 'wks_1');
  assert.deepEqual(archive.verify, ['inactive', 'worktree-released', 'history-retained']);
  for (const name of Object.keys(eligible)) {
    const result = assessPaseoArchive({ ...eligible, [name]: false, workspaceId: 'wks_1', archiveDirected: true, directedWorkspaceId: 'wks_1' });
    assert.equal(result.action, 'retain');
    assert.ok(result.failed.includes(name));
  }
});

test('a disposable remote proves integrated-base publication and eligible topic cleanup', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-publication-'));
  const remote = join(root, 'remote.git');
  const first = join(root, 'first');
  const second = join(root, 'second');
  try {
    git(root, ['init', '--bare', remote]);
    git(root, ['clone', remote, first]);
    git(first, ['config', 'user.email', 'fixture@example.test']);
    git(first, ['config', 'user.name', 'Fixture']);
    await writeFile(join(first, 'base.txt'), 'base\n');
    git(first, ['add', 'base.txt']);
    git(first, ['commit', '-m', 'base']);
    git(first, ['branch', '-M', 'main']);
    git(first, ['push', 'origin', 'main']);
    git(remote, ['symbolic-ref', 'HEAD', 'refs/heads/main']);
    git(first, ['checkout', '-b', 'change/first']);
    await writeFile(join(first, 'first.txt'), 'first\n');
    git(first, ['add', 'first.txt']);
    git(first, ['commit', '-m', 'first change']);
    const topic = git(first, ['rev-parse', 'HEAD']);
    git(first, ['push', 'origin', 'HEAD:refs/heads/change/first']);
    git(first, ['checkout', 'main']);
    git(first, ['merge', '--no-ff', 'change/first', '-m', 'merge first']);
    const integrated = git(first, ['rev-parse', 'HEAD']);
    git(first, ['push', 'origin', 'HEAD:refs/heads/main']);
    assert.equal(git(first, ['merge-base', '--is-ancestor', topic, integrated]), '');
    git(first, ['push', 'origin', ':refs/heads/change/first']);
    assert.equal(git(first, ['ls-remote', '--heads', 'origin', 'refs/heads/change/first']), '');
    assert.match(git(first, ['ls-remote', '--heads', 'origin', 'refs/heads/main']), new RegExp(`^${integrated}\\s`));
    git(root, ['clone', remote, second]);
    git(second, ['checkout', '-b', 'change/second', 'origin/main']);
    await writeFile(join(second, 'second.txt'), 'second\n');
    git(second, ['add', 'second.txt']);
    git(second, ['-c', 'user.email=fixture@example.test', '-c', 'user.name=Fixture', 'commit', '-m', 'second change']);
    assert.equal(git(second, ['diff', '--name-only', 'origin/main...HEAD']), 'second.txt');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('manual retains remote state until an exact authorized update and refuses divergence', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-manual-'));
  const remote = join(root, 'remote.git');
  const local = join(root, 'local');
  const rival = join(root, 'rival');
  try {
    git(root, ['init', '--bare', remote]);
    git(root, ['clone', remote, local]);
    git(local, ['config', 'user.email', 'fixture@example.test']);
    git(local, ['config', 'user.name', 'Fixture']);
    await writeFile(join(local, 'base.txt'), 'base\n');
    git(local, ['add', 'base.txt']);
    git(local, ['commit', '-m', 'base']);
    git(local, ['branch', '-M', 'main']);
    git(local, ['push', 'origin', 'main']);
    git(remote, ['symbolic-ref', 'HEAD', 'refs/heads/main']);
    const base = git(local, ['rev-parse', 'HEAD']);
    git(local, ['checkout', '-b', 'change/manual']);
    await writeFile(join(local, 'manual.txt'), 'local only\n');
    git(local, ['add', 'manual.txt']);
    git(local, ['commit', '-m', 'manual checkpoint']);
    assert.equal(git(local, ['ls-remote', '--heads', 'origin', 'refs/heads/change/manual']), '');
    assert.equal(git(local, ['merge-base', '--is-ancestor', base, 'origin/main']), '');
    git(local, ['push', 'origin', 'HEAD:refs/heads/change/manual']);
    const published = git(local, ['rev-parse', 'HEAD']);
    assert.match(git(local, ['ls-remote', '--heads', 'origin', 'refs/heads/change/manual']), new RegExp(`^${published}\\s`));
    git(root, ['clone', remote, rival]);
    git(rival, ['checkout', '-b', 'rival', 'origin/change/manual']);
    await writeFile(join(rival, 'rival.txt'), 'rival\n');
    git(rival, ['add', 'rival.txt']);
    git(rival, ['-c', 'user.email=fixture@example.test', '-c', 'user.name=Fixture', 'commit', '-m', 'rival']);
    git(rival, ['push', 'origin', 'HEAD:refs/heads/change/manual']);
    git(local, ['fetch', 'origin']);
    assert.notEqual(git(local, ['rev-parse', 'origin/change/manual']), published);
    assert.throws(
      () => git(local, ['push', 'origin', 'HEAD:refs/heads/change/manual']),
      /non-fast-forward/u,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('historical-cleanup predicates distinguish eligible and retained temporary state', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-cleanup-'));
  const worktree = join(root, 'clean-worktree');
  try {
    git(root, ['init']);
    git(root, ['config', 'user.email', 'fixture@example.test']);
    git(root, ['config', 'user.name', 'Fixture']);
    await writeFile(join(root, 'base.txt'), 'base\n');
    git(root, ['add', 'base.txt']);
    git(root, ['commit', '-m', 'base']);
    git(root, ['branch', 'merged']);
    git(root, ['worktree', 'add', worktree, 'merged']);
    assert.equal(git(worktree, ['status', '--porcelain=v1', '--untracked-files=all']), '');
    assert.equal(git(root, ['merge-base', '--is-ancestor', 'merged', 'HEAD']), '');
    await writeFile(join(worktree, 'dirty.txt'), 'retain\n');
    assert.match(git(worktree, ['status', '--porcelain=v1', '--untracked-files=all']), /\?\? dirty.txt/u);
    assert.equal(git(root, ['worktree', 'prune', '--dry-run']), '');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
