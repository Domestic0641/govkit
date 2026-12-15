// Planned contracts for the hotspot ranking core and its CLI wiring.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {parseNumstat, parseJunitXml, rankHotspots, formatHotspots} from '../../govkit/bin/lib/hotspots-core.mjs';
import {KIT, NOLAUNCH, git} from './fixtures.mjs';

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

test('hotspots-core: formatHotspots prints the code table, omits an empty test table and ends with the standard pointer', () => {
  const pointer = 'Next: run `govkit standard refactoring` for triage and planning criteria.';
  const out = formatHotspots({
    code: [{path: 'src/a.js', loc: 10, commits: 1, churn: 20, score: 40}],
    tests: [{path: 'tests/a.test.mjs', seconds: 5, tests: 10}],
    commitsWindow: 10,
  });
  assert.match(out, /^## Code hotspots \(last 10 commits\)$/m);
  assert.match(out, /^\|.*src\/a\.js.*\|$/m);
  assert.match(out, /^## Test hotspots$/m);
  assert.match(out, /^\|.*tests\/a\.test\.mjs.*\|$/m);
  assert.equal(out.trimEnd().split('\n').at(-1), pointer);

  const noTests = formatHotspots({code: [], tests: [], commitsWindow: 7});
  assert.match(noTests, /^## Code hotspots \(last 7 commits\)$/m);
  assert.doesNotMatch(noTests, /## Test hotspots/);
  assert.equal(noTests.trimEnd().split('\n').at(-1), pointer);
});

test('hotspots CLI ranks a temp repository with JUnit test times and refuses non-positive flags', () => {
  const repo = mkdtempSync(join(tmpdir(), 'govkit-hotspots-'));
  try {
    git(repo, 'init', '-q', '-b', 'main');
    git(repo, 'config', 'user.name', 'Test');
    git(repo, 'config', 'user.email', 'test@example.com');
    writeFileSync(join(repo, 'a.js'), 'const a = 1;\nconst b = 2;\n');
    writeFileSync(join(repo, 'b.js'), 'const b = 3;\n');
    git(repo, 'add', '-A');
    git(repo, 'commit', '-q', '-m', 'first');
    const junit = join(repo, 'junit.xml');
    writeFileSync(junit, `<testsuite><testcase file="${join(repo, 'tests', 'a.test.mjs')}" time="0.4" name="a"/></testsuite>\n`);

    const ok = spawnSync(process.execPath, [KIT, 'hotspots', '--commits', '10', '--limit', '5', '--test-times', junit], {cwd: repo, env: NOLAUNCH, encoding: 'utf8'});
    assert.equal(ok.status, 0, ok.stderr);
    assert.match(ok.stdout, /^## Code hotspots \(last 10 commits\)$/m);
    assert.match(ok.stdout, /a\.js/);
    assert.match(ok.stdout, /^## Test hotspots$/m);
    assert.match(ok.stdout, /tests\/a\.test\.mjs/);
    assert.ok(ok.stdout.trimEnd().endsWith('Next: run `govkit standard refactoring` for triage and planning criteria.'));

    for (const args of [['--commits', '0'], ['--commits', '-1'], ['--limit', '0'], ['--limit', '-2']]) {
      const bad = spawnSync(process.execPath, [KIT, 'hotspots', ...args], {cwd: repo, env: NOLAUNCH, encoding: 'utf8'});
      assert.equal(bad.status, 2, `${args.join(' ')} should exit 2`);
    }
  } finally {
    rmSync(repo, {recursive: true, force: true});
  }
});
