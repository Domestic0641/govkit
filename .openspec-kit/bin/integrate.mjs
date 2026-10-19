#!/usr/bin/env node
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {INTEGRATE_HELP, INTEGRATE_PATHS_HELP, integrationPaths, parseIntegrationArgs, integrationResult, integrate} from '../lib/integrate.mjs';

export function runIntegrationPathsCli(args, root) {
  if (args.length === 1 && args[0] === '--help') { process.stdout.write(INTEGRATE_PATHS_HELP); return; }
  const result = integrationPaths(args, root);
  process.stdout.write(args.includes('--json') ? JSON.stringify(result, null, 2) + '\n' : `${result.status}: ${result.reason ?? result.paths.join('\n')}\n`);
  if (result.status !== 'ok') process.exitCode = 1;
  return result;
}
export async function runIntegrationCli(args, root) {
  if (args.length === 1 && args[0] === '--help') { process.stdout.write(INTEGRATE_HELP); return; }
  let result;
  try { result = await integrate(parseIntegrationArgs(args, root)); }
  catch (error) { result = integrationResult({}, error.message); }
  if (args.includes('--json')) process.stdout.write(JSON.stringify({result}, null, 2) + '\n');
  else process.stdout.write(`${result.status}: ${result.reason ?? result.mergeTip ?? result.approvedTip}\n${result.recoverableWorktree ? `Recovery worktree: ${result.recoverableWorktree}\n` : ''}`);
  if (['stopped','partial'].includes(result.status)) process.exitCode = 1;
  return result;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === 'integrate-paths') runIntegrationPathsCli(process.argv.slice(3), process.cwd());
  else await runIntegrationCli(process.argv.slice(2), process.cwd());
}
