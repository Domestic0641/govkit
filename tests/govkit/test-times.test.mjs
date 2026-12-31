// The decisions on test times (govkit/bin/lib/test-times.mjs): plain data in, plain data out, no repository.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readTimes, relativeTo, budgetLines, setTimeLine, parseSetTimes, latestSetTimes, budgetOverruns, overbudgetReasons, tightenOffers, featureSets, allSets} from '../../govkit/bin/lib/test-times.mjs';

const TOP = '/work/p1';
const reporter = JSON.stringify({files: {'/work/p1/tests/a.test.mjs': {seconds: 70.04, tests: 3}, '/work/p1/tests/b.test.mjs': {seconds: 5, tests: 2}}});

test('a times text is read with paths relative to the top folder; bad or empty text gives none', () => {
  assert.deepEqual(readTimes(reporter, TOP), {total: null, files: {'tests/a.test.mjs': {seconds: 70, tests: 3}, 'tests/b.test.mjs': {seconds: 5, tests: 2}}});
  assert.equal(readTimes('', TOP), null); assert.equal(readTimes('not json', TOP), null); assert.equal(readTimes('{"files": 3}', TOP), null); assert.equal(readTimes(undefined, TOP), null);
  assert.deepEqual(readTimes('{"total": 12.34, "files": {"x.test.mjs": {"seconds": 1, "tests": 1}}}', TOP), {total: 12.3, files: {'x.test.mjs': {seconds: 1, tests: 1}}});
  assert.deepEqual(readTimes('{"files": {}}', TOP), {total: null, files: {}});
  // Bad rows are left out: a negative time, a time that is not a number, a row without one, and a row that is not an object.
  const bad = JSON.stringify({files: {'tests/neg.test.mjs': {seconds: -3}, 'tests/str.test.mjs': {seconds: '9'}, 'tests/none.test.mjs': {tests: 2}, 'tests/row.test.mjs': 7}});
  assert.deepEqual(readTimes(bad, TOP), {total: null, files: {}});
  // The same file by two keys with conflicting times is unknown, whichever row would have won.
  const conflict = JSON.stringify({files: {'/work/p1/tests/a.test.mjs': {seconds: 5, tests: 2}, 'tests/a.test.mjs': {seconds: 9, tests: 2}}});
  assert.deepEqual(readTimes(conflict, TOP), {total: null, files: {}}, 'a conflicting row leaves the file unknown');
});

test('an absolute path from another worktree is cut at its worktree folder; one from nowhere is left out', () => {
  assert.equal(relativeTo('/home/u/Dev/p/.govkit/worktrees/p2/tests/a.test.mjs', TOP), 'tests/a.test.mjs');
  assert.equal(relativeTo('/elsewhere/tests/a.test.mjs', TOP), null);
  const t = JSON.stringify({files: {'/elsewhere/a.test.mjs': {seconds: 1, tests: 1}, '/h/.govkit/worktrees/p2/tests/c.test.mjs': {seconds: 2, tests: 1}, 'rel/d.test.mjs': {seconds: 3}}});
  assert.deepEqual(Object.keys(readTimes(t, TOP).files), ['tests/c.test.mjs', 'rel/d.test.mjs']);
});

test('the slowest tests are read with relative paths, and a row without a name or time is left out', () => {
  const text = JSON.stringify({files: {}, slowest: [{name: 'loads', file: '/work/p1/tests/a.test.mjs', seconds: 4.04}, {name: 'no time'}, {seconds: 1}]});
  assert.deepEqual(readTimes(text, TOP).slowest, [{name: 'loads', file: 'tests/a.test.mjs', seconds: 4}]);
});

test('within the budget nothing is said; over it, the overrun and the first five slowest tests', () => {
  const slowest = [6, 5, 4, 3, 2, 1].map(n => ({name: `t${n}`, file: 'a.test.mjs', seconds: n}));
  assert.deepEqual(budgetLines({total: 60, budget: 60, times: {slowest}}), []);
  assert.deepEqual(budgetLines({total: 75, budget: 60, times: {slowest}}), [
    'Over budget: the everyday run took 75 s, budget 60 s; trimming the slowest tests is offered',
    'Slowest: a.test.mjs · t6 6 s; a.test.mjs · t5 5 s; a.test.mjs · t4 4 s; a.test.mjs · t3 3 s; a.test.mjs · t2 2 s',
  ]);
});

test('over budget with no list of tests, the slowest files are named; with no times, a no-times note; load is included', () => {
  const files = {'a.test.mjs': {seconds: 3, tests: 1}, 'b.test.mjs': {seconds: 9, tests: 1}};
  assert.equal(budgetLines({total: 75, budget: 60, times: {files}})[1], 'Slowest: b.test.mjs 9 s; a.test.mjs 3 s');
  assert.deepEqual(budgetLines({total: 75, budget: 60, load: '2.4 / 4 CPUs'}), [
    'Over budget: the everyday run took 75 s, budget 60 s (load 2.4 / 4 CPUs); trimming the slowest tests is offered',
    "Slowest: none (the set's command reports no test times)",
  ]);
});

test('setTimeLine and parseSetTimes round-trip everyday and feature sets', () => {
  const l1 = setTimeLine({set: 'everyday', took: 12.5, budget: 15, last: 10});
  const l2 = setTimeLine({set: 'tests/feature/*.test.mjs', took: 130, budget: 120});
  assert.equal(l1, 'Set everyday: 12.5 s, budget 15 s, last 10 s');
  assert.equal(l2, 'Set tests/feature/*.test.mjs: 130 s, budget 120 s, last none');
  assert.deepEqual(parseSetTimes(`    ${l1}\n- ${l2}\nother line`), [
    {set: 'everyday', took: 12.5, budget: 15, last: 10},
    {set: 'tests/feature/*.test.mjs', took: 130, budget: 120, last: null},
  ]);
});

test('latestSetTimes takes the latest line per set within each ledger, newest ledger first', () => {
  const newest = 'Set everyday: 109.4 s, budget 15 s, last none\nSet tests/feature/a: 50 s, budget 120 s, last none\nSet everyday: 203.6 s, budget 15 s, last 109.4 s\n';
  const older = 'Set everyday: 12 s, budget 15 s, last none\nSet tests/feature/b: 40 s, budget 120 s, last none\nSet tests/feature/b: 77 s, budget 120 s, last 40 s\n';
  assert.deepEqual(latestSetTimes([newest, older]), {everyday: 203.6, 'tests/feature/a': 50, 'tests/feature/b': 77});
});

test('budgetOverruns takes the lowest time per set across same-code full runs', () => {
  const busy = 'Set everyday: 20 s, budget 15 s, last none\nSet tests/feature/a: 140 s, budget 120 s, last none';
  const quiet = 'Set everyday: 12 s, budget 15 s, last none\nSet tests/feature/a: 130 s, budget 120 s, last none';
  assert.deepEqual(budgetOverruns([busy, quiet]), [{set: 'tests/feature/a', took: 130, budget: 120}]);
});

test('overbudgetReasons parses justifications under # Delivery > ## Over-budget sets', () => {
  const plan = '# Intent\n- `everyday`: ignored\n\n# Delivery\n\n## Over-budget sets\n- `everyday`: waiting on CI runner\n- `tests/feature/a`: two new end-to-end tests\n\n## Notes\n- `other`: ignored\n';
  assert.deepEqual(overbudgetReasons(plan), {
    everyday: 'waiting on CI runner',
    'tests/feature/a': 'two new end-to-end tests',
  });
  assert.deepEqual(overbudgetReasons('# Plan\n'), {});
});

test('tightenOffers gives one shared check.feature.timeout only when all configured sets are known and under half', () => {
  const check = {timeout: 20, feature: {timeout: 120, sets: {'tests/feature/a': ['a'], 'tests/feature/b': ['b'], none: ['docs']}}};
  assert.deepEqual(tightenOffers({check, current: {everyday: 8, 'tests/feature/a': 30}, prior: {'tests/feature/b': 70}}), [
    {setting: 'check.timeout', current: 20, took: 8, suggested: 12},
  ], 'fast+slow feature sets give no feature offer');
  assert.deepEqual(tightenOffers({check, current: {'tests/feature/a': 30}}), [], 'fast+unknown feature sets give no feature offer');
  assert.deepEqual(tightenOffers({check, current: {everyday: 10, 'tests/feature/a': 30}, prior: {'tests/feature/b': 40}}), [
    {setting: 'check.feature.timeout', current: 120, took: 40, suggested: 60},
  ], 'both fast gives one offer from the slowest');
});

// ---- feature sets
const SETS = {'tests/feature/orders': ['src/orders'], 'tests/feature/billing/*.test.mjs': ['src/billing/', 'src/money.mjs'], none: ['tests/everyday', 'docs']};
const ORDERS = 'tests/feature/orders', BILLING = 'tests/feature/billing/*.test.mjs';

test('a listed folder or file, or a set\'s own test, gives its set; folders under none give no set', () => {
  assert.deepEqual(featureSets(['src/orders/a.mjs'], SETS), {run: [ORDERS], why: `${ORDERS} for src/orders/a.mjs`});
  assert.deepEqual(featureSets(['src/money.mjs'], SETS).run, [BILLING]);
  assert.deepEqual(featureSets(['tests/feature/billing/pay.test.mjs'], SETS).run, [BILLING]);
  assert.deepEqual(featureSets(['tests/everyday/a.test.mjs', 'docs/guide.md'], SETS), {run: [], why: 'no changed file needs one'});
  assert.deepEqual(featureSets(['src/billing/x.mjs', 'docs/a.md', 'src/orders/a.mjs'], SETS).run, [ORDERS, BILLING]);
});

test('an unlisted or shared file gives every set', () => {
  assert.deepEqual(featureSets(['docs/a.md', 'src/shared/x.mjs'], SETS), {run: [ORDERS, BILLING], why: 'all: src/shared/x.mjs is not listed'});
  assert.deepEqual(featureSets(['src/ordersx.mjs'], SETS).run, [ORDERS, BILLING]);
  assert.deepEqual(allSets({sets: SETS}), [ORDERS, BILLING]);
  assert.deepEqual(allSets(undefined), []);
});
