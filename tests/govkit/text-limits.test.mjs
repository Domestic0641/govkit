// The kit's text is held to its list of limits (govkit/text-limits.txt), and the functions that compare, lower and diff the list.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {measure, readList, parseList, formatList, compare, lower, describe, isClean, changes, changesText} from '../../govkit/bin/lib/text-size.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const map = o => new Map(Object.entries(o));

test('limit: the kit\'s text matches its list of limits', () => {
  const r = compare(measure(kit), readList(kit));
  assert.ok(isClean(r), `\n${describe(r)}\n`);
});

test('limit: the comparison names each entry over, under, with no line and with no entry, with its size and limit', () => {
  const r = compare(map({'file a.md': 12, 'file b.md': 5, 'file c.md': 7, 'card x y': 3}), map({'file a.md': 10, 'file b.md': 9, 'file c.md': 7, 'file gone.md': 4}));
  assert.deepEqual(r.over, [{name: 'file a.md', size: 12, limit: 10}]);
  assert.deepEqual(r.under, [{name: 'file b.md', size: 5, limit: 9}]);
  assert.deepEqual(r.missing, [{name: 'card x y', size: 3}]);
  assert.deepEqual(r.stale, [{name: 'file gone.md', limit: 4}]);
  const text = describe(r);
  assert.match(text, /over its limit: file a\.md: 12 bytes, limit 10/);
  assert.match(text, /no line in the list: card x y: 3 bytes/);
  assert.match(text, /under its limit: file b\.md: 5 bytes, limit 9/);
  assert.match(text, /a line with no entry: file gone\.md/);
  assert.match(text, /node govkit\/bin\/text-limits\.mjs --lower/);
  assert.ok(!/--lower/.test(describe(compare(map({'file a.md': 12}), map({'file a.md': 10})))), 'an entry over its limit is not lowered');
  assert.ok(isClean(compare(map({'file a.md': 1}), map({'file a.md': 1}))));
});

test('limit: the lowering never writes a larger figure or a new line, and removes a line with no entry', () => {
  const l = lower(map({'file a.md': 12, 'file b.md': 5, 'file new.md': 2}), map({'file a.md': 10, 'file b.md': 9, 'file gone.md': 4}));
  assert.deepEqual([...l.list], [['file a.md', 10], ['file b.md', 5]]);
  assert.deepEqual(l.left.over.map(x => x.name), ['file a.md']);
  assert.deepEqual(l.left.missing.map(x => x.name), ['file new.md']);
  assert.deepEqual(l.removed.map(x => x.name), ['file gone.md']);
});

test('limit: the list is written sorted by the entry\'s name and read back', () => {
  const text = formatList(map({'file b.md': 100, 'card p q': 9, 'file a.md': 5}));
  assert.equal(text, 'card p q 9\nfile a.md 5\nfile b.md 100\n');
  assert.deepEqual([...parseList(text)], [['card p q', 9], ['file a.md', 5], ['file b.md', 100]]);
  assert.throws(() => parseList('file a.md\n'), /not a line of the list/);
});

test('limit: a card with one sentence added in memory is over its limit, naming the card\'s file and its card entries', () => {
  const doc = load(kit), execute = doc.actions.find(a => a.id === 'execute');
  execute.fields.Purpose += ' One more sentence that nobody asked for.';
  const r = compare(measure(kit, doc), readList(kit));
  assert.ok(r.over.some(x => x.name === 'card execute whole' && x.size > x.limit), describe(r));
  assert.ok(r.over.every(x => x.name.startsWith('card ')), 'the files on disk are unchanged');
});

test('limit: a raise, an added line and a removed line are found between two lists; a lowered or unchanged line is not one', () => {
  const before = map({'file a.md': 10, 'file b.md': 10, 'file c.md': 10, 'file d.md': 10});
  const c = changes(before, map({'file a.md': 12, 'file b.md': 8, 'file c.md': 10, 'file new.md': 3}));
  assert.deepEqual(c.raised, [{name: 'file a.md', from: 10, to: 12}]);
  assert.deepEqual(c.added, [{name: 'file new.md', size: 3}]);
  assert.deepEqual(c.removed, [{name: 'file d.md', limit: 10}]);
  assert.match(changesText(c), /raised: file a\.md, from 10 to 12 bytes/);
  assert.equal(changesText(changes(before, map({'file a.md': 9, 'file b.md': 10, 'file c.md': 10, 'file d.md': 10}))), '');
  assert.equal(changesText(changes(null, null)), '');
  assert.equal(changesText(changes(null, map({'file a.md': 1}))), '', 'the start of a list holds no growth');
});
