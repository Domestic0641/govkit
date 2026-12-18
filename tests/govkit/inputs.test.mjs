// Fast in-memory tests of the pure standards selection for a plan: which standards go with a plan, and the code/test
// path detection that brings code-design. No repository, disk or git is used.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {standardsFor, kitTextBlock} from '../../govkit/bin/lib/inputs.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {mkdtempSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {renderInputs} from '../../govkit/bin/lib/start-inputs.mjs';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {renderCard} from '../../govkit/bin/lib/render.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');

const doc = '- none: no documentation changes';
const noTests = '- none: no tests';

function plan({parts = [], tests = noTests, docs = doc, tasks = ''} = {}) {
  const partLines = [...parts.map(x => `- ${x}`), '- Evidence: read nothing.'].join('\n');
  return `# Plan: p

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
Mechanical: ineligible: test fixture
Actions: none
- 1.1 ${step}: what becomes true.
`;
}

function legacyTask(step) {
  return `### 1. Do the old work
Read: none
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
  assert.deepEqual(standardsFor(text), standardsFor(text));
});

test('standardsFor finds code files with Tests none in Parts affected and task Write, including new: and extensionless scripts', () => {
  for (const code of ['`src/a.mjs`', '`src/b.py`', '`src/c.ts`', '`new: src/mod.js`', '`bin/govkit`']) {
    assert.ok(standardsFor(plan({parts: [code]})).includes('code-design'), `Parts affected ${code}`);
    assert.ok(standardsFor(plan({tasks: freshTask(code)})).includes('code-design'), `Write ${code}`);
  }
});

test('standardsFor falls back to pre-atomic-1 task steps for code files with Tests none', () => {
  assert.ok(standardsFor(plan({tasks: legacyTask('`src/legacy.mjs`')})).includes('code-design'));
  assert.ok(standardsFor(plan({tasks: legacyTask('`bin/govkit`')})).includes('code-design'));
  assert.ok(!standardsFor(plan({tasks: legacyTask('`docs/guide.md`')})).includes('code-design'));
});

test('standardsFor treats code folders as code and doc folders as documentation', () => {
  for (const folder of ['`src/foo/`', '`src/`', '`lib/`', '`bin/`', '`tests/`']) {
    assert.ok(standardsFor(plan({parts: [folder]})).includes('code-design'), `Parts affected ${folder}`);
    assert.ok(standardsFor(plan({tasks: freshTask(folder)})).includes('code-design'), `Write ${folder}`);
  }
  const docParts = ['`docs/`', '`capabilities/`', '`govkit/standards/`', '`govkit/cards/`', '`govkit/rules/`', '`govkit/records/`'];
  assert.deepEqual(standardsFor(plan({parts: docParts})), []);
});

test('standardsFor returns no standards for null', () => {
  assert.deepEqual(standardsFor(null), []);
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
    tests: '- none: a large test in the Growing level is not changed',
    tasks: freshTask('`src/a.mjs`'),
  });
  assert.deepEqual(standardsFor(text), ['code-design']);
});

test('standardsFor omits test-operations on an ordinary unit-test plan', () => {
  const text = plan({
    parts: ['`src/a.mjs`'],
    tests: '- `tests/a.test.mjs`: the ordinary unit behaviour',
    tasks: freshTask('`src/a.mjs`'),
  });
  assert.deepEqual(standardsFor(text), ['code-design', 'testing']);
});

test('standardsFor includes test-operations when the plan touches govkit.yaml, testing-guide.md or TESTING.md', () => {
  for (const part of ['`govkit.yaml`', '`govkit/records/testing-guide.md`', '`tests/TESTING.md`']) {
    assert.ok(standardsFor(plan({parts: [part]})).includes('test-operations'), `Parts affected ${part}`);
    assert.ok(standardsFor(plan({tasks: freshTask(part)})).includes('test-operations'), `Write ${part}`);
  }
});

test('standardsFor includes test-operations when Tests names suite, lane, budget or level terms', () => {
  for (const tests of [
    '- `tests/a.test.mjs`: a large test',
    '- `tests/a.test.mjs`: runs only in the slow lane',
    '- `tests/a.test.mjs`: a broad run over the component',
    '- `tests/a.test.mjs`: the quarantined test is left out',
    '- `tests/a.test.mjs`: follows check.level',
    '- `tests/a.test.mjs`: read the testing guide first',
    '- `tests/a.test.mjs`: at the Growing level',
    '- `tests/a.test.mjs`: at the Large level',
  ]) {
    assert.deepEqual(standardsFor(plan({tests})), ['code-design', 'testing', 'test-operations'], tests);
  }
});

test('planning start inputs pair Intent View and Expanded View with their stage-appropriate sections', () => {
  const loaded = load(kit);
  const base = {
    action: 'planning', name: 'p1', date: '2026-12-17', session: 's1',
    next: {action: 'planning', why: 'planning continues'},
    capabilities: [{name: 'notes', whatItIs: 'keeps notes.', requirements: [{n: 1, name: 'Notes survive'}]}],
    wantedItems: ['- alpha: search notes — ready · touches notes · depends on nothing'],
    followUps: [], offeredFollowUps: [], research: {readable: true, total: 0, entries: [], names: []}, openPlans: [],
  };
  const intentInputs = renderInputs({...base, stage: 'intent'});
  const intentCard = renderCard(loaded, 'planning', kit, {view: 'intent'});
  assert.match(intentInputs, /## Capabilities\n\n- notes: keeps notes\./);
  assert.match(intentInputs, /## Drafting\n\n[^\n]+\n\n- govkit draft p1 item <id>/);
  assert.doesNotMatch(intentInputs, /## The plan as it stands/);
  assert.match(intentCard, /Intent View/);

  const expandedInputs = renderInputs({...base, stage: 'open', plan: {path: 'plans/p1/change.md', text: '# Plan: p1\n'}, planItems: {ids: ['alpha'], items: [], scenarios: []}, findings: []});
  const expandedDelta = renderCard(loaded, 'planning', kit, {view: 'expanded', delta: true});
  assert.match(expandedInputs, /## Capabilities\n\n1 capabilities; collapsed at this stage/);
  assert.match(expandedInputs, /## The plan as it stands\n\nPath: plans\/p1\/change\.md/);
  assert.match(expandedDelta, /Expanded View.*delta/i);
  assert.match(expandedDelta, /# Intent is locked by default/);
});


test('task standards depend on selected writes, not unrelated plan work', () => {
  const text = plan({tests: '- tests changed', docs: '- docs changed', tasks: [freshTask('`src/a.mjs`'), '### 2. Docs\nWrite: `docs/guide.md`\nRead: none\n- 2.1 `docs/guide.md`: change', '### 3. Tests\nWrite: `tests/a.test.mjs`\nRead: none\n- 3.1 `tests/a.test.mjs`: change'].join('\n\n')});
  assert.deepEqual(standardsFor(text, {tasks: [1]}), ['code-design']);
  assert.deepEqual(standardsFor(text, {tasks: [2]}), ['documentation']);
  assert.deepEqual(standardsFor(text, {tasks: [3]}), ['code-design', 'testing']);
  assert.deepEqual(standardsFor(text, {tasks: []}), []);
});

test('kit-text requirements reach task workers without duplicating other consumers', () => {
  const repo = mkdtempSync(join(tmpdir(), 'kit-text-input-'));
  try {
    mkdirSync(join(repo, 'govkit'), {recursive: true});
    mkdirSync(join(repo, 'capabilities'), {recursive: true});
    writeFileSync(join(repo, 'govkit', 'text-limits.txt'), '');
    writeFileSync(join(repo, 'capabilities', 'kit-text.md'), '# kit-text\n\n## Requirements\n');
    const git = (...args) => execFileSync('git', args, {cwd: repo, stdio: 'pipe'});
    git('init', '-b', 'main'); git('add', '.'); git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '-m', 'fixture');
    const touching = parsePlan(plan({parts: ['`govkit/cards/worker.md`']}));
    const other = parsePlan(plan({parts: ['`src/a.mjs`']}));
    assert.ok(kitTextBlock(repo, touching, ['kit-text'], {unit: 'tasks'}));
    assert.equal(kitTextBlock(repo, touching, ['kit-text']), null);
    assert.ok(kitTextBlock(repo, touching, ['other'], {unit: 'tasks'}));
    assert.equal(kitTextBlock(repo, other, ['other'], {unit: 'tasks'}), null);
  } finally { rmSync(repo, {recursive: true, force: true}); }
});
