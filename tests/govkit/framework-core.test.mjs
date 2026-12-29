import test from 'node:test';
import assert from 'node:assert/strict';
import {gateSections} from '../../govkit/bin/lib/framework-core.mjs';

test('the gates table lists each protected path as the kit\'s', () => {
  const config = {milestones: {}, protectedSurfaces: {prefixes: ['capabilities/', 'govkit/'], capabilityDeltasAlwaysProtected: true}};
  const table = gateSections(config, 'x').at(-1);
  for (const row of ['| capabilities/ | protected | the kit |', '| govkit/ | protected | the kit |'])
    assert.ok(table.includes(row), row);
  assert.doesNotMatch(table, /the project|Listed since|rating_minimums/);
});
