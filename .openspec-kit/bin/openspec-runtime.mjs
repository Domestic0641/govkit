#!/usr/bin/env node
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveRuntime, projectRoot, runRuntime, refuse } from '../lib/openspec-runtime/index.mjs';
import { prepareRuntime } from '../lib/openspec-runtime/prepare.mjs';
export async function main(values = process.argv.slice(2)) {
  const [operation, ...args] = values;
  if (operation === 'exec') {
    if (args.shift() !== '--') refuse('runtime_arguments_invalid', 'exec -- <OpenSpec argv> required');
    const runtime = resolveRuntime();
    if (!runtime) refuse('runtime_explicit_shared_contract_required', process.cwd());
    const result = runRuntime(runtime, args, { stdio: 'inherit' });
    if (result.error) throw result.error;
    process.exitCode = result.status ?? 1;
    return;
  }
  if (operation === 'prepare') {
    const approved = args.includes('--approve');
    const position = args.indexOf('--incoming-root');
    const contractRoot = position < 0 ? projectRoot() : resolve(args[position + 1] || '');
    if ((position >= 0 && !args[position + 1]) || args.some((arg, index) => arg !== '--approve' && arg !== '--incoming-root' && !(position >= 0 && index === position + 1))) refuse('runtime_arguments_invalid', 'prepare [--incoming-root <verified bundle root>] --approve');
    console.log(JSON.stringify(await prepareRuntime({ contractRoot, approved }), null, 2));
    return;
  }
  refuse('runtime_arguments_invalid', 'prepare or exec required');
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { await main(); } catch (error) { console.error(JSON.stringify({ status: 'blocked', code: error.code || 'runtime_error', message: error.message })); process.exitCode = 1; }
}
