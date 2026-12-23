import {test} from 'node:test';
import assert from 'node:assert/strict';
import {freshPlanDecision} from '../../govkit/bin/lib/plan-state-core.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';

const entry = (kind, extra) => parseLedger(`entry: 1\nkind: ${kind}\n${extra}\n\n`).entries[0];
const review = (reviewer = 'independent · test', route = 'passed') => entry('plan-review', `reviewer: ${reviewer}\nroute: ${route}`);
const approval = () => entry('approval', 'approved: meaning');

test('the first independent plan review is fresh; later corrections settle without a fresh re-review', () => {
  assert.equal(freshPlanDecision({es: [approval()]}).why, 'first');
  assert.equal(freshPlanDecision({es: [review('same context · test')]}).fresh, true, 'an in-context review does not count as the independent one');
  for (const route of ['passed', 'findings']) assert.equal(freshPlanDecision({es: [review(undefined, route), approval()]}).fresh, false);
});
