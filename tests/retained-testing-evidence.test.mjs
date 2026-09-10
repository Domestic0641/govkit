import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');

test('the canonical standard distinguishes material families from cheap focused checks', async () => {
  const standard = await read('.openspec-kit/standards/testing-and-evidence.md');
  const normalized = standard.replace(/\s+/g, ' ');
  for (const term of [
    'accepted claim', 'credible recurring regression risk', 'distinct value beyond other evidence',
    'cheapest faithful level', 'recurring burden', 'intentional execution trigger',
    'condition for narrowing, consolidation, slower placement, or retirement',
  ]) assert.ok(normalized.includes(term), term);
  assert.match(standard, /Decision apparatus is disposable by default/);
  assert.match(standard, /Ordinary cheap focused checks need only a brief\s+risk-and-method explanation/);
  assert.match(standard, /does not require a registry, score, quota, per-test form, universal tier/);
});

test('thin lifecycle consumers apply the canonical rule at their local boundary', async () => {
  const [initiate, review, execute, changeReview] = await Promise.all([
    read('.agents/skills/osgk-change-initiate/SKILL.md'),
    read('.agents/skills/osgk-plan-review/SKILL.md'),
    read('.agents/skills/osgk-change-execute/SKILL.md'),
    read('.agents/skills/osgk-change-review/SKILL.md'),
  ]);
  assert.match(initiate, /materially expensive\s+verification family/);
  assert.match(review, /Reject a broad rerun without a named affected shared risk/);
  assert.match(execute, /approved repository-wide verification cleanup/);
  assert.match(changeReview, /one current evidence-backed decision\s+per in-scope family/);
  for (const consumer of [initiate, review, execute, changeReview]) {
    assert.doesNotMatch(consumer, /per-test form, universal tier, or\s+that every family change/);
  }
});
