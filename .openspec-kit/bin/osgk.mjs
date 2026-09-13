#!/usr/bin/env node
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { main } from './osgk-updater.mjs';
import { run as confirmFrame } from './governance-confirm-frame.mjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
if (process.argv[2] === 'governance.confirm-frame') {
  confirmFrame(process.argv.slice(3), root).then((result) => process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)).catch((error) => { process.stderr.write(`${JSON.stringify({ status: 'failed', code: error.code ?? error.message })}\n`); process.exitCode = 1; });
} else {
  if (!process.argv.includes('--target')) process.argv.push('--target', root);
  main().catch((error) => { process.stderr.write(`${error.code ?? error.message}\n`); process.exitCode = 1; });
}
