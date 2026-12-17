#!/usr/bin/env node
// Fast test selector for govkit.yaml check.command.
// On a change branch (diff against main), runs only affected tests + fast structural checks.
// On main (e.g. release) or with GOVKIT_FULL_TESTS=1, runs the full tests/govkit/*.test.mjs suite.
import {execFileSync, spawnSync} from 'node:child_process';
import {readdirSync} from 'node:fs';
import {basename, join} from 'node:path';

const ALL_TESTS = readdirSync('tests/govkit')
  .filter(f => f.endsWith('.test.mjs'))
  .sort()
  .map(f => join('tests/govkit', f));

const ALWAYS_FAST = [
  'tests/govkit/code-boundaries.test.mjs',
  'tests/govkit/text-limits.test.mjs',
].filter(f => ALL_TESTS.includes(f));

function gitLines(args) {
  try {
    return execFileSync('git', args, {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']})
      .split('\n').map(s => s.trim()).filter(Boolean);
  } catch { return []; }
}

function selectTests() {
  if (process.env.GOVKIT_FULL_TESTS === '1') return ALL_TESTS;
  const branch = gitLines(['rev-parse', '--abbrev-ref', 'HEAD'])[0] ?? '';
  if (branch === 'main' || branch === 'master') return ALL_TESTS;

  const changed = new Set([
    ...gitLines(['diff', '--name-only', 'main...HEAD']),
    ...gitLines(['diff', '--name-only']),
    ...gitLines(['diff', '--name-only', '--cached']),
  ]);
  if (changed.size === 0) return ALL_TESTS;

  const selected = new Set(ALWAYS_FAST);
  const stems = new Set();
  for (const file of changed) {
    if (file.startsWith('tests/govkit/') && file.endsWith('.test.mjs') && ALL_TESTS.includes(file)) {
      selected.add(file);
    }
    if (file.startsWith('govkit/bin/lib/') && file.endsWith('.mjs')) {
      const stem = basename(file, '.mjs').replace(/-core$/, '').replace(/-state$/, '');
      stems.add(stem);
    }
    if (file.startsWith('govkit/bin/') && !file.startsWith('govkit/bin/lib/') && file.endsWith('.mjs')) {
      stems.add(basename(file, '.mjs'));
    }
    if (file.startsWith('govkit/cards/') || file.startsWith('govkit/rules/') || file.startsWith('govkit/records/')) {
      stems.add('render');
      stems.add('action');
    }
  }

  for (const testFile of ALL_TESTS) {
    const name = basename(testFile, '.test.mjs');
    for (const stem of stems) {
      if (name === stem || name.startsWith(`${stem}-`) || name.includes(stem)) {
        selected.add(testFile);
      }
    }
  }

  return [...selected].sort();
}

const files = selectTests();
console.log(`run-affected: running ${files.length} of ${ALL_TESTS.length} test files`);
const r = spawnSync(
  process.execPath,
  [
    '--test',
    '--test-reporter=spec',
    '--test-reporter-destination=stdout',
    '--test-reporter=./govkit/examples/test-times.mjs',
    '--test-reporter-destination=stdout',
    ...files,
  ],
  {stdio: 'inherit'},
);
process.exit(r.status ?? 1);
