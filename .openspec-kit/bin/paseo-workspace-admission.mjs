#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { basename, resolve } from 'node:path';
import { assessPaseoArchive, decidePaseoWorkspaceAdmission, executePaseoOperation, inspectGitCheckout, isNestedPath, matchGovernedWorkspaces, observePaseoCompatibility, planPaseoWorkspaceOperation, probePaseoApplicability, queryPaseoPublicEvidence, resolvePublishedChangeCheckpoint, verifyCreatedWorkspace } from '../lib/paseo-workspace-admission.mjs';

const inputIndex = process.argv.indexOf('--input');
const has = name => process.argv.includes(name);
const value = name => { const index = process.argv.indexOf(name); return index < 0 ? undefined : process.argv[index + 1]; };
let paseoExecutable = 'paseo';
let paseoTarget = null;
const invoke = (command, args, { allowFailure = false, cwd } = {}) => {
  const executable = command === 'paseo' ? paseoExecutable : command;
  const effectiveArgs = command === 'paseo' && paseoTarget ? ['--host', paseoTarget, ...args] : args;
  // On Windows an npm-installed CLI is a `.cmd` shim, which needs the shell to launch.
  const result = spawnSync(executable, effectiveArgs, { encoding: 'utf8', shell: process.platform === 'win32', cwd });
  if (!allowFailure && result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed: ${(result.stderr ?? result.error?.message ?? '').trim()}`);
  return result;
};
const run = (command, args, options) => invoke(command, args, options).stdout.trim();
const json = (command, args, options) => JSON.parse(run(command, args, options));
const git = (cwd, args, options) => run('git', ['-C', cwd, ...args], options);
const expanded = path => path?.replace(/^~/u, process.env.HOME ?? '');
const active = status => !['closed', 'archived', 'error'].includes(status);

const inspectCheckout = cwd => {
  const facts = inspectGitCheckout(cwd);
  if (!facts) throw new Error(`Not a Git checkout: ${cwd}`);
  return facts;
};

function liveInput() {
  const cwd = resolve(process.cwd());
  const applicability = probePaseoApplicability({ env: process.env, cwd });
  const change = value('--change');
  const changeMutation = value('--intent') !== 'read-only';
  if (applicability.outcome === 'not-paseo') {
    return { applicability, paseoActive: false, changeMutation, repository: {}, workspace: {} };
  }
  paseoExecutable = applicability.executable;
  paseoTarget = value('--host') ?? '127.0.0.1:6767';
  const caller = inspectCheckout(cwd);
  const publicEvidence = queryPaseoPublicEvidence(args => invoke('paseo', args, { allowFailure: true }), { target: paseoTarget });
  const projects = json('paseo', ['project', 'ls', '--json']);
  const workspaces = json('paseo', ['workspace', 'ls', '--json']);
  const agents = publicEvidence.daemon?.detail ?? [];
  const project = projects.find(candidate => resolve(candidate.path) === resolve(caller.repositoryRoot));
  const expectedBranch = value('--branch') ?? (change ? `change/${change}` : caller.branch);
  const expectedCheckpoint = value('--checkpoint');
  const inspected = workspaces.map(workspace => {
    const facts = inspectGitCheckout(workspace.cwd);
    return facts ? { ...workspace, git: facts } : { ...workspace, inspectionError: `Not a Git checkout: ${workspace.cwd}` };
  });
  const matched = matchGovernedWorkspaces({ workspaces: inspected, repositoryRoot: caller.repositoryRoot, expectedBranch, expectedCheckpoint, cwd, changeMutation });
  const destination = matched.destination;
  const provider = value('--provider');
  const providerModel = value('--provider-model');
  const currentAgent = value('--current-agent-id') ?? process.env.PASEO_AGENT_ID;
  const destinationAgents = agents.filter(agent => destination && agent.cwd && resolve(expanded(agent.cwd)) === resolve(destination.cwd) && active(agent.status) && agent.id !== currentAgent);
  const branchProbe = invoke('git', ['-C', caller.repositoryRoot, 'show-ref', '--verify', '--quiet', `refs/heads/${expectedBranch}`], { allowFailure: true });
  const establishedBranch = branchProbe.status === 0;
  const checkpointProbe = establishedBranch ? invoke('git', ['-C', caller.repositoryRoot, 'rev-parse', expectedBranch], { allowFailure: true }) : { status: 1, stdout: '' };
  const publishedIdentity = establishedBranch ? null : resolvePublishedChangeCheckpoint({ repositoryRoot: caller.repositoryRoot, branch: expectedBranch });
  const checkpoint = expectedCheckpoint ?? (checkpointProbe.status === 0 ? checkpointProbe.stdout.trim() : publishedIdentity?.checkpoint ?? caller.checkpoint);
  const checkpointAvailable = (checkpointProbe.status === 0 && checkpointProbe.stdout.trim() === checkpoint) || publishedIdentity?.checkpoint === checkpoint;
  const cliVersionResult = invoke('paseo', ['--version'], { allowFailure: true });
  const compatibility = { cli: cliVersionResult.status === 0 ? cliVersionResult.stdout.trim() : undefined, daemon: undefined, client: value('--client'), clientVersion: value('--client-version') };
  const qualification = observePaseoCompatibility({ compatibility, provider, providerModel, availableProviders: publicEvidence.providers?.detail ?? [] });
  const published = git(caller.repositoryRoot, ['for-each-ref', '--format=%(refname)', '--contains', checkpoint, 'refs/remotes'], { allowFailure: true }).length > 0;
  const openspec = null;
  return {
    applicability, paseoActive: true, daemonEvidence: publicEvidence.daemon, providerEvidence: publicEvidence.providers, compatibility, compatibilityWarnings: qualification.warnings, capabilities: qualification.capabilities, provider, providerModel,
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
      ...matched.workspace,
      currentAgentId: currentAgent, activeAgentCount: destinationAgents.length, nested: destination ? isNestedPath(cwd, destination.cwd) : false,
    },
    inventory: { cwd, expectedBranch, expectedCheckpoint: checkpoint, project: project ?? null, workspaces: inspected, agents, daemon: { target: paseoTarget, rpcAvailable: publicEvidence.daemon?.available === true }, openspec, publication: { checkpoint, published }, providers: publicEvidence.providers?.detail ?? [], capabilityObservation: qualification },
  };
}

function applyDecision(input, decision) {
  if (!has('--apply')) return null;
  const archiveWorkspaceId = value('--archive-workspace');
  if (archiveWorkspaceId) {
    const directedWorkspaceId = value('--archive-directed-workspace');
    const guardFacts = Object.fromEntries(['integrated', 'published', 'clean', 'noRecovery', 'unoccupied', 'noSharedReference', 'noTerminal', 'noService', 'unlocked', 'noGitOperation'].map(name => [name, has('--archive-guards-passed')]));
    const archive = assessPaseoArchive({ ...guardFacts, workspaceId: archiveWorkspaceId, directedWorkspaceId, archiveDirected: Boolean(directedWorkspaceId) });
    if (decision.outcome === 'blocked' || archive.action !== 'archive') throw new Error('Paseo archive requires admitted state, fresh completion guards, and exact owner Direction for the named workspace');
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
  if (creates) {
    if (operation === 'checkout-branch' && !input.repository.establishedBranch) {
      git(input.repository.root, ['update-ref', `refs/heads/${input.repository.branch}`, requiredCheckpoint, '']);
    }
    const created = executePaseoOperation({ ...shared, operation, workspaceId }, (command, args) => json(command, args));
    workspaceId = created.workspaceId;
    const createdWorkspace = json('paseo', ['workspace', 'ls', '--json']).find(candidate => candidate.workspaceId === workspaceId);
    if (!createdWorkspace) throw new Error('Paseo create postcondition failed: the created workspace was not observed');
    verifyCreatedWorkspace(inspectCheckout(createdWorkspace.cwd), { branch: input.repository.branch, checkpoint: requiredCheckpoint });
  } else if (operation !== 'handoff') {
    throw new Error(`Unsupported Paseo workspace operation: ${operation}`);
  }
  const afterWorkspaces = json('paseo', ['workspace', 'ls', '--json']);
  const workspace = afterWorkspaces.find(candidate => candidate.workspaceId === workspaceId);
  if (!workspace) throw new Error('Paseo operation postcondition failed: destination workspace was not observed');
  const identity = inspectCheckout(workspace.cwd);
  if (identity.branch !== input.repository.branch || identity.checkpoint !== requiredCheckpoint || identity.dirty) throw new Error('Paseo operation postcondition failed: destination Git identity differs from the qualified target');
  const openspec = value('--change') ? json('openspec', ['status', '--change', value('--change'), '--json'], { cwd: workspace.cwd }) : null;
  return { operation, workspaceId, openspec, handoff: { cwd: workspace.cwd, branch: identity.branch, checkpoint: identity.checkpoint, nextAction: value('--phase') ?? 'execution', authority: value('--authority') ?? 'preserve the recorded governed authority', remainingDecisions: value('--remaining-decisions') ?? 'preserve all recorded unresolved owner decisions', prompt, command: `Start a fresh ${input.provider} session in ${workspace.cwd}`, continuationRequirements: ['rerun-paseo-admission', 'rerun-applicable-openspec-preflight'] }, verified: { workspaceId: workspace.workspaceId, cwd: workspace.cwd, branch: identity.branch, checkpoint: identity.checkpoint, clean: true, replacementAgentStarted: false } };
}

if (has('--probe')) {
  const probe = probePaseoApplicability({ env: process.env, cwd: process.cwd() });
  process.stdout.write(`${JSON.stringify({ contract: 'osgk-paseo-applicability-probe/v1', ...probe }, null, 2)}\n`);
  process.exit(0);
} else if (inputIndex < 0 && !has('--live')) {
  process.stderr.write('Usage: paseo-workspace-admission.mjs --input <json-file> | --live --host <host:port> --client <kind> --client-version <version> --provider <codex|pi> [--provider-model <id>] [--change <name>] [--branch <name>] [--checkpoint <sha>] [--intent read-only|change-mutation] [--apply --phase <phase> --base <ref> | --apply --archive-workspace <id> --archive-directed-workspace <id> --archive-guards-passed]\n');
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
