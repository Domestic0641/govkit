import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ratchetFloorFromHistory, phaseOneSeedFromLedger} from '../../govkit/bin/lib/level-core.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {inRepo, ctx, toMeaning, refused} from './fixtures.mjs';

const rating = (value, reason = '') => ({risk: {rating: value, reason}});

test('Phase 1 seeds the floor before the first committed rating', () => {
  assert.equal(ratchetFloorFromHistory([{ratings: rating('low')}], [], {risk: 'high'}).risk, 'high');
});

test('persisted phase1-seed ledger entry seeds the floor without start record', () => {
  const seedEntry = parseLedger('entry: 1\nkind: owner-answer\naction: level\nroute: phase1-seed\nauthority: none needed\n\n## Rounds answered\n- risk: high (initial)\n- openness: middle\n\n').entries;
  assert.deepEqual(phaseOneSeedFromLedger(seedEntry), {risk: 'high', openness: 'middle'});
  assert.equal(ratchetFloorFromHistory([{ratings: rating('low')}], seedEntry).risk, 'high');
});

test('meaning stage refuses lowering the initial rating without owner words', () => inRepo(repo => {
  const wt = toMeaning(repo);
  refused('lower-needs-owner', () => level(ctx(wt), {name: 'p1', words: ['risk', 'low'], why: 'less'}), 'stop');
}));
