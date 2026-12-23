import test from 'node:test';
import assert from 'node:assert/strict';
import {profileSections} from '../../govkit/bin/lib/framework-core.mjs';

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
