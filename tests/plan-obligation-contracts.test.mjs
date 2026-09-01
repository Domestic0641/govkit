import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');
const [initiate, review, planning, testing, governedDelta, reviewDelta] = await Promise.all([
  read('.agents/skills/osgk-change-initiate/SKILL.md'),
  read('.agents/skills/osgk-plan-review/SKILL.md'),
  read('.openspec-kit/standards/planning-and-exploration.md'),
  read('.openspec-kit/standards/testing-and-evidence.md'),
  read('openspec/changes/close-plan-review-obligation-and-terminal-evidence-gaps/specs/governed-work/spec.md'),
  read('openspec/changes/close-plan-review-obligation-and-terminal-evidence-gaps/specs/plan-review/spec.md')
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
  }
  assert.doesNotMatch(initiate, /--action change-initiate/u);
});

test('recovery is identified by operational effect and routes to the canonical finite envelope', () => {
  for (const term of ['repair','correction','rerun','replacement','continuation','redrive','successor']) assert.match(testing, new RegExp(`\\b${term}\\b`, 'u'));
  assert.match(review, /finite-recovery\s+rule/u);
  assert.match(testing, /## 5\. Recover only within approved limits/u);
  assert.doesNotMatch(review, /keyword (?:list|matching) (?:decides|classifies)/u);
  assert.match(reviewDelta, /operational effect/u);
});

test('terminal-evidence lookup is bounded, owner-aware, and separates current authority', () => {
  for (const text of [initiate, review]) assert.match(text, /reuse-earlier-governed-evidence-truthfully/u);
  for (const fragment of ["cited change's `evidence.md`",'direct links','terminal result','waiver','supplement','current owner decision','chronology','precedence']) assert.match(testing, new RegExp(fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u'), fragment);
  assert.match(testing, /unrelated repository history/u);
  assert.match(governedDelta, /terminal disposition/u);
  assert.match(reviewDelta, /terminal disposition/u);
});

test('static contracts state their bounded evidence meaning', () => {
  assert.match(testing, /For an experiment, find every path that can try again/u);
  assert.match(governedDelta + reviewDelta, /(unconstrained historical search|repository-wide historical search)/u);
});
