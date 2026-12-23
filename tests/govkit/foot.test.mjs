// The foot of a follow-up (foot.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import {footEntry, setFoot, footChanges, appendMergedBlock, titleOf} from '../../govkit/bin/lib/foot.mjs';

const BODY = '# A title\n\n## Why\nBecause.\n';
const PAIRS = [['entry', '1'], ['kind', 'item'], ['record', 'items'], ['summary', 'one line: with a colon'], ['status', 'wanted'], ['note', '']];
const TEXT = `${BODY}\n## Record\n- entry: 1\n- kind: item\n- record: items\n- summary: one line: with a colon\n- status: wanted\n- note:\n`;

test('footEntry reads the header at the foot, one "- key: value" line each, and the body above it', () => {
  const e = footEntry(TEXT);
  assert.deepEqual(e.header.map(h => [h.key, h.value]), PAIRS);
  assert.equal(e.number, 1);
  assert.equal(e.body, BODY.replace(/\n$/, '') + '\n');
  assert.equal(titleOf(TEXT), 'A title');
});
test('footEntry: no foot, an odd line under it, or no keys gives null', () => {
  assert.equal(footEntry(BODY), null);
  assert.equal(footEntry(`${BODY}\n## Record\nentry: 1\n`), null);
  assert.equal(footEntry(`${BODY}\n## Record\n`), null);
  assert.equal(footEntry(null), null);
});
test('setFoot sets a line, adds one that is absent, and leaves the rest as it was', () => {
  const text = TEXT;
  const a = setFoot(text, 'status', 'dropped');
  assert.equal(a, text.replace('- status: wanted', '- status: dropped'));
  assert.equal(setFoot(text, 'note', 'dropped: no'), text.replace('- note:', '- note: dropped: no'));
  assert.ok(setFoot(text, 'base', 'abc').endsWith('- note:\n- base: abc\n'));
  assert.equal(setFoot(BODY, 'status', 'x'), BODY, 'no foot: nothing to set');
});

test('footChanges: only the status and note lines may change and a "## Merged from <id>" block may be appended; any other body edit or deletion is refused', () => {
  const text = TEXT;
  assert.deepEqual(footChanges(text, setFoot(setFoot(text, 'status', 'taken'), 'note', 'n')), []);
  assert.match(footChanges(text, setFoot(text, 'summary', 'other'))[0], /header was changed/);
  assert.match(footChanges(text, text.replace('Because.', 'Since.'))[0], /above the foot/);
  assert.match(footChanges(text, BODY)[0], /no "## Record" foot/);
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
