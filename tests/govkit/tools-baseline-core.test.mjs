// Protects review R6 in this repository's own check: a new break never hides behind an old one, a harmless move passes
// and is shown, a broken tool never reads as clean, and `review: ` lines concern the change.
// ESLint's in-memory Linter gives the messages, with a limit of 1 so that one `?:` is an over-complex function.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {join} from 'node:path';
import {test} from 'node:test';
import {
  breaksIn, compareBreaks, comparisonCommit, describeAdded, duplicateFindings, longTestFindings, movedFindings, reviewLines, unusedFindings,
} from '../../tools/baseline-core.mjs';

const requireFromEslint = createRequire(join(process.env.GOVKIT_NODE_MODULES ?? join(process.cwd(), 'node_modules'), 'eslint', 'package.json'));
const {Linter} = requireFromEslint('eslint'), espree = requireFromEslint('espree');
const parse = source => espree.parse(source, {ecmaVersion: 'latest', sourceType: 'module', loc: true});
// As a script, so that the top-level names of these samples do not count as unused.
const CONFIG = {languageOptions: {sourceType: 'script'}, rules: {complexity: ['error', 1], 'no-unused-vars': ['error', {vars: 'local', args: 'none'}]}};

// `files`: {path: source}. The breaks of all of them.
const breaks = files => Object.entries(files).flatMap(([file, source]) =>
  breaksIn({messages: new Linter().verify(source, CONFIG), source}, {file, parse}));
const compare = (before, after) => compareBreaks(breaks(before), breaks(after));
const inOneFile = (before, after) => compare({'a.mjs': before}, {'a.mjs': after});

const BAD = '{ return x ? 1 : 2; }', GOOD = '{ return x; }';

function passes(name, before, after) {
  assert.ok(breaks({'a.mjs': before}).length, `${name}: main has a break`);
  assert.ok(breaks({'a.mjs': after}).length, `${name}: the break is still there`);
  assert.deepEqual(inOneFile(before, after), {added: [], moved: []}, name);
}

function failsOnce(name, before, after) {
  assert.ok(breaks({'a.mjs': before}).length, `${name}: main has a break`);
  assert.equal(inOneFile(before, after).added.length, 1, name);
}

test('an old break may stay, move down with its file, and have its function edited', () => {
  const shapes = {
    'function': body => `function f(x) ${body}`,
    'arrow binding': body => `const f = x => ${body};`,
    'default parameter': body => `const f = (x = {}) => ${body};`,
    'method': body => `class A { run(x) ${body} }`,
    'object method': body => `const a = {run(x) ${body}};`,
    'assigned function': body => `exports.f = x => ${body};`,
    'test title': body => `test('one', x => ${body});`,
  };
  for (const [name, shape] of Object.entries(shapes)) {
    passes(`${name} unchanged`, shape(BAD), shape(BAD));
    passes(`${name} moved down`, shape(BAD), `// one\n\n${shape(BAD)}\nconst other = 1;`);
    if (name !== 'assigned function') passes(`${name} edited`, shape(BAD), shape('{\n  x += 1;\n  return x ? 1 : 3;\n}'));
  }
  passes('unnamed callback moved down', `map(x => ${BAD});`, `\n\nmap(x => ${BAD});`);
  passes('unused variable, value edited', 'function f() { const r = 1; }', 'function f() {\n  const r = 2;\n}');
});

test('a new break fails with its place and a fix', () => {
  const {added} = inOneFile(`function f(x) ${BAD}`, `function f(x) ${BAD}\nfunction g(x) ${BAD}`);
  assert.equal(added.length, 1);
  assert.match(describeAdded(added), /a\.mjs:2 \[complexity\] g: .*Fix: split the function/);
  assert.equal(describeAdded([]), '');
  assert.equal(compare({}, {'new.mjs': `function f(x) ${BAD}`}).added.length, 1, 'in a new file');
});

test('a new break does not hide behind a fixed look-alike', () => {
  // Each shape holds two look-alikes; main has the break in the first, the change has it in the second.
  const swaps = {
    'names': (a, b) => `function f(x) ${a}\nfunction g(x) ${b}`,
    'arrow bindings': (a, b) => `const f = x => ${a};\nconst g = x => ${b};`,
    'classes': (a, b) => `class A {\n  run(x) ${a}\n}\nclass B {\n  run(x) ${b}\n}`,
    'class bindings': (a, b) => `const A = class {\n  run(x) ${a}\n};\nconst B = class {\n  run(x) ${b}\n};`,
    'object literals': (a, b) => `const a = {\n  run(x) ${a}\n};\nconst b = {\n  run(x) ${b}\n};`,
    'nested object literals': (a, b) => `const o = {\n  a: {\n    run(x) ${a}\n  },\n  b: {\n    run(x) ${b}\n  }\n};`,
    'wrapped object literals': (a, b) => `const a = make({\n  run(x) ${a}\n});\nconst b = make({\n  run(x) ${b}\n});`,
    'same function name in two bindings': (a, b) => `const a = function run(x) ${a};\nconst b = function run(x) ${b};`,
    'same function name in two properties': (a, b) => `const o = {\n  a: function run(x) ${a},\n  b: function run(x) ${b}\n};`,
    'computed methods': (a, b) => `class A {\n  [p](x) ${a}\n  [q](x) ${b}\n}`,
    'class fields': (a, b) => `class A {\n  p = ${a === BAD ? 'x ? 1 : 2' : 'x'};\n  q = ${b === BAD ? 'x ? 1 : 2' : 'x'};\n}`,
    'static blocks': (a, b) => `class A {\n  static { this.a = ${a === BAD ? 'x ? 1 : 2' : 'x'}; }\n  static { this.b = ${b === BAD ? 'x ? 1 : 2' : 'x'}; }\n}`,
    'static blocks opening on their own lines': (a, b) => `class A {\n  static {\n    this.a = ${a === BAD ? 'x ? 1 : 2' : 'x'};\n  }\n  static {\n    this.b = ${b === BAD ? 'x ? 1 : 2' : 'x'};\n  }\n}`,
    'test titles': (a, b) => `test('one', x => ${a});\ntest('two', x => ${b});`,
    'suites': (a, b) => `describe('one', () => {\n  it('runs', x => ${a});\n});\ndescribe('two', () => {\n  it('runs', x => ${b});\n});`,
    'unnamed callbacks': (a, b) => `map(x => ${a});\nfilter(x => ${b});`,
    'unnamed callbacks after bare carriage returns': (a, b) => `0;\rmap(x => ${a});\rfilter(x => ${b});`,
    'duplicate titles': (a, b) => `test('one', x => ${a}); // first\ntest('one', x => ${b}); // second`,
    'methods on one line': (a, b) => `class A { p(x) ${a}q(x) ${b} }`,
  };
  for (const [name, shape] of Object.entries(swaps)) failsOnce(name, shape(BAD, GOOD), shape(GOOD, BAD));

  const unused = (title, call) => `test('${title}', () => {\n  ${call}(() => {\n    const r = 1;\n  });\n});`;
  failsOnce('unused variable between titles', unused('one', 'map'), unused('two', 'map'));
  failsOnce('unused variable between callbacks', unused('one', 'map'), unused('one', 'filter'));
  failsOnce('another unused variable', 'function f() { const r = 1; }', 'function f() { const s = 1; }');
  failsOnce('a second copy under the same title', `test('one', x => ${BAD});`, `test('one', x => ${BAD});\ntest('one', x => ${BAD});`);
});

test('an unchanged named function may take its old break to another file, once, and the reviewer is told', () => {
  const movable = {
    'function': `function f(x) ${BAD}`,
    'arrow binding': `const f = (x, y = 1) => ${BAD};`,
    'method': `class A {\n  f(x) ${BAD}\n}`,
    'function holding an unnamed callback': `function f(xs) { return xs.map(x => ${BAD}); }`,
  };
  for (const [name, source] of Object.entries(movable)) {
    const {added, moved} = compare({'old.mjs': source, 'new.mjs': ''}, {'old.mjs': '', 'new.mjs': `// here\n${source}`});
    assert.deepEqual(added, [], name);
    assert.deepEqual(reviewLines([movedFindings(moved)], ['new.mjs']), ['review: an old break moved to new.mjs from old.mjs (complexity: f)'], name);
  }
  const indented = 'function g() {\n  function f(x) {\n    return x ? 1 : 2;\n  }\n}', flat = 'function f(x) {\n  return x ? 1 : 2;\n}';
  assert.equal(compare({'old.mjs': indented}, {'new.mjs': flat}).moved.length, 1, 'only the indentation differs');
  const template = pad => `function f(x) {\n${pad}return x ? \`a\n  \${\n${pad}x}\` : 2;\n}`;
  assert.equal(compare({'old.mjs': template('  ')}, {'new.mjs': template('    ')}).moved.length, 1, 'only the code around a template is indented');
});

test('the check compares with main, or with its parent only on a clean main', () => {
  const facts = {head: 'main', base: 'main', parent: 'parent', isClean: true};
  assert.equal(comparisonCommit(facts), 'parent', 'after a push');
  assert.equal(comparisonCommit({...facts, isClean: false}), 'main', 'changes staged on main');
  assert.equal(comparisonCommit({...facts, head: 'change'}), 'main', 'a clean change');
  assert.equal(comparisonCommit({...facts, parent: null}), null, 'no parent here');
});

test('a changed, copied or unnamed function does not move its break', () => {
  const failing = {
    'changed parameters': [`const f = (x, y = 1) => ${BAD};`, `const f = (x, y = 2) => ${BAD};`],
    'changed body': [`function f(x) ${BAD}`, 'function f(x) { return x ? 1 : 3; }'],
    'changed spaces inside a template': ['function f(x) {\n  return x ? `a\n  b` : 2;\n}', 'function f(x) {\n  return x ? `a\n    b` : 2;\n}'],
    'changed spaces inside a continued string': ['function f(x) {\n  return x ? "a\\\n  b" : 2;\n}', 'function f(x) {\n  return x ? "a\\\n    b" : 2;\n}'],
    ...Object.fromEntries(['\r', '\u2028', '\u2029'].map(end => [`changed spaces after ${JSON.stringify(end)} in a template`,
      ['  ', '    '].map(pad => `function f(x) { return x ? \`a${end}${pad}b\` : 2; }`)])),
    'changed name': [`const f = x => ${BAD};`, `const g = x => ${BAD};`],
    'unnamed function': [`map(x => ${BAD});`, `map(x => ${BAD});`],
  };
  for (const [name, [was, now]] of Object.entries(failing)) {
    const {added, moved} = compare({'old.mjs': was}, {'new.mjs': now});
    assert.deepEqual([added.length, moved.length], [1, 0], name);
  }
  const f = `function f(x) ${BAD}`;
  assert.equal(compare({'old.mjs': f}, {'old.mjs': f, 'new.mjs': f}).added.length, 1, 'a copy beside the original');
  const twice = compare({'old.mjs': f}, {'new1.mjs': f, 'new2.mjs': f});
  assert.deepEqual([twice.added.length, twice.moved.length], [1, 1], 'one old break covers one new one');
});

test('an unsound ESLint result is refused by name and a clean file needs no source', () => {
  const message = {ruleId: 'complexity', message: 'm', line: 1, column: 1};
  const refused = [
    [null, /no result for a\.mjs/],
    [undefined, /no result for a\.mjs/],
    [{source: ''}, /without its messages for a\.mjs/],
    [{messages: [null], source: ''}, /without its messages for a\.mjs/],
    [{messages: [message]}, /without the source for a\.mjs/],
    [{messages: new Linter().verify('const =', {}), source: 'const ='}, /could not parse a\.mjs:1/],
  ];
  for (const [result, reason] of refused) assert.throws(() => breaksIn(result, {file: 'a.mjs', parse}), reason);
  assert.deepEqual(breaksIn({messages: []}, {file: 'a.mjs', parse}), []);
});

const knip = report => unusedFindings({json: JSON.stringify(report)});
const jscpd = pairs => duplicateFindings({json: JSON.stringify({duplicates: pairs.map(([a, b]) =>
  ({firstFile: {name: a, start: 1, end: 12}, secondFile: {name: b, start: 5, end: 16}}))})});

test('review lines keep the touched files only, by exact path and on either side of a duplicate', () => {
  const unused = knip({files: ['a.mjs', 'extra.mjs'], issues: [
    {file: 'lib/a.mjs', exports: [{name: 'other'}]},
    {file: 'b.mjs', exports: [{name: 'one'}], types: [{name: 'T'}], duplicates: [[{name: 'x'}, {name: 'y'}]]},
  ]});
  assert.deepEqual(reviewLines([unused], ['a.mjs', 'b.mjs']), [
    'review: unused file a.mjs', 'review: unused export b.mjs: one', 'review: unused type b.mjs: T', 'review: duplicate export b.mjs: x, y',
  ]);
  assert.deepEqual(reviewLines([jscpd([['a.mjs', 'z.mjs'], ['z.mjs', './a.mjs'], ['extra.mjs', 'z.mjs']])], ['a.mjs']), [
    'review: duplicate code a.mjs:1-12 and z.mjs:5-16', 'review: duplicate code z.mjs:1-12 and ./a.mjs:5-16',
  ]);
});

test('a tool that failed reads differently from a clean one, whatever was touched', () => {
  assert.deepEqual(reviewLines([knip({files: [], issues: []}), jscpd([])], ['a.mjs']), []);
  const badRows = new Map([
    [unusedFindings, [{files: [null], issues: []}, {files: [], issues: [null]}, {files: [], issues: [{exports: []}]},
      {files: [], issues: [{file: 'a.mjs', exports: [null]}]}, {files: [], issues: [{file: 'a.mjs', duplicates: [null]}]},
      ...['exports', 'types', 'duplicates'].map(field => ({files: [], issues: [{file: 'a.mjs', [field]: null}]}))]],
    [duplicateFindings, [{duplicates: [{}]}, {duplicates: [null]}, {duplicates: [{firstFile: {name: 'a.mjs'}}]},
      {duplicates: [{firstFile: {name: 'a.mjs'}, secondFile: {name: 'b.mjs'}}]},
      {duplicates: [{firstFile: {name: 'a.mjs', start: 1, end: 9}, secondFile: {name: 'b.mjs', start: null, end: 9}}]}]],
  ]);
  for (const [findings, reports] of badRows) {
    for (const run of [{error: 'status 2'}, {json: ''}, {json: '{not json'}, {json: '{}'}, {json: 'null'}, ...reports.map(r => ({json: JSON.stringify(r)}))]) {
      const lines = reviewLines([findings(run)], []);
      assert.equal(lines.length, 1);
      assert.match(lines[0], /^review: .* was not checked; \S/);
    }
  }
});

test('every category shows in the first 30 lines and no line is dropped', () => {
  const many = Array.from({length: 40}, (_, i) => `f${i}.mjs`);
  const lines = reviewLines([
    knip({files: many, issues: []}), jscpd(many.map(file => [file, 'z.mjs'])), longTestFindings([{file: 'f0.mjs', text: 'x\n'.repeat(500)}]),
  ], many);
  assert.equal(lines.length, 81);
  for (const kind of ['unused file', 'duplicate code', 'long test file']) assert.ok(lines.slice(0, 30).some(l => l.includes(kind)), kind);
});

test('a test file of 400 lines passes and one of 401 is shown', () => {
  const found = longTestFindings([
    {file: 'ends-with-newline.mjs', text: 'x\n'.repeat(400)}, {file: 'no-newline.mjs', text: `${'x\n'.repeat(399)}x`}, {file: 'over.mjs', text: 'x\n'.repeat(401)},
  ]);
  assert.deepEqual(found.map(f => f.line), ['review: long test file over.mjs is 401 lines (over 400)']);
});
