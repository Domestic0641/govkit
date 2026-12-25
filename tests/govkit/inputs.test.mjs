// Fast in-memory tests of the pure standards selection for a plan: which standards go with a plan, and the code/test
// path detection that brings code-design. No repository, disk or git is used.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {standardsFor} from '../../govkit/bin/lib/inputs.mjs';

const doc = '- none: no documentation changes';
const noTests = '- none: no tests';

function plan({parts = [], tests = noTests, docs = doc, tasks = ''} = {}) {
  const partLines = [...parts.map(x => `- ${x}`), '- Evidence: read nothing.'].join('\n');
  return `# Intent
Items: a

# Plan

## Executive summary
- Nothing.

## Parts affected
${partLines}

## Tasks

### Tests
${tests}

### Documentation
${docs}

${tasks}`;
}

function freshTask(write, step = '`src/a.mjs`') {
  return `### 1. Do the work
Write: ${write}
Read: none
Verify: observation
Actions: none
- 1.1 ${step}: what becomes true.
`;
}

test('standardsFor returns testing and code-design when Tests is not none, even without code paths', () => {
  const out = standardsFor(plan({
    parts: ['`docs/guide.md`'],
    tests: '- `tests/guide.test.mjs`: the new guide behaviour',
  }));
  assert.deepEqual(out, ['code-design', 'testing']);
});

test('standardsFor keeps deterministic order and no duplicates', () => {
  const text = plan({
    parts: ['`src/a.mjs`', '`src/b.py`'],
    tests: '- `tests/a.test.mjs`: behaviour',
    docs: '- `docs/a.md`: the reader and the point',
    tasks: freshTask('`src/a.mjs`'),
  });
  assert.deepEqual(standardsFor(text), ['code-design', 'testing', 'documentation']);
});

test('standardsFor finds code files with Tests none in Parts affected and task Write, including new: and extensionless scripts', () => {
  for (const code of ['`src/a.mjs`', '`src/b.py`', '`src/c.ts`', '`new: src/mod.js`', '`bin/govkit`']) {
    assert.ok(standardsFor(plan({parts: [code]})).includes('code-design'), `Parts affected ${code}`);
    assert.ok(standardsFor(plan({tasks: freshTask(code)})).includes('code-design'), `Write ${code}`);
  }
});

test('standardsFor treats code folders as code and doc folders as documentation', () => {
  for (const folder of ['`src/foo/`', '`src/`', '`lib/`', '`bin/`', '`tests/`']) {
    assert.ok(standardsFor(plan({parts: [folder]})).includes('code-design'), `Parts affected ${folder}`);
    assert.ok(standardsFor(plan({tasks: freshTask(folder)})).includes('code-design'), `Write ${folder}`);
  }
  const docParts = ['`docs/`', '`capabilities/`', '`govkit/standards/`', '`govkit/cards/`', '`govkit/rules/`', '`govkit/records/`'];
  assert.deepEqual(standardsFor(plan({parts: docParts})), []);
});

test('standardsFor omits code-design for pure .md/.txt plans with backticked single-word identifiers', () => {
  const text = plan({
    parts: ['`govkit/standards/testing.md`', '`docs/notes.txt`', '`standards`', '`plan-review`', '`STANDARDS`'],
    tests: noTests,
    docs: '- `docs/guide.md`: the reader and the point',
    tasks: freshTask('`docs/guide.md`', '`docs/guide.md`'),
  });
  assert.deepEqual(standardsFor(text), ['documentation']);
  const docOnly = plan({
    parts: ['`govkit/cards/planning.md`', '`standards`', '`plan-review`', '`STANDARDS`'],
  });
  assert.deepEqual(standardsFor(docOnly), []);
});

test('standardsFor skips the test-operations text scan when Tests is none', () => {
  const text = plan({
    parts: ['`src/a.mjs`'],
    tests: '- none: the everyday set is not changed',
    tasks: freshTask('`src/a.mjs`'),
  });
  assert.deepEqual(standardsFor(text), ['code-design']);
});

test('standardsFor includes test-operations when the plan touches govkit.yaml, project-guide.md or TESTING.md', () => {
  for (const part of ['`govkit.yaml`', '`govkit/records/project-guide.md`', '`tests/TESTING.md`']) {
    assert.ok(standardsFor(plan({parts: [part]})).includes('test-operations'), `Parts affected ${part}`);
    assert.ok(standardsFor(plan({tasks: freshTask(part)})).includes('test-operations'), `Write ${part}`);
  }
});

test('standardsFor includes test-operations when Tests names test sets, budgets or broad runs', () => {
  for (const tests of [
    '- `tests/a.test.mjs`: joins the everyday set',
    '- `tests/a.test.mjs`: runs with the feature sets',
    '- `tests/a.test.mjs`: keeps the everyday run within its time budget',
    '- `tests/a.test.mjs`: follows check.feature',
    '- `tests/a.test.mjs`: a broad run over the component',
    '- `tests/a.test.mjs`: the quarantined test is left out',
    '- `tests/a.test.mjs`: read the project guide first',
  ]) {
    assert.deepEqual(standardsFor(plan({tests})), ['code-design', 'testing', 'test-operations'], tests);
  }
});

test('task standards depend on selected writes, not unrelated plan work', () => {
  const text = plan({tests: '- tests changed', docs: '- docs changed', tasks: [freshTask('`src/a.mjs`'), '### 2. Docs\nWrite: `docs/guide.md`\nRead: none\n- 2.1 `docs/guide.md`: change', '### 3. Tests\nWrite: `tests/a.test.mjs`\nRead: none\n- 3.1 `tests/a.test.mjs`: change'].join('\n\n')});
  assert.deepEqual(standardsFor(text, {tasks: [1]}), ['code-design']);
  assert.deepEqual(standardsFor(text, {tasks: [2]}), ['documentation']);
  assert.deepEqual(standardsFor(text, {tasks: [3]}), ['code-design', 'testing']);
  assert.deepEqual(standardsFor(text, {tasks: []}), []);
});

test('V11: refactoring is named for a cleanup or an agreed shape, for the whole plan and one task', () => {
  const base = plan({tasks: freshTask('`src/a.mjs`')});
  const withIntent = sections => base.replace('Items: a', `Items: a\n\n${sections}`);
  for (const sections of ['## Strategy check\nKind: simplify', '## Target shape\n- `src/a.mjs` · pure · decides']) {
    for (const opts of [undefined, {tasks: [1]}]) assert.ok(standardsFor(withIntent(sections), opts).includes('refactoring'), sections);
  }
  for (const sections of ['## Strategy check\nKind: fix', '## Target shape\n- none: nothing moves']) {
    for (const opts of [undefined, {tasks: [1]}]) assert.ok(!standardsFor(withIntent(sections), opts).includes('refactoring'), sections);
  }
});

