// Planned contracts for the hotspot ranking core and its CLI wiring.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseNumstat, parseJunitXml, rankHotspots, formatHotspots, isCodePath} from '../../govkit/bin/lib/hotspots-core.mjs';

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

test('hotspots-core: parseJunitXml reads file or classname keys, rounds total seconds to 0.1 and rejects no-testcase text', () => {
  const top = '/work/proj';
  const xml = [
    '<testsuite>',
    '<testcase classname="pkg.test_a" file="/work/proj/tests/test_a.py" name="one" time="0.25"></testcase>',
    '<testcase file="/work/proj/tests/test_a.py" classname="pkg.test_a" name="two" time="0.25"/>',
    '<testcase classname="pkg.test_b" name="three" time="1.26"/>',
    '</testsuite>',
  ].join('\n');
  assert.deepEqual(parseJunitXml(xml, top), {
    files: {
      'tests/test_a.py': {seconds: 0.5, tests: 2},
      'pkg.test_b': {seconds: 1.3, tests: 1},
    },
  });
  assert.equal(parseJunitXml('<testsuite name="empty"></testsuite>', top), null);
  assert.equal(parseJunitXml('', top), null);
});

test('hotspots-core: rankHotspots scores code by loc * (commits + 1) + churn and tests by seconds, with path tie-breaks and limit', () => {
  const ranked = rankHotspots({
    locByFile: {'b.js': 10, 'a.js': 10, 'c.js': 5, 'zero.js': 4},
    churnByFile: {
      'b.js': {commits: 1, churn: 20},
      'a.js': {commits: 1, churn: 20},
      'c.js': {commits: 0, churn: 5},
    },
    testTimes: {files: {
      'tests/c.test.mjs': {seconds: 9, tests: 1},
      'tests/a.test.mjs': {seconds: 5, tests: 10},
      'tests/b.test.mjs': {seconds: 5, tests: 2},
    }},
    limit: 3,
  });
  assert.deepEqual(ranked, {
    code: [
      {path: 'a.js', loc: 10, commits: 1, churn: 20, score: 40},
      {path: 'b.js', loc: 10, commits: 1, churn: 20, score: 40},
      {path: 'c.js', loc: 5, commits: 0, churn: 5, score: 10},
    ],
    tests: [
      {path: 'tests/c.test.mjs', seconds: 9, tests: 1},
      {path: 'tests/a.test.mjs', seconds: 5, tests: 10},
      {path: 'tests/b.test.mjs', seconds: 5, tests: 2},
    ],
  });
  assert.deepEqual(rankHotspots({locByFile: {'zero.js': 4}, churnByFile: {}, testTimes: null, limit: 1}), {
    code: [{path: 'zero.js', loc: 4, commits: 0, churn: 0, score: 4}],
    tests: [],
  });
  assert.deepEqual(rankHotspots({locByFile: {}, churnByFile: {}, testTimes: {files: {}}, limit: 1}).tests, []);
  const many = Object.fromEntries(Array.from({length: 16}, (_, i) => [`f${String(i).padStart(2, '0')}.js`, i + 1]));
  assert.equal(rankHotspots({locByFile: many, churnByFile: {}, testTimes: null}).code.length, 15);
});

test('hotspots-core: formatHotspots prints the code table, the test table when there are times, and the next step', () => {
  const ranking = {code: [{path: 'a.js', loc: 2, commits: 1, churn: 2, score: 6}], tests: [{path: 'tests/a.test.mjs', seconds: 0.4, commits: 1, churn: 1, score: 1}], commitsWindow: 10};
  const out = formatHotspots(ranking);
  assert.match(out, /^## Code hotspots \(last 10 commits\)$/m);
  assert.match(out, /^\| a\.js \| 2 \| 1 \| 2 \| 6 \|$/m);
  assert.match(out, /^## Test hotspots$/m);
  assert.match(out, /tests\/a\.test\.mjs/);
  assert.ok(out.trimEnd().endsWith('Next: run `govkit standard refactoring` for triage and planning criteria.'));
});
