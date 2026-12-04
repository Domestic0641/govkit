import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PLACEHOLDER, placeholdersOf, placeholderIn, parseCapability, parseDelivered, parsePlan, changeParts, checkCapability, readyItems, checkPlan, applyDelivered} from '../../minimal-kit/bin/lib/plan.mjs';

const TEMPLATES = '../../minimal-kit/records/';
const PH_PLAN = placeholdersOf(readFileSync(new URL(`${TEMPLATES}plan.md`, import.meta.url), 'utf8'));
const PH_CAP = placeholdersOf(readFileSync(new URL(`${TEMPLATES}capability.md`, import.meta.url), 'utf8'));

const CAP = `# Capability: demo

## Purpose

- **What it is:** a demo.

## Wanted

### First thing

- **Id:** first-thing

- **Outcome:** It works,
  and carries on over two lines.
- **Leaves out:** the rest.
- **Done when:**
  - \`1. It starts\`
  - 2. It stops
- **Contributes:** the success part.
- **Depends on:** none

### Second thing

- **Id:** second-thing
- **Outcome:** More.
- **Leaves out:** less.
- **Done when:**
  - \`1. It is more\`
- **Contributes:** the purpose.
- **Depends on:**
  - \`first-thing\`: it builds on it
  - \`old-one\`: and on a delivered one
`;

const DELIVERED = `# Delivered: demo

- [D1] Records are kept. (plan \`early\`)
- [D2] Lines are numbered   once.
- [D3] Uses \`git\` for history. (plan \`early\`)
`;

const PLAN = `# Plan: first-plan

Capability: demo · Wanted item: first-thing

This is the current plan.

## Meaning

- **Delivered changes:**
  - \`add: Plans are checked.\`
  - change D1: Records are kept. → Records are kept and signed.
  - remove D2: Lines are numbered once., because it is obsolete
- **Other lines affected:** none
- **Shown to the owner:** a table:
  | a | b |
  | 1 | 2 |
- **Decisions:** use A, not B, because it is cheaper.
- **Measured by:**
  - \`1. a test run\`
  - 2. a look at the file
- **Independent review:** yes: high stakes — it changes the Delivered part
- **Budget:** one hour
- **Leaves out:** the second thing.
- **Research relied on:** #1 settled the format; #2 settled the size

## Tasks

### Tests

- Cover the parser · it could drop a line · cheapest · task 1

### Documentation

- none, because nothing here needs a document

### 1. Write the parser

- **Realizes:** Delivered changes
- **Do:** write it in
  the library
- **Proof:** the tests pass
- **Where:** here

### 2. Check the plan

- **Realizes:** the Measured by line
- **Do:** write the check
- **Proof:** the tests pass
- **Where:** here, it is small
`;

const cap = () => parseCapability(CAP);
const ctx = (extra = {}) => ({item: cap().wanted[0], deliveredLines: parseDelivered(DELIVERED), researchCount: 2, placeholders: PH_PLAN, ...extra});
const problems = (text, extra) => checkPlan(parsePlan(text), ctx(extra));
const mutate = (from, to) => { assert.ok(PLAN.includes(from), `fixture has no "${from}"`); return PLAN.replace(from, to); };

test('PLACEHOLDER matches an angle-bracket word on one line', () => {
  assert.ok(PLACEHOLDER.test('x <name> y'));
  assert.ok(!PLACEHOLDER.test('x <\n> y'));
  assert.ok(!PLACEHOLDER.test('plain'));
});

test('parseCapability on a full example', () => {
  const c = cap();
  assert.equal(c.name, 'demo');
  assert.equal(c.wanted.length, 2);
  const [a, b] = c.wanted;
  assert.equal(a.title, 'First thing');
  assert.equal(a.id, 'first-thing');
  assert.match(a.outcome, /^It works,\n\s+and carries on over two lines\.$/);
  assert.equal(a.leavesOut, 'the rest.');
  assert.deepEqual(a.doneWhen, [{n: 1, text: 'It starts'}, {n: 2, text: 'It stops'}]);
  assert.equal(a.contributes, 'the success part.');
  assert.equal(a.dependsNone, true);
  assert.deepEqual(a.dependsOn, []);
  assert.equal(b.dependsNone, false);
  assert.deepEqual(b.dependsOn, ['first-thing', 'old-one']);
  assert.deepEqual(b.doneWhen, [{n: 1, text: 'It is more'}]);
});

test('parseCapability: none in any case or with quotes; missing bullets; no Wanted; odd input', () => {
  const w = d => parseCapability(`# Capability: x\n\n## Wanted\n\n### T\n\n- **Id:** t\n- **Depends on:** ${d}\n`).wanted[0];
  assert.equal(w('"None"').dependsNone, true);
  assert.equal(w('NONE').dependsNone, true);
  assert.equal(w('nothing').dependsNone, false);
  const t = w('none');
  assert.equal(t.outcome, '');
  assert.deepEqual(t.doneWhen, []);
  assert.deepEqual(parseCapability('# Capability: x\n\n## Purpose\n\nhi').wanted, []);
  assert.deepEqual(parseCapability(null), {name: '', wanted: []});
  assert.equal(parseCapability('').name, '');
});

test('parseDelivered', () => {
  assert.deepEqual(parseDelivered(DELIVERED), [
    {n: 1, text: 'Records are kept.', plan: 'early'},
    {n: 2, text: 'Lines are numbered   once.', plan: null},
    {n: 3, text: 'Uses `git` for history.', plan: 'early'},
  ]);
  assert.deepEqual(parseDelivered(null), []);
  assert.deepEqual(parseDelivered(''), []);
});

test('parsePlan on a full example', () => {
  const p = parsePlan(PLAN);
  assert.equal(p.name, 'first-plan');
  assert.equal(p.capability, 'demo');
  assert.equal(p.item, 'first-thing');
  assert.equal(Object.keys(p.meaning).length, 9);
  assert.match(p.meaning['Shown to the owner'], /^a table:\n\s+\| a \| b \|\n\s+\| 1 \| 2 \|$/);
  assert.deepEqual(p.delivered.ops, [
    {op: 'add', text: 'Plans are checked.'},
    {op: 'change', n: 1, rest: 'Records are kept. → Records are kept and signed.'},
    {op: 'remove', n: 2, rest: 'Lines are numbered once., because it is obsolete'},
  ]);
  assert.equal(p.delivered.none, false);
  assert.deepEqual(p.delivered.bad, []);
  assert.deepEqual(p.measuredBy, [{n: 1, text: 'a test run'}, {n: 2, text: 'a look at the file'}]);
  assert.deepEqual(p.independentReview, {value: 'yes', reason: 'high stakes — it changes the Delivered part'});
  assert.deepEqual(p.research, {none: false, cited: [1, 2]});
  assert.equal(p.tests.none, false);
  assert.match(p.tests.text, /Cover the parser/);
  assert.deepEqual([p.documentation.none, p.documentation.reason], [true, 'nothing here needs a document']);
  assert.equal(p.tasks.length, 2);
  assert.deepEqual(p.tasks[0], {n: 1, title: 'Write the parser', realizes: 'Delivered changes', do: 'write it in\n  the library', proof: 'the tests pass', where: 'here'});
});

test('parsePlan: none forms, bad lines, review and research values', () => {
  const none = parsePlan(mutate(/- \*\*Delivered changes:\*\*[\s\S]*?(?=- \*\*Other)/.exec(PLAN)[0], '- **Delivered changes:** none, because it changes no line\n'));
  assert.deepEqual([none.delivered.none, none.delivered.noneReason, none.delivered.ops], [true, 'it changes no line', []]);
  const bad = parsePlan(mutate('  - `add: Plans are checked.`', '  - add: Plans are checked.\n  - rename D1: x'));
  assert.equal(bad.delivered.ops[0].text, 'Plans are checked.');
  assert.deepEqual(bad.delivered.bad, ['rename D1: x']);
  assert.equal(parsePlan(mutate('yes: high stakes — it changes the Delivered part', 'No — nothing risky')).independentReview.value, 'no');
  assert.equal(parsePlan(mutate('yes: high stakes', 'maybe')).independentReview.value, '');
  assert.deepEqual(parsePlan(mutate('#1 settled the format; #2 settled the size', 'none needed, it is small')).research, {none: true, cited: []});
  assert.deepEqual(parsePlan(mutate('- none, because nothing here needs a document', '- "None": it is a note')).documentation.reason, 'it is a note');
});

test('checkCapability and checkPlan accept the sound examples', () => {
  assert.deepEqual(checkCapability(cap(), ['old-one'], PH_CAP), []);
  assert.deepEqual(problems(PLAN), []);
});

// ---- checkCapability, one test per problem
const capProblems = (from, to, delivered = ['old-one']) => {
  assert.ok(CAP.includes(from), `fixture has no "${from}"`);
  return checkCapability(parseCapability(CAP.replace(from, to)), delivered, PH_CAP);
};
const capCases = [
  ['an item without an Id', '- **Id:** first-thing\n', '', /no Id/],
  ['an Id that is not a name', 'first-thing\n', 'First Thing\n', /not a valid name/],
  ['two items with one Id', '- **Id:** second-thing', '- **Id:** first-thing', /two items have the Id "first-thing"/],
  ['an Id already delivered', '- **Id:** second-thing', '- **Id:** old-one', /"old-one".*already delivered/],
  ['an item with no done criterion', '  - `1. It is more`\n', '', /"second-thing" has no done criterion/],
  ['repeated criterion numbers', '  - 2. It stops', '  - 1. It stops', /number 1 is used twice/],
  ['a Depends on that is empty', '- **Depends on:** none', '- **Depends on:**', /"first-thing".*neither "none"/],
  ['a dependency that is not known', '`old-one`', '`ghost`', /depends on "ghost"/],
  ['a self-dependency', '`old-one`: and on a delivered one', '`second-thing`: itself', /"second-thing" depends on itself/],
  ['a cycle', '- **Depends on:** none', '- **Depends on:**\n  - `second-thing`: loop', /cycle: first-thing, second-thing/],
  ['a placeholder in the outcome', '- **Outcome:** More.', '- **Outcome:** <what will be true when it is delivered>', /"second-thing": Outcome still holds the placeholder "<what will be true when it is delivered>"/],
  ['a placeholder in a criterion', '2. It stops', '2. <criterion>', /done criterion 2 still holds/],
  ['a placeholder in Leaves out', '- **Leaves out:** less.', '- **Leaves out:** <the boundary>', /Leaves out still holds the placeholder "<the boundary>"/],
  ['a placeholder in a dependency reason', 'it builds on it', '<the reason>', /Depends on still holds/],
];
for (const [name, from, to, re] of capCases) {
  test(`checkCapability reports ${name}`, () => {
    const out = capProblems(from, to);
    assert.ok(out.some(p => re.test(p)), `no problem matches ${re}: ${JSON.stringify(out)}`);
  });
}
test('checkCapability reports a dependency on an id that is not delivered', () => {
  assert.ok(checkCapability(cap(), []).some(p => /"old-one", which is neither/.test(p)));
});

test('readyItems', () => {
  assert.deepEqual(readyItems(cap(), []), ['first-thing']);
  assert.deepEqual(readyItems({wanted: [cap().wanted[1]]}, ['first-thing']), []);
  assert.deepEqual(readyItems(cap(), ['first-thing', 'old-one']), ['first-thing', 'second-thing']);
  assert.deepEqual(readyItems({wanted: []}), []);
});

// ---- changeParts
test('changeParts', () => {
  const change = rest => ({op: 'change', n: 1, rest});
  const remove = rest => ({op: 'remove', n: 1, rest});
  assert.deepEqual(changeParts(change('Records are kept. → Records are signed.'), 'Records are kept.'), {to: 'Records are signed.'});
  assert.deepEqual(changeParts(change('`Records are kept.` → `Records are signed.`'), 'Records are kept.'), {to: 'Records are signed.'});
  assert.deepEqual(changeParts(change('Records   are\n kept. →  Records are signed.'), ' Records are kept.  '), {to: 'Records are signed.'});
  assert.equal(changeParts(change('Records are kept. → '), 'Records are kept.'), null);
  assert.equal(changeParts(change('Something else → x'), 'Records are kept.'), null);
  assert.equal(changeParts(change('Records are kept.'), 'Records are kept.'), null);
  assert.deepEqual(changeParts(remove('Records are kept., because it is obsolete'), 'Records are kept.'), {reason: 'it is obsolete'});
  assert.deepEqual(changeParts(remove('`Records are kept.`, because it is  obsolete'), 'Records are kept.'), {reason: 'it is obsolete'});
  assert.equal(changeParts(remove('Records are kept., because '), 'Records are kept.'), null);
  assert.equal(changeParts(remove('Records are kept.'), 'Records are kept.'), null);
  assert.equal(changeParts(remove('Other, because x'), 'Records are kept.'), null);
  assert.equal(changeParts({op: 'add', text: 'x'}, 'x'), null);
});

// ---- checkPlan, one test per problem
const planCases = [
  ['no name', '# Plan: first-plan', '# Plan:', /no name/],
  ['no capability or item', 'Capability: demo · Wanted item: first-thing', 'Capability:  · Wanted item: ', /names no capability/],
  ['no wanted item named', 'Capability: demo · Wanted item: first-thing', 'Capability: demo · Wanted item: ', /names no wanted item/],
  ['a placeholder in the head', 'Wanted item: first-thing', 'Wanted item: <item id>', /wanted item still holds the placeholder "<item id>"/],
  ['a missing Meaning label', '- **Budget:** one hour\n', '', /"Budget" is missing or empty/],
  ['an empty Meaning label', '- **Budget:** one hour', '- **Budget:**', /"Budget" is missing or empty/],
  ['a placeholder in the Meaning', '- **Budget:** one hour', '- **Budget:** <the cost this change is expected to take. Work stops for the owner at 1.5 times it>', /"Budget" still holds the placeholder "<the cost this change/],
  ['a placeholder over a line break', '- **Budget:** one hour', '- **Budget:** <the cost this change is expected\n  to take. Work stops for the owner at 1.5 times it>', /"Budget" still holds/],
  ['a placeholder in Tests', 'Cover the parser', '<the behaviour it protects>', /Tests still holds/],
  ['a placeholder in Documentation', 'none, because nothing here needs a document', 'none, because <the file>', /Documentation still holds/],
  ['a short placeholder in Documentation, outside code', 'none, because nothing here needs a document', 'none, because <the file> and <n>', /Documentation still holds/],
  ['a placeholder in a task', '- **Where:** here\n', '- **Where:** <here, or a separate context, and why>\n', /task 1 still holds the placeholder "<here, or a separate context, and why>"/],
  ['Delivered changes with neither none nor an op', /(?<=- \*\*Delivered changes:\*\*)[\s\S]*?(?=- \*\*Other)/.exec(PLAN)[0], ' only words\n', /neither "none" nor any change/],
  ['none without a reason', /(?<=- \*\*Delivered changes:\*\*)[\s\S]*?(?=- \*\*Other)/.exec(PLAN)[0], ' none\n', /"none" has no reason/],
  ['none together with ops', '- **Delivered changes:**\n', '- **Delivered changes:** none, because x\n', /together with changes/],
  ['a bad Delivered line', '  - `add: Plans are checked.`', '  - `add: Plans are checked.`\n  - rename D1: x', /"rename D1: x" is not/],
  ['a Delivered line that is not there', 'remove D2:', 'remove D9:', /D9 is not a Delivered line/],
  ['a change that does not quote the line', 'change D1: Records are kept.', 'change D1: Records stay.', /does not quote D1 as it reads: Records are kept\./],
  ['a remove without a reason', ', because it is obsolete', '', /does not quote D2 as it reads/],
  ['two ops on one line', '  - remove D2: Lines are numbered once., because it is obsolete', '  - remove D2: Lines are numbered once., because it is obsolete\n  - remove D2: Lines are numbered once., because again', /D2 is changed or removed twice/],
  ['a done criterion with no Measured by', '  - 2. a look at the file\n', '', /criterion 2 has no line/],
  ['a Measured by that is not a criterion', '  - 2. a look at the file', '  - 2. a look at the file\n  - 3. extra', /3 is not a done criterion/],
  ['an Independent review that is neither', 'yes: high stakes', 'perhaps', /neither "no" nor "yes"/],
  ['yes without a reason', 'yes: high stakes — it changes the Delivered part', 'yes', /"yes" has no reason/],
  ['Research that is neither', '#1 settled the format; #2 settled the size', 'it was read', /neither "none" nor any/],
  ['Research above the count', '#2 settled', '#3 settled', /#3 is not an entry/],
  ['Research below 1', '#1 settled', '#0 settled', /#0 is not an entry/],
  ['Tests missing', /### Tests[\s\S]*?(?=### Documentation)/.exec(PLAN)[0], '', /Tests: not filled/],
  ['Tests with a lead-in and no bullet', '- Cover the parser · it could drop a line · cheapest · task 1', 'Always filled, so that the plan shows tests were considered.', /Tests: not filled/],
  ['Documentation empty', '- none, because nothing here needs a document\n', '', /Documentation: not filled/],
  ['Tests none without a reason', '- Cover the parser · it could drop a line · cheapest · task 1', '- none', /Tests: "none" has no reason/],
  ['no task', /### 1\. Write[\s\S]*$/.exec(PLAN)[0], '', /no task/],
  ['task numbers that repeat', '### 2. Check', '### 1. Check', /number 1 is used twice/],
  ['task numbers that do not run', '### 2. Check', '### 3. Check', /must run 1, 2, 3/],
  ['an empty Realizes', '- **Realizes:** Delivered changes', '- **Realizes:**', /task 1: Realizes is empty/],
  ['an empty Do', '- **Do:** write the check', '- **Do:**', /task 2: Do is empty/],
  ['an empty Proof', '- **Proof:** the tests pass\n- **Where:** here, it', '- **Proof:**\n- **Where:** here, it', /task 2: Proof is empty/],
  ['an empty Where', '- **Where:** here, it is small', '- **Where:**', /task 2: Where is empty/],
  ['a Realizes that names no label', '- **Realizes:** the Measured by line', '- **Realizes:** the weather', /task 2: Realizes names none/],
];
for (const [name, from, to, re] of planCases) {
  test(`checkPlan reports ${name}`, () => {
    const text = typeof from === 'string' ? mutate(from, to) : PLAN.replace(from, to);
    const out = problems(text);
    assert.ok(out.some(p => re.test(p)), `no problem matches ${re}: ${JSON.stringify(out)}`);
  });
}
test('checkPlan reports a missing wanted item', () => {
  assert.ok(problems(PLAN, {item: null}).some(p => /the wanted item first-thing is not in the capability record/.test(p)));
});

// ---- the raw templates
test('the raw templates parse without throwing, and checkPlan reports their placeholders', () => {
  const planT = readFileSync(new URL('../../minimal-kit/records/plan.md', import.meta.url), 'utf8');
  const capT = readFileSync(new URL('../../minimal-kit/records/capability.md', import.meta.url), 'utf8');
  const p = parsePlan(planT), c = parseCapability(capT);
  assert.equal(c.wanted.length, 1);
  assert.ok(checkCapability(c, [], PH_CAP).some(x => /placeholder/.test(x)));
  const out = checkPlan(p, {item: null, deliveredLines: [], researchCount: 0, placeholders: PH_PLAN});
  assert.ok(out.some(x => /still holds the placeholder/.test(x)));
  for (const label of ['Delivered changes', 'Other lines affected', 'Decisions', 'Budget', 'Measured by']) {
    assert.ok(out.some(x => x.includes(`Meaning: "${label}" still holds the placeholder`)), `no placeholder reported for ${label}`);
  }
  assert.ok(out.some(x => /Tests still holds/.test(x)));
  assert.ok(out.some(x => /task \? still holds the placeholder "<task>"/.test(x)));
  assert.ok(out.some(x => /Research relied on: neither "none"/.test(x)), 'its only span is the `<n>` in code, so the unfilled value is found by its shape');
  assert.doesNotThrow(() => { parsePlan(''); parsePlan(null); checkPlan(parsePlan(''), {}); checkPlan(null); checkCapability(null); });
});

// ---- placeholders are the template's own
test('placeholdersOf: the innermost spans of a template, collapsed and unique', () => {
  assert.deepEqual(placeholdersOf('a <one\n  two> b <x <inner> y> <one two> `<n>`'), ['<one two>', '<inner>', '<n>']);
  assert.ok(PH_PLAN.includes('<the new line>') && PH_PLAN.includes('<n>') && PH_CAP.includes('<the boundary>'));
  assert.ok(!PH_PLAN.some(x => x.includes('<')  && x.slice(1).includes('<')), 'only innermost spans');
});
test('placeholderIn: a short span counts only outside code, a long one anywhere; no list checks nothing', () => {
  const list = ['<n>', '<the new line>'];
  assert.equal(placeholderIn('see D<n> here', list), '<n>');
  assert.equal(placeholderIn('run `notes add <n>` now', list), null);
  assert.equal(placeholderIn('`add: <the new\n line>`', list), '<the new line>');
  assert.equal(placeholderIn('<n>', []), null);
  assert.equal(placeholderIn('<n>', undefined), null);
});
const meaningWith = value => PLAN.replace('- **Budget:** one hour', `- **Budget:** ${value}`);
test('checkPlan: angle brackets of ordinary text are not placeholders; the template\'s own, left in place, are', () => {
  for (const ok of ['a < b and c > d', 'Map<string, number>', 'the <details> element', '`notes add <text>`', '`kit open <capability> <plan> --item <id>`'])
    assert.deepEqual(problems(meaningWith(ok)), [], ok);
  assert.ok(problems(meaningWith('<the boundary>'), {placeholders: [...PH_PLAN, '<the boundary>']}).some(x => /Budget" still holds the placeholder "<the boundary>"/.test(x)));
  assert.ok(problems(meaningWith('`add: <the new line>`')).some(x => /"Budget" still holds the placeholder "<the new line>"/.test(x)));
  assert.deepEqual(problems(meaningWith('<the boundary>'), {placeholders: undefined}), [], 'with no list nothing is checked');
});
test('checkCapability: ordinary angle brackets are not placeholders; `<the boundary>` left in place is', () => {
  const withLeaves = v => parseCapability(CAP.replace('- **Leaves out:** less.', `- **Leaves out:** ${v}`));
  for (const ok of ['a < b', 'Map<string, number>', '`kit open <capability> <plan> --item <id>`']) assert.deepEqual(checkCapability(withLeaves(ok), ['old-one'], PH_CAP), [], ok);
  assert.ok(checkCapability(withLeaves('<the boundary>'), ['old-one'], PH_CAP).some(x => /Leaves out still holds the placeholder "<the boundary>"/.test(x)));
  assert.deepEqual(checkCapability(withLeaves('<the boundary>'), ['old-one']), []);
});

// ---- Delivered changes: none
test('Delivered changes: the template\'s own none forms are accepted, with or without backticks', () => {
  const D = lines => mutate(/- \*\*Delivered changes:\*\*[\s\S]*?(?=- \*\*Other)/.exec(PLAN)[0], lines);
  for (const form of ['- **Delivered changes:** none, because it alters nothing\n', '- **Delivered changes:** `none, because it alters nothing`\n',
    '- **Delivered changes:**\n  - `none, because it alters nothing`\n', '- **Delivered changes:**\n  - none, because it alters nothing\n']) {
    const p = parsePlan(D(form));
    assert.deepEqual([p.delivered.none, p.delivered.noneReason, p.delivered.ops, p.delivered.bad], [true, 'it alters nothing', [], []], form);
    assert.deepEqual(problems(D(form)).filter(x => /Delivered/.test(x)), [], form);
  }
  assert.ok(problems(D('- **Delivered changes:**\n  - `none`\n')).some(x => /"none" has no reason/.test(x)));
});

// ---- Depends on: only the leading token of a sub-line
test('Depends on: backticked words in a reason are not dependencies; a value with no sub-line names its leading token', () => {
  const dep = v => parseCapability(`# Capability: x\n\n## Wanted\n\n### T\n\n- **Id:** t\n- **Depends on:** ${v}\n`).wanted[0].dependsOn;
  assert.deepEqual(dep('\n  - `a`: it needs `b` and `c`\n  - `d`: so'), ['a', 'd']);
  assert.deepEqual(dep('`a`: because of `b`'), ['a']);
  assert.deepEqual(dep('the items, such as `a`'), []);
});

// ---- changeParts with the plan tail
test('changeParts accepts the current line followed by its (plan `name`) tail as the quote', () => {
  assert.deepEqual(changeParts({op: 'change', n: 3, rest: 'Uses `git` for history. (plan `early`) → Uses git.'}, 'Uses `git` for history.', 'early'), {to: 'Uses git.'});
  assert.deepEqual(changeParts({op: 'remove', n: 3, rest: 'Uses `git` for history. (plan `early`), because gone'}, 'Uses `git` for history.', 'early'), {reason: 'gone'});
  assert.equal(changeParts({op: 'change', n: 3, rest: 'Uses `git` for history. (plan `other`) → x'}, 'Uses `git` for history.', 'early'), null);
  const p = PLAN.replace('change D1: Records are kept. →', 'change D1: Records are kept. (plan `early`) →');
  assert.deepEqual(problems(p).filter(x => /D1/.test(x)), []);
});

// ---- applyDelivered
const DFILE = '# Delivered: demo\n\nSome lead-in.\n\n- [D1] It starts (plan `p1`)\n- [D2] It stops (plan `p1`)\n\nA closing note.\n';
const add = text => ({op: 'add', text});
const chg = (n, rest) => ({op: 'change', n, rest});
const rem = (n, rest) => ({op: 'remove', n, rest});

test('applyDelivered: add to a new file', () => {
  for (const t of [null, '']) {
    const r = applyDelivered(t, [add('It works')], {capability: 'demo', plan: 'p2'});
    assert.deepEqual(r.problems, []);
    assert.equal(r.text, '# Delivered: demo\n\n- [D1] It works (plan `p2`)\n');
    assert.deepEqual(r.added, [{n: 1, text: 'It works'}]);
    assert.deepEqual(parseDelivered(r.text), [{n: 1, text: 'It works', plan: 'p2'}]);
  }
});

test('applyDelivered: add to an existing file keeps other lines', () => {
  const r = applyDelivered(DFILE, [add('It runs')], {capability: 'demo', plan: 'p2'});
  assert.deepEqual(r.problems, []);
  assert.equal(r.text, DFILE.replace('(plan `p1`)\n\n', '(plan `p1`)\n- [D3] It runs (plan `p2`)\n\n'));
  assert.match(r.text, /Some lead-in\.\n/);
  assert.match(r.text, /A closing note\.\n$/);
});

test('applyDelivered: change rewrites the line in place', () => {
  const r = applyDelivered(DFILE, [chg(1, '`It starts` → `It starts fast`')], {capability: 'demo', plan: 'p2'});
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.changed, [{n: 1, from: 'It starts', to: 'It starts fast'}]);
  assert.equal(r.text, DFILE.replace('- [D1] It starts (plan `p1`)', '- [D1] It starts fast (plan `p2`)'));
});

test('applyDelivered: remove keeps the number, and a later add does not reuse it', () => {
  const r = applyDelivered(DFILE, [rem(2, '`It stops`, because it never stops')], {capability: 'demo', plan: 'p2'});
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.removed, [{n: 2, text: 'It stops'}]);
  assert.match(r.text, /^- \[D2\] removed \(plan `p2`\)$/m);
  assert.deepEqual(parseDelivered(r.text).find(l => l.n === 2), {n: 2, text: 'removed', plan: 'p2'});
  // the last line removed: the highest number is still 2
  const r2 = applyDelivered(r.text, [add('Next')], {capability: 'demo', plan: 'p3'});
  assert.deepEqual(r2.added, [{n: 3, text: 'Next'}]);
});

test('applyDelivered: a quote that does not match leaves the text unchanged', () => {
  const r = applyDelivered(DFILE, [add('New'), chg(1, '`It begins` → `x`')], {capability: 'demo', plan: 'p2'});
  assert.equal(r.text, DFILE);
  assert.equal(r.problems.length, 1);
  assert.match(r.problems[0], /does not quote D1/);
  const missing = applyDelivered(DFILE, [rem(9, '`x`, because y')], {capability: 'demo', plan: 'p2'});
  assert.equal(missing.text, DFILE);
  assert.match(missing.problems[0], /D9 is not a Delivered line/);
});

test('applyDelivered: a change or remove of a removed line is a problem', () => {
  const gone = DFILE.replace('- [D2] It stops (plan `p1`)', '- [D2] removed (plan `p0`)');
  for (const op of [chg(2, '`removed` → `back`'), rem(2, '`removed`, because again')]) {
    const r = applyDelivered(gone, [op], {capability: 'demo', plan: 'p2'});
    assert.equal(r.text, gone);
    assert.match(r.problems[0], /D2 was removed/);
  }
});

test('applyDelivered: two ops in one call', () => {
  const r = applyDelivered(DFILE, [chg(2, 'It stops (plan `p1`) → It halts'), add('It resumes')], {capability: 'demo', plan: 'p2'});
  assert.deepEqual(r.problems, []);
  assert.deepEqual(parseDelivered(r.text), [
    {n: 1, text: 'It starts', plan: 'p1'}, {n: 2, text: 'It halts', plan: 'p2'}, {n: 3, text: 'It resumes', plan: 'p2'}]);
  assert.match(r.text, /A closing note\.\n$/);
});
