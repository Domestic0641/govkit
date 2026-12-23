import {test} from 'node:test';
import assert from 'node:assert/strict';
import {changeFile} from '../../govkit/bin/lib/paths.mjs';
import {resolveArtifactAt} from '../../govkit/bin/lib/change-artifact.mjs';

const readAt = (ref, path) => ({old: {'plans/a/plan.md': 'legacy'}, now: {'plans/a/change.md': 'change'}}[ref]?.[path] ?? null);

test('artifact resolution reads change.md at each ref; a legacy plan.md is not an artifact', () => {
  assert.equal(changeFile('a'), 'plans/a/change.md');
  assert.throws(() => changeFile('../a'));
  assert.equal(resolveArtifactAt(readAt, 'old', 'a'), null);
  assert.deepEqual(resolveArtifactAt(readAt, 'now', 'a'), {path: 'plans/a/change.md', text: 'change'});
  assert.equal(resolveArtifactAt(readAt, 'missing', 'a'), null);
});
