import {test} from 'node:test';
import assert from 'node:assert/strict';
import {changeFile} from '../../govkit/bin/lib/paths.mjs';
import {resolveArtifactAt, assembleChange, aboveTheLineOf, isChangeFormat} from '../../govkit/bin/lib/change-artifact.mjs';

const readAt = (ref, path) => ({old: {'plans/a/plan.md': 'legacy'}, now: {'plans/a/change.md': 'change'}, both: {'plans/a/change.md': '', 'plans/a/plan.md': 'legacy'}}[ref]?.[path] ?? null);

test('artifact resolution uses each ref and rejects ambiguous artifacts', () => {
  assert.equal(changeFile('a'), 'plans/a/change.md');
  assert.throws(() => changeFile('../a'));
  assert.deepEqual(resolveArtifactAt(readAt, 'old', 'a'), {path: 'plans/a/plan.md', text: 'legacy'});
  assert.deepEqual(resolveArtifactAt(readAt, 'now', 'a'), {path: 'plans/a/change.md', text: 'change'});
  assert.equal(resolveArtifactAt(readAt, 'missing', 'a'), null);
  assert.throws(() => resolveArtifactAt(readAt, 'both', 'a'), /both/i);
});

test('assembly grows through intent, plan and delivery without empty future sections', () => {
  assert.equal(assembleChange({intent: 'why'}), '# Intent\n\nwhy\n');
  assert.equal(assembleChange({intent: 'why', plan: 'how'}), '# Intent\n\nwhy\n\n# Plan\n\nhow\n');
  assert.equal(assembleChange({intent: 'why', plan: 'how', delivery: 'done'}), '# Intent\n\nwhy\n\n# Plan\n\nhow\n\n# Delivery\n\ndone\n');
  assert.throws(() => assembleChange({intent: 'why', delivery: 'done'}));
});

test('projection retains intent and owner-facing plan meaning, not implementation or delivery', () => {
  const text = `# Intent
Intent content
# Plan
## Executive summary
Owner outcome
## Parts affected
private parts
## Decisions
Owner decision
## Execution exceptions
Owner exception
## What changes where
private table
## Kit text proof
private proof
## Research relied on
private research
## Tests
| test | private test |
## Documentation
| doc | private doc |
## Unrelated follow-ups
private follow-up
## Tasks
private task
# Delivery
private delivery
`;
  const result = aboveTheLineOf(text);
  for (const s of ['Intent content', 'Owner outcome', 'Owner decision', 'Owner exception']) assert.ok(result.includes(s), s);
  for (const s of ['private parts', 'private table', 'private proof', 'private research', 'private test', 'private doc', 'private follow-up', 'private task', 'private delivery']) assert.ok(!result.includes(s), s);
  assert.equal(isChangeFormat(text), true);
  assert.equal(isChangeFormat('# Plan\nlegacy'), false);
});
