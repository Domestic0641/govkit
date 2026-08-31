import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(path, 'utf8');
const cases = JSON.parse(await read('tests/proof-method-selection-fixtures.json'));
const testing = await read('.openspec-kit/standards/testing-and-evidence.md');
const boundaries = await read('.openspec-kit/standards/change-boundaries.md');
const review = await read('.openspec-kit/standards/review-and-response.md');

test('path-only launcher feasibility selects ordinary observation', () => {
  assert.equal(cases.dagsterLauncher.selectedMethod, 'bounded real-use observation');
  assert.deepEqual(cases.dagsterLauncher.allowedResults, ['launched', 'did-not-launch', 'inconclusive']);
  assert.match(testing, /bounded real-use or operator smoke observation/u);
  assert.match(testing, /comparison or causal\s+attribution/u);
});

test('Preflight output validation stays distinct from proof about proof', () => {
  assert.equal(cases.preflightContract.selectedMethod, 'focused deterministic output validation');
  assert.match(cases.preflightContract.auxiliaryPrerequisite, /explicit unmet/u);
  assert.match(testing, /ability to write a\s+scorer does not independently justify/u);
  assert.match(boundaries, /separate file, module, or change does not give/u);
});

test('named high-risk contracts retain broader evidence', () => {
  for (const risk of cases.highRiskControl.namedRisks) assert.ok(testing.includes(risk));
  assert.equal(cases.highRiskControl.selectedMethod, 'affected integration and safety checks');
});

test('rules use canonical owners without a generic proof runtime', () => {
  assert.match(testing, /Proof Method Gate/u);
  assert.match(testing, /semantic warning signals, never numeric quotas/u);
  assert.match(review, /not a third recorded taxonomy/u);
  for (const text of [testing, boundaries, review]) {
    assert.doesNotMatch(text, /proof database|evidence registry service|proof daemon/u);
  }
});
