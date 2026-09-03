#!/usr/bin/env node
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { main } from './osgk-updater.mjs';
if (!process.argv.includes('--target')) process.argv.push('--target', resolve(dirname(fileURLToPath(import.meta.url)), '../..'));
main().catch((error) => { process.stderr.write(`${error.code ?? error.message}\n`); process.exitCode = 1; });
