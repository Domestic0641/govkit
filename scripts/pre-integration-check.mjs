#!/usr/bin/env node
// This repository's declared pre-integration check. It replaces the two
// Kit-specific commands that used to sit in Change Complete's merge re-checks:
// the full test suite and the generated-catalog check. It first installs the
// locked dev dependencies when node_modules is absent, as in a fresh --ref
// checkout. An existing node_modules is left alone; npm ci would delete it.
import {spawnSync} from 'node:child_process';
import {existsSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

function run(args) {
  const result = spawnSync(process.execPath, args, {cwd: root, stdio: 'inherit'});
  if (result.error) {
    console.error(`${result.error.code ?? 'start-failure'}: ${result.error.message}`);
    return 1;
  }
  return result.status ?? 1;
}

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
if (!existsSync(join(root, 'node_modules'))) {
  const install = spawnSync(npm, ['ci', '--no-audit', '--no-fund'], {cwd: root, stdio: 'inherit', shell: process.platform === 'win32'});
  if (install.error || install.status !== 0) {
    if (install.error) console.error(`${install.error.code ?? 'start-failure'}: ${install.error.message}`);
    console.error('pre-integration check: dependency install failed');
    process.exit(1);
  }
}

const tests = readdirSync(join(root, 'tests'))
  .filter((name) => name.endsWith('.test.mjs'))
  .sort()
  .map((name) => join('tests', name));

let failed = false;
if (run(['--test', ...tests]) !== 0) {
  failed = true;
  console.error('pre-integration check: the test suite failed');
}
if (run([join('.openspec-kit', 'bin', 'generate-agent-action-catalog.mjs'), '--check']) !== 0) {
  failed = true;
  console.error('pre-integration check: the generated catalog is stale');
}
process.exitCode = failed ? 1 : 0;
