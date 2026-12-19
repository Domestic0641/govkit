import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, cpSync, mkdtempSync, rmSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {loopIdentity} from '../../govkit/bin/lib/hand-core.mjs';
import {ratingReasons} from '../../govkit/bin/lib/level.mjs';
import {dueBlocksOf, dueOf, seedDuePlanSections} from '../../govkit/bin/lib/records.mjs';
import {isKitText, isKitTextFolder, proofSizes} from '../../govkit/bin/lib/text-size.mjs';
import {start, draftPlan} from '../../govkit/bin/lib/action.mjs';
import {composePhaseOneOrdering} from '../../govkit/bin/lib/items.mjs';
import {inRepo, ctx, git, seed, approveIntent, firstLook} from './fixtures.mjs';
import {itemNotes, PLACEHOLDER, placeholdersOf, placeholderIn, parseRequirements, applyRequirements, scenarioDiff, requirementDelta, parseItem, checkItem, checkItems, itemStates, orderOf, scenariosOf, parsePlan, checkPlan, checkPlanRefs, protectedChanges, scenarioLines, shownFor, renumberSteps, planNotes, planWarnings, planShown, reviewedShown, reviewShown, decisionsShown, askShown, intentParts, inPlaceEligible, wayOfLook, wayLine, WAY_SAID, NO_ACTIONS_KNOWN, REVIEWED_YES, ASKED_LABEL, intentShown, meaningOf, planPart, meaningDraft, planLevel, approvedOf, revisedShown, inLevel, follows, CONDITIONS, withoutLevel, PLAN_YES, pathsIn, PATH, ACTIONS_ONLY, NO_ACTIONS, taskSummary, assignmentOf, parseWarmAnchor, itemCoverageProblems, PLAN_FORMAT} from '../../govkit/bin/lib/plan.mjs';

const read = f => readFileSync(new URL(`../../govkit/records/${f}`, import.meta.url), 'utf8');
const dirnameKit = new URL('../../govkit', import.meta.url).pathname;
const PH_PLAN = placeholdersOf(read('change.md'));
const PH_ITEMS = placeholdersOf(read('items.md'));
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

const ITEM_A = `# Notes are kept and searched

## Why
Notes are lost between runs
and cannot be searched.

## What changes
- Notes are kept between runs.
- Notes can be searched.

## You will see
- A note added yesterday is still listed today.

## Not included
Syncing between machines.

## Depends on
none

## Capability: notes

### Added requirements

#### Requirement: Notes can be searched
Searching finds notes by a word.

##### Scenario: A word finds a note
- WHEN a note holds "milk" and \`find milk\` runs
- THEN the note is printed

##### Scenario: No note matches
- WHEN no note matches
- THEN nothing is printed
- THEN it succeeds

### Changed requirements

#### Requirement: Notes survive a restart (R1)
Notes are kept in a file.

##### Scenario: A note outlives the terminal
- WHEN a note is added and the terminal is closed
- THEN \`list\` shows it

### Removed requirements

#### Requirement: Notes print in order (R3)
Because order is now set by search.

## Capability: shell

### Added requirements

#### Requirement: Shell exits cleanly
The shell exits with 0.

##### Scenario: It ends
- WHEN it ends
- THEN the exit code is 0

## Follow-ups taken up
none
`;
const ITEM_B = `# Tidy output

## Why
Output is untidy.

## What changes
- Output is tidy.

## You will see
- Each note on one line.

## Not included
Colour.

## Depends on
- \`item-a\`: it builds on the search

## Capability: notes

### Added requirements

#### Requirement: Notes print tidily
Output is tidy.

##### Scenario: A note prints
- WHEN a note prints
- THEN it is on one line

## Follow-ups taken up
none
`;

const NEW = "Review: review\nWhy: a sample plan, reviewed in the test's own context";
const PLAN = `# Plan: search-notes

Items: item-a, item-b
Review: review
Why: a sample plan, reviewed in the test's own context

## Executive summary

- Notes can be searched with \`find\`.
- Output is tidy.

## What changes where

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
| item-a | Notes can be searched | A word finds a note | a test finds milk | owner |
| item-a | Notes can be searched | 2 | a test finds nothing | proof |
| item-a | Notes survive a restart | A note outlives the terminal | a restart test | proof |
| item-a | Shell exits cleanly | It ends | exit code check | proof |
| item-b | Notes print tidily | A note prints | a print test | owner |

## Not included

- syncing.

## Research relied on

- #1 the file format.

## Tasks

### Tests

- Search · a missing file · cheapest at unit level · task 1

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

const CAPS = ['notes', 'shell'];
const reqsOf = name => (name === 'notes' ? parseRequirements(REQS).requirements : []);
const itemA = () => parseItem(ITEM_A), itemB = () => parseItem(ITEM_B);
const itemCtx = (extra = {}) => ({id: 'item-a', requirementsOf: reqsOf, capabilities: CAPS, placeholders: PH_ITEMS, ...extra});
const planCtx = (extra = {}) => ({items: {'item-a': itemA(), 'item-b': itemB()}, researchCount: 2, placeholders: PH_PLAN, ...extra});
const mutate = (src, from, to) => { assert.ok(src.includes(from), `fixture has no "${from}"`); return src.replace(from, to); };

test('PLACEHOLDER matches an angle-bracket word on one line', () => {
  assert.ok(PLACEHOLDER.test('x <name> y'));
  assert.ok(!PLACEHOLDER.test('x <\n> y'));
  assert.ok(!PLACEHOLDER.test('plain'));
});
test('placeholdersOf: the innermost spans of a template, collapsed and unique', () => {
  assert.deepEqual(placeholdersOf('a <one\n  two> b <x <inner> y> <one two> `<n>`'), ['<one two>', '<inner>', '<n>']);
  assert.ok(PH_PLAN.includes('<n>') && PH_ITEMS.includes('<short name>'));
});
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
test('parseRequirements: null, empty and odd input give none and never throw', () => {
  for (const x of [null, undefined, '', 'just prose', '### Requirement: (R1']) assert.doesNotThrow(() => parseRequirements(x));
  assert.deepEqual(parseRequirements(null), {title: '', requirements: []});
  assert.deepEqual(parseRequirements('').requirements, []);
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
  const r = applyRequirements(REQS, [add('New')], {capability: 'notes', plan: 'p'});
  assert.equal(r.added[0].n, 4);
  const gone = applyRequirements(REQS, [{op: 'remove', n: 3, name: 'x', reason: 'r'}], {capability: 'notes', plan: 'p'}).text;
  assert.equal(applyRequirements(gone, [add('Newer')], {capability: 'notes', plan: 'p'}).added[0].n, 4);
});
for (const [name, ops, re] of [
  ['a change of an absent number', [{op: 'change', n: 9, name: 'x', sentence: 's', scenarios: []}], /R9: no such/],
  ['a remove of an absent number', [{op: 'remove', n: 9, name: 'x', reason: 'r'}], /R9: no such/],
  ['a change of a removed number', [{op: 'change', n: 2, name: 'x', sentence: 's', scenarios: []}], /R2: it was removed/],
  ['a remove of a removed number', [{op: 'remove', n: 2, name: 'x', reason: 'r'}], /R2: it was removed/],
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
  // A change that keeps its own name is no clash with itself.
  assert.deepEqual(applyRequirements(REQS, [{op: 'change', n: 1, name: 'Notes survive a restart', sentence: 's', scenarios: SC}], {capability: 'notes', plan: 'p'}).problems, []);
});
test('applyRequirements: an add may reuse the name of a removed requirement', () => {
  assert.deepEqual(applyRequirements(REQS, [add('Old thing')], {capability: 'notes', plan: 'p'}).problems, []);
});

// ---- parseItem
test('parseItem on a sound example: two capability sections', () => {
  const it = itemA();
  assert.equal(it.title, 'Notes are kept and searched');
  assert.equal(it.why, 'Notes are lost between runs\nand cannot be searched.');
  assert.equal(it.whatChanges, '- Notes are kept between runs.\n- Notes can be searched.');
  assert.equal(it.notIncluded, 'Syncing between machines.');
  assert.equal(it.dependsNone, true);
  assert.deepEqual(it.dependsOn, []);
  assert.equal(it.followUps, 'none');
  assert.deepEqual(it.sections, ['Why', 'What changes', 'You will see', 'Not included', 'Depends on', 'Capability: notes', 'Capability: shell', 'Follow-ups taken up']);
  assert.deepEqual(it.capabilities.map(c => [c.name, c.ops.map(o => [o.op, o.n, o.name]), c.bad]), [
    ['notes', [['add', undefined, 'Notes can be searched'], ['change', 1, 'Notes survive a restart'], ['remove', 3, 'Notes print in order']], []],
    ['shell', [['add', undefined, 'Shell exits cleanly']], []]]);
  const ops = it.capabilities[0].ops;
  assert.equal(ops[0].sentence, 'Searching finds notes by a word.');
  assert.deepEqual(ops[0].scenarios.map(x => [x.name, x.when, x.then]), [
    ['A word finds a note', ['a note holds "milk" and `find milk` runs'], ['the note is printed']],
    ['No note matches', ['no note matches'], ['nothing is printed', 'it succeeds']]]);
  assert.equal(ops[2].reason, 'order is now set by search');
  assert.ok(ops[0].raw.includes('#### Requirement: Notes can be searched'));
});
test('parseItem: dependencies, bad blocks, odd input', () => {
  assert.deepEqual(itemB().dependsOn, ['item-a']);
  assert.equal(itemB().dependsNone, false);
  const it = parseItem('## Capability: c\n\n### Renamed requirements\n\n#### Requirement: X\ntext\n\n### Added requirements\n\n#### Requirement: Y\n\n##### Scenario: S\n- WHEN a\n- THEN b\n');
  assert.equal(it.capabilities[0].bad.length, 2);
  assert.ok(/not Added requirements/.test(it.capabilities[0].bad[0]) && /no sentence/.test(it.capabilities[0].bad[1]));
  for (const x of [null, '', 'prose']) assert.doesNotThrow(() => parseItem(x));
  assert.deepEqual(parseItem(null).capabilities, []);
});

// ---- checkItem: the slim fields, and a capability section that changes no requirement
test('checkItem accepts an item without the retired headings and still requires You will see', () => {
  const out = checkItem(parseItem(ITEM_B.replace(/## You will see\n[^\n]*\n\n/, '')), itemCtx({id: 'item-b'}));
  assert.ok(out.some(l => /"## You will see" is missing or empty/.test(l)), out.join('\n'));
  assert.deepEqual(checkItem(itemB(), itemCtx({id: 'item-b'})), []);
});
test('scenarioDiff matches by normalized name and WHEN/THEN, keeping deleted text; requirementDelta uses requirement identity', () => {
  const before = [{n: 1, name: 'Old', removed: false, sentence: 's', scenarios: [
    {name: 'Same', when: ['a  note is added'], then: ['`list` shows it']},
    {name: 'Changes', when: ['old when'], then: ['old then']},
    {name: 'Gone', when: ['gone when'], then: ['gone then']}]}];
  const after = [{name: 'same', when: ['a note is added'], then: ['`list` shows it']},
    {name: 'Changes', when: ['new when'], then: ['new then']}, {name: 'Fresh', when: ['fresh when'], then: ['fresh then']}];
  const d = scenarioDiff(before[0].scenarios, after);
  assert.deepEqual([d.unchanged.map(s => s.name), d.added.map(s => s.name), d.changed.map(x => [x.was.name, x.now.name]), d.removed.map(s => s.name)], [['same'], ['Fresh'], [['Changes', 'Changes']], ['Gone']]);
  const delta = requirementDelta('notes', [{op: 'remove', n: 1, name: 'Old', reason: 'obsolete', raw: 'raw'}], before)[0];
  assert.deepEqual([delta.beforeKnown, delta.removed.map(s => [s.name, s.when, s.then])], [true, [['Same', ['a note is added'], ['`list` shows it']], ['Changes', ['old when'], ['old then']], ['Gone', ['gone when'], ['gone then']]]]);
  assert.deepEqual(requirementDelta('notes', [{op: 'change', n: 1, name: 'New', sentence: 's2', scenarios: after, raw: 'raw'}], before)[0].changed.map(x => x.was.name), ['Changes']);
});
test('checkItem accepts a capability section that states that no requirement changes, with its reason; acceptance applies nothing for it', () => {
  const noneOf = line => ITEM_B.replace(/## Capability: notes[\s\S]*?(?=## Follow-ups taken up)/, `## Capability: notes\n${line}\n\n`), none = noneOf('No requirement changes: the output is tidied by a wording fix.');
  const it = parseItem(none), c = it.capabilities.find(x => x.name === 'notes');
  assert.deepEqual([c.noChange, c.ops.length, c.why], [true, 0, 'the output is tidied by a wording fix.']);
  assert.deepEqual(checkItem(it, itemCtx({id: 'item-b'})).filter(l => /Capability|requirement/i.test(l)), []);
  const bare = parseItem(noneOf('No requirement changes'));
  assert.ok(checkItem(bare, itemCtx({id: 'item-b'})).some(l => /has no reason/.test(l)));
});

// ---- checkItem
test('checkItem returns [] for the sound examples', () => {
  assert.deepEqual(checkItem(itemA(), itemCtx()), []);
  assert.deepEqual(checkItem(itemB(), itemCtx({id: 'item-b'})), []);
});
const SHELL_REQ = '#### Requirement: Shell exits cleanly\nThe shell exits with 0.\n\n##### Scenario: It ends\n- WHEN it ends\n- THEN the exit code is 0\n';
const ITEM_CASES = [
  ['no title', ['# Notes are kept and searched\n', ''], /has no title/],
  ['an empty Why', ['Notes are lost between runs\nand cannot be searched.', ''], /Why is empty/],
  ['an empty What changes', ['- Notes are kept between runs.\n- Notes can be searched.', ''], /What changes is empty/],
  ['an empty Not included', ['Syncing between machines.', ''], /Not included is empty/],
  ['a Depends on that is neither', ['## Depends on\nnone', '## Depends on\nsoon'], /Depends on is neither/],
  ['a dependency on itself', ['## Depends on\nnone', '## Depends on\n- `item-a`: why'], /depends on itself/],
  ['no capability section', [ITEM_A.slice(ITEM_A.indexOf('## Capability: notes'), ITEM_A.indexOf('## Follow-ups')), ''], /no "## Capability:" section/],
  ['an unknown capability', ['## Capability: shell', '## Capability: other'], /"other": no such capability/],
  ['the same capability twice', ['## Capability: shell', '## Capability: notes'], /"notes" has two sections/],
  ['a capability section with no block', ['### Added requirements\n\n' + SHELL_REQ, ''], /the section has no block/],
  ['a bad group', ['### Added requirements\n\n#### Requirement: Shell', '### Invented requirements\n\n#### Requirement: Shell'], /not Added requirements/],
  ['a requirement with no sentence', ['The shell exits with 0.\n', ''], /no sentence/],
  ['an add with no scenario', ['##### Scenario: It ends\n- WHEN it ends\n- THEN the exit code is 0\n', ''], /has no scenario/],
  ['a scenario with no name', ['##### Scenario: It ends', '##### Scenario:'], /scenario 1 has no name/],
  ['a scenario with a colon in its name', ['##### Scenario: It ends', '##### Scenario: It: ends'], /may not hold a colon/],
  ['a scenario without then', ['- THEN the exit code is 0', ''], /needs a "- THEN" line/],
  ['a scenario with two WHEN lines', ['- WHEN it ends\n', '- WHEN it ends\n- WHEN it ends again\n'], /needs exactly one "- WHEN" line/],
  ['a scenario name used twice', ['##### Scenario: No note matches', '##### Scenario: A word finds a note'], /the name "A word finds a note" is used twice in this requirement/],
  ['a change of an absent number', ['Notes survive a restart (R1)', 'Notes survive a restart (R8)'], /change R8: no such requirement/],
  ['a change of a removed number', ['Notes survive a restart (R1)', 'Notes survive a restart (R2)'], /change R2: it was removed/],
  ['a remove of an absent number', ['Notes print in order (R3)', 'Notes print in order (R7)'], /remove R7: no such requirement/],
  ['a change with no number', ['Notes survive a restart (R1)', 'Notes survive a restart'], /has no number/],
  ['an add with a number', ['Requirement: Shell exits cleanly', 'Requirement: Shell exits cleanly (R4)'], /takes no number/],
  ['two blocks on one number', ['Notes print in order (R3)', 'Notes print in order (R1)'], /R1 is changed or removed twice/],
  ['an add of a live name', ['Requirement: Notes can be searched', 'Requirement: notes survive a restart'], /already exists/],
  ['two adds of one name', ['#### Requirement: Shell exits cleanly', '#### Requirement: Notes can be searched\nA.\n\n##### Scenario: S\n- WHEN a\n- THEN b\n\n#### Requirement: NOTES can be searched\nB.\n\n##### Scenario: S\n- WHEN a\n- THEN b\n\n#### Requirement: Shell exits cleanly'], /appears twice|already exists/],
  ['a remove without a reason', ['Because order is now set by search.', 'Order goes.'], /has no reason/],
  ['a placeholder in the Not included', ['Syncing between machines.', 'Syncing <the reason>.'], /Not included still holds the placeholder "<the reason>"/],
  ['a placeholder in a block', ['Searching finds notes by a word.', '<One plain sentence: what will be true.>'], /still holds the placeholder "<One plain sentence/],
];
for (const [name, [from, to], re] of ITEM_CASES) {
  test(`checkItem reports ${name}`, () => {
    const out = checkItem(parseItem(mutate(ITEM_A, from, to)), itemCtx());
    assert.ok(out.length && out.every(x => x.includes('item "item-a"')), out.join('|'));
    assert.ok(out.some(x => re.test(x)), out.join('|'));
  });
}
test('checkItem: a rename onto another live name is reported; an add of a name the item frees is not', () => {
  const noRemove = mutate(ITEM_A, '### Removed requirements\n\n#### Requirement: Notes print in order (R3)\nBecause order is now set by search.\n', '');
  const clash = checkItem(parseItem(mutate(noRemove, 'Requirement: Notes survive a restart (R1)', 'Requirement: Notes print in order (R1)')), itemCtx());
  assert.ok(clash.some(x => /change R1 "Notes print in order": a requirement of that name already exists/.test(x)), clash.join('|'));
  const freed = checkItem(parseItem(mutate(ITEM_A, 'Requirement: Notes can be searched', 'Requirement: Notes print in order')), itemCtx());
  assert.deepEqual(freed, [], 'R3 is removed by the item, so its name may be added');
  const renamed = checkItem(parseItem(mutate(mutate(ITEM_A, 'Requirement: Notes survive a restart (R1)', 'Requirement: Notes persist (R1)'), 'Requirement: Notes can be searched', 'Requirement: Notes survive a restart')), itemCtx());
  assert.deepEqual(renamed, [], 'R1 is renamed by the item, so its old name may be added');
});
test('checkItem: a scenario written as an old-style bullet is not a scenario', () => {
  const out = checkItem(parseItem(mutate(ITEM_A, '##### Scenario: It ends\n- WHEN it ends\n- THEN the exit code is 0', '- When it ends, then the exit code is 0.')), itemCtx());
  assert.ok(out.some(x => /has no scenario/.test(x)));
});
test('checkItem: never throws on odd input', () => {
  assert.doesNotThrow(() => checkItem(null, {}));
  assert.doesNotThrow(() => checkItem(parseItem(null)));
});

// ---- checkItems, itemStates, orderOf, scenariosOf
const stub = deps => ({dependsOn: deps});
test('checkItems', () => {
  assert.deepEqual(checkItems({a: stub([]), b: stub(['a', 'old'])}, ['old']), []);
  assert.ok(checkItems({a: stub(['gone'])}, []).some(x => /"a" depends on "gone"/.test(x)));
  const cyc = checkItems({a: stub(['b']), b: stub(['c']), c: stub(['a']), d: stub([])}, []);
  assert.equal(cyc.length, 1);
  assert.ok(/cycle: a, b, c/.test(cyc[0]));
});
test('itemStates and orderOf', () => {
  const items = {c: stub(['b']), b: stub(['a', 'old']), a: stub([]), d: stub(['old']), e: stub(['z'])};
  assert.deepEqual(itemStates(items, ['old'], {a: 'p1'}), {c: 'waiting on b', b: 'waiting on a', a: 'in progress: plan p1', d: 'ready', e: 'waiting on z'});
  assert.equal(itemStates({a: stub([])}, ['a'], {})['a'], 'delivered');
  const order = orderOf({c: stub(['b']), b: stub(['a']), a: stub([]), d: stub(['old'])}, ['old']);
  assert.deepEqual(order, ['a', 'b', 'c', 'd']);
  assert.deepEqual(orderOf({z: stub([]), y: stub([])}, []), ['y', 'z']);
});
test('scenariosOf: every scenario of every add or change block, numbered from 1', () => {
  const s = scenariosOf({'item-a': itemA(), 'item-b': itemB()}, ['item-a', 'item-b']);
  assert.deepEqual(s.map(x => [x.item, x.capability, x.requirement, x.scenario, x.name]), [
    ['item-a', 'notes', 'Notes can be searched', 1, 'A word finds a note'], ['item-a', 'notes', 'Notes can be searched', 2, 'No note matches'],
    ['item-a', 'notes', 'Notes survive a restart', 1, 'A note outlives the terminal'], ['item-a', 'shell', 'Shell exits cleanly', 1, 'It ends'],
    ['item-b', 'notes', 'Notes print tidily', 1, 'A note prints']]);
  assert.ok(s[0].text.startsWith('WHEN a note holds'));
  assert.deepEqual(scenarioLines({'item-a': itemA()}, ['item-a']).slice(0, 2), ['- item-a · Notes can be searched · 1 (A word finds a note)', '- item-a · Notes can be searched · 2 (No note matches)']);
  assert.deepEqual(scenariosOf({}, ['nope']), []);
});

// ---- parsePlan, checkPlan
test('parsePlan on a sound example: two items', () => {
  const p = parsePlan(PLAN);
  assert.equal(p.name, 'search-notes');
  assert.deepEqual(p.items, ['item-a', 'item-b']);
  assert.equal(p.shown.rows.length, 5);
  assert.deepEqual(p.shown.rows[0], {item: 'item-a', requirement: 'Notes can be searched', scenario: 'A word finds a note', text: 'a test finds milk', confirmedBy: 'owner', raw: '| item-a | Notes can be searched | A word finds a note | a test finds milk | owner |'});
  assert.equal(p.shown.rows[1].scenario, 2);
  assert.deepEqual(p.decisions, [{title: 'How to search', choice: 'plain grep over the file.', why: 'it is enough.', rejected: 'an index, as too big.', ask: '', hasAsk: false}]);
  assert.deepEqual([p.review.level, p.review.why, p.review.legacy], ['review', "a sample plan, reviewed in the test's own context", '']);
  assert.deepEqual(p.alternatives, ['Reading the file by hand: slower, and no better.']);
  assert.deepEqual([p.risks.assumptions, p.risks.risks], [[{text: 'the notes file stays small', checked: true, how: 'read the sample'}], [{text: 'a long file is slow to search', limit: 'the search stops at the first match'}]]);
  assert.deepEqual(p.research, {none: false, cited: [1]});
  assert.equal(p.tests.filled, true);
  assert.deepEqual([p.documentation.none, p.documentation.reason], [true, 'no user-facing text changes.']);
  assert.deepEqual(p.tasks.map(t => [t.n, t.title, t.where, t.steps.length]), [[1, 'Add search', 'here', 2], [2, 'Tidy', 'here', 1]]);
  assert.deepEqual(p.tasks[0].steps.map(s => [s.n, s.m, s.file, s.isNew, s.noFile]), [[1, 1, 'govkit/bin/lib/plan.mjs', false, false], [1, 2, null, false, true]]);
  assert.deepEqual([p.tasks[1].steps[0].file, p.tasks[1].steps[0].isNew], ['tests/x.test.mjs', true]);
  assert.doesNotThrow(() => parsePlan(null));
  assert.deepEqual(parsePlan('').items, []);
});
test('parsePlan: the Review line and its Why, in any case and over two lines; the old lines are read as a level', () => {
  const q = parsePlan(mutate(mutate(PLAN, NEW, 'Review: Challenge\nWhy: it is hard to undo,\n  and several approaches are credible.'), '#1 the file format.', 'none needed, nothing to look up'));
  assert.deepEqual([q.review.level, q.review.why], ['challenge', 'it is hard to undo, and several approaches are credible.']);
  assert.deepEqual(q.research, {none: true, cited: []});
  const old = (line, level, legacy) => { const o = parsePlan(mutate(PLAN, NEW, line)).review; assert.deepEqual([o.level, o.legacy], [level, legacy], line); return o; };
  old('Independent review: yes', 'review', 'yes');
  assert.equal(old('Independent review: no: a one-line edit', 'check', 'no').why, 'a one-line edit');
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, NEW, 'Independent review: no: a one-line edit')), planCtx()), [], 'a plan with the old line still passes its check');
  for (const [depth, level] of [['verification', 'check'], ['focused', 'review'], ['deep', 'challenge'], ['adversarial', 'challenge']]) old(`Review: plan ${depth} · delivery verification`, level, 'depths');
});
test('planLevel: the level of a plan text; a plan that sets none reads as review', () => {
  assert.equal(planLevel(PLAN), 'review');
  for (const l of ['check', 'review', 'challenge']) assert.equal(planLevel(mutate(PLAN, NEW, `Review: ${l}\nWhy: x`)), l);
  assert.equal(planLevel(mutate(PLAN, NEW, 'Review: plan deep · delivery check\nWhy: x')), 'challenge');
  assert.equal(planLevel(mutate(PLAN, NEW, 'Independent review: no: small')), 'check');
  assert.equal(planLevel(mutate(PLAN, NEW + '\n', '')), 'review');
  assert.equal(planLevel(''), 'review');
});
test('the approved Meaning leaves out the Review and Why lines, so a level change does not move it', () => {
  const other = mutate(PLAN, NEW, 'Review: challenge\nWhy: the owner asked for more.');
  assert.notEqual(meaningOf(PLAN), meaningOf(other));
  assert.equal(approvedOf(PLAN), approvedOf(other));
  assert.deepEqual(protectedChanges(PLAN, other), []);
});
test('parsePlan on a finished plan in the old shape does not throw and finds its tasks', () => {
  const old = '# Plan: old\n\nItems: a\n\n## Meaning\n\n- **Shown to the owner:** s\n- **Measured by:**\n  - a · R · 1: z\n- **Independent review:** no: small\n- **Leaves out:** x.\n\n## Tasks\n\n### 1. T\n\n- **Realizes:** R\n- **Do:** thing\n- **Proof:** p\n- **Where:** here\n';
  const p = parsePlan(old);
  assert.deepEqual([p.name, p.items, p.tasks.map(t => t.n), p.shown.rows], ['old', ['a'], [1], []]);
  assert.ok(meaningOf(old).startsWith('Items: a') && meaningOf(old).includes('Leaves out'));
  assert.doesNotThrow(() => { protectedChanges(old, old); planShown(p); planNotes(p); });
});
test('checkPlan returns [] for the sound example', () => {
  assert.deepEqual(checkPlan(parsePlan(PLAN), planCtx()), []);
});
const ROW_A1 = '| item-a | Notes can be searched | A word finds a note | a test finds milk | owner |\n';
const PLAN_CASES = [
  ['no name', ['# Plan: search-notes', '# Plan:'], /no name/],
  ['no item', ['Items: item-a, item-b', 'Items:'], /names no item/],
  ['an item named twice', ['Items: item-a, item-b', 'Items: item-a, item-a'], /names item "item-a" twice/],
  ['an item that is missing', ['Items: item-a, item-b', 'Items: item-a, item-b, item-c'], /"item-c" is not found/],
  ['a missing Not included', ['## Not included\n\n- syncing.\n\n', ''], /"Not included" is missing or empty/],
  ['an empty Executive summary', ['- Notes can be searched with `find`.\n- Output is tidy.\n', ''], /"Executive summary" is missing or empty/],
  ['a missing Review line', [NEW + '\n', ''], /"Review" is missing or empty/],
  ['a placeholder in the Meaning', ['- syncing.', '- <what this change will not do>'], /"Not included" still holds/],
  ['a placeholder over a line break', ['- syncing.', '- <what this change\n  will not do>'], /"Not included" still holds/],
  ['a placeholder in Tests', ['Search · a missing file', '<behaviour>'], /Tests still holds/],
  ['a placeholder in Documentation', ['none, because no user-facing text changes.', 'none, because <file>'], /Documentation still holds/],
  ['a placeholder in a task', ['Where: here\n\n### 2.', 'Where: <a worker, or here: why>\n\n### 2.'], /task 1 still holds the placeholder/],
  ['a decision with no Why', ['- **Why:** it is enough.', '- **Why:**'], /Decisions: "How to search" has no Why/],
  ['a scenario with no row', [ROW_A1, ''], /item-a · Notes can be searched · scenario 1 "A word finds a note" has no row/],
  ['a row matching no scenario', [ROW_A1, ROW_A1 + '| item-a | Notes can be searched | 7 | x | proof |\n'], /"item-a · Notes can be searched · 7" matches no scenario/],
  ['a row with a name that is no scenario, naming the valid ones', [ROW_A1, ROW_A1 + '| item-a | Notes can be searched | Nothing like it | x | proof |\n'], /Nothing like it" matches no scenario of the items; the scenarios are:[^]*item-a · Notes can be searched · 2 \(No note matches\)/],
  ['a row for the wrong requirement', ['| item-b | Notes print tidily |', '| item-b | Notes print neatly |'], /matches no scenario/],
  ['a row with three cells', [ROW_A1, ROW_A1 + '| item-a | Notes can be searched | x |\n'], /has not five cells/],
  ['a row with nothing to see', ['| a test finds milk | owner |', '|  | owner |'], /says nothing in "What the owner will see"/],
  ['a row with an empty Confirmed by', ['| a test finds milk | owner |', '| a test finds milk |  |'], /needs "owner" or "proof" in Confirmed by/],
  ['an old four-cell row', ['| a test finds milk | owner |', '| a test finds milk |'], /needs "owner" or "proof" in Confirmed by/],
  ['a Confirmed by that is neither', ['| a test finds milk | owner |', '| a test finds milk | agent |'], /needs "owner" or "proof" in Confirmed by \(it says "agent"\)/],
  ['a Review level that is no level', ['Review: review', 'Review: thorough'], /the level is "thorough"/],
  ['no Simpler alternatives', ['- Reading the file by hand: slower, and no better.\n', ''], /Simpler alternatives considered: holds no bullet|"Simpler alternatives considered" is missing/],
  ['four Simpler alternatives', ['- Reading the file by hand: slower, and no better.\n', '- a\n- b\n- c\n- d\n'], /holds 4 bullets/],
  ['a missing Risks and assumptions', ['## Risks and assumptions\n\n- Assumes: the notes file stays small (checked: read the sample)\n- Risk: a long file is slow to search → the search stops at the first match\n\n', ''], /"Risks and assumptions" is missing or empty/],
  ['an Assumes with no check', ['(checked: read the sample)', ''], /does not end with "\(checked: <how>\)" or "\(not checked\)"/],
  ['a Risk with no limit', [' → the search stops at the first match', ''], /has no "→ <what limits the damage>"/],
  ['a Risk bullet of neither kind', ['- Risk: a long file', '- Worry: a long file'], /starts with neither "Assumes:" nor "Risk:"/],
  ['a Review with no Why', ["\nWhy: a sample plan, reviewed in the test's own context", ''], /the Why line is missing/],
  ['an old Independent review that is neither', [NEW, 'Independent review: maybe'], /neither "yes" nor "no"/],
  ['an old Independent review no without a reason', [NEW, 'Independent review: no'], /"no" needs the reason/],
  ['Research that is neither', ['#1 the file format.', 'a lot'], /neither "none" nor any/],
  ['Research out of range', ['#1 the file', '#5 the file'], /#5 is not an entry/],
  ['Tests missing', ['### Tests\n\n- Search · a missing file · cheapest at unit level · task 1\n\n', ''], /Tests: not filled/],
  ['Tests with no bullet', ['- Search · a missing file · cheapest at unit level · task 1', 'Some words only.'], /Tests: not filled/],
  ['Documentation none without a reason', ['none, because no user-facing text changes.', 'none'], /Documentation: "none" has no reason/],
  ['no task', [PLAN.slice(PLAN.indexOf('### 1. Add search')), ''], /no task/],
  ['a repeated task number', ['### 2. Tidy', '### 1. Tidy'], /number 1 is used twice/],
  ['task numbers that skip', ['### 2. Tidy', '### 3. Tidy'], /must run 1, 2, 3/],
  ['an empty Realizes', ['Realizes: Notes can be searched', 'Realizes:'], /task 1: Realizes is empty/],
  ['an empty Proof', ['Proof: the tests pass', 'Proof:'], /task 1: Proof is empty/],
  ['an empty Where', ['Where: here\n\n### 2.', 'Where:\n\n### 2.'], /task 1: Where is empty/],
  ['a task with no step', ['- 1.1 `govkit/bin/lib/plan.mjs`: the find command exists\n- 1.2 (no file): the command is tried by hand\n', ''], /task 1: no step/],
  ['a step with no file', ['- 1.1 `govkit/bin/lib/plan.mjs`: the find command exists', '- 1.1 the find command exists'], /step 1\.1 names no file/],
  ['a step numbered wrong', ['- 1.2 (no file)', '- 1.3 (no file)'], /step 1\.3 should be numbered 1\.2/],
  ['a step that says nothing', ['- 1.2 (no file): the command is tried by hand', '- 1.2 (no file):'], /step 1\.2 does not say what becomes true/],
  ['a Realizes that names nothing', ['Realizes: Notes can be searched', 'Realizes: something unrelated'], /Realizes names "something unrelated", which is not a requirement of the items; copy exactly, separated by semicolons: Notes can be searched; /],
];
for (const [name, [from, to], re] of PLAN_CASES) {
  test(`checkPlan reports ${name}`, () => {
    const out = checkPlan(parsePlan(mutate(PLAN, from, to)), planCtx());
    assert.ok(out.some(x => re.test(x)), out.join('|'));
  });
}
test('checkPlan: a row may name its scenario by its name or its number, exactly', () => {
  const named = mutate(PLAN, '| item-a | Notes can be searched | 2 | a test finds nothing |', '| item-a | Notes can be searched | No note matches | a test finds nothing |');
  assert.deepEqual(checkPlan(parsePlan(named), planCtx()), []);
  const p = parsePlan(named), sc = scenariosOf({'item-a': itemA()}, ['item-a']);
  assert.equal(shownFor(p.shown.rows, sc[1]).text, 'a test finds nothing');
  assert.equal(shownFor(p.shown.rows, sc[0]).text, 'a test finds milk');
});
test('checkPlan: a Realizes may name a requirement of the items exactly, or the Executive summary; another case is a miss', () => {
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, 'Realizes: Decisions', 'Realizes: Notes print tidily')), planCtx()), []);
  assert.match(checkPlan(parsePlan(mutate(PLAN, 'Realizes: Decisions', 'Realizes: NOTES PRINT TIDILY')), planCtx()).join('\n'), /Realizes names "NOTES PRINT TIDILY"/);
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, 'Realizes: Decisions', 'Realizes: Executive summary')), planCtx()), []);
});
test('checkPlan: a step may name a file in backticks, bare, with new:, or with a line', () => {
  for (const step of ['`new: a/b.mjs`', 'new: a/b.mjs', 'a/b.mjs', '`a/b.mjs` (the parser)']) {
    const p = parsePlan(mutate(PLAN, '- 2.1 `new: tests/x.test.mjs`: output', `- 2.1 ${step}: output`));
    assert.equal(p.tasks[1].steps[0].file, 'a/b.mjs', step);
    assert.deepEqual(checkPlan(p, planCtx()), [], step);
  }
});
test('checkPlan: ordinary angle brackets are not placeholders; with no list nothing is checked', () => {
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, 'it is enough.', 'a < b and Map<string, number>')), planCtx()), []);
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, 'it is enough.', '<the cost>')), planCtx({placeholders: undefined})), []);
});
const HERE = 'a task is done here: a fresh session reviews the delivery, or the owner says the planner may review it';
test('planNotes: an unchecked assumption with level check is a note; at review it is not', () => {
  const unchecked = mutate(PLAN, '(checked: read the sample)', '(not checked)'), note = 'an unchecked assumption with level check: consider review';
  assert.deepEqual(planNotes(parsePlan(mutate(unchecked, NEW, 'Review: check\nWhy: x'))), [HERE, note]);
  assert.deepEqual(planNotes(parsePlan(unchecked)), [HERE]);
  assert.deepEqual(planNotes(parsePlan(mutate(PLAN, NEW, 'Review: check\nWhy: x'))), [HERE]);
});
test('inLevel: a step belongs to its level and the ones above it; a step with no level to all', () => {
  const at = l => ['read-plan', 'check-tasks', 'review-risks', 'challenge-alternatives', 'level-right'].filter(s => inLevel(s, l));
  assert.deepEqual(at('check'), ['read-plan', 'check-tasks', 'level-right']);
  assert.deepEqual(at('review'), ['read-plan', 'check-tasks', 'review-risks', 'level-right']);
  assert.equal(at('challenge').length, 5);
});
test('parseItem reads the stable fields; an older item with the retired headings still parses and shows without them', () => {
  const it = itemA();
  assert.equal(it.see, '- A note added yesterday is still listed today.');
  const oldText = ITEM_A.replace('## Why\n', '## Contributes to\n- notes: x.\n- Objective: owner experience.\n\n## Why\n').replace('## Not included\n', '## Why this is the least\nsmaller.\n\n## Not included\n');
  const old = parseItem(oldText);
  assert.deepEqual([old.why, old.see, old.capabilities.length], [it.why, it.see, 2]);
  assert.ok(old.sections.includes('Contributes to') && old.sections.includes('Why this is the least'), 'the old headings are still readable');
  const shown = intentShown({items: [{id: 'item-a', title: old.title, capabilities: old.capabilities.map(c => c.name), dependsOn: old.dependsOn, why: old.why, whatChanges: old.whatChanges, see: old.see, notIncluded: old.notIncluded}]});
  assert.ok(shown.includes('**You will see**') && !shown.includes('Contributes to') && !shown.includes('Why this is the least'), shown);
});
test('checkItem: You will see is required; retired headings are neither required nor validated', () => {
  const has = (out, re) => assert.ok(out.some(x => re.test(x)), out.join('|'));
  has(checkItem(parseItem(mutate(ITEM_A, '## You will see\n- A note added yesterday is still listed today.', '## You will see\n')), itemCtx()), /"## You will see" is missing/);
  const oldText = ITEM_A.replace('## Why\n', '## Contributes to\n- notes: x.\n\n## Why\n').replace('## Not included\n', '## Why this is the least\nsmaller.\n\n## Not included\n');
  assert.deepEqual(checkItem(parseItem(oldText), itemCtx()), []);
});
test('a Why over two sentences or 60 words is a note, not a refusal; a long title is a note', () => {
  const run = why => parseItem(mutate(ITEM_A, 'Notes are lost between runs\nand cannot be searched.', why));
  assert.deepEqual(checkItem(run('One. Two. Three.'), itemCtx()), []);
  assert.deepEqual(itemNotes(run('Notes are lost. They cannot be searched.'), 'item-a'), []);
  assert.ok(itemNotes(run('One. Two. Three.'), 'item-a').some(x => /the Why has 3 sentences and 3 words/.test(x)));
  assert.ok(itemNotes(run(Array(61).fill('word').join(' ') + '.'), 'item-a').some(x => /1 sentences and 61 words/.test(x)));
  const long = mutate(ITEM_A, '# Notes are kept and searched', '# ' + Array(13).fill('word').join(' '));
  assert.deepEqual(checkItem(parseItem(long), itemCtx()), []);
  assert.deepEqual(itemNotes(parseItem(long), 'item-a'), ['item "item-a": the title has 13 words; a plain outcome fits in 12 or fewer']);
  assert.deepEqual(itemNotes(itemA()), []);
});

test('planNotes: more than eight steps is a note, not a problem', () => {
  const steps = Array.from({length: 9}, (_, k) => `- 1.${k + 1} (no file): step ${k + 1}`).join('\n');
  const big = mutate(PLAN, '- 1.1 `govkit/bin/lib/plan.mjs`: the find command exists\n- 1.2 (no file): the command is tried by hand', steps);
  assert.deepEqual(checkPlan(parsePlan(big), planCtx()), []);
  assert.deepEqual(planNotes(parsePlan(big)), ['task 1 has 9 steps; consider splitting it into two tasks', HERE]);
  assert.deepEqual(planNotes(parsePlan(PLAN)), [HERE]);
});
test('planNotes: a task done here is one note; tasks handed to a worker give none', () => {
  assert.deepEqual(planNotes(parsePlan(PLAN.replace('Where: here\n\n### 2.', 'Where: a worker\n\n### 2.'))), [HERE]);
  assert.deepEqual(planNotes(parsePlan(PLAN.replaceAll('Where: here', 'Where: a worker'))), []);
});

// ---- the raw templates
test('the raw item template parses without throwing and reports placeholders', () => {
  const m = /```\n([\s\S]*?)\n```/.exec(read('items.md'));
  assert.ok(m, 'no fenced entry');
  const it = parseItem(m[1].slice(0, m[1].indexOf('\n## Record')));
  assert.deepEqual(it.sections.slice(0, 8), ['Why', 'What changes', 'You will see', 'Not included', 'Depends on', 'Priority', 'Capability: <name>', 'Follow-ups taken up']);
  assert.equal(it.capabilities.length, 1);
  const out = checkItem(it, {id: '<id>', requirementsOf: () => [], capabilities: ['notes'], placeholders: PH_ITEMS});
  assert.ok(out.some(x => /still holds the placeholder/.test(x)));
});
test('the raw plan template parses without throwing and checkPlan reports its placeholders', () => {
  const {intent, meaning, tasks} = changeTplParts();
  const p = parsePlan(`${intent}\n\n${meaning}\n\n${tasks}`);
  assert.ok(p.tasks.length >= 1);
  const out = checkPlan(p, {items: {}, researchCount: 0, placeholders: PH_PLAN});
  assert.ok(out.some(x => /still holds the placeholder/.test(x)));
  for (const label of ['Risk', 'Openness', 'Reach', 'Executive summary', 'Decisions', 'How each scenario is shown', 'Not included']) {
    assert.ok(out.some(x => x.includes(`Meaning: "${label}" still holds the placeholder`)), `no placeholder for ${label}`);
  }
});
test('meaningDraft: the Items line and one row for each scenario, the last two cells left as the template has them', () => {
  const {intent, meaning} = changeTplParts();
  const tpl = `${intent.slice(intent.indexOf('Items: <item id>'))}\n\n${meaning}`
    .replace(/^\|.*<scenario>.*\|[ \t]*$/m, '| <item id> | <requirement name> | <scenario name> | <what the owner will see> |  |');
  const out = meaningDraft(tpl, ['item-a', 'item-b'], scenariosOf({'item-a': itemA()}, ['item-a']));
  assert.ok(out.startsWith('Items: item-a, item-b\n'));
  assert.ok(out.includes('| item-a | Notes can be searched | A word finds a note | <what the owner will see> |  |\n| item-a | Notes can be searched | No note matches | <what the owner will see> |  |'));
  assert.ok(!out.includes('<scenario name>'));
});

const REF_PLAN = (task = {}) => `# Plan: x

Items: a
Review: check
Why: small

## Executive summary

- s

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| a | Notes can be searched | 1 | z | proof |

## Not included

- sync.

## Tasks

### 1. T

Realizes: ${task.realizes ?? 'Notes can be searched'}
${task.read === null ? '' : `Read: ${task.read ?? '`README.md`'}\n`}- 1.1 ${task.step ?? '`govkit/bin/lib/plan.mjs`'}: it changes
Proof: ${task.proof ?? 'run it'}
Where: here
`;
const REF_ITEMS = {a: {capabilities: [{name: 'notes', ops: [{op: 'add', name: 'Notes can be searched', scenarios: SC}]}]}};
const HAS = p => ['README.md', 'govkit/bin/lib/plan.mjs'].includes(p);

test('checkPlanRefs: a requirement no task names, a path not at HEAD, an entry not in the ledger and a missing Read line are each one line', () => {
  const run = task => checkPlanRefs(parsePlan(REF_PLAN(task)), {items: REF_ITEMS, has: HAS, entries: [1, 2]});
  assert.deepEqual(run({}), []);
  assert.deepEqual(run({realizes: 'Executive summary'}), ['Tasks: no task\'s Realizes line names the requirement "Notes can be searched" (item a)']);
  assert.equal(run({step: '`tests/govkit/nope.test.mjs`'}).length, 1);
  assert.match(run({step: '`tests/govkit/nope.test.mjs`'})[0], /^task 1: step 1\.1 names tests\/govkit\/nope\.test\.mjs, which is not in the repository at HEAD/);
  assert.deepEqual(run({step: '`new: tests/govkit/other.test.mjs`'}), []);
  assert.match(run({proof: 'run `tests/govkit/nope.test.mjs`'})[0], /^task 1: Proof names tests\/govkit\/nope\.test\.mjs, which is not in the repository at HEAD/);
  assert.deepEqual(run({proof: 'make `new: tests/x/y.mjs` as entry 2 says'}), []);
  assert.deepEqual(run({proof: 'as entry 7 and entry 9 say'}), ['task 1: cites entry 7, and the plan\'s ledger holds no such entry', 'task 1: cites entry 9, and the plan\'s ledger holds no such entry']);
  assert.deepEqual(run({read: null}), ['task 1: Read is empty; name the code, tests and texts read to write the task, each path in backticks, relative to the top folder']);
  assert.deepEqual(run({read: '`gone.md`'}).map(m => m.replace(/^task 1: /, '')), ['Read names gone.md, which is not in the repository at HEAD; write the path in backticks, relative to the top folder (`new: gone.md` if the task makes it)', 'Read names no file that exists at HEAD; write each path in backticks, relative to the top folder, as `dir/file.ext` (or `new: dir/file.ext` for a file the task makes)']);
  assert.equal(checkPlanRefs(parsePlan(REF_PLAN({realizes: 'x', proof: 'entry 8 `a/b.c`', read: null})), {items: REF_ITEMS, has: HAS, entries: []}).length, 4, 'all problems at once');
});

test('checkPlanRefs: a path a step marks new: is known to the whole task and to later tasks, so a Proof may name it plainly', () => {
  const run = task => checkPlanRefs(parsePlan(REF_PLAN(task)), {items: REF_ITEMS, has: HAS, entries: []});
  assert.deepEqual(run({step: '`new: tests/govkit/other.test.mjs`', proof: '`node --test tests/govkit/other.test.mjs` passes'}), []);
  assert.deepEqual(run({step: '`new: tests/govkit/other.test.mjs`', read: '`README.md` and `tests/govkit/other.test.mjs`'}), []);
  assert.match(run({step: '`tests/govkit/other.test.mjs`', proof: '`node --test tests/govkit/other.test.mjs` passes'})[0], /^task 1: step 1\.1 names tests\/govkit\/other\.test\.mjs, which is not in the repository/);
  const two = REF_PLAN({step: '`new: tests/govkit/other.test.mjs`'}) + '\n### 2. U\n\nRealizes: Notes can be searched\nRead: `README.md`\n- 2.1 `README.md`: it changes\nProof: `node --test tests/govkit/other.test.mjs` passes\nWhere: here\n';
  assert.deepEqual(checkPlanRefs(parsePlan(two), {items: REF_ITEMS, has: HAS, entries: []}), [], 'a later task names it plainly');
});
test('a trailing full stop after an Assumes line is accepted; an Item\'s Depends on takes the id with or without backticks', () => {
  assert.deepEqual(checkPlan(parsePlan(mutate(PLAN, '(checked: read the sample)', '(checked: read the sample).')), planCtx()), []);
  const deps = text => parseItem(ITEM_A.replace('## Depends on\nnone', `## Depends on\n${text}`)).dependsOn;
  assert.deepEqual(deps('- item-b: it builds on it\n- `item-c`: and on this'), ['item-b', 'item-c']);
  assert.deepEqual(deps('- Not an id: but a sentence'), []);
  assert.deepEqual(deps('item-b: it builds on it'), ['item-b']);
  assert.deepEqual(deps('none'), []);
});

test('approvedOf ignores Parts affected and Kit text proof edits, case-insensitively, while protected sections still move it', () => {
  const withListings = PLAN.replace('## Simpler alternatives considered', '## Parts affected\n\n- `govkit/bin/lib/`: the find command\n\n## Kit text proof\n\n| File | Change | Sentence | Place | Why |\n|---|---|---|---|---|\n| `govkit/cards/a.md` | add | One. | p | w |\n\n## Simpler alternatives considered');
  assert.equal(approvedOf(withListings), approvedOf(withListings.replace('- `govkit/bin/lib/`: the find command', '- `govkit/bin/lib/`: another description')));
  assert.equal(approvedOf(withListings), approvedOf(withListings.replace('| `govkit/cards/a.md` | add | One. | p | w |', '| `govkit/cards/a.md` | remove | Two. | q | z |')));
  assert.equal(approvedOf(withListings), approvedOf(withListings.replace('## Parts affected', '## PARTS AFFECTED').replace('## Kit text proof', '## kit text PROOF')));
  assert.notEqual(approvedOf(withListings), approvedOf(withListings.replace('- Notes can be searched with `find`.', '- Notes can be searched another way.')));
  const simple = '# Plan: simple\n\nItems: item-a\n\n## Parts affected\n\n- `a.js`: a file\n';
  assert.ok(approvedOf(simple).includes('Items: item-a'));
  assert.equal(approvedOf(simple), approvedOf(simple.replace('- `a.js`: a file', '- `b.js`: another file')));
});
test('revisedShown renders only changed protected sections and names the unchanged ones', () => {
  const was = PLAN;
  const now = mutate(PLAN, '- Notes can be searched with `find`.', '- Notes can be searched with `find` and `grep`.');
  const shown = revisedShown(was, now);
  assert.ok(shown.includes('#### Executive summary'));
  assert.ok(shown.includes('- Notes can be searched with `find` and `grep`.'));
  assert.ok(!shown.includes('- Notes can be searched with `find`.\n'));
  assert.ok(!shown.includes('- Reading the file by hand'), 'an unchanged section is not reprinted');
  assert.ok(!shown.includes('- syncing.'), 'an unchanged section is not reprinted');
  assert.ok(shown.includes('Unchanged protected sections:') && shown.includes('Simpler alternatives considered') && shown.includes('Not included'));
  assert.ok(!shown.includes('What changes where'), 'What changes where stays below the line');
  assert.ok(!shown.includes('Parts affected') && !shown.includes('Kit text proof'), 'implementation listings are not part of the delta');
});
test('revisedShown includes changed owner decisions, changed restricted actions and kit-size growth', () => {
  const was = PLAN.replace('## Decisions\n\n### How to search\n- **Choice:** plain grep over the file.', '## Decisions\n\n### How to search\n- **Ask:** Should search use plain grep?\n- **Choice:** plain grep over the file.');
  const now = was.replace('- **Choice:** plain grep over the file.', '- **Choice:** an index over the file.');
  const decided = revisedShown(was, now);
  assert.ok(decided.includes('### Decisions for you') && decided.includes('Should search use plain grep?') && decided.includes('an index over the file.'), decided);
  assert.ok(!decided.includes('- Notes can be searched with `find`.'), 'unchanged sections stay out');
  const acted = revisedShown(PLAN, PLAN.replace('## Simpler alternatives considered', '## Actions that need a yes\n\n- Push the branch.\n\n## Simpler alternatives considered'));
  assert.ok(acted.includes('#### Actions that need a yes') && acted.includes('- Push the branch.'), acted);
  const sizes = {files: [{file: 'govkit/cards/a.md', wordsBefore: 10, wordsAfter: 12, wordsChange: 2}], kit: {wordsBefore: 10, wordsAfter: 12, wordsChange: 2}, removed: []};
  const grown = revisedShown(PLAN, PLAN, {sizes});
  assert.ok(grown.includes('### What this does to the size of kit text') && grown.includes('govkit/cards/a.md'), grown);
  assert.ok(revisedShown(PLAN, PLAN).includes('No protected section changed.'));
});
test('protectedChanges: the Items line and the parts a wording change may not touch', () => {
  const a = REF_PLAN();
  assert.deepEqual(protectedChanges(a, a.replace('- s\n', '- a wording\n')), ['Executive summary']);
  assert.deepEqual(protectedChanges(a, a.replace('sync.', 'sync and sync.').replace('Items: a', 'Items: a, b')), ['Items', 'Not included']);
  assert.deepEqual(protectedChanges(a, a.replace('| z |', '| y |')), ['How each scenario is shown']);
  assert.deepEqual(protectedChanges(a, a.replace('| proof |', '| owner |')), ['How each scenario is shown']);
  assert.deepEqual(protectedChanges(a, a.replace('run it', 'run it twice')), []);
  assert.deepEqual(protectedChanges(a, a.replace('## Not included', '## Decisions\n\n### D\n- **Choice:** c\n\n## Not included')), []);
});
test('intentShown numbers the items and names what each depends on; a new capability is explained once, before them', () => {
  const item = (id, extra = {}) => ({id, title: `Title ${id}`, capabilities: ['tags'], dependsOn: [], why: `why ${id}`, whatChanges: `changes ${id}`, see: `- see ${id}`, notIncluded: `not ${id}`, ...extra});
  const shown = intentShown({items: [item('a'), item('b', {dependsOn: ['a', 'z']})], newCapabilities: [{name: 'tags', whatItIs: 'tags notes.'}, {name: 'notes', whatItIs: 'old'}], existing: ['notes'], next: 'Build a first.'});
  assert.ok(shown.startsWith('### New capability: tags\n\ntags notes.\n\n### Item 1 of 2: Title a\n\n- Capability: tags (new)\n- Depends on: nothing\n'), shown);
  assert.ok(shown.includes('- Depends on: nothing\n\n**Why**\n\nwhy a\n\n**What changes**\n\nchanges a\n\n**You will see**\n\n- see a\n\n**Not included**\n\nnot a'), shown);
  assert.ok(!shown.includes('Contributes to') && !shown.includes('Why this is the least'), 'the retired headings are not part of the ask');
  assert.ok(intentShown({items: [item('o', {see: ''})]}).includes('**What changes**'), 'an older item without You will see still shows its scope');
  assert.ok(shown.includes('### Item 2 of 2: Title b\n\n- Capability: tags (new)\n- Depends on: item 1, z\n') && shown.split('### New capability').length === 2, 'notes exists: not explained');
  assert.ok(shown.endsWith('### If you say yes\n\n- The wanted items are recorded, in this order: item 1, Title a (a); item 2, Title b (b).\n- New capability recorded: tags.\n\nRecommended next step: Build a first.'), shown);
});
test('planShown and meaningOf: what the owner is put, and the span the approval covers', () => {
  const p = parsePlan(PLAN), shown = planShown(p);
  assert.ok(shown.startsWith('### How it will be built\n\n- Notes can be searched') && !shown.includes('Executive summary') && !shown.includes('Review:'));
  assert.ok(!shown.includes('### What changes where') && shown.includes("\nHow it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: a sample plan, reviewed in the test's own context"));
  assert.ok(shown.includes('### Simpler alternatives considered\n\n- Reading the file by hand') && shown.includes('### Risks and assumptions\n\n- Assumes: the notes file stays small (checked: read the sample)') && shown.includes('### Not included\n\n- syncing.') && shown.indexOf('### Simpler') < shown.indexOf('### Not included') && shown.indexOf('### Not included') < shown.indexOf('### Risks') && shown.indexOf('### Risks') < shown.indexOf('How it is reviewed'));
  assert.ok(shown.endsWith(`### If you say yes\n\n- The plan's tasks are written next, then reviewed, then built.\n- ${ACTIONS_ONLY}\n\n${CHOICE_BEYOND}`), shown);
  assert.ok(!planShown(parsePlan(REF_PLAN())).includes('What changes where'));
  const m = meaningOf(PLAN);
  assert.ok(m.startsWith('Items: item-a, item-b\nReview: review') && m.endsWith('- #1 the file format.') && !m.includes('## Tasks'));
  assert.equal(meaningOf('no items here'), null);
  assert.ok(planPart(PLAN, 'Tasks').startsWith('## Tasks') && planPart(PLAN, 'Nope') === null);
});
test('renumberSteps puts the steps of each task in order and says which', () => {
  const text = '## Tasks\n\n### 1. One\n- 1.1 a\n- 1.3 b\n\n### 2. Two\n- 2.1 c\n';
  const r = renumberSteps(text);
  assert.match(r.text, /- 1\.1 a\n- 1\.2 b/);
  assert.deepEqual(r.notes, ['task 1: steps 1.1, 1.3 renumbered 1.1, 1.2']);
  assert.deepEqual(renumberSteps(r.text).notes, []);
});

// ---- the three ratings, and the one function that says what follows
const RATED = "Risk: low: nothing is published\nOpenness: low: one clear way\nReach: low: one file";
const PARTS = '## Parts affected\n\n- `govkit/bin/lib/`: the find command · used by: the shell\n- `new: tests/x.test.mjs`: a print test · used by: the check\n- Evidence read: none bears on this work\n\n';
// A plan with ratings is built by a worker: on the simple path a task kept `here` is refused.
const CHOICE = (begin, hold) => `### Your choice\n\n1. Approve and begin (recommended): ${begin}\n2. Approve and hold: your yes is recorded and ${hold} until you say to go ahead.\n3. Revise: nothing is recorded; tell me what to change.\n4. Withdraw: the change is dropped and nothing is recorded.\n\nSay yes to approve and begin.`;
const CHOICE_SIMPLE = CHOICE("a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.", 'nothing is built');
const CHOICE_BEYOND = CHOICE("the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.", 'the tasks are written and reviewed, and then nothing is built');
const ACTIONS = '## Actions that need a yes\n\n- none, because nothing here needs one.\n\n';
const rated = (r = RATED) => mutate(mutate(PLAN, NEW, r), '## What changes where', PARTS + ACTIONS + '## What changes where').replaceAll('Where: here', 'Where: a worker');
test('parsePlan: the three rating lines with their reasons and the first-guess mark, and the Path line', () => {
  const q = parsePlan(rated('Risk: High (first guess): it is hard to undo,\n  and reaches others\nOpenness: middle · two ways are credible\nReach: low: one file\nPath: simple: the owner said "just do it"'));
  assert.deepEqual([q.ratings.present, q.ratings.risk.rating, q.ratings.risk.guess, q.ratings.risk.reason], [true, 'high', true, 'it is hard to undo, and reaches others']);
  assert.deepEqual([q.ratings.openness.rating, q.ratings.openness.guess, q.ratings.openness.reason, q.ratings.reach.rating], ['middle', false, 'two ways are credible', 'low']);
  assert.deepEqual([q.ratings.path.simple, q.ratings.path.words], [true, 'the owner said "just do it"']);
  assert.equal(parsePlan(PLAN).ratings.present, false, 'a plan with a Review line has no ratings');
  assert.deepEqual(checkPlan(parsePlan(rated()), planCtx()), []);
});
const RATING_CASES = [
  ['a missing Risk line', [RATED, 'Openness: low: one clear way\nReach: low: one file'], /Risk: the line is missing/],
  ['a missing Reach line', [RATED, 'Risk: low: nothing is published\nOpenness: low: one clear way'], /Reach: the line is missing/],
  ['a rating that is no rating', [RATED, RATED.replace('Risk: low', 'Risk: tiny')], /Risk: the rating is "tiny"/],
  ['a rating with no reason', [RATED, RATED.replace('Openness: low: one clear way', 'Openness: low')], /Openness: the reason is missing/],
  ['both ratings and a Review line', [RATED, RATED + '\nReview: check'], /both ratings and a "Review:" line/],
  ['a Path line that is not simple', [RATED, RATED + '\nPath: quick'], /Path: "quick" is not "simple"/],
  ['a Path line without the owner\'s words', [RATED, RATED + '\nPath: simple'], /Path: the owner's words are missing/],
  ['a placeholder in a rating', [RATED, RATED.replace('one file', '<why>')], /"Reach" still holds the placeholder/],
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
test('checkPlan: Research relied on cannot cite a question entry, answered or not; a report or a note passes', () => {
  const cite = research => checkPlan(parsePlan(rated()), planCtx({research})).filter(m => /Research relied on/.test(m));
  const some = [{entry: 1, kind: 'question', answered: false}, {entry: 2, kind: 'report', answered: false}];
  assert.ok(cite(some).some(m => /#1 is a question no report answers yet/.test(m)), 'unanswered question');
  assert.ok(cite([{entry: 1, kind: 'question', answered: true}, {entry: 2, kind: 'report'}]).some(m => /#1 is a question that a report answers/.test(m)), 'answered question');
  assert.deepEqual(cite([{entry: 1, kind: 'report'}, {entry: 2, kind: 'question'}]), [], 'a report');
  assert.deepEqual(cite([{entry: 1, kind: 'note'}, {entry: 2, kind: 'question'}]), [], 'a note');
});
test('checkPlan for the ask names a rating still marked as a first guess; otherwise it is accepted', () => {
  const guess = parsePlan(rated(RATED.replace('Risk: low:', 'Risk: low (first guess):')));
  assert.deepEqual(checkPlan(guess, planCtx()), []);
  assert.ok(checkPlan(guess, {...planCtx(), forAsk: true}).some(m => /Risk: still marked as a first guess/.test(m)));
  assert.deepEqual(checkPlan(parsePlan(rated()), {...planCtx(), forAsk: true}), []);
  assert.deepEqual(checkPlan(parsePlan(PLAN), {...planCtx(), forAsk: true}), [], 'a plan with a Review line is checked as today');
  assert.ok(!checkPlan(parsePlan(rated()), planCtx()).some(m => /"Review"/.test(m)), 'a plan with ratings needs no Review line');
});
test('checkPlan: a plan on the simple path refuses a task whose Where line is here; a plan beyond it, a raised plan and a Review line do not', () => {
  const here = text => text.replace('Where: a worker\n\n### 2.', 'Where: here\n\n### 2.'), say = out => out.filter(m => /Where is "here"/.test(m));
  const simple = parsePlan(here(rated()));
  assert.deepEqual(say(checkPlan(simple, planCtx())), ['task 1: Where is "here"; simple work is built by a worker the owner can see, so write "Where: a worker"']);
  assert.deepEqual(say(checkPlan(parsePlan(here(rated(RATED.replace('Reach: low', 'Reach: high')))), planCtx())), [], 'beyond the simple path');
  assert.deepEqual(say(checkPlan(simple, {...planCtx(), raised: true})), [], 'a plan raised off the simple path since it was written');
  assert.deepEqual(say(checkPlan(parsePlan(PLAN), planCtx())), [], 'a plan with a Review line');
});
test('the approved Meaning leaves out the rating and Path lines, with their indented lines, so a rating change does not move it', () => {
  const other = rated('Risk: high: owner raised it,\n  over two lines\nOpenness: middle: x\nReach: middle: y\nPath: simple: ok');
  assert.notEqual(meaningOf(rated()), meaningOf(other));
  assert.equal(approvedOf(rated()), approvedOf(other));
  assert.deepEqual(protectedChanges(rated(), other), []);
  assert.ok(withoutLevel(other).includes('Items: item-a, item-b\n\n## Executive summary'));
});
test('the raw plan template holds the three rating lines and no Review or Why line', () => {
  const {intent, meaning} = changeTplParts(), m = `${intent}\n\n${meaning}`;
  assert.ok(/^Risk: <[^\n]*\nOpenness: <[^\n]*\nReach: <[^\n]*\n/m.test(m) && !/^(Review|Why):/m.test(m.slice(0, m.indexOf('## Executive summary'))));
});
test('follows: the path, the plan review and its level, research, the delivery check, the After your yes line and the conditions, for all 27 ratings', () => {
  const R = ['low', 'middle', 'high'], order = {low: 0, middle: 1, high: 2};
  for (const risk of R) for (const openness of R) for (const reach of R) {
    const f = follows({risk, openness, reach}), say = `${risk}/${openness}/${reach}`, simple = risk === 'low' && openness === 'low' && reach !== 'high', open = openness !== 'low';
    assert.deepEqual([f.rated, f.path], [true, simple ? 'simple' : 'beyond'], say);
    assert.deepEqual(f.planReview, risk === 'low' && openness === 'low' && reach === 'low' ? {due: false, level: null} : {due: true, level: open ? 'challenge' : 'review'}, say);
    assert.equal(f.research, ['repository', 'practice', 'alternatives'][Math.min(order[openness], order[risk])], say);
    assert.equal(f.freshDelivery, risk === 'high', say);
    assert.deepEqual(f.holds, {simple, beyond: !simple, open, 'requirement-text': false, 'kit-text': false, 'in-place': false, 'ask-first': !simple && open, 'review-first': !simple && !open}, say);
    assert.deepEqual([f.way, f.inPlace, f.askFirst], [simple ? 'simple' : open ? 'ask-first' : 'review-first', false, simple ? null : open], say);
    assert.ok(f.afterYes.startsWith('After your yes: '), say);
    assert.equal(/merged and published/.test(f.afterYes), simple, say);
    assert.equal(/fresh reviewer/.test(f.afterYes), !simple, say);
    assert.equal(/by a fresh session/.test(f.afterYes), !simple && risk === 'high', say);
  }
});
test('follows: the owner\'s Path line makes any ratings simple; a missing or odd rating reads as high; requirement text is passed through', () => {
  const f = follows({risk: 'high', openness: 'high', reach: 'high', path: 'simple'});
  assert.deepEqual([f.path, f.planReview.due, f.holds.simple, f.holds.beyond, f.freshDelivery, f.research], ['simple', true, true, false, true, 'alternatives']);
  const odd = follows({risk: 'low', openness: 'low', reach: 'tiny'});
  assert.deepEqual([odd.path, odd.planReview.due], ['beyond', true]);
  assert.equal(follows({risk: 'low', openness: 'low'}).path, 'beyond');
  assert.equal(follows({risk: 'low', openness: 'low', reach: 'middle', requirementText: true}).holds['requirement-text'], true);
  const p = follows(parsePlan(rated(RATED + '\nPath: simple: ok').replace('Risk: low', 'Risk: high')));
  assert.deepEqual([p.path, p.planReview.due, p.freshDelivery], ['simple', true, true], 'a parsed plan is read the same way');
});
test('follows: the four ways, each with what follows a yes; done in place only when marked, all three low and no requirement text', () => {
  const low = {risk: 'low', openness: 'low', reach: 'low'};
  const place = follows({...low, inPlace: true});
  assert.deepEqual([place.way, place.path, place.inPlace, place.askFirst, place.planReview.due, place.holds['in-place'], place.holds.simple], ['in-place', 'simple', true, null, false, true, true]);
  assert.match(place.afterYes, /this session makes the edit.*files safe to edit in place.*report that shows the change/);
  assert.equal(follows({...low, path: 'in place: npm test'}).way, 'in-place', 'a path word says it too');
  for (const [why, input] of [['reach middle', {...low, reach: 'middle', inPlace: true}], ['requirement text', {...low, inPlace: true, requirementText: true}], ['not marked', low], ['the owner\'s simple word with high ratings', {risk: 'high', openness: 'high', reach: 'high', path: 'simple', inPlace: true}]])
    assert.deepEqual([follows(input).way, follows(input).inPlace], ['simple', false], why);
  const simple = follows(low);
  assert.match(simple.afterYes, /a planner writes the tasks.*merged and published.*not asked again/);
  const askFirst = follows({risk: 'low', openness: 'middle', reach: 'low'}), reviewFirst = follows({risk: 'middle', openness: 'low', reach: 'low'});
  assert.deepEqual([askFirst.way, askFirst.askFirst, askFirst.holds['ask-first'], askFirst.holds['review-first']], ['ask-first', true, true, false]);
  assert.deepEqual([reviewFirst.way, reviewFirst.askFirst, reviewFirst.holds['ask-first'], reviewFirst.holds['review-first']], ['review-first', false, false, true]);
  assert.match(reviewFirst.afterYes, /fresh reviewer reviews it; then you are asked once, on the reviewed plan, with what the review found\. Nothing is built before that yes/);
  assert.doesNotMatch(askFirst.afterYes, /asked once, on the reviewed plan/);
  const none = follows({});
  assert.deepEqual([none.way, none.inPlace, none.askFirst, none.holds['ask-first'], none.holds['in-place'], none.holds['review-first'], none.afterYes], ['ask-first', false, true, true, false, false, PLAN_YES], 'no ratings: asked first, as today');
  const parsed = follows(parsePlan(rated(RATED + '\nPath: in place: the read-me shows the new line')));
  assert.equal(parsed.way, 'in-place', 'a parsed plan with the in-place Path line');
  for (const c of ['in-place', 'ask-first', 'review-first']) assert.ok(CONDITIONS.includes(c), c);
});
test('parsePlan and checkPlan: the Path line can say "in place" with the look or command that will show the edit right', () => {
  const q = parsePlan(rated(RATED + '\nPath: in place: `node --test x.test.mjs` passes'));
  assert.deepEqual([q.ratings.path.inPlace, q.ratings.path.simple, q.ratings.path.check], [true, false, '`node --test x.test.mjs` passes']);
  assert.deepEqual(checkPlan(q, planCtx()), []);
  assert.ok(checkPlan(parsePlan(rated(RATED + '\nPath: in place')), planCtx()).some(m => /Path: the look or command that will show the edit right is missing/.test(m)));
  assert.deepEqual([parsePlan(rated(RATED + '\nPath: simple: ok')).ratings.path.inPlace, parsePlan(rated()).ratings.path.inPlace], [false, false]);
});
test('follows: a plan with a Review line and no ratings gives what its level means today', () => {
  for (const [line, level] of [['Review: check\nWhy: x', 'check'], ['Review: review\nWhy: x', 'review'], ['Review: challenge\nWhy: x', 'challenge'], ['Independent review: yes', 'review']]) {
    const f = follows(parsePlan(mutate(PLAN, NEW, line)));
    assert.deepEqual([f.rated, f.path, f.planReview, f.research, f.freshDelivery, f.holds.simple, f.holds.beyond, f.holds.open], [false, 'beyond', {due: true, level}, 'as-today', false, false, true, level === 'challenge'], line);
    assert.equal(f.afterYes, PLAN_YES);
  }
  assert.equal(follows(parsePlan(mutate(PLAN, NEW + '\n', ''))).planReview.level, 'review', 'a plan that sets none reads as review');
  assert.equal(follows({level: 'challenge'}).planReview.level, 'challenge');
});

test('checkPlan: a plan with ratings and no Parts affected is refused, naming it; a plan with a Review line needs none', () => {
  const none = mutate(rated(), PARTS, '');
  assert.ok(checkPlan(parsePlan(none), planCtx()).some(m => /Parts affected" is missing or empty/.test(m)));
  assert.deepEqual(checkPlan(parsePlan(PLAN), planCtx()), []);
  assert.deepEqual(parsePlan(rated()).affected.parts.map(p => [p.path, p.folder, p.isNew]), [['govkit/bin/lib', true, false], ['tests/x.test.mjs', false, true]]);
});
const RATED_REF = (step, parts = PARTS) => REF_PLAN({step}).replace('Review: check\nWhy: small', RATED).replace('## How each scenario is shown', parts + '## How each scenario is shown');
test('checkPlanRefs: a listed path must exist, and a step\'s file must lie inside a listed part; a new: file inside a listed folder is accepted', () => {
  const run = (step, parts) => checkPlanRefs(parsePlan(RATED_REF(step, parts)), {items: REF_ITEMS, has: HAS, entries: []});
  const has = p => HAS(p) || p === 'govkit/bin/lib';
  const ok = step => checkPlanRefs(parsePlan(RATED_REF(step)), {items: REF_ITEMS, has, entries: []});
  assert.deepEqual(ok('`govkit/bin/lib/plan.mjs`'), []);
  assert.deepEqual(ok('`new: govkit/bin/lib/fresh.mjs`'), [], 'a new file inside a listed folder');
  assert.deepEqual(ok('`new: tests/x.test.mjs`'), [], 'a new part listed as itself');
  assert.match(ok('`README.md`')[0], /^task 1: step 1\.1 names README\.md, which lies outside every part listed in Parts affected/);
  assert.match(ok('`new: govkit/other/fresh.mjs`')[0], /step 1\.1 names govkit\/other\/fresh\.mjs, which lies outside/);
  assert.ok(run('`govkit/bin/lib/plan.mjs`').some(m => /^Parts affected: no listed path exists at HEAD \(govkit\/bin\/lib, tests\/x\.test\.mjs\)/.test(m)), 'no listed path exists');
  assert.ok(run('`govkit/bin/lib/plan.mjs`', '## Parts affected\n\n- Evidence read: none\n\n').some(m => /^Parts affected: lists no path/.test(m)));
  assert.deepEqual(checkPlanRefs(parsePlan(REF_PLAN({})), {items: REF_ITEMS, has: HAS, entries: []}), [], 'a plan with a Review line needs no list');
});

test('checkPlan for a plan with ratings requires the sections it is given as due and no others; without them it asks for every section', () => {
  const full = parsePlan(rated()), bare = parsePlan(rated().replace(/## Decisions[\s\S]*?(?=## Risks and assumptions)/, ''));
  assert.deepEqual(checkPlan(full, planCtx({due: ['Executive summary', 'Parts affected', 'Decisions']})), []);
  assert.ok(checkPlan(bare, planCtx({due: ['Executive summary', 'Parts affected', 'Decisions']})).some(m => /"Decisions" is missing/.test(m)), 'a due section that is missing is named');
  assert.ok(!checkPlan(bare, planCtx({due: ['Executive summary', 'Parts affected']})).some(m => /"Decisions"/.test(m)), 'a section that is not due is not asked');
  assert.ok(checkPlan(bare, planCtx()).some(m => /"Decisions" is missing/.test(m)), 'with no list every section is asked');
  const justParts = parsePlan(`# Plan: search-notes\n\nItems: item-a\n${RATED}\n\n${PARTS}`);
  assert.deepEqual(checkPlan(justParts, planCtx({due: ['Parts affected']})).filter(m => /^Meaning:/.test(m)), [], 'a plan with only Parts affected holds all that is due');
  assert.ok(checkPlan(justParts, planCtx({due: []})).every(m => !/^Meaning:/.test(m)));
});
test('planShown for a plan with ratings shows them, a reason each and "After your yes" where a Review line shows how it is reviewed', () => {
  const shown = planShown(parsePlan(rated(RATED + '\nReach: low: one file'.slice(0, 0))));
  assert.ok(shown.includes('### The ratings\n\n- Risk: low: nothing is published\n- Openness: low: one clear way\n- Reach: low: one file\n\nAfter your yes: a planner writes the tasks and has them built by a worker'), shown);
  assert.ok(!shown.includes('How it is reviewed') && shown.endsWith(`### If you say yes\n\n- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.\n- ${ACTIONS_ONLY}\n\n${CHOICE_SIMPLE}`), shown);
  const beyond = planShown(parsePlan(rated(RATED.replace('Openness: low', 'Openness: middle'))));
  assert.ok(beyond.includes('After your yes: the plan\'s tasks are written, a fresh reviewer reviews it and looks for a better way') && beyond.endsWith(`- ${PLAN_YES}\n- ${ACTIONS_ONLY}\n\n${CHOICE_BEYOND}`), beyond);
  assert.ok(planShown(parsePlan(PLAN)).includes('How it is reviewed: ') && !planShown(parsePlan(PLAN)).includes('The ratings'), 'a Review line is shown as today');
});
// ---- the four texts the owner is asked on: what is wanted (which is the one ask of simple work), a plan, a plan with decisions that are the owner's, and a plan reviewed first
const LOOKED = (risk = 'low', openness = 'low', reach = 'low') => ({risk: {rating: risk, reason: 'r'}, openness: {rating: openness, reason: 'o'}, reach: {rating: reach, reason: 'x'}});
const wanted = (extra = {}) => { const item = parseItem(ITEM_A); return {id: 'item-a', title: item.title, capabilities: item.capabilities.map(c => c.name), dependsOn: [], why: item.why, whatChanges: item.whatChanges, notIncluded: item.notIncluded, capabilityOps: item.capabilities.map(c => ({name: c.name, ops: c.ops})), ...extra}; };
test('the ask about what is wanted ends with the way the item to begin on goes and when the owner is next asked or told, one text for each of the four ways', () => {
  const ask = (look, more = {}) => intentShown({items: [wanted()], next: 'Begin.', firstLook: look, ...more}), plain = wanted({capabilityOps: []});
  const ways = {simple: ask(LOOKED()), 'ask-first': ask(LOOKED('middle', 'middle')), 'review-first': ask(LOOKED('high')), 'in-place': intentShown({items: [plain], next: 'Begin.', firstLook: LOOKED(), inPlace: true})};
  for (const [way, shown] of Object.entries(ways)) assert.ok(shown.endsWith(`\n\nRecommended next step: Begin.\n\nHow it goes: ${WAY_SAID[way]}`), `${way}: ${shown.slice(-400)}`);
  assert.deepEqual([wayOfLook({firstLook: LOOKED(), items: [plain], inPlace: true}), wayOfLook({firstLook: LOOKED(), items: [wanted()], inPlace: true}), wayOfLook({firstLook: LOOKED('low', 'low', 'middle'), items: [plain], inPlace: true}), wayOfLook({items: [plain]}), wayOfLook({firstLook: {risk: {rating: 'low'}}, items: [plain]})],
    ['in-place', 'simple', 'simple', null, null], 'in place needs the mark, three low ratings and an item with no requirement text; no way without a whole first look');
  assert.match(WAY_SAID['in-place'], /This session makes the edit itself.*with no further ask.*next told when it is merged, in a report that shows the change/);
  assert.match(WAY_SAID.simple, /planned, built, checked, merged and published as the project's policy says, with no further ask, and reported.*next told when it is merged/);
  assert.match(WAY_SAID['ask-first'], /next asked on that plan, before its review, with the decisions that are yours first\. Nothing is built before that yes/);
  assert.match(WAY_SAID['review-first'], /a fresh reviewer reviews it\. You are next asked once, on the reviewed plan, with what the review found\. Nothing is built before that yes/);
  const two = intentShown({items: [wanted(), wanted({id: 'item-b'})], firstLook: LOOKED('high', 'high')});
  assert.ok(two.endsWith(`How item 1 goes, the one to begin on: ${WAY_SAID['ask-first']}`) && wayLine('nowhere') === '', two.slice(-300));
  assert.ok(!intentShown({items: [wanted()], next: 'Begin.'}).includes('How it goes'), 'no first look: no way is said');
  assert.ok(intentShown({items: [wanted()], firstLook: LOOKED('high', 'high', 'high'), way: 'simple'}).endsWith(`How it goes: ${WAY_SAID.simple}`), 'a caller that knows the way (the owner named the simple path) says it');
});
test('the ask for simple work is the ask about what is wanted: the item whole, the first-look ratings and the known actions, with no parts, no tasks and no plan', () => {
  const op = wanted().capabilityOps.flatMap(c => c.ops)[0], shown = intentShown({items: [wanted()], next: 'Begin.', firstLook: LOOKED(), actions: ['Push the branch `change/p1` · where: origin · why: the owner reads it there']});
  assert.ok(shown.startsWith('First look (a first guess): risk low, openness low, reach low.\n\n### Item 1 of 1: Notes are kept and searched\n'), shown);
  assert.ok(op && !shown.includes('Why this is the least') && !shown.includes('Contributes to') && shown.includes(`**Added requirement, in ${wanted().capabilityOps[0].name}**\n\n${op.raw.trim()}`) && shown.includes('**Not included**'), shown);
  assert.ok(shown.includes(`### Actions that need your yes\n\n1. Push the branch change/p1 · where: origin · why: the owner reads it there\n\n### If you say yes\n\n- The wanted item is recorded: item 1, Notes are kept and searched (item-a).\n- ${ACTIONS_ONLY}\n\nRecommended next step: Begin.\n\nHow it goes: as simple work.`), shown);
  for (const gone of ['### Parts affected', '### Tasks', '### How it will be built', '### Your choice', '### The ratings', 'Executive summary']) assert.ok(!shown.includes(gone), `${gone} is not in the ask for simple work`);
  assert.ok(intentShown({items: [wanted()], firstLook: LOOKED()}).includes(`### Actions that need your yes\n\n${NO_ACTIONS_KNOWN}\n\n### If you say yes`), 'no action known: one line says so');
  // only the item to begin on shows its requirement delta, and work beyond simple is asked with the concise item block only
  const second = intentShown({items: [wanted(), wanted({id: 'item-b'})], firstLook: LOOKED()}), atSecond = second.indexOf('### Item 2 of 2');
  assert.ok(second.indexOf('requirement, in ') > 0 && second.indexOf('requirement, in ') < atSecond, second);
  assert.ok(!second.slice(atSecond).includes('requirement, in '), 'the second item\'s requirement text is not printed');
  assert.ok(!second.includes('Why this is the least') && !second.includes('Contributes to'), second);
  const beyond = intentShown({items: [wanted()], next: 'Begin.', firstLook: LOOKED('middle')});
  assert.ok(!beyond.includes('Why this is the least') && !beyond.includes('Contributes to') && !beyond.includes('### Actions that need your yes') && !beyond.includes('requirement, in ') && !beyond.includes(ACTIONS_ONLY), beyond);
});
const ASKED = '- **Choice:** plain grep over the file.', WITH_ASK = (ask = 'Should search read `the notes file` each time?') => mutate(PLAN, ASKED, `- **Ask:** ${ask}\n${ASKED}`);
test('a decision may carry an "Ask" line: the ask on a plan prints those decisions first, each with its question, the choice recommended, the options rejected and the reason; a plan with none prints as before', () => {
  assert.ok(PLAN.includes(ASKED), 'the fixture holds the decision');
  const d = parsePlan(PLAN).decisions.find(x => x.title === 'How to search'), plan = parsePlan(WITH_ASK()), shown = planShown(plan);
  assert.deepEqual([parsePlan(PLAN).decisions.map(x => x.ask).join(''), decisionsShown(parsePlan(PLAN))], ['', []]);
  assert.ok(planShown(parsePlan(PLAN)).startsWith('### How it will be built\n\n') && !planShown(parsePlan(PLAN)).includes('Decisions for you'), 'no Ask line: as before');
  assert.ok(shown.startsWith(`### Decisions for you\n\nA yes to the plan takes the recommended choice of each; say which you want otherwise.\n\n**1. Should search read the notes file each time?**\n\n- Recommended: ${d.choice}\n- Other options, not recommended: ${d.rejected}\n- Why: ${d.why}\n\n### How it will be built\n\n`), shown);
  assert.equal(shown.slice(shown.indexOf('### How it will be built')), planShown(parsePlan(PLAN)), 'the rest of the ask is unchanged');
  assert.equal(shown.split('**1. ').length, 2, 'a decision with no Ask line stays in the plan');
  assert.deepEqual(checkPlan(plan, planCtx()), []);
  assert.deepEqual(checkPlan(parsePlan(WITH_ASK('')), planCtx()), ['Decisions: "How to search" has an empty Ask; write the question in the owner\'s words, or leave the line out']);
  assert.deepEqual([protectedChanges(PLAN, WITH_ASK()), protectedChanges(WITH_ASK(), WITH_ASK().replace('plain grep over the file.', 'an index.')), protectedChanges(WITH_ASK(), WITH_ASK()), protectedChanges(PLAN, PLAN.replace('plain grep over the file.', 'an index.'))], [[ASKED_LABEL], [ASKED_LABEL], [], []], 'a decision put to the owner is not changed as wording; one that was not may be, as before');
  const both = askShown({items: [wanted()], next: 'Begin.'}, plan);
  assert.ok(both.indexOf('### Item 1 of 1') < both.indexOf('### Decisions for you') && both.indexOf('### Decisions for you') < both.indexOf('### How it will be built') && both.split('### If you say yes').length === 2, 'asked with its item: the item, the decisions, then how it will be built');
});
test('the ask on a plan that was reviewed first is the ask on a plan, with what the review found and what was corrected before the choice; a yes sets the build going', () => {
  const plan = parsePlan(rated(RATED.replace('Risk: low', 'Risk: high'))), found = [
    {status: 'corrected', text: 'The plan leaves the index out · evidence: `plans/p1/plan.md`, task 2 · touches: tasks · why: task 2 now builds it'},
    {status: 'rejected', text: 'It is too large · evidence: the tasks · touches: meaning · why: the owner asked for all of it'}, {status: 'note', text: 'A step could be shorter · evidence: task 1'}];
  const shown = reviewedShown(plan, {findings: found}), block = reviewShown({findings: found});
  assert.equal(block, '### What the review found\n\nA fresh reviewer reviewed this plan before you were asked. It raised 2 points; what was done about each is below, and the plan above is the plan as it now stands.\n\n1. Found: The plan leaves the index out\n   Corrected: task 2 now builds it\n2. Found: It is too large\n   Not taken up: the owner asked for all of it\n\nIt also left one note for the build, which changes nothing you are asked to approve.');
  assert.ok(!/plan\.md|evidence:|touches:/.test(block), 'where the evidence lies stays in the ledger');
  assert.equal(reviewShown({findings: []}), '### What the review found\n\nA fresh reviewer reviewed this plan before you were asked. It found nothing to put right.');
  const order = ['### How it will be built', '### The ratings', '### What the review found', '### Actions that need your yes', '### If you say yes', '### Your choice'].map(h => shown.indexOf(h));
  assert.ok(order.every((at, i) => at >= 0 && (i === 0 || at > order[i - 1])), `the review comes after the plan and before the choice: ${order}`);
  assert.ok(shown.includes('After your yes: it is built and checked by a fresh session, and you are asked to accept it. The plan is written and was reviewed before this ask.') && !shown.includes(follows(plan).afterYes) && !shown.includes(PLAN_YES), shown);
  assert.ok(shown.endsWith(`### If you say yes\n\n- ${REVIEWED_YES}\n- ${ACTIONS_ONLY}\n\n### Your choice\n\n1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.\n2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.\n3. Revise: nothing is recorded; tell me what to change.\n4. Withdraw: the change is dropped, and its plan and its review with it.\n\nSay yes to approve and begin.`), shown);
  assert.equal(shown.replace(`${block}\n\n`, '').slice(0, shown.indexOf('After your yes: ')), planShown(plan).slice(0, planShown(plan).indexOf('After your yes: ')), 'up to what follows the yes it is the ask on a plan');
  assert.ok(reviewedShown(parsePlan(WITH_ASK()), {findings: []}).startsWith('### Decisions for you\n\n'), 'the decisions that are the owner\'s still come first');
});

test('checkPlan: the blocks of the tasks part that are due are read from the template\'s conditions, not from the path', () => {
  const KIT = join(import.meta.dirname, '..', '..', 'govkit'), strip = t => t.replace(/### Tests\n[\s\S]*?(?=### Documentation)/, '').replace(/### Documentation\n[\s\S]*?(?=### 1\.)/, '');
  const bare = parsePlan(strip(rated())), hasBlock = (plan, blocks) => checkPlan(plan, planCtx({blocks})).filter(m => /^(Tests|Documentation):/.test(m));
  assert.ok(!strip(rated()).includes('### Tests'), 'the fixture holds neither block');
  assert.deepEqual(dueBlocksOf(KIT, bare).filter(b => ['Tests', 'Documentation'].includes(b)), [], 'the template leaves both blocks out of simple work');
  assert.deepEqual(hasBlock(bare, dueBlocksOf(KIT, bare)), [], 'a simple plan with neither block passes');
  const beyond = parsePlan(strip(rated(RATED.replace('Risk: low', 'Risk: high'))));
  assert.deepEqual(dueBlocksOf(KIT, beyond).filter(b => ['Tests', 'Documentation'].includes(b)), ['Tests', 'Documentation']);
  assert.equal(hasBlock(beyond, dueBlocksOf(KIT, beyond)).length, 2, 'beyond the simple path both are asked');
  const dir = mkdtempSync(join(tmpdir(), 'kit-'));
  try {
    for (const d of ['cards', 'rules', 'records', 'preamble', 'config']) cpSync(join(KIT, d), join(dir, d), {recursive: true});
    const f = join(dir, 'records', 'change.md'), t = readFileSync(f, 'utf8');
    assert.ok(t.includes('### Tests\n> When: beyond\n'));
    writeFileSync(f, t.replace('### Tests\n> When: beyond\n', '### Tests\n').replace('### Documentation\n> When: beyond\n', '### Documentation\n> When: simple\n'));
    assert.deepEqual(dueBlocksOf(dir, bare).filter(b => ['Tests', 'Documentation'].includes(b)), ['Tests', 'Documentation'], 'a block with no condition and one due for simple work are both asked of a simple plan');
    assert.equal(hasBlock(bare, dueBlocksOf(dir, bare)).length, 2);
    assert.deepEqual(dueBlocksOf(dir, beyond).filter(b => ['Tests', 'Documentation'].includes(b)), ['Tests'], 'beyond the simple path only the block with no condition is asked');
    assert.deepEqual(hasBlock(beyond, dueBlocksOf(dir, beyond)).map(m => m.split(':')[0]), ['Tests']);
  } finally { rmSync(dir, {recursive: true, force: true}); }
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
  for (const legacy of ['normal-planner', 'strong-planner', 'normal-architect', 'strong-architect']) {
    assert.match(checkPlan(parsePlan(withLine(`Profile: ${legacy}: legacy`)), planCtx()).join('\n'), new RegExp(`task 1: the Profile line names "${legacy}", which is not a slot`));
  }
  assert.match(checkPlan(parsePlan(withLine('Profile: executor')), planCtx()).join('\n'), /task 1: the Profile line gives no reason/);
  assert.match(checkPlan(parsePlan(withLine('Profile: strong-executor')), planCtx()).join('\n'), /task 1: the Profile line gives no reason/);
});
test('task profiles exclude researcher while retaining worker and tier slots', () => {
  const check = profile => checkPlan(parsePlan(PLAN.replace('Where: here\n\n### 2.', `Where: here\nProfile: ${profile}: a reason\n\n### 2.`)), planCtx());
  assert.match(check('researcher').join('\n'), /Profile line names "researcher", which is not a slot/);
  for (const profile of ['executor', 'strong-executor', 'high.reviewer']) assert.deepEqual(check(profile), []);
  const atomic = checkPlan(parsePlan(atomicPlan({mechanical: 'eligible', profile: 'researcher: research', proof: '`node --test tests/govkit/plan.test.mjs` prints ok'})), planCtx());
  assert.ok(atomic.some(x => /eligible task is handed to a worker profile/.test(x)));
});
test('loop task hands refuse the researcher profile', () => {
  const hand = {run: 'run', task: 1, attempt: 1, profile: 'researcher'};
  assert.throws(() => loopIdentity(hand), /researcher.*not a slot/);
  for (const profile of ['executor', 'strong-executor', 'high.reviewer']) assert.equal(loopIdentity({...hand, profile}).profile, profile);
});
const TWO_ACTIONS = '## Actions that need a yes\n\n- Push the branch `change/p1` to the remote, to share it · where: origin · why: the owner reads it there\n- Delete the scratch folder `tmp/` · where: the worktree · why: the build leaves it behind\n\n';
test('actions: a plan with ratings and no section is refused for the ask and passes otherwise; a plan with a Review line is not refused', () => {
  const without = parsePlan(rated().replace(ACTIONS, ''));
  assert.deepEqual(checkPlan(without, planCtx()), [], 'not asked before the ask');
  assert.deepEqual(checkPlan(without, {...planCtx(), forAsk: true}), ['Meaning: "Actions that need a yes" is missing or empty']);
  assert.deepEqual(checkPlan(parsePlan(rated()), {...planCtx(), forAsk: true}), [], 'none, with a reason, is a section');
  assert.deepEqual(checkPlan(parsePlan(PLAN), {...planCtx(), forAsk: true}), [], 'a plan opened before the section is read as none');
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
test('actions: protectedChanges names the section when it changes', () => {
  assert.deepEqual(protectedChanges(rated(), rated().replace(ACTIONS, TWO_ACTIONS)), ['Actions that need a yes']);
  assert.deepEqual(protectedChanges(rated(), rated().replace('nothing here needs one', 'nothing here needs one at all')), ['Actions that need a yes']);
  assert.deepEqual(protectedChanges(rated(), rated()), []);
});
test('actions: the asks show the numbered block (or one line saying none) before "If you say yes", then the choice', () => {
  const two = planShown(parsePlan(rated(RATED.replace('Openness: low', 'Openness: middle')).replace(ACTIONS, TWO_ACTIONS)));
  assert.ok(two.includes('### Actions that need your yes\n\n1. Push the branch change/p1 to the remote, to share it · where: origin · why: the owner reads it there\n2. Delete the scratch folder tmp/ · where: the worktree · why: the build leaves it behind\n\n### If you say yes'), two);
  assert.ok(two.indexOf('### Actions that need your yes') < two.indexOf('### If you say yes') && two.indexOf('### If you say yes') < two.indexOf('### Your choice') && two.endsWith('Say yes to approve and begin.'), two);
  const none = planShown(parsePlan(rated()));
  assert.ok(none.includes(`### Actions that need your yes\n\n${NO_ACTIONS}\n\n### If you say yes`), none);
});

test('the evidence summary made from a task title with angle brackets holds none, and is not read as a placeholder', () => {
  const made = taskSummary(2, 'Add <b>search</b> for <notes>');
  assert.ok(!/[<>]/.test(made), made);
  assert.ok(made.startsWith('task 2: '));
  assert.equal(placeholderIn(made, PH_PLAN), null);
  assert.equal(taskSummary(1, 'Plain title'), 'task 1: Plain title');
});

// ---- the proof of kit text: due only where the project keeps a size list
const draftedIn = withList => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}}});
  if (withList) { mkdirSync(join(repo, 'govkit'), {recursive: true}); writeFileSync(join(repo, 'govkit', 'text-limits.txt'), 'file cards/a.md 1\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'size list'); }
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1', ['risk', 'middle', 'openness', 'middle', 'reach', 'low']);
  return readFileSync(draftPlan(ctx(repo), {name: 'p1', items: 'alpha'}).path, 'utf8');
});
test('kit text proof: a plan drafted where the project keeps a size list holds the section with its table; one drafted where it does not, does not', () => {
  const kept = draftedIn(true), none = draftedIn(false);
  assert.match(kept, /^## Kit text proof\n/m);
  assert.match(kept, /\| File \| Change \| Sentence \| Place \| Why \|/);
  assert.ok(kept.indexOf('## What changes where') < kept.indexOf('## Kit text proof') && kept.indexOf('## Kit text proof') < kept.indexOf('## Research relied on'));
  assert.doesNotMatch(none, /Kit text proof/);
});
test('kit text proof: the sections due for a plan hold it only when the flag is given, and a plan with no flag is not asked for it', () => {
  const p = parsePlan(rated());
  assert.ok(dueOf(dirnameKit, p, true).includes('Kit text proof'));
  assert.ok(!dueOf(dirnameKit, p).includes('Kit text proof') && !dueOf(dirnameKit, p, false).includes('Kit text proof'));
});
test('kit text proof: the parsed plan holds its rows, and "not applicable"', () => {
  const t = rated().replace('## Simpler alternatives considered', '## Kit text proof\n\n| File | Change | Sentence | Place | Why |\n|---|---|---|---|---|\n| `govkit/cards/a.md` | Remove | One \\| two. | none | gone |\n| x | add |\n\n## Simpler alternatives considered');
  const k = parsePlan(t).kitProof;
  assert.deepEqual(k.rows.map(r => [r.file, r.change, r.sentence]), [['govkit/cards/a.md', 'remove', 'One \\| two.']]);
  assert.equal(k.bad.length, 1);
  const na = parsePlan(rated().replace('## Simpler alternatives considered', '## Kit text proof\n\nnot applicable: no kit text changes\n\n## Simpler alternatives considered')).kitProof;
  assert.ok(na.notApplicable && !na.rows.length);
  assert.ok(!parsePlan(rated()).kitProof.present);
});

// ---- the plan check refuses a kit-text plan with no proof, and the ask shows the growth
const CARD = 'govkit/cards/planning.md', CARD_TEXT = 'Keep this sentence.\n> Remove this\n> wrapped sentence now.\nEnd.\n';
const ROW = (file, change, sentence) => `| \`${file}\` | ${change} | ${sentence} | none | because |`;
const PROOF = (...rows) => `## Kit text proof\n\n| File | Change | Sentence | Place | Why |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n`;
// The plan with a step on a card, and the proof section given (or none).
const kitPlan = (proof = '', file = CARD, parts = null) => {
  let t = rated().replace('`govkit/bin/lib/plan.mjs`: the find command exists', `\`${file}\`: the find command exists`);
  if (parts) t = t.replace('- `govkit/bin/lib/`:', `- \`${parts}\`: the cards · used by: the sessions\n- \`govkit/bin/lib/\`:`);
  return proof ? t.replace('## Simpler alternatives considered', `${proof}## Simpler alternatives considered`) : t;
};
const kitOf = (rows, texts = {[CARD]: CARD_TEXT}) => ({isText: isKitText, isFolder: isKitTextFolder, sizes: proofSizes(rows, texts)});
const checkKit = text => { const p = parsePlan(text); return checkPlan(p, {...planCtx(), kit: kitOf(p.kitProof.rows)}); };
test('kit text proof: a plan that names kit text with no proof, or "not applicable", is refused naming the file', () => {
  assert.ok(checkKit(kitPlan()).some(m => /^Kit text proof: .*govkit\/cards\/planning\.md.* missing/.test(m)), checkKit(kitPlan()).join('\n'));
  const na = checkKit(kitPlan('## Kit text proof\n\nnot applicable: no kit text changes\n\n'));
  assert.ok(na.some(m => /^Kit text proof: .*govkit\/cards\/planning\.md.*"not applicable"/.test(m)), na.join('\n'));
  assert.deepEqual(checkKit(kitPlan('## Kit text proof\n\nnot applicable: no kit text changes\n\n', 'govkit/bin/lib/plan.mjs')), [], 'a plan that names no kit text may say so');
});
test('kit text proof: a kit text file the plan names with no row is refused, and a folder part needs a row on a file inside it', () => {
  const other = checkKit(kitPlan(PROOF(ROW('govkit/rules/a.md', 'add', 'New.'))));
  assert.ok(other.includes(`Kit text proof: ${CARD} is named and has no row`), other.join('\n'));
  const folder = kitPlan(PROOF(ROW('govkit/rules/a.md', 'add', 'New.'), ROW(CARD, 'add', 'More.')), CARD, 'govkit/cards/');
  assert.deepEqual(checkKit(folder), []);
  const bare = kitPlan(PROOF(ROW('govkit/rules/a.md', 'add', 'New.')), 'govkit/bin/lib/plan.mjs', 'govkit/');
  assert.deepEqual(checkKit(bare), [], 'govkit/ is satisfied by a row on a file inside it');
  assert.ok(checkKit(kitPlan(PROOF(ROW('govkit/docs/a.md', 'add', 'New.')), 'govkit/bin/lib/plan.mjs', 'govkit/')).some(m => /part govkit\/ names kit text, so a row is needed/.test(m)));
});
test('kit text proof: a row on a file that is not kit text, or a remove row not found in its file, is refused', () => {
  const notText = checkKit(kitPlan(PROOF(ROW(CARD, 'add', 'More.'), ROW('govkit/bin/lib/plan.mjs', 'add', 'x'))));
  assert.deepEqual(notText, ['Kit text proof: the row for govkit/bin/lib/plan.mjs names a file that is not kit text']);
  const gone = checkKit(kitPlan(PROOF(ROW(CARD, 'remove', 'Not in the card.'))));
  assert.deepEqual(gone, [`Kit text proof: the remove row for ${CARD} ("Not in the card.") is not found in the file on the default branch`]);
});
test('kit text proof: a plan with a row for each file, its remove rows found, passes; without a kit given the proof is not checked', () => {
  const ok = kitPlan(PROOF(ROW(CARD, 'remove', 'Remove this wrapped sentence now.'), ROW(CARD, 'add', 'Added.')));
  assert.deepEqual(checkKit(ok), []);
  assert.deepEqual(checkPlan(parsePlan(kitPlan()), planCtx()), [], 'no kit given: not checked');
});
test('kit text proof: the asks show words and a percent, not bytes: all kit text, each file, and each sentence removed with its words; none for a plan with no rows', () => {
  const p = parsePlan(kitPlan(PROOF(ROW(CARD, 'remove', 'Remove this wrapped sentence now.'), ROW(CARD, 'add', 'Added words here.')))), sizes = proofSizes(p.kitProof.rows, {[CARD]: CARD_TEXT}, 200);
  // CARD_TEXT has 11 words (the two quote marks count); 5 removed, 3 added.
  for (const shown of [planShown(p, {sizes}), reviewedShown(p, {findings: [], notes: 0}, {sizes})]) {
    assert.ok(shown.includes('### What this does to the size of kit text'), shown);
    assert.ok(shown.includes('- All kit text: 200 words now, 198 words planned (−2 words, −1.0%)'), shown);
    assert.ok(shown.includes(`- ${CARD}: 11 words now, 9 words planned (−2 words, −18.2%)`), shown);
    assert.ok(shown.includes(`Removed to pay for it:\n- ${CARD}: "Remove this wrapped sentence now." (5 words)`), shown);
    assert.ok(!/bytes/i.test(shown), shown);
  }
  assert.ok(!planShown(p).includes('size of kit text') && !planShown(parsePlan(kitPlan())).includes('size of kit text'));
});

test('Phase 1 requires a separate agent reason per factor', () => {
  const changes = [{factor: 'risk'}, {factor: 'reach'}];
  assert.throws(() => ratingReasons(changes, ['one reason']), /one --why for each factor/);
  assert.deepEqual(ratingReasons(changes, ['local writes', 'two modules']), {risk: 'local writes', reach: 'two modules'});
});

test('Phase 1 uses selected items for whole-item text, the way line, and in-place eligibility', () => {
  const phaseOneRatings = Object.fromEntries([['risk', 'local writes'], ['openness', 'decided'], ['reach', 'one file']].map(([f, reason]) => [f, {rating: 'low', reason}]));
  const items = [wanted(), wanted({id: 'item-b', capabilityOps: []}), wanted({id: 'item-c', capabilityOps: []})];
  const spec = {items, start: ['item-b', 'item-c'], phaseOneRatings, inPlace: true};
  assert.equal(wayOfLook(spec), 'in-place');
  assert.equal(wayOfLook({...spec, start: [items[0].id, 'item-b']}), 'simple');
  assert.equal(inPlaceEligible(phaseOneRatings, []), false);
  assert.deepEqual(intentParts({...spec, whole: true}).blocks.map(block => block.includes('requirement, in ')), [false, false, false]);
  const shown = intentShown(spec);
  assert.match(shown, /Risk: low: local writes\n- Openness: low: decided\n- Reach: low: one file/);
  assert.match(shown, /How items 2, 3 go, the ones to begin on:/);
});

test('intentParts presents updated existing items in concise prose rather than reprinting unchanged sections', () => {
  const base = wanted({see: 'Notes can be read.'});
  const followUpOnly = {...base, prior: base, followUpsAdded: true};
  const shownFollowUp = intentParts({items: [followUpOnly], whole: true}).blocks[0];
  assert.match(shownFollowUp, /\(updated\)/);
  assert.match(shownFollowUp, /scope, requirements, and dependencies are unchanged; only its linked follow-ups are updated below/);
  assert.ok(!shownFollowUp.includes('**Why**') && !shownFollowUp.includes('**What changes**') && !shownFollowUp.includes('requirement, in '));

  const scopeChanged = {...base, whatChanges: 'Notes are also tagged.', prior: base};
  const shownScope = intentParts({items: [scopeChanged], whole: true}).blocks[0];
  assert.match(shownScope, /\*\*What changes \(updated\)\*\*\n\nNotes are also tagged\./);
  assert.match(shownScope, /Unchanged sections omitted: Why, You will see, Not included, Requirements\./);
  assert.ok(!shownScope.includes('**Why**') && !shownScope.includes('**You will see**'));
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
Mechanical: ${o.mechanical === undefined ? 'ineligible: it needs judgment about the wording' : o.mechanical}
- 1.1 ${o.step === undefined ? '`govkit/bin/lib/plan.mjs`' : o.step}: the find command exists
Proof: ${o.proof === undefined ? 'the tests pass' : o.proof}
Where: ${o.where === undefined ? 'a worker' : o.where}
Profile: ${o.profile === undefined ? 'executor: the parser needs care' : o.profile}
`;
const atomicPlan = (o = {}) => mutate(PLAN, /### 1\. Add search[\s\S]*?(?=### 2\. Tidy)/.exec(PLAN)[0], ATOMIC(o) + '\n');
const taskOne = (o = {}) => parsePlan(atomicPlan(o)).tasks[0];
const formatProblems = (o = {}) => checkPlan(parsePlan(atomicPlan(o)), planCtx());
const mentions = (out, re) => out.filter(x => re.test(x));

test('atomic task format: the lists and the eligibility are read as fields, not prose', () => {
  const t = taskOne();
  assert.deepEqual(t.write.map(w => [w.path, w.isNew]), [['govkit/bin/lib/plan.mjs', false]], 'the Write list is parsed as paths');
  assert.deepEqual(assignmentOf(t).read, ['README.md'], 'the Read list is parsed as paths, in the assignment');
  assert.deepEqual(t.mechanical, {eligible: false, reason: 'it needs judgment about the wording'});
  const e = taskOne({mechanical: 'eligible', profile: 'executor: one mechanical edit', proof: '`node --test tests/govkit/plan.test.mjs` prints ok'});
  assert.deepEqual(e.mechanical, {eligible: true});
  assert.deepEqual(e.proofCommand, 'node --test tests/govkit/plan.test.mjs');
  assert.equal(e.proofExpected, 'prints ok');
});

test('atomic task format: exact Read and Write lists, new files and "none" are the only forms accepted', () => {
  assert.deepEqual(mentions(formatProblems(), /Write|Read|Mechanical/), [], 'a plain non-overlapping pair is sound');
  const made = taskOne({write: '`new: tests/x.test.mjs`', step: '`new: tests/x.test.mjs`', read: '`README.md`'});
  assert.deepEqual(made.write.map(w => [w.path, w.isNew]), [['tests/x.test.mjs', true]]);
  assert.deepEqual(mentions(formatProblems({write: '`new: tests/x.test.mjs`', step: '`new: tests/x.test.mjs`'}), /Write|Read|Mechanical/), []);
  assert.deepEqual(taskOne({write: 'none', read: 'none'}).write, []);
  assert.deepEqual(assignmentOf(taskOne({write: 'none', read: 'none'})).read, []);
  assert.deepEqual(mentions(formatProblems({write: 'none', read: 'none', step: '(no file)'}), /Write|Read|Mechanical/), [], 'a task that edits nothing names no file on its steps');
});

test('atomic task format: an ambiguous or widening path is refused, never quietly normalized', () => {
  for (const [name, o, re] of [
    ['a duplicate', {write: '`govkit/bin/lib/plan.mjs` `govkit/bin/lib/plan.mjs`'}, /duplicate|twice/],
    ['a glob', {write: '`govkit/bin/lib/*.mjs`'}, /glob|\*|exact/],
    ['a traversal', {write: '`../outside.mjs`'}, /outside|travers|\.\./],
    ['a path over the Read list', {write: '`README.md`'}, /both|overlap|Write and Read/],
  ]) assert.ok(mentions(formatProblems(o), re).length, `${name}: ${formatProblems(o).join('|')}`);
  // A folder written with its trailing slash is the one subtree grant: it is a valid Write entry, and its children fit it.
  assert.deepEqual(mentions(formatProblems({write: '`govkit/bin/lib/`'}), /Write|Read|Mechanical/), [], 'an explicitly written folder grant is valid');
  // On Read a folder still grants nothing: it names no exact file to read.
  assert.ok(mentions(formatProblems({read: '`govkit/bin/lib/`'}), /Read|folder/).length, 'a folder on Read is still refused');
});

test('atomic task format: a step edits only a file on the Write list, and every label is there', () => {
  assert.ok(mentions(formatProblems({step: '`README.md`'}), /step|Write/).length, 'a step outside the Write list is refused');
  for (const [name, o, re] of [
    ['no Write line', {write: ''}, /Write/],
    ['no Read line', {read: ''}, /Read/],
    ['no Mechanical line', {mechanical: ''}, /Mechanical/],
    ['an exclusion with no reason', {mechanical: 'ineligible'}, /reason|why/],
  ]) assert.ok(mentions(formatProblems(o), re).length, `${name}: ${formatProblems(o).join('|')}`);
});

test('atomic task format: an eligible task names executor or strong-executor and a worker; the proof is one command and its expected result', () => {
  const good = {mechanical: 'eligible', profile: 'executor: one mechanical edit', proof: '`node --test tests/govkit/plan.test.mjs` prints ok'};
  assert.deepEqual(mentions(formatProblems(good), /Profile|Where|Proof|Mechanical/), [], formatProblems(good).join('|'));
  assert.deepEqual(mentions(formatProblems({...good, profile: 'strong-executor: complex edit'}), /Profile|Where|Proof|Mechanical/), []);
  for (const [name, o, re] of [
    ['no Profile line', {...good, profile: ''}, /executor|Profile/],
    ['non-worker profile', {...good, profile: 'high.planner: it is careful'}, /executor/],
    ['done here', {...good, where: 'here'}, /worker|Where/],
    ['two commands', {...good, proof: '`make all` then `make test` prints ok'}, /one command|Proof/],
    ['no expected result', {...good, proof: '`node --test tests/govkit/plan.test.mjs`'}, /expected|Proof/],
    ['no command', {...good, proof: 'the tests pass as expected'}, /command|Proof/],
  ]) assert.ok(mentions(formatProblems(o), re).length, `${name}: ${formatProblems(o).join('|')}`);
});

// The empty-list baseline, corrected: a task whose Write line is "none" (or is missing) has an empty edit boundary, so a step that
// names a file cannot fit it. The check that skipped an empty list passed such a step; it must refuse it. The Read line keeps the
// text it was written in, because the checks that read it as text (checkPlanRefs) still do.
test('atomic boundary correction: a file step is refused when the Write list is empty, and the Read text stays readable', () => {
  for (const [name, write] of [['Write: none', 'none'], ['no Write line', '']]) {
    const out = formatProblems({write, step: '`govkit/bin/lib/plan.mjs`'});
    assert.ok(mentions(out, /step|Write/).length, `${name}: a file step against an empty edit boundary is refused: ${out.join('|')}`);
  }
  assert.ok(mentions(formatProblems({write: 'none', step: '`new: tests/x.test.mjs`'}), /step|Write/).length, 'a new-file step against Write: none is refused too');
  // A step with no file fits an empty list, and the task is sound.
  assert.deepEqual(mentions(formatProblems({write: 'none', read: 'none', step: '(no file)'}), /Write|Read|Mechanical/), []);
  // The Read list is parsed as paths, and the line it came from is kept as text for the refs check.
  const t = taskOne({read: '`README.md` `no-such.md`'});
  assert.equal(t.readText, '`README.md` `no-such.md`', 'the Read line is kept as the text it was written in');
  assert.deepEqual(assignmentOf(t).read, ['README.md', 'no-such.md'], 'beside it, the same line is read as a list of paths in the assignment');
  const refs = checkPlanRefs(parsePlan(atomicPlan({read: '`README.md` `no-such.md`'})), {has: p => p !== 'no-such.md'});
  assert.ok(refs.some(x => /task 1: Read names no-such\.md/.test(x)), refs.join('|'));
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
  const t = parsePlan(`# Plan: p\n\nItems: item-a\n\n## Tasks\n\n${filled}\n`).tasks[0];
  assert.equal(t.title, 'Add search');
  assert.deepEqual((t.write ?? []).map(w => w.path), ['govkit/bin/lib/plan.mjs'], 'the template the planner fills has a Write line the parser finds');
  assert.deepEqual(assignmentOf(t).read, ['README.md']);
  assert.equal(t.verify, 'observation');
  assert.deepEqual([t.proofCommand, t.proofExpected], ['node --test tests/govkit/plan.test.mjs', 'prints ok']);
});

// ---- atomic exact lists (plan atomic-task-slicing, task 1.2): only the literal word "none" empties a list, a path after it or a
// dot-slash alias is refused rather than read as a wider boundary, and the structured assignment keeps the listed paths beside the
// Read text the older checks still read.
test('atomic exact lists: only the literal word "none" empties a list, and a path after it is refused', () => {
  assert.deepEqual(taskOne({write: 'none', read: 'none'}).write, [], 'the word "none" alone is the empty list');
  assert.deepEqual(assignmentOf(taskOne({write: 'none', read: 'none'})).read, [], 'and the assignment reads the same word as an empty list');
  for (const [name, o] of [
    ['a path after none on Write', {write: 'none `govkit/bin/lib/plan.mjs`'}],
    ['a path after none on Read', {read: 'none `README.md`'}],
    ['words after none on Read', {read: 'none of these files is read'}],
  ]) {
    const out = formatProblems({...o, step: '(no file)'});
    assert.ok(mentions(out, /Write|Read/).length, `${name}: a list that is not the word "none" alone is refused, not read as empty: ${out.join('|')}`);
  }
});

test('atomic exact lists: a dot-slash alias is refused, never kept as a second name for a file already on the list', () => {
  for (const [name, o] of [
    ['a Write path written with a leading dot-slash', {write: '`./govkit/bin/lib/plan.mjs`'}],
    ['a Read path written with a leading dot-slash', {read: '`./README.md`'}],
  ]) {
    const out = formatProblems({...o, step: '(no file)'});
    assert.ok(mentions(out, /Write|Read/).length, `${name}: the alias is refused: ${out.join('|')}`);
    assert.ok(out.some(x => x.includes('./') || /alias|exact/i.test(x)), `${name}: the refusal names the alias or the exact path it wants: ${out.join('|')}`);
  }
});

test('atomic exact lists: the assignment carries the listed paths while the Read text old consumers read stays as written', () => {
  const t = taskOne({read: '`README.md` `capabilities/notes.md`'});
  assert.deepEqual(assignmentOf(t).read, ['README.md', 'capabilities/notes.md'], 'the structured assignment holds the exact Read paths');
  assert.deepEqual(assignmentOf(t).write, ['govkit/bin/lib/plan.mjs'], 'and the exact Write paths');
  assert.equal(t.readText, '`README.md` `capabilities/notes.md`', 'the Read text the older checks read is unchanged');
  assert.deepEqual(assignmentOf(t).read, ['README.md', 'capabilities/notes.md']);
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

// ---- the write boundary (plan delivery-check-coordination, task 1): one rule for an exact file and an expressly written folder
// A plan of one task whose Write and Read lists are given, and the step it names; `format` makes the atomic list rules apply.
const SCOPE_PLAN = (write, read, step) => `# Plan: scope

Items: item-a

## Tasks

### 1. Tidy

Realizes: Decisions
Write: ${write}
Read: ${read}
Mechanical: ineligible: the path rule needs a judgment call
- 1.1 ${step}: the file is edited
Proof: the tests pass
Where: a worker
`;
// The task problems a plan of those lists gives: the whole plan is not this test's claim, so only the task's own lines are read.
const scopeProblems = (write, read, step = 'src/child.mjs') => checkPlan(parsePlan(SCOPE_PLAN(write, read, step)), {...planCtx(), format: 'atomic-1'}).filter(m => /^task 1:/.test(m));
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

test('unified task format: Verify and Proof validation follows the chosen mode without requiring Mechanical', () => {
  assert.deepEqual(unifiedMentions({}, /Verify|Proof|Mechanical/), [], 'a command task needs no Mechanical line');
  assert.deepEqual(unifiedMentions({verify: 'command', profile: 'executor: any profile with a proof command'}, /Verify|Proof|Profile/), []);
  assert.deepEqual(unifiedMentions({verify: 'structural', proof: '`node --test tests/govkit/plan.test.mjs` passes'}, /Verify|Proof/), []);
  assert.deepEqual(unifiedMentions({verify: 'structural', proof: 'none'}, /Verify|Proof/), []);
  assert.deepEqual(unifiedMentions({verify: 'observation', proof: 'review confirms the wording and the boundary'}, /Verify|Proof/), []);
  for (const [name, o, re] of [
    ['no Verify line', {verify: ''}, /Verify/],
    ['unknown Verify mode', {verify: 'auto'}, /Verify/],
    ['command without a backticked proof command', {verify: 'command', proof: 'the tests pass'}, /command|Proof/],
    ['command without an expected result', {verify: 'command', proof: '`node --test tests/govkit/plan.test.mjs`'}, /expected|Proof/],
    ['structural with a plain description', {verify: 'structural', proof: 'the boundary is checked by review'}, /structural|command|Proof/],
    ['structural command without an expected result', {verify: 'structural', proof: '`node govkit/bin/text-limits.mjs --check`'}, /expected|Proof/],
    ['observation with no description', {verify: 'observation', proof: ''}, /Proof/],
  ]) assert.ok(unifiedMentions(o, re).length, `${name}: ${unifiedProblems(o).join('|')}`);
});

test('unified task format: Write: none is a valid read-only boundary and refuses file steps', () => {
  assert.deepEqual(unifiedMentions({write: 'none', read: 'none', step: '(no file)'}, /Write|Read|Verify|step/), []);
  assert.deepEqual(assignmentOf(unifiedTask({write: 'none', read: 'none', step: '(no file)'})).write, []);
  assert.ok(unifiedMentions({write: 'none', step: '`govkit/bin/lib/plan.mjs`'}, /step|Write/).length, 'a file step against Write: none is refused');
});

test('unified task format: assignmentOf projects verify for unified and maps legacy atomic Mechanical values', () => {
  assert.equal(assignmentOf(unifiedTask({verify: 'structural', proof: 'none'})).verify, 'structural');
  assert.equal(assignmentOf(unifiedTask({verify: 'observation', proof: 'review the wording'})).verify, 'observation');
  const eligible = taskOne({mechanical: 'eligible', profile: 'executor: one mechanical edit', proof: '`node --test tests/govkit/plan.test.mjs` prints ok'});
  const ineligiblePlain = taskOne({mechanical: 'ineligible: it needs judgment'});
  const ineligibleCommand = taskOne({mechanical: 'ineligible: it needs judgment', proof: '`node --test tests/govkit/plan.test.mjs` prints ok'});
  assert.equal(assignmentOf(eligible).verify, 'command');
  assert.equal(assignmentOf(ineligiblePlain).verify, 'observation');
  assert.equal(assignmentOf(ineligibleCommand).verify, 'command');
});

test('atomic-1 legacy compatibility: explicit atomic-1 plans keep Mechanical validation while unified-1 is current', () => {
  const legacy = o => checkPlan(parsePlan(atomicPlan(o)), {...planCtx(), format: 'atomic-1'}).filter(m => /^task 1:/.test(m));
  assert.deepEqual(legacy({}).filter(m => /Mechanical|Write|Read|Profile|Where|Proof/.test(m)), [], 'an atomic-1 task still passes its old format check');
  assert.ok(legacy({mechanical: ''}).some(m => /Mechanical/.test(m)), 'Mechanical is still required for atomic-1');
  assert.equal(unifiedTask().mechanical, null, 'a unified task has no Mechanical gate');
});

test('coordination: write scope — an explicit folder grants its children, an exact file stays exact, and unsafe or read-only paths never widen it', () => {
  // A folder written with its trailing slash is a named subtree: a child inside it, and a file the task makes there, are allowed.
  assert.deepEqual(scopeProblems('`src/`', '`README.md`'), []);
  assert.deepEqual(scopeProblems('`src/`', '`README.md`', 'new: src/fresh.mjs'), []);
  // A name that only starts like the folder is another path, and so is a sibling of an exact file.
  assert.ok(scopeProblems('`src/`', '`README.md`', 'src2/child.mjs').some(m => /not on its Write list/.test(m)), 'src2 is not under src/');
  assert.deepEqual(scopeProblems('`src/x.mjs`', '`README.md`', 'src/x.mjs'), [], 'an exact file is inside its own entry');
  assert.ok(scopeProblems('`src/x.mjs`', '`README.md`', 'src/y.mjs').some(m => /not on its Write list/.test(m)), 'an exact file is not its folder');
  assert.deepEqual(scopeProblems('`README.md`', '`src/x.mjs`', 'README.md'), [], 'an exact bare path is one file');
  // Traversal and an absolute target point outside the repository: they are refused, never read as a grant.
  for (const bad of ['`../src/`', '`src/../../etc/`', '`/etc/`'])
    assert.ok(scopeProblems(bad, '`README.md`').some(m => /Write lists/.test(m)), bad);
  // A read-only path inside the write grant conflicts with it rather than being swallowed by it.
  const conflict = scopeProblems('`src/`', '`src/keep.md`');
  assert.ok(conflict.some(m => /Read/.test(m)), `the read-only overlap is refused: ${conflict.join(' | ')}`);
  assert.ok(!conflict.some(m => /is a folder/.test(m)), 'the folder grant itself is accepted');
});
test('coordination: write scope — a folder entry is read from the repository as a folder, not refused where a file is expected', () => {
  const plan = parsePlan(SCOPE_PLAN('`src/`', '`README.md`', 'new: src/fresh.mjs'));
  // The repository says `src/` exists and is a folder; the folder grant is the path type it is, not a file that is missing.
  const has = p => ['src/', 'README.md'].includes(p), isFile = p => p === 'README.md';
  assert.deepEqual(checkPlanRefs(plan, {items: {'item-a': itemA()}, has, isFile, entries: []}).filter(m => /^task 1:/.test(m)), []);
});

test('parseParts: a multi-word span contributes parts only when every word is a path, so a command is not a part', () => {
  const p = parsePlan(`# Plan: p

Items: a

## Parts affected

- \`govkit rule ratings\` and \`govkit/bin/lib/\` and \`tests/x.test.mjs\`: why
- \`node --test tests/x.test.mjs\`: why
- \`a/b.c d/e.f\`: two paths
- Evidence read: none

`);
  assert.deepEqual(p.affected.parts.map(x => [x.path, x.folder]), [['govkit/bin/lib', true], ['tests/x.test.mjs', false], ['a/b.c', false], ['d/e.f', false]]);
});
test('checkPlanRefs: wasThere accepts a path deleted or moved since the branch began, wherever has refuses it', () => {
  const gone = 'tests/govkit/gone.test.mjs', was = p => p === gone;
  const bare = task => checkPlanRefs(parsePlan(REF_PLAN(task)), {items: REF_ITEMS, has: HAS, entries: []});
  const withGone = task => checkPlanRefs(parsePlan(REF_PLAN(task)), {items: REF_ITEMS, has: HAS, wasThere: was, entries: []});
  assert.ok(bare({step: `\`${gone}\``}).some(m => /is not in the repository at HEAD/.test(m)));
  assert.deepEqual(withGone({step: `\`${gone}\``}), []);
  assert.deepEqual(withGone({read: `\`${gone}\``}), []);
  assert.deepEqual(withGone({proof: `run \`${gone}\``}), []);
  const parts = `## Parts affected\n\n- \`${gone}\`: old test\n- Evidence read: none\n\n`;
  const plan = parsePlan(RATED_REF(`\`${gone}\``, parts));
  assert.ok(checkPlanRefs(plan, {items: REF_ITEMS, has: HAS, entries: []}).some(m => /^Parts affected: no listed path exists/.test(m)));
  assert.deepEqual(checkPlanRefs(plan, {items: REF_ITEMS, has: HAS, wasThere: was, entries: []}), []);
});
test('capabilities writes are refused while reads are allowed', () => {
  const out = scopeProblems('`capabilities/notes.md`', '`README.md`', '(no file)');
  assert.ok(out.some(m => /capabilities|protected/.test(m)), out.join(' | '));
  assert.ok(scopeProblems('`capabilities/`', '`README.md`', '(no file)').some(m => /Write lists/.test(m)), 'a capabilities folder write is refused');
  assert.deepEqual(scopeProblems('`src/`', '`capabilities/notes.md`', 'src/child.mjs'), []);
});
test('itemCoverageProblems: item ids, requirement coverage and Write within Parts affected are each checked', () => {
  const items = {a: {capabilities: [{name: 'notes', ops: [{op: 'add', name: 'Notes can be searched', scenarios: []}]}]}};
  const plan = (o = {}) => parsePlan(`# Plan: cov\n\nItems: ${o.items ?? 'a'}\n\n${RATED}\n\n## Parts affected\n\n${o.parts ?? '- \`govkit/bin/lib/\`: code\n- Evidence read: none\n'}\n\n## Tasks\n\n### 1. T\n\nRealizes: ${o.realizes ?? 'Notes can be searched'}\nWrite: ${o.write ?? '\`govkit/bin/lib/plan.mjs\`'}\nRead: none\nMechanical: ineligible: test\n- 1.1 (no file): changed\nProof: run it\nWhere: a worker\n`);
  assert.deepEqual(itemCoverageProblems({startedItems: ['a'], plan: plan(), items}), []);
  const ids = itemCoverageProblems({startedItems: ['a', 'b'], plan: plan(), items});
  assert.equal(ids.length, 1); assert.match(ids[0], /plan's items are a; the change was opened for a, b/);
  const req = itemCoverageProblems({startedItems: ['a'], plan: plan({realizes: 'Decisions'}), items});
  assert.equal(req.length, 1); assert.match(req[0], /no task's Realizes line names the requirement "Notes can be searched" \(item a\)/);
  const write = itemCoverageProblems({startedItems: ['a'], plan: plan({write: '\`tests/govkit/other.test.mjs\`'}), items});
  assert.equal(write.length, 1); assert.match(write[0], /^task 1: Write lists tests\/govkit\/other\.test\.mjs, which lies outside every part listed in Parts affected/);
});

test('planWarnings: emits non-blocking warnings for >4 Write: files or >5 steps', () => {
  const big = parsePlan([
    '# Plan', '', 'Items: a', '', '## Meaning', '', '### Executive summary', '', 'Summary.', '', '## Tasks', '',
    '### 1. Big task',
    'Realizes: First',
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

test('planShown and reviewedShown: print executor/strong-executor counts, reasons, and exceptions with resolved (provider, model, effort)', () => {
  const plan = parsePlan([
    '# Plan', '', 'Items: a', '', '## Meaning', '', '### Executive summary', '', 'Summary.', '', '## Tasks', '',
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
  const rev = reviewedShown(plan, {findings: [], notes: 0}, {slots});
  assert.match(rev, /Workers: 1 executor, 1 strong-executor/);
  assert.match(rev, /- Exception: task 3 on high\.planner \(openai, gpt-5, high\) — architectural judgment needed/);
});

test('checkPlan: Profile: strong-executor without a reason is refused', () => {
  const plan = parsePlan(unifiedPlan({profile: 'strong-executor'}));
  const problems = checkPlan(plan, planCtx()).filter(m => /^task 1:/.test(m));
  assert.ok(problems.some(m => /Profile line gives no reason/.test(m)), `expected no-reason refusal, got: ${problems.join('; ')}`);
});

test('parsePlan: progressive change.md parses # Intent, # Plan, ## Execution exceptions, # Delivery, and task fields', () => {
  const changeText = `# Intent
Items: item-a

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
- Parser · regression · unit test · task 1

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
  assert.equal(p.format, 'change');
  assert.deepEqual(p.items, ['item-a']);
  assert.match(p.intent.purpose, /owner-approvals/);
  assert.match(p.intent.definitionOfDone, /above-the-line/);
  assert.equal(p.intent.models, 'planner=medium.planner, executor=executor');
  assert.equal(p.ratings.risk.rating, 'middle');
  assert.equal(p.executionExceptions.none, false);
  assert.deepEqual(p.executionExceptions.bullets, ['task 1: medium.planner — final owner-facing ask wording']);
  assert.equal(p.tasks.length, 1);
  assert.equal(p.tasks[0].verify, 'command');
  assert.equal(p.tasks[0].where, 'a worker');
  assert.deepEqual(p.tasks[0].profile, {name: 'medium.planner', reason: 'final wording'});
  assert.equal(p.delivery.present, true);
  assert.match(p.delivery.proved, /Real run/);
  assert.match(p.delivery.humanAcceptance, /1\. Inspect ask output/);
});

test('parseItem parses optional ## Priority and composePhaseOneOrdering orders mechanically by priority, dependency, and ID', () => {
  const high = parseItem(ITEM_A.replace('## Depends on\nnone', '## Depends on\nnone\n\n## Priority\nhigh'));
  assert.equal(high.priority, 'high');
  const items = {
    'item-c': {dependsOn: [], priority: 'high', title: 'High priority'},
    'item-b': {dependsOn: ['item-a'], priority: 'urgent', title: 'Blocked urgent'},
    'item-a': {dependsOn: [], priority: '', title: 'Unset priority dep'},
    'item-d': {dependsOn: [], priority: '', title: 'Unset priority tie-break'},
  };
  const composed = composePhaseOneOrdering(items, {delivered: [], inProgress: {}});
  assert.deepEqual(composed.order, ['item-c', 'item-a', 'item-b', 'item-d']);
  assert.equal(composed.next, 'item-c');
  assert.match(composed.recommendation, /Start with item-c/);
  assert.match(composed.text, /1\. item-c \(ready, priority: high\)/);
  const whenInProgress = composePhaseOneOrdering(items, {delivered: [], inProgress: {'item-c': 'p1'}});
  assert.equal(whenInProgress.next, 'item-a');
});


test('gate projection agrees between follows and intent for protected and unprotected work', () => {
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  for (const [files, risk, reach, mode] of [[['src/a.mjs'], 'low', 'low', 'auto-merge'], [['capabilities/a.md'], 'low', 'low', 'owner-accept'], [['src/a.mjs'], 'middle', 'low', 'owner-accept']]) {
    const snapshot = {files, taskCount: 1, ratings: {risk, openness: 'low', reach}, sections: ['intent', 'plan.meaning', 'plan.tasks', 'delivery'], records: {changeArtifact: true, planReview: true, planApproval: true, ownerApprovalForProtected: true}, policyDigest: 'digest', projectCheck: {status: 'passed'}, taskProofs: [{status: 'passed'}]};
    const result = follows({risk, openness: 'low', reach, gateSnapshot: snapshot}, config);
    const shown = intentShown({gatesConfig: config, gateSnapshot: snapshot});
    assert.equal(result.gates.byGate[7].mode, mode);
    assert.equal(result.gates.protectedSurface.protected, files[0].startsWith('capabilities/'));
    assert.equal(result.path, mode === 'auto-merge' ? 'simple' : 'beyond');
    assert.equal(result.planReview.due, mode !== 'auto-merge');
    assert.ok(shown.includes(result.gates.trace));
  }
});


test('warm anchors are concrete and pinned in assignments', () => {
  assert.equal(parseWarmAnchor('here: parser boundary'), 'parser boundary');
  for (const value of ['here', 'here: ', 'here: <boundary>', 'a worker']) assert.equal(parseWarmAnchor(value), null);
  assert.notDeepEqual(assignmentOf({n: 1, where: 'here: first'}), assignmentOf({n: 1, where: 'here: second'}));
});

test('gate-aware dispatch and reopened anchors respect the execution floor', async () => {
  const {nextUnit} = await import('../../govkit/bin/lib/action-core.mjs');
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  const ratings = {risk: 'low', openness: 'low', reach: 'low'};
  const task = {n: 1, where: 'here: parser', write: [{path: 'src/a.mjs'}], verify: 'command'};
  assert.equal(nextUnit([task]).kind, 'planner');
  assert.equal(nextUnit([task], {gatesConfig: config, ratings}).kind, 'planner');
  assert.equal(nextUnit([task], {gatesConfig: config, ratings, reopenedTasks: [1]}).kind, 'worker');
  assert.equal(nextUnit([task], {gatesConfig: config, ratings, reopenedTasks: [1], freshWarmTasks: [1]}).kind, 'planner');
  assert.equal(nextUnit([{...task, write: [{path: 'govkit/bin/lib/plan.mjs'}]}], {gatesConfig: config, ratings}).kind, 'worker');
  const p = parsePlan(unifiedPlan({where: 'here: parser'}));
  assert.ok(checkPlan(p, {...planCtx(), reopenedTasks: [1]}).some(x => /warm anchor is stale/.test(x)));
  assert.ok(!checkPlan(p, {...planCtx(), reopenedTasks: [1], freshWarmTasks: [1]}).some(x => /warm anchor is stale/.test(x)));
  for (const where of ['here', 'here: <boundary>']) {
    assert.ok(checkPlan(parsePlan(unifiedPlan({where})), {...planCtx(), gatesConfig: config}).some(x => /non-placeholder boundary/.test(x)));
  }
});


test('ultra-light change plans require their minimum sections and keep the execution floor', () => {
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  const text = `# Intent
Items: item-a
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
  const opts = {items: {'item-a': {capabilities: []}}, gatesConfig: config};
  const problems = source => checkPlan(parsePlan(source), opts);
  const base = problems(text);
  assert.deepEqual(base, []);
  for (const heading of ['Executive summary', 'How each scenario is shown', 'Parts affected']) {
    assert.ok(problems(text.replace(`## ${heading}`, `## Removed ${heading}`)).some(x => x.includes(`"${heading}" is missing`)), heading);
  }
  assert.ok(problems(text.replace('## Tasks', '## Removed tasks')).some(x => /no task/.test(x)));
  const protectedText = text.replaceAll('src/a.mjs', 'govkit/bin/lib/plan.mjs');
  assert.ok(problems(protectedText).some(x => /execution floor/.test(x)));
  assert.ok(problems(text.replace('Verify: command', 'Verify: observation')).some(x => /execution floor/.test(x)));
});

test('plan review is skipped only for all-low unprotected ratings', async () => {
  const {followsOf} = await import('../../govkit/bin/lib/action-core.mjs');
  const config = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;
  for (const reach of ['low', 'middle', 'high']) {
    const ratings = {risk: 'low', openness: 'low', reach};
    assert.equal(follows(ratings).planReview.due, reach !== 'low');
    assert.equal(followsOf(rated(`Risk: low: x\nOpenness: low: x\nReach: ${reach}: x`)).planReview.due, reach !== 'low');
    assert.equal(follows({...ratings, gateSnapshot: {ratings, files: ['capabilities/a.md']}}, config).planReview.due, true);
  }
});


test('change approval agrees with protected meaning for metadata, fenced headings and unknown sections', async () => {
  const {parseChangeSections, protectedPlanMeaning} = await import('../../govkit/bin/lib/section-hash.mjs');
  const doc = '# Intent\nItems: a\n# Plan\npreamble\n## Parts affected\nfiles\n## Kit text proof\nproof-body\n## Research relied on\nresearch-body\n## Unknown\nsecret\n```md\n## Parts affected\nfenced\n```\n## Decisions\nchoice\n## Tasks\ntask\n';
  const projected = x => protectedPlanMeaning(parseChangeSections(x).plan.meaning);
  for (const word of ['files', 'proof-body', 'research-body', 'preamble', 'secret', 'fenced', 'choice']) {
    const changed = doc.replace(word, word + ' changed');
    assert.equal(approvedOf(doc) === approvedOf(changed), projected(doc) === projected(changed), word);
    assert.equal(approvedOf(doc) === approvedOf(changed), ['files', 'proof-body', 'research-body'].includes(word), word);
  }
});

// The worker ceiling and the plan's Execution exceptions (plan verification-hardening-and-research-citations, task 2).
const CEIL_SLOTS = {executor: {model: 'm-small', thinking: 'low'}, 'strong-executor': {model: 'm-mid', thinking: 'medium'}, 'high.reviewer': {model: 'm-big', thinking: 'high'}};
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

test('planWarnings: four or more files across two or more directories on executor warns, and does not refuse a valid plan', () => {
  const task = (writes, profile) => parsePlan(['# Plan', '', 'Items: a', '', '## Tasks', '', '### 1. T', 'Realizes: First', `Write: ${writes}`, 'Read: none', 'Verify: command', 'Proof: `echo ok` prints ok', 'Where: a worker', ...(profile ? [`Profile: ${profile}: because`] : []), '- 1.1 `a/x.mjs`: one'].join('\n'));
  const coupled = '`a/x.mjs`, `a/y.mjs`, `b/z.mjs`, `b/w.mjs`';
  assert.match(planWarnings(task(coupled, 'executor'))[0], /task 1: Write lists 4 files across 2 directories on executor/);
  assert.deepEqual(planWarnings(task(coupled, 'strong-executor')), []);
  assert.deepEqual(planWarnings(task('`a/x.mjs`, `a/y.mjs`, `a/z.mjs`, `a/w.mjs`', 'executor')), []);
  assert.deepEqual(checkPlan(parsePlan(PLAN), planCtx()), [], 'the warning is not a refusal');
});


test('planWarnings: omitted worker profile defaults to executor for coupling warnings', () => {
  const worker = parsePlan(['# Plan', '', '## Tasks', '', '### 1. T', 'Write: `a/x`, `a/y`, `b/x`, `b/y`', 'Where: a worker'].join('\n'));
  assert.match(planWarnings(worker)[0], /task 1: Write lists 4 files across 2 directories on executor/);
  worker.tasks[0].where = 'here: local';
  assert.deepEqual(planWarnings(worker), []);
});
