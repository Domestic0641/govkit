import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const standard = await readFile('.openspec-kit/standards/documentation.md', 'utf8');
const manage = await readFile('.agents/skills/osgk-manage-documentation/SKILL.md', 'utf8');
const execute = await readFile('.agents/skills/osgk-change-execute/SKILL.md', 'utf8');
const guide = await readFile('.openspec-kit/docs/documentation-management.md', 'utf8');
const review = await readFile('.openspec-kit/standards/review-and-response.md', 'utf8');
const profile = await readFile('.openspec-kit/standards/isolated-agent-profiles.md', 'utf8');
const fixtures = JSON.parse(await readFile('tests/fresh-reader-conditional-fixtures.json', 'utf8'));

test('each dispatch trigger has one positive and adjacent-negative case', () => {
  assert.deepEqual(fixtures.dispatch.map(({ trigger }) => trigger), [
    'owner-guidance', 'routing-permissions', 'cross-document-navigation', 'unresolved-high-risk-density'
  ]);
  for (const item of fixtures.dispatch) {
    assert.ok(item.positive.length > 20, `${item.trigger} lacks a positive case`);
    assert.ok(item.negative.length > 20, `${item.trigger} lacks an adjacent-negative case`);
  }
  for (const phrase of [
    'materially new or rewritten owner guidance',
    'route- or permission-heavy agent instructions',
    'cross-document navigation',
    'unresolved high-risk density'
  ]) assert.match(standard, new RegExp(phrase));
  assert.match(standard, /does not trigger a reader by that fact alone/);
});

test('dispatch waits for stability and reruns only after material change', () => {
  assert.equal(fixtures.timing.dispatch, 'after-stable-packet');
  assert.match(standard, /only after the packet is stable/);
  for (const surface of [manage, execute]) {
    assert.match(surface, /same-context editorial\s+pass/);
    assert.match(surface, /dispatch or no-dispatch\s+decision/);
    assert.match(surface, /stable/);
    assert.match(surface, /material change/);
  }
  assert.match(fixtures.rerun.material, /requires a rerun/);
  assert.match(fixtures.rerun.immaterial, /no rerun/);
  assert.match(standard, /Formatting, typo, link-label, or other immaterial corrections/);
});

test('reader evidence remains advisory and profile-neutral', () => {
  assert.match(standard, /observable comprehension failure/);
  assert.match(standard, /overlap with other review/);
  assert.match(standard, /accepted and\s+rejected recommendations/);
  assert.match(standard, /governing agent remains\s+responsible/);
  assert.match(review, /conditional fresh-reader decision/);
  assert.match(guide, /canonical decision rule/);
  assert.match(profile, /always\s+requests `gpt-5\.6-terra` with low reasoning for a fresh reader/);
  assert.equal(fixtures.profile.model, 'gpt-5.6-terra');
  assert.equal(fixtures.profile.reasoning, 'low');
});

test('generic policy and workflow-specific reader ownership stay distinct', () => {
  for (const surface of [guide, review]) {
    assert.match(surface, /materiality and\s+rerun criteria/);
    assert.match(surface, /generic evidence\s+fields/);
    assert.match(surface, /Standalone\s+assessment and execution own exact stable-packet timing/);
    assert.match(surface, /comment disposition,\s+correction handling, and evidence location/);
  }
  assert.doesNotMatch(guide, /defines the four triggers, stable-packet timing/);
});
