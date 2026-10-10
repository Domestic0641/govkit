#!/usr/bin/env node
import { resolveRuntime, runRuntime } from '../lib/openspec-runtime/index.mjs';
import { resolveExecutable, run } from './openspec-preflight.mjs';
try {
  const runtime = resolveRuntime();
  let result;
  if (runtime) result = runRuntime(runtime, process.argv.slice(2), { stdio: 'inherit' });
  else {
    // Known legacy contract only; never reached for malformed/new metadata.
    const executable = await resolveExecutable('openspec');
    result = run(executable, process.argv.slice(2), false, { cwd: process.cwd() });
    if (result.stdout) process.stdout.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
  }
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} catch (error) { console.error(`${error.code || 'runtime_error'}: ${error.message}`); process.exitCode = 1; }
