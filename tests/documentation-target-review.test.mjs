import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');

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
