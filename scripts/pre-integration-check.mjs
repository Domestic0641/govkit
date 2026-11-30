#!/usr/bin/env node
// This repository's declared pre-integration check (.osgk/integration-check.yaml). It runs this repository's tests under the test rules
// (docs/testing.md), then the kit's own checks by path (`node .openspec-kit/bin/...`, never through `./osgk`, so the kit under test is
// the one that runs): `check-all.mjs`, and `agents-block check --entry-files`. It stops at the first failing part.
//
// Suite selection: when every path changed between the default branch's merge base and the checked tree (the index) is under
// SKIP_PREFIXES, only SKIP_MODE_TESTS run, plus the kit's `records` checks, because those folders hold records the kit reads but no other
// test reads them from the real repository. The kit folder is not in that list: a change to `.openspec-kit/` always runs everything.
// Anything else, and any uncertainty, runs the full suite and every kit check. A test that starts reading a skip-list folder from the
// real repository must be added to SKIP_MODE_TESTS (or the folder removed from SKIP_PREFIXES).
//
// Tests run under the test rules through scripts/test-rules.mjs; an unresolved ratchet base fails this check closed. No dependency is
// installed: the repository needs none.
import {spawn, spawnSync} from 'node:child_process';
import {readdirSync, realpathSync} from 'node:fs';
import {basename, dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {runTests} from './test-rules.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

const SKIP_PREFIXES = ['roadmaps/', 'improvements/', 'openspec/changes/'];
const SKIP_MODE_TESTS = [
  'tests/roadmap-organization.test.mjs',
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

// Asynchronous on purpose: the test runner's host-lock holder is closed by the event loop after the runner returns, and a synchronous
// child here would block the loop for the whole run, so the kit's own check (which takes the same lock) would wait for it for good.
function run(args) {
  return new Promise((resolveRun) => {
    const child = spawn(process.execPath, args, {cwd: root, stdio: 'inherit'});
    child.on('error', (error) => {
      console.error(`${error.code ?? 'start-failure'}: ${error.message}`);
      resolveRun(1);
    });
    child.on('close', (status) => resolveRun(status ?? 1));
  });
}

async function main() {
  const selection = selectSuite();
  if (selection.mode === 'skip') {
    console.log(`pre-integration check: suite skipped: ${selection.reason}`);
    for (const path of selection.paths) console.log(`  ${path}`);
  } else {
    console.log(`pre-integration check: full suite (${selection.reason})`);
  }

  const tests = selection.mode === 'skip'
    ? SKIP_MODE_TESTS
    : readdirSync(join(root, 'tests'))
      .filter((name) => name.endsWith('.test.mjs'))
      .sort()
      .map((name) => `tests/${name}`);

  // Stop at the first failing part: a failed static check or test run starts nothing more, so the runner's failure lines and its
  // log path stay among the last lines, inside the 40 lines and 4,000 characters the kit's integration check keeps.
  const kit = join('.openspec-kit', 'bin');
  const parts = [
    ['the test suite failed', () => runTests({files: tests, failOnUnresolvedBase: true})],
    ['the kit checks failed', () => run([join(kit, 'check-all.mjs'), ...(selection.mode === 'skip' ? ['records'] : [])])],
    ['the entry files differ from the default branch', () => run([join(kit, 'osgk.mjs'), 'agents-block', 'check', '--entry-files'])],
  ];
  for (const [message, part] of parts) {
    if (await part() !== 0) {
      console.error(`pre-integration check: ${message}; nothing more was run`);
      process.exitCode = 1;
      return;
    }
  }
  console.log(`pre-integration check: mode=${selection.mode} base=${selection.base ?? 'none'} (${selection.reason})`);
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) await main();
