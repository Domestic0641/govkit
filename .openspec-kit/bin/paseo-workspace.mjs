#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import {
  evaluateGitPlacement, inspectGitCheckout, inspectRegisteredWorktrees, parseWorkspaceInventory,
  inspectPaseoComparison, inspectPaseoCreationState, provisionWorkspace, renderManualCommand, resolvePaseoLauncher, workspaceCreateArgs, parseProjectInventory, resolveProjectWorkspace, resolveOrCreateProject, validateBranchPrefix,
} from '../lib/governed-workspace.mjs';
import { piTrustCoverage } from '../lib/pi-trust.mjs';

const value = name => { const index = process.argv.indexOf(name); return index < 0 ? null : process.argv[index + 1]; };
const change = value('--change');
const currentCheckout = inspectGitCheckout(process.cwd());
const repository = resolve(value('--repository') ?? currentCheckout?.repositoryRoot ?? process.cwd());
let branchPrefix = 'change';
let prefixError = null;
try { if (process.argv.includes('--branch-prefix')) branchPrefix = validateBranchPrefix(value('--branch-prefix')); } catch (error) { prefixError = error; }
const branch = value('--branch') ?? (change ? `${branchPrefix}/${change}` : null);
const checkpoint = value('--checkpoint');
const title = value('--title') ?? branch;
const slug = value('--worktree-slug') ?? (change ?? (branch ? basename(branch) : null));
const verifySession = process.argv.includes('--verify-session');
const launcher = verifySession || prefixError ? { executable: null, source: 'not-consulted', invocation: null } : resolvePaseoLauncher();

const run = args => {
  if (!launcher.executable) return { status: null, error: launcher.error };
  const commandScript = launcher.invocation === 'cmd';
  const command = commandScript ? (process.env.ComSpec ?? process.env.COMSPEC ?? 'cmd.exe') : launcher.executable;
  const commandArgs = commandScript ? ['/d', '/s', '/v:off', '/c', `""${launcher.executable}" ${args.map(item => `"${item.replaceAll('"', '""')}"`).join(' ')}"`] : args;
  return spawnSync(command, commandArgs, { encoding: 'utf8', windowsVerbatimArguments: commandScript });
};

let creationState;
try {
  if (prefixError) throw prefixError;
  if (!change || !branch || !checkpoint) throw new Error('Usage: paseo-workspace.mjs --change <name> --checkpoint <sha> [--repository <path>] [--branch-prefix <segment>]');
  if (title !== branch) throw new Error(`--title must equal the branch ${branch}; the launch identity check requires it`);
  const apply = process.argv.includes('--apply');
  if (verifySession) {
    if (apply) throw new Error('--verify-session is read-only');
    const worktrees = inspectRegisteredWorktrees(repository);
    const placement = evaluateGitPlacement({ checkout: currentCheckout, worktrees, branch, checkpoint });
    const canonical = value => { try { return realpathSync.native(value); } catch { return resolve(value); } };
    const hostedCwd = process.env.PASEO_AGENT_CWD;
    const result = placement.outcome === 'placed-here' && hostedCwd && canonical(hostedCwd) === canonical(currentCheckout.root)
      ? { status: 'ready-for-scaffold', placement, hostedCwd: canonical(hostedCwd) }
      : { status: 'blocked', reason: placement.outcome !== 'placed-here' ? placement.reason : 'hosted-session-cwd-mismatch', placement, hostedCwd: hostedCwd ? canonical(hostedCwd) : null };
    result.piTrust = await piTrustCoverage(currentCheckout.root);
    process.stdout.write(`${JSON.stringify({ contract: 'osgk-paseo-workspace/v1', mode: 'verify-session', branch, checkpoint, result }, null, 2)}\n`);
    process.exitCode = result.status === 'ready-for-scaffold' ? 0 : 1;
  } else {
  creationState = inspectPaseoCreationState({ repositoryRoot: repository, change, branch, checkpoint, branchPrefix });
  if (creationState.branchCheckpoint && creationState.branchCheckpoint !== checkpoint) throw new Error(`Canonical branch checkpoint mismatch: expected ${checkpoint}, found ${creationState.branchCheckpoint}`);
  const initialWorktrees = inspectRegisteredWorktrees(repository);
  const branchTrees = initialWorktrees.filter(item => item.branch === branch);
  if (branchTrees.length > 1) throw new Error('Canonical branch worktree is ambiguous');
  const route = !creationState.branchCheckpoint ? 'branch-off' : branchTrees.length === 0 ? 'checkout-branch' : 'occupied';
  const readProjects = async () => {
    const listed = run(['project', 'ls', '--json']);
    if (listed.status !== 0) throw new Error('Paseo project inventory failed');
    return listed.stdout;
  };
  // Reject duplicate target records before even a missing-project create.
  if (branchTrees.length === 1) {
    const listed = run(['workspace', 'ls', '--json']);
    if (listed.status !== 0) throw new Error('Paseo workspace inventory failed');
    const canonical = path => { try { return realpathSync.native(path); } catch { return resolve(path); } };
    const matches = parseWorkspaceInventory(listed.stdout).filter(item => canonical(item.cwd) === canonical(branchTrees[0].cwd));
    if (matches.length > 1) throw new Error(JSON.stringify({ status: 'conflict', reason: 'duplicate-workspaces', workspaces: matches }));
  }
  const projectResolution = await resolveOrCreateProject({ readProjects, repositoryRoot: repository, apply,
    createProject: async path => {
      const created = run(['project', 'create', path, '--json']);
      if (created.status !== 0) throw new Error('Paseo project create failed');
      return JSON.parse(created.stdout);
    },
  });
  if (projectResolution.status !== 'ready') throw new Error(JSON.stringify(projectResolution));
  const project = projectResolution.project;
  const args = route === 'occupied' ? null : workspaceCreateArgs({ route, repository, branch, baseRef: creationState.defaultRef, slug, title, project: project.projectId });
  const readState = async () => {
    const listed = run(['workspace', 'ls', '--json']);
    if (listed.status !== 0) throw new Error(listed.error ?? listed.stderr?.trim() ?? 'Paseo workspace inventory failed');
    const inventory = parseWorkspaceInventory(listed.stdout);
    const worktrees = inspectRegisteredWorktrees(repository);
    const freshCreationState = inspectPaseoCreationState({ repositoryRoot: repository, change, branch, checkpoint, branchPrefix });
    const branchTree = worktrees.find(item => item.branch === branch);
    const resolved = resolveProjectWorkspace({ projects: parseProjectInventory(await readProjects()), inventory,
      repositoryRoot: repository, worktreeRoot: branchTree?.cwd });
    if (resolved.status === 'conflict' || resolved.project?.projectId !== project.projectId) {
      throw new Error(JSON.stringify(resolved));
    }
    const comparison = route === 'branch-off' && branchTree ? inspectPaseoComparison(branchTree.cwd) : null;
    return { inventory, worktrees, ...freshCreationState, comparison };
  };
  const before = await readState();
  const checkout = inspectGitCheckout(repository);
  const request = { repositoryRoot: checkout?.repositoryRoot ?? repository, branch, checkpoint, title, slug, route, baseRef: creationState.defaultRef, baseName: creationState.defaultBranch };
  const manualCommand = launcher.executable && args ? renderManualCommand({ launcher, args }) : null;
  const result = apply && launcher.executable
    ? await provisionWorkspace({ readState, create: async () => {
      if (!args) throw new Error('An occupied checkout without an exact workspace cannot be provisioned through Paseo');
      if (route === 'branch-off' && !creationState.defaultRef) throw new Error('Qualified local default ref is unavailable');
      const created = run(args);
      if (created.status !== 0) {
        const error = new Error(created.error?.message ?? (created.stderr?.trim() || 'Paseo workspace create failed'));
        error.beforeLaunch = Boolean(created.error) && created.status === null;
        throw error;
      }
      try { return JSON.parse(created.stdout); } catch { throw new Error('Paseo workspace create returned malformed JSON'); }
    }, request })
    : { ...((await import('../lib/governed-workspace.mjs')).reconcileProvisioning({ ...before, ...request })), createAttempts: 0 };
  if (result.worktree?.cwd) result.piTrust = await piTrustCoverage(result.worktree.cwd);
  process.stdout.write(`${JSON.stringify({ contract: 'osgk-paseo-workspace/v1', branch, checkpoint, title, slug, route, creationState, projectResolution, launcher, manual: { command: manualCommand, eligible: result.manualEligible === true }, result, expectedPostconditions: { branch, checkpoint, title, comparison: route === 'branch-off' ? { baseRef: creationState.defaultRef, baseName: creationState.defaultBranch } : { required: false, limitation: 'Paseo comparison may omit committed changes; inspect exact history with Git.' } } }, null, 2)}\n`);
  }
} catch (error) {
  process.stderr.write(`${JSON.stringify({ contract: 'osgk-paseo-workspace/v1', error: error.message, branch, checkpoint, creationState }, null, 2)}\n`);
  process.exitCode = 1;
}
