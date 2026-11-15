#!/usr/bin/env node
// This repository's declared pre-integration check. It replaces the two
// Kit-specific commands that used to sit in Change Complete's merge re-checks:
// the full test suite and the generated-catalog check. It first installs the
// locked dev dependencies when node_modules is absent, as in a fresh --ref
// checkout. An existing node_modules is left alone; npm ci would delete it.
//
// Suite selection: when every path changed between the default branch's merge
// base and the checked tree (the index) is under SKIP_PREFIXES, only
// SKIP_MODE_TESTS run, because no other test reads those folders from the real
// repository. Anything else, and any uncertainty, runs the full suite. A test
// that starts reading a skip-list folder from the real repository must be
// added to SKIP_MODE_TESTS (or the folder removed from SKIP_PREFIXES).
//
// Tests run under the test rules (docs/testing.md, "Test rules") through
// scripts/test-rules.mjs; an unresolved ratchet base fails this check closed.
import {spawnSync} from 'node:child_process';
import {existsSync, readdirSync, realpathSync} from 'node:fs';
import {basename, dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {withoutPaused} from './paused-tests.mjs';
import {runTests} from './test-rules.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

const SKIP_PREFIXES = ['roadmaps/', 'improvements/', 'openspec/changes/', 'openspec-kit2/'];
const SKIP_MODE_TESTS = [
  'tests/roadmap-organization.test.mjs',
  'tests/improvement-organization.test.mjs',
];

function defaultGit(cwd, args) {
  const result = spawnSync('git', args, {cwd, encoding: 'utf8'});
  if (result.error || result.status !== 0) return null;
  return result.stdout.trim();
}

// Decide which tests the checked tree needs. The checked tree is the index:
// in place it holds the staged delivery, and in a --ref worktree it holds the
// merged tree even though HEAD stays at the ref. Any failure or doubt is full.
export function selectSuite({cwd = root, git = defaultGit} = {}) {
  const full = (reason, base = null) => ({mode: 'full', reason, base, paths: []});
  const originHead = git(cwd, ['symbolic-ref', '--short', 'refs/remotes/origin/HEAD']);
  if (!originHead?.startsWith('origin/')) return full('default branch unresolved');
  const defaultRef = `refs/heads/${originHead.slice('origin/'.length)}`;
  const base = git(cwd, ['merge-base', 'HEAD', defaultRef]);
  const tree = git(cwd, ['write-tree']);
  if (!base || !tree) return full('git step failed');
  const out = git(cwd, ['diff', '--name-only', '--no-renames', base, tree]);
  if (out === null) return full('git step failed', base);
  const paths = out.split('\n').filter(Boolean);
  if (!paths.length) return full('no changed paths', base);
  const outside = paths.find((path) => !SKIP_PREFIXES.some((prefix) => path.startsWith(prefix)));
  if (outside) return full(`${outside} is outside the untested paths`, base);
  const overlay = paths.find((path) => basename(path) === 'model-roles.yaml');
  if (overlay) return full(`${overlay} changes kit behaviour`, base);
  return {mode: 'skip', reason: 'only untested paths changed', base, paths};
}

function run(args) {
  const result = spawnSync(process.execPath, args, {cwd: root, stdio: 'inherit'});
  if (result.error) {
    console.error(`${result.error.code ?? 'start-failure'}: ${result.error.message}`);
    return 1;
  }
  return result.status ?? 1;
}

async function main() {
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  if (!existsSync(join(root, 'node_modules'))) {
    const install = spawnSync(npm, ['ci', '--no-audit', '--no-fund'], {cwd: root, stdio: 'inherit', shell: process.platform === 'win32'});
    if (install.error || install.status !== 0) {
      if (install.error) console.error(`${install.error.code ?? 'start-failure'}: ${install.error.message}`);
      console.error('pre-integration check: dependency install failed');
      process.exit(1);
    }
  }

  const selection = selectSuite();
  if (selection.mode === 'skip') {
    console.log(`pre-integration check: suite skipped: ${selection.reason}`);
    for (const path of selection.paths) console.log(`  ${path}`);
  } else {
    console.log(`pre-integration check: full suite (${selection.reason})`);
  }

  const tests = selection.mode === 'skip'
    ? SKIP_MODE_TESTS
    : withoutPaused(readdirSync(join(root, 'tests'))
      .filter((name) => name.endsWith('.test.mjs'))
      .sort()
      .map((name) => `tests/${name}`));

  let failed = false;
  if (await runTests({files: tests, failOnUnresolvedBase: true}) !== 0) {
    failed = true;
    console.error('pre-integration check: the test suite failed');
  }
  if (run([join('.openspec-kit', 'bin', 'generate-agent-action-catalog.mjs'), '--check']) !== 0) {
    failed = true;
    console.error('pre-integration check: the generated catalog is stale');
  }
  console.log(`pre-integration check: mode=${selection.mode} base=${selection.base ?? 'none'} (${selection.reason})`);
  process.exitCode = failed ? 1 : 0;
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) await main();
