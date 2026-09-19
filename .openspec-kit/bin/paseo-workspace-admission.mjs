#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { basename, resolve } from 'node:path';
import { decidePaseoWorkspaceAdmission, executePaseoOperation, isNestedPath, observePaseoCompatibility, planPaseoWorkspaceOperation, probePaseoApplicability, resolveRepositoryRoot, selectExactPaseoAgent, verifyCreatedWorkspace } from '../lib/paseo-workspace-admission.mjs';

const inputIndex = process.argv.indexOf('--input');
const has = name => process.argv.includes(name);
const value = name => { const index = process.argv.indexOf(name); return index < 0 ? undefined : process.argv[index + 1]; };
const invoke = (command, args, { allowFailure = false } = {}) => {
  // On Windows an npm-installed CLI is a `.cmd` shim, which needs the shell to launch.
  const result = spawnSync(command, args, { encoding: 'utf8', shell: process.platform === 'win32' });
  if (!allowFailure && result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed: ${result.stderr.trim()}`);
  return result;
};
const run = (command, args, options) => invoke(command, args, options).stdout.trim();
const json = (command, args) => JSON.parse(run(command, args));
const git = (cwd, args, options) => run('git', ['-C', cwd, ...args], options);
const expanded = path => path?.replace(/^~/u, process.env.HOME ?? '');
const active = status => !['closed', 'archived', 'error'].includes(status);

function inspectCheckout(cwd) {
  const root = git(cwd, ['rev-parse', '--show-toplevel']);
  const commonRaw = git(cwd, ['rev-parse', '--git-common-dir']);
  const commonDir = resolve(root, commonRaw);
  const branchResult = invoke('git', ['-C', cwd, 'symbolic-ref', '--quiet', '--short', 'HEAD'], { allowFailure: true });
  return {
    cwd: resolve(cwd), root: resolve(root), commonDir,
    repositoryRoot: resolveRepositoryRoot({ root, commonDir }),
    branch: branchResult.status === 0 ? branchResult.stdout.trim() : null,
    checkpoint: git(cwd, ['rev-parse', 'HEAD']),
    dirty: git(cwd, ['status', '--porcelain=v1', '--untracked-files=all']) !== '',
    gitOperation: ['MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'BISECT_LOG', 'rebase-merge', 'rebase-apply'].find(name => existsSync(resolve(commonDir, name))) ?? false,
  };
}

function liveInput() {
  const cwd = resolve(process.cwd());
  const applicability = probePaseoApplicability({ env: process.env, cwd });
  const change = value('--change');
  const changeMutation = value('--intent') !== 'read-only';
  if (applicability.outcome === 'not-paseo') {
    return { applicability, paseoActive: false, changeMutation, repository: {}, workspace: {} };
  }
  const caller = inspectCheckout(cwd);
  const status = json('paseo', ['status', '--json']);
  const projects = json('paseo', ['project', 'ls', '--json']);
  const workspaces = json('paseo', ['workspace', 'ls', '--json']);
  const agents = json('paseo', ['ls', '--all', '--global', '--json']);
  const project = projects.find(candidate => resolve(candidate.path) === resolve(caller.repositoryRoot));
  const expectedBranch = value('--branch') ?? (change ? `change/${change}` : caller.branch);
  const expectedCheckpoint = value('--checkpoint');
  const inspected = workspaces.map(workspace => {
    try { return { ...workspace, git: inspectCheckout(workspace.cwd) }; }
    catch (error) { return { ...workspace, inspectionError: error.message }; }
  });
  const candidates = inspected.filter(workspace => workspace.git?.repositoryRoot === caller.repositoryRoot && workspace.git.branch === expectedBranch && (!expectedCheckpoint || workspace.git.checkpoint === expectedCheckpoint) && (!changeMutation || workspace.isolation !== 'local'));
  const destination = candidates.length === 1 ? candidates[0] : null;
  const provider = value('--provider');
  const providerModel = value('--provider-model');
  const currentAgent = value('--current-agent-id') ?? process.env.PASEO_AGENT_ID;
  const destinationAgents = agents.filter(agent => destination && agent.cwd && resolve(expanded(agent.cwd)) === resolve(destination.cwd) && active(agent.status) && agent.id !== currentAgent);
  const reusableAgents = destinationAgents.filter(agent => (agent.provider ?? '').startsWith(provider) && (!providerModel || (agent.provider ?? '').includes(providerModel)));
  const reusableAgent = reusableAgents.length === 1 ? reusableAgents[0] : null;
  const branchProbe = invoke('git', ['-C', caller.repositoryRoot, 'show-ref', '--verify', '--quiet', `refs/heads/${expectedBranch}`], { allowFailure: true });
  const establishedBranch = branchProbe.status === 0;
  const checkpointProbe = establishedBranch ? invoke('git', ['-C', caller.repositoryRoot, 'rev-parse', expectedBranch], { allowFailure: true }) : { status: 1, stdout: '' };
  const checkpoint = expectedCheckpoint ?? (checkpointProbe.status === 0 ? checkpointProbe.stdout.trim() : caller.checkpoint);
  const checkpointAvailable = checkpointProbe.status === 0 && checkpointProbe.stdout.trim() === checkpoint;
  const compatibility = { cli: status.cliVersion, daemon: status.daemonVersion, client: value('--client'), clientVersion: value('--client-version') };
  const qualification = observePaseoCompatibility({ compatibility, provider, providerModel, availableProviders: status.providers });
  const published = git(caller.repositoryRoot, ['for-each-ref', '--format=%(refname)', '--contains', checkpoint, 'refs/remotes'], { allowFailure: true }).length > 0;
  const openspec = change && value('--phase') !== 'initiation' ? json('openspec', ['status', '--change', change, '--json']) : null;
  return {
    applicability, paseoActive: true, compatibility, compatibilityWarnings: qualification.warnings, capabilities: qualification.capabilities, provider, providerModel,
    providerQualification: qualification.provider, changeMutation, initiation: value('--phase') === 'initiation',
    repository: {
      root: caller.repositoryRoot, commonDir: caller.commonDir, branch: expectedBranch, checkpoint,
      establishedBranch, checkpointAvailable,
      published, localCheckout: resolve(caller.root) === resolve(caller.repositoryRoot) || inspected.some(workspace => resolve(workspace.cwd) === cwd && workspace.isolation === 'local'),
      dirty: destination?.git?.dirty ?? caller.dirty,
      divergent: Boolean(destination && expectedCheckpoint && destination.git.checkpoint !== expectedCheckpoint),
      gitOperation: destination?.git?.gitOperation ?? caller.gitOperation,
    },
    workspace: {
      matches: candidates.length === 1, matchCount: candidates.length, current: destination ? resolve(destination.cwd) === cwd : false,
      ambiguous: candidates.length > 1,
      divergent: inspected.some(workspace => workspace.git?.repositoryRoot === caller.repositoryRoot && workspace.git.branch === expectedBranch && expectedCheckpoint && workspace.git.checkpoint !== expectedCheckpoint),
      currentAgentId: currentAgent, reusableAgentId: reusableAgent?.id, nested: destination ? isNestedPath(cwd, destination.cwd) : false, id: destination?.workspaceId, cwd: destination?.cwd,
    },
    inventory: { cwd, expectedBranch, expectedCheckpoint: checkpoint, project: project ?? null, workspaces: inspected, agents, daemon: status, openspec, publication: { checkpoint, published }, providers: status.providers, capabilityObservation: qualification },
  };
}

function applyDecision(input, decision) {
  if (!has('--apply')) return null;
  const archiveWorkspaceId = value('--archive-workspace');
  if (archiveWorkspaceId) {
    if (decision.outcome === 'blocked' || !has('--archive-guards-passed')) throw new Error('Paseo archive requires admitted state and explicit completion-guard confirmation');
    const before = input.inventory.workspaces.find(candidate => candidate.workspaceId === archiveWorkspaceId);
    if (!before) throw new Error('Paseo archive target is not an active inventoried workspace');
    const effect = executePaseoOperation({ operation: 'archive', workspaceId: archiveWorkspaceId }, (command, args) => json(command, args));
    const activeWorkspaces = json('paseo', ['workspace', 'ls', '--json']);
    const history = json('paseo', ['ls', '--all', '--global', '--json']);
    const retained = history.filter(agent => resolve(expanded(agent.cwd)) === resolve(before.cwd) && agent.status === 'closed');
    if (activeWorkspaces.some(candidate => candidate.workspaceId === archiveWorkspaceId) || existsSync(before.cwd) || retained.length === 0) throw new Error('Paseo archive postcondition failed: inactive state, worktree release, or retained history was not observed');
    return { ...effect, verified: { inactive: true, worktreeReleased: true, historyRetained: true, agentIds: retained.map(agent => agent.id) } };
  }
  if (decision.outcome === 'blocked' || decision.outcome === 'read-only-remote' || decision.outcome === 'admitted-here') return { operation: 'none', outcome: decision.outcome };
  const requestedBase = value('--base');
  const operationPlan = planPaseoWorkspaceOperation({ phase: value('--phase') ?? 'execution', admission: decision, branch: input.repository.branch, base: requestedBase, provider: input.provider });
  const projectId = input.inventory.project?.projectId;
  if (!projectId) throw new Error('Paseo project identity is required before applying a workspace operation');
  const operation = operationPlan.operation;
  const creates = operation === 'branch-off' || operation === 'checkout-branch';
  const branchOff = operation === 'branch-off';
  if (branchOff && !requestedBase) throw new Error('Paseo branch-off creation requires the qualified --base ref');
  const resolvedBase = branchOff ? git(input.repository.root, ['rev-parse', '--verify', `${requestedBase}^{commit}`]) : null;
  const requiredCheckpoint = branchOff ? resolvedBase : input.repository.checkpoint;
  const slug = value('--worktree-slug') ?? basename(input.repository.branch);
  const title = value('--title') ?? input.repository.branch;
  const prompt = value('--prompt') ?? `Resume governed work on ${input.repository.branch} at ${input.repository.checkpoint}. Re-run workspace admission before mutation.`;
  const shared = { projectId, branch: input.repository.branch, base: requestedBase, slug, title, provider: input.provider, providerModel: input.providerModel, prompt };
  let workspaceId = input.workspace.id;
  let agentId = operationPlan.agentId;
  if (creates) {
    const created = executePaseoOperation({ ...shared, operation, workspaceId }, (command, args) => json(command, args));
    workspaceId = created.workspaceId;
    const createdWorkspace = json('paseo', ['workspace', 'ls', '--json']).find(candidate => candidate.workspaceId === workspaceId);
    if (!createdWorkspace) throw new Error('Paseo create postcondition failed: the created workspace was not observed');
    verifyCreatedWorkspace(inspectCheckout(createdWorkspace.cwd), { branch: input.repository.branch, checkpoint: requiredCheckpoint });
    const launched = executePaseoOperation({ ...shared, operation: 'start-provider', workspaceId }, (command, args) => json(command, args));
    agentId = launched.agentId ?? agentId;
  } else if (operation === 'start-provider' || operation === 'resume-provider') {
    const launched = executePaseoOperation({ ...shared, operation, workspaceId, agentId }, (command, args) => json(command, args));
    agentId = launched.agentId ?? agentId;
  } else {
    throw new Error(`Unsupported Paseo workspace operation: ${operation}`);
  }
  const afterWorkspaces = json('paseo', ['workspace', 'ls', '--json']);
  const afterAgents = json('paseo', ['ls', '--all', '--global', '--json']);
  const workspace = afterWorkspaces.find(candidate => candidate.workspaceId === workspaceId);
  const normalizedAgents = afterAgents.map(candidate => ({ ...candidate, cwd: candidate.cwd ? resolve(expanded(candidate.cwd)) : candidate.cwd }));
  const agent = selectExactPaseoAgent({ agents: normalizedAgents, agentId, workspaceCwd: workspace?.cwd ? resolve(workspace.cwd) : null, provider: input.provider });
  if (!workspace || !agent) throw new Error('Paseo operation postcondition failed: destination workspace or provider agent was not observed');
  const identity = inspectCheckout(workspace.cwd);
  if (identity.branch !== input.repository.branch || identity.checkpoint !== requiredCheckpoint) throw new Error('Paseo operation postcondition failed: destination Git identity differs from the qualified target');
  return { operation, workspaceId, agentId: agent.id, verified: { workspaceId: workspace.workspaceId, agentId: agent.id, oldAgentId: input.workspace.currentAgentId ?? null, cwd: workspace.cwd, branch: identity.branch, checkpoint: identity.checkpoint, clean: !identity.dirty } };
}

if (has('--probe')) {
  const probe = probePaseoApplicability({ env: process.env, cwd: process.cwd() });
  process.stdout.write(`${JSON.stringify({ contract: 'osgk-paseo-applicability-probe/v1', ...probe }, null, 2)}\n`);
  process.exit(0);
} else if (inputIndex < 0 && !has('--live')) {
  process.stderr.write('Usage: paseo-workspace-admission.mjs --input <json-file> | --live --client <kind> --client-version <version> --provider <codex|pi> [--provider-model <id>] [--change <name>] [--branch <name>] [--checkpoint <sha>] [--intent read-only|change-mutation] [--apply --phase <phase> --base <ref> | --apply --archive-workspace <id>]\n');
  process.exitCode = 2;
} else {
  try {
    const input = has('--live') ? liveInput() : JSON.parse(await readFile(process.argv[inputIndex + 1], 'utf8'));
    const decision = decidePaseoWorkspaceAdmission(input);
    const effect = applyDecision(input, decision);
    process.stdout.write(`${JSON.stringify({ contract: 'osgk-paseo-workspace-admission/v1', input, decision, ...(effect ? { effect } : {}) }, null, 2)}\n`);
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}
