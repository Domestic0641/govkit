// The foot of an item, purpose or follow-up (foot.mjs) and the item parser's reading of the new layout (plan.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import {footEntry, footText, setFoot, footChanges, appendMergedBlock, titleOf} from '../../govkit/bin/lib/foot.mjs';
import {parseItem, checkItem} from '../../govkit/bin/lib/plan.mjs';

const BODY = '# A title\n\n## Why\nBecause.\n';
const PAIRS = [['entry', '1'], ['kind', 'item'], ['record', 'items'], ['summary', 'one line: with a colon'], ['status', 'wanted'], ['note', '']];

test('footText and footEntry round trip: the header is at the foot, one "- key: value" line each', () => {
  const text = footText(BODY, PAIRS);
  assert.equal(text, `${BODY}\n## Record\n- entry: 1\n- kind: item\n- record: items\n- summary: one line: with a colon\n- status: wanted\n- note:\n`);
  const e = footEntry(text);
  assert.deepEqual(e.header.map(h => [h.key, h.value]), PAIRS);
  assert.equal(e.number, 1);
  assert.equal(e.body, BODY.replace(/\n$/, '') + '\n');
  assert.equal(titleOf(text), 'A title');
  assert.equal(footText(e.body, e.header.map(h => [h.key, h.value])), text);
});
test('footEntry: no foot, an odd line under it, or no keys gives null', () => {
  assert.equal(footEntry(BODY), null);
  assert.equal(footEntry(`${BODY}\n## Record\nentry: 1\n`), null);
  assert.equal(footEntry(`${BODY}\n## Record\n`), null);
  assert.equal(footEntry(null), null);
  assert.equal(footEntry('entry: 1\nkind: item\n\n## Why\nx\n'), null, 'the old layout is not read');
});
test('setFoot sets a line, adds one that is absent, and leaves the rest as it was', () => {
  const text = footText(BODY, PAIRS);
  const a = setFoot(text, 'status', 'dropped');
  assert.equal(a, text.replace('- status: wanted', '- status: dropped'));
  assert.equal(setFoot(text, 'note', 'dropped: no'), text.replace('- note:', '- note: dropped: no'));
  assert.ok(setFoot(text, 'base', 'abc').endsWith('- note:\n- base: abc\n'));
  assert.equal(setFoot(BODY, 'status', 'x'), BODY, 'no foot: nothing to set');
});
test('footChanges: only the status and note lines may change', () => {
  const text = footText(BODY, PAIRS);
  assert.deepEqual(footChanges(text, setFoot(setFoot(text, 'status', 'taken'), 'note', 'n')), []);
  assert.match(footChanges(text, setFoot(text, 'summary', 'other'))[0], /header was changed/);
  assert.match(footChanges(text, text.replace('Because.', 'Since.'))[0], /above the foot/);
  assert.match(footChanges(text, BODY)[0], /no "## Record" foot/);
});

test('footChanges: a "## Merged from <id>" block may be appended; any other body edit or deletion is refused', () => {
  const text = footText(BODY, PAIRS);
  const merged = appendMergedBlock(text, 'other-one-20260101', ['Other one', '### Why it matters', 'It adds a reason.']);
  assert.equal(merged, `${BODY}\n## Merged from other-one-20260101\nOther one\n### Why it matters\nIt adds a reason.\n\n## Record\n- entry: 1\n- kind: item\n- record: items\n- summary: one line: with a colon\n- status: wanted\n- note:\n`);
  assert.deepEqual(footChanges(text, merged), []);
  assert.deepEqual(footChanges(text, appendMergedBlock(merged, 'third-one-20260102', ['Third one'])), [], 'a second block appended');
  assert.deepEqual(footChanges(text, setFoot(appendMergedBlock(text, 'other-one-20260101', ['x']), 'note', 'merged: y')), [], 'a merge and a note change together');
  assert.match(footChanges(merged, text)[0], /above the foot/, 'a deletion is still refused');
  assert.match(footChanges(merged, merged.replace('It adds a reason.', 'It adds another reason.'))[0], /above the foot/, 'an edit inside a merged block is refused');
  assert.match(footChanges(text, text.replace('\n## Record', '\nOne more line.\n\n## Record'))[0], /above the foot/, 'a plain line before the foot is refused');
  assert.match(footChanges(text, text.replace('\n## Record', '\n## Another heading\nx\n\n## Record'))[0], /above the foot/, 'a heading that is not a merge is refused');
  assert.match(footChanges(text, text.replace('\n## Record', '\n## Merged from Not An Id\nx\n\n## Record'))[0], /above the foot/, 'a merge heading without a good id is refused');
  assert.match(footChanges(merged, setFoot(merged, 'summary', 'other'))[0], /header was changed/, 'the fixed header keys are still fixed');
  assert.equal(appendMergedBlock(BODY, 'other-one-20260101', ['x']), BODY, 'a text with no foot is left as it was');
});

const ITEM = `# T

## Why
W.

## What changes
- X.

## Why this is the least
A smaller change would leave the wanted outcome undone.

## Not included
Y.

## Depends on
none

## Capability: notes

### Removed requirements

#### Requirement: Old (R4)
Because it is gone.

### Added requirements

#### Requirement: New
It holds.

##### Scenario: First
- WHEN a
- THEN b
- THEN c

##### Scenario: Second one
- WHEN d
  goes on
- THEN e

## Follow-ups taken up
none
`;
test('parseItem: group order does not matter, absent groups are fine, WHEN and THEN lines are kept apart, a continued line joins', () => {
  const it = parseItem(ITEM), ops = it.capabilities[0].ops;
  assert.deepEqual(it.capabilities[0].bad, []);
  assert.deepEqual(ops.map(o => [o.op, o.n, o.name]), [['remove', 4, 'Old'], ['add', undefined, 'New']]);
  assert.equal(ops[0].reason, 'it is gone');
  assert.deepEqual(ops[1].scenarios.map(s => [s.name, s.when, s.then]), [['First', ['a'], ['b', 'c']], ['Second one', ['d goes on'], ['e']]]);
  assert.deepEqual(checkItem(it, {id: 'x', capabilities: ['notes'], requirementsOf: () => [{n: 4, name: 'Old', removed: false}]}).filter(m => !/Contributes to|You will see/.test(m)), []);
});
test('parseItem: the old layout gives an item that checkItem refuses', () => {
  const it = parseItem('## Outcome\nx\n\n## Leaves out\ny\n\n## Capability: notes\n\n### add · A\nS.\n\n- When a, then b.\n');
  const out = checkItem(it, {id: 'x', capabilities: ['notes']});
  assert.ok(out.some(m => /has no title/.test(m)) && out.some(m => /Why is empty/.test(m)));
});
