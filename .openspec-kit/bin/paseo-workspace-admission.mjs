#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { decidePaseoWorkspaceAdmission } from '../lib/paseo-workspace-admission.mjs';

const inputIndex = process.argv.indexOf('--input');
const value = name => {
  const index = process.argv.indexOf(name);
  return index < 0 ? undefined : process.argv[index + 1];
};
const run = (command, args) => {
  const result = spawnSync(command, args, { encoding: 'utf8' });
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed: ${result.stderr.trim()}`);
  return result.stdout.trim();
};
const liveInput = () => {
  const cwd = process.cwd();
  const status = JSON.parse(run('paseo', ['status', '--json']));
  const projects = JSON.parse(run('paseo', ['project', 'ls', '--json']));
  const workspaces = JSON.parse(run('paseo', ['workspace', 'ls', '--json']));
  const agents = JSON.parse(run('paseo', ['ls', '--all', '--global', '--json']));
  const root = run('git', ['rev-parse', '--show-toplevel']);
  const commonDir = run('git', ['rev-parse', '--git-common-dir']);
  const branch = run('git', ['symbolic-ref', '--quiet', '--short', 'HEAD']);
  const checkpoint = run('git', ['rev-parse', 'HEAD']);
  const current = workspaces.filter(workspace => workspace.cwd === cwd);
  const repositoryIdentity = commonDir.endsWith('/.git') ? dirname(commonDir) : root;
  const project = projects.filter(candidate => resolve(candidate.path) === resolve(repositoryIdentity));
  const occupants = agents.filter(agent => agent.cwd?.replace(/^~/u, process.env.HOME ?? '') === cwd && !['closed', 'idle'].includes(agent.status));
  const change = value('--change');
  const openspec = change ? JSON.parse(run('openspec', ['status', '--change', change, '--json'])) : null;
  const published = run('git', ['for-each-ref', '--format=%(refname)', '--contains', checkpoint, 'refs/remotes']).length > 0;
  const gitOperation = ['MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'BISECT_LOG', 'rebase-merge', 'rebase-apply'].find(name => existsSync(resolve(commonDir, name))) ?? false;
  return {
    paseoActive: true,
    compatibility: { cli: status.cliVersion, daemon: status.daemonVersion, client: value('--client'), clientVersion: value('--client-version') },
    capabilities: { workspaceCreate: true, workspaceReuse: true, providerPlacement: true, ownerInteraction: true, archive: true, history: true },
    changeMutation: value('--intent') !== 'read-only',
    repository: { root, commonDir, branch, checkpoint, establishedBranch: true, checkpointAvailable: true, published, localCheckout: current.some(workspace => workspace.isolation === 'local'), dirty: run('git', ['status', '--porcelain=v1', '--untracked-files=all']) !== '', gitOperation },
    workspace: { matches: current.length === 1, matchCount: current.length, current: current.length === 1, ambiguous: current.length > 1, occupiedByOtherChange: occupants.length > 1, occupants: occupants.map(agent => agent.id) },
    inventory: { cwd, projects: project, workspaces, agents, daemon: status, openspec, publication: { checkpoint, published }, providers: status.providers },
  };
};

if (inputIndex < 0 && !process.argv.includes('--live')) {
  process.stderr.write('Usage: paseo-workspace-admission.mjs --input <json-file> | --live --client <kind> --client-version <version> [--change <name>] [--intent read-only|change-mutation]\n');
  process.exitCode = 2;
} else {
  try {
    const input = process.argv.includes('--live') ? liveInput() : JSON.parse(await readFile(process.argv[inputIndex + 1], 'utf8'));
    process.stdout.write(`${JSON.stringify({ contract: 'osgk-paseo-workspace-admission/v1', input, decision: decidePaseoWorkspaceAdmission(input) }, null, 2)}\n`);
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}
