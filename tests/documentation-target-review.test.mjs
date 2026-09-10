import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');
const slug = heading => heading.toLowerCase().trim().replace(/[`*_]/g, '').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
const documentationConsumers = [
  'AGENTS.md', '.openspec-kit/GOVERNANCE.md', '.openspec-kit/templates/agents-block.md',
  '.openspec-kit/standards/documentation-map.md', '.openspec-kit/standards/planning-and-exploration.md',
  '.openspec-kit/standards/review-and-response.md', '.openspec-kit/README.md', 'docs/README.md',
  '.openspec-kit/docs/documentation-management.md',
  '.agents/skills/osgk-manage-documentation/SKILL.md', '.agents/skills/osgk-change-initiate/SKILL.md',
  '.agents/skills/osgk-change-update/SKILL.md', '.agents/skills/osgk-change-execute/SKILL.md',
  '.agents/skills/osgk-plan-review/SKILL.md', '.agents/skills/osgk-change-review/SKILL.md',
  '.agents/skills/osgk-roadmap-develop/SKILL.md', '.agents/skills/osgk-change-complete/SKILL.md',
];

test('Documentation links and generated locators resolve to the canonical owner', async () => {
  const [documentation, sourceText, generatedText, catalog] = await Promise.all([
    read('.openspec-kit/standards/documentation.md'),
    read('.openspec-kit/config/governance-qualification/rules.json'),
    read('.openspec-kit/config/governance-qualification/rules.generated.json'),
    read('.openspec-kit/docs/generated/governance-qualification-rules.md'),
  ]);
  const anchors = new Set([...documentation.matchAll(/^#{1,6}\s+(.+)$/gm)].map(match => slug(match[1])));
  for (const path of documentationConsumers) {
    const text = await read(path);
    for (const match of text.matchAll(/(?:\.\.\/)*documentation\.md#([a-z0-9-]+)/g)) {
      assert.ok(anchors.has(match[1]), `${path} has stale Documentation anchor #${match[1]}`);
    }
  }
  const source = JSON.parse(sourceText);
  const generated = JSON.parse(generatedText);
  const rule = source.rules.find(item => item.id === 'documentation-plan');
  assert.match(rule.source, /#record-the-documentation-plan$/);
  assert.equal(rule.nextLookup, rule.source);
  assert.ok(generated.rules.some(item => item.id === 'documentation-plan' && item.source === rule.source && item.nextLookup === rule.nextLookup));
  assert.match(catalog, /#record-the-documentation-plan\)/);
});

test('retired Documentation taxonomy stays absent while canonical coverage remains', async () => {
  const paths = ['.openspec-kit/GOVERNANCE.md', '.openspec-kit/standards/documentation.md', '.openspec-kit/standards/planning-and-exploration.md', '.openspec-kit/templates/agents-block.md', ...documentationConsumers.filter(path => path.startsWith('.agents/'))];
  for (const path of new Set(paths)) assert.doesNotMatch(await read(path), /three (?:documentation |assessment )?lenses|assess-documentation-through-three-lenses/i, path);
  const documentation = await read('.openspec-kit/standards/documentation.md');
  for (const risk of ['complete, accurate, and current', 'effective for its reader', 'Organize documentation and relationships']) assert.ok(documentation.includes(risk), risk);
});

test('small durable documents receive proportional rewrite proof only', async () => {
  const standard = await read('.openspec-kit/standards/documentation.md');
  assert.match(standard, /small or already-clear passage still\s+receives an attempt/);
  assert.match(standard, /genuine rewrite attempt/);
  assert.match(standard, /Do not add a generic “perform writing process”\s+task/);
});

test('Documentation Plan exposes material result shape without ceremonial work', async () => {
  const standard = await read('.openspec-kit/standards/documentation.md');
  for (const phrase of [
    'complete explanation will live', 'directly affected consumers retain',
    'added, moved, split, combined, removed', 'entry-\npoint or navigation effects',
    'followability', 'progressive-disclosure or audience-separation',
  ]) assert.match(standard, new RegExp(phrase));
  assert.match(standard, /Every non-`NONE` documentation action and its proof must become delivery work/);
  assert.match(standard, /Do not add a generic “perform writing process”\s+task/);
  assert.match(standard, /small local edit with no reusable-content relationship\s+remains lightweight/);
});

test('shared Stage 1 owns target-sensitive documentation review and role separation', async () => {
  const shared = await read('.openspec-kit/standards/review-and-response.md');
  assert.match(shared, /### Apply Documentation according to the review target/);
  assert.match(shared, /#### For a planning target[\s\S]+prospective governance and design review/);
  assert.match(shared, /#### For a delivered target[\s\S]+completed checkbox is not proof/);
  assert.match(shared, /A correct Documentation Plan does not prove/);
  assert.match(shared, /Readable planning artifacts do not prove/);
  assert.match(shared, /Conformity with a flawed\s+plan does not prove quality/);
  assert.match(shared, /#### Keep lifecycle review in its role/);
  assert.match(shared, /replace the producer's same-context rewrite/);
  assert.match(shared, /Review independently verifies the actual resulting text/);
  assert.match(shared, /infer Human Acceptance/);
  assert.doesNotMatch(shared, /documentation lens|three lenses/i);
});

test('Plan Review rejects each requested prospective and artifact defect', async () => {
  const [spec, skill] = await Promise.all([
    read('openspec/specs/plan-review/spec.md'),
    read('.agents/skills/osgk-plan-review/SKILL.md'),
  ]);
  assert.match(spec, /plan materially changes reusable knowledge but omits one directly affected consumer[\s\S]+rejects the Documentation Plan as incomplete/);
  assert.match(spec, /structure that hides prerequisites, duplicates the canonical procedure, or makes the procedure materially difficult to follow[\s\S]+prospective documentation-design defect/);
  assert.match(spec, /Documentation Plan is substantively correct but its planning artifacts are materially opaque[\s\S]+planning-artifact readability or documentation defect separately/);
  assert.match(skill, /Block stability for a material\s+defect in either target and route correction through Change Update/);
});

test('Change Review rejects each requested delivery and conformity defect', async () => {
  const [spec, skill] = await Promise.all([
    read('openspec/specs/change-review/spec.md'),
    read('.agents/skills/osgk-change-review/SKILL.md'),
  ]);
  assert.match(spec, /all planned documentation tasks are checked but one consumer repeats most of its canonical owner's procedure[\s\S]+fails the normative delivered-documentation assessment/);
  assert.match(spec, /delivery exactly matches the approved plan but the resulting procedure materially violates[\s\S]+routes it as a plan or implementation-only correction/);
  assert.match(spec, /individual changed documents are sound but one approved Documentation Plan action was not delivered[\s\S]+fails approved-plan conformity/);
  assert.match(skill, /implementation\s+defect uses the existing Execute correction route[\s\S]+plan defect uses\s+Change Update/);
});

test('Roadmap Review rejects copied support reasoning and owner-opaque strategy', async () => {
  const [spec, skill] = await Promise.all([
    read('openspec/specs/roadmap-development/spec.md'),
    read('.agents/skills/osgk-roadmap-develop/SKILL.md'),
  ]);
  assert.match(spec, /reasoning is copied into roadmap or support surfaces despite a complete canonical owner elsewhere[\s\S]+relationship defect/);
  assert.match(spec, /correct strategy but presents internal machinery before the practical objective and sequence[\s\S]+Planning's owner-readable contract and routes the material correction to Authoring/);
  assert.match(skill, /roadmap-developed reasoning belongs in `roadmap\.md` or[\s\S]+returns to Authoring/);
});

test('review wrappers name concrete targets and existing consequences', async () => {
  const [plan, change, roadmap] = await Promise.all([
    read('.agents/skills/osgk-plan-review/SKILL.md'),
    read('.agents/skills/osgk-change-review/SKILL.md'),
    read('.agents/skills/osgk-roadmap-develop/SKILL.md'),
  ]);
  for (const wrapper of [plan, change, roadmap]) assert.match(wrapper, /review-and-response\.md#apply-documentation-according-to-the-review-target/);
  assert.match(plan, /complete Documentation Plan[\s\S]+schema-\s+reported proposal, design, deltas, task ledger[\s\S]+route correction through Change Update/);
  assert.match(change, /approved Documentation Plan, tasks, proof[\s\S]+every new or materially revised document[\s\S]+implementation\s+defect uses the existing Execute correction route[\s\S]+plan defect uses\s+Change Update/);
  assert.match(roadmap, /roadmap-developed reasoning belongs in `roadmap\.md`[\s\S]+actual `roadmap\.md`[\s\S]+returns to Authoring/);
  for (const wrapper of [plan, change, roadmap]) {
    assert.doesNotMatch(wrapper, /factual accuracy and currency, intended-reader effectiveness/);
    assert.doesNotMatch(wrapper, /dispatch.*Fresh Reader merely because documentation/);
  }
});

test('Improvement Capture rewrites actual packet before checkpoint without a writing reviewer', async () => {
  const capture = await read('.agents/skills/osgk-improvement-capture/SKILL.md');
  const preApproval = capture.match(/## 6\. Review the proposal in context[\s\S]*?(?=\n## 7\.)/)?.[0] ?? '';
  const write = capture.match(/## 8\. Write and verify the approved packet[\s\S]*?(?=\n## 9\.)/)?.[0] ?? '';
  assert.match(preApproval, /review-and-response\.md#stage-1--inspect-and-challenge/);
  assert.match(preApproval, /documentation\.md#documentation-requirements/);
  assert.match(preApproval, /always context-integrated/);
  assert.match(write, /osgk-same-context-rewrite\/SKILL\.md/);
  assert.match(write, /actual\s+new or materially revised `improvement\.md`, `evidence\.md`,\s+`support-brief\.md`/);
  assert.match(write, /Before representing the written packet as ready for checkpoint/);
  assert.match(write, /dispatches no writing reviewer/);
  assert.match(write, /stop through Capture's existing exact owner-decision route/);
});
