import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(path, 'utf8');
const fixtures = JSON.parse(await read('tests/adaptive-confirmations-fixtures.json'));

function routeUpdate({ packet, presenter }) {
  if (packet === 'incomplete') return { route: 'review-or-governance', briefing: false };
  if (packet === 'direct-governance' && presenter === 'update') return { route: 'confirm', briefing: true };
  return { route: 'update', briefing: false };
}

test('the canonical contract requires complete meaning with adaptive presentation', async () => {
  const planning = await read('.openspec-kit/standards/planning-and-exploration.md');
  for (const phrase of [
    'adapt its structure, order, headings, and length',
    'complexity, novelty, risk, and consequence',
    'stay concise for a simple case',
    'without omitting material meaning from a',
    'copying an artifact template or fixed field report',
    'The authorization summary supplements the explanation',
  ]) assert.match(planning, new RegExp(phrase, 'u'));

  const simple = fixtures.initiation.find(({ name }) => name === 'simple');
  const complex = fixtures.initiation.find(({ name }) => name === 'complex');
  for (const required of ['outcome', 'preserved-boundary', 'standalone-objective', 'effects', 'acceptance', 'sequence']) {
    assert.ok(simple.meaning.includes(required));
    assert.ok(complex.meaning.includes(required));
  }
  assert.ok(complex.meaning.length > simple.meaning.length);
  assert.notDeepEqual(complex.presentation, simple.presentation);
});

test('the five-field footer is ordered and pre-approval authority stays requested', async () => {
  const planning = await read('.openspec-kit/standards/planning-and-exploration.md');
  const labels = ['**Scope:**', '**Authority:**', '**Intended mutation surfaces:**', '**Excluded authority:**', '**Requested sequence:**'];
  const positions = labels.map((label) => planning.indexOf(label));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.match(planning, /Authorized sequence:[\s\S]*only when exact earlier\n\s+Direction/u);
  assert.doesNotMatch(fixtures.improvement.footer.join(' '), /authorized-sequence/u);
});

test('Improvement Capture is evidence-led and keeps its footer brief', async () => {
  const skill = await read('.agents/skills/osgk-improvement-capture/SKILL.md');
  const guide = await read('.openspec-kit/docs/improvement-proposals.md');
  const standard = await read('.openspec-kit/standards/improvement-proposals.md');
  for (const phrase of ['evidence, limitations, recommendation', 'value, ownership, roadmap', 'advisory status']) {
    assert.match(skill, new RegExp(phrase, 'u'));
  }
  assert.match(guide, /The summary names the scope, owner, classification/u);
  assert.match(standard, /authorization summary[\s\S]*authority not granted/u);
  assert.equal(fixtures.improvement.footer.length, 5);
  assert.ok(fixtures.improvement.meaning.includes('advisory-status'));
});

test('Review owns correction previews and Update does not repeat or reconstruct them', async () => {
  const shared = await read('.openspec-kit/standards/review-and-response.md');
  const planReview = await read('.agents/skills/osgk-plan-review/SKILL.md');
  const changeReview = await read('.agents/skills/osgk-change-review/SKILL.md');
  const update = await read('.agents/skills/osgk-change-update/SKILL.md');
  assert.ok(shared.indexOf('Stage 2 receives supplied human input directly') < shared.indexOf('Stage 2 owns the\nowner briefing'));
  assert.match(shared, /After that assessment, when the selected response would change protected/u);
  for (const review of [planReview, changeReview]) {
    assert.match(review, /#add-requirements-for-protected-planning-meaning/u);
    assert.match(review, /shared Stage 2 confirmation route/u);
    assert.doesNotMatch(review, /Explain each correction\n\s+concretely/u);
  }
  assert.match(update, /without reconstructing or presenting an Update-owned\n\s+briefing/u);
  assert.match(update, /without repeating the briefing/u);
  assert.match(update, /exact direct Governance route explicitly\n\s+designates Change Update/u);

  for (const fixture of fixtures.reviewUpdate) {
    const actual = routeUpdate(fixture);
    assert.equal(actual.route, fixture.route, fixture.case);
    assert.equal(actual.briefing, fixture.updateBriefing, fixture.case);
  }
});

test('confirmation remains distinct from both canonical governance controls', async () => {
  const planning = await read('.openspec-kit/standards/planning-and-exploration.md');
  const governance = await read('.openspec-kit/GOVERNANCE.md');
  assert.match(planning, /The explanation helps the owner understand and decide the proposal/u);
  assert.match(planning, /fixed\nstate declaration and final footer only report the workflow's current status\nand authority/u);
  for (const label of ['Phase', 'Lifecycle position / gate', 'Approval evidence', 'Mode', 'Change / roadmap', 'Approved scope', 'Checkpoint / commit']) {
    assert.match(governance, new RegExp(`\\*\\*${label.replace('/', '\\/')}?:?\\*\\*`, 'u'));
  }
  assert.match(governance, /The footer omits `Approved scope`/u);
});

test('protected planning is an extension of one durable-write confirmation', async () => {
  const planning = await read('.openspec-kit/standards/planning-and-exploration.md');
  assert.match(planning, /## Confirm meaning before a durable write/u);
  assert.match(planning, /### Add requirements for protected planning meaning/u);
  assert.match(planning, /Every protected-planning write is a durable write; not every durable write\s+changes protected planning meaning/u);
  assert.match(planning, /base rule and an extension,\s+not separate workflow phases or competing confirmation processes/u);
  assert.equal((planning.match(/\*\*Scope:\*\*/gu) ?? []).length, 1);
  assert.match(planning, /For every durable write, first develop and explain the proposed result/u);
});
