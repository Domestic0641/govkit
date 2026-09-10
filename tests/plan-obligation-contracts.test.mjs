import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');
const [initiate, review, planning, operations, testing, governedSpec, reviewSpec] = await Promise.all([
  read('.agents/skills/osgk-change-initiate/SKILL.md'),
  read('.agents/skills/osgk-plan-review/SKILL.md'),
  read('.openspec-kit/standards/planning-and-exploration.md'),
  read('.openspec-kit/standards/operations-and-handoffs.md'),
  read('.openspec-kit/standards/testing-and-evidence.md'),
  read('openspec/specs/governed-work/spec.md'),
  read('openspec/specs/plan-review/spec.md')
]);

test('one shared rule owns plan-section checks while lifecycle consumers stay thin', () => {
  assert.match(planning, /## Complete a governed plan/u);
  assert.match(planning, /OpenSpec's structured Status result/u);
  assert.match(planning, /`isPlanningComplete`/u);
  assert.match(planning, /one Documentation Plan[\s\S]*one Evidence and Acceptance Plan/u);
  assert.match(planning, /missing, duplicate, misplaced, or unreadable/u);
  for (const text of [initiate, review]) {
    assert.match(text, /complete-a-governed-plan/u);
    assert.match(text, /Governance Qualification report is advice only/u);
    assert.doesNotMatch(text, /accepted-owner, scenario, operation/u);
    assert.doesNotMatch(text, /selective subtasks only/u);
    assert.doesNotMatch(text, /sequential full stable labels/u);
  }
  assert.doesNotMatch(initiate, /--action change-initiate/u);
});

test('first-plan reconciliation precedes freeze, review rigor, and isolated dispatch', () => {
  assert.match(planning, /required governance object exactly once/u);
  assert.match(planning, /sequential order for the complete\s+plan/u);
  assert.match(planning, /archive-applicability protocol/u);
  assert.match(planning, /CLI-reported tracked checkbox, including nested tasks/u);
  assert.match(planning, /independent review, finding disposition, Human Acceptance,[\s\S]*roadmap transitions out of the delivery ledger/u);
  assert.match(planning, /requesting, inferring, or recording the owner's Human Acceptance/u);
  assert.match(planning, /execution may still prepare the concrete prompts and evidence/u);
  assert.match(operations, /## Verify delta archive applicability/u);

  assert.match(initiate, /Immediately before checkpointing[\s\S]*actual schema-reported artifacts[\s\S]*full CLI-tracked task ledger/u);
  assert.match(initiate, /Return an incomplete first plan[\s\S]*shared check fails[\s\S]*do not checkpoint or hand it to review/u);

  const preflight = review.match(/## Preflight and Stage 1[\s\S]*?(?=\n## Stage 2)/u)?.[0] ?? '';
  assert.match(preflight, /actual schema-reported artifacts[\s\S]*before substantive assessment, rigor selection, or isolated reviewer\s+dispatch/u);
  assert.match(preflight, /Block stability, acceptance preview, rigor selection, and\s+reviewer configuration, packet freeze, and dispatch when the shared result\s+fails/u);
  assert.match(preflight, /incomplete first plan returns to\s+Change Initiate[\s\S]*already complete plan routes through Change\s+Update/u);
});

test('recovery is identified by operational effect and routes to the canonical finite envelope', () => {
  for (const term of ['repair','correction','rerun','replacement','continuation','redrive','successor']) assert.match(testing, new RegExp(`\\b${term}\\b`, 'u'));
  assert.match(review, /finite-recovery\s+rule/u);
  assert.match(testing, /## 5\. Recover only within approved limits/u);
  assert.doesNotMatch(review, /keyword (?:list|matching) (?:decides|classifies)/u);
  assert.match(reviewSpec, /operational effect/u);
});

test('terminal-evidence lookup is bounded, owner-aware, and separates current authority', () => {
  for (const text of [initiate, review]) assert.match(text, /reuse-earlier-governed-evidence-truthfully/u);
  for (const fragment of ["cited change's `evidence.md`",'direct links','terminal result','waiver','supplement','current owner decision','chronology','precedence']) assert.match(testing, new RegExp(fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u'), fragment);
  assert.match(testing, /unrelated repository history/u);
  assert.match(governedSpec, /terminal disposition/u);
  assert.match(reviewSpec, /terminal disposition/u);
});

test('static contracts state their bounded evidence meaning', () => {
  assert.match(testing, /For an experiment, find every path that can try again/u);
  assert.match(governedSpec + reviewSpec, /(unconstrained historical search|repository-wide historical search)/u);
});
