import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(path, 'utf8');
const fixtures = JSON.parse(await read('tests/evidence-driven-exploration-fixtures.json'));
const research = await read('.openspec-kit/standards/research-and-decisions.md');
const planning = await read('.openspec-kit/standards/planning-and-exploration.md');

const consumers = {
  capture: await read('.agents/skills/osgk-improvement-capture/SKILL.md'),
  roadmap: await read('.agents/skills/osgk-roadmap-develop/SKILL.md'),
  initiate: await read('.agents/skills/osgk-change-initiate/SKILL.md'),
  planReview: await read('.agents/skills/osgk-plan-review/SKILL.md'),
  execute: await read('.agents/skills/osgk-change-execute/SKILL.md'),
  changeReview: await read('.agents/skills/osgk-change-review/SKILL.md'),
};

test('the canonical method scales exploration and shapes alternatives from sources', () => {
  assert.match(research, /A direct, reversible decision may need only its\s+project basis and conclusion/u);
  assert.match(research, /existing or no-action baseline, build versus reuse, and minimal versus durable/u);
  for (const { role, use } of fixtures.sourceRoles) {
    assert.ok(role.length > 3 && use.length > 10);
  }
  for (const pattern of [
    /official documentation, standards, source, and changelogs/u,
    /independent empirical work/u,
    /technical forums, and practitioner\s+communities/u,
    /premise,\s+alternative, rejection, or recommendation it affected/u,
  ]) assert.match(research, pattern);
  assert.match(fixtures.lightweight.result, /without external research or an option quota/u);
});

test('external evidence remains traceable, claim-relative, and authority bounded', () => {
  assert.match(research, /re-inspectable locator and access date/u);
  assert.match(research, /Do not add retrieval metadata\s+to stable local evidence or immutable identifiers/u);
  assert.match(research, /Keep the external basis separate from applicability reasoning and local proof/u);
  assert.match(research, /stop at\s+the qualified external basis and record the unresolved local limitation/u);
  assert.match(fixtures.materialRetrievedSource.locator, /^https:/u);
  assert.match(fixtures.materialRetrievedSource.accessDate, /^\d{4}-\d{2}-\d{2}$/u);
  assert.match(fixtures.mismatch, /applicability remains unresolved/u);
  assert.match(fixtures.forumHypothesis, /hypothesis/u);
  assert.match(fixtures.authorityStop, /outside current permission/u);
});

test('freeze, evidence meaning, stopping, and experiment selection are explicit', () => {
  for (const field of fixtures.freeze) assert.ok(field.length > 8);
  for (const state of fixtures.resultStates) assert.match(research, new RegExp(state, 'u'));
  assert.match(research, /Without that pre-result basis, label the observation exploratory/u);
  assert.match(research, /Implementation correctness,[\s\S]*do not by\s+themselves establish outcome value/u);
  assert.match(research, /Select an experiment only when it is the cheapest faithful next method/u);
  assert.match(research, /total design, execution, infrastructure, scoring, diagnosis, review, and\s+upkeep effort/u);
  assert.match(fixtures.experimentGate.reject, /No plausible result changes action/u);
  assert.match(fixtures.experimentGate.select, /repay total effort/u);
});

test('upstream Explore and six lifecycle consumers remain thin', () => {
  assert.match(planning, /skill owns ordinary exploratory interaction/u);
  assert.match(planning, /standard owns\s+only its Governance Kit composition/u);
  for (const heading of [
    '## Choose Explore, evidence controls, or both',
    '## Use upstream OpenSpec Explore',
    '## Confirm a durable write before writing',
  ]) assert.ok(planning.includes(heading), `missing ${heading}`);
  assert.match(research, /canonical evidence and consequential-decision method/u);
  assert.match(research, /does not own exploratory conversation or project investigation in\s+general/u);
  assert.match(planning, /may also apply directly in\s+execution, review, or another workflow without activating OpenSpec Explore/u);
  assert.match(planning, /does not edit or expand the\s+installed upstream skill/u);
  assert.match(planning, /narrows\s+the upstream skill's general allowance to create requested OpenSpec artifacts/u);
  assert.match(planning, /Explore creates no artifact and returns proposed content only/u);
  assert.match(planning, /workflow alone obtains any required confirmation, runs mutation\s+admission, emits the state declaration, and writes/u);
  for (const body of Object.values(consumers)) {
    assert.match(body, /research-and-decisions\.md#research-and-decisions/u);
  }
  for (const body of Object.values(consumers)) {
    assert.doesNotMatch(body, /installed `openspec-explore`/u);
  }
  assert.match(consumers.capture, /evidence as capture, roadmap, change, or experiment authority/u);
  assert.match(consumers.roadmap, /evidence\s+supplies neither owner approval nor later lifecycle authority/u);
  assert.match(consumers.initiate, /frozen claims and evidence-reuse limits/u);
  assert.match(consumers.planReview, /cheaper faithful method/u);
  assert.match(consumers.execute, /declared\s+stopping/u);
  assert.match(consumers.changeReview, /supported within tested conditions/u);
});

test('the entry point composes overlapping capabilities without sequential phases', () => {
  for (const anchor of [
    'research-and-decisions.md#research-proportionally',
    'research-and-decisions.md#develop-credible-choices-from-evidence',
    'research-and-decisions.md#validate-evidence-relative-to-its-claim',
    'research-and-decisions.md#preserve-exploratory-and-confirmatory-meaning',
    'research-and-decisions.md#stop-evidence-when-the-decision-is-resolved',
    '#confirm-a-durable-write-before-writing',
    '#confirm-protected-planning-meaning-before-writing',
  ]) assert.ok(planning.includes(anchor), `entry point omits ${anchor}`);
  assert.match(planning, /overlapping capabilities, not consecutive phases or minimum and\s+expanded versions/u);
  assert.match(planning, /Both conversational investigation and evidence-sensitive decision work/u);
  assert.match(planning, /direct question already resolved by authoritative project evidence/u);
  assert.match(planning, /Explore does not choose\s+the lifecycle route, disposition findings, authorize effects, or create a\s+durable record/u);
  assert.match(planning, /lifecycle workflow remains the authority and\s+record owner/u);
});

test('prohibited competing mechanisms and generated-skill edits stay absent', async () => {
  const generatedExplore = await read('.agents/skills/openspec-explore/SKILL.md');
  assert.doesNotMatch(generatedExplore, /evidence-driven decision method/u);
  assert.doesNotMatch(research, /fixed option count|numeric confidence score|evidence registry/u);
  for (const body of Object.values(consumers)) {
    assert.doesNotMatch(body, /new evidence registry|mandatory research artifact|fixed option count/u);
  }
});
