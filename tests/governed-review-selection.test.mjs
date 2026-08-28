import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const profilePath = '.openspec-kit/standards/isolated-agent-profiles.md';
const reviewPath = '.openspec-kit/standards/review-and-response.md';
const workflowPaths = {
  roadmap: '.agents/skills/osgk-roadmap-develop/SKILL.md',
  plan: '.agents/skills/osgk-plan-review/SKILL.md',
  change: '.agents/skills/osgk-change-review/SKILL.md',
};

test('one canonical owner-selection authority exposes supported Codex choices', async () => {
  const standard = await readFile(profilePath, 'utf8');
  const config = JSON.parse(await readFile('.openspec-kit/config/isolated-agent-profiles.json', 'utf8'));
  const codex = config.harnesses.codex;

  assert.match(standard, /The owner chooses the model for an isolated lifecycle review/);
  assert.match(standard, /sole model-selection authority/);
  assert.deepEqual(codex['stage-1-reviewer'].supported_choices.models, [
    'gpt-5.6-luna', 'gpt-5.6-terra', 'gpt-5.6-sol'
  ]);
  assert.deepEqual(codex['stage-1-reviewer'].supported_choices.reasoning, [
    'low', 'medium', 'high', 'xhigh'
  ]);
  assert.equal(codex.dispatch, 'internal-subagent-only');
  assert.equal(config.profiles['stage-1-reviewer'].permissions, 'read-only');
  assert.doesNotMatch(standard, /^\| Producer model \|/m);
  assert.equal(Object.hasOwn(codex, 'producer-reviewer-map'), false);
});

test('selection precedence is current Direction, controlling plan, then owner question', async () => {
  const standard = await readFile(profilePath, 'utf8');
  const current = standard.indexOf('current owner Direction');
  const plan = standard.indexOf('currently controlling approved plan');
  const ask = standard.indexOf('Which model and reasoning level should I use');
  assert.ok(current > 0 && plan > current && ask > plan);
  assert.match(standard, /do not\s+ask again/);
  assert.match(standard, /Human entry and context-integrated Stage 1[\s\S]*ask\s+no reviewer-model question/);
  assert.match(standard, /ambiguous or unsupported interactive answer stops before dispatch/);
});

test('optional plan selection is readable, scoped, validated, and not inherited', async () => {
  const standard = await readFile(profilePath, 'utf8');
  const planReview = await readFile(workflowPaths.plan, 'utf8');
  assert.match(standard, /## Review configuration/);
  assert.match(standard, /\*\*Isolated Stage 1 reviewer:\*\*/);
  assert.match(standard, /section is optional and scoped only to isolated lifecycle Stage 1/);
  assert.match(standard, /Missing means ask\s+later if isolation is selected, not choose a default/);
  assert.match(standard, /Do not inherit it from superseded plans, archived or unrelated changes/);
  assert.match(standard, /same still-valid plan choice may\s+serve repeated eligible isolated reviews/);
  assert.match(planReview, /validate its one model\/reasoning pair against the active harness/);
});

test('current owner override and frozen evidence conflict have distinct routes', async () => {
  const standard = await readFile(profilePath, 'utf8');
  assert.match(standard, /current explicit owner choice normally overrides the plan/);
  assert.match(standard, /record\s+names the override/);
  assert.match(standard, /frozen by an experiment or\s+another protected evidence contract/);
  assert.match(standard, /Route the\s+conflict through the plan or evidence correction mechanism/);
});

test('producer configuration cannot select a reviewer and helper remains diagnostic', async () => {
  const standard = await readFile(profilePath, 'utf8');
  const shared = await readFile(reviewPath, 'utf8');
  assert.match(standard, /Producer model or reasoning[\s\S]*never selects the lifecycle reviewer/);
  assert.match(standard, /Do not invoke\s+`codex-current-config\.mjs` for reviewer selection/);
  assert.match(standard, /remains available for qualified\s+runtime evidence, experiment forensics, and diagnostics/);
  assert.doesNotMatch(shared, /operational Producer|applying the mapping|Producer fallback/);
  assert.match(shared, /current explicit owner choice, otherwise the\s+controlling approved plan choice, otherwise one owner question/);
});

test('records preserve owner source, selected, requested, actual, and unavailable actual', async () => {
  const standard = await readFile(profilePath, 'utf8');
  for (const phrase of [
    'owner selection source', 'selected model and reasoning',
    'requested model and reasoning', 'actual model and reasoning'
  ]) assert.match(standard, new RegExp(phrase));
  assert.match(standard, /plan and checkpoint/);
  assert.match(standard, /does not establish actual runtime identity/);
  assert.match(standard, /Leave actual\s+unavailable when no independent source exposes it/);
});

test('Fresh Reader is separate, automatic, Terra medium, and plan-independent', async () => {
  const standard = await readFile(profilePath, 'utf8');
  const config = JSON.parse(await readFile('.openspec-kit/config/isolated-agent-profiles.json', 'utf8'));
  assert.deepEqual(config.harnesses.codex['fresh-reader'], {
    model: 'gpt-5.6-terra', reasoning: 'medium'
  });
  assert.match(standard, /Do not ask the owner\s+to select it, read a lifecycle plan choice, or derive it from the producer/);
  for (const phrase of ['fresh-context', 'read-only', 'Documentation-owned', 'documentation packet', 'comprehension-only']) {
    assert.match(standard, new RegExp(phrase));
  }
  assert.match(standard, /skipped independent check and its\s+limitation/);
});

test('review consumers remain thin and automatic isolation remains internal-only', async () => {
  for (const [name, path] of Object.entries(workflowPaths)) {
    const workflow = await readFile(path, 'utf8');
    assert.match(workflow, /profile standard/);
    assert.match(workflow, /exactly one\s+internal subagent/);
    assert.match(workflow, /Never launch\s+another harness or\s+agent CLI/);
    assert.doesNotMatch(workflow, /current owner Direction[\s\S]*controlling approved plan[\s\S]*Which model/, `${name} duplicates precedence`);
    assert.doesNotMatch(workflow, /codex-current-config\.mjs/, `${name} couples producer discovery`);
  }
});

test('context-integrated and unbounded routing behavior is unchanged', async () => {
  const shared = await readFile(reviewPath, 'utf8');
  assert.match(shared, /Human entry uses context-integrated Stage 1/);
  assert.match(shared, /Automatic Change Review uses isolated Stage 1 for `new` or `effectively new`/);
  assert.match(shared, /Automatic Roadmap and Plan Review stays context-integrated for Verification/);
  assert.match(shared, /`unbounded` coverage stops/);
});
