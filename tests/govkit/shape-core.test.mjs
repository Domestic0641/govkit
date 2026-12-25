// V1, V2: what a target shape and its purity rules are refused for. V5, V7: what a review's answers are refused for, and what the owner is shown.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseShape, shapeProblems, ruleProblems, shapeAgreed, answerForm, answerProblems, leftAnswers, shapeShown, RULES} from '../../govkit/bin/lib/shape-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {shownProblems} from '../../govkit/bin/lib/follow-up-core.mjs';

const TEMPLATE = `> When Kind is \`simplify\`; otherwise leave it out.
> \`pure\` decides and never touches files. Or \`- none: <why no code is restructured>\`.
- \`<path>\` · <pure | I/O | both: why it stays so> · <what it decides or does>`;
const PURE = '- `lib/a.mjs` · pure · decides';
const intent = (shape, kind = 'simplify') => ({strategy: `Kind: ${kind}`, targetShape: shape});
const refused = (shape, what) => {
  const out = shapeProblems(intent(shape));
  assert.match(out.join('\n'), what, String(shape));
  assert.match(out.at(-1), /^put this under "## Target shape" in # Intent:\n- `<path>` · <pure/);
};

test('V1: a cleanup with no shape, the template, or an incomplete line is refused with the form', () => {
  for (const shape of [undefined, '', TEMPLATE]) refused(shape, /needs `## Target shape`/);
  refused('- `lib/a.mjs` · decides', /does not give a module, its kind/);
  refused('- `lib/a.mjs` · pure · <what it decides or does>', /does not give/);
  refused('- `lib/a.mjs` · both · does', /is "both", so write why/);
  refused('- `lib/a.mjs` · both: <why> · does', /is "both", so write why/);
  for (const none of ['- none', '- none: <why no code is restructured>']) refused(none, /"none" needs why/);
  refused(`${PURE}\n${PURE}`, /is named twice/);
  refused(`${PURE}\n- none: nothing moves`, /keep one of them/);
});

test('V1: a filled shape and "none" with a reason pass; a line may run on', () => {
  for (const shape of [PURE, '- none: only names change', '- `a.mjs` · I/O · reads\n- `b.mjs` · both: too small to split · reads\n  and decides']) assert.deepEqual(shapeProblems(intent(shape)), [], shape);
  assert.deepEqual(parseShape('- `new: b.mjs` · both: small · reads\n  and decides').modules, [{path: 'b.mjs', kind: 'both', why: 'small', does: 'reads and decides'}]);
});

test('V1: other Kinds are never asked; an open change only when its Intent was edited', () => {
  for (const kind of ['fix', 'addition', 'portfolio']) assert.deepEqual(shapeProblems(intent(TEMPLATE, kind)), []);
  assert.deepEqual(shapeProblems(intent('', 'simplify'), {open: {intentChanged: false, openedAt: 'low'}}), []);
  assert.ok(shapeProblems(intent('', 'simplify'), {open: {intentChanged: true}}).length);
  assert.equal(shapeAgreed(`# Intent\n\n## Target shape\n${TEMPLATE}\n`), false);
  assert.equal(shapeAgreed(`# Intent\n\n## Target shape\n${PURE}\n`), true);
});

const plan = ({shape = PURE, rules = null, write = '`lib/check.mjs`', tasks = true} = {}) => parsePlan(`# Intent

## Target shape
${shape}

# Plan
${rules === null ? '' : `\n## Purity rules\n${rules}\n`}
## Tasks
${tasks ? `\n### 1. First\nWrite: ${write}\n- 1.1 (no file): done\n` : ''}`);
const rule = (file, words = 'no node:fs import', module = 'lib/a.mjs') => `- \`${module}\` · ${file} · ${words}`;

test('V2: a pure module needs a rule with a file, words and a place that will hold it', () => {
  const cases = [
    [null, /`lib\/a\.mjs` is pure and has no rule/],
    [rule('`lib/check.mjs`', 'x', 'lib/other.mjs'), /has no rule/],
    [rule('<file of the check>'), /`lib\/a\.mjs`: its rule names no file/],
    [rule('`lib/check.mjs`', ''), /`lib\/a\.mjs`: its rule has no words/],
    [rule('`lib/check.mjs`', 'already holds:'), /no words after "already holds:"/],
    [rule('`other/check.mjs`'), /other\/check\.mjs is not in the Write of the first task/],
  ];
  for (const [rules, what] of cases) {
    const out = ruleProblems(plan({rules}));
    assert.match(out[0] ?? '', what, String(rules));
    assert.match(out.at(-1), /^put this under "## Purity rules" in # Plan:\n- `<module>`/);
  }
});

test('V2: a written file, folder or new path, a rule that already holds, and a plan with no task pass', () => {
  for (const o of [
    {rules: rule('`lib/check.mjs`')},
    {rules: rule('`tools/check.mjs`'), write: '`tools/`'},
    {rules: rule('`new: tools/check.mjs`'), write: '`new: tools/check.mjs`'},
    {rules: rule('`other/check.mjs`', 'already holds: no node:fs import')},
    {rules: rule('`other/check.mjs`'), tasks: false},
    {shape: '- `lib/a.mjs` · I/O · reads'},
    {shape: '- none: nothing moves'},
  ]) assert.deepEqual(ruleProblems(plan(o)), [], JSON.stringify(o));
});

test('a long list of problems keeps the form to write whole and last', () => {
  const out = shownProblems([...shapeProblems(intent('')), ...Array.from({length: 9}, (_, i) => `p${i}`)]);
  assert.match(out, /\(and 2 more\)\.\nput this under "## Target shape"[\s\S]*- none: <why/);
});

const SHAPE = parseShape('- `a.mjs` · pure · decides\n- `b.mjs` · both: small · reads');
const LINES = {'a.mjs': 10, 'b.mjs': 5};
const answer = (path, rule, {verdict = 'met', mark = '', place = `\`${path}:2\``, why = 'the closest'} = {}) => `- ${mark}\`${path}\` · ${rule}: ${verdict} · ${place} · ${why}`;
const complete = (over = {}) => SHAPE.modules.flatMap(({path}) => RULES.map((rule, i) => over[`${path[0]}${i}`] ?? answer(path, rule)));
const judged = (lines, o = {}) => answerProblems({shape: SHAPE, body: `## Shape\n${lines.join('\n')}\n\n## Judgment\nok`, lines: o.lines ?? LINES, left: o.left ?? [], name: 'p1'});
const LEFT = [{path: 'a.mjs', rule: RULES[0], entry: 3, owner: 'leave it'}];

test('V5: a complete answer passes, with a range, a line that runs on, and a note on a "both" module\'s decisions', () => {
  assert.deepEqual(judged(complete()), []);
  assert.deepEqual(judged(complete({a0: answer('a.mjs', RULES[0], {place: '`a.mjs:2-10`'}), a1: '- `a.mjs` · pure decisions, thin I/O: met · `a.mjs:1`\n  · runs on', b1: answer('b.mjs', RULES[1], {verdict: 'not met', mark: '[note] '})})), []);
});

test('V5: each fault is refused by its module and rule', () => {
  const at = (o, what) => assert.match(judged(complete({a0: answer('a.mjs', RULES[0], o)})).join('\n'), new RegExp(`\`a\\.mjs\` · one owner: .*${what.source}`), JSON.stringify(o));
  at({verdict: 'mostly'}, /say "met" or "not met"/);
  at({place: '`<path>:<line>`'}, /names no place/);
  at({why: '<why this place comes closest>'}, /say why/);
  for (const place of ['`/etc/x:1`', '`../x:1`']) at({place}, /not a path inside/);
  at({place: '`plans/p1/change.md:1`'}, /own record/);
  at({place: '`c.mjs:1`'}, /not a file with lines/);
  for (const place of ['`a.mjs:0`', '`a.mjs:11`', '`a.mjs:5-3`']) at({place}, /has 10 lines/);
  at({place: 'missing'}, /is in the code/);
  at({verdict: 'not met'}, /needs "\[open\]"/);
  at({mark: '[open] '}, /never stands before "met"/);
  at({mark: '[note] ', verdict: 'not met'}, /stands only where/);
  at({mark: '[accepted] ', verdict: 'not met'}, /a review writes/);
  const all = complete();
  assert.match(judged(all.slice(1)).join(), /`a\.mjs` · one owner: no answer/);
  assert.match(judged([...all, all[0]]).join(), /one owner: answered twice/);
  assert.match(judged([...all, answer('z.mjs', RULES[0])]).join(), /`z\.mjs` · one owner: the target shape does not hold/);
  assert.match(judged([...all, answer('a.mjs', 'naming')]).join(), /not one of the rules/);
  assert.match(judged([...all, 'unchanged since entry 2']).join(), /is not an answer/);
});

test('V5: an agreed module that is not there is "not met", missing and open, also one agreed as both', () => {
  const lines = {'a.mjs': 10};
  const gone = mark => complete(Object.fromEntries(RULES.map((r, i) => [`b${i}`, answer('b.mjs', r, {verdict: 'not met', mark, place: 'missing'})])));
  assert.deepEqual(judged(gone('[open] '), {lines}), []);
  assert.equal(judged(gone('[note] '), {lines}).length, 4);
  assert.match(judged(complete(), {lines}).join(), /`b\.mjs` · one owner: the module is not in the code/);
  assert.match(answerForm(SHAPE, [], ['b.mjs']).join('\n'), /- \[open\] `b\.mjs` · one owner: not met · `missing`/);
});

test('V5: only a `## Shape` answer accepted with the owner\'s words is left, to be noted or met later', () => {
  const entry = (body, number = 3) => ({number, header: [{key: 'kind', value: 'delivery-review'}], body});
  const settled = (rule, status, tail) => `- [${status}] \`a.mjs\` · ${rule}: not met · \`a.mjs:2\` · too many · touches: delivery · why: fine${tail}`;
  const ledger = [entry(`## Shape\n${settled(RULES[0], 'accepted', ' · owner: "leave it"')}\n${settled(RULES[1], 'dropped', ' · owner: "x"')}\n${settled(RULES[2], 'accepted', '')}\n\n## Findings\n${settled(RULES[3], 'accepted', ' · owner: "y"')}`)];
  assert.deepEqual(leftAnswers(ledger), LEFT);
  assert.match(answerForm(SHAPE, LEFT)[0], /^- \[note\] `a\.mjs` · one owner: not met .*entry 3/);
  assert.deepEqual(judged(complete({a0: answer('a.mjs', RULES[0], {verdict: 'not met', mark: '[note] '})}), {left: LEFT}), []);
  assert.deepEqual(judged(complete(), {left: LEFT}), []);
  // The form's own words are no reason, with its place filled or its module gone.
  const untouched = answerForm(SHAPE, LEFT)[0];
  for (const why of [untouched, untouched.replace('<why this place comes closest> ', '')]) {
    assert.match(judged(complete({a0: why.replace('`<path>:<line>`', '`a.mjs:2`')}), {left: LEFT}).join(), /one owner: say why/);
  }
  const gone = answerForm(SHAPE, LEFT, ['a.mjs'])[0];
  assert.match(judged(complete({a0: gone}), {left: LEFT, lines: {'b.mjs': 5}}).join(), /one owner: say why/);
});

test('V7: the owner is shown each module, each "not met" with their words, or that nobody judged it', () => {
  const entry = (number, lines) => ({number, header: [{key: 'kind', value: 'delivery-review'}], body: `## Shape\n${lines.join('\n')}`});
  const first = entry(3, [`${answer('a.mjs', RULES[0], {verdict: 'not met', mark: '[accepted] '})} · owner: "leave it"`]);
  const last = entry(5, complete({a0: answer('a.mjs', RULES[0], {verdict: 'not met', mark: '[note] ', why: 'two owners'}), b1: answer('b.mjs', RULES[1], {verdict: 'not met', mark: '[note] '})}));
  const shown = shapeShown(SHAPE, [first, last]);
  assert.match(shown, /entry 5/);
  assert.match(shown, /- `a\.mjs`: 3 of 4 rules met \(pure decisions, thin I\/O at `a\.mjs:2`;/);
  assert.match(shown, /- `b\.mjs`: 3 of 4 rules met/);
  assert.match(shown, /not met: one owner · `a\.mjs:2` · two owners · left with the owner's yes: "leave it"/);
  assert.match(shown, /agreed in the Intent as doing both/);
  assert.doesNotMatch(shown, /^- \[/m);
  for (const ledger of [[], [entry(1, [])]]) assert.match(shapeShown(SHAPE, ledger), /nobody judged/);
  assert.equal(shapeShown(parseShape('- none: nothing moves'), [last]), '');
});
