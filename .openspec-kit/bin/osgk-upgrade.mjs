#!/usr/bin/env node
import { realpath } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline/promises';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { publicFailureDiagnostic, renderFailureDiagnostic, renderResult } from './osgk.mjs';
import { createGitHubReadAdapter, runSourceFreeSetup } from './private-release-acquisition.mjs';

export async function resolveInstalledTarget(launcherPath = fileURLToPath(import.meta.url)) {
  const launcher = await realpath(launcherPath);
  const candidate = resolve(dirname(launcher), '../..');
  const result = structuralGitRoot(candidate);
  if (await realpath(result) !== await realpath(candidate)) throw Object.assign(new Error('installed-launcher-root-unbound'), { code: 'installed-launcher-root-unbound' });
  return candidate;
}
function structuralGitRoot(candidate) {
  const result = spawnSync('git', ['-C', candidate, 'rev-parse', '--show-toplevel'], { encoding: 'utf8', env: { PATH: process.env.PATH, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' } });
  if (result.status !== 0 || !result.stdout.trim()) throw Object.assign(new Error('installed-launcher-root-unbound'), { code: 'installed-launcher-root-unbound' });
  return result.stdout.trim();
}
async function main() {
  if (process.argv.length !== 2) throw Object.assign(new Error('usage'), { code: 'usage' });
  const target = await resolveInstalledTarget(); const reader = createInterface({ input: process.stdin, output: process.stdout });
  const interaction = { isTTY: process.stdin.isTTY === true && process.stdout.isTTY === true, async approve() { if (!this.isTTY) return null; return (await reader.question('Approval: ')).trim(); } };
  const adapter = createGitHubReadAdapter({ authentication: { attended: interaction.isTTY, confirmLogin: async (host) => interaction.isTTY ? (await reader.question(`GitHub CLI has no login for ${host}. Sign in now? [yes/no]: `)).trim() : 'no' } });
  try { const result = await runSourceFreeSetup({ target, adapter, interaction }); process.stdout.write(`${renderResult(result)}\nTechnical details (JSON):\n${JSON.stringify(result, null, 2)}\n`); }
  finally { reader.close(); }
}
const invoked = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (invoked) main().catch((error) => { const diagnostic = publicFailureDiagnostic(error); process.stderr.write(`${renderFailureDiagnostic(diagnostic)}\nRun the canonical external bootstrap when this launcher is not inside one Git repository.\nTechnical details (JSON):\n${JSON.stringify(diagnostic)}\n`); process.exitCode = 1; });
