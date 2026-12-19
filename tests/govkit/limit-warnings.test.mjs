// Behaviour of the pure limit-warnings core.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseCodeLimits, countLines, checkCodeLines, partitionLimitChanges, extractProofFileTimes, formatLimitWarnings, DEFAULT_CODE_LINE_LIMIT} from '../../govkit/bin/lib/limit-warnings-core.mjs';

const M = o => new Map(Object.entries(o));

test('parseCodeLimits and countLines read the limit list and newlines', () => {
  assert.deepEqual([...parseCodeLimits('govkit/bin/a.mjs 10\n\ngovkit/bin/b.mjs 20\n')], [['govkit/bin/a.mjs', 10], ['govkit/bin/b.mjs', 20]]);
  assert.throws(() => parseCodeLimits('nonsense 3'), /malformed/);
  assert.equal(countLines('a\nb\nc'), 2);
  assert.equal(DEFAULT_CODE_LINE_LIMIT, 400);
});

test('checkCodeLines puts newly crossed files first and still warns on touched pre-existing overages', () => {
  const r = checkCodeLines({
    counts: M({'govkit/bin/a.mjs': 130, 'govkit/bin/b.mjs': 120, 'govkit/bin/c.mjs': 90, 'govkit/bin/d.mjs': 401, 'govkit/bin/e.mjs': 50}),
    limits: M({'govkit/bin/a.mjs': 100, 'govkit/bin/b.mjs': 100, 'govkit/bin/c.mjs': 100, 'govkit/bin/gone.mjs': 5}),
    baseline: M({'govkit/bin/a.mjs': 100, 'govkit/bin/b.mjs': 110, 'govkit/bin/c.mjs': 90}),
  });
  assert.deepEqual(r.ordered.map(x => x.file), ['govkit/bin/a.mjs', 'govkit/bin/d.mjs', 'govkit/bin/b.mjs']);
  assert.deepEqual(r.newlyOver.map(x => x.file), ['govkit/bin/a.mjs', 'govkit/bin/d.mjs']);
  assert.deepEqual(r.grewOver.map(x => x.file), ['govkit/bin/b.mjs']);
  assert.deepEqual(r.stale, [{file: 'govkit/bin/gone.mjs', limit: 5}]);
  const same = checkCodeLines({counts: M({'govkit/bin/b.mjs': 110}), limits: M({'govkit/bin/b.mjs': 100}), baseline: M({'govkit/bin/b.mjs': 110})});
  assert.deepEqual(same.alreadyOver.map(x => x.file), ['govkit/bin/b.mjs']);
});

test('checkCodeLines without a baseline reports caps only', () => {
  const r = checkCodeLines({counts: M({'govkit/bin/a.mjs': 130}), limits: M({'govkit/bin/a.mjs': 100})});
  assert.equal(r.newlyOver.length + r.grewOver.length, 0);
  assert.equal(r.alreadyOver.length, 1);
});

test('partitionLimitChanges covers only exactly named, same-base, within-budget changes', () => {
  const changes = {raised: [{name: 'file govkit/x.md', from: 100, to: 120}, {name: 'card plan 1', from: 10, to: 30}, {name: 'start a b', from: 5, to: 9}, {name: 'file y.md', from: 50, to: 40}, {name: 'file m.md', from: 60, to: 70}], added: [{name: 'file new.md', size: 20}]};
  const approved = [{name: 'file govkit/x.md', from: 100, to: 120}, {name: 'card plan 1', from: 10, to: 20}, {name: 'file m.md', from: 55, to: 80}, {name: 'file new.md', from: null, to: 20}];
  const r = partitionLimitChanges(changes, approved);
  assert.deepEqual(r.covered.map(x => x.name), ['file govkit/x.md', 'file new.md']);
  assert.deepEqual(r.uncovered.map(x => [x.name, x.reason]), [['card plan 1', 'over the approved limit'], ['start a b', 'not approved'], ['file m.md', 'base moved']]);
  assert.equal(partitionLimitChanges(changes, null).covered.length, 0);
  assert.equal(partitionLimitChanges(changes, undefined).uncovered.length, 5);
});

test('extractProofFileTimes keeps touched paths and returns null without timing', () => {
  const text = JSON.stringify({files: {'/top/tests/a.test.mjs': {seconds: 1.234, tests: 3}, '/top/tests/b.test.mjs': {seconds: 2, tests: 1}}});
  assert.deepEqual(extractProofFileTimes(text, ['tests/a.test.mjs', 'tests/c.test.mjs'], '/top'), {'tests/a.test.mjs': {seconds: 1.2, tests: 3}});
  assert.equal(extractProofFileTimes(null, ['tests/a.test.mjs'], '/top'), null);
  assert.equal(extractProofFileTimes('{"files":{}}', ['tests/a.test.mjs'], '/top'), null);
  assert.equal(extractProofFileTimes('not json', ['x'], '/top'), null);
});

test('formatLimitWarnings lists each warning and is empty with none', () => {
  assert.equal(formatLimitWarnings({}), '');
  const code = checkCodeLines({counts: M({'govkit/bin/a.mjs': 130}), limits: M({'govkit/bin/a.mjs': 100}), baseline: M({'govkit/bin/a.mjs': 90})});
  const out = formatLimitWarnings({code, limitChanges: {uncovered: [{name: 'file x.md', from: null, to: 9, reason: 'not approved'}]}, times: {'t.mjs': {seconds: 2, tests: 4}}});
  assert.match(out, /newly over: govkit\/bin\/a\.mjs: 130 lines, limit 100, was 90/);
  assert.match(out, /text limit not approved: file x\.md: new to 9/);
  assert.match(out, /time: t\.mjs: 2 s, 4 tests/);
});
