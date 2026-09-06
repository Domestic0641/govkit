import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');
const planning = await read('.openspec-kit/standards/planning-and-exploration.md');
const documentation = await read('.openspec-kit/standards/documentation.md');
const initiate = await read('.agents/skills/osgk-change-initiate/SKILL.md');
const review = await read('.agents/skills/osgk-plan-review/SKILL.md');
const fixtures = JSON.parse(await read('tests/planning-artifact-readability-fixtures.json'));

test('Planning owns one complete owner-readable planning contract', () => {
  const heading = '### Make planning artifacts understandable to their owner';
  assert.equal(planning.split(heading).length - 1, 1);
  for (const meaning of ['practical outcome', 'boundaries', 'authority', 'risks', 'acceptance', 'protected meaning', 'correction route']) {
    assert.ok(planning.includes(meaning), meaning);
  }
  assert.equal(documentation.split(heading).length - 1, 0);
  assert.match(documentation, /Planning's\s+\[owner-readable planning contract\]/);
});
test('Plan Review invokes Planning and general Documentation requirements', () => {
  assert.match(review, /planning-and-exploration\.md#make-planning-artifacts-understandable-to-their-owner/);
  assert.match(review, /general Documentation requirements/);
  assert.match(review, /observable owner-comprehension\s+failure/);
  assert.match(review, /Route\s+a warranted correction through Stage 2 and Change Update/);
  assert.match(initiate, /documentation\.md#produce-and-evaluate-the-documentation/);
});

test('opaque, technical, and small fixtures retain their classifications', () => {
  assert.deepEqual(fixtures.cases.map(({ id, expected }) => [id, expected]), [
    ['formally-valid-opaque-plan', 'fails-owner-readability'],
    ['understandable-technical-plan', 'passes-owner-readability'],
    ['small-clear-edit', 'passes-proportional-check'],
  ]);
  const [opaque, technical, minor] = fixtures.cases;
  assert.equal(opaque.substantial && !opaque.practicalFraming, true);
  assert.equal(technical.practicalFraming && technical.specialistTermsDefined && technical.ownerDecisionVisible, true);
  assert.equal(!minor.substantial && minor.alreadyClear && !minor.expandedExplanation, true);
});

test('generated upstream OpenSpec skills do not acquire OSGK planning rules', async () => {
  for (const name of (await readdir('.agents/skills')).filter(name => name.startsWith('openspec-'))) {
    assert.doesNotMatch(await read(`.agents/skills/${name}/SKILL.md`), /owner-comprehension failure|make-planning-artifacts-understandable-to-their-owner/);
  }
});
