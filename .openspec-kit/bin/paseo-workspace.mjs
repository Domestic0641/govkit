#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { basename, resolve } from 'node:path';
import {
  inspectGitCheckout, inspectRegisteredWorktrees, parseWorkspaceInventory,
  provisionWorkspace, renderManualCommand, resolvePaseoLauncher, workspaceCreateArgs,
} from '../lib/governed-workspace.mjs';

const value = name => { const index = process.argv.indexOf(name); return index < 0 ? null : process.argv[index + 1]; };
const change = value('--change');
const projectId = value('--project');
const currentCheckout = inspectGitCheckout(process.cwd());
const repository = resolve(value('--repository') ?? currentCheckout?.repositoryRoot ?? process.cwd());
const branch = value('--branch') ?? (change ? `change/${change}` : null);
const checkpoint = value('--checkpoint');
const title = value('--title') ?? branch;
const slug = value('--worktree-slug') ?? (change ?? (branch ? basename(branch) : null));
const launcher = resolvePaseoLauncher();

const run = args => {
  if (!launcher.executable) return { status: null, error: launcher.error };
  const commandScript = launcher.invocation === 'cmd';
  const command = commandScript ? (process.env.ComSpec ?? process.env.COMSPEC ?? 'cmd.exe') : launcher.executable;
  const commandArgs = commandScript ? ['/d', '/s', '/v:off', '/c', `""${launcher.executable}" ${args.map(item => `"${item.replaceAll('"', '""')}"`).join(' ')}"`] : args;
  return spawnSync(command, commandArgs, { encoding: 'utf8', windowsVerbatimArguments: commandScript });
};

try {
  if (!branch || !checkpoint || !projectId) throw new Error('Usage: paseo-workspace.mjs --change <name> --project <id> --checkpoint <sha> [--repository <path>]');
  const args = workspaceCreateArgs({ projectId, repository, branch, slug, title });
  const readState = async () => {
    const listed = run(['workspace', 'ls', '--json']);
    if (listed.status !== 0) throw new Error(listed.error ?? listed.stderr?.trim() ?? 'Paseo workspace inventory failed');
    return { inventory: parseWorkspaceInventory(listed.stdout), worktrees: inspectRegisteredWorktrees(repository) };
  };
  const before = await readState();
  const checkout = inspectGitCheckout(repository);
  const request = { repositoryRoot: checkout?.repositoryRoot ?? repository, branch, checkpoint };
  const manualCommand = launcher.executable ? renderManualCommand({ launcher, args }) : null;
  const result = process.argv.includes('--apply') && launcher.executable
    ? await provisionWorkspace({ readState, create: async () => {
      const created = run(args);
      if (created.status !== 0) throw new Error(created.stderr?.trim() || 'Paseo workspace create failed');
      try { return JSON.parse(created.stdout); } catch { throw new Error('Paseo workspace create returned malformed JSON'); }
    }, request })
    : { ...((await import('../lib/governed-workspace.mjs')).reconcileProvisioning({ ...before, ...request })), createAttempts: 0 };
  process.stdout.write(`${JSON.stringify({ contract: 'osgk-paseo-workspace/v1', branch, checkpoint, title, slug, launcher, manual: { command: manualCommand, eligible: result.manualEligible === true }, result, expectedPostconditions: { branch, checkpoint, title } }, null, 2)}\n`);
} catch (error) {
  process.stderr.write(`${JSON.stringify({ contract: 'osgk-paseo-workspace/v1', error: error.message, branch, checkpoint }, null, 2)}\n`);
  process.exitCode = 1;
}
