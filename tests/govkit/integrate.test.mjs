// What govkit.yaml's settings are read as (config.mjs). Building, moving and publishing a merge are in tests/feature/integrate.test.mjs.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {noCheckLine} from '../../govkit/bin/lib/integrate.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';

test('publication: each word, manual when none is named, anything else refused', () => {
  assert.equal(parseConfig('cleanup:\n  changes: 1\n').publication, 'manual');
  for (const w of ['manual', 'balanced', 'always']) assert.equal(parseConfig(`publication: ${w}\n`).publication, w);
  assert.throws(() => parseConfig('publication: sometimes\n'), /publication is "sometimes"/);
});

test('check.feature is read with its time and stop, a bad one is refused, and the removed level settings are ignored', () => {
  const head = 'check:\n  command: ["a"]\n', feature = `${head}  feature:\n    command: ["b"]\n    sets:\n      tests/feature/a:\n        - src/a\n      none:\n        - docs\n`;
  assert.deepEqual(parseConfig(feature).check.feature, {command: ['b'], timeout: 600, ceiling: 2400, sets: {'tests/feature/a': ['src/a'], none: ['docs']}});
  assert.equal(parseConfig(`${head}  level: huge\n  file_limit: 0\n  start_limit: 1.5\n`).check.feature, undefined);
  for (const [text, why] of [[`${head}  feature: yes\n`, /check\.feature is not a mapping/], [`${head}  feature:\n    command: ["b"]\n`, /check\.feature\.sets/], [`${feature}    extra: 1\n`, /check\.feature\.extra is not a setting/], [`${feature}    timeout: 0\n`, /check\.feature\.timeout/], [`${head}  feature:\n    sets:\n      a:\n        - b\n`, /check\.feature\.command/]])
    assert.throws(() => parseConfig(text), why);
});

test('cleanup is read with either figure or both, and refused otherwise', () => {
  assert.deepEqual(parseConfig('cleanup:\n  changes: 20\n').cleanup, {changes: 20});
  assert.deepEqual(parseConfig('cleanup:\n  changes: 20\n  growth: 5000\n').cleanup, {changes: 20, growth: 5000});
  for (const bad of ['cleanup: yes\n', 'cleanup:\n  changes: 0\n', 'cleanup:\n  growth: 1.5\n', 'cleanup:\n  other: 1\n'])
    assert.throws(() => parseConfig(bad), /cleanup has changes, growth or both/);
});

test('check: its command and times, with defaults; a malformed one refused', () => {
  assert.deepEqual(parseConfig('check:\n  command: ["node", "-e", "1"]\n').check, {command: ['node', '-e', '1'], timeout: 600, ceiling: 2400});
  assert.deepEqual(parseConfig('check:\n  command:\n    - npm\n    - test\n  timeout: 30\n').check, {command: ['npm', 'test'], timeout: 30, ceiling: 120});
  const withDropped = parseConfig('check:\n  command: ["a"]\n  timeout: 30\n  ceiling: 50\n  exclusive: host\n');
  assert.deepEqual(withDropped.check, {command: ['a'], timeout: 30, ceiling: 120});
  assert.deepEqual(withDropped.dropped, ['check.ceiling', 'check.exclusive']);
  for (const [yaml, why] of [['check:\n  command: npm test\n', /kit\.yaml/], ['check: [\n', /kit\.yaml/]])
    assert.throws(() => parseConfig(yaml), why, yaml);
});

test('V2: all dropped settings are ignored and recorded in dropped; check.none parses to null; unknown keys are refused', () => {
  const none = parseConfig('check:\n  none: a documentation project\n');
  assert.equal(none.check, null);
  assert.deepEqual(none.dropped, ['check.none']);
  assert.equal(noCheckLine(), 'no check named');
  assert.equal(noCheckLine(parseConfig('publication: manual\n')), 'no check named');

  const allDropped = `publication: balanced
in_place: true
rating_minimums:
  reach:
    high:
      - src/core.js
models:
  worker:
    model: m
tiers:
  low:
    planner:
      model: p
workers:
  executor:
    model: e
providers:
  alpha:
    provider: p
active_providers:
  workers: alpha
planning:
  read_budget_lines: 100
check:
  command: ["a"]
  timeout: 10
  ceiling: 50
  exclusive: host
  none: ignored
`;
  const expectedDropped = [
    'active_providers',
    'check.ceiling',
    'check.exclusive',
    'check.none',
    'in_place',
    'models',
    'planning.read_budget_lines',
    'providers',
    'rating_minimums',
    'tiers',
    'workers',
  ];
  const parsed = parseConfig(allDropped);
  assert.equal(parsed.publication, 'balanced');
  assert.deepEqual(parsed.check, {command: ['a'], timeout: 10, ceiling: 40});
  assert.deepEqual([...parsed.dropped].sort(), expectedDropped);

  const clean = parseConfig('publication: manual\ncheck:\n  command: ["a"]\n');
  assert.deepEqual(clean.dropped, []);

  assert.throws(() => parseConfig('typo: 1\n'), /"typo" is not a setting/);
  assert.throws(() => parseConfig('planning:\n  typo: 1\n'), /planning\.typo is not a setting/);
  assert.throws(() => parseConfig('check:\n  timeout: 10\n'), /check\.command is not a list of strings/);
  assert.throws(() => parseConfig('check:\n  none: docs\n  commmand: ["a"]\n'), /check\.commmand is not a setting/);
  assert.throws(() => parseConfig('check:\n  command: ["a"]\n  fature:\n    command: ["b"]\n'), /check\.fature is not a setting/);
  assert.throws(() => parseConfig('check:\n  none: docs\n  quick: ["node"]\n'), /check\.command is not a list of strings/);
  // Extra project-defined keys under check: (such as check.covers in installed projects) stay accepted as on main.
  const withCovers = parseConfig('check:\n  command: ["a"]\n  covers:\n    long_files: "note"\n');
  assert.deepEqual(withCovers.check, {command: ['a'], timeout: 600, ceiling: 2400});
  assert.deepEqual(withCovers.dropped, []);
});

test('V2: check.plan is read as a list of strings, absent when not set, and refused if malformed', () => {
  const withPlan = parseConfig('check:\n  command: ["a"]\n  plan: ["node", "tools/plan-check.mjs"]\n');
  assert.deepEqual(withPlan.check.plan, ['node', 'tools/plan-check.mjs']);
  const withoutPlan = parseConfig('check:\n  command: ["a"]\n');
  assert.equal('plan' in withoutPlan.check, false);
  for (const bad of ['check:\n  command: ["a"]\n  plan: []\n', 'check:\n  command: ["a"]\n  plan: "node a"\n', 'check:\n  command: ["a"]\n  plan: [" "]\n', 'check:\n  command: ["a"]\n  plan:\n    - "a\\nb"\n'])
    assert.throws(() => parseConfig(bad), /check\.plan is not a list of strings/, bad);
});
