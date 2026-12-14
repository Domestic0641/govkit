// The kit's text is held to its list of limits (govkit/text-limits.txt), and the functions that compare, lower and diff the list.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {renderCard} from '../../govkit/bin/lib/render.mjs';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {wordsOf, measure, readList, parseList, formatList, compare, lower, describe, isClean, changes, changesText, isKitText, isKitTextFolder, keepsSizeList, proofSizes} from '../../govkit/bin/lib/text-size.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const map = o => new Map(Object.entries(o));

test('limit: the kit\'s text matches its list of limits', () => {
  const r = compare(measure(kit), readList(kit));
  assert.ok(isClean(r), `\n${describe(r)}\n`);
});

test('limit: the four planning keys cover the projected variants', () => {
  const doc = load(kit), measured = measure(kit, doc), candidates = {intent: [], simple: [], meaning: [], open: []};
  const sample = (key, planning) => candidates[key].push(Buffer.byteLength(renderCard(doc, 'planning', kit, {planning})));
  for (const hasOpenFindings of [false, true]) {
    sample('intent', {phase: 1, hasOpenFindings});
    for (const correctionDue of [false, true]) {
      const state = {phase: 2, hasOpenFindings, correctionDue};
      for (const way of ['simple', 'in-place']) sample('simple', {...state, way});
      for (const approved of [false, true]) {
        sample('meaning', {...state, way: 'ask-first', approved});
        for (const reviewPassed of [false, true]) {
          if (!approved || (reviewPassed && !hasOpenFindings && !correctionDue)) sample('open', {...state, way: 'review-first', reviewPassed, approved});
        }
      }
    }
  }
  assert.deepEqual(Object.fromEntries([...measured].filter(([key]) => key.startsWith('card planning '))),
    Object.fromEntries(Object.entries(candidates).map(([key, sizes]) => [`card planning ${key}`, Math.max(...sizes)])));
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

test('limit: parseList accepts start action and stage lines alongside file and card lines', () => {
  const text = 'file a.md 5\ncard p q 9\nstart planning intent 123\nstart plan-review whole 456\n';
  assert.deepEqual([...parseList(text)], [['file a.md', 5], ['card p q', 9], ['start planning intent', 123], ['start plan-review whole', 456]]);
  assert.equal(formatList(parseList(text)), 'card p q 9\nfile a.md 5\nstart plan-review whole 456\nstart planning intent 123\n');
});

test('limit: measure produces all seven start stage entries deterministically in memory', () => {
  const doc = load(kit), a = measure(kit, doc), b = measure(kit, load(kit));
  const names = [...a.keys()].filter(k => k.startsWith('start '));
  assert.deepEqual(names, ['start completion whole', 'start delivery-review whole', 'start execute whole', 'start plan-review whole', 'start planning intent', 'start planning meaning', 'start planning open']);
  for (const name of names) assert.equal(a.get(name), b.get(name), name);
});

test('limit: a card with one sentence added in memory is over its limit, naming the card\'s file and its card entries', () => {
  const doc = load(kit), execute = doc.actions.find(a => a.id === 'execute');
  execute.fields.Purpose += ' One more sentence that nobody asked for.';
  const r = compare(measure(kit, doc), readList(kit));
  assert.ok(r.over.some(x => x.name === 'card execute whole' && x.size > x.limit), describe(r));
  assert.ok(r.over.every(x => x.name.startsWith('card ') || x.name.startsWith('start ')), 'the files on disk are unchanged');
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

test('kit text: a path is kit text only as a .md file in the kit\'s text folders; a folder is one that holds them', () => {
  for (const p of ['govkit/cards/planning.md', 'govkit/rules/a/b.md', 'govkit/preamble/x.md', '`govkit/standards/testing.md`']) assert.ok(isKitText(p), p);
  for (const p of ['govkit/cards/', 'govkit/cards/x.txt', 'govkit/docs/placement.md', 'govkit/design.md', 'capabilities/kit-text.md', 'tests/govkit/cards/a.md']) assert.ok(!isKitText(p), p);
  for (const p of ['govkit/', 'govkit', 'govkit/cards/', 'govkit/records']) assert.ok(isKitTextFolder(p), p);
  for (const p of ['govkit/docs/', 'govkit/bin/', 'tests/', 'govkit/cards/planning.md', 'capabilities/']) assert.ok(!isKitTextFolder(p), p);
  assert.ok(keepsSizeList(join(kit, '..')) && !keepsSizeList(kit));
});

test('kit text: proof rows give each file\'s size before, after and change, each removal with its bytes, and the total', () => {
  const texts = {'govkit/cards/a.md': 'One sentence here. Two sentence here.\nThree.', 'govkit/rules/b.md': 'abc'};
  const r = proofSizes([
    {file: 'govkit/cards/a.md', change: 'remove', sentence: 'Two sentence here.'},
    {file: 'govkit/cards/a.md', change: 'add', sentence: 'New.'},
    {file: '`govkit/rules/b.md`', change: 'add', sentence: 'a \\| b'},
    {file: 'govkit/rules/new.md', change: 'add', sentence: 'xyz'}], texts);
  const a = Buffer.byteLength(texts['govkit/cards/a.md']);
  assert.deepEqual(r.files.map(({file, before, after, change}) => ({file, before, after, change})), [{file: 'govkit/cards/a.md', before: a, after: a - 18 + 4, change: -14}, {file: 'govkit/rules/b.md', before: 3, after: 8, change: 5}, {file: 'govkit/rules/new.md', before: 0, after: 3, change: 3}]);
  assert.deepEqual(r.removed.map(({file, sentence, bytes}) => ({file, sentence, bytes})), [{file: 'govkit/cards/a.md', sentence: 'Two sentence here.', bytes: 18}]);
  assert.deepEqual({before: r.total.before, after: r.total.after, change: r.total.change}, {before: a + 3, after: a - 14 + 8 + 3, change: -6});
  assert.deepEqual(r.notFound, []);
});

test('kit text: a span removal runs from its first words to its last words, and a wrapped quoted sentence is found', () => {
  const text = '# T\n\n> Which sections are due follows\n> the  way the work goes, and more\n> text outside its item.\n\nKept.\n';
  const r = proofSizes([{file: 'govkit/records/x.md', change: 'remove', sentence: 'Which sections are due follows … outside its item.'},
    {file: 'govkit/records/x.md', change: 'remove', sentence: 'the way the work goes, and more text'}], {'govkit/records/x.md': text});
  assert.deepEqual(r.notFound, []);
  assert.equal(r.removed[0].bytes, text.indexOf('item.') + 5 - text.indexOf('Which'));
  assert.equal(r.removed[1].bytes, text.indexOf('text outside') - text.indexOf('the  way') + 4);
  const p = proofSizes([{file: 'govkit/records/x.md', change: 'remove', sentence: 'a \\| b'}], {'govkit/records/x.md': 'x a | b y'});
  assert.equal(p.removed[0].bytes, 5);
});

test('kit text: a removal not found in its file is listed and takes nothing off', () => {
  const r = proofSizes([{file: 'govkit/cards/a.md', change: 'remove', sentence: 'Not here.'}, {file: 'govkit/cards/a.md', change: 'remove', sentence: 'One … nowhere'}, {file: 'govkit/cards/gone.md', change: 'remove', sentence: 'x'}], {'govkit/cards/a.md': 'One sentence.'});
  assert.deepEqual(r.notFound.map(x => x.sentence), ['Not here.', 'One … nowhere', 'x']);
  assert.equal(r.total.change, 0);
  assert.deepEqual(r.removed, []);
});

test('kit text: words are counted for a file, a removal and the whole of kit text', () => {
  assert.equal(wordsOf('  a  b\nc\td '), 4);
  assert.equal(wordsOf(''), 0);
  const texts = {'govkit/cards/a.md': 'One sentence here. Two sentence here.\nThree.', 'govkit/rules/b.md': 'abc def'};
  const rows = [{file: 'govkit/cards/a.md', change: 'remove', sentence: 'Two sentence here.'}, {file: 'govkit/cards/a.md', change: 'add', sentence: 'New one.'}, {file: 'govkit/rules/b.md', change: 'add', sentence: 'x'}];
  const r = proofSizes(rows, texts, 100);
  assert.deepEqual(r.files.map(f => [f.wordsBefore, f.wordsAfter, f.wordsChange]), [[7, 6, -1], [2, 3, 1]]);
  assert.equal(r.removed[0].words, 3);
  assert.deepEqual(r.total, {...r.total, wordsBefore: 9, wordsAfter: 9, wordsChange: 0});
  assert.deepEqual(r.kit, {wordsBefore: 100, wordsAfter: 100, wordsChange: 0});
  assert.deepEqual(proofSizes([{file: 'govkit/rules/b.md', change: 'add', sentence: 'a b c'}], texts, 50).kit, {wordsBefore: 50, wordsAfter: 53, wordsChange: 3});
  assert.equal(proofSizes(rows, texts).kit, undefined, 'no words of all kit text given: none worked out');
  const q = proofSizes([{file: 'govkit/records/x.md', change: 'remove', sentence: 'the way the work goes'}], {'govkit/records/x.md': '> the way\n> the work goes\nKept.'});
  assert.equal(q.removed[0].words, 5, 'quote marks are not words');
});
