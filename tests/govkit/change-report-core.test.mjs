// What a change's diff reports (change-report-core.mjs), from diff and manifest text alone.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {changeFacts, manifestPaths, reviewLines} from '../../govkit/bin/lib/change-report-core.mjs';
import {recordedLines} from '../../govkit/bin/lib/deliver-core.mjs';

const file = (path, {add = [], del = [], mode = ''} = {}) => [`diff --git a/${path} b/${path}`, ...(mode ? [`${mode} file mode 100644`] : []), `--- a/${path}`, `+++ b/${path}`, '@@ -1 +1 @@', ...del.map(l => `-${l}`), ...add.map(l => `+${l}`)].join('\n');
const report = (diff, more = {}) => Object.fromEntries(changeFacts({diff: diff.join('\n'), ...more}).lines.map(l => [l.slice(2, l.indexOf(':')), l.slice(l.indexOf(':') + 2)]));

test('a Node change shows growth apart, new dependencies, loosened tests and changed rules', () => {
  const diff = [
    file('src/a.mjs', {add: ['const a = 1; // eslint-disable-line'], mode: 'new'}),
    file('tests/a.test.mjs', {del: ["test('adds', () => {", '  assert.equal(1, 1);', '});'], add: ["test.skip('later', () => {});"]}),
    file('tests/b.test.mjs', {del: ['  expect(x).toBe(1);']}),
    file('package.json', {add: ['x']}),
    file('eslint.config.js', {add: ['x'], del: ['y', 'z']}),
    file('tools/lint.cfg', {add: ['x']}),
    file('.dependency-cruiser-known-violations.json', {add: ['x']}),
    file('README.md', {del: ['old'], mode: 'deleted'}),
  ];
  assert.deepEqual(manifestPaths(diff.join('\n')), ['package.json']);
  const said = report(diff, {before: {'package.json': '{"dependencies":{"a":"1"}}'}, after: {'package.json': '{"dependencies":{"a":"2","left-pad":"1"}}'}, command: ['node', './tools/lint.cfg'], plan: 'about 5 lines'});
  assert.equal(said.Size, '8 files changed · code +2 -2 · tests +1 -4 · other +3 -1 · 1 new, 1 removed · plan: about 5 lines');
  assert.equal(said['New dependencies'], 'left-pad (package.json)');
  assert.equal(said['Tests removed or loosened'], 'tests/a.test.mjs: tests -1 +1, assertions -1 +0, skips added 1; tests/b.test.mjs: tests -0 +0, assertions -1 +0, skips added 0');
  assert.equal(said['Rules loosened or changed'], 'src/a.mjs: silencing comments added 1; eslint.config.js +1 -2; tools/lint.cfg +1 -0; .dependency-cruiser-known-violations.json +1 -0');
});

test('a Python change shows the same', () => {
  const diff = [
    file('pkg/a.py', {add: ['import os  # noqa: F401', 'x = f()  # type: ignore']}),
    file('tests/test_a.py', {del: ['def test_adds():', '    assert add(1, 1) == 2'], add: ['@pytest.mark.skip', '    pass']}),
    file('pyproject.toml', {add: ['x']}),
    file('requirements-dev.txt', {add: ['ruff==1']}),
    file('ruff-baseline.json', {add: ['x']}),
    file('tools/structure/importlinter.toml', {add: ['x'], del: ['y']}),
    file('.importlinter', {add: ['x']}),
    file('go.mod', {add: ['x']}),
  ];
  const said = report(diff, {
    before: {'pyproject.toml': '[project]\nname = "p"\ndependencies = ["dagster>=1"]\n'},
    after: {'pyproject.toml': '[project]\nname = "p"\ndependencies = [\n  "dagster>=2",  # pinned\n  "uvicorn[standard]>=1",\n]\n[dependency-groups]\ndev = ["pytest"]\n', 'requirements-dev.txt': 'ruff==1\n'},
  });
  assert.equal(said['New dependencies'], 'uvicorn, pytest (pyproject.toml); ruff (requirements-dev.txt); go.mod changed');
  assert.equal(said['Tests removed or loosened'], 'tests/test_a.py: tests -1 +0, assertions -1 +0, skips added 1');
  assert.equal(said['Rules loosened or changed'], 'pkg/a.py: silencing comments added 2; pyproject.toml +1 -0; ruff-baseline.json +1 -0; tools/structure/importlinter.toml +1 -1; .importlinter +1 -0');
  assert.match(said.Size, /plan: the plan gives none$/);
});

test('a plain change reports nothing loosened or added, and text in a string is not read as code', () => {
  const said = report([
    file('src/a.mjs', {add: ["const note = '// eslint-disable';"]}),
    file('tests/a.test.mjs', {del: ['  assert.equal(x, 1);'], add: ['  assert.equal(x, 2);', "  const s = 'it.skip(';"]}),
    file('package.json', {add: ['"version": "2"']}),
  ], {before: {'package.json': '{"version":"1"}'}, after: {'package.json': '{"version":"2"}'}});
  assert.equal(said['New dependencies'], 'none');
  assert.equal(said['Tests removed or loosened'], 'none');
  assert.equal(said['Rules loosened or changed'], 'none');
});

test('an unclosed quote before many backslashes is read at once', () => {
  const said = report([file('tests/a.test.mjs', {add: [`const s = '${'\\'.repeat(60)}`]})]);
  assert.equal(said['Tests removed or loosened'], 'none');
});

test('an unclosed dependency list full of comment marks is read at once', () => {
  const said = report([file('pyproject.toml', {add: ['x']})], {after: {'pyproject.toml': `[project]\ndependencies = [\n${'# '.repeat(60)}\n`}});
  assert.equal(said['New dependencies'], 'none');
});

test('review lines are the first 30 the check printed, with a count of the rest', () => {
  const lines = reviewLines(['ok\nreview: duplicate in a.py\n  review: indented is not one', Array.from({length: 31}, (_, i) => `review: ${i}`).join('\n')]);
  assert.equal(lines.length, 31);
  assert.equal(lines[0], 'For review: duplicate in a.py');
  assert.equal(lines.at(-1), 'For review: 2 more');
});

test('V3: review lines pin pure-module lines ahead of the 30-line cap when >30 moved-break notices overflow', () => {
  const moved = Array.from({length: 35}, (_, i) => `review: moved-break ${i}`).join('\n');
  const lines = reviewLines([`${moved}\nreview: pure modules (pyproject.toml): app.core, app.utils`], {logPath: '/tmp/run/output.log'});
  assert.equal(lines[0], 'For review: pure modules (pyproject.toml): app.core, app.utils');
  assert.equal(lines.length, 31);
  assert.equal(lines.at(-1), 'For review: 6 more (full output: /tmp/run/output.log)');
});

test('acceptance repeats the report lines and the size budget line, not the lines for review', () => {
  const mech = [...changeFacts().lines, '- Expected lengths: `a.mjs` 10 → 20, now 80 (miss)', '- Test time: `everyday` 12 s → 10 s, now 11.2 s (over the limit)', "- Code size: govkit/bin/ has 9 lines, 1 over its budget of 8; this change's own growth +1 · why", '- Changed outside all task write scopes: none', '- Project check: `t` passed · 1 s', '    For review: duplicate'].join('\n');
  assert.deepEqual(recordedLines([], mech).split('\n').map(l => l.slice(0, l.indexOf(':'))), ['- Size', '- New dependencies', '- Tests removed or loosened', '- Rules loosened or changed', '- Expected lengths', '- Test time', '- Code size']);
});

test('the moved-whole and permanent-skip lines appear only when there are any, and acceptance repeats them', () => {
  const body = "test('adds', () => { assert.equal(1, 1); });\n";
  const diff = [
    file('tests/a.test.mjs', {del: [body.trim()], mode: 'deleted'}),
    file('tests/unit/a.test.mjs', {add: [body.trim()], mode: 'new'}),
    file('tests/w.test.mjs', {add: ["test.skip('w', () => {}); // permanent: no Windows release"]}),
  ].join('\n');
  const facts = changeFacts({diff, tests: {gone: {'tests/a.test.mjs': body}, fresh: {'tests/unit/a.test.mjs': body}, stays: {'tests/w.test.mjs': "test.skip('w', () => {}); // permanent: no Windows release\n"}}});
  assert.deepEqual(facts.lines.slice(4), ['- Tests moved whole: 1 test in 1 file, now in tests/unit', '- Permanent skips added: tests/w.test.mjs:1: no Windows release']);
  assert.equal(facts.lines[2], '- Tests removed or loosened: none');
  assert.deepEqual(facts.loosened, []);
  assert.deepEqual(recordedLines([], facts.lines.join('\n')).split('\n'), facts.lines);
  assert.equal(changeFacts().lines.length, 4);
});

test('V3: a staying file with old text uses compareStays and reports losses; an unreadable one falls back to counts', () => {
  const before = "test('old', () => { assert.equal(1, 1); });\n";
  const after = "test('new', () => { assert.equal(2, 2); });\n";
  const diff = file('tests/s.test.mjs', {del: [before.trim()], add: [after.trim()]});
  const facts = changeFacts({diff, tests: {staysBefore: {'tests/s.test.mjs': before}, stays: {'tests/s.test.mjs': after}}});
  assert.deepEqual(facts.losses, [{path: 'tests/s.test.mjs', lost: ['old'], changed: [], checks: []}]);
  assert.deepEqual(facts.loosened, ['tests/s.test.mjs']);
  assert.match(facts.lines[2], /tests\/s\.test\.mjs: tests lost 1, changed 0, assertions lost outside tests 0/);

  const unread = changeFacts({diff, tests: {staysBefore: {'tests/s.test.mjs': 'const s = "open\n'}, stays: {'tests/s.test.mjs': after}}});
  assert.deepEqual(unread.losses, []);
  assert.deepEqual(unread.loosened, []);
  assert.equal(unread.lines[2], '- Tests removed or loosened: none');
});
