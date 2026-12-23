// The release's numbering. Cutting a release is in tests/feature/release.test.mjs.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {nextTag} from '../../govkit/bin/lib/release.mjs';

test('the next number: the first is govkit-v0.1.0, then each kind of bump from the highest tag', () => {
  for (const k of ['patch', 'minor', 'major']) assert.equal(nextTag([], k), 'govkit-v0.1.0');
  const have = ['govkit-v0.2.9', 'govkit-v0.10.1', 'govkit-v0.9.0', 'v7.0.0', 'govkit-v1.0'];
  assert.equal(nextTag(have, 'patch'), 'govkit-v0.10.2'); assert.equal(nextTag(have, 'minor'), 'govkit-v0.11.0'); assert.equal(nextTag(have, 'major'), 'govkit-v1.0.0');
});
