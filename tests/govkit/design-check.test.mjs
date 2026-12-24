// V6: when the design check refuses, on the parsed Intent's `## Design` and its Openness.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {designProblems} from '../../govkit/bin/lib/follow-up-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {PLAN} from './fixtures.mjs';

const TEMPLATE = `> When Openness is middle or high, or the owner asks; otherwise leave it out. About half a page.
- How it works: <in plain words>
- Options: <the recommended one first, and what speaks against each>
- What could go wrong: <the main risks>`;
const planWith = design => PLAN().replace(/## Design\n[^\n]*\n/, design === null ? '' : `## Design\n${design}\n`);
const problems = (design, openness, facts) => designProblems(parsePlan(planWith(design)).intent.design, openness, facts);
const refused = list => list.length === 1 && /^Openness is middle or high, so the Intent needs `## Design`/.test(list[0]);

test('V6: middle and high Openness are refused with no design, an empty one or the template; low is not', () => {
  for (const design of [null, '', '> guidance only', TEMPLATE]) {
    for (const openness of ['middle', 'high']) assert.ok(refused(problems(design, openness)), `${openness}: ${design}`);
    assert.deepEqual(problems(design, 'low'), []);
  }
});

test('V6: a design with angle brackets in a sentence or in code is accepted', () => {
  assert.deepEqual(problems('- How it works: `find <word>` reads the file, so <word> is literal.', 'high'), []);
});

test('V6: an item queued with a yes that binds is not refused', () => {
  assert.deepEqual(problems(null, 'high', {bound: true}), []);
});

test('V6: an open change is refused only when the Intent changed or Openness was low at opening', () => {
  assert.ok(refused(problems(null, 'middle', {open: {intentChanged: false, openedAt: 'low'}})), 'raised from low');
  assert.ok(refused(problems(null, 'middle', {open: {intentChanged: true, openedAt: 'middle'}})), 'Intent edited');
  assert.deepEqual(problems(null, 'high', {open: {intentChanged: false, openedAt: 'middle'}}), [], 'neither');
});
