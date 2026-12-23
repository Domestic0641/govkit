// The shipped examples (govkit/examples/): the times reporter run by Node's own test runner on the small example, in one child process.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {specifiersOf, cyclePath, patternViolations, sizeViolations} from '../../govkit/examples/code-boundaries.mjs';

test('specifiersOf finds static, re-export and dynamic specifiers', () => {
  const source = [
    `import a from './a.mjs';`,
    `import './side-effect.mjs';`,
    `export {b} from './b.mjs';`,
    `export * from './c.mjs';`,
    `export * as ns from './d.mjs';`,
    `const dyn = await import('./e.mjs');`,
  ].join('\n');
  assert.deepEqual(specifiersOf(source), ['./a.mjs', './side-effect.mjs', './b.mjs', './c.mjs', './d.mjs', './e.mjs']);
});

test('cyclePath reports a 3-node cycle and returns null for an acyclic graph', () => {
  const cyclic = new Map([
    ['a.mjs', new Set(['b.mjs'])],
    ['b.mjs', new Set(['c.mjs'])],
    ['c.mjs', new Set(['a.mjs'])],
  ]);
  assert.deepEqual(cyclePath(cyclic), ['a.mjs', 'b.mjs', 'c.mjs', 'a.mjs']);
  const acyclic = new Map([
    ['a.mjs', new Set(['b.mjs', 'c.mjs'])],
    ['b.mjs', new Set(['c.mjs'])],
    ['c.mjs', new Set()],
  ]);
  assert.equal(cyclePath(acyclic), null);
});

test('patternViolations flags unallowlisted matches and stale allowlist entries, and passes a clean set', () => {
  const hint = 'remove forbidden call';
  const unallowed = patternViolations({
    files: [{path: 'a.mjs', source: 'banned()'}, {path: 'b.mjs', source: 'ok()'}],
    pattern: /\bbanned\(/g,
    allow: new Set(),
    hint,
  });
  assert.equal(unallowed.length, 1);
  assert.ok(unallowed[0].includes('a.mjs'));
  assert.ok(unallowed[0].endsWith(hint));

  const stale = patternViolations({
    files: [{path: 'a.mjs', source: 'ok()'}],
    pattern: /\bbanned\(/,
    allow: new Set(['a.mjs']),
    hint,
  });
  assert.equal(stale.length, 1);
  assert.ok(stale[0].includes('a.mjs'));
  assert.ok(stale[0].endsWith(hint));

  const clean = patternViolations({
    files: [{path: 'a.mjs', source: 'banned()'}, {path: 'b.mjs', source: 'ok()'}],
    pattern: /\bbanned\(/,
    allow: new Set(['a.mjs']),
    hint,
  });
  assert.deepEqual(clean, []);
});

test('sizeViolations flags over-ceiling, growth, shrink and missing pins, and passes exact pins', () => {
  const hint = 'split file or ratchet pin';
  assert.deepEqual(sizeViolations({
    files: [{path: 'ok.mjs', lines: 100}, {path: 'pinned.mjs', lines: 150}],
    ceiling: 100,
    pins: {'pinned.mjs': 150},
    hint,
  }), []);

  const over = sizeViolations({files: [{path: 'big.mjs', lines: 101}], ceiling: 100, pins: {}, hint});
  assert.equal(over.length, 1);
  assert.ok(over[0].includes('big.mjs'));
  assert.ok(over[0].endsWith(hint));

  const grew = sizeViolations({files: [{path: 'g.mjs', lines: 160}], ceiling: 100, pins: {'g.mjs': 150}, hint});
  assert.equal(grew.length, 1);
  assert.ok(grew[0].includes('g.mjs'));
  assert.ok(grew[0].endsWith(hint));

  const shrunkAbove = sizeViolations({files: [{path: 's.mjs', lines: 120}], ceiling: 100, pins: {'s.mjs': 150}, hint});
  assert.equal(shrunkAbove.length, 1);
  assert.ok(shrunkAbove[0].includes('lower the pin to 120'));
  assert.ok(shrunkAbove[0].endsWith(hint));

  const shrunkUnder = sizeViolations({files: [{path: 'u.mjs', lines: 100}], ceiling: 100, pins: {'u.mjs': 150}, hint});
  assert.equal(shrunkUnder.length, 1);
  assert.ok(shrunkUnder[0].includes('remove the pin'));
  assert.ok(shrunkUnder[0].endsWith(hint));

  const missing = sizeViolations({files: [], ceiling: 100, pins: {'gone.mjs': 150}, hint});
  assert.equal(missing.length, 1);
  assert.ok(missing[0].includes('gone.mjs'));
  assert.ok(missing[0].endsWith(hint));
});
