import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ratchetFloorFromHistory} from '../../govkit/bin/lib/level-core.mjs';

const rating = (value, reason = '') => ({risk: {rating: value, reason}});

test('Phase 1 seeds the floor before the first committed rating', () => {
  assert.equal(ratchetFloorFromHistory([{ratings: rating('low')}], [], {risk: 'high'}).risk, 'high');
});
