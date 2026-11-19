#!/usr/bin/env node
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {exitCodeForStatus, runCheck} from '../lib/integration-check.mjs';

export const INTEGRATION_CHECK_USAGE = 'Usage: ./osgk integration-check run [--ref <commit>] [--declaration-from <commit>] [--practice <rehearsal-json>] [--json]';

export function parseRunArgs(args) {
  const options = {ref: undefined, declarationFrom: undefined, practice: undefined, json: false};
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === '--json') options.json = true;
    else if (arg === '--ref' || arg === '--declaration-from' || arg === '--practice') {
      const value = args[index + 1];
      if (value === undefined || value.startsWith('--')) throw new Error(`missing-value:${arg}`);
      if (arg === '--ref') options.ref = value;
      else if (arg === '--practice') options.practice = value;
      else options.declarationFrom = value;
      index += 1;
    } else throw new Error(`unknown-argument:${arg}`);
  }
  if (options.declarationFrom !== undefined && options.ref === undefined) throw new Error('declaration-from-requires-ref');
  if (options.practice !== undefined && options.ref === undefined) throw new Error('practice-requires-ref');
  return options;
}

function printRecord(record, json) {
  if (json) {
    process.stdout.write(`${JSON.stringify(record, null, 2)}\n`);
    return;
  }
  if (record.status === 'reused') process.stdout.write(`pre-integration check: reused from ${record.reusedFrom}\n`);
  else process.stdout.write(`pre-integration check: ${record.status}\n`);
  if (record.treeId) process.stdout.write(`tree: ${record.treeId}\n`);
  if (record.declarationDigest) process.stdout.write(`declaration: ${record.declarationDigest}\n`);
  if (record.command.length) process.stdout.write(`command: ${JSON.stringify(record.command)}\n`);
  if (record.exitCode !== null) process.stdout.write(`exit: ${record.exitCode}\n`);
  if (record.durationMs !== null) process.stdout.write(`duration: ${record.durationMs}ms\n`);
  if (record.lockWaitSeconds > 0) process.stdout.write(`lock wait: ${record.lockWaitSeconds} s\n`);
  if (record.reason) process.stdout.write(`reason: ${record.reason}\n`);
  if (record.reuse && !record.reuse.applied) process.stdout.write(`reuse: not applied (${record.reuse.reason})\n`);
  if (record.outputTail) process.stdout.write(`output tail:\n${record.outputTail}\n`);
}

export async function runIntegrationCheckCli(args, root) {
  if (args.length === 1 && args[0] === '--help') {
    process.stdout.write(`${INTEGRATION_CHECK_USAGE}\n`);
    return null;
  }
  const [operation, ...rest] = args;
  if (operation !== 'run') throw new Error(`unknown-operation:${operation ?? '(none)'}`);
  const options = parseRunArgs(rest);
  const record = await runCheck({root, ref: options.ref, declarationFrom: options.declarationFrom, practice: options.practice});
  printRecord(record, options.json);
  process.exitCode = exitCodeForStatus(record.status);
  return record;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(import.meta.url), '../../..');
  try {
    await runIntegrationCheckCli(process.argv.slice(2), root);
  } catch (error) {
    process.stderr.write(`integration-check-unavailable: ${error.message}. Run ./osgk integration-check run --help.\n`);
    process.exitCode = 1;
  }
}
