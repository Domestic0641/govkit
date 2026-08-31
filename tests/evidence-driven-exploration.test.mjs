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
  update: await read('.agents/skills/osgk-change-update/SKILL.md'),
  planReview: await read('.agents/skills/osgk-plan-review/SKILL.md'),
  execute: await read('.agents/skills/osgk-change-execute/SKILL.md'),
  changeReview: await read('.agents/skills/osgk-change-review/SKILL.md'),
};

test('the canonical method scales exploration and shapes alternatives from sources', () => {
  assert.match(research, /A direct, reversible decision may need only\s+its project basis and conclusion/u);
  assert.match(research, /existing or no-action baseline, build versus reuse, and minimal\s+versus durable/u);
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
  assert.match(research, /If it selects an experiment, continue only when at least one plausible\s+result can change action/u);
  assert.match(research, /total design, execution, infrastructure, scoring, diagnosis, review, and\s+upkeep effort/u);
  assert.match(fixtures.experimentGate.reject, /No plausible result changes action/u);
  assert.match(fixtures.experimentGate.select, /repay total effort/u);
});

test('upstream Explore and seven lifecycle consumers remain thin', () => {
  assert.match(planning, /skill owns ordinary exploratory interaction/u);
  assert.match(planning, /standard owns\s+only its Governance Kit composition/u);
  for (const heading of [
    '## Apply research, evidence, and decision rules throughout Explore',
    '## Use upstream OpenSpec Explore',
    '## Confirm meaning before a durable write',
  ]) assert.ok(planning.includes(heading), `missing ${heading}`);
  assert.match(research, /canonical evidence and consequential-decision method/u);
  assert.match(research, /does not own exploratory conversation\s+or project investigation in general/u);
  assert.match(planning, /same rules may apply directly in execution, review, or another\s+workflow without activating OpenSpec Explore/u);
  assert.match(planning, /does not edit or expand the\s+installed upstream skill/u);
  assert.match(planning, /narrows\s+the upstream skill's general allowance to create requested OpenSpec artifacts/u);
  assert.match(planning, /Explore creates no artifact and returns proposed content only/u);
  assert.match(planning, /workflow alone obtains any required confirmation, runs mutation\s+admission, emits the state declaration, and writes/u);
  for (const body of Object.values(consumers)) {
    assert.match(body, /research-and-decisions\.md#research-and-decisions/u);
    assert.match(body, /planning-and-exploration\.md#planning-and-exploration/u);
    for (const label of [
      '**Planning and exploration:**',
      '**Research, evidence, and decisions:**',
      '**OpenSpec Explore:**',
    ]) assert.ok(body.includes(label), `consumer omits ${label}`);
  }
  for (const name of ['capture', 'roadmap', 'initiate', 'planReview']) {
    assert.match(consumers[name], /installed `openspec-explore` skill/u, `${name} omits direct upstream Explore activation`);
    assert.match(consumers[name], /\.\.\/openspec-explore\/SKILL\.md/u, `${name} omits the upstream Explore skill link`);
  }
  for (const name of ['update', 'execute', 'changeReview']) {
    assert.doesNotMatch(consumers[name], /installed `openspec-explore`/u, `${name} must not activate upstream Explore`);
  }
  assert.match(consumers.capture, /evidence as capture, roadmap, change, or experiment authority/u);
  assert.match(consumers.roadmap, /evidence\s+supplies neither owner approval nor later lifecycle authority/u);
  assert.match(consumers.initiate, /frozen claims and evidence-reuse limits/u);
  assert.match(consumers.planReview, /cheaper faithful method/u);
  assert.match(consumers.execute, /declared\s+stopping/u);
  assert.match(consumers.changeReview, /supported within tested conditions/u);
});

test('lifecycle procedures activate the shared standards at the moment of use', () => {
  const procedure = {
    capture: consumers.capture.slice(consumers.capture.indexOf('## 2. Gather evidence and research')),
    roadmap: consumers.roadmap.slice(consumers.roadmap.indexOf('## Authoring procedure')),
    initiate: consumers.initiate.slice(consumers.initiate.indexOf('## Develop the intended planning meaning')),
    update: consumers.update.slice(consumers.update.indexOf('## Procedure')),
    planReview: consumers.planReview.slice(consumers.planReview.indexOf('## Preflight and Stage 1')),
    execute: consumers.execute.slice(consumers.execute.indexOf('## Procedure')),
    changeReview: consumers.changeReview.slice(consumers.changeReview.indexOf('## Preflight and Stage 1')),
  };

  for (const [name, body] of Object.entries(procedure)) {
    assert.match(body, /research-and-decisions\.md#research-and-decisions/u, `${name} procedure omits research activation`);
  }
  for (const name of ['capture', 'roadmap', 'initiate']) {
    assert.match(procedure[name], /planning-and-exploration\.md#apply-research-evidence-and-decision-rules-throughout-explore/u, `${name} procedure omits Explore activation`);
  }
  for (const name of ['update', 'execute', 'changeReview']) {
    assert.match(procedure[name], /Do not activate(?: open-ended)? OpenSpec Explore/u, `${name} procedure omits its Explore stop`);
  }
  for (const name of ['roadmap', 'initiate', 'update', 'planReview', 'changeReview']) {
    assert.match(procedure[name], /planning-and-exploration\.md#add-requirements-for-protected-planning-meaning/u, `${name} procedure omits protected-write activation`);
  }
});

test('Change Initiate develops and confirms intent before OpenSpec mechanics', () => {
  const headings = [
    '## Develop the intended planning meaning',
    '## Confirm the protected planning meaning',
    '## Authority gate and declaration',
    '## Create the OpenSpec plan',
  ];
  const positions = headings.map((heading) => consumers.initiate.indexOf(heading));
  assert.ok(positions.every((position) => position >= 0), 'Initiate omits an intent-to-artifact section');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  const develop = consumers.initiate.slice(positions[0], positions[1]);
  const create = consumers.initiate.slice(positions[3]);
  assert.match(develop, /owner-visible outcome, affected audience, boundaries/u);
  assert.match(develop, /installed `openspec-explore` skill/u);
  assert.match(develop, /research-and-decisions\.md#research-and-decisions/u);
  assert.match(develop, /Do not scaffold or write planning artifacts yet/u);
  assert.doesNotMatch(develop, /openspec new change|openspec-propose/u);
  assert.doesNotMatch(develop, /apply the standard's intact archive|exact-source closure/u);
  assert.match(develop, /do not mutate the\s+packet or planning records yet/u);
  assert.match(create, /owner-authorized standalone packet adoption/u);
  assert.match(create, /intact archive,\s+disposition record, change locator, plan link/u);
  assert.match(create, /after the admitted plan\s+artifact exists/u);
  assert.match(create, /archived packet link into that same plan before\s+validation/u);
  assert.match(create, /Protected meaning, mutation admission, and the state\s+declaration must already be complete/u);
});

test('the entry point applies research, evidence, and decision rules throughout Explore', () => {
  for (const anchor of [
    'research-and-decisions.md#research-proportionally',
    'research-and-decisions.md#develop-credible-choices-from-evidence',
    'research-and-decisions.md#validate-evidence-relative-to-its-claim',
    'research-and-decisions.md#preserve-exploratory-and-confirmatory-meaning',
    'research-and-decisions.md#stop-evidence-when-the-decision-is-resolved',
    '#confirm-meaning-before-a-durable-write',
    '#add-requirements-for-protected-planning-meaning',
  ]) assert.ok(planning.includes(anchor), `entry point omits ${anchor}`);
  assert.match(planning, /conversational stance and its integration with the\s+OpenSpec artifact universe/u);
  assert.match(planning, /no separate methodology for gathering\s+research, establishing evidence quality, or justifying a recommendation/u);
  assert.match(planning, /one proportional quality baseline, not controls activated separately\s+from Explore/u);
  assert.match(planning, /direct\s+question\s+already resolved by authoritative project evidence needs no additional\s+research/u);
  assert.match(planning, /Explore\s+does not choose the lifecycle route, disposition findings, authorize effects,\s+or create a durable record/u);
  assert.match(planning, /lifecycle workflow remains the authority and\s+record owner/u);
});

test('research and evidence persist only in the owning lifecycle record', () => {
  assert.match(research, /## Preserve research and evidence in the owning record/u);
  assert.match(research, /remain conversational until an authorized lifecycle\s+workflow preserves/u);
  assert.match(research, /Do not treat chat history\s+as a durable source of truth or create a universal research artifact/u);
  for (const destination of [
    'Improvement Capture',
    'Roadmap Develop',
    'Change planning',
    'Plan Review',
    'Change Execute or Change Review',
    'Project-wide decision',
  ]) assert.ok(research.includes(destination), `missing storage route: ${destination}`);
  assert.match(research, /outside an authorized owning workflow creates no\s+durable record/u);
  assert.match(research, /Do not save every search, raw note, or inspected source/u);
  assert.match(research, /grants no write or lifecycle authority/u);
});

test('prohibited competing mechanisms and generated-skill edits stay absent', async () => {
  const generatedExplore = await read('.agents/skills/openspec-explore/SKILL.md');
  assert.doesNotMatch(generatedExplore, /evidence-driven decision method/u);
  assert.doesNotMatch(research, /fixed option count|numeric confidence score|evidence registry/u);
  for (const body of Object.values(consumers)) {
    assert.doesNotMatch(body, /new evidence registry|mandatory research artifact|fixed option count/u);
  }
});
