import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loopIdentity} from '../../govkit/bin/lib/hand-core.mjs';
import {ratingReasons} from '../../govkit/bin/lib/level.mjs';
import {seedDuePlanSections} from '../../govkit/bin/lib/records.mjs';
import {placeholdersOf, placeholderIn, parseRequirements, applyRequirements, parseCapabilities, deltaProblems, scenariosOf, parsePlan, planShown, decisionsShown, planLevel, follows, pathsIn, PATH, ACTIONS_ONLY, NO_ACTIONS, assignmentOf, effectiveTaskProfile, PLAN_FORMAT} from '../../govkit/bin/lib/plan.mjs';
import {checkPlan, planWarnings} from '../../govkit/bin/lib/plan-check-core.mjs';
import {start} from '../../govkit/bin/lib/milestones.mjs';

const read = f => readFileSync(new URL(`../../govkit/records/${f}`, import.meta.url), 'utf8');
const dirnameKit = new URL('../../govkit', import.meta.url).pathname;
const PH_PLAN = placeholdersOf(read('change.md'));
const changeTplParts = () => {
  const raw = read('change.md'), block = kind => {
    const at = raw.indexOf(`## Entry kind: ${kind}`), start = raw.indexOf('```\n', at) + 4, end = raw.indexOf('\n```', start);
    return raw.slice(start, end);
  };
  return {intent: block('intent'), meaning: block('meaning'), tasks: block('tasks'), delivery: block('delivery')};
};

const REQS = `# notes

Prose before the requirements.

## Requirements

### Requirement: Notes survive a restart (R1)
Notes are kept in a file, so they are still listed in a new terminal.

#### Scenario: A note outlives the terminal
- WHEN a note is added and the terminal is closed
- THEN \`list\` in a new
  terminal shows it

#### Scenario: No note was added
- WHEN no note was ever added
- THEN \`list\` prints nothing
- THEN it succeeds

(plan \`keep-notes\`)

### Requirement: Old thing (R2) (removed)
(plan \`tidy\`)

### Requirement: Notes print in order (R3)
Notes are listed oldest first.

#### Scenario: Two notes exist
- WHEN two notes exist
- THEN the older is printed first
`;

// The Capability deltas of a change (records R1): two capabilities, every kind of op.
const DELTAS = `## Capability deltas

### Capability: notes

#### Added requirements

##### Requirement: Notes can be searched
Searching finds notes by a word.

###### Scenario: A word finds a note
- WHEN a note holds "milk" and \`find milk\` runs
- THEN the note is printed

###### Scenario: No note matches
- WHEN no note matches
- THEN nothing is printed
- THEN it succeeds

##### Requirement: Notes print tidily
Output is tidy.

###### Scenario: A note prints
- WHEN a note prints
- THEN it is on one line

#### Changed requirements

##### Requirement: Notes survive a restart (R1)
Notes are kept in a file.

###### Scenario: A note outlives the terminal
- WHEN a note is added and the terminal is closed
- THEN \`list\` shows it

#### Removed requirements

##### Requirement: Notes print in order (R3)
Because order is now set by search.

### Capability: shell

#### Added requirements

##### Requirement: Shell exits cleanly
The shell exits with 0.

###### Scenario: It ends
- WHEN it ends
- THEN the exit code is 0
`;
// The plan fixtures are change.md artifacts: `# Intent` holds the ratings and the capability deltas, `# Plan` the meaning and the tasks.
const NEW = "Risk: middle: a sample plan, reviewed in the test's own context\nOpenness: low: one clear way to search\nReach: middle: two items";
const PARTS = '## Parts affected\n\n- `govkit/bin/lib/`: the find command · used by: the shell\n- `new: tests/x.test.mjs`: a print test · used by: the check\n- Existing-Surface Check: searched tests/, none covers printing on one line\n- Evidence read: none bears on this work\n\n';
const ACTIONS = '## Actions that need a yes\n\n- none, because nothing here needs one.\n\n';
const PLAN = `# Intent
Status: active

## Ratings & models
${NEW}

${DELTAS}
# Plan

## Executive summary

- Notes can be searched with \`find\`.
- Output is tidy.

${PARTS}${ACTIONS}## What changes where

| Part | Where | What changes |
|---|---|---|
| search | the shell | a find command |

## Simpler alternatives considered

- Reading the file by hand: slower, and no better.

## Decisions

### How to search
- **Choice:** plain grep over the file.
- **Why:** it is enough.
- **Rejected:** an index, as too big.

## Risks and assumptions

- Assumes: the notes file stays small (checked: read the sample)
- Risk: a long file is slow to search → the search stops at the first match

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| p1 | Notes can be searched | A word finds a note | a test finds milk | owner |
| p1 | Notes can be searched | 2 | a test finds nothing | proof |
| p1 | Notes survive a restart | A note outlives the terminal | a restart test | proof |
| p1 | Shell exits cleanly | It ends | exit code check | proof |
| p1 | Notes print tidily | A note prints | a print test | owner |

## Not included

- syncing.

## Research relied on

- #1 the file format.

## Tasks

### Tests

- V1 [suite everyday] Search · a missing file · cheapest at unit level · cheaper: no lower layer catches it · task 1

### Documentation

- none, because no user-facing text changes.

### 1. Add search

Realizes: Notes can be searched
Read: \`README.md\`
- 1.1 \`govkit/bin/lib/plan.mjs\`: the find command exists
- 1.2 (no file): the command is tried by hand
Proof: the tests pass
Where: here

### 2. Tidy

Realizes: Decisions
Read: \`README.md\`
- 2.1 \`new: tests/x.test.mjs\`: output prints on one line
Proof: the print test passes
Where: here
`;

const caps = (text = DELTAS) => parseCapabilities(text.replace(/^## Capability deltas\n/, ''));
const planCtx = (extra = {}) => ({research: [{entry: 1, kind: 'report'}, {entry: 2, kind: 'note'}], placeholders: PH_PLAN, ...extra});
const mutate = (src, from, to) => { assert.ok(src.includes(from), `fixture has no "${from}"`); return src.replace(from, to); };

test('placeholderIn: a short span counts only outside code, a long one anywhere; no list checks nothing', () => {
  const list = ['<n>', '<the new line>'];
  assert.equal(placeholderIn('see D<n> here', list), '<n>');
  assert.equal(placeholderIn('run `notes add <n>` now', list), null);
  assert.equal(placeholderIn('`add: <the new\n line>`', list), '<the new line>');
  assert.equal(placeholderIn('<n>', []), null);
  assert.equal(placeholderIn('<n>', undefined), null);
});

// ---- parseRequirements
test('parseRequirements on a sound file', () => {
  const r = parseRequirements(REQS);
  assert.equal(r.title, 'notes');
  assert.deepEqual(r.requirements.map(x => [x.n, x.name, x.removed, x.plan]), [
    [1, 'Notes survive a restart', false, 'keep-notes'],
    [2, 'Old thing', true, 'tidy'],
    [3, 'Notes print in order', false, null]]);
  assert.equal(r.requirements[0].sentence, 'Notes are kept in a file, so they are still listed in a new terminal.');
  assert.deepEqual(r.requirements[0].scenarios.map(x => [x.name, x.when, x.then]), [
    ['A note outlives the terminal', ['a note is added and the terminal is closed'], ['`list` in a new terminal shows it']],
    ['No note was added', ['no note was ever added'], ['`list` prints nothing', 'it succeeds']]]);
  assert.equal(r.requirements[0].scenarios[1].text, 'WHEN no note was ever added; THEN `list` prints nothing; THEN it succeeds');
  assert.deepEqual(r.requirements[1].scenarios, []);
});

// ---- applyRequirements
const SC = [{name: 'It works', when: ['a'], then: ['b']}];
const add = (name, sentence = 'It is so.', scenarios = SC) => ({op: 'add', name, sentence, scenarios});
test('applyRequirements: add to a new file', () => {
  const r = applyRequirements(null, [add('First'), add('Second')], {capability: 'notes', plan: 'p1'});
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.added, [{n: 1, name: 'First'}, {n: 2, name: 'Second'}]);
  assert.ok(r.text.startsWith('# notes\n\n## Requirements\n\n### Requirement: First (R1)\nIt is so.\n\n#### Scenario: It works\n- WHEN a\n- THEN b\n\n(plan `p1`)\n\n### Requirement: Second (R2)'));
  assert.deepEqual(parseRequirements(r.text).requirements.map(x => x.n), [1, 2]);
  assert.equal(applyRequirements('', [add('A')], {capability: 'c', plan: 'p'}).text.startsWith('# c\n\n## Requirements\n\n### Requirement: A (R1)'), true);
});
test('applyRequirements: add to an existing file keeps other text and takes the next number', () => {
  const r = applyRequirements(REQS, [add('Fourth')], {capability: 'notes', plan: 'p2'});
  assert.deepEqual(r.added, [{n: 4, name: 'Fourth'}]);
  assert.ok(r.text.startsWith(REQS.trimEnd()));
  assert.ok(r.text.includes('Prose before the requirements.') && r.text.includes('## Requirements'));
  assert.ok(r.text.endsWith('(plan `p2`)\n'));
});
test('applyRequirements: change rewrites in place; remove leaves the heading and plan; other text kept', () => {
  const r = applyRequirements(REQS, [
    {op: 'change', n: 1, name: 'Notes persist', sentence: 'Kept.', scenarios: SC},
    {op: 'remove', n: 3, name: 'Notes print in order', reason: 'gone'}], {capability: 'notes', plan: 'p3'});
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.changed, [{n: 1, name: 'Notes persist'}]);
  assert.deepEqual(r.removed, [{n: 3, name: 'Notes print in order'}]);
  const p = parseRequirements(r.text).requirements;
  assert.deepEqual(p.map(x => [x.n, x.name, x.removed, x.plan]), [[1, 'Notes persist', false, 'p3'], [2, 'Old thing', true, 'tidy'], [3, 'Notes print in order', true, 'p3']]);
  assert.deepEqual(p[0].scenarios.map(x => x.text), ['WHEN a; THEN b']);
  assert.ok(r.text.includes('Prose before the requirements.\n\n## Requirements\n\n### Requirement: Notes persist (R1)') && r.text.includes('### Requirement: Notes print in order (R3) (removed)\n(plan `p3`)\n'));
});
test('applyRequirements: a removed number is never reused', () => {
  const gone = applyRequirements(REQS, [{op: 'remove', n: 3, name: 'x', reason: 'r'}], {capability: 'notes', plan: 'p'}).text;
  assert.equal(applyRequirements(gone, [add('Newer')], {capability: 'notes', plan: 'p'}).added[0].n, 4);
});
for (const [name, ops, re] of [
  ['a remove of a removed number', [{op: 'remove', n: 2, name: 'x', reason: 'r'}], /R2: it was removed/],
  ['a change of an absent number', [{op: 'change', n: 9, name: 'x', sentence: 's', scenarios: []}], /R9: no such/],
  ['two ops on one number', [{op: 'remove', n: 1, name: 'x', reason: 'r'}, {op: 'change', n: 1, name: 'y', sentence: 's', scenarios: []}], /R1 is changed or removed twice/],
  ['an add of a live name', [add('notes survive a RESTART')], /already exists/],
  ['two adds of one name', [add('Same'), add('same')], /already exists/],
]) {
  test(`applyRequirements: ${name} is a problem and the text is unchanged`, () => {
    const r = applyRequirements(REQS, ops, {capability: 'notes', plan: 'p'});
    assert.ok(r.problems.some(x => re.test(x)), r.problems.join('|'));
    assert.equal(r.text, REQS);
    assert.deepEqual([r.added, r.changed, r.removed], [[], [], []]);
  });
}
test('applyRequirements: a change that renames to the name of another live requirement is a problem', () => {
  const r = applyRequirements(REQS, [{op: 'change', n: 1, name: 'notes print in ORDER', sentence: 's', scenarios: SC}], {capability: 'notes', plan: 'p'});
  assert.ok(r.problems.some(x => /change R1 "notes print in ORDER": a requirement of that name already exists in notes/.test(x)), r.problems.join('|'));
  assert.equal(r.text, REQS);
  const add2 = applyRequirements(REQS, [{op: 'change', n: 1, name: 'Fresh', sentence: 's', scenarios: SC}, add('fresh')], {capability: 'notes', plan: 'p'});
  assert.ok(add2.problems.some(x => /add "fresh": a requirement of that name already exists/.test(x)), add2.problems.join('|'));
});
test('applyRequirements: an add of a name that a change or remove in the same call frees is no problem', () => {
  const r = applyRequirements(REQS, [{op: 'change', n: 1, name: 'Notes persist', sentence: 's', scenarios: SC}, add('Notes survive a restart')], {capability: 'notes', plan: 'p'});
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.added, [{n: 4, name: 'Notes survive a restart'}]);
  assert.deepEqual(applyRequirements(REQS, [{op: 'remove', n: 3, name: 'x', reason: 'r'}, add('Notes print in order')], {capability: 'notes', plan: 'p'}).problems, []);
  // A removed requirement's name is free too, and a change that keeps its own name is no clash with itself.
  assert.deepEqual(applyRequirements(REQS, [add('Old thing')], {capability: 'notes', plan: 'p'}).problems, []);
  assert.deepEqual(applyRequirements(REQS, [{op: 'change', n: 1, name: 'Notes survive a restart', sentence: 's', scenarios: SC}], {capability: 'notes', plan: 'p'}).problems, []);
});

// ---- capability deltas
test('parseCapabilities on a sound example: two capability blocks, every kind of op', () => {
  const c = caps();
  assert.deepEqual(c.map(x => [x.name, x.ops.map(o => [o.op, o.n, o.name]), x.bad]), [
    ['notes', [['add', undefined, 'Notes can be searched'], ['add', undefined, 'Notes print tidily'], ['change', 1, 'Notes survive a restart'], ['remove', 3, 'Notes print in order']], []],
    ['shell', [['add', undefined, 'Shell exits cleanly']], []]]);
  const ops = c[0].ops;
  assert.equal(ops[0].sentence, 'Searching finds notes by a word.');
  assert.deepEqual(ops[0].scenarios.map(x => [x.name, x.when, x.then]), [
    ['A word finds a note', ['a note holds "milk" and `find milk` runs'], ['the note is printed']],
    ['No note matches', ['no note matches'], ['nothing is printed', 'it succeeds']]]);
  assert.equal(ops[3].reason, 'order is now set by search');
  assert.deepEqual(deltaProblems(c), []);
  assert.deepEqual(parsePlan(PLAN).capabilities.map(x => x.name), ['notes', 'shell']);
});
test('parseCapabilities: bad groups, a block that changes no requirement, odd input', () => {
  const bad = parseCapabilities('### Capability: c\n\n#### Renamed requirements\n\n##### Requirement: X\ntext\n\n#### Added requirements\n\n##### Requirement: Y\n\n###### Scenario: S\n- WHEN a\n- THEN b\n')[0];
  assert.equal(bad.bad.length, 2);
  assert.ok(/not Added requirements/.test(bad.bad[0]) && /no sentence/.test(bad.bad[1]));
  const none = parseCapabilities('### Capability: notes\nNo requirement changes: a wording fix.\n')[0];
  assert.deepEqual([none.noChange, none.ops.length, none.why], [true, 0, 'a wording fix.']);
  assert.ok(deltaProblems(parseCapabilities('### Capability: notes\nNo requirement changes\n')).some(l => /has no reason/.test(l)));
  for (const x of [null, '', 'prose']) assert.deepEqual(parseCapabilities(x), []);
});
const DELTA_CASES = [
  ['the same capability twice', ['### Capability: shell', '### Capability: notes'], /"notes" has two blocks/],
  ['a capability block with no group', ['#### Added requirements\n\n##### Requirement: Shell exits cleanly\nThe shell exits with 0.\n\n###### Scenario: It ends\n- WHEN it ends\n- THEN the exit code is 0\n', ''], /the block is empty/],
  ['an add with no scenario', ['###### Scenario: It ends\n- WHEN it ends\n- THEN the exit code is 0\n', ''], /has no scenario/],
  ['a scenario with no name', ['###### Scenario: It ends', '###### Scenario:'], /scenario 1 has no name/],
  ['a scenario without then', ['- THEN the exit code is 0', ''], /needs a "- THEN" line/],
  ['a scenario with two WHEN lines', ['- WHEN it ends\n', '- WHEN it ends\n- WHEN it ends again\n'], /needs exactly one "- WHEN" line/],
  ['a change with no number', ['Notes survive a restart (R1)', 'Notes survive a restart'], /has no number/],
  ['an add with a number', ['Requirement: Shell exits cleanly', 'Requirement: Shell exits cleanly (R4)'], /takes no number/],
  ['a remove without a reason', ['Because order is now set by search.', 'Order goes.'], /has no reason/],
];
for (const [name, [from, to], re] of DELTA_CASES) {
  test(`deltaProblems reports ${name}`, () => {
    const out = deltaProblems(caps(mutate(DELTAS, from, to)));
    assert.ok(out.some(x => re.test(x)), out.join('|'));
    if (name === DELTA_CASES[0][0]) assert.ok(checkPlan(parsePlan(mutate(PLAN, from, to)), planCtx()).some(x => re.test(x)), 'checkPlan reports it too');
  });
}
test('scenariosOf: every scenario of every add or change block, numbered from 1, under the change\'s name', () => {
  const sc = scenariosOf(caps(), 'p1');
  assert.deepEqual(sc.map(x => [x.item, x.capability, x.requirement, x.scenario, x.name]), [
    ['p1', 'notes', 'Notes can be searched', 1, 'A word finds a note'], ['p1', 'notes', 'Notes can be searched', 2, 'No note matches'],
    ['p1', 'notes', 'Notes print tidily', 1, 'A note prints'], ['p1', 'notes', 'Notes survive a restart', 1, 'A note outlives the terminal'],
    ['p1', 'shell', 'Shell exits cleanly', 1, 'It ends']]);
  assert.ok(sc[0].text.startsWith('WHEN a note holds'));
  assert.deepEqual(scenariosOf([], 'p1'), []);
});

// ---- parsePlan, checkPlan
test('parsePlan on a sound example', () => {
  const p = parsePlan(PLAN);
  assert.equal(p.barePlanHeading, true);
  assert.equal(p.intent.status, 'active');
  assert.deepEqual(p.decisions, [{title: 'How to search', choice: 'plain grep over the file.', why: 'it is enough.', rejected: 'an index, as too big.', ask: '', hasAsk: false}]);
  assert.deepEqual([p.ratings.risk.rating, p.ratings.openness.rating, p.ratings.reach.rating], ['middle', 'low', 'middle']);
  assert.deepEqual(p.alternatives, ['Reading the file by hand: slower, and no better.']);
  assert.deepEqual([p.risks.assumptions, p.risks.risks], [[{text: 'the notes file stays small', checked: true, how: 'read the sample'}], [{text: 'a long file is slow to search', limit: 'the search stops at the first match'}]]);
  assert.deepEqual(p.research, {none: false, cited: [1]});
  assert.equal(p.tests.filled, true);
  assert.deepEqual([p.documentation.none, p.documentation.reason], [true, 'no user-facing text changes.']);
  assert.deepEqual(p.tasks.map(t => [t.n, t.title, t.where, t.steps.length]), [[1, 'Add search', 'here', 2], [2, 'Tidy', 'here', 1]]);
  assert.deepEqual(p.tasks[0].steps.map(s => [s.n, s.m, s.file, s.isNew, s.noFile]), [[1, 1, 'govkit/bin/lib/plan.mjs', false, false], [1, 2, null, false, true]]);
  assert.deepEqual([p.tasks[1].steps[0].file, p.tasks[1].steps[0].isNew], ['tests/x.test.mjs', true]);
  assert.doesNotThrow(() => parsePlan(null));
  assert.deepEqual(parsePlan('').capabilities, []);
});
test('a text that is not a change.md parses as an empty plan, without throwing', () => {
  const old = '# Plan: old\n\n\n## Tasks\n\n### 1. T\n\nRealizes: R\nProof: p\nWhere: here\n';
  const p = parsePlan(old);
  assert.deepEqual([p.capabilities, p.tasks, p.ratings.present], [[], [], false]);
  assert.doesNotThrow(() => planShown(p));
});
const PLAN_CASES = [
  ['no Plan heading', ['# Plan\n\n', ''], /no # Plan section/],
  ['a missing Not included', ['## Not included\n\n- syncing.\n\n', ''], /"Not included" is missing or empty/],
  ['a Tests bullet with no id or kind', ['- V1 [suite everyday] Search', '- Search'], /Tests: - Search · a missing file/],
  ['a Tests bullet of an unknown kind', ['[suite everyday]', '[fast]'], /Tests: - V1 \[fast\]/],
  ['a Tests id used twice', ['- V1 [suite everyday] Search · a missing file · cheapest at unit level · cheaper: no lower layer catches it · task 1\n', '- V1 [suite everyday] Search · a missing file · cheapest at unit level · cheaper: no lower layer catches it · task 1\n- V1 [suite everyday] Again · r · p · task 1\n'], /V1 is used twice/],
  ['a Tests bullet for a missing task', ['cheaper: no lower layer catches it · task 1', 'cheaper: no lower layer catches it · task 9'], /V1 names task 9/],
  ['a placeholder in Tests', ['Search · a missing file', '<behaviour>'], /Tests still holds/],
  ['a placeholder in Documentation', ['none, because no user-facing text changes.', 'none, because <file>'], /Documentation still holds/],
  ['a placeholder in a task', ['Where: here\n\n### 2.', 'Where: <a worker, or here: why>\n\n### 2.'], /task 1 still holds the placeholder/],
  ['a decision with no Why', ['- **Why:** it is enough.', '- **Why:**'], /Decisions: "How to search" has no Why/],
  ['no Simpler alternatives', ['- Reading the file by hand: slower, and no better.\n', ''], /Simpler alternatives considered: holds no bullet|"Simpler alternatives considered" is missing/],
  ['Research that is neither', ['#1 the file format.', 'a lot'], /neither "none" nor any/],
  ['Tests with no bullet', ['- V1 [suite everyday] Search · a missing file · cheapest at unit level · cheaper: no lower layer catches it · task 1', 'Some words only.'], /Tests: not filled/],
  ['Documentation none without a reason', ['none, because no user-facing text changes.', 'none'], /Documentation: "none" has no reason/],
  ['no task', [PLAN.slice(PLAN.indexOf('### 1. Add search')), ''], /no task/],
  ['a repeated task number', ['### 2. Tidy', '### 1. Tidy'], /number 1 is used twice/],
  ['task numbers that skip', ['### 2. Tidy', '### 3. Tidy'], /must run 1, 2, 3/],
  ['an empty Realizes', ['Realizes: Notes can be searched', 'Realizes:'], /task 1: Realizes is empty/],
  ['an empty Proof', ['Proof: the tests pass', 'Proof:'], /task 1: Proof is empty/],
  ['an empty Where', ['Where: here\n\n### 2.', 'Where:\n\n### 2.'], /task 1: Where is empty/],
  ['a task with no step', ['- 1.1 `govkit/bin/lib/plan.mjs`: the find command exists\n- 1.2 (no file): the command is tried by hand\n', ''], /task 1: no step/],
  ['a step that says nothing', ['- 1.2 (no file): the command is tried by hand', '- 1.2 (no file):'], /step 1\.2 does not say what becomes true/],
];
test('checkPlan accepts a permanent test in each set', () => {
  for (const set of ['everyday', 'feature', 'live']) assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, '[suite everyday]', `[suite ${set}]`)), planCtx()), [], set);
});

for (const [name, [from, to], re] of PLAN_CASES) {
  test(`checkPlan reports ${name}`, () => {
    const out = checkPlan(parsePlan(mutate(PLAN, from, to)), planCtx());
    assert.ok(out.some(x => re.test(x)), out.join('|'));
  });
}
// Format gaps: each is a note and never a stop.
const NOTE_CASES = [
  ['four Simpler alternatives', ['- Reading the file by hand: slower, and no better.\n', '- a\n- b\n- c\n- d\n'], /holds 4 bullets/],
  ['an Assumes with no check', ['(checked: read the sample)', ''], /does not end with "\(checked: <how>\)" or "\(not checked\)"/],
  ['a Risk with no limit', [' → the search stops at the first match', ''], /has no "→ <what limits the damage>"/],
  ['a Risk bullet of neither kind', ['- Risk: a long file', '- Worry: a long file'], /starts with neither "Assumes:" nor "Risk:"/],
  ['a step with no file', ['- 1.1 `govkit/bin/lib/plan.mjs`: the find command exists', '- 1.1 the find command exists'], /step 1\.1 names no file/],
  ['a step numbered wrong', ['- 1.2 (no file)', '- 1.3 (no file)'], /step 1\.3 should be numbered 1\.2/],
  ['a Realizes that names nothing', ['Realizes: Notes can be searched', 'Realizes: something unrelated'], /Realizes names "something unrelated", which is not a requirement of the change; copy exactly, separated by semicolons: Notes can be searched; /],
  ['a decision with no Rejected', ['- **Rejected:** an index, as too big.', ''], /Decisions: "How to search" has no Rejected/],
  ['an unfilled Documentation section', ['- none, because no user-facing text changes.', 'Some words only.'], /Documentation: not filled/],
];
for (const [name, [from, to], re] of NOTE_CASES) {
  test(`${name} is a note, not a stop`, () => {
    const plan = parsePlan(mutate(PLAN, from, to));
    assert.deepEqual(checkPlan(plan, planCtx()), []);
    assert.ok(planWarnings(plan).some(x => re.test(x)), planWarnings(plan).join('|'));
  });
}
test('checkPlan: a Realizes may name a requirement of the change exactly, or the Executive summary; another case is a miss', () => {
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, 'Realizes: Decisions', 'Realizes: Notes print tidily')), planCtx()), []);
  assert.match(planWarnings(parsePlan(mutate(PLAN, 'Realizes: Decisions', 'Realizes: NOTES PRINT TIDILY'))).join('\n'), /Realizes names "NOTES PRINT TIDILY"/);
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, 'Realizes: Decisions', 'Realizes: Executive summary')), planCtx()), []);
});
test('checkPlan: a step may name a file in backticks, bare, with new:, or with a line', () => {
  for (const step of ['`new: a/b.mjs`', 'new: a/b.mjs', 'a/b.mjs', '`a/b.mjs` (the parser)']) {
    const p = parsePlan(mutate(PLAN, '- 2.1 `new: tests/x.test.mjs`: output', `- 2.1 ${step}: output`));
    assert.equal(p.tasks[1].steps[0].file, 'a/b.mjs', step);
    assert.deepEqual(checkPlan(p, planCtx()), [], step);
  }
});

// ---- the raw templates
test('the raw plan template parses without throwing and checkPlan reports its placeholders', () => {
  const {intent, meaning, tasks} = changeTplParts();
  const p = parsePlan(`${intent}\n\n${meaning}\n\n${tasks}`);
  assert.ok(p.tasks.length >= 1);
  assert.deepEqual(p.capabilities.map(c => [c.name, c.ops.map(o => o.op), c.bad.length]), [['<name>', ['add'], 2]], "the template's Capability block parses; its (R<n>) placeholders are no numbers");
  const out = checkPlan(p, {placeholders: PH_PLAN});
  assert.ok(out.some(x => /still holds the placeholder/.test(x)));
  for (const label of ['Risk', 'Openness', 'Reach', 'Executive summary', 'Decisions', 'Not included']) {
    assert.ok(out.some(x => x.includes(`Meaning: "${label}" still holds the placeholder`)), `no placeholder for ${label}`);
  }
});

test('a trailing full stop after an Assumes line is accepted; an Intent\'s Depends on takes the id with or without backticks', () => {
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, '(checked: read the sample)', '(checked: read the sample).')), planCtx()), []);
  const deps = text => parsePlan(PLAN.replace('## Ratings & models', `## Depends on\n${text}\n\n## Ratings & models`)).intent.dependsOn;
  assert.deepEqual(deps('- item-b: it builds on it\n- `item-c`: and on this'), ['item-b', 'item-c']);
  assert.deepEqual(deps('- Not an id: but a sentence'), []);
  assert.deepEqual(deps('item-b: it builds on it'), ['item-b']);
  assert.deepEqual(deps('none'), []);
});

test('dependsLoose flags a Depends on item with no reason; a reasoned item, none and an empty section pass', () => {
  const loose = text => parsePlan(PLAN.replace('## Ratings & models', `## Depends on\n${text}\n\n## Ratings & models`)).intent.dependsLoose;
  assert.deepEqual(loose('- item-b'), ['item-b']);
  assert.deepEqual(loose('- item-b:'), ['item-b']);
  assert.deepEqual(loose('- `item-b`'), ['item-b']);
  assert.deepEqual(loose('- item-b: it builds on it\n- item-c'), ['item-c']);
  assert.deepEqual(loose('- item-b: it builds on it\n- `item-c`: and on this'), []);
  assert.deepEqual(loose('none'), []);
  assert.deepEqual(loose('- none'), []);
  assert.deepEqual(loose(''), []);
});

// ---- the three ratings, and the one function that says what follows
const RATED = "Risk: low: nothing is published\nOpenness: low: one clear way\nReach: low: one file";
// A plan with ratings is built by a worker: on the simple path a task kept `here` is refused.
const rated = (r = RATED) => mutate(PLAN, NEW, r).replaceAll('Where: here', 'Where: a worker');
test('parsePlan: the three rating lines with their reasons and the first-guess mark, and the Path line', () => {
  const q = parsePlan(rated('Risk: High (first guess): it is hard to undo,\n  and reaches others\nOpenness: middle · two ways are credible\nReach: low: one file\nPath: simple: the owner said "just do it"'));
  assert.deepEqual([q.ratings.present, q.ratings.risk.rating, q.ratings.risk.guess, q.ratings.risk.reason], [true, 'high', true, 'it is hard to undo, and reaches others']);
  assert.deepEqual([q.ratings.openness.rating, q.ratings.openness.guess, q.ratings.openness.reason, q.ratings.reach.rating], ['middle', false, 'two ways are credible', 'low']);
  assert.equal(q.ratings.path.line, 'simple: the owner said "just do it"', 'a Path line is kept as written');
  assert.equal(parsePlan(mutate(PLAN, NEW + '\n', '')).ratings.present, false, 'a plan with no rating lines has no ratings');
  assert.deepEqual(checkPlan(parsePlan(rated()), planCtx()), []);
});
const RATING_CASES = [
  ['a missing Risk line', [RATED, 'Openness: low: one clear way\nReach: low: one file'], /Risk: the line is missing/],
  ['a rating that is no rating', [RATED, RATED.replace('Risk: low', 'Risk: tiny')], /Risk: the rating is "tiny"/],
  ['a rating with no reason', [RATED, RATED.replace('Openness: low: one clear way', 'Openness: low')], /Openness: the reason is missing/],
];
for (const [name, [from, to], re] of RATING_CASES) test(`checkPlan names: ${name}`, () => {
  const out = checkPlan(parsePlan(mutate(rated(), from, to)), planCtx());
  assert.ok(out.some(m => re.test(m)), `${name}: ${out.join(' | ')}`);
});
test('checkPlan: research beyond the repository (openness and risk both middle or high) needs a cited research entry', () => {
  const R = (risk, open) => `Risk: ${risk}: r\nOpenness: ${open}: o\nReach: low: one file`;
  const none = r => mutate(rated(r), '#1 the file format.', 'none, because nothing outside the repository bears on it.');
  for (const [risk, open] of [['middle', 'middle'], ['high', 'middle'], ['high', 'high']]) {
    assert.ok(checkPlan(parsePlan(none(R(risk, open))), planCtx()).some(m => /Research relied on: the ratings take research beyond the repository/.test(m)), `${risk}/${open}`);
    assert.deepEqual(checkPlan(parsePlan(rated(R(risk, open))), planCtx()).filter(m => /Research relied on/.test(m)), [], 'with a cited entry');
  }
  for (const [risk, open] of [['low', 'high'], ['high', 'low'], ['low', 'low']]) assert.deepEqual(checkPlan(parsePlan(none(R(risk, open))), planCtx()).filter(m => /Research relied on/.test(m)), [], `${risk}/${open} stays in the repository`);
});
test('checkPlan: Research relied on cannot cite a question entry; a report or a note passes', () => {
  const cite = research => checkPlan(parsePlan(rated()), planCtx({research})).filter(m => /Research relied on/.test(m));
  assert.ok(cite([{entry: 1, kind: 'question'}, {entry: 2, kind: 'report'}]).some(m => /#1 is a question; cite the report or note/.test(m)), 'a question');
  assert.ok(cite([{entry: 2, kind: 'report'}]).some(m => /#1 is not an entry of the research folder/.test(m)), 'a cited entry not found');
  assert.deepEqual(cite([{entry: 1, kind: 'report'}, {entry: 2, kind: 'question'}]), [], 'a report');
  assert.deepEqual(cite([{entry: 1, kind: 'note'}, {entry: 2, kind: 'question'}]), [], 'a note');
});
test('checkPlan for the ask names a rating still marked as a first guess; otherwise it is accepted', () => {
  const guess = parsePlan(rated(RATED.replace('Risk: low:', 'Risk: low (first guess):')));
  assert.deepEqual(checkPlan(guess, planCtx()), []);
  assert.ok(checkPlan(guess, {...planCtx(), forAsk: true}).some(m => /Risk: still marked as a first guess/.test(m)));
  assert.deepEqual(checkPlan(parsePlan(rated()), {...planCtx(), forAsk: true}), []);
  assert.deepEqual(checkPlan(parsePlan(PLAN), {...planCtx(), forAsk: true}), [], 'firm ratings beyond the simple path');
});
test('follows: the path, the plan review and its level, research and the delivery check, for all 27 ratings', () => {
  const R = ['low', 'middle', 'high'], order = {low: 0, middle: 1, high: 2};
  for (const risk of R) for (const openness of R) for (const reach of R) {
    const f = follows({risk, openness, reach}), say = `${risk}/${openness}/${reach}`, simple = [risk, openness, reach].every(r => r === 'low');
    assert.deepEqual([f.rated, f.path, f.way], [true, simple ? 'simple' : 'beyond', simple ? 'simple' : 'beyond'], say);
    assert.deepEqual(f.planReview, simple ? {due: false, level: null} : {due: true, level: openness !== 'low' ? 'challenge' : 'review'}, say);
    assert.equal(f.research, ['repository', 'practice', 'alternatives'][Math.min(order[openness], order[risk])], say);
    assert.equal(f.freshDelivery, risk === 'high', say);
    assert.deepEqual(f.holds, {simple, beyond: !simple}, say);
  }
});
test('follows: only all-low unprotected work is simple; a Path line changes nothing; a missing or odd rating reads as high', () => {
  assert.equal(follows({risk: 'high', openness: 'high', reach: 'high', path: 'simple'}).path, 'beyond');
  const odd = follows({risk: 'low', openness: 'low', reach: 'tiny'});
  assert.deepEqual([odd.path, odd.planReview.due], ['beyond', true]);
  assert.equal(follows({risk: 'low', openness: 'low'}).path, 'beyond');
  const p = follows(parsePlan(rated(RATED + '\nPath: simple: ok').replace('Risk: low', 'Risk: high')));
  assert.deepEqual([p.path, p.planReview.due, p.freshDelivery], ['beyond', true, true], 'a parsed plan is read the same way');
  assert.equal(follows(parsePlan(rated())).path, 'simple');
});
test('follows: a plan with no ratings is isolated and reviewed at the review level', () => {
  assert.equal(planLevel(rated(RATED.replace('Openness: low', 'Openness: middle'))), 'challenge', 'planLevel reads the level from a plan text');
  const f = follows(parsePlan(mutate(PLAN, NEW + '\n', '')));
  assert.deepEqual([f.rated, f.path, f.planReview, f.research, f.freshDelivery, f.holds.simple, f.holds.beyond], [false, 'beyond', {due: true, level: 'review'}, 'as-today', false, false, true]);
});

test('checkPlan for a plan with ratings requires the sections it is given as due and no others; without them it asks for every section', () => {
  const full = parsePlan(rated()), bare = parsePlan(rated().replace(/## Decisions[\s\S]*?(?=## Risks and assumptions)/, ''));
  assert.deepEqual(checkPlan(full, planCtx({due: ['Executive summary', 'Parts affected', 'Decisions']})), []);
  assert.ok(checkPlan(bare, planCtx({due: ['Executive summary', 'Parts affected', 'Decisions']})).some(m => /"Decisions" is missing/.test(m)), 'a due section that is missing is named');
  assert.ok(!checkPlan(bare, planCtx({due: ['Executive summary', 'Parts affected']})).some(m => /"Decisions"/.test(m)), 'a section that is not due is not asked');
  assert.ok(checkPlan(bare, planCtx()).some(m => /"Decisions" is missing/.test(m)), 'with no list every section is asked');
  const justParts = parsePlan(`# Intent\n\n## Ratings & models\n${RATED}\n\n# Plan\n\n${PARTS}`);
  assert.deepEqual(checkPlan(justParts, planCtx({due: ['Parts affected']})).filter(m => /^Meaning:/.test(m)), [], 'a plan with only Parts affected holds all that is due');
  assert.ok(checkPlan(justParts, planCtx({due: []})).every(m => !/^Meaning:/.test(m)));
});
// ---- the texts the owner is asked on: a plan, a plan with decisions that are the owner's, and a plan reviewed first
const ASKED = '- **Choice:** plain grep over the file.', WITH_ASK = (ask = 'Should search read `the notes file` each time?') => mutate(PLAN, ASKED, `- **Ask:** ${ask}\n${ASKED}`);
test('the plan ask puts the alternatives, exclusions, risks, ratings and the limit on actions before the owner', () => {
  const shown = planShown(parsePlan(PLAN));
  for (const part of ['Notes can be searched', 'Reading the file by hand', '- syncing.', 'a long file is slow to search', 'Risk: middle:', 'Openness: low:', 'Reach: middle:', ACTIONS_ONLY]) assert.ok(shown.includes(part), part);
});
test('checkPlan accepts a Tests section of none with a reason', () => {
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, '- V1 [suite everyday] Search · a missing file · cheapest at unit level · cheaper: no lower layer catches it · task 1', '- none, because no behaviour changes.')), planCtx()), []);
});
test('the plan ask opens with the choice between the plan and a smaller way, then the decisions that carry an "Ask" line, each with its question, the choice recommended, the options rejected and the reason', () => {
  assert.ok(PLAN.includes(ASKED), 'the fixture holds the decision');
  const d = parsePlan(PLAN).decisions.find(x => x.title === 'How to search'), plan = parsePlan(WITH_ASK()), shown = planShown(plan);
  const bare = planShown(parsePlan(PLAN)), built = s => s.slice(s.indexOf('### How it will be built'));
  assert.deepEqual([parsePlan(PLAN).decisions.map(x => x.ask).join(''), decisionsShown({})], ['', []]);
  for (const s of [shown, bare]) assert.match(s, /^### Decisions for you\n\n.*\n\n\*\*1\. Build this plan, or a smaller one\?\*\*\n\n- Recommended: this plan\n- Smaller way weighed: Reading the file by hand: slower, and no better\.\n/);
  for (const part of ['**2. Should search read the notes file each time?**', d.choice, d.rejected, d.why]) assert.ok(shown.includes(part), part);
  assert.equal(built(shown), built(bare), 'the rest of the ask is unchanged');
  assert.doesNotMatch(built(shown), /Reading the file by hand/, 'the smaller way is asked once');
  assert.ok(!bare.includes('**2. '), 'a decision with no Ask line stays in the plan');
  assert.deepEqual(checkPlan(plan, planCtx()), []);
  assert.deepEqual(checkPlan(parsePlan(WITH_ASK('')), planCtx()), ['Decisions: "How to search" has an empty Ask; write the question in the owner\'s words, or leave the line out']);
});

test('a path with a slash needs no extension; a bare word does', () => {
  assert.deepEqual(pathsIn('Where `bin/tool`, `word` and `src/x.mjs`').map(p => p.path), ['bin/tool', 'src/x.mjs']);
  assert.deepEqual(['bin/remote-test', 'word', 'x.mjs'].map(w => PATH.test(w)), [true, false, true]);
  assert.equal(parsePlan(mutate(PLAN, '- 1.1 `govkit/bin/lib/plan.mjs`: the find command exists', '- 1.1 `bin/tool`: the find command exists')).tasks[0].steps[0].file, 'bin/tool');
  assert.equal(parsePlan(mutate(PLAN, '- 1.1 `govkit/bin/lib/plan.mjs`: the find command exists', '- 1.1 `word`: the find command exists')).tasks[0].steps[0].file, null);
});

test('checkPlan: a task\'s Profile line names a known slot and gives its reason; a task without one is untouched', () => {
  const withLine = line => PLAN.replace('Where: here\n\n### 2.', `Where: here\n${line}\n\n### 2.`);
  const good = parsePlan(withLine('Profile: executor: a mechanical rename whose proof a command runs'));
  assert.deepEqual(good.tasks[0].profile, {name: 'executor', reason: 'a mechanical rename whose proof a command runs'});
  assert.deepEqual(checkPlan(good, planCtx()), []);
  assert.deepEqual(checkPlan(parsePlan(withLine('Profile: strong-executor: multi-file refactor')), planCtx()), []);
  assert.deepEqual(checkPlan(parsePlan(withLine('Profile: high.reviewer: needs careful review')), planCtx()), []);
  assert.equal(parsePlan(PLAN).tasks[0].profile, null);
  assert.match(checkPlan(parsePlan(withLine('Profile: mighty: needs it')), planCtx()).join('\n'), /task 1: the Profile line names "mighty", which is not a slot/);
  assert.match(checkPlan(parsePlan(withLine('Profile: executor')), planCtx()).join('\n'), /task 1: the Profile line gives no reason/);
  assert.match(checkPlan(parsePlan(withLine('Profile: strong-executor')), planCtx()).join('\n'), /task 1: the Profile line gives no reason/);
});
test('loop task hands refuse the researcher profile', () => {
  const hand = {run: 'run', task: 1, attempt: 1, profile: 'researcher'};
  assert.throws(() => loopIdentity(hand), /researcher.*not a slot/);
  for (const profile of ['executor', 'strong-executor', 'high.reviewer']) assert.equal(loopIdentity({...hand, profile}).profile, profile);
});
const TWO_ACTIONS = '## Actions that need a yes\n\n- Push the branch `change/p1` to the remote, to share it · where: origin · why: the owner reads it there\n- Delete the scratch folder `tmp/` · where: the worktree · why: the build leaves it behind\n\n';
test('actions: a plan with no section is refused for the ask and passes otherwise', () => {
  const without = parsePlan(rated().replace(ACTIONS, ''));
  assert.deepEqual(checkPlan(without, planCtx()), [], 'not asked before the ask');
  assert.deepEqual(checkPlan(without, {...planCtx(), forAsk: true}), ['Meaning: "Actions that need a yes" is missing or empty']);
  assert.deepEqual(checkPlan(parsePlan(rated()), {...planCtx(), forAsk: true}), [], 'none, with a reason, is a section');
  assert.deepEqual(without.actions, []);
});
test('actions: parsePlan reads the section and each task\'s Actions line; a task without the line takes none', () => {
  const two = parsePlan(rated().replace(ACTIONS, TWO_ACTIONS).replace('Realizes: Notes can be searched\nRead:', 'Realizes: Notes can be searched\nActions: push the branch; delete the scratch folder\nRead:'));
  assert.equal(two.actions.length, 2);
  assert.match(two.actions[0], /^Push the branch `change\/p1`/);
  assert.deepEqual(two.tasks[0].actions, ['push the branch', 'delete the scratch folder']);
  assert.ok(!two.tasks[0].read.includes('Actions'), 'the Actions line is a label of its own, not part of Read');
  assert.deepEqual(parsePlan(rated()).actions, []);
  assert.deepEqual(parsePlan(rated()).tasks.map(t => t.actions), [[], []]);
  assert.deepEqual(parsePlan(rated().replace('Realizes: Notes can be searched\nRead:', 'Realizes: Notes can be searched\nActions: none\nRead:')).tasks[0].actions, []);
});
test('actions: the asks show the numbered block (or one line saying none) before "If you say yes", then the choice', () => {
  const two = planShown(parsePlan(rated(RATED.replace('Openness: low', 'Openness: middle')).replace(ACTIONS, TWO_ACTIONS)));
  assert.ok(two.includes('### Actions that need your yes\n\n1. Push the branch change/p1 to the remote, to share it · where: origin · why: the owner reads it there\n2. Delete the scratch folder tmp/ · where: the worktree · why: the build leaves it behind\n\n### If you say yes'), two);
  assert.ok(two.indexOf('### Actions that need your yes') < two.indexOf('### If you say yes') && two.indexOf('### If you say yes') < two.indexOf('### Your choice') && two.endsWith('Say yes to approve and begin.'), two);
  const none = planShown(parsePlan(rated()));
  assert.ok(none.includes(`### Actions that need your yes\n\n${NO_ACTIONS}\n\n### If you say yes`), none);
});


test('Phase 1 requires a separate agent reason per factor', () => {
  const changes = [{factor: 'risk'}, {factor: 'reach'}];
  assert.throws(() => ratingReasons(changes, ['one reason']), /one --why for each factor/);
  assert.deepEqual(ratingReasons(changes, ['local writes', 'two modules']), {risk: 'local writes', reach: 'two modules'});
});


test('a broader path seeds missing sections without replacing authored text', () => {
  const draft = '## Parts affected\n\nAuthored parts.\n\n## Tasks\n\n### 1. Authored task\n\nTask details.\n';
  const holds = {beyond: true};
  const broadened = seedDuePlanSections(dirnameKit, draft, holds);
  assert.match(broadened, /## Parts affected\n\nAuthored parts\./);
  assert.match(broadened, /## Risks and assumptions[\s\S]*## Tasks[\s\S]*### Tests[\s\S]*### 1\. Authored task\n\nTask details\./);
  assert.equal(seedDuePlanSections(dirnameKit, broadened, holds), broadened);
});

// ---- atomic tasks: exact edit boundaries, read-only context, and one short proof (plan atomic-task-slicing)
// The task block written in the new shape. `none` on either list is written as the word, not a path.
const ATOMIC = (o = {}) => `### 1. Add search

Realizes: Notes can be searched
Write: ${o.write === undefined ? '`govkit/bin/lib/plan.mjs`' : o.write}
Read: ${o.read === undefined ? '`README.md`' : o.read}
Verify: ${o.verify === undefined ? 'observation' : o.verify}
- 1.1 ${o.step === undefined ? '`govkit/bin/lib/plan.mjs`' : o.step}: the find command exists
Proof: ${o.proof === undefined ? 'the tests pass' : o.proof}
Where: ${o.where === undefined ? 'a worker' : o.where}
Profile: ${o.profile === undefined ? 'executor: the parser needs care' : o.profile}
`;
const atomicPlan = (o = {}) => mutate(PLAN, /### 1\. Add search[\s\S]*?(?=### 2\. Tidy)/.exec(PLAN)[0], ATOMIC(o) + '\n');
const taskOne = (o = {}) => parsePlan(atomicPlan(o)).tasks[0];
const formatProblems = (o = {}) => checkPlan(parsePlan(atomicPlan(o)), planCtx());
const mentions = (out, re) => out.filter(x => re.test(x));

test('task format: exact Read and Write lists, new files and "none" are read', () => {
  const made = taskOne({write: '`new: tests/x.test.mjs`', step: '`new: tests/x.test.mjs`', read: '`README.md`'});
  assert.deepEqual(made.write.map(w => [w.path, w.isNew]), [['tests/x.test.mjs', true]]);
  assert.deepEqual(taskOne({write: 'none', read: 'none'}).write, []);
  assert.deepEqual(assignmentOf(taskOne({write: 'none', read: 'none'})).read, []);
});


test('task format: Write and Read are advisory (workflow R3)', () => {
  for (const o of [{step: '`README.md`'}, {write: ''}, {read: ''}, {write: 'none', step: '`govkit/bin/lib/plan.mjs`'}, {write: '`../outside.mjs`'}, {write: '`capabilities/notes.md`'}])
    assert.deepEqual(mentions(formatProblems(o), /step|Write|Read/), [], JSON.stringify(o));
});


test('atomic rendered task: the plan template the planner fills yields the declared fields through the real parser', () => {
  const record = read('change.md'), at = record.indexOf('### <n>. <task>'), end = record.indexOf('```', at);
  const template = record.slice(at, end).split('\n').filter(l => !/^> /.test(l)).join('\n'), n = '1';
  const filled = template
    .replace(/### <n>\. <task>/, `### ${n}. Add search`)
    .replace(/^Realizes: <[^\n]*$/m, 'Realizes: Notes can be searched')
    .replace(/^Write: <[^\n]*$/m, 'Write: `govkit/bin/lib/plan.mjs`')
    .replace(/^Read: <[^\n]*$/m, 'Read: `README.md`')
    .replace(/^Verify: <[^\n]*$/m, 'Verify: observation')
    .replace(/^Actions: <[^\n]*$/m, 'Actions: none')
    .replace(/- <n>\.1 <file>: <what becomes true there>/, '- 1.1 `govkit/bin/lib/plan.mjs`: the find command exists\n- 1.2 (no file): the command is tried by hand')
    .replace(/^Proof: <[^\n]*$/m, 'Proof: `node --test tests/govkit/plan.test.mjs` prints ok')
    .replace(/^Where: <[^\n]*$/m, 'Where: a worker')
    .replace(/^Profile: <[^\n]*$/m, 'Profile: executor: the parser needs care');
  const t = parsePlan(`# Intent\n\n# Plan\n\n## Tasks\n\n${filled}\n`).tasks[0];
  assert.equal(t.title, 'Add search');
  assert.deepEqual((t.write ?? []).map(w => w.path), ['govkit/bin/lib/plan.mjs'], 'the template the planner fills has a Write line the parser finds');
  assert.deepEqual(assignmentOf(t).read, ['README.md']);
  assert.equal(t.verify, 'observation');
  assert.deepEqual([t.proofCommand, t.proofExpected], ['node --test tests/govkit/plan.test.mjs', 'prints ok']);
});


// ---- atomic Read compatibility (plan atomic-task-slicing, task 1.3): the public Read field stays the text it was written in, for the
// checks and reports that read it as prose, and the exact paths live in the assignment beside it.
test('atomic Read compatibility: the public Read field is the text it was written in, and the assignment holds the exact paths', () => {
  const t = taskOne({read: '`README.md` `capabilities/notes.md`'});
  assert.equal(t.read, '`README.md` `capabilities/notes.md`', 'a check that reads the Read field as text still finds the line as it was written');
  assert.deepEqual(assignmentOf(t).read, ['README.md', 'capabilities/notes.md'], 'the exact paths are in the assignment, where the pin and the files report read them');
  const none = taskOne({read: 'none', write: 'none', step: '(no file)'});
  assert.equal(none.read, 'none', 'the word "none" is kept as the text too');
  assert.deepEqual(assignmentOf(none).read, [], 'and the assignment reads it as the empty list');
});

// ---- unified task contract (plan unified-execution-loop, task 1): Verify replaces Mechanical, with atomic-1 kept readable
const UNIFIED = (o = {}) => `### 1. Add search

Realizes: Notes can be searched
Write: ${o.write === undefined ? '`govkit/bin/lib/plan.mjs`' : o.write}
Read: ${o.read === undefined ? '`README.md`' : o.read}
Verify: ${o.verify === undefined ? 'command' : o.verify}
- 1.1 ${o.step === undefined ? '`govkit/bin/lib/plan.mjs`' : o.step}: the find command exists
Proof: ${o.proof === undefined ? '`node --test tests/govkit/plan.test.mjs` prints ok' : o.proof}
Where: ${o.where === undefined ? 'a worker' : o.where}
Profile: ${o.profile === undefined ? 'executor: the parser needs care' : o.profile}
`;
const unifiedPlan = (o = {}) => mutate(PLAN, /### 1\. Add search[\s\S]*?(?=### 2\. Tidy)/.exec(PLAN)[0], UNIFIED(o) + '\n');
const unifiedTask = (o = {}) => parsePlan(unifiedPlan(o)).tasks[0];
const unifiedProblems = (o = {}) => checkPlan(parsePlan(unifiedPlan(o)), {...planCtx(), format: 'unified-1'}).filter(m => /^task 1:/.test(m));
const unifiedMentions = (o, re) => unifiedProblems(o).filter(x => re.test(x));

test('task format: a proof the kit cannot run is refused, naming the task and its mode', () => {
  for (const [verify, proof] of [['command', 'the output prints `ok`'], ['command', '`make`'], ['command', '`tests/govkit/plan.test.mjs` passes'], ['structural', '`make` passes']]) {
    assert.match(unifiedProblems({verify, proof}).join('\n'), new RegExp(`^task 1: Proof of a ${verify} task gives no command the kit can run`, 'm'), proof);
  }
  assert.deepEqual(unifiedMentions({verify: 'structural', proof: 'none'}, /Proof/), []);
});

test('unified task format: Verify is parsed and Proof is read as its command and expected result', () => {
  assert.equal(PLAN_FORMAT, 'unified-1');
  const t = unifiedTask();
  assert.equal(t.verify, 'command');
  assert.deepEqual(t.write.map(w => w.path), ['govkit/bin/lib/plan.mjs']);
  assert.deepEqual(assignmentOf(t).read, ['README.md']);
  assert.deepEqual([t.proofCommand, t.proofExpected], ['node --test tests/govkit/plan.test.mjs', 'prints ok']);
  assert.deepEqual(assignmentOf(t).verify, 'command');
  assert.equal(unifiedTask({verify: 'structural'}).verify, 'structural');
  assert.equal(unifiedTask({verify: 'observation'}).verify, 'observation');
});

test('unified task format: Verify and Proof validation follows the chosen mode', () => {
  assert.deepEqual(unifiedMentions({verify: 'structural', proof: '`node --test tests/govkit/plan.test.mjs` passes'}, /Verify|Proof/), []);
  assert.deepEqual(unifiedMentions({verify: 'observation', proof: 'review confirms the wording and the boundary'}, /Verify|Proof/), []);
  for (const [name, o, re] of [
    ['no Verify and no backticked proof command', {verify: '', proof: 'the tests pass'}, /command in backticks/],
    ['observation with no description', {verify: 'observation', proof: ''}, /review description/],
  ]) assert.ok(unifiedMentions(o, re).length, `${name}: ${unifiedProblems(o).join('|')}`);
  for (const [name, o, re] of [
    ['no Verify line', {verify: ''}, /Verify is missing or empty/],
    ['unknown Verify mode', {verify: 'auto'}, /Verify is "auto"/],
    ['more than one command', {proof: '`node a.mjs` and `node b.mjs` pass'}, /more than one command/],
    ['command without an expected result', {proof: '`node --test tests/govkit/plan.test.mjs`'}, /no expected result/],
    ['structural command without an expected result', {verify: 'structural', proof: '`node govkit/bin/text-limits.mjs --check`'}, /no expected result/],
  ]) {
    assert.deepEqual(unifiedMentions(o, /Verify|Proof/), [], name);
    assert.ok(planWarnings(parsePlan(unifiedPlan(o))).some(x => re.test(x)), name);
  }
});

test('a Where: here task with no Verify is not stopped by the execution floor', () => {
  const gatesConfig = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  // No capability deltas and an unprotected file, so only the Verify mode could raise the floor.
  const plan = parsePlan(mutate(unifiedPlan({verify: '', where: 'here: the parser is in hand'}), /## Capability deltas[\s\S]*?(?=# Plan\n)/.exec(PLAN)[0], ''));
  assert.deepEqual(checkPlan(plan, {...planCtx(), gatesConfig}).filter(x => /^task 1:.*(floor|Verify)/.test(x)), []);
});


test('parseParts: a multi-word span contributes parts only when every word is a path, so a command is not a part', () => {
  const p = parsePlan(`# Intent

# Plan

## Parts affected

- \`govkit rule ratings\` and \`govkit/bin/lib/\` and \`tests/x.test.mjs\`: why
- \`node --test tests/x.test.mjs\`: why
- \`a/b.c d/e.f\`: two paths
- Evidence read: none

`);
  assert.deepEqual(p.affected.parts.map(x => [x.path, x.folder]), [['govkit/bin/lib', true], ['tests/x.test.mjs', false], ['a/b.c', false], ['d/e.f', false]]);
  assert.deepEqual(parsePlan(PLAN).affected.parts.map(x => [x.path, x.folder, x.isNew]), [['govkit/bin/lib', true, false], ['tests/x.test.mjs', false, true]]);
});

test('planWarnings: emits non-blocking warnings for >4 Write: files or >5 steps', () => {
  const big = parsePlan([
    '# Intent', '', '# Plan', '', '## Meaning', '', '### Executive summary', '', 'Summary.', '', '## Tasks', '', '### Documentation', '- none, because a fixture.', '',
    '### 1. Big task',
    'Realizes: Executive summary',
    'Write: `a.mjs`, `b.mjs`, `c.mjs`, `d.mjs`, `e.mjs`',
    'Read: none',
    'Verify: command',
    'Proof: `echo ok` prints ok',
    'Where: a worker',
    '- 1.1 `a.mjs`: one',
    '- 1.2 `b.mjs`: two',
    '- 1.3 `c.mjs`: three',
    '- 1.4 `d.mjs`: four',
    '- 1.5 `e.mjs`: five',
    '- 1.6 `a.mjs`: six',
  ].join('\n'));
  const warnings = planWarnings(big);
  assert.equal(warnings.length, 2);
  assert.match(warnings[0], /task 1: Write lists 5 files \(more than 4\)/);
  assert.match(warnings[1], /task 1: 6 steps \(more than 5\)/);
});

test('planShown: print executor/strong-executor counts, reasons, and exceptions with resolved (provider, model, effort)', () => {
  const plan = parsePlan([
    '# Intent', '', '# Plan', '', '## Meaning', '', '### Executive summary', '', 'Summary.', '', '## Tasks', '',
    '### 1. Task one',
    'Realizes: First',
    'Write: `a.mjs`',
    'Read: none',
    'Verify: command',
    'Proof: `echo ok` prints ok',
    'Where: a worker',
    'Profile: executor: simple edit',
    '- 1.1 `a.mjs`: one',
    '',
    '### 2. Task two',
    'Realizes: First',
    'Write: `b.mjs`',
    'Read: none',
    'Verify: command',
    'Proof: `echo ok` prints ok',
    'Where: a worker',
    'Profile: strong-executor: complex state machine',
    '- 2.1 `b.mjs`: two',
    '',
    '### 3. Task three',
    'Realizes: First',
    'Write: `c.mjs`',
    'Read: none',
    'Verify: command',
    'Proof: `echo ok` prints ok',
    'Where: a worker',
    'Profile: high.planner: architectural judgment needed',
    '- 3.1 `c.mjs`: three',
  ].join('\n'));
  const slots = {'high.planner': {provider: 'openai', model: 'gpt-5', thinking: 'high'}};
  const shown = planShown(plan, {slots});
  assert.match(shown, /Workers: 1 executor, 1 strong-executor/);
  assert.match(shown, /- task 2: strong-executor — complex state machine/);
  assert.match(shown, /- Exception: task 3 on high\.planner \(openai, gpt-5, high\) — architectural judgment needed/);
});

test('parsePlan: progressive change.md parses # Intent, # Plan, ## Execution exceptions, # Delivery, and task fields', () => {
  const changeText = `# Intent

## Purpose
- owner-approvals: consolidate active drafts into one artifact.

## Ratings & models
Risk: middle: touches approval plumbing
Openness: low: clear design
Reach: middle: several modules
Models: planner=medium.planner, executor=executor

## What changes
- One progressive change.md replaces separate drafts.

## Definition of Done
- Running check prints above-the-line ask only.

## Not included
- Legacy migration script.

## Depends on
- none

# Plan

## Executive summary
- Build one progressive change artifact.

## Simpler alternatives considered
- Keep separate files: causes drift.

## Risks and assumptions
- Assumes: legacy plans remain readable (checked: unit tests)

## Execution exceptions
- task 1: medium.planner — final owner-facing ask wording

## Actions that need a yes
- none: branch-only work

## Not included
- Legacy migration script.

## Parts affected
- \`govkit/bin/lib/plan.mjs\`: parser · used by: action.mjs
- Evidence read: none bears on this work

## Tasks

### Tests
- V1 [suite everyday] Parser · regression · unit test · cheaper: no lower layer catches it · task 1

### Documentation
- none, because internal parser only.

### 1. Extend parser
Realizes: Notes can be searched
Write: \`govkit/bin/lib/plan.mjs\`
Read: none
Verify: command
Actions: none
- 1.1 \`govkit/bin/lib/plan.mjs\`: parse change.md sections
Proof: \`node --test tests/govkit/plan.test.mjs\` passes
Where: a worker
Profile: medium.planner: final wording

# Delivery

## Diff summary
- Extended parser for change.md.

## What the agent proved
- Real run: \`node --test tests/govkit/plan.test.mjs\` passed.

## Human acceptance
1. Inspect ask output — only above-the-line content appears.

## Follow-ups raised
- none

## What acceptance does
- Merges to main.
`;
  const p = parsePlan(changeText);
  assert.deepEqual([p.intent.status, p.capabilities], ['', []]);
  assert.match(p.intent.purpose, /owner-approvals/);
  assert.equal(p.ratings.risk.rating, 'middle');
  assert.equal(p.executionExceptions.none, false);
  assert.equal(p.tasks.length, 1);
  assert.equal(p.tasks[0].verify, 'command');
  assert.equal(p.tasks[0].where, 'a worker');
  assert.deepEqual(p.tasks[0].profile, {name: 'medium.planner', reason: 'final wording'});
  assert.equal(p.delivery.present, true);
  assert.match(p.delivery.proved, /Real run/);
  assert.match(p.delivery.humanAcceptance, /1\. Inspect ask output/);
});


test('a warm anchor is pinned in the assignment', () => {
  assert.notDeepEqual(assignmentOf({n: 1, where: 'here: first'}), assignmentOf({n: 1, where: 'here: second'}));
});

test('a here task needs a concrete boundary', () => {
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  for (const where of ['here', 'here: <boundary>']) {
    assert.ok(checkPlan(parsePlan(unifiedPlan({where})), {...planCtx(), gatesConfig: config}).some(x => /non-placeholder boundary/.test(x)));
  }
});


test('ultra-light change plans require their minimum sections and keep the execution floor', () => {
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  const text = `# Intent
## Ratings & models
Risk: low: bounded
Openness: low: known
Reach: low: local
## Capability deltas
none
# Plan
## Executive summary
- A small change.
## How each scenario is shown
No changed scenarios.
## Parts affected
- \`src/a.mjs\`: code
- Evidence: none
## Tasks
### 1. Change
Realizes: Executive summary
Write: \`src/a.mjs\`
Read: none
Verify: command
- 1.1 \`src/a.mjs\`: changed
Proof: \`node test.mjs\` passes
Where: here: parser boundary
`;
  const opts = {gatesConfig: config};
  const problems = source => checkPlan(parsePlan(source), opts);
  const base = problems(text);
  assert.deepEqual(base, []);
  assert.deepEqual(problems(text.replace('## Capability deltas\nnone', '## Capability deltas\n- No requirement changes: aligns output')), []);
  for (const heading of ['Executive summary', 'Parts affected']) {
    assert.ok(problems(text.replace(`## ${heading}`, `## Removed ${heading}`)).some(x => x.includes(`"${heading}" is missing`)), heading);
  }
  assert.ok(problems(text.replace('## Tasks', '## Removed tasks')).some(x => /no task/.test(x)));
  const protectedText = text.replaceAll('src/a.mjs', 'capabilities/workflow.md');
  assert.ok(problems(protectedText).some(x => /execution floor/.test(x)));
  assert.ok(problems(text.replace('Verify: command', 'Verify: observation')).some(x => /execution floor/.test(x)));
});

test('plan review reads the plan text the same way, and a protected file makes it due', async () => {
  const {followsOf} = await import('../../govkit/bin/lib/plan-state-core.mjs');
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  const ratings = {risk: 'low', openness: 'low', reach: 'low'};
  assert.equal(followsOf(rated()).planReview.due, false);
  assert.equal(followsOf(rated('Risk: low: x\nOpenness: low: x\nReach: middle: x')).planReview.due, true);
  assert.equal(follows({...ratings, gateSnapshot: {ratings, files: ['capabilities/a.md']}}, config).planReview.due, true);
});


// The worker ceiling and the plan's Execution exceptions (plan verification-hardening-and-research-citations, task 2).
const CEIL_SLOTS = {executor: {provider: 'pi', model: 'm-small', thinking: 'low'}, 'strong-executor': {provider: 'pi', model: 'm-mid', thinking: 'medium'}, 'high.reviewer': {provider: 'pi', model: 'm-big', thinking: 'high'}};
const overCeiling = (exceptions = '') => {
  const base = PLAN.replace('Where: here\n\n### 2.', 'Where: a worker\nProfile: high.reviewer: needs careful reading\n\n### 2.');
  return exceptions ? mutate(base, '## Tasks', `## Execution exceptions\n\n${exceptions}\n\n## Tasks`) : base;
};
const ceilingOf = (phase, exceptions = {}) => ({slots: CEIL_SLOTS, exceptions: {phase, ...exceptions}});
const TUPLE = '- task 1: (pi, m-big, high) — the task reads many files';

test('checkPlan: an unscoped handed task above the worker ceiling is refused in every preview (first ask, review first, record submit)', () => {
  for (const [label, extra] of [['record submit', {}], ['reviewFirst', {forAsk: false}], ['first ask', {forAsk: true}]]) {
    const out = checkPlan(parsePlan(overCeiling()), planCtx({...extra, ceiling: ceilingOf('preview')})).filter(m => /^task 1: Profile/.test(m));
    assert.equal(out.length, 1, label);
    assert.match(out[0], /high\.reviewer resolves to \(pi, m-big, high\), above the worker ceiling.*task 1: \(pi, m-big, high\)/, label);
  }
});

test('checkPlan: a proposed exact exception is allowed in preview; a changed scope is refused', () => {
  const ok = checkPlan(parsePlan(overCeiling(TUPLE)), planCtx({ceiling: ceilingOf('preview')})).filter(m => /^task 1: Profile/.test(m));
  assert.deepEqual(ok, []);
  for (const wrong of ['- task 2: (pi, m-big, high) — wrong task', '- task 1: (pi, m-big, xhigh) — wrong effort', '- task 1: (pi, m-other, high) — wrong model']) {
    const out = checkPlan(parsePlan(overCeiling(wrong)), planCtx({ceiling: ceilingOf('preview')})).filter(m => /^task 1: Profile/.test(m));
    assert.equal(out.length, 1, wrong);
  }
});

test('checkPlan: after approval the exception needs the committed hash; in-ceiling profiles and "here" tasks are untouched', () => {
  const plan = parsePlan(overCeiling(TUPLE));
  const hit = c => checkPlan(plan, planCtx({ceiling: c})).filter(m => /^task 1: Profile/.test(m));
  assert.deepEqual(hit(ceilingOf('approved', {approvedHash: 'sha256:aa', currentHash: 'sha256:aa'})), []);
  assert.match(hit(ceilingOf('approved', {approvedHash: 'sha256:aa', currentHash: 'sha256:bb'}))[0], /not the ones the owner approved/);
  assert.match(hit(ceilingOf('approved', {currentHash: 'sha256:bb'}))[0], /not the ones the owner approved/);
  const inside = parsePlan(PLAN.replace('Where: here\n\n### 2.', 'Where: a worker\nProfile: strong-executor: a multi-file change\n\n### 2.'));
  assert.deepEqual(checkPlan(inside, planCtx({ceiling: ceilingOf('preview')})).filter(m => /ceiling/.test(m)), []);
  const here = parsePlan(overCeiling().replace('Where: a worker\nProfile', 'Where: here\nProfile'));
  assert.deepEqual(checkPlan(here, planCtx({ceiling: ceilingOf('preview')})).filter(m => /ceiling/.test(m)), []);
});

test('planWarnings: four or more files across two or more directories on executor warns', () => {
  const task = (writes, profile) => parsePlan(['# Intent', '', '# Plan', '', '## Tasks', '', '### Documentation', '- none, because a fixture.', '', '### 1. T', 'Realizes: Executive summary', `Write: ${writes}`, 'Read: none', 'Verify: command', 'Proof: `echo ok` prints ok', 'Where: a worker', ...(profile ? [`Profile: ${profile}: because`] : []), '- 1.1 `a/x.mjs`: one'].join('\n'));
  const coupled = '`a/x.mjs`, `a/y.mjs`, `b/z.mjs`, `b/w.mjs`';
  assert.match(planWarnings(task(coupled, 'executor'))[0], /task 1: Write lists 4 files across 2 directories on executor/);
  assert.deepEqual(planWarnings(task(coupled, 'strong-executor')), []);
  assert.deepEqual(planWarnings(task('`a/x.mjs`, `a/y.mjs`, `a/z.mjs`, `a/w.mjs`', 'executor')), []);
});


test('planWarnings: a task naming no worker runs on strong-executor, so its coupling is not warned about', () => {
  const worker = parsePlan(['# Intent', '', '# Plan', '', '## Tasks', '', '### Documentation', '- none, because a fixture.', '', '### 1. T', 'Write: `a/x`, `a/y`, `b/x`, `b/y`', 'Verify: observation', 'Proof: read', 'Where: a worker'].join('\n'));
  assert.deepEqual(planWarnings(worker), []);
});

test('planWarnings: an rg or grep Proof that expects no match warns unless it states exits 1', () => {
  const withProof = proof => parsePlan(['# Intent', '', '# Plan', '', '## Tasks', '', '### Documentation', '- none, because a fixture.', '', '### 1. T', 'Write: `a/x.mjs`', 'Read: none', 'Verify: command', `Proof: ${proof}`, 'Where: here', '- 1.1 `a/x.mjs`: one'].join('\n'));
  assert.match(planWarnings(withProof('`rg -n TODO a/x.mjs` finds nothing'))[0], /task 1: Proof runs `rg -n TODO a\/x\.mjs` and expects no match; add "exits 1"/);
  assert.match(planWarnings(withProof('`grep -c TODO a/x.mjs` finds no match'))[0], /task 1: Proof runs `grep -c TODO a\/x\.mjs`/);
  assert.deepEqual(planWarnings(withProof('`rg -n TODO a/x.mjs` finds nothing, exits 1')), []);
  assert.deepEqual(planWarnings(withProof('`grep -c TODO a/x.mjs` prints `3`')), []);
});

test('V9: a path in a Saved result line of Parts affected is not parsed as an affected part', () => {
  const withSaved = PLAN.replace(
    '- Evidence read: none bears on this work',
    '- Evidence read: none bears on this work\n- Saved result: `new: cache/result.json`',
  );
  const paths = parsePlan(withSaved).affected.parts.map(p => p.path);
  assert.ok(!paths.includes('cache/result.json'), `unexpectedly included: ${paths.join(', ')}`);
});

test('warm-anchor refusal names the execution floor reason and tells the planner to write "Where: a worker"', () => {
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  const base = `# Intent\n## Ratings & models\nRisk: low: bounded\nOpenness: low: known\nReach: low: local\n## Capability deltas\nnone\n# Plan\n## Executive summary\n- A small change.\n## How each scenario is shown\nNo changed scenarios.\n## Parts affected\n- \`src/a.mjs\`: code\n- Evidence: none\n## Tasks\n### 1. Change\nRealizes: Executive summary\nWrite: \`src/a.mjs\`\nRead: none\nVerify: command\n- 1.1 \`src/a.mjs\`: changed\nProof: \`node test.mjs\` passes\nWhere: here: parser boundary\n`;
  const check = text => checkPlan(parsePlan(text), {gatesConfig: config}).filter(x => /execution floor/.test(x));
  assert.match(check(base.replaceAll('src/a.mjs', 'capabilities/workflow.md'))[0], /touches a protected surface.*Where: a worker/);
  assert.match(check(base.replace('Verify: command', 'Verify: observation'))[0], /verify mode is observation.*Where: a worker/);
  assert.match(check(base.replace('Risk: low:', 'Risk: high:'))[0], /risk is high.*Where: a worker/);
  const fourTasks = base + [2, 3, 4].map(n => `### ${n}. Extra\nRealizes: Executive summary\nWrite: \`src/f${n}.mjs\`\nRead: none\nVerify: command\n- ${n}.1 \`src/f${n}.mjs\`: changed\nProof: \`node test.mjs\` passes\nWhere: a worker\n`).join('');
  assert.match(check(fourTasks)[0], /plan has 4 tasks.*Where: a worker/);
});

test('effectiveTaskProfile defaults omitted Profile on instruction-only tasks to planner tier, shows in planShown, and still refuses explicit executor', () => {
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  const slots = {'medium.planner': {provider: 'pi', model: 'm-plan', thinking: 'medium'}};
  const text = `# Intent\n## Ratings & models\nRisk: low: bounded\nOpenness: middle: two options\nReach: low: local\n## Capability deltas\nnone\n# Plan\n## Executive summary\n- Update card.\n## Parts affected\n- \`govkit/cards/execute.md\`: card\n## Tasks\n### 1. Update card\nRealizes: Executive summary\nWrite: \`govkit/cards/execute.md\`\nRead: none\nVerify: command\n- 1.1 \`govkit/cards/execute.md\`: updated\nProof: \`node test.mjs\` passes\nWhere: a worker\n`;
  const plan = parsePlan(text);
  assert.deepEqual(effectiveTaskProfile(plan.tasks[0], {ratings: plan.ratings, gatesConfig: config}), {name: 'medium.planner', reason: 'default for instruction-only task', defaulted: true});
  assert.deepEqual(checkPlan(plan, {gatesConfig: config}).filter(x => /agent instructions|Profile/.test(x)), []);
  const shown = planShown(plan, {slots, gatesConfig: config});
  assert.match(shown, /- Exception: task 1 on medium\.planner \(pi, m-plan, medium\) — default for instruction-only task/);
  const explicit = parsePlan(text + 'Profile: executor: wrong slot\n');
  assert.match(checkPlan(explicit, {gatesConfig: config}).join('\n'), /only agent instructions, so name a planner tier/);
});

// ---- V1: stricter Assumes: parsing and focused pre-review trial refusals
const trialErrs = (text, opts = {}) => checkPlan(parsePlan(text), {...planCtx(), ...opts}).filter(m => m.startsWith('Risks and assumptions:'));
const withAssumes = (...lines) => mutate(PLAN, '- Assumes: the notes file stays small (checked: read the sample)', lines.join('\n'));
const withShape = (lengths, timeLine = '') => {
  const withTests = timeLine ? PLAN.replace('# Plan\n', `## Tests\n- \`everyday\` · with the code · covers unit tests\n- ${timeLine}\n\n# Plan\n`) : PLAN;
  const withTarget = lengths ? withTests.replace('# Plan\n', `## Target shape\n- \`src/a.mjs\` · pure · logic\n- \`src/b.mjs\` · pure · helpers\n\n# Plan\n`) : withTests;
  return lengths ? withTarget.replace('## Risks and assumptions', `## Expected lengths\n${lengths}\n\n## Risks and assumptions`) : withTarget;
};

test('V1: refuses missing trials for Expected lengths, distinct Assumes targets, and faster-set Time lines', () => {
  const el = withShape('- `src/a.mjs` · 100 → 120\n- `src/b.mjs` · 0 → 80');
  assert.match(trialErrs(el).join('\n'), /Expected lengths.*no valid "size" trial or deferred record.*lengths/);
  assert.deepEqual(trialErrs(el.replace('- Assumes: the notes file stays small (checked: read the sample)', '- Assumes: split module sizes fit expected lengths (tried: new design · split one fn in /tmp · result: 95 lines · target: <= 120 lines)')), []);
  assert.deepEqual(trialErrs(el.replace('- Assumes: the notes file stays small (checked: read the sample)', '- Assumes: the expected lengths hold; if wrong: files are too long (not checked: no function is divided yet · task 1 · stop: ask the owner)')), []);
  assert.match(trialErrs(el.replace('- Assumes: the notes file stays small (checked: read the sample)', '- Assumes: the new module loads on the host; if wrong: fails (not checked: no host here · task 1 · stop: load fails)')).join('\n'), /Expected lengths.*no valid "size" trial or deferred record/);
  assert.match(trialErrs(el.replace('- Assumes: the notes file stays small (checked: read the sample)', '- Assumes: the command line accepts the flag; if wrong: tool fails (tried: new design · tool --flag · result: the tool accepts the call)')).join('\n'), /Expected lengths.*no valid "size" trial or deferred record/);
  assert.match(trialErrs(el.replace('- Assumes: the notes file stays small (checked: read the sample)', '- Assumes: the test set can be split over two workers; if wrong: slower (tried: new design · run split · result: both finish cleanly)')).join('\n'), /Expected lengths.*no valid "size" trial or deferred record/);
  // Separate fields never merge into invented figures ("Windows 11" + "line endings" != "11 line")
  assert.match(trialErrs(el.replace('- Assumes: the notes file stays small (checked: read the sample)', '- Assumes: the importer works on Windows 11; if wrong: rows merge (not checked: line endings depend on the host · task 1 · stop: rows merge)')).join('\n'), /Expected lengths.*no valid "size" trial or deferred record/);
  assert.match(trialErrs(el.replace('- Assumes: the notes file stays small (checked: read the sample)', '- Assumes: the importer works on Windows 11; if wrong: rows merge (tried: new design · import CSV · result: line endings preserved)')).join('\n'), /Expected lengths.*no valid "size" trial or deferred record/);

  const fast = withShape('', 'Time: `everyday` · 20 s → 15 s · quiet machine');
  assert.match(trialErrs(fast).join('\n'), /target "<= 15 s" \(Time: `everyday`\)/);
  assert.deepEqual(trialErrs(fast.replace('- Assumes: the notes file stays small (checked: read the sample)', '- Assumes: everyday stays within 15 s (tried: new design · node test · result: 12000 ms · target: <= 15 s)')), []);

  // Stay-as-fast Time line (target >= today) passes untouched
  assert.deepEqual(trialErrs(withShape('', 'Time: `everyday` · 15 s → 15 s · quiet machine')), []);
  assert.deepEqual(trialErrs(withShape('', 'Time: `everyday` · 10 s → 15 s · quiet machine')), []);
});

test('V1: refuses incomplete ; if wrong: claims including missing ending, bare not checked, bad deferral, empty result', () => {
  for (const [label, line, re] of [
    ['no ending at all', '- Assumes: foo works; if wrong: bar breaks', /without "\(tried: \.\.\.\)" or "\(not checked: \.\.\.\)"/],
    ['bare (not checked)', '- Assumes: foo works; if wrong: bar breaks (not checked)', /needs "\(tried: \.\.\.\)" or "\(not checked: <why>/],
    ['(checked: ...) on if wrong', '- Assumes: foo works; if wrong: bar breaks (checked: docs)', /needs "\(tried: \.\.\.\)" or "\(not checked: <why>/],
    ['deferral missing why', '- Assumes: foo works; if wrong: bar breaks (not checked: · task 1 · stop: it fails)', /lacks <why>/],
    ['deferral omitted why field', '- Assumes: foo works; if wrong: bar breaks (not checked: task 1 · stop: ask)', /lacks <why>/],
    ['deferral invalid task', '- Assumes: foo works; if wrong: bar breaks (not checked: later · task 9 · stop: it fails)', /valid "task <n>"/],
    ['deferral missing stop', '- Assumes: foo works; if wrong: bar breaks (not checked: later · task 1 · stop: )', /non-empty "stop:"/],
    ['trial omitted way field', '- Assumes: foo works; if wrong: bar breaks (tried: new design · result: works)', /lacks command or way tried/],
    ['trial empty result', '- Assumes: foo works; if wrong: bar breaks (tried: new design · cmd · result: )', /non-empty "result:"/],
    ['trial bad kind', '- Assumes: foo works; if wrong: bar breaks (tried: guess · cmd · result: ok)', /"new design" or "today's code"/],
  ]) {
    assert.match(trialErrs(withAssumes(line)).join('\n'), re, label);
  }
  // Non-numeric trial with result in words passes
  assert.deepEqual(trialErrs(withAssumes('- Assumes: the host accepts the flag; if wrong: tool fails (tried: new design · tool --flag · result: the tool accepts the call)')), []);
  // Valid deferral passes, including a reason that starts with a task number
  assert.deepEqual(trialErrs(withAssumes('- Assumes: the host accepts the flag; if wrong: tool fails (not checked: no token here · task 1 · stop: call returns 400)')), []);
  assert.deepEqual(trialErrs(withAssumes('- Assumes: the loader works; if wrong: run fails (not checked: task 1 builds the loader it needs · task 2 · stop: ask)')), []);
  // Plain fact with over/above passes
  assert.deepEqual(trialErrs(withAssumes('- Assumes: the host refuses files over 100 MB (checked: its documentation)')), []);
  assert.deepEqual(trialErrs(withAssumes('- Assumes: limits stay above 50 ms (checked: its documentation)')), []);
});

test('V1: easy everyday trial does not clear next/status targets (in-memory reshape-next-step fixture)', () => {
  const base = withAssumes(
    '- Assumes: lazy evaluateChange keeps `next` <= 251 ms and `status` <= 1,431 ms (checked: estimate)',
    '- Assumes: `everyday` stays fast; if wrong: slow CI (tried: new design · node tools/check.mjs --quick · result: 100 ms · target: <= 10 s)',
  );
  const errs = trialErrs(base).join('\n');
  assert.match(errs, /target "<= 251 ms".*has no matching/);
  assert.match(errs, /target "<= 1,431 ms".*has no matching/);
  // Result of an easy trial matching another target's figure does not clear that target
  const sameRes = withAssumes(
    '- Assumes: status stays <= 5 s (checked: baseline)',
    '- Assumes: `everyday` stays fast (tried: new design · node test · result: 5 s · target: <= 10 s)',
  );
  assert.match(trialErrs(sameRes).join('\n'), /target "<= 5 s".*has no matching/);
  // Cross-field figure ("Windows 11" + "line endings") neither clears a real target nor invents one
  const crossField = withAssumes(
    '- Assumes: the helper stays <= 11 lines (checked: estimate)',
    '- Assumes: the importer works on Windows 11; if wrong: rows merge (not checked: line endings depend on the host · task 1 · stop: rows merge)',
  );
  assert.match(trialErrs(crossField).join('\n'), /target "<= 11 lines".*has no matching/);
  assert.deepEqual(trialErrs(withAssumes('- Assumes: coverage stays at least 90 (checked: line coverage report)')), []);
  const fixed = withAssumes(
    '- Assumes: lazy evaluateChange keeps `next` <= 251 ms (tried: new design · bench next · result: 0.2 s · target: <= 251 ms)',
    '- Assumes: lazy evaluateChange keeps `status` <= 1,431 ms (tried: new design · bench status · result: 1.2 s · target: <= 1,431 ms)',
  );
  assert.deepEqual(trialErrs(fixed), []);
});

test('V1: numeric trials enforce new design, leading figure only, unit match, and floor comparators (4.3, 4.4, 7.5, 8.3)', () => {
  // Assumes figure with no readable ending is refused; no figure stays a note only
  for (const line of ['- Assumes: status stays <= 251 ms', '- Assumes: status stays <= 251 ms (measured 3x on 2026-12-29)', '- Assumes: status stays <= 251 ms (checked: baseline) extra']) {
    assert.match(trialErrs(withAssumes(line)).join('\n'), /target "<= 251 ms".*has no matching/, line);
  }
  // Target only in trial's target: part (without ; if wrong:) is checked for both failing result and today's code
  assert.match(trialErrs(withAssumes('- Assumes: status stays fast (tried: new design · bench · result: 9 s · target: <= 5 s)')).join('\n'), /does not meet target/);
  assert.match(trialErrs(withAssumes('- Assumes: status stays fast (tried: today\'s code · bench · result: 3 s · target: <= 5 s)')).join('\n'), /cannot be tried on "today's code"/);
  // today's code refused for numeric target
  assert.match(trialErrs(withAssumes('- Assumes: stays <= 5 s (tried: today\'s code · bench · result: 3 s · target: <= 5 s)')).join('\n'), /cannot be tried on "today's code"/);
  // non-numeric result refused (4.4)
  assert.match(trialErrs(withAssumes('- Assumes: stays <= 5 s (tried: new design · bench · result: fast enough · target: <= 5 s)')).join('\n'), /must start with a figure/);
  // wrong-unit result refused (4.4)
  assert.match(trialErrs(withAssumes('- Assumes: stays <= 5 s (tried: new design · bench · result: 3 lines · target: <= 5 s)')).join('\n'), /wrong unit/);
  // over-target result refused
  assert.match(trialErrs(withAssumes('- Assumes: stays <= 5 s (tried: new design · bench · result: 6 s · target: <= 5 s)')).join('\n'), /does not meet target/);
  // multi-figure result compares only the leading figure (4.3)
  assert.deepEqual(trialErrs(withAssumes('- Assumes: growth <= +120 lines (tried: new design · wc -l · result: +109 lines total, plan.mjs 442 lines · target: <= +120 lines)')), []);
  assert.match(trialErrs(withAssumes('- Assumes: growth <= +120 lines (tried: new design · wc -l · result: +130 lines total, plan.mjs 50 lines · target: <= +120 lines)')).join('\n'), /does not meet target/);
  // floor comparator (8.3): 95 passes, 80 refused
  assert.deepEqual(trialErrs(withAssumes('- Assumes: coverage is at least 90 lines (tried: new design · check · result: 95 lines · target: >= 90 lines)')), []);
  assert.match(trialErrs(withAssumes('- Assumes: coverage is at least 90 lines (tried: new design · check · result: 80 lines · target: >= 90 lines)')).join('\n'), /does not meet target/);
  // all-low unprotected change exempt
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  const low = `# Intent\n## Ratings & models\nRisk: low: bounded\nOpenness: low: known\nReach: low: local\n## Capability deltas\nnone\n# Plan\n## Executive summary\n- Small.\n## Risks and assumptions\n- Assumes: stays <= 5 s; if wrong: slow\n## Parts affected\n- \`src/a.mjs\`: code\n## Tasks\n### 1. Change\nRealizes: Executive summary\nWrite: \`src/a.mjs\`\nRead: none\nVerify: command\n- 1.1 \`src/a.mjs\`: changed\nProof: \`node test.mjs\` passes\nWhere: here: parser boundary\n`;
  assert.deepEqual(trialErrs(low, {gatesConfig: config}), []);
});
