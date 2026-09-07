import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const fixtures = JSON.parse(await readFile(new URL('./objective-preserving-boundaries-fixtures.json', import.meta.url), 'utf8'));

function decide(input) {
  if (input.kind === 'proposal') return input.completeSmaller && !input.requiredSafeguardMissing ? 'prefer-smaller' : 'retain-required';
  if (input.kind === 'execute') return input.stablePlanComplete ? 'prefer-smaller' : 'retain-required';
  if (input.kind === 'correction') return input.materialCumulativeGrowth ? 'reconsider' : 'apply-confirmed';
  if (input.kind === 'update') return input.confirmedCorrection ? 'apply-confirmed' : 'reconsider';
  if (input.kind === 'separation') {
    if (input.presentIndependentValue && input.ownerPromotion) return 'promote';
    if (input.acceptedBoundary) return 'remain-subordinate';
    return 'reconsider';
  }
  throw new Error(`unknown fixture kind: ${input.kind}`);
}

test('representative decisions preserve the parent objective and required closure', () => {
  for (const fixture of fixtures) assert.equal(decide(fixture), fixture.expected, fixture.name);
});

test('canonical ownership is complete and lifecycle consumers stay thin', async () => {
  const read = path => readFile(path, 'utf8');
  const [boundaries, research, planning, roadmaps, review, initiate, planReview, execute, changeReview] = await Promise.all([
    read('.openspec-kit/standards/change-boundaries.md'),
    read('.openspec-kit/standards/research-and-decisions.md'),
    read('.openspec-kit/standards/planning-and-exploration.md'),
    read('.openspec-kit/standards/roadmaps.md'),
    read('.openspec-kit/standards/review-and-response.md'),
    read('.agents/skills/osgk-change-initiate/SKILL.md'),
    read('.agents/skills/osgk-plan-review/SKILL.md'),
    read('.agents/skills/osgk-change-execute/SKILL.md'),
    read('.agents/skills/osgk-change-review/SKILL.md')
  ]);

  assert.match(boundaries, /^### Keep supporting work subordinate to its originating objective$/mu);
  assert.match(boundaries, /Independent promotion is a different decision/u);
  assert.match(boundaries, /Assess the correction trajectory as a whole/u);
  for (const consumer of [research, planning, roadmaps, review]) assert.match(consumer, /change-boundaries\.md/u);
  for (const consumer of [initiate, planReview, execute, changeReview]) assert.match(consumer, /objective|promotion|cumulative/u);
});

test('the change introduces no objective registry, score, service, or new gate', async () => {
  const paths = [
    '.openspec-kit/standards/change-boundaries.md',
    '.openspec-kit/standards/planning-and-exploration.md',
    '.openspec-kit/standards/research-and-decisions.md',
    '.openspec-kit/standards/roadmaps.md'
  ];
  const joined = (await Promise.all(paths.map(path => readFile(path, 'utf8')))).join('\n');
  assert.doesNotMatch(joined, /objective (?:registry|score|service)|new approval gate/iu);
});
