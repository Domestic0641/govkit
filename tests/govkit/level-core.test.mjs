import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ownerSet, raisedSince, raiseNote, raiseLine} from '../../govkit/bin/lib/level-core.mjs';

const version = (reach, risk, {tasks = 1, openness = 'low', reason = 'why'} = {}) => ({
  tasks: Array.from({length: tasks}, (_, i) => ({n: i + 1})),
  ratings: {reach: {rating: reach, reason}, risk: {rating: risk, reason}, openness: {rating: openness, reason}},
});

const ownerEntry = (body, authority) => ({
  header: [{key: 'kind', value: 'owner-answer'}, {key: 'action', value: 'level'}, {key: 'route', value: 'owner-override'}, {key: 'authority', value: authority}],
  body,
});

test('ownerSet accepts only a matching ledger entry and plan reason, never wrong factors or words alone', () => {
  const words = 'risk is middle, not reach middle';
  const risk = ownerEntry(`- risk middle · set by the owner: ${words}`, words);
  const said = `x · set by the owner: ${words}`;
  assert.equal(ownerSet('risk', 'middle', said, [risk]), true, 'valid control');
  assert.equal(ownerSet('reach', 'middle', said, [risk]), false, 'wrong factor whose owner words mention reach');
  assert.equal(ownerSet('risk', 'low', said, [risk]), false, 'wrong rating for the same factor');
  assert.equal(ownerSet('risk', 'middle', said, []), false, 'words written into the plan without a ledger entry');
  assert.equal(ownerSet('risk', 'middle', 'small', [risk]), false, 'a plan reason that does not carry the owner words');
});

test('a raise between the first plan with tasks and the last is named with both levels and the last reason', () => {
  const raised = raisedSince([version('low', 'low', {tasks: 0}), version('middle', 'middle'), version('middle', 'high'), version('high', 'middle', {reason: 'a <core> file\nchanged'})]);
  assert.deepEqual(raised.map(r => [r.factor, r.from, r.to]), [['reach', 'middle', 'high']]);
  assert.equal(raiseLine(raised[0]), '- Rating raised: reach middle → high · a ‹core› file changed');
  assert.equal(raiseNote(raised[0]), "Reach was raised from middle to high after the plan was first committed (a ‹core› file changed), as read from the plan's commits.");
  for (const versions of [[], [version('low', 'low', {tasks: 0}), version('high', 'high')], [version('middle', 'middle'), version('high', 'high'), version('middle', 'middle')],
    [version('high', 'high'), version('low', 'low')], [version('low', 'low'), version('low', 'low', {openness: 'high'})]])
    assert.deepEqual(raisedSince(versions), []);
});
