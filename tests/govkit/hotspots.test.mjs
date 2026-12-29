// Planned contracts for the hotspot ranking core and its CLI wiring.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseNumstat, rankHotspots, formatHotspots, isCodePath} from '../../govkit/bin/lib/hotspots-core.mjs';

test('hotspots-core: isCodePath excludes plans/, Markdown files and lock files and keeps other paths', () => {
  assert.equal(isCodePath('plans/p/ledger.md'), false);
  assert.equal(isCodePath('plans/p/notes.txt'), false);
  assert.equal(isCodePath('README.md'), false);
  assert.equal(isCodePath('docs/guide.md'), false);
  for (const lock of ['package-lock.json', 'sub/package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', 'bun.lock', 'uv.lock', 'Cargo.lock', 'Gemfile.lock', 'poetry.lock', 'composer.lock', 'go.sum']) assert.equal(isCodePath(lock), false, lock);
  assert.equal(isCodePath('src/a.js'), true);
  assert.equal(isCodePath('tests/plans.test.mjs'), true);
  assert.equal(isCodePath('lib/plans/x.mjs'), true);
});

test('hotspots-core: parseNumstat counts a file once per commit, sums churn, keeps binary rows and normalizes renames', () => {
  const text = [
    '__COMMIT__',
    '10\t2\tsrc/a.js',
    '5\t0\tsrc/a.js',
    '-\t-\tassets/logo.png',
    '__COMMIT__',
    '3\t1\tsrc/a.js',
    '4\t0\tsrc/{old => new}/b.js',
    '2\t2\told.txt => new.txt',
    '',
  ].join('\n');
  assert.deepEqual(parseNumstat(text), {
    'src/a.js': {commits: 2, churn: 21},
    'assets/logo.png': {commits: 1, churn: 0},
    'src/new/b.js': {commits: 1, churn: 4},
    'new.txt': {commits: 1, churn: 4},
  });
});

test('hotspots-core: rankHotspots scores code by loc * (commits + 1) + churn, with path tie-breaks and limit', () => {
  const ranked = rankHotspots({
    locByFile: {'b.js': 10, 'a.js': 10, 'c.js': 5, 'zero.js': 4},
    churnByFile: {
      'b.js': {commits: 1, churn: 20},
      'a.js': {commits: 1, churn: 20},
      'c.js': {commits: 0, churn: 5},
    },
    limit: 3,
  });
  assert.deepEqual(ranked, {
    code: [
      {path: 'a.js', loc: 10, commits: 1, churn: 20, score: 40},
      {path: 'b.js', loc: 10, commits: 1, churn: 20, score: 40},
      {path: 'c.js', loc: 5, commits: 0, churn: 5, score: 10},
    ],
  });
  assert.deepEqual(rankHotspots({locByFile: {'zero.js': 4}, churnByFile: {}, limit: 1}), {
    code: [{path: 'zero.js', loc: 4, commits: 0, churn: 0, score: 4}],
  });
  const many = Object.fromEntries(Array.from({length: 16}, (_, i) => [`f${String(i).padStart(2, '0')}.js`, i + 1]));
  assert.equal(rankHotspots({locByFile: many, churnByFile: {}}).code.length, 15);
});

test('hotspots-core: formatHotspots prints the code table and the next step', () => {
  const ranking = {code: [{path: 'a.js', loc: 2, commits: 1, churn: 2, score: 6}], commitsWindow: 10};
  const out = formatHotspots(ranking);
  assert.match(out, /^## Code hotspots \(last 10 commits\)$/m);
  assert.match(out, /^\| a\.js \| 2 \| 1 \| 2 \| 6 \|$/m);
  assert.doesNotMatch(out, /## Test hotspots/);
  assert.ok(out.trimEnd().endsWith('Next: run `govkit standard refactoring` for triage and planning criteria.'));
});
