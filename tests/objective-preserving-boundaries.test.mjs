import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

const fixtures = JSON.parse(await readFile(new URL('./objective-preserving-boundaries-fixtures.json', import.meta.url), 'utf8'));

test('actual instruction contracts cover every representative decision', async () => {
  for (const fixture of fixtures) {
    const source = (await readFile(fixture.source, 'utf8')).replace(/\s+/gu, ' ');
    for (const concept of fixture.concepts) assert.ok(source.includes(concept), `${fixture.name}: missing ${concept}`);
    assert.match(fixture.claim, /\S/u, `${fixture.name}: missing bounded claim`);
  }
});

test('canonical ownership is complete and lifecycle consumers stay thin', async () => {
  const read = path => readFile(path, 'utf8');
  const [boundaries, research, planning, roadmaps, review, initiate, planReview, improvementCapture, execute, changeReview] = await Promise.all([
    read('.openspec-kit/standards/change-boundaries.md'),
    read('.openspec-kit/standards/research-and-decisions.md'),
    read('.openspec-kit/standards/planning-and-exploration.md'),
    read('.openspec-kit/standards/roadmaps.md'),
    read('.openspec-kit/standards/review-and-response.md'),
    read('.agents/skills/osgk-change-initiate/SKILL.md'),
    read('.agents/skills/osgk-plan-review/SKILL.md'),
    read('.agents/skills/osgk-improvement-capture/SKILL.md'),
    read('.agents/skills/osgk-change-execute/SKILL.md'),
    read('.agents/skills/osgk-change-review/SKILL.md')
  ]);

  assert.match(boundaries, /^### Keep supporting work tied to the objective that needs it$/mu);
  assert.match(boundaries, /OBJECTIVE -> BASELINE -> CHALLENGE ->\s+RECONCILE/u);
  assert.match(boundaries.replace(/\s+/gu, ' '), /necessary now, owned elsewhere, optional and deferred, or a separate consequential outcome/u);
  assert.match(boundaries, /Making supporting work its own outcome is a different decision/u);
  assert.match(boundaries, /Consider the combined effect of corrections/u);
  for (const consumer of [research, planning, roadmaps, review]) assert.match(consumer, /change-boundaries\.md/u);
  for (const consumer of [initiate, planReview, improvementCapture, execute, changeReview]) assert.match(consumer, /objective|outcome|combined effect/u);
});

test('the contract adds no semantic judge or prohibited governance machinery', async () => {
  const prohibitedPaths = [
    '.agents/skills/osgk-minimum-sufficiency',
    '.openspec-kit/bin/minimum-sufficiency.mjs',
    '.openspec-kit/config/minimum-sufficiency.json',
    'tests/minimum-sufficiency-scorer.mjs'
  ];
  for (const path of prohibitedPaths) {
    await assert.rejects(access(path), `${path}: prohibited machinery exists`);
  }
});

test('fixtures state only the published instruction-contract claim', () => {
  for (const fixture of fixtures) {
    assert.doesNotMatch(fixture.claim, /universal agent|guarantees every|proves all/iu);
    assert.ok(!('expectedDecision' in fixture), `${fixture.name}: fixture must not implement a semantic judge`);
  }
});
