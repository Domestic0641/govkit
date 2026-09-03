#!/usr/bin/env node
import { resolve } from 'node:path';
import process from 'node:process';
import { buildReleaseBundle } from './osgk-release-bundle.mjs';

const [tag, output = `dist/osgk-${tag ?? 'candidate'}.tar.gz`] = process.argv.slice(2);
if (!/^v\d+\.\d+\.\d+$/u.test(tag ?? '')) {
  process.stderr.write('usage: ./osgk-release vMAJOR.MINOR.PATCH [output]\n');
  process.exitCode = 2;
} else {
  buildReleaseBundle(process.cwd(), resolve(output), { tag })
    .then(({ bundleSha256, manifestSha256, compatibilityCount }) => process.stdout.write(`${JSON.stringify({ status: 'candidate-built', tag, output: resolve(output), bundleSha256, manifestSha256, compatibilityCount, published: false }, null, 2)}\n`))
    .catch((error) => { process.stderr.write(`${error.code ?? error.message}\n`); process.exitCode = 1; });
}
