import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(path, 'utf8');
const fixtures = JSON.parse(await read('tests/outcome-preservation-fixtures.json'));
const canonicalAnchor = 'planning-and-exploration.md#preserve-the-confirmed-outcome-through-delivery';

function deriveRoute({ facts }) {
  if (facts.exactWaiver) return 'waived-outcome-unresolved';
  if (facts.transferredDerivableWork) return 'design-counterevidence';
  if (facts.prerequisite) {
    const { necessary, safe, recoverable, inScope, authorized } = facts.prerequisite;
    if (!safe || !authorized) return 'authority-stop';
    if (necessary && recoverable && inScope) return 'system-work-unfinished';
  }
  if (facts.subordinateStopOnly) return 'parent-unfinished';
  if (facts.observationApplicable && facts.observationPerformed) return 'observation-required';
  if (facts.outcomeSatisfied) return 'parent-satisfied';
  if (facts.observationApplicable === false) return 'component-proof-sufficient';
  return 'parent-unfinished';
}

test('representative routes preserve the parent outcome boundary', () => {
  assert.equal(fixtures.length, 10);
  const routes = new Map(fixtures.map((fixture) => [fixture.id, deriveRoute(fixture)]));
  assert.equal(routes.get('preserved-automation'), 'parent-satisfied');
  assert.equal(routes.get('transferred-derivable-state'), 'design-counterevidence');
  assert.equal(routes.get('subordinate-stop'), 'parent-unfinished');
  assert.equal(routes.get('safely-repairable-prerequisite'), 'system-work-unfinished');
  assert.equal(routes.get('authority-blocked-prerequisite'), 'authority-stop');
  assert.equal(routes.get('exact-waiver'), 'waived-outcome-unresolved');
  assert.equal(routes.get('irreducible-user-action'), 'parent-satisfied');
  assert.equal(routes.get('applicable-real-entry'), 'observation-required');
  assert.equal(routes.get('non-applicable-observation'), 'parent-satisfied');
  assert.equal(routes.get('non-workflow-partial-result'), 'parent-unfinished');
  assert.notEqual(routes.get('subordinate-stop'), 'parent-satisfied');
  assert.notEqual(routes.get('exact-waiver'), 'parent-satisfied');
});

test('one canonical owner has thin standard and lifecycle consumers', async () => {
  const owner = await read('.openspec-kit/standards/planning-and-exploration.md');
  const consumers = [
    '.openspec-kit/standards/change-boundaries.md',
    '.openspec-kit/standards/testing-and-evidence.md',
    '.agents/skills/osgk-change-initiate/SKILL.md',
    '.agents/skills/osgk-plan-review/SKILL.md',
    '.agents/skills/osgk-change-execute/SKILL.md',
    '.agents/skills/osgk-change-review/SKILL.md',
    '.agents/skills/osgk-change-complete/SKILL.md'
  ];
  assert.match(owner, /^## Preserve the confirmed outcome through delivery$/mu);
  assert.match(owner, /Preserve the outcome of every change/u);
  assert.match(owner, /When the user's workflow or burden matters/u);
  assert.match(owner, /where the user starts[\s\S]*what the user should be able to accomplish[\s\S]*important interaction/u);
  assert.match(owner, /reproducible work the system must do[\s\S]*actions that genuinely require the user[\s\S]*work that must not be shifted back/u);
  for (const path of consumers) assert.ok((await read(path)).includes(canonicalAnchor), `${path} must link to the canonical owner`);
});

test('distribution and exclusions remain structural contracts', async () => {
  const [owner, distribution] = await Promise.all([
    read('.openspec-kit/standards/planning-and-exploration.md'),
    read('.openspec-kit/distribution.txt')
  ]);
  assert.match(distribution, /^\.openspec-kit\/$/mu);
  assert.match(distribution, /^\.agents\/skills\/osgk-\*\/$/mu);
  assert.doesNotMatch(distribution, /openspec-\*/u);
  assert.match(owner, /does not run execution, review,\s+acceptance, or completion/u);
  assert.match(owner, /a small change may need one clear\s+sentence, not a new artifact or fixed set of fields/u);
  assert.doesNotMatch(owner, /adaptive experiment authority|outcome database|new lifecycle phase/u);
});

test('fixtures are represented evidence, not universal agent compliance', () => {
  const burdenFields = ['startingState', 'observableResult', 'primaryInteraction', 'systemWork', 'userActions', 'prohibitedBurden'];
  assert.ok(fixtures.every(({ confirmedOutcome, workflowBurden, burdenBoundary, facts, expectedRoute }) =>
    confirmedOutcome && typeof workflowBurden === 'boolean' && facts && expectedRoute &&
    (!workflowBurden || burdenFields.every((field) => burdenBoundary?.[field]))));
  assert.ok(fixtures.some(({ workflowBurden, burdenBoundary }) => !workflowBurden && !burdenBoundary));
  for (const fixture of fixtures) assert.equal(deriveRoute(fixture), fixture.expectedRoute, fixture.id);
  assert.equal(deriveRoute({ facts: { subordinateStopOnly: true } }), 'parent-unfinished');
  assert.equal(deriveRoute({ facts: { exactWaiver: true } }), 'waived-outcome-unresolved');
  // These known-answer routes prove only the represented normative cases.
});
