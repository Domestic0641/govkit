import test from 'node:test';
import assert from 'node:assert/strict';
import {profileSections, gateSections} from '../../govkit/bin/lib/framework-core.mjs';

test('profileSections gives one section per role and per workflow it names, comments skipped', () => {
  const yaml = [
    'roles:',
    '  executor:',
    '    workflows:',
    '      - quick-fix',
    '      - doc-edit',
    '  planner:',
    '    # comment inside role',
    '    workflows:',
    '      - plan-review',
  ].join('\n');

  const sections = profileSections(yaml);
  assert.deepEqual(
    sections.map(s => s.split('\n')[0]),
    [
      '## executor · executor',
      '## quick-fix · quick-fix',
      '## doc-edit · doc-edit',
      '## planner · planner',
      '## plan-review · plan-review',
    ],
  );
});

test('the gates table lists each protected path as the kit\'s and each minimum as the project\'s', () => {
  const config = {milestones: {}, protectedSurfaces: {prefixes: ['capabilities/', 'govkit/'], capabilityDeltasAlwaysProtected: true}};
  const table = minimums => gateSections(config, 'x', undefined, minimums).at(-1);
  const set = table({reach: [{path: 'src/a.js', minimum: 'high'}], risk: [{path: 'db/', minimum: 'middle'}]});
  for (const row of ['| capabilities/ | protected | the kit |', '| govkit/ | protected | the kit |', '| src/a.js | reach at least high | the project |', '| db/ | risk at least middle | the project |'])
    assert.ok(set.includes(row), row);
  assert.doesNotMatch(set, /set no minimum/);
  assert.match(table(null), /project has set no minimum ratings in `govkit\.yaml`/);
  assert.doesNotMatch(table(undefined), /the project/);
});

test('the gates table shows each project entry\'s history, its limits first, and dashes for the kit\'s', () => {
  const config = {milestones: {}, protectedSurfaces: {prefixes: ['govkit/']}};
  const use = (since, changes, last, exists) => ({since, changes, last, exists});
  const table = gateSections(config, 'x', undefined, {reach: [
    {path: 'a', minimum: 'high', use: use('2026-01-02', 2, '2026-03-04', true)},
    {path: 'b', minimum: 'high', use: use('2026-01-02', 0, null, false)},
    {path: 'c', minimum: 'high', use: null},
  ], risk: []}).at(-1);
  for (const row of ['| govkit/ | protected | the kit | - | - |', '| a | reach at least high | the project | 2026-01-02 | 2, last 2026-03-04 |',
    '| b | reach at least high | the project | 2026-01-02 | 0; no such file |', '| c | reach at least high | the project | cannot tell | cannot tell |'])
    assert.ok(table.includes(row), row);
  const limits = table.indexOf('These figures say what happened, not that the list is right. Changes to a file do not show that its entry is still needed, and no changes do not show that it can go. A file that should be listed and is not cannot be seen here.');
  assert.ok(limits >= 0 && limits < table.indexOf('| Path |'));
  assert.doesNotMatch(gateSections(config, 'x', undefined, null).at(-1), /These figures/);
});
