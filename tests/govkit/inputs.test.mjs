// Fast in-memory tests of the pure standards selection for a plan: which standards go with a plan, and the code/test
// path detection that brings code-design. No repository, disk or git is used.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {standardsFor} from '../../govkit/bin/lib/inputs.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {tasksPacket} from '../../govkit/bin/lib/hand-core.mjs';
import {parseGatesConfig} from '../../govkit/bin/lib/gates-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';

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

test('V4: check.quick is validated and packets attach the quick check only when a task writes beyond Markdown', () => {
  const ok = parseConfig('check:\n  command:\n    - node\n    - full.mjs\n  quick:\n    - node\n    - quick.mjs\n');
  assert.deepEqual(ok.check.quick, ['node', 'quick.mjs']);
  assert.throws(() => parseConfig('check:\n  command:\n    - node\n  quick: []\n'), /check\.quick/);
  assert.throws(() => parseConfig('check:\n  command:\n    - node\n  quick: node quick.mjs\n'), /check\.quick/);
  assert.throws(() => parseConfig('check:\n  none: no check\n  quick:\n    - node\n'), /check\.quick.*check\.command|check\.none/);

  const gatesConfig = parseGatesConfig({
    version: 2,
    protected_surfaces: {prefixes: ['AGENTS.md', 'capabilities/'], capability_deltas_always_protected: true},
    thresholds: {
      research: {inline_read_budget: {max_lines: 100, tools: ['read']}, inline_max_min_risk_openness: 'low'},
      execution: {worker_max_tasks: 1, loop_min_tasks: 4, in_context_verify: 'command', in_context_require_unprotected: true},
      diff_isolation: {in_context_max_lines: 50, in_context_max_files: 3, in_context_max_hunks: 3, worker_max_lines: 200, worker_max_files: 10, worker_max_hunks: 10},
      auto_merge: {max_risk: 'low', max_reach: 'low'},
    },
    ratchet: {monotonic: true, tier_order: ['low', 'middle', 'high'], escalation_order: ['low', 'middle', 'high']},
  });
  const quickLine = '- Quick check: `node quick.mjs` has to pass as well, after your last edit. Correct what your work caused. If it takes more than 10 seconds, stop it and go on.';
  const packetFor = (write, quickCheck = ['node', 'quick.mjs']) => {
    const text = plan({tasks: `### 1. Work\nWrite: ${write}\nRead: none\nVerify: command\nActions: none\n- 1.1 step\nProof: \`true\` passes\nWhere: a worker\n`});
    return tasksPacket({text, plan: parsePlan(text), tasks: [1], commit: 'c1', gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: [], quickCheck}).inputs[1].body;
  };
  for (const w of ['`src/a.mjs`', '`docs/a.md`, `src/a.mjs`', '`docs/`', '`govkit.yaml`']) {
    assert.ok(packetFor(w).includes(quickLine), `expected quick check for ${w}`);
  }
  for (const w of ['`docs/a.md`', '`docs/a.md`, `README.MD`', 'none']) {
    assert.ok(!packetFor(w).includes('Quick check:'), `unexpected quick check for ${w}`);
  }
  assert.ok(!packetFor('`src/a.mjs`', null).includes('Quick check:'), 'no quick check when project names none');
});

