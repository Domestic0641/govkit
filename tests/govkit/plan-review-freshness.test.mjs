import {test} from 'node:test';
import assert from 'node:assert/strict';
import {freshPlanDecision} from '../../govkit/bin/lib/action-core.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';

const entry = (kind, extra) => parseLedger(`entry: 1\nkind: ${kind}\n${extra}\n\n`).entries[0];
const review = (level, route = 'passed') => entry('plan-review', `reviewer: independent · test\nroute: ${route}\n${level ? `level: ${level}` : ''}`);
const approval = rc => entry('approval', `approved: meaning\n${rc ? `re-check: ${rc}` : ''}`);
for (const route of ['passed', 'findings']) {
  test(`${route} independent review must meet the required level`, () => {
    assert.equal(freshPlanDecision({es: [review('review', route)], level: 'challenge'}).why, 'level');
    assert.equal(freshPlanDecision({es: [review('challenge', route)], level: 'review'}).fresh, false);
  });
}
test('legacy review without level does not satisfy required level', () => {
  assert.equal(freshPlanDecision({es: [review('')], level: 'review'}).why, 'level');
});
test('changed meaning after review needs an in-context first approval', () => {
  assert.equal(freshPlanDecision({es: [review('review'), approval('')], level: 'review', meaningChanged: true}).why, 'post-review-approval');
  assert.equal(freshPlanDecision({es: [review('review'), approval('in context: findings answered')], level: 'review', meaningChanged: true}).fresh, false);
});

import {freshPlanDecision as stateDecision} from '../../govkit/bin/lib/plan-state.mjs';
import {parsePlan, reviewedShown} from '../../govkit/bin/lib/plan.mjs';

test('repository decision uses current required review level', () => {
  const text = '# Plan: example\n\nReview: challenge\nWhy: needed\n';
  assert.equal(stateDecision({es: [review('review')], nowText: text}).why, 'level');
});

test('reviewed approval shows the in-context re-check to the owner', () => {
  const shown = reviewedShown(parsePlan('# Plan: example\n'), {}, {recheck: 'in context: findings answered'});
  assert.match(shown, /in context: findings answered/);
});
