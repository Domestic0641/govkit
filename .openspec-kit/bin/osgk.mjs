#!/usr/bin/env node
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { main, updaterFailureResult } from './osgk-updater.mjs';
import { main as runtimeMain } from './openspec-runtime.mjs';
import { run as confirmFrame } from './governance-confirm-frame.mjs';
import {runTools} from './agent-action-tools.mjs';
import {runCreationCheck} from './target-creation-check.mjs';
import { actionRegistry, dispatchAction, writeAgentCliSuccess, writeActionCliFailure, writeCliSuccess } from '../lib/agent-action-runtime/interfaces.mjs';
import {runCleanupCli} from './branch-cleanup.mjs';
import {runIntegrationCli, runIntegrationPathsCli} from './integrate.mjs';
import {runIntegrationCheckCli} from './integration-check.mjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const actionHandlers = new Map([['governance.confirm-frame', (args) => confirmFrame(args, root)]]);
if (process.argv[2] === 'branch-cleanup') {
  await runCleanupCli(process.argv.slice(3), root);
} else if (process.argv[2] === 'integrate-paths') {
  runIntegrationPathsCli(process.argv.slice(3), root);
} else if (process.argv[2] === 'integration-check') {
  try { await runIntegrationCheckCli(process.argv.slice(3), root); } catch (error) { process.stderr.write(`integration-check-unavailable: ${error.message}. Run ./osgk integration-check run --help.\n`); process.exitCode = 1; }
} else if (process.argv[2] === 'integrate') {
  await runIntegrationCli(process.argv.slice(3), root);
} else if (process.argv[2] === 'target-creation-check') {
  try {
    const result = await runCreationCheck(process.argv.slice(3), root);
    if (process.argv.includes('--json') && result.observation) writeCliSuccess(result.observation);
    else writeAgentCliSuccess(result);
    if (result.observation && result.observation.status !== 'clear') process.exitCode = 1;
  } catch (error) { const code = ['creation-input-invalid','creation-option-invalid','creation-value-missing','previous-evidence-too-large'].includes(error.code ?? error.message) ? (error.code ?? error.message) : 'creation-check-unavailable'; process.stderr.write(`${code}: use ./osgk target-creation-check --help; stop dependent creation.\n`); process.exitCode = 1; }
} else if (process.argv[2] === 'runtime') {
  try { await runtimeMain(process.argv.slice(3)); } catch (error) { process.stderr.write(`${error.code ?? 'runtime_error'}: ${error.message}\n`); process.exitCode = 1; }
} else if (actionHandlers.has(process.argv[2])) {
  dispatchAction(process.argv.slice(2), actionRegistry, actionHandlers, root).then((result) => process.argv.includes('--json') ? writeCliSuccess(result) : writeAgentCliSuccess(result)).catch(async (error) => { await writeActionCliFailure(error, root, process.argv[2]); process.exitCode = 1; });
} else if (['actions','presentation'].includes(process.argv[2])) {
  runTools(process.argv[2],process.argv.slice(3),root).then(result=>process.argv.includes('--json')?writeCliSuccess(result):writeAgentCliSuccess(result)).catch(async error=>{await writeActionCliFailure(error,root,'governance.confirm-frame');process.exitCode=1;});
} else {
  if (!process.argv.includes('--target')) process.argv.push('--target', root);
  main().catch((error) => { process.stderr.write(['incoming-runtime-unavailable', 'incoming-legacy-runtime-unavailable'].includes(error.code) || error.worktree || error.branch ? `${JSON.stringify(updaterFailureResult(error), null, 2)}\n` : `${error.code ?? error.message}\n`); process.exitCode = 1; });
}
