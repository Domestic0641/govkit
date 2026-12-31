// Anti-bloat complexity budget guardrails (capabilities/workflow.md R5).
// Caps live in protected govkit/config/gates.yaml; raising any cap requires the owner's explicit yes.
// Each change to govkit/bin/ has its own allowance, approved with its plan; the caps fail here.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parseReadableYaml} from '../../govkit/bin/lib/yaml.mjs';
import {sizeLine, binMiss, allowanceToApprove} from '../../govkit/bin/lib/deliver-core.mjs';
import {countLines} from '../../govkit/bin/lib/change-report.mjs';
import {codeSizeAllowanceProblem} from '../../tools/plan-check.mjs';

const ROOT = join(import.meta.dirname, '..', '..');
const policy = parseReadableYaml(readFileSync(join(ROOT, 'govkit/config/gates.yaml'), 'utf8'));
const caps = policy.complexity_caps ?? {};

const MAX_SCENARIOS = caps.max_scenarios;
const MAX_POLICY_LINES = caps.max_policy_lines;
const MAX_CARD_LINES = caps.max_card_lines;
const MAX_BIN_LINES = caps.max_bin_lines;
const MAX_TEST_LINES = caps.max_test_lines;

function countTreeLines(dir) {
  let total = 0;
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) total += countTreeLines(full);
    else if (entry.isFile()) total += countLines(readFileSync(full, 'utf8'));
  }
  return total;
}

function lineCapProblem(label, total, limit, key = 'limit') {
  if (!Number.isSafeInteger(limit) || limit <= 0) {
    return `${label} cap ${key} is ${JSON.stringify(limit)}; set it to a positive safe integer in govkit/config/gates.yaml`;
  }
  if (total <= 0) return `${label} counted ${total} lines (expected > 0); check the folder path before trusting cap ${limit}`;
  if (total > limit) return `${label} has ${total} lines, exceeding cap ${limit}; remove lines or ask the owner to raise the cap in govkit/config/gates.yaml`;
  return null;
}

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

test('govkit/bin/ stays within owner-only cap', () => {
  const total = countTreeLines(join(ROOT, 'govkit', 'bin'));
  assert.equal(lineCapProblem('govkit/bin/', total, MAX_BIN_LINES, 'complexity_caps.max_bin_lines'), null);
});

test('tests/ stays within owner-only cap', () => {
  const total = countTreeLines(join(ROOT, 'tests'));
  assert.equal(lineCapProblem('tests/', total, MAX_TEST_LINES, 'complexity_caps.max_test_lines'), null);
});

test('V1: line cap check rejects invalid limits and 0, passes at limit, and fails one line over with total, limit and remediation', () => {
  for (const bad of [undefined, null, '19,600', '100', 0, -1, 100.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1]) {
    const msg = lineCapProblem('sample/', 10, bad, 'complexity_caps.max_sample_lines');
    assert.ok(msg, `expected failure for limit ${String(bad)}`);
    assert.match(msg, /complexity_caps\.max_sample_lines/);
    assert.match(msg, /positive safe integer/i);
    assert.match(msg, /gates\.yaml/);
  }
  const empty = lineCapProblem('sample/', 0, 100, 'complexity_caps.max_sample_lines');
  assert.ok(empty);
  assert.match(empty, /0/);
  assert.match(empty, /100/);
  assert.equal(lineCapProblem('sample/', 100, 100, 'complexity_caps.max_sample_lines'), null);
  const over = lineCapProblem('sample/', 101, 100, 'complexity_caps.max_sample_lines');
  assert.ok(over);
  assert.match(over, /101/);
  assert.match(over, /100/);
  assert.match(over, /remove lines|raise the cap/i);
});

test('V8: govkit/bin/ allowance counts growth against the figure, with >100 lines and >25% limits', () => {
  const sum = s => `- Something else.\n- Code size: govkit/bin/ ${s} lines: for the fixes.`;
  const missed = (figure, growth, base = 100000) => binMiss({base, head: base + growth, summary: figure === null ? '' : sum(figure)})?.waiver ?? null;
  // Within the figure, or over it by at most 100 lines or at most 25%, is no miss however large the kit is. Without a figure +0 counts.
  for (const [figure, growth] of [['+50', 50], ['+50', 150], ['+500', 625], ['-200', -100], ['-500', -375], ['+0', 100], [null, 100], [null, 0]]) assert.equal(missed(figure, growth), null, `${figure}: ${growth}`);
  // More than both is a miss, also with a negative figure, and when an agreed reduction never came.
  for (const [figure, growth] of [['+50', 151], ['+500', 626], ['-200', -99], ['-500', -374], ['-200', 0], [null, 101]]) assert.equal(missed(figure, growth), `govkit/bin/ at ${100000 + growth} lines`, `${figure}: ${growth}`);
  assert.deepEqual(binMiss({base: 100, head: 251, summary: sum('+50')}), {path: 'govkit/bin/', expected: 150, actual: 251, waiver: 'govkit/bin/ at 251 lines'});
  assert.equal(sizeLine({base: 90, head: 130, summary: sum('+50')}), '- Code size: govkit/bin/ has 130 lines; growth +40, allowance +50 lines (for the fixes.)');
  assert.match(sizeLine({base: 90, head: 250, summary: sum('+50')}), /growth \+160, allowance \+50 lines \(for the fixes\.\) \(miss\)$/);
  assert.match(sizeLine({base: 90, head: 80}), /growth -10, allowance \+0 lines \(no figure in the plan\)$/);
});

test('V8: an allowance waits for the owner until the last plan they approved themselves showed that very figure and reason', () => {
  const sum = (n, why = 'for the fixes') => `- Code size: govkit/bin/ +${n} lines: ${why}`;
  const entry = (authority, shown, route = 'plan approved') => ({header: [['kind', 'approval'], ['route', route], ['authority', authority]].map(([key, value]) => ({key, value})), body: `## Shown to the owner\n  ${shown}\n`});
  const yes = entry('yes', sum(20)), auto = entry('auto-approved (all-low unprotected)', sum(20));
  for (const entries of [[], [auto], [entry('yes, plan it', sum(20), 'intent approved')], [yes, entry('yes', sum(30))]]) assert.equal(allowanceToApprove(sum(20), entries), true);
  for (const entries of [[yes], [yes, auto]]) assert.equal(allowanceToApprove(sum(20), entries), false);
  for (const other of [sum(200), sum(2), sum(20, 'for the fixes and more')]) assert.equal(allowanceToApprove(other, [yes]), true, other);
  assert.equal(allowanceToApprove('- Nothing on size.', []), false);
});

test('V8: plan check refuses a plan writing under govkit/bin/ without an allowance figure and reason', () => {
  const plan = (writes, summary = '') => ({tasks: [{write: writes}], meaning: {'Executive summary': summary}});
  assert.equal(codeSizeAllowanceProblem(plan(['docs/a.md'])), null);
  assert.match(codeSizeAllowanceProblem(plan(['govkit/bin/lib/a.mjs'])), /- Code size: govkit\/bin\/ \+<n> lines: <why>/);
  assert.match(codeSizeAllowanceProblem(plan(['govkit/'])), /- Code size: govkit\/bin\/ \+<n> lines: <why>/);
  assert.match(codeSizeAllowanceProblem(plan(['govkit/bin/lib/a.mjs'], '- Code size: govkit/bin/ +20 lines')), /needs a reason/);
  assert.equal(codeSizeAllowanceProblem(plan(['govkit/bin/lib/a.mjs'], '- Code size: govkit/bin/ +20 lines: small fix')), null);
  assert.equal(codeSizeAllowanceProblem(plan(['govkit/bin/lib/a.mjs'], '- Code size: govkit/bin/ -10 lines: cleanup')), null);
});
