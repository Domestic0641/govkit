import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');
const [initiate, review, testing, governedDelta, reviewDelta] = await Promise.all([
  read('.agents/skills/osgk-change-initiate/SKILL.md'),
  read('.agents/skills/osgk-plan-review/SKILL.md'),
  read('.openspec-kit/standards/testing-and-evidence.md'),
  read('openspec/changes/close-plan-review-obligation-and-terminal-evidence-gaps/specs/governed-work/spec.md'),
  read('openspec/changes/close-plan-review-obligation-and-terminal-evidence-gaps/specs/plan-review/spec.md')
]);

test('lifecycle consumers own direct schema-artifact checks while the report stays advisory', () => {
  for (const text of [initiate, review]) {
    assert.match(text, /schema-reported[\s\S]*(design and proposal|design[\s\S]*proposal)/u);
    assert.match(text, /exactly one Documentation Plan in design/u);
    assert.match(text, /exactly one\s+Evidence and Acceptance Plan in the proposal/u);
    assert.match(text, /missing, duplicate,[\s\S]*misplaced, unreadable,[\s\S]*structurally incomplete/u);
    assert.match(text, /Governance Qualification report remains advisory/u);
    assert.match(text, /not a\s+required input or lifecycle gate/u);
  }
  assert.doesNotMatch(initiate, /--action change-initiate/u);
});

test('recovery is identified by operational effect and routes to the canonical finite envelope', () => {
  for (const term of ['repair','correction','rerun','replacement','continuation','redrive','successor']) assert.match(review, new RegExp(`\\b${term}\\b`, 'u'));
  assert.match(review, /finite-recovery envelope/u);
  assert.match(testing, /## 5\. Recover only within approved limits/u);
  assert.doesNotMatch(review, /keyword (?:list|matching) (?:decides|classifies)/u);
  assert.match(reviewDelta, /operational effect/u);
});

test('terminal-evidence lookup is bounded, owner-aware, and separates current authority', () => {
  for (const text of [initiate, review]) {
    for (const fragment of ['canonical `evidence.md`','direct links','terminal disposition','waiver','supplement','current authority','historical evidence','unresolved link','ownership','chronology','precedence']) assert.match(text, new RegExp(fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u'), fragment);
    assert.match(text, /(unconstrained historical search|repository-wide history)/u);
  }
  assert.match(governedDelta, /terminal disposition/u);
  assert.match(reviewDelta, /terminal disposition/u);
});

test('static contracts state their bounded evidence meaning', () => {
  assert.match(review, /do not create a local\s+recovery policy or keyword classifier/u);
  assert.match(governedDelta + reviewDelta, /(unconstrained historical search|repository-wide historical search)/u);
});
