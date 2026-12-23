// Anti-bloat complexity budget guardrails (capabilities/workflow.md R5).
// Caps live in protected govkit/config/gates.yaml; raising any cap requires the owner's explicit yes.
// The govkit/bin/ line budget only warns, before merge; the other caps fail here.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parseReadableYaml} from '../../govkit/bin/lib/yaml.mjs';
import {sizeLine} from '../../govkit/bin/lib/deliver-core.mjs';

const ROOT = join(import.meta.dirname, '..', '..');
const policy = parseReadableYaml(readFileSync(join(ROOT, 'govkit/config/gates.yaml'), 'utf8'));
const caps = policy.complexity_caps ?? {};

const MAX_SCENARIOS = caps.max_scenarios;
const MAX_POLICY_LINES = caps.max_policy_lines;
const MAX_CARD_LINES = caps.max_card_lines;

test('capabilities/ total scenarios stay within owner-only cap', () => {
  const capDir = join(ROOT, 'capabilities');
  let scenarios = 0;
  for (const f of readdirSync(capDir).filter(x => x.endsWith('.md'))) {
    const txt = readFileSync(join(capDir, f), 'utf8');
    scenarios += (txt.match(/^#### Scenario:/gm) ?? []).length;
  }
  assert.ok(scenarios <= MAX_SCENARIOS, `capabilities/ has ${scenarios} scenarios, exceeding cap ${MAX_SCENARIOS}`);
});

test('govkit/config/gates.yaml stays within owner-only cap', () => {
  const lines = readFileSync(join(ROOT, 'govkit/config/gates.yaml'), 'utf8').split('\n').length;
  assert.ok(lines <= MAX_POLICY_LINES, `govkit/config/gates.yaml has ${lines} lines, exceeding cap ${MAX_POLICY_LINES}`);
});

test('govkit/cards/*.md stay concise within owner-only cap', () => {
  const cardDir = join(ROOT, 'govkit', 'cards');
  for (const f of readdirSync(cardDir).filter(x => x.endsWith('.md'))) {
    const lines = readFileSync(join(cardDir, f), 'utf8').trimEnd().split('\n').length;
    assert.ok(lines <= MAX_CARD_LINES, `govkit/cards/${f} has ${lines} lines, exceeding cap ${MAX_CARD_LINES}`);
  }
});

test('govkit/bin/ over its budget gives one line with total, overage, growth and reason', () => {
  const summary = '- Something else.\n- Code size: about 80 more lines, for the fixes.';
  assert.equal(sizeLine({base: 90, head: 130, max: 100, summary}), "- Code size: govkit/bin/ has 130 lines, 30 over its budget of 100; this change's own growth +40 · about 80 more lines, for the fixes.");
  assert.match(sizeLine({base: 140, head: 130, max: 100}), /30 over its budget of 100; this change's own growth -10 · the plan gives no reason$/);
});

test('govkit/bin/ gives no size line within budget, without a budget, or when untouched', () => {
  assert.equal(sizeLine({base: 90, head: 100, max: 100}), '');
  assert.equal(sizeLine({base: 90, head: 130, max: null}), '');
  assert.equal(sizeLine({max: 100}), '');
});
