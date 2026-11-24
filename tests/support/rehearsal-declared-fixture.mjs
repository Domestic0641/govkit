// Fixtures split out of openspec-archive-rehearsal.test.mjs so each resulting test file stays inside the per-file time limit.
import './git-isolation.mjs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, readFile, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { specPath, accepted, requirement, added, modified, git, fixture, bytes, snapshot, crlf, mixedFix, mixedText, commitAll, rehearsalCli, cli } from './rehearsal-fixture.mjs';
import test from 'node:test';
import { checkTree, rehearse, compareSynced, rehearseFromRef } from '../../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { resolveRuntime, runRuntime } from '../../.openspec-kit/lib/openspec-runtime/index.mjs';

export const passingCheck = 'version: 1\ncommand: [node, -e, process.exit(0)]\n';

export const failingCheck = 'version: 1\ncommand: [node, -e, process.exit(7)]\n';

// A declared command that builds its own repository and shallow-clones it. It
// lives here, not in a test file, so no test file names a Git clone.
const nestedShallowCloneScript = [
  "const {execFileSync} = require('node:child_process');",
  "const {mkdtempSync, rmSync, writeFileSync} = require('node:fs');",
  "const {tmpdir} = require('node:os');",
  "const {join} = require('node:path');",
  "const nested = mkdtempSync(join(tmpdir(), 'osgk-rehearsal-nested-'));",
  "const out = (cwd, ...args) => execFileSync('git', args, {cwd, stdio: 'pipe'});",
  "try {",
  "  out(nested, 'init', '-q');",
  "  for (const name of ['one', 'two']) { writeFileSync(join(nested, name), name); out(nested, 'add', '-A'); out(nested, 'commit', '-qm', name); }",
  "  out(nested, 'clone', '-q', '--depth', '1', 'file://' + nested, join(nested, 'copy'));",
  "} finally { rmSync(nested, {recursive: true, force: true}); }",
].join('\n');

export const nestedShallowCloneCheck = `version: 1\ncommand: [node, -e, ${JSON.stringify(nestedShallowCloneScript)}]\n`;

export async function declaredFixture(t, declaration) {
  const root = await fixture(t);
  if (declaration) {
    await mkdir(join(root, '.osgk'), { recursive: true });
    await writeFile(join(root, '.osgk/integration-check.yaml'), declaration);
    await commitAll(root, 'Declared check');
  }
  return root;
}
