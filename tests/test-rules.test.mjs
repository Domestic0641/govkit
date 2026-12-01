import assert from 'node:assert/strict';
import test from 'node:test';
import {BUDGETS, TIMEOUT_FACTOR, checkTestRules, raisedCheckLimits, evaluateTimings, failureLines, fileLimit, groupTimeout, leftoverTempEntries, parseBaseLimits, selectRunnable} from '../scripts/test-rules.mjs';

// Forbidden patterns are assembled so this file does not itself match them.
const quoted = (text) => `'${text}'`;
const TEST_FLAG = quoted('--te' + 'st');
const CLONE = quoted('clo' + 'ne');
const CLONE_RULE = 'clo' + 'ne';
const CHILD = 'child_' + 'process';
const GIT_CLONE = 'git ' + 'clo' + 'ne';
const REASON = 'the exempted pattern is the behaviour under test';

const A = 'tests/a.test.mjs';
const B = 'tests/b.test.mjs';
const clean = {files: [A], read: () => 'export {};', sizes: {[A]: 'small'}, limits: {}, baseLimits: 'absent'};
const rules = (overrides) => checkTestRules({...clean, ...overrides}).map(({file, rule}) => `${file}:${rule}`);

test('a clean small file passes', () => assert.deepEqual(rules({}), []));

test('no-size, large-size and stale-size', () => {
  assert.deepEqual(rules({sizes: {}}), [`${A}:no-size`]);
  assert.deepEqual(rules({sizes: {[A]: 'large'}}), [`${A}:large-size`]);
  assert.deepEqual(rules({sizes: {[A]: 'huge'}}), [`${A}:large-size`]);
  assert.deepEqual(rules({sizes: {[A]: 'small', [B]: 'small'}}), [`${B}:stale-size`]);
});

test('every present file is scanned: there is no pause', () => {
  assert.deepEqual(rules({files: [A, B], sizes: {[A]: 'small', [B]: 'small'}, read: (f) => (f === B ? `import {x} from 'node:${CHILD}'; ${TEST_FLAG}` : '')}), [`${B}:small-spawn`, `${B}:nested-runner`]);
});

test('small-spawn: child_process and Git isolation, medium allowed, exemption honoured', () => {
  for (const text of [`import {spawnSync} from 'node:${CHILD}';`, `const cp = require('${CHILD}');`, `import '../tests/support/git-${'isolation'}.mjs';`]) {
    assert.deepEqual(rules({read: () => text}), [`${A}:small-spawn`], text);
    assert.deepEqual(rules({read: () => text, sizes: {[A]: 'medium'}}), [], text);
    assert.deepEqual(rules({read: () => text, limits: {[A]: {exempt: ['small-spawn'], reason: REASON}}, baseLimits: {[A]: {exempt: ['small-spawn']}}}), [], text);
  }
});

test('nested-runner: --test argument and run import; --test-reporter is fine', () => {
  assert.deepEqual(rules({read: () => `spawn(process.execPath, [${TEST_FLAG}, 'x'])`}), [`${A}:nested-runner`]);
  assert.deepEqual(rules({read: () => `import {run} from 'node:${'te' + 'st'}';`}), [`${A}:nested-runner`]);
  assert.deepEqual(rules({read: () => `import test, {run} from 'node:${'te' + 'st'}';`}), [`${A}:nested-runner`]);
  assert.deepEqual(rules({read: () => `import test, {describe} from 'node:test'; ${quoted('--test-reporter')}`}), []);
});

test('clone rule: a Git clone call and a clone argument, exemption honoured', () => {
  assert.deepEqual(rules({read: () => `git([${CLONE}, '--bare', a, b])`, sizes: {[A]: 'medium'}}), [`${A}:clone`]);
  assert.deepEqual(rules({read: () => `// run ${GIT_CLONE} here`, sizes: {[A]: 'medium'}}), [`${A}:clone`]);
  const limits = {[A]: {exempt: [CLONE_RULE], reason: REASON}};
  assert.deepEqual(rules({read: () => `git([${CLONE}])`, sizes: {[A]: 'medium'}, limits, baseLimits: limits}), []);
});

test('an exemption suppresses only its named rule', () => {
  const limits = {[A]: {exempt: [CLONE_RULE], reason: REASON}};
  assert.deepEqual(rules({read: () => `${TEST_FLAG} ${CLONE}`, sizes: {[A]: 'medium'}, limits, baseLimits: limits}), [`${A}:nested-runner`]);
});

test('exempt-no-reason: an exemption needs a non-empty reason; adding one is not a ratchet widening', () => {
  const read = () => `git([${CLONE}])`;
  const base = {[A]: {exempt: [CLONE_RULE]}};
  for (const entry of [{exempt: [CLONE_RULE]}, {exempt: [CLONE_RULE], reason: ''}, {exempt: [CLONE_RULE], reason: '  '}, {exempt: [CLONE_RULE], reason: 5}]) {
    assert.deepEqual(rules({read, sizes: {[A]: 'medium'}, limits: {[A]: entry}, baseLimits: base}), [`${A}:exempt-no-reason`]);
  }
  assert.deepEqual(rules({limits: {[A]: {fileSeconds: 30}}, baseLimits: 'absent'}), []);
  assert.deepEqual(rules({read, sizes: {[A]: 'medium'}, limits: {[A]: {exempt: [CLONE_RULE], reason: REASON}}, baseLimits: base}), []);
});

test('ratchet: starting state accepts every entry', () => {
  assert.deepEqual(rules({limits: {[A]: {fileSeconds: 500, exempt: [CLONE_RULE], reason: REASON}}, baseLimits: 'absent'}), []);
});

test('ratchet: added entry, raised limit and widened exemption fail; lowered or removed pass', () => {
  const base = {[A]: {fileSeconds: 100, exempt: [CLONE_RULE]}};
  assert.deepEqual(rules({limits: {[A]: {fileSeconds: 100, exempt: [CLONE_RULE], reason: REASON}}, baseLimits: base}), []);
  assert.deepEqual(rules({limits: {[A]: {fileSeconds: 90, exempt: [CLONE_RULE], reason: REASON}}, baseLimits: base}), []);
  assert.deepEqual(rules({limits: {}, baseLimits: base}), []);
  assert.deepEqual(rules({limits: {[A]: {fileSeconds: 101, exempt: [CLONE_RULE], reason: REASON}}, baseLimits: base}), [`${A}:ratchet`]);
  assert.deepEqual(rules({limits: {[A]: {fileSeconds: 100, exempt: [CLONE_RULE, 'small-spawn'], reason: REASON}}, baseLimits: base}), [`${A}:ratchet`]);
  assert.deepEqual(rules({files: [A, B], sizes: {[A]: 'small', [B]: 'small'}, limits: {[B]: {fileSeconds: 10}}, baseLimits: base}), [`${B}:ratchet`]);
});

test('ratchet: a renamed file counts as an added entry', () => {
  assert.deepEqual(rules({files: [B], sizes: {[B]: 'small'}, limits: {[B]: {fileSeconds: 100}}, baseLimits: {[A]: {fileSeconds: 100}}}), [`${B}:ratchet`]);
});

test('ratchet: an entry with only exempt raised above the 60 s default is raised', () => {
  assert.deepEqual(rules({limits: {[A]: {fileSeconds: 61}}, baseLimits: {[A]: {exempt: [CLONE_RULE]}}}), [`${A}:ratchet`]);
});

test('stale-limit: an entry for a missing file is flagged', () => {
  const limits = {[B]: {fileSeconds: 10}};
  assert.deepEqual(rules({limits}), [`${B}:stale-limit`]);
  assert.deepEqual(rules({files: [A, B], sizes: {[A]: 'small', [B]: 'small'}, limits}), []);
});

test('parseBaseLimits: reads the literal without importing; an inventory with an import is fine', () => {
  const text = `import {x} from './missing.mjs';\nexport const TEST_LIMITS = Object.freeze({\n  '${A}': { exempt: ['x'], fileSeconds: 5 },\n});\nexport const Y = {a: 1};`;
  assert.deepEqual(parseBaseLimits(text), {[A]: {exempt: ['x'], fileSeconds: 5}});
  assert.deepEqual(parseBaseLimits('export const TEST_LIMITS = {};'), {});
  assert.equal(parseBaseLimits('export const OTHER = {};'), 'absent');
  assert.equal(parseBaseLimits('export const TEST_LIMITS = build();'), null);
  assert.equal(parseBaseLimits('export const TEST_LIMITS = {a: process.exit(1)};'), null);
});

test('ratchet: unresolved base is reported as ratchet-base-unresolved', () => {
  assert.deepEqual(rules({baseLimits: null}), ['null:ratchet-base-unresolved']);
});

test('fileLimit: size default, measured limit', () => {
  assert.equal(fileLimit(A, 'small', {}), 60);
  assert.equal(fileLimit(A, 'medium', {}), 60);
  assert.equal(fileLimit(A, 'medium', {[A]: {fileSeconds: 12}}), 12);
  assert.equal(BUDGETS.lane, 120);
  assert.equal(BUDGETS.fastLane, 15);
  assert.equal(TIMEOUT_FACTOR, 2);
});

test('group timeout is the largest file timeout capped at the lane timeout', () => {
  const B = 'tests/b.test.mjs';
  const group = (limits, laneTimeout, files = [A, B]) => groupTimeout({files, size: 'small', laneTimeout, limits});
  assert.equal(group({}, 240), 120);
  assert.equal(group({[B]: {fileSeconds: 90}}, 240), 180);
  assert.equal(group({}, 30), 30);
  assert.equal(group({[B]: {fileSeconds: 150}}, 240), 240);
});

const timing = (file, seconds, name = 't') => ({file, name, durationMs: seconds * 1000, passed: true});
const evaluate = (entries, extra = {}) => evaluateTimings({files: [A], sizes: {[A]: 'medium'}, limits: {}, entries, laneSeconds: 10, ...extra});

test('timings: within budget passes silently', () => {
  const result = evaluate([timing(A, 5)]);
  assert.equal(result.failed, false);
  assert.deepEqual(result.lines, ['tests/a.test.mjs: 5.0 s of 60 s', 'lane: 10.0 s of 120 s budget, 240 s timeout']);
});

test('timings: file over budget but within timeout is reported, not failed', () => {
  const result = evaluate([timing(A, 7), timing(A, 7, 'u'), ...Array(9).fill(0).map((_, i) => timing(A, 7, `v${i}`))]);
  assert.equal(result.failed, false);
  assert.match(result.lines.join('\n'), /over budget: tests\/a\.test\.mjs took 77\.0 s, limit 60 s/);
});

test('timings: file over its timeout fails', () => {
  const result = evaluate(Array.from({length: 13}, (_, i) => timing(A, 9.5, `t${i}`)));
  assert.equal(result.failed, true);
  assert.match(result.lines.join('\n'), /over timeout: tests\/a\.test\.mjs took 123\.5 s, timeout 120 s/);
});

test('timings: fileSeconds changes the limit and the timeout', () => {
  const limits = {[A]: {fileSeconds: 5}};
  assert.equal(evaluate([timing(A, 8)], {limits}).failed, false);
  assert.match(evaluate([timing(A, 8)], {limits}).lines.join('\n'), /over budget/);
  assert.equal(evaluate([timing(A, 4), timing(A, 7, 'u')], {limits}).failed, true);
});

test('timings: test over budget is reported; over twice the budget fails', () => {
  assert.equal(evaluate([timing(A, 11)]).failed, false);
  assert.match(evaluate([timing(A, 11)]).lines.join('\n'), /over budget: .*"t" took 11\.0 s, budget 10 s/);
  assert.equal(evaluate([timing(A, 21)]).failed, true);
  assert.equal(evaluate([timing(A, 2.5)], {sizes: {[A]: 'small'}}).failed, true);
  assert.equal(evaluate([timing(A, 1.5)], {sizes: {[A]: 'small'}}).failed, false);
});

test('timings: change-lane line forms; fails only over the 240 s timeout', () => {
  const lane = (laneSeconds) => evaluate([timing(A, 1)], {laneSeconds});
  assert.equal(TIMEOUT_FACTOR * BUDGETS.lane, 240);
  const within = lane(10);
  assert.equal(within.failed, false);
  assert.equal(within.lines.at(-1), 'lane: 10.0 s of 120 s budget, 240 s timeout');
  const over = lane(130);
  assert.equal(over.failed, false);
  assert.equal(over.laneOver, true);
  assert.equal(over.lines.at(-1), 'lane: 130.0 s of 120 s budget, 240 s timeout (over budget)');
  assert.equal(lane(240).failed, false);
  const timedOut = lane(241);
  assert.equal(timedOut.failed, true);
  assert.equal(timedOut.lines.at(-1), 'lane: 241.0 s of 120 s budget, 240 s timeout (over timeout)');
});

test('timings: fast-tier lane has its own 15 s budget and 30 s timeout', () => {
  const lane = (laneSeconds) => evaluate([timing(A, 1)], {laneSeconds, laneBudget: BUDGETS.fastLane});
  assert.equal(TIMEOUT_FACTOR * BUDGETS.fastLane, 30);
  const within = lane(10);
  assert.equal(within.failed, false);
  assert.equal(within.lines.at(-1), 'lane: 10.0 s of 15 s budget, 30 s timeout');
  const over = lane(20);
  assert.equal(over.failed, false);
  assert.equal(over.laneOver, true);
  assert.equal(over.lines.at(-1), 'lane: 20.0 s of 15 s budget, 30 s timeout (over budget)');
  assert.equal(lane(30).failed, false);
  const timedOut = lane(31);
  assert.equal(timedOut.failed, true);
  assert.equal(timedOut.lines.at(-1), 'lane: 31.0 s of 15 s budget, 30 s timeout (over timeout)');
});

test('timings: a file with no timing is named and its limit unchecked', () => {
  const result = evaluate([]);
  assert.equal(result.failed, false);
  assert.match(result.lines[0], /no timing recorded for tests\/a\.test\.mjs/);
});

test('selectRunnable refuses files without a size', () => {
  const sizes = {[A]: 'small'};
  assert.deepEqual(selectRunnable([A, B], sizes), {runnable: [A], refused: [B]});
  assert.deepEqual(selectRunnable(['tests/not-a-listed-file.test.mjs']).refused, ['tests/not-a-listed-file.test.mjs']);
});

test('failureLines: a failing entry is named; passing entries are ignored', () => {
  const entries = [{file: A, name: 'ok', passed: true}, {file: A, name: 'bad one', passed: false}, {file: B, name: 'bad two', passed: false}];
  assert.deepEqual(failureLines({entries, groupResults: [{size: 'small', status: 1}], sizes: {[A]: 'small', [B]: 'small'}}), [`failed: ${A}: "bad one"`, `failed: ${B}: "bad two"`]);
  assert.deepEqual(failureLines({entries: [{file: A, name: 'ok', passed: true}], groupResults: [{size: 'small', status: 0}], sizes: {[A]: 'small'}}), []);
});

test('leftoverTempEntries: names every osgk entry and ignores other tools', () => {
  assert.deepEqual(leftoverTempEntries(['osgk-leak-probe-x', 'other-tool', 'osgk-preflight-y']), ['osgk-leak-probe-x', 'osgk-preflight-y']);
  assert.deepEqual(leftoverTempEntries(['other-tool', 'jiti', 'osgk-test-logs']), []);
  assert.deepEqual(leftoverTempEntries([]), []);
});

test('failureLines: a group that exits non-zero with no failing entry gets its own line', () => {
  assert.deepEqual(failureLines({entries: [{file: A, name: 'ok', passed: true}], groupResults: [{size: 'small', status: 0}, {size: 'medium', status: 1}], sizes: {[A]: 'small'}}),
    ['failed: medium run exited with status 1; no failing test was reported']);
  assert.deepEqual(failureLines({entries: [], groupResults: [{size: 'small', status: 'error ENOENT'}], sizes: {}}), ['failed: small run exited with status error ENOENT; no failing test was reported']);
});

test('failureLines: a group with a failing entry gets no extra line', () => {
  assert.deepEqual(failureLines({entries: [{file: A, name: 'bad', passed: false}], groupResults: [{size: 'small', status: 1}], sizes: {[A]: 'small'}}), [`failed: ${A}: "bad"`]);
});

test('check-ratchet: a raised check budget fails and names the entry; an added or lowered one passes', () => {
  const base = {run: 480, groups: {'complete:12': 40, 'session:1': 5}};
  assert.deepEqual(raisedCheckLimits({run: 480, groups: {'complete:12': 45, 'session:1': 5}}, base), ['complete:12']);
  assert.deepEqual(raisedCheckLimits({run: 600, groups: {'complete:12': 40, 'session:1': 5}}, base), ['run']);
  assert.deepEqual(raisedCheckLimits({run: 480, groups: {'complete:12': 40, 'session:1': 5, 'session:2': 500}}, base), []);
  assert.deepEqual(raisedCheckLimits({run: 300, groups: {'complete:12': 35}}, base), []);
  assert.deepEqual(raisedCheckLimits({groups: {'complete:12': 40}}, base), ['run']);
  assert.deepEqual(rules({checkLimits: {run: 480, groups: {'complete:12': 45}}, baseCheckLimits: base}), ['.openspec-kit/bin/check-limits.json#complete:12:check-ratchet']);
  assert.deepEqual(rules({checkLimits: {run: 480, groups: {}}, baseCheckLimits: null}), ['null:ratchet-base-unresolved']);
});
