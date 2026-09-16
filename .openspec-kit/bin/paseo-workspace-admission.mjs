#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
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
  const workspaces = JSON.parse(run('paseo', ['workspace', 'ls', '--json']));
  const branch = run('git', ['symbolic-ref', '--quiet', '--short', 'HEAD']);
  const checkpoint = run('git', ['rev-parse', 'HEAD']);
  const current = workspaces.filter(workspace => workspace.cwd === cwd);
  return {
    paseoActive: true,
    compatibility: { cli: status.cliVersion, daemon: status.daemonVersion, client: value('--client'), clientVersion: value('--client-version') },
    capabilities: { workspaceCreate: true, providerPlacement: true, ownerInteraction: true, archive: true, history: true },
    repository: { branch, checkpoint, establishedBranch: true, dirty: run('git', ['status', '--porcelain=v1', '--untracked-files=all']) !== '', gitOperation: false },
    workspace: { matches: current.length === 1, current: current.length === 1, ambiguous: current.length > 1 },
    inventory: { cwd, workspaces, daemon: status },
  };
};

if (inputIndex < 0 && !process.argv.includes('--live')) {
  process.stderr.write('Usage: paseo-workspace-admission.mjs --input <json-file> | --live --client <kind> --client-version <version>\n');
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
