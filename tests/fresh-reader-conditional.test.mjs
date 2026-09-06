import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const standard = await readFile('.openspec-kit/standards/documentation.md', 'utf8');
const manage = await readFile('.agents/skills/osgk-manage-documentation/SKILL.md', 'utf8');
const execute = await readFile('.agents/skills/osgk-change-execute/SKILL.md', 'utf8');
const guide = await readFile('.openspec-kit/docs/documentation-management.md', 'utf8');
const review = await readFile('.openspec-kit/standards/review-and-response.md', 'utf8');
const profile = await readFile('.openspec-kit/standards/isolated-agent-profiles.md', 'utf8');
const initiate = await readFile('.agents/skills/osgk-change-initiate/SKILL.md', 'utf8');
const update = await readFile('.agents/skills/osgk-change-update/SKILL.md', 'utf8');
const fixtures = JSON.parse(await readFile('tests/fresh-reader-conditional-fixtures.json', 'utf8'));

test('each dispatch trigger has one positive and adjacent-negative case', () => {
  assert.deepEqual(fixtures.dispatch.map(({ trigger }) => trigger), [
    'owner-guidance', 'routing-permissions', 'bounded-supplied-journey', 'unresolved-high-risk-density'
  ]);
  for (const item of fixtures.dispatch) {
    assert.ok(item.positive.length > 20, `${item.trigger} lacks a positive case`);
    assert.ok(item.negative.length > 20, `${item.trigger} lacks an adjacent-negative case`);
  }
  for (const phrase of [
    'materially new or rewritten owner guidance',
    'route- or permission-heavy agent instructions',
    'bounded journey through supplied passages and links',
    'unresolved high-risk density'
  ]) assert.match(standard, new RegExp(phrase));
  assert.match(standard, /do not trigger independent reading by\s+themselves/);
});

test('dispatch waits for stability and reruns only after material change', () => {
  assert.equal(fixtures.timing.dispatch, 'after-stable-packet');
  assert.match(standard, /Wait until the passages, reader task, necessary links, and scope limits are\s+final/);
  for (const surface of [manage, execute]) assert.match(surface, /writing-evaluation procedure/);
  assert.match(fixtures.rerun.material, /requires a rerun/);
  assert.match(fixtures.rerun.immaterial, /no rerun/);
  assert.match(standard, /formatting,\s+typo, link-label, or other immaterial corrections/);
});

test('reader packet is targeted, advisory, and profile-neutral', () => {
  assert.match(standard, /observable comprehension\s+failure/);
  assert.match(standard, /findings and dispositions, overlap, resulting action/);
  assert.match(standard, /findings and dispositions/);
  assert.match(standard, /responsible workflow must[\s\S]*approved meaning/);
  assert.match(standard, /questions about the specific comprehension risk/);
  assert.equal(fixtures.questions.length, 2);
  assert.match(review, /conditional Fresh Reader decision/);
  assert.match(guide, /writing-evaluation procedure/);
  assert.match(profile, /always requests\s+`gpt-5\.6-terra` with low reasoning/);
  assert.equal(fixtures.profile.model, 'gpt-5.6-terra');
  assert.equal(fixtures.profile.reasoning, 'low');
});

test('generic policy has one owner and consumers remain concise', () => {
  assert.match(review, /materiality and\s+rerun criteria/);
  assert.match(review, /generic evidence\s+fields/);
  assert.match(review, /Standalone\s+assessment and execution own exact stable-packet timing/);
  assert.match(review, /comment disposition,\s+correction handling, and evidence location/);
  assert.match(guide, /writing-evaluation procedure/);
  assert.doesNotMatch(guide, /materiality and\s+rerun criteria|generic evidence\s+fields/);
});

test('writing evaluation is ordered and does not simulate independence', () => {
  for (const heading of [
    '#### Step 1: Evaluate and correct in context',
    '#### Step 2: Decide whether independent reading is necessary',
    '#### Step 3: Run the independent reading or record why it was skipped',
    '#### Step 4: Disposition findings through the governing workflow'
  ]) assert.ok(standard.includes(heading), `missing ${heading}`);
  assert.match(standard, /instructions in the order readers need them/);
  assert.match(standard, /### Keep reusable knowledge with one owner/);
  assert.match(standard, /choose one document\s+to contain it completely/);
  assert.match(standard, /record the skipped independent check\s+and limitation/);
  assert.doesNotMatch(standard, /simulated-reader/);
  assert.doesNotMatch(profile, /simulated-reader/);
});

test('core rules cover usable links and protected planning gets only the in-context step', () => {
  assert.match(standard, /Make link text state what the destination provides/);
  assert.match(standard, /contains the information the link\s+promises/);
  for (const workflow of [initiate, update]) {
    assert.match(workflow, /in-context writing step/);
    assert.match(workflow, /protected meaning remains unchanged/);
    assert.match(workflow, /does\s+not dispatch a Fresh Reader/);
    assert.doesNotMatch(workflow, /writing-evaluation procedure/);
  }
  assert.match(initiate, /Re-enter the existing\s+confirmation route for any possible meaning change/);
  assert.match(update, /Route any possible\s+meaning change through the existing confirmation and Plan Review controls/);
});

test('human guide presents two routes and execute stays concise', () => {
  assert.deepEqual(fixtures.routes, ['governed-change', 'standalone-documentation']);
  assert.match(guide, /## Manage documentation during an OpenSpec change/);
  assert.match(guide, /## Manage documentation as standalone work/);
  const executeStep = execute.match(/5\. For substantive writing,[\s\S]*?(?=\n6\.)/)?.[0] ?? '';
  assert.match(executeStep, /writing-evaluation procedure/);
  assert.doesNotMatch(executeStep, /same-context|Fresh Reader|trigger|stable packet/);
});
