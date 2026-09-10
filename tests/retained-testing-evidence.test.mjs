import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');

test('the canonical rule scales proposed, built, and retained verification', async () => {
  const standard = await read('.openspec-kit/standards/testing-and-evidence.md');
  const normalized = standard.replace(/\s+/g, ' ');
  for (const term of [
    'proposed or materially revised automated verification', 'accepted behavior',
    'credible regression risk', 'cheapest faithful method', 'accepted claim',
    'credible recurring regression risk', 'distinct value beyond other evidence',
    'cheapest faithful level', 'total recurring burden', 'intentional execution trigger',
    'condition for narrowing, consolidation, slower placement, or retirement',
  ]) assert.ok(normalized.includes(term), term);
  assert.match(standard, /Decision apparatus is disposable by default/);
  assert.match(standard, /Ordinary cheap focused checks need\s+only a brief risk-and-method explanation/);
  assert.match(standard, /does not require a registry, score, quota, per-test form, universal tier/);
});

test('the canonical rule rejects unearned breadth and permits applicable reuse', async () => {
  const standard = await read('.openspec-kit/standards/testing-and-evidence.md');
  assert.match(standard, /Run broad verification only when a named changed shared assumption/);
  assert.match(standard, /Otherwise reuse\s+unaffected evidence whose basis, assumptions, and claims still apply/);
});

test('thin lifecycle consumers apply the rule at their local boundary', async () => {
  const [initiate, review, execute, changeReview] = await Promise.all([
    read('.agents/skills/osgk-change-initiate/SKILL.md'),
    read('.agents/skills/osgk-plan-review/SKILL.md'),
    read('.agents/skills/osgk-change-execute/SKILL.md'),
    read('.agents/skills/osgk-change-review/SKILL.md'),
  ]);
  assert.match(initiate, /proposes automated verification/);
  assert.match(initiate, /materially expensive\s+retained family/);
  assert.match(review, /Independently challenge proposed verification/);
  assert.match(review, /Reject a broad rerun without a named affected shared risk/);
  assert.match(execute, /Build approved automated verification/);
  assert.match(execute, /first make the shared\s+rule and thin lifecycle invocations usable/);
  assert.match(changeReview, /Verify that delivered automated verification applies/);
  assert.match(changeReview, /one current evidence-backed decision/);
});

test('the current change preserves real conforming and nonconforming applications', async () => {
  const [evidence, findings] = await Promise.all([
    read('openspec/changes/make-retained-testing-and-evidence-proportionate/evidence.md'),
    read('openspec/changes/make-retained-testing-and-evidence-proportionate/findings.md'),
  ]);
  assert.match(findings, /Review Finding 1: The family assessment does not demonstrate the complete retention rule/);
  assert.match(findings, /omit accepted-contract ownership, distinct value beyond other evidence, cheaper alternatives, or recurring burden/);
  assert.match(evidence, /## Material family accounts/);
  for (const field of [
    'Accepted claim and recurring risk', 'Distinct value', 'Cheapest faithful level',
    'Recurring burden and trigger', 'Reconsideration condition',
  ]) assert.match(evidence, new RegExp(`\\*\\*${field}:\\*\\*`));
  assert.match(evidence, /The installed rule preceded the family assessment/);
});

test('maintainer guidance makes both execution tiers explicit', async () => {
  const guidance = await read('docs/README.md');
  assert.match(guidance, /Run `\.\/osgk-test` for the fast deterministic suite/);
  assert.match(guidance, /Run `\.\/osgk-test --integration` separately/);
  assert.match(guidance, /integration option runs the intentional\s+integration tier only/);
  assert.match(guidance, /scripts\/test-inventory\.mjs/);
});
