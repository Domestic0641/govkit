// A moved test is compared with its old self (test-moves-core.mjs; capabilities/review.md R7): what is whole needs no reason, what is lost is named.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compareMoves, compareStays, testCases} from '../../govkit/bin/lib/test-moves-core.mjs';

const A = 'tests/test_a.py', B = 'tests/unit/test_b.py', C = 'tests/unit/test_c.py', J = 'tests/a.test.mjs', K = 'tests/unit/b.test.mjs';
const text = (...lines) => lines.join('\n') + '\n';
// One file moved, as Git pairs it: what is named under the old path and, by line number, under the new one.
function move(before, after, {from = A, to = B, pair = true} = {}) {
  const {files, moved} = compareMoves({gone: {[from]: before}, fresh: {[to]: after}, pairs: pair ? [[from, to]] : []});
  const o = files[from] ?? {lost: [], changed: [], checks: []}, n = files[to] ?? {skips: [], silences: []};
  return {lost: o.lost, changed: o.changed, checks: o.checks, skips: n.skips.map(s => s.line), silences: n.silences.map(s => s.line), moved: moved.map(m => m.name)};
}
const js = (before, after, more) => move(before, after, {from: J, to: K, ...more});
const said = more => ({lost: [], changed: [], checks: [], skips: [], silences: [], moved: [], ...more});
const py = (name, ...body) => text(`def ${name}():`, ...body.map(l => `    ${l}`));

// V1: what moved whole

test('a renamed or split file is not named, and its old skips and silencing comments are not new', () => {
  const one = text('@pytest.mark.skipif(WINDOWS, reason="posix only")', 'def test_one():', '    import os  # noqa: F401', '    assert run() == 1');
  const two = py('test_two', 'pytest.skip("later")', 'assert run() == 2');
  assert.deepEqual(move(one + two, one + two), said({moved: ['test_one', 'test_two']}));
  const split = compareMoves({gone: {[A]: one + two}, fresh: {[B]: one, [C]: two}, pairs: [[A, B]]});
  assert.deepEqual(split, {files: {}, moved: [{name: 'test_one', from: A, to: B}, {name: 'test_two', from: A, to: C}]});
});

test('a skip or an assertion that is only laid out differently is the same', () => {
  const before = text('@pytest.mark.skipif(', '    WINDOWS,', '    reason="posix only",', ')', 'def test_one():', '    assert run(', '        1,  # first', '        2,', '    ) == 3');
  const after = text('@pytest.mark.skipif(WINDOWS, reason="posix only")', 'def test_one():', '    assert run(1, 2) == 3');
  assert.deepEqual(move(before, after), said({moved: ['test_one']}));
  assert.deepEqual(js("test('a', () => {\n  assert.equal(\n    f(1),\n    2,\n  );\n});\n", "test('a', () => {\n  assert.equal(f(1), 2);\n});\n"), said({moved: ['a']}));
  assert.deepEqual(move(py('test_one', 'assert run() == (1,)'), py('test_one', 'assert run() == (1)')).changed, ['test_one'], 'a tuple is no call');
  assert.deepEqual(move(py('test_one', 'assert run() == "a b"'), py('test_one', 'assert run() == "a  b"')).changed, ['test_one'], 'space inside a string counts');
});

test('a conftest.py without a test brings its skip, silencing comment and assertion along, also under another name', () => {
  const helper = text('import os  # noqa: F401', '', 'def workspace(tmp_path):', '    if os.name == "nt":', '        pytest.skip("posix only")', '    assert tmp_path.exists()', '    return tmp_path');
  for (const to of ['tests/unit/conftest.py', 'tests/support/change_fixtures.py']) assert.deepEqual(move(helper, helper, {from: 'tests/change/conftest.py', to}), said());
});

test('a whole move is found although another file that is gone has a test of the same name', () => {
  const same = py('test_one', 'assert run() == 1');
  const {files, moved} = compareMoves({gone: {'tests/test_0.py': same, [A]: same}, fresh: {[B]: same}, pairs: [[A, B]]});
  assert.deepEqual(Object.keys(files), ['tests/test_0.py']);
  assert.deepEqual(moved, [{name: 'test_one', from: A, to: B}]);
});

test('JavaScript with quotes in patterns and nested templates is read', () => {
  const src = text("import {test} from 'node:test';", "test('patterns', () => {", '  const quotes = /["\'`/]/g, half = (a + b) / 2, s = `x ${f(`y ${g("}")}`)} \'`;', "  assert.match(s, /it's [\"/]/);", '});',
    "describe('group', () => {", "  it.each([1, 2])('case %i', n => { expect(n)", '    .not.toBe(3); });', '});');
  assert.deepEqual(js(src, src), said({moved: ['patterns', 'case %i']}));
});

test('Python with nested f-strings and long strings is read', () => {
  const src = text('def test_one():', '    text = f"{", ".join(x)} {d["#"]:>{w}} {{"', '    doc = """', 'def test_sample():', "    it's", '"""', '    assert text == doc');
  assert.deepEqual(move(src, src), said({moved: ['test_one']}));
});

// V2: what is lost on the way

test('a removed file and a dropped test are named, also when a test was added', () => {
  const one = py('test_one', 'assert run() == 1'), two = py('test_two', 'assert run() == 2'), other = py('test_other', 'assert run() == 2');
  assert.deepEqual(compareMoves({gone: {[A]: one + two}}).files[A].lost, ['test_one', 'test_two']);
  assert.deepEqual(move(one + two, one), said({lost: ['test_two'], moved: ['test_one']}));
  assert.deepEqual(move(one + two, one + other), said({lost: ['test_two'], moved: ['test_one']}), 'a renamed test is lost under its old name');
  assert.deepEqual(js("test('a', () => { assert.ok(1); });\ntest('b', () => {});\n", "test('a', () => { assert.ok(1); });\ntest('c', () => {});\n"), said({lost: ['b'], moved: ['a']}));
});

test('an assertion that is gone or changed names its test', () => {
  const cases = [
    [['assert run() == 1'], ['assert run() == 2']],
    [['assert run() == 1'], ['assert run()', 'assert run() is not None']],
    [['assert run(', '    1,', ') == {', '    "a": 1,', '}'], ['assert run(', '    1,', ') == {', '    "a": 2,', '}']],
    [['assert ready()', 'act()', 'assert ready()'], ['assert ready()', 'act()']],
    [['mock.assert_not_called()'], ['mock.called']],
    [['mock.assert_any_call(1)'], ['mock.assert_any_call(2)']],
    [['with pytest.raises(ValueError):', '    run()'], ['with pytest.raises(Exception):', '    run()']],
    [['if ready: assert run()'], ['if ready: run()']],
    [['act(); assert run()'], ['act()']],
  ];
  for (const [before, after] of cases) assert.deepEqual(move(py('test_one', ...before), py('test_one', ...after)), said({changed: ['test_one']}), before.join(' '));
});

test('a moved test that only gains an assertion is whole; one that changes another on the way is named', () => {
  const two = (a, b) => py('test_kept', ...a) + py('test_bent', ...b);
  assert.deepEqual(move(two(['assert run() == 1'], ['assert run() == 2']), two(['assert run() == 1', 'assert ready()'], ['assert run() == 3', 'assert ready()'])),
    said({changed: ['test_bent'], moved: ['test_kept']}));
  const both = (a, b) => `test('kept', () => {\n  ${a}\n});\ntest('bent', () => {\n  ${b}\n});\n`;
  assert.deepEqual(js(both('assert.equal(a, 1);', 'assert.equal(a, 2);'), both('assert.equal(a, 1);\n  assert.ok(b);', 'assert.equal(a, 3);\n  assert.ok(b);')),
    said({changed: ['bent'], moved: ['kept']}));
});

test('a changed chain after expect names its test', () => {
  const body = line => `test('a', async () => {\n  ${line}\n});\n`;
  for (const [before, after] of [
    ['expect(res).not.toEqual({a: 1});', 'expect(res).toEqual({a: 1});'],
    ['expect(res)\n    .toEqual({a: 1});', 'expect(res)\n    .toBeDefined();'],
    ['await expect(res).rejects.toThrow();', 'expect(res).rejects.toThrow();'],
    ['expect(res).to.be.true;', 'expect(res).to.be.ok;'],
    ["assert.deepEqual(res, {\n    a: 'x',\n  });", "assert.deepEqual(res, {\n    a: 'y',\n  });"],
  ]) assert.deepEqual(js(body(before), body(after)), said({changed: ['a']}), before);
});

test('a check in a helper or a conftest.py is named when it is lost', () => {
  const helper = check => text('def same(a, b):', `    ${check}`) + py('test_one', 'same(1, 1)');
  assert.deepEqual(move(helper('assert a == b'), helper('return a == b')), said({checks: ['assert a==b'], moved: ['test_one']}));
  assert.deepEqual(move(text('def ready(x):', '    assert x'), text('def ready(x):', '    pass'), {from: 'tests/conftest.py', to: 'tests/unit/conftest.py'}), said({checks: ['assert x']}));
  assert.deepEqual(move(text('def ready(x):', '    assert x'), py('test_new', 'assert x'), {from: 'tests/conftest.py'}).checks, ['assert x'], 'one inside a test does not stand in for it');
  const f = check => `const same = (a, b) => { ${check} };\ntest('a', () => { same(1, 1); });\n`;
  assert.deepEqual(js(f('assert.equal(a, b);'), f('')), said({checks: ['assert.equal(a,b)'], moved: ['a']}));
});

test('of two tests with one name, the one that is lost is named', () => {
  const box = (name, n) => text(`class ${name}:`, '    def test_one(self):', `        assert run() == ${n}`);
  assert.deepEqual(move(box('TestX', 1) + box('TestY', 2), box('TestY', 2)), said({lost: ['test_one'], moved: ['test_one']}));
  assert.deepEqual(move(box('TestX', 1) + box('TestY', 2), box('TestY', 2) + box('TestX', 1)), said({moved: ['test_one', 'test_one']}));
});

test('a test whose only namesake is in a file that stays is lost', () => {
  // A file that stays is no input, whether the namesake was there before or joined it.
  const {files} = compareMoves({gone: {[A]: py('test_one', 'assert 1') + py('test_two', 'assert 2')}, fresh: {[B]: py('test_two', 'assert 2')}, pairs: [[A, 'tests/test_stays.py']]});
  assert.deepEqual(files[A].lost, ['test_one']);
});

test('a loss between two patterns that hold a quote is seen', () => {
  const src = middle => `test('a', () => { f(/'/); });\n${middle}test('c', () => { f(/'/); });\n`;
  assert.deepEqual(js(src("test('b', () => {});\n"), src('')), said({lost: ['b'], moved: ['a', 'c']}));
});

// V3: a test that keeps its name and no longer runs

test('a Python test moved under a skip has a new skip', () => {
  const plain = py('test_one', 'assert run()'), inClass = (...top) => text(...top, '    def test_one(self):', '        assert run()');
  assert.deepEqual(move(plain, text('pytestmark = pytest.mark.skip(reason="x")') + plain), said({skips: [1]}));
  assert.deepEqual(move(plain, text('if WINDOWS:', '    pytest.skip("x", allow_module_level=True)') + plain), said({skips: [2]}));
  assert.deepEqual(move(plain, inClass('@pytest.mark.skip', 'class TestX:')), said({skips: [1]}));
  assert.deepEqual(move(plain, inClass('class TestX:', '    pytestmark = pytest.mark.skip')), said({skips: [2]}));
  const named = text('needs_x = pytest.mark.skipif(NO_X, reason="x")') + py('test_two', 'assert run()');
  assert.deepEqual(move(named + plain, `${named}@needs_x\n${plain}`), said({skips: [4], moved: ['test_two']}), 'a skip kept under a name');
});

test('a JavaScript test moved under a skip or beside an only has a new skip', () => {
  const one = "test('a', () => { assert.ok(1); });\n";
  for (const after of [`describe.skip('g', () => {\n${one}});\n`, `describe('g', {skip: true}, () => {\n${one}});\n`, `test.only('b', () => {});\n${one}`, `test('b', {only: true}, () => {});\n${one}`, "test('a', {skip: 'x'}, () => { assert.ok(1); });\n", "xit('a', () => { assert.ok(1); });\n"])
    assert.deepEqual(js(one, after), said({skips: [1]}), after);
});

test('a test pasted into a string or a comment is lost', () => {
  const one = py('test_one', 'assert run()'), a = "test('a', () => {});\n";
  assert.deepEqual(move(one, `SAMPLE = """\n${one}"""\n`), said({lost: ['test_one']}));
  assert.deepEqual(move(one, one.replace(/^/gm, '# ')), said({lost: ['test_one']}));
  assert.deepEqual(js(a, `const sample = \`\n${a}\`;\n`), said({lost: ['a']}));
  assert.deepEqual(js(a, `/*\n${a}*/\n`), said({lost: ['a']}));
});

test('a test moved to a file name that is no test is lost', () => {
  const one = py('test_one', 'assert run()'), a = "test('a', () => {});\n", go = 'func TestOne(t *testing.T) {\n}\n', tsx = "test('a', () => {});\n";
  for (const to of ['tests/a.py', 'tests/conftest.py']) assert.deepEqual(move(one, one, {to}), said({lost: ['test_one']}), to);
  assert.deepEqual(js(a, a, {to: 'tests/a.mjs'}), said({lost: ['a']}));
  assert.deepEqual(move(go, go, {from: 'tests/foo_test.go', to: 'tests/foo.go'}), said({lost: ['TestOne']}));
  assert.deepEqual(move(tsx, tsx, {from: 'tests/a.test.tsx', to: 'tests/a.tsx'}), said({lost: ['a']}));
});

test('a test moved to where it is not collected is lost', () => {
  const one = py('test_one', 'assert run()'), inside = one.replace(/^(?=.)/gm, '    ');
  for (const top of ['def helper():', 'class Checks:', 'def test_other():', 'if False:']) assert.deepEqual(move(one, `${top}\n${inside}`).lost, ['test_one'], top);
  assert.deepEqual(move(one, `class TestX:\n${inside}`), said({moved: ['test_one']}));
  const child = `def test_other():\n${inside}`;
  assert.deepEqual(move(child, child), said({moved: ['test_other', 'test_one']}), 'one that stood there before is no loss');
  assert.deepEqual(js("test('a', () => {});\n", "function never() {\n  test('a', () => {});\n}\n").lost, ['a']);
});

test('a skip belongs to the test below it, and one old skip or silencing comment excuses no second', () => {
  const one = py('test_one', 'assert 1'), two = py('test_two', 'assert 2'), skip = '@pytest.mark.skip(reason="x")\n';
  assert.deepEqual(move(one + skip + two, skip + one + two), said({skips: [1], moved: ['test_two']}));
  assert.deepEqual(move(one + skip + two, skip + one + skip + two), said({skips: [1], moved: ['test_two']}));
  assert.deepEqual(move(skip + one + two, skip + skip + one + two).skips.length, 1);
  const quiet = (...ends) => py('test_one', ...ends.map((e, i) => `x${i} = 1${e}`));
  assert.deepEqual(move(quiet('  # noqa', ''), quiet('  # noqa', '  # noqa')), said({silences: [3]}));
  assert.deepEqual(move(text('import a  # noqa', 'import b') + one, text('import a  # noqa', 'import b  # noqa') + one), said({silences: [2], moved: ['test_one']}));
});

test('a renamed test keeps an old skip only from a lost test of a file it came from', () => {
  const kept = py('test_kept', 'assert 1'), named = n => `@pytest.mark.skipif(WINDOWS, reason="x")\n${py(n, 'assert 2')}`;
  assert.deepEqual(move(kept + named('test_old'), kept + named('test_new')), said({lost: ['test_old'], moved: ['test_kept']}));
  assert.deepEqual(move(kept + named('test_old'), kept + named('test_new') + named('test_more')).skips.length, 1);
  assert.deepEqual(move(named('test_old'), named('test_new'), {pair: false}), said({lost: ['test_old'], skips: [1]}), 'a file with no tie to it is no source');
});

// V4: what cannot be read

test('a file that cannot be read to the end is judged by its lines, as removed or new', () => {
  const one = "test('a', {skip: true}, () => {\n  assert.ok(1);\n});\n";
  for (const end of ['f(() => {}\n', 'const s = "open\n', 'const s = `open\n', '/* open\n', 'const x = {} / 2;\n', 'const x = i++ / 2;\n', 'const x = <p>it is</p>;\n', 'f(]);\n'])
    assert.deepEqual(js(one + end, one + end), said({lost: ['a'], checks: ['assert.ok(1);'], skips: [1]}), end);
  const src = py('test_one', 'assert run()  # noqa');
  for (const end of ['x = (1\n', 'x = "open\n', '"""open\n', 'if x:\n\ty()\n']) assert.deepEqual(move(src + end, src + end), said({lost: ['test_one'], checks: ['assert run()  # noqa'], silences: [2]}), end);
  const {files} = compareMoves({gone: {[A]: src}, fresh: {[B]: `${src}x = (1\n`}, pairs: [[A, B]]});
  assert.deepEqual([files[A].lost, files[A].unreadable, files[B].unreadable], [['test_one'], false, true]);
});

test('a file in another language counts as moved only when it is unchanged', () => {
  const go = 'func TestOne(t *testing.T) {\n\tt.Skip("x")\n}\n', at = {from: 'tests/a_test.go', to: 'tests/unit/b_test.go'};
  assert.deepEqual(move(go, go, at), said({moved: ['TestOne']}));
  assert.deepEqual(move(go, `${go}\n`, at), said({lost: ['TestOne'], skips: [2]}));
  assert.deepEqual(move("it('a', () => {});\n", "it('a', () => { });\n", {from: 'tests/a.test.jsx', to: 'tests/b.test.jsx'}), said({lost: ['a']}));
});

// V3: tests in a file that stays, testCases, and until: marks

test('V3: testCases lists repeats, skipped, and until: on its line or the line above', () => {
  const src = text(
    "test('a', () => { assert.ok(1); });",
    "test('a', () => { assert.ok(2); });",
    "test.skip('b', () => {});",
    '// until: 2027-01-01',
    "test('c', () => { assert.ok(3); });",
    "test('d', () => { assert.ok(4); }); // until: my-change",
  );
  assert.deepEqual(testCases(J, src), [
    {name: 'a', skipped: false, until: false},
    {name: 'a', skipped: false, until: false},
    {name: 'b', skipped: true, until: false},
    {name: 'c', skipped: false, until: true},
    {name: 'd', skipped: false, until: true},
  ]);
  assert.equal(testCases(J, 'const s = "open\n'), null);
});

test('V3: compareStays catches swaps, duplicate loss, fewer assertions in staying tests or helpers, and ignores renames, moves, reworded assertions and until:', () => {
  const swap = compareStays(J, "test('a', () => { assert.equal(1, 1); });\n", "test('b', () => { assert.equal(2, 2); });\n");
  assert.deepEqual(swap, {lost: ['a'], changed: [], checks: []});

  const rename = compareStays(J, "test('a', () => { assert.equal(1, 1); });\n", "test('b', () => { assert.equal(1, 1); });\n");
  assert.deepEqual(rename, {lost: [], changed: [], checks: []});

  const moved = compareStays(J, "test('a', () => { assert.equal(1, 1); });\n", '', {[K]: "test('a', () => { assert.equal(1, 1); });\n"});
  assert.deepEqual(moved, {lost: [], changed: [], checks: []});

  const until = compareStays(J, "// until: my-change\ntest('temp', () => { assert.equal(1, 1); });\n", '');
  assert.deepEqual(until, {lost: [], changed: [], checks: []});

  const dup = compareStays(J, "test('a', () => { assert.equal(1, 1); });\ntest('a', () => { assert.equal(2, 2); });\n", "test('a', () => { assert.equal(2, 2); });\n");
  assert.deepEqual(dup, {lost: ['a'], changed: [], checks: []});

  // Removed test with assertions does not mark rest of file; staying test with fewer assertions does, even beside removed/added tests.
  const dropWithAssert = compareStays(J, "test('a', () => { assert.ok(1); assert.ok(2); });\ntest('b', () => { assert.ok(3); });\n", "test('b', () => { assert.ok(3); });\n");
  assert.deepEqual(dropWithAssert, {lost: ['a'], changed: [], checks: []});

  const fewerStay = compareStays(J, "test('a', () => { assert.ok(1); });\ntest('b', () => { assert.ok(2); assert.ok(3); });\n", "test('b', () => { assert.ok(2); });\ntest('c', () => { assert.ok(4); assert.ok(5); });\n");
  assert.deepEqual(fewerStay, {lost: ['a'], changed: ['b'], checks: []});

  // Reworded assertion in staying test or helper does not mark changed/checks; fewer in helper does.
  const reword = compareStays(J, "const h = x => { assert.equal(x, 1); };\ntest('a', () => { assert.equal(1, 1); });\n", "const h = x => { assert.equal(x, 2); };\ntest('a', () => { assert.equal(1, 2); });\n");
  assert.deepEqual(reword, {lost: [], changed: [], checks: []});

  const helperLess = compareStays(J, "const h = x => { assert.ok(x); assert.equal(x, 1); };\n", "const h = x => { assert.ok(x); };\n");
  assert.equal(helperLess.checks.length, 1);

  // Removed file holding only until: tests names nothing.
  const removedUntil = compareMoves({gone: {[J]: "// until: 2027-01-01\ntest('temp', () => { assert.ok(1); });\n"}});
  assert.deepEqual(removedUntil.files, {});

  // Unreadable staying file returns null so change-report-core falls back.
  assert.equal(compareStays(J, 'const s = "open\n', "test('a', () => {});\n"), null);

  // A skipped test (even with a permanent mark) cannot substitute for an active test on rename or peer move.
  const renameSkip = compareStays(J, "test('a', () => { assert.equal(1, 1); });\n", "test.skip('b', () => { assert.equal(1, 1); }); // permanent: not run\n");
  assert.deepEqual(renameSkip, {lost: ['a'], changed: [], checks: []});
  const moveSkip = compareStays(J, "test('a', () => { assert.equal(1, 1); });\n", '', {[K]: "test.skip('a', () => { assert.equal(1, 1); }); // permanent: not run\n"});
  assert.deepEqual(moveSkip, {lost: ['a'], changed: [], checks: []});
});
