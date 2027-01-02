// The commands that save hand work: a plan name from the top folder, `help <verb>`, `follow-up set` for several ids and for a plan,
// and `measure` read from fake pi session logs in a scratch home folder.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {activeMs, ownerStops, readRecorded} from '../../govkit/bin/lib/measure.mjs';
import {deliverySpec} from '../../govkit/bin/lib/complete-core.mjs';

test('active time leaves out gaps over 5 minutes across overlapping sessions', () => {
  const min = (...m) => m.map(x => x * 60000);
  assert.equal(activeMs([...min(0, 8), ...min(4, 10)]), 10 * 60000, 'one session fills the other\'s gap');
  assert.equal(activeMs(min(0, 1, 30, 32)), 3 * 60000);
});

test('a waiver leaves every other scenario for the owner to confirm in the acceptance ask', () => {
  const rows = ['Kept', 'Waived'].map(name => ({key: `p1 · R · ${name}`, requirement: 'R', name, text: `${name} text`}));
  const asked = waivers => deliverySpec({plan: {}, rows, waivers}).humanAcceptance.map(x => x.text);
  assert.deepEqual(asked([]), ['p1 · R · Kept: Kept text', 'p1 · R · Waived: Waived text']);
  assert.deepEqual(asked([{name: 'Waived', owner: 'not now'}]), ['p1 · R · Kept: Kept text']);
  assert.deepEqual(asked([{name: 'R', owner: 'not now'}]), []);
});

test('readRecorded parses legacy and split review-round lines', () => {
  const legacy = readRecorded({body: '- Review rounds: plan-review 1 · delivery-review 1'});
  const split = readRecorded({body: '- Review rounds: plan-review 1 · plan-check 2 · delivery-review 1'});
  assert.deepEqual([legacy.planReviews, legacy.planChecks, legacy.deliveryReviews], [1, null, 1]);
  assert.deepEqual([split.planReviews, split.planChecks, split.deliveryReviews], [1, 2, 1]);
});

test('a recorded cost that leaves out an unpriced model or a session not found reads as partial', () => {
  const cost = gap => readRecorded({body: `- Cost: about $2.50 at list prices in 1 session${gap}\n- Review rounds: plan-review 1 · delivery-review 1`}).partial;
  assert.deepEqual([cost(''), cost(' (not counting some-model: no price)'), cost(' · not found: worker h1')], [false, true, true]);
});

test("owner stops: every real owner stop including duplicates and owner-answer, kit markers left out", () => {
  const entries = [['approval', 'yes, plan it'], ['approval', 'yes, plan it'], ['owner-answer', 'ok'], ['approval', 'auto-approved (all-low unprotected)'], ['approval', 'auto-approved (inside intent)'], ['completion', 'auto-merge (Accepted)'], ['completion', 'none needed']]
    .map(([kind, authority]) => ({header: [{key: 'kind', value: kind}, {key: 'authority', value: authority}]}));
  assert.deepEqual([ownerStops(entries, ''), ownerStops(entries, 'yes, plan it'), ownerStops(entries, 'Yes, accept it [to: owner]')], [3, 4, 4]);
});
