import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';

const standard = await readFile('.openspec-kit/standards/documentation.md', 'utf8');
const initiate = await readFile('.agents/skills/osgk-change-initiate/SKILL.md', 'utf8');
const review = await readFile('.agents/skills/osgk-plan-review/SKILL.md', 'utf8');
const distribution = await readFile('.openspec-kit/distribution.txt', 'utf8');
const installer = await readFile('.openspec-kit/bin/osgk-updater.mjs', 'utf8');
const fixtures = JSON.parse(await readFile('tests/planning-artifact-readability-fixtures.json', 'utf8'));
const normalizedStandard = standard.replace(/\s+/g, ' ');

test('one documentation section owns the complete owner-readable planning rule', () => {
  const heading = '### Make planning artifacts understandable to their owner';
  assert.equal(standard.split(heading).length - 1, 1);
  for (const phrase of [
    'practical problem, intended result, important boundaries, authority, material',
    'Define a necessary specialist term before relying on it',
    'Add a concrete example',
    'Make owner decisions visibly different from implementation detail',
    'Keep reusable knowledge with one owner',
    'preserve protected planning meaning',
  ]) assert.match(standard, new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});

test('the rule is proportional and rejects mechanical readability controls', () => {
  for (const phrase of [
    'small edit that is already clear',
    'universal template or controlled vocabulary',
    'readability score or banned-word list',
    'rewrite prose automatically',
    'remove technical language merely because it is technical',
    'ceremonial explanation',
  ]) assert.ok(normalizedStandard.includes(phrase), `missing proportional boundary: ${phrase}`);
});

test('lifecycle consumers stay thin and use existing routes', () => {
  assert.match(initiate, /in-context writing step/);
  assert.match(initiate, /documentation\.md#step-1-evaluate-and-correct-in-context/);
  assert.doesNotMatch(initiate, /Make planning artifacts understandable to their owner/);

  assert.match(review, /documentation\.md#make-planning-artifacts-understandable-to-their-owner/);
  assert.match(review, /observable owner-comprehension\s+failure/);
  assert.match(review, /not a style preference/);
  assert.match(review, /Route\s+a warranted correction through Stage 2 and Change Update/);
  assert.match(review, /Do not select an\s+isolated reviewer solely for this check/);
});

test('fixtures cover the opaque, technical, and proportional classifications', () => {
  assert.match(fixtures.limitation, /do not execute an agent workflow or prove human comprehension/);
  assert.deepEqual(fixtures.cases.map(({ id, expected }) => [id, expected]), [
    ['formally-valid-opaque-plan', 'fails-owner-readability'],
    ['understandable-technical-plan', 'passes-owner-readability'],
    ['small-clear-edit', 'passes-proportional-check'],
  ]);

  const [opaque, technical, minor] = fixtures.cases;
  assert.equal(opaque.substantial && (!opaque.practicalFraming || !opaque.specialistTermsDefined || (opaque.exampleNeeded && !opaque.exampleProvided) || !opaque.ownerDecisionVisible), true);
  assert.equal(technical.practicalFraming && technical.specialistTermsDefined && (!technical.exampleNeeded || technical.exampleProvided) && technical.ownerDecisionVisible, true);
  assert.equal(!minor.substantial && minor.alreadyClear && !minor.expandedExplanation, true);
});

test('distribution projects custom skills without a second source mirror', () => {
  assert.match(distribution, /^\.agents\/skills\/osgk-\*\/$/m);
  assert.match(installer, /projectedCompatibilityFiles/);
  assert.match(installer, /managedFiles/);
});

test('generated OpenSpec skills do not acquire the Governance Kit rule', async () => {
  const names = (await readdir('.agents/skills')).filter((name) => name.startsWith('openspec-'));
  assert.ok(names.length > 0);
  for (const name of names) {
    const generated = await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8');
    assert.doesNotMatch(generated, /make-planning-artifacts-understandable-to-their-owner|owner-comprehension failure/);
  }
});
