import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');

test('small durable documents receive proportional producer proof only', async () => {
  const standard = await read('.openspec-kit/standards/documentation.md');
  assert.match(standard, /small, already-clear change needs\s+only the smallest useful check/);
  assert.match(standard, /evaluation does not by\s+itself dispatch a Fresh Reader/);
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
  assert.match(shared, /rerun the producer evaluation as though Review were the producer/);
  assert.match(shared, /dispatch a Fresh Reader merely because documentation is affected/);
  assert.match(shared, /infer Human Acceptance/);
  assert.doesNotMatch(shared, /documentation lens|three lenses/i);
});

test('Plan Review rejects each requested prospective and artifact defect', async () => {
  const [spec, skill] = await Promise.all([
    read('openspec/changes/make-communication-simple-and-keep-documentation-with-owner/specs/plan-review/spec.md'),
    read('.agents/skills/osgk-plan-review/SKILL.md'),
  ]);
  assert.match(spec, /plan materially changes reusable knowledge but omits one directly affected consumer[\s\S]+rejects the Documentation Plan as incomplete/);
  assert.match(spec, /structure that hides prerequisites, duplicates the canonical procedure, or makes the procedure materially difficult to follow[\s\S]+prospective documentation-design defect/);
  assert.match(spec, /Documentation Plan is substantively correct but its planning artifacts are materially opaque[\s\S]+planning-artifact readability or documentation defect separately/);
  assert.match(skill, /Block stability for a material\s+defect in either target and route correction through Change Update/);
});

test('Change Review rejects each requested delivery and conformity defect', async () => {
  const [spec, skill] = await Promise.all([
    read('openspec/changes/make-communication-simple-and-keep-documentation-with-owner/specs/change-review/spec.md'),
    read('.agents/skills/osgk-change-review/SKILL.md'),
  ]);
  assert.match(spec, /all planned documentation tasks are checked but one consumer repeats most of its canonical owner's procedure[\s\S]+fails the normative delivered-documentation assessment/);
  assert.match(spec, /delivery exactly matches the approved plan but the resulting procedure materially violates[\s\S]+routes it as a plan or implementation-only correction/);
  assert.match(spec, /individual changed documents are sound but one approved Documentation Plan action was not delivered[\s\S]+fails approved-plan conformity/);
  assert.match(skill, /implementation\s+defect uses the existing Execute correction route[\s\S]+plan defect uses\s+Change Update/);
});

test('Roadmap Review rejects copied support reasoning and owner-opaque strategy', async () => {
  const [spec, skill] = await Promise.all([
    read('openspec/changes/make-communication-simple-and-keep-documentation-with-owner/specs/roadmap-development/spec.md'),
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

test('Improvement Capture evaluates actual packet before checkpoint without Fresh Reader', async () => {
  const capture = await read('.agents/skills/osgk-improvement-capture/SKILL.md');
  const preApproval = capture.match(/## 6\. Review the proposal in context[\s\S]*?(?=\n## 7\.)/)?.[0] ?? '';
  const write = capture.match(/## 8\. Write and verify the approved packet[\s\S]*?(?=\n## 9\.)/)?.[0] ?? '';
  assert.match(preApproval, /review-and-response\.md#stage-1--inspect-and-challenge/);
  assert.match(preApproval, /documentation\.md#documentation-requirements/);
  assert.match(preApproval, /always context-integrated/);
  assert.match(write, /documentation\.md#produce-and-evaluate-the-documentation/);
  assert.match(write, /actual new or materially revised `improvement\.md`, `evidence\.md`,\s+`support-brief\.md`/);
  assert.match(write, /Before representing the written packet as ready for checkpoint/);
  assert.match(write, /This step dispatches no Fresh Reader/);
  assert.match(write, /stop through Capture's existing exact owner-decision route/);
});
