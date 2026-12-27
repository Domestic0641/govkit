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
  assert.deepEqual(parseConfig('check:\n  command: ["node", "-e", "1"]\n').check, {command: ['node', '-e', '1'], timeout: 600, ceiling: 2400, exclusive: 'project'});
  assert.deepEqual(parseConfig('check:\n  command:\n    - npm\n    - test\n  timeout: 30\n').check, {command: ['npm', 'test'], timeout: 30, ceiling: 120, exclusive: 'project'});
  assert.deepEqual(parseConfig('check:\n  command: ["a"]\n  timeout: 30\n  ceiling: 50\n  exclusive: host\n').check, {command: ['a'], timeout: 30, ceiling: 50, exclusive: 'host'});
  for (const [yaml, why] of [['check:\n  command: ["a"]\n  timeout: 30\n  ceiling: 30\n', /check\.ceiling is not a whole number of seconds over check\.timeout/],
    ['check:\n  command: ["a"]\n  exclusive: all\n', /check\.exclusive is "all"; it is project or host/], ['check:\n  command: npm test\n', /kit\.yaml/], ['check: [\n', /kit\.yaml/]])
    assert.throws(() => parseConfig(yaml), why, yaml);
});

test('check.none: accepted with a reason, refused without one or together with a command', () => {
  const none = parseConfig('check:\n  none: a documentation project\n');
  assert.equal(none.check, null);
  assert.equal(noCheckLine(none), 'no check: a documentation project');
  assert.equal(noCheckLine(parseConfig('publication: manual\n')), 'no check named');
  for (const [yaml, why] of [['check:\n  none: ""\n', /check\.none is not a reason/], ['check:\n  none:\n', /check\.none is not a reason/], ['check:\n  none: x\n  command: ["a"]\n', /both none and command/], ['check:\n  none: x\n  timeout: 5\n', /check\.timeout goes with check\.command/]])
    assert.throws(() => parseConfig(yaml), why, yaml);
});

test('V2: check.plan is read as a list of strings, absent when not set, and refused if malformed or beside check.none', () => {
  const withPlan = parseConfig('check:\n  command: ["a"]\n  plan: ["node", "tools/plan-check.mjs"]\n');
  assert.deepEqual(withPlan.check.plan, ['node', 'tools/plan-check.mjs']);
  const withoutPlan = parseConfig('check:\n  command: ["a"]\n');
  assert.equal('plan' in withoutPlan.check, false);
  for (const bad of ['check:\n  command: ["a"]\n  plan: []\n', 'check:\n  command: ["a"]\n  plan: "node a"\n', 'check:\n  command: ["a"]\n  plan: [" "]\n', 'check:\n  command: ["a"]\n  plan:\n    - "a\\nb"\n'])
    assert.throws(() => parseConfig(bad), /check\.plan is not a list of strings/, bad);
  assert.throws(() => parseConfig('check:\n  none: docs only\n  plan: ["node", "a.mjs"]\n'), /check\.plan goes with check\.command, not with check\.none/);
});
