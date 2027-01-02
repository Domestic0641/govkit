// V1, V2: what a target shape and its purity rules are refused for. V5, V7: what a review's answers are refused for, and what the owner is shown.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseShape, shapeProblems, parseRemovals, removalProblems, removalTaskProblems, ruleProblems, lengthProblems, missedLengths, lengthsLine, shapeAgreed, answerForm, answerProblems, leftAnswers, latestShapeAnswers, shapeShown, shapeLines, pureFilesOf, reportedPureOf, pureListOf, reconcilePure, changedLineRanges, RULES} from '../../govkit/bin/lib/shape-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {shownProblems} from '../../govkit/bin/lib/follow-up-core.mjs';
import {outsideWrite} from '../../govkit/bin/lib/hand-core.mjs';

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
  assert.deepEqual(answerForm(parseShape('')), []);
  assert.deepEqual(answerForm(parseShape('- none: only tests change')), []);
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

test('V8: a joined shape line answers each pair, enforces refusals, shows once, and stays agreed per pair', () => {
  const joined = (mods, rules, {mark = '[open] ', verdict = 'not met', place = '`a.mjs:2`', why = 'shared fault'} = {}) => `- ${mark}${mods} · ${rules}: ${verdict} · ${place} · ${why}`;
  const rest = ['a.mjs', 'b.mjs'].flatMap(p => [RULES[1], RULES[3]].map(r => answer(p, r)));
  const ok = [joined('`a.mjs`, `b.mjs`', `${RULES[0]}; ${RULES[2]}`), ...rest];
  assert.deepEqual(judged(ok), []);

  // Refusals: duplicate across lines, duplicate inside line, unknown module, unknown rule, verdict "met", missing pair.
  assert.match(judged([...ok, answer('a.mjs', RULES[0], {verdict: 'not met', mark: '[open] '})]).join('\n'), /`a\.mjs` · one owner: answered twice/);
  assert.match(judged([joined('`a.mjs`, `a.mjs`', RULES[0]), ...complete().filter(l => !l.includes(`\`a.mjs\` · ${RULES[0]}`))]).join('\n'), /`a\.mjs` · one owner: answered twice/);
  assert.match(judged([joined('`a.mjs`, `z.mjs`', RULES[0]), ...complete().filter(l => !l.includes(`\`a.mjs\` · ${RULES[0]}`))]).join('\n'), /`z\.mjs` · one owner: the target shape does not hold/);
  assert.match(judged([joined('`a.mjs`, `b.mjs`', `${RULES[0]}; naming`), ...complete().filter(l => !l.includes(RULES[0]))]).join('\n'), /`a\.mjs` · naming: not one of the rules/);
  assert.match(judged([joined('`a.mjs`, `b.mjs`', RULES[0], {mark: '', verdict: 'met'}), ...complete().filter(l => !l.includes(RULES[0]))]).join('\n'), /a joined line is only for "not met"/);
  assert.match(judged([joined('`a.mjs`, `b.mjs`', RULES[0]), ...rest]).join('\n'), /`a\.mjs` · deep modules: no answer/);

  // leftAnswers returns every pair from a settled joined line, so a later review can mark each pair [note] and answerForm pre-marks them.
  const entry = (number, lines) => ({number, header: [{key: 'kind', value: 'delivery-review'}], body: `## Shape\n${lines.join('\n')}`});
  const settled = entry(3, [`${joined('`a.mjs`, `b.mjs`', `${RULES[0]}; ${RULES[2]}`, {mark: '[accepted] '})} · touches: delivery · why: fine · owner: "leave both"`, ...rest]);
  const left = leftAnswers([settled]);
  assert.deepEqual(left.map(x => [x.path, x.rule, x.owner]), [['a.mjs', RULES[0], 'leave both'], ['a.mjs', RULES[2], 'leave both'], ['b.mjs', RULES[0], 'leave both'], ['b.mjs', RULES[2], 'leave both']]);
  const later = [joined('`a.mjs`, `b.mjs`', `${RULES[0]}; ${RULES[2]}`, {mark: '[note] '}), ...rest];
  assert.deepEqual(judged(later, {left}), []);
  const shown = shapeShown(SHAPE, [settled, entry(5, later)]);
  assert.match(shown, /- `a\.mjs`: 2 of 4 rules met/);
  assert.match(shown, /- `b\.mjs`: 2 of 4 rules met/);
  assert.equal((shown.match(/shared fault/g) ?? []).length, 1);
  assert.match(shown, /not met: one owner; deep modules · `a\.mjs:2` · shared fault · left with the owner's yes: "leave both"/);
  assert.match(shown, /not met: one owner; deep modules · see `a\.mjs`/);
});

test('V3: pureFilesOf, reportedPureOf, pureListOf and shapeLines keep pure-list lines separate from answers', () => {
  const p = plan({shape: '- `src/app/core/orders.py` · pure · computes\n- `src/app/io.py` · I/O · reads', rules: '- `src/app/core/orders.py` · `pyproject.toml` · no fs import'});
  assert.deepEqual(pureFilesOf(p), ['pyproject.toml']);
  assert.deepEqual(reportedPureOf('ok\n    For review: pure modules (pyproject.toml): app.core, app.extra\n'), [{source: 'pyproject.toml', items: ['app.core', 'app.extra']}]);
  assert.deepEqual(reportedPureOf('For review: pure modules (pyproject.toml): none'), [{source: 'pyproject.toml', items: []}]);
  const body = `## Shape\nPure list: pyproject.toml: app.core, app.extra\n- Extra pure: \`app.extra\` · helper\n${answer('src/app/core/orders.py', RULES[0])}`;
  assert.equal(pureListOf(body), 'Pure list: pyproject.toml: app.core, app.extra');
  assert.equal(shapeLines(body).length, 1);
});

test('V3: reconcilePure matches package selectors, flags strict-superset extras, source mismatches, missing members, and missing files', () => {
  const pyShape = parseShape('- `src/app/core/orders.py` · pure · computes');
  const ok = reconcilePure({shape: pyShape, pureFiles: ['pyproject.toml'], missingFiles: [], reported: [{source: 'pyproject.toml', items: ['app.core', 'app.extra']}]});
  assert.deepEqual(ok.uncovered, []);
  assert.deepEqual(ok.extra, ['app.extra']);
  assert.equal(ok.needsFinding, false);

  const prefixed = reconcilePure({shape: pyShape, pureFiles: ['pyproject.toml'], missingFiles: [], reported: [{source: 'pyproject.toml [tool.structure].pure', items: ['app.core']}]});
  assert.deepEqual(prefixed.sourceMismatch, []);
  assert.equal(prefixed.needsFinding, false);
  assert.equal(prefixed.line, 'Pure list: pyproject.toml [tool.structure].pure: app.core');

  const bareName = reconcilePure({shape: parseShape('- `src/orders.py` · pure · computes'), pureFiles: ['pyproject.toml'], missingFiles: [], reported: [{source: 'pyproject.toml', items: ['orders.py']}]});
  assert.deepEqual(bareName.uncovered, []);
  assert.deepEqual(bareName.extra, []);

  const mismatch = reconcilePure({shape: pyShape, pureFiles: ['pyproject.toml'], missingFiles: [], reported: [{source: 'other.toml [tool.structure].pure', items: ['app.core']}]});
  assert.deepEqual(mismatch.sourceMismatch, ['other.toml [tool.structure].pure']);
  assert.equal(mismatch.needsFinding, true);

  const memberShape = parseShape('- `src/app/core/orders.py:price` · pure · prices');
  const missingMember = reconcilePure({shape: memberShape, pureFiles: ['pyproject.toml'], missingFiles: [], reported: [{source: 'pyproject.toml', items: ['app.core.orders.total']}]});
  assert.deepEqual(missingMember.uncovered, ['src/app/core/orders.py:price']);
  assert.deepEqual(missingMember.extra, ['app.core.orders.total']);
  assert.equal(missingMember.needsFinding, true);

  const missingFile = reconcilePure({shape: pyShape, pureFiles: ['pyproject.toml'], missingFiles: ['pyproject.toml'], reported: []});
  assert.equal(missingFile.line, 'Pure list: missing (pyproject.toml)');
  assert.equal(missingFile.needsFinding, true);
});

test('V3: answerForm and answerProblems enforce Pure list, Extra pure dispositions, and [open] findings on gaps; shapeShown displays Pure list', () => {
  const pureShape = parseShape('- `src/app/core/orders.py` · pure · computes');
  const pyLines = {'src/app/core/orders.py': 10};
  const pure = {pureFiles: ['pyproject.toml'], missingFiles: [], reported: [{source: 'pyproject.toml', items: ['app.core', 'app.extra']}]};
  const form = answerForm(pureShape, [], [], pure).join('\n');
  assert.match(form, /^> Check the reported pure list/m);
  assert.match(form, /^Pure list: pyproject\.toml: app\.core, app\.extra$/m);
  assert.match(form, /^- Extra pure: `app\.extra` · <disposition>$/m);

  const ans = RULES.map(r => answer('src/app/core/orders.py', r)).join('\n');
  const run = (extra, findings = 'none') => answerProblems({shape: pureShape, body: `## Shape\n${extra}\n${ans}\n\n## Findings\n${findings}`, lines: pyLines, pure});
  assert.deepEqual(run('Pure list: pyproject.toml: app.core, app.extra\n- Extra pure: `app.extra` · pure helper'), []);
  assert.deepEqual(run('Pure list: pyproject.toml: app.core, app.extra\n- Extra pure: `app.extra` · <disposition>', '- [open] agreed: app.extra is not in Target shape · instead: drop or agree it'), []);
  assert.match(run('Pure list: pyproject.toml: app.core, app.extra\n- Extra pure: `app.extra` · <disposition>').join('\n'), /Extra pure `app\.extra`/);
  assert.match(run('Pure list: pyproject.toml: app.core').join('\n'), /Pure list: must match the stored delivery check/);
  const gap = {pureFiles: ['pyproject.toml'], missingFiles: ['pyproject.toml'], reported: []};
  const runGap = findings => answerProblems({shape: pureShape, body: `## Shape\nPure list: missing (pyproject.toml)\n${ans}\n\n## Findings\n${findings}`, lines: pyLines, pure: gap});
  assert.match(runGap('none').join('\n'), /missing check file.*add an \[open\] finding/);
  assert.deepEqual(runGap('- [open] agreed: pyproject.toml missing · instead: restore it'), []);
  const entry = {number: 7, header: [{key: 'kind', value: 'delivery-review'}], body: `## Shape\nPure list: pyproject.toml: app.core\n${ans}`};
  assert.match(shapeShown(pureShape, [entry]), /- Pure list: pyproject\.toml: app\.core$/m);
});
test('V3: older-code [note] allowed on untouched lines marked older, refused on touched/deletion/new/I-O/symbol', () => {
  const s = parseShape('- `a.mjs` · pure · splits `parseIt`\n- `io.mjs` · I/O · reads\n- `b.mjs` · both: small · runs'), lines = {'a.mjs': 10, 'io.mjs': 10, 'b.mjs': 10};
  const base = s.modules.flatMap(({path}) => RULES.map(r => answer(path, r)));
  const check = (over, opts = {}) => answerProblems({shape: s, body: `## Shape\n${base.map(l => over[l.split('·')[0].trim() + '|' + l.split('·')[1].split(':')[0].trim()] ?? l).join('\n')}`, lines, ...opts});
  const note = (p, r, o = {}) => answer(p, r, {verdict: 'not met', mark: '[note] ', why: 'older helper', ...o}), k = (p, r) => `- \`${p}\`|${r}`;
  const diff = (p, h) => changedLineRanges(`+++ b/${p}\n${h}\n`);
  assert.deepEqual(changedLineRanges('+++ b/a.mjs\n@@ -2,0 +2,1 @@\n@@ -5,2 +4,0 @@\n@@ -1,1 +0,0 @@\n+++ /dev/null\n@@ -1,1 +0,0 @@\n'), {'a.mjs': [[2, 2], [4, 5], [1, 1]]});
  assert.deepEqual(check({[k('a.mjs', RULES[0])]: note('a.mjs', RULES[0])}, {changed: {}}), []);
  assert.deepEqual(check({[k('b.mjs', RULES[0])]: note('b.mjs', RULES[0])}, {changed: {}}), []);
  for (const [p, r, extra, opts] of [
    ['a.mjs', RULES[0], {}, {}], ['a.mjs', RULES[0], {why: 'left alone'}, {changed: {}}],
    ['a.mjs', RULES[0], {place: '`a.mjs:2`'}, {changed: diff('a.mjs', '@@ -2,1 +2,1 @@')}],
    ['a.mjs', RULES[0], {place: '`a.mjs:5`'}, {changed: diff('a.mjs', '@@ -5,1 +4,0 @@')}],
    ['a.mjs', RULES[0], {place: '`a.mjs:3`'}, {changed: diff('a.mjs', '@@ -0,0 +1,10 @@')}],
    ['a.mjs', RULES[1], {}, {changed: {}}], ['io.mjs', RULES[1], {}, {changed: {}}],
    ['a.mjs', RULES[0], {why: 'older `parseIt` left alone'}, {changed: {}}],
    ['a.mjs', RULES[0], {}, {changed: {}, namedAt: () => 'function parseIt(x) {}'}],
  ]) assert.match(check({[k(p, r)]: note(p, r, extra)}, opts).join('\n'), /stands only where/, `${p} ${r} ${JSON.stringify(extra)}`);
  const ent = {number: 2, header: [{key: 'kind', value: 'delivery-review'}], body: `## Shape\n${base.map(l => l.includes('`b.mjs` · one owner') ? note('b.mjs', RULES[0]) : l.includes('`b.mjs` · pure decisions') ? note('b.mjs', RULES[1]) : l).join('\n')}`};
  const shown = shapeShown(s, [ent]);
  assert.match(shown, /one owner.*older code, noted for follow-up/);
  assert.match(shown, /pure decisions, thin I\/O.*agreed in the Intent as doing both/);
});

const lengthPlan = ({shape = PURE, lengths = null} = {}) => parsePlan(`# Intent

## Target shape
${shape}

# Plan
${lengths === null ? '' : `\n## Expected lengths\n${lengths}\n`}
## Tasks
### 1. First
Write: \`lib/a.mjs\`
- 1.1 (no file): done
`);

test('V1: lengthProblems refuses missing, malformed, repeated and unknown lines with the form; no shape, none and filled pass', () => {
  const cases = [
    [null, /`lib\/a\.mjs` has no expected length/],
    ['- `lib/a.mjs` · 100', /does not give a module, lines today and lines expected/],
    ['- `lib/a.mjs` · 100 → 120\n- `lib/a.mjs` · 100 → 130', /`lib\/a\.mjs` is named twice/],
    ['- `lib/a.mjs` · 100 → 120\n- `lib/other.mjs` · 10 → 20', /`lib\/other\.mjs` is not in Target shape/],
  ];
  for (const [lengths, what] of cases) {
    const out = lengthProblems(lengthPlan({lengths}));
    assert.match(out[0] ?? '', what, String(lengths));
    assert.match(out.at(-1), /^put this under "## Expected lengths" in # Plan:\n- `<module>` · <lines today> → <lines expected>$/);
  }
  for (const o of [
    {shape: '', lengths: null},
    {shape: '- none: nothing moves', lengths: null},
    {lengths: '- `new: ./lib/a.mjs` · 1,000 → 2,700'},
  ]) assert.deepEqual(lengthProblems(lengthPlan(o)), [], JSON.stringify(o));
});

test('V2: missedLengths uses integer math (>10% and >50 lines) and lengthsLine formats each case', () => {
  const p = lengthPlan({shape: '- `a.mjs` · pure · a\n- `b.mjs` · pure · b\n- `c.mjs` · pure · c', lengths: '- `a.mjs` · 2,000 → 2,700\n- `b.mjs` · 100 → 100\n- `c.mjs` · 0 → 0'});
  assert.deepEqual(missedLengths(p, {'a.mjs': 3030, 'b.mjs': 160, 'c.mjs': 51}), [{path: 'a.mjs', expected: 2700, actual: 3030, waiver: 'a.mjs at 3030 lines'}, {path: 'b.mjs', expected: 100, actual: 160, waiver: 'b.mjs at 160 lines'}, {path: 'c.mjs', expected: 0, actual: 51, waiver: 'c.mjs at 51 lines'}]);
  assert.deepEqual([149, 150, 80].flatMap(n => missedLengths(lengthPlan({lengths: '- `lib/a.mjs` · 100 → 100'}), {'lib/a.mjs': n})), []);
  assert.deepEqual(missedLengths(lengthPlan({lengths: '- `lib/a.mjs` · 100 → 610'}), {'lib/a.mjs': 671}), []);
  assert.deepEqual([...missedLengths(lengthPlan({lengths: '- `lib/a.mjs` · 100 → 100'}), {}), ...missedLengths(lengthPlan({lengths: '- `lib/a.mjs` · 0 → 0'}), {'lib/a.mjs': 50}), ...missedLengths(lengthPlan({lengths: '- `lib/a.mjs` · 0 → 0'}), {'lib/a.mjs': 0}), ...missedLengths(lengthPlan({lengths: null}), {'lib/a.mjs': 200})], []);
  assert.equal(lengthsLine(lengthPlan({lengths: null}), {}), '');
  assert.equal(lengthsLine(p, {'a.mjs': 3030, 'b.mjs': 110, 'c.mjs': 0}), '- Expected lengths: `a.mjs` 2000 → 2700, now 3030 (miss); `b.mjs` 100 → 100, now 110; `c.mjs` 0 → 0, now 0');
  assert.equal(lengthsLine(p, {'a.mjs': 3030}), '- Expected lengths: `a.mjs` 2000 → 2700, now 3030 (miss); `b.mjs` 100 → 100 (missing); `c.mjs` 0 → 0 (missing)');
  for (const shape of ['', '- none: nothing moves']) {
    const noShape = lengthPlan({shape, lengths: '- `search.txt` · 0 → 100'});
    assert.deepEqual(lengthProblems(noShape), [], shape || 'absent');
    assert.deepEqual(missedLengths(noShape, {'search.txt': 200}), [], shape || 'absent');
    assert.equal(lengthsLine(noShape, {'search.txt': 200}), '', shape || 'absent');
  }
});

const REMOVAL_TEMPLATE = `> Search before reshaping.
- Searched: \`<command>\` · <folders it covered> · <how many it named, how many nothing uses, and why the rest are in use>
- By name: <how use through settings, names in text or a scheduler was looked for, and what was found>
- Unused: \`<path>\` · <what can go> · <evidence that nothing uses it> · <remove | keep: why>
- Used: \`<path>\` · <feature, option or setting> · <who uses it, and why it may not be worth keeping> · <remove | keep: why>`;
const SEARCHED = '- Searched: `knip` · `govkit/bin/` · 2 named, 1 unused, 1 in use by CLI';
const BY_NAME = '- By name: rg for name in govkit/ and tests/; none found';
const UNUSED = '- Unused: `lib/dead.mjs` · old helper · 0 imports · remove';
const USED = '- Used: `lib/opt.mjs` · legacy flag · used by tests only · keep: still tested';
const remIntent = (removals, {kind = 'simplify', shape = PURE, late = false} = {}) => ({strategy: `Kind: ${kind}`, targetShape: shape, removals, removalsLate: late});
const remRefused = (removals, what, opts) => {
  const out = removalProblems(remIntent(removals, opts));
  assert.match(out.join('\n'), what, String(removals));
  assert.match(out.at(-1), /^put this under "## Removals" in # Intent:\n- Searched: `<command>`[\s\S]*\nor, in place of the last two: - none: <why nothing can go>$/);
};

test('V1: removals check refuses missing, template, incomplete, late and unknown lines with the form', () => {
  for (const r of [undefined, '', REMOVAL_TEMPLATE]) remRefused(r, /the Intent needs `## Removals` before its shape/);
  remRefused(`${BY_NAME}\n${UNUSED}`, /lacks a `Searched` line/);
  remRefused(`- Searched: knip · lib/ · 0\n${BY_NAME}\n${UNUSED}`, /Searched line lacks a command in backticks/);
  remRefused(`- Searched: \`knip\` · · 0\n${BY_NAME}\n${UNUSED}`, /Searched line lacks folders/);
  remRefused(`- Searched: \`knip\` · lib/\n${BY_NAME}\n${UNUSED}`, /Searched line lacks a result/);
  remRefused(`${SEARCHED}\n${UNUSED}`, /lacks a `By name` line/);
  remRefused(`${SEARCHED}\n- By name: <empty>\n${UNUSED}`, /By name line lacks/);
  remRefused(`${SEARCHED}\n${BY_NAME}`, /name each piece that could go, or "none" and why/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n- none`, /"none" needs why/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n- none: <why nothing can go>`, /"none" needs why/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n${UNUSED}\n- none: nothing`, /keep one of them/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n- Unused: dead.mjs · old · 0 imports · remove`, /does not give path/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n- Unused: \`dead.mjs\` · old · · remove`, /does not give evidence/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n- Unused: \`dead.mjs\` · old · 0 imports`, /does not give `remove` or `keep: <why>`/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n- Used: \`opt.mjs\` · flag · tests · keep`, /does not give `remove` or `keep: <why>`/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n- Unused: \`dead.mjs\` · · 0 imports · remove`, /does not give what can go/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n- Unused: \`dead.mjs\` · old\n- none: nothing`, /keep one of them/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n- Delete: \`dead.mjs\``, /"- Delete: `dead\.mjs`" is none of the four kinds/);
  remRefused(`${SEARCHED}\n${BY_NAME}\nstray prose`, /"stray prose" is none of the four kinds/);
  remRefused(`${SEARCHED}\n${BY_NAME}\n${UNUSED}`, /put `## Removals` before `## Target shape`/, {late: true});
});

test('V1: full removals and "none" with search pass; other Kinds, shape "none", and lone removals are not asked or late', () => {
  assert.deepEqual(removalProblems(remIntent(`${SEARCHED}\n${BY_NAME}\n${UNUSED}\n${USED}`)), []);
  assert.deepEqual(removalProblems(remIntent(`${SEARCHED}\n${BY_NAME}\n- none: everything named is called`)), []);
  assert.deepEqual(parseRemovals(`${SEARCHED}\n${BY_NAME}\n${UNUSED}\n${USED}`).remove, ['lib/dead.mjs']);
  for (const kind of ['fix', 'addition', 'portfolio']) assert.deepEqual(removalProblems(remIntent('', {kind})), []);
  assert.deepEqual(removalProblems(remIntent('', {shape: '- none: only names change'})), []);
  const lone = parsePlan(`# Intent\n\n## Removals\n${SEARCHED}\n${BY_NAME}\n- none: ok\n`);
  assert.equal(lone.intent.removalsLate, false);
  const late = parsePlan(`# Intent\n\n## Target shape\n${PURE}\n\n## Removals\n${SEARCHED}\n`);
  assert.equal(late.intent.removalsLate, true);
});

test('V1: a command or path of spaces or a placeholder is refused; shell signs in a command are not', () => {
  for (const command of ['` `', '`<command>`']) remRefused(`- Searched: ${command} · lib/ · 0\n${BY_NAME}\n${UNUSED}`, /lacks a command in backticks/);
  for (const path of ['` `', '`<path>`']) remRefused(`${SEARCHED}\n${BY_NAME}\n- Unused: ${path} · old · 0 imports · remove`, /does not give path/);
  assert.deepEqual(removalProblems(remIntent(`- Searched: \`knip --reporter json > report.json\` · lib/ · 0\n${BY_NAME}\n${UNUSED}`)), []);
});

test('V1: a second removals section is read with the first, so nothing in it is lost', () => {
  const second = `## Removals\n${UNUSED}\n\n`, two = late => parsePlan(`# Intent\n\n## Strategy check\nKind: simplify\n\n## Removals\n${SEARCHED}\n${BY_NAME}\n- none: ok\n\n${late ? '' : second}## Target shape\n${PURE}\n\n${late ? second : ''}`).intent;
  for (const late of [true, false]) assert.match(removalProblems(two(late)).join('\n'), /keep one of them/);
  assert.match(removalProblems(two(true)).join('\n'), /put `## Removals` before/);
});

test('V2: open change is asked only when Intent was edited; bound queued approval is not asked', () => {
  assert.deepEqual(removalProblems(remIntent(''), {open: {intentChanged: false}}), []);
  assert.ok(removalProblems(remIntent(''), {open: {intentChanged: true}}).length);
  assert.deepEqual(removalProblems(remIntent(''), {bound: true}), []);
});

test('V3: plan task 1 must write every piece marked remove; exact, folder, ./, keep, no section and no tasks pass', () => {
  const remPlan = ({shape = PURE, removals = `${SEARCHED}\n${BY_NAME}\n${UNUSED}\n${USED}`, write = '`lib/a.mjs`', tasks = true} = {}) => parsePlan(`# Intent
${removals === null ? '' : `\n## Removals\n${removals}\n`}
## Target shape
${shape}

# Plan
## Tasks
${tasks ? `\n### 1. First\nWrite: ${write}\n- 1.1 (no file): done\n` : ''}`);
  assert.match(removalTaskProblems(remPlan()).join('\n'), /`lib\/dead\.mjs`.*add it to the Write of the first task/);
  assert.equal(removalTaskProblems(remPlan({removals: `${SEARCHED}\n${BY_NAME}\n${UNUSED}\n${UNUSED}`})).length, 1, 'a file with two pieces is named once');
  for (const o of [
    {write: '`lib/dead.mjs`'},
    {write: '`./lib/dead.mjs`'},
    {write: '`lib/`'},
    {removals: `${SEARCHED}\n${BY_NAME}\n${USED}`},
    {removals: null},
    {tasks: false},
    {shape: '- none: only names change'},
  ]) assert.deepEqual(removalTaskProblems(remPlan(o)), [], JSON.stringify(o));
  // The worker's return is held to the same path, and a protected one stays refused.
  const granted = write => remPlan({write}).tasks[0].write.map(p => p.path);
  assert.deepEqual(outsideWrite({changed: ['lib/dead.mjs'], write: granted('`./lib/dead.mjs`')}), {stop: false, extra: []});
  for (const bad of ['./.git/x', './../x']) assert.equal(outsideWrite({changed: [bad.slice(2)], write: granted(`\`${bad}\``)}).stop, true, bad);
  // ruleProblems also accepts ./ before a check file path
  assert.deepEqual(ruleProblems(plan({rules: rule('`lib/check.mjs`'), write: '`./lib/check.mjs`'})), []);
});

test('V4: reconcilePure omits untouched pre-existing pure modules from Extra pure when touched is given', () => {
  const pyShape = parseShape('- `src/app/core/orders.py` · pure · computes');
  const reported = [{source: 'pyproject.toml', items: ['app.core', 'app.old', 'app.new']}];
  const rec = reconcilePure({shape: pyShape, pureFiles: ['pyproject.toml'], reported, touched: ['src/app/new/helper.py']});
  assert.deepEqual(rec.extra, ['app.new']);
  assert.deepEqual(reconcilePure({shape: pyShape, pureFiles: ['pyproject.toml'], reported, touched: []}).extra, []);
  // Without touched, all extras remain reported.
  assert.deepEqual(reconcilePure({shape: pyShape, pureFiles: ['pyproject.toml'], reported}).extra, ['app.old', 'app.new']);
});

test('V4: empty fix-check scope emits and accepts carry-forward line, and joined owner-left finding keeps explanation when first path passes', () => {
  const two = parseShape('- `a.mjs` · I/O · reads\n- `b.mjs` · I/O · writes');
  const lines = {'a.mjs': 10, 'b.mjs': 10};
  const emptyForm = answerForm(two, [], [], null, [], 4).join('\n');
  assert.equal(emptyForm, '- Shape unchanged since entry 4');
  assert.deepEqual(answerProblems({shape: two, body: '## Shape\n- Shape unchanged since entry 4', lines, scoped: [], prevEntry: 4}), []);
  assert.ok(answerProblems({shape: two, body: '## Shape\n- Shape unchanged since entry 99', lines, scoped: [], prevEntry: 4}).length > 0, 'rejects mistyped entry number');
  assert.ok(answerProblems({shape: two, body: '## Shape\n- Shape unchanged since entry 4', lines, scoped: ['a.mjs'], prevEntry: 4}).length > 0);

  const entry = (number, bodyLines) => ({number, header: [{key: 'kind', value: 'delivery-review'}], body: `## Shape\n${bodyLines.join('\n')}`});
  const first = entry(3, [
    `- [accepted] \`a.mjs\`, \`b.mjs\` · ${RULES[0]}: not met · \`a.mjs:2\` · shared helper · owner: "leave for now"`,
    ...RULES.slice(1).map(r => answer('a.mjs', r)),
    ...RULES.slice(1).map(r => answer('b.mjs', r)),
  ]);
  const second = entry(5, RULES.map(r => answer('a.mjs', r)));
  const shown = shapeShown(two, [first, second]);
  assert.match(shown, /- `a\.mjs`: 4 of 4 rules met/);
  assert.match(shown, /- `b\.mjs`: 3 of 4 rules met [^\n]+\n {2}- not met: one owner · `a\.mjs:2` · shared helper · left with the owner's yes: "leave for now"/);
  assert.doesNotMatch(shown, /see `a\.mjs`/);
});

test('V4: all pure modules in ## Purity rules covers every pure module in ruleProblems and pureFilesOf', () => {
  const twoPure = '- `lib/a.mjs` · pure · decides\n- `lib/b.mjs` · pure · formats';
  const p = plan({shape: twoPure, rules: '- `all pure modules` · `tools/check.mjs` · already holds: no node:fs import'});
  assert.deepEqual(ruleProblems(p), []);
  assert.deepEqual(pureFilesOf(p), ['tools/check.mjs']);
  // Per-module rule overrides all pure modules for that module.
  const overridden = plan({shape: twoPure, rules: '- `lib/a.mjs` · `tools/a.mjs` · already holds: custom\n- all pure modules · `tools/check.mjs` · already holds: default'});
  assert.deepEqual(ruleProblems(overridden), []);
  assert.deepEqual(pureFilesOf(overridden), ['tools/a.mjs', 'tools/check.mjs']);
});

test('V4: scoped answerForm and answerProblems require only scoped modules; shapeShown merges newest answer per (module, rule)', () => {
  const three = parseShape('- `a.mjs` · pure · decides\n- `b.mjs` · I/O · reads\n- `c.mjs` · I/O · writes');
  const lines = {'a.mjs': 10, 'b.mjs': 5, 'c.mjs': 5};
  // Scoped form lists only a.mjs and b.mjs (e.g. a.mjs had [corrected] not met, b.mjs was touched, c.mjs untouched & met).
  const form = answerForm(three, [], [], null, ['a.mjs', 'b.mjs']).join('\n');
  assert.match(form, /`a\.mjs` · one owner/);
  assert.match(form, /`b\.mjs` · one owner/);
  assert.doesNotMatch(form, /`c\.mjs`/);

  const ansFor = p => RULES.map(r => answer(p, r)).join('\n');
  assert.deepEqual(answerProblems({shape: three, body: `## Shape\n${ansFor('a.mjs')}\n${ansFor('b.mjs')}`, lines, scoped: ['a.mjs', 'b.mjs']}), []);
  assert.match(answerProblems({shape: three, body: `## Shape\n${ansFor('b.mjs')}`, lines, scoped: ['a.mjs', 'b.mjs']}).join('\n'), /`a\.mjs` · one owner: no answer/);

  const entry = (number, bodyLines) => ({number, header: [{key: 'kind', value: 'delivery-review'}], body: `## Shape\n${bodyLines.join('\n')}`});
  const first = entry(3, [
    'Pure list: tools/purity.mjs: a',
    answer('a.mjs', RULES[0], {verdict: 'not met', mark: '[corrected] ', why: 'was coupled'}),
    ...RULES.slice(1).map(r => answer('a.mjs', r)),
    ...RULES.map(r => answer('b.mjs', r)),
    ...RULES.map(r => answer('c.mjs', r)),
  ]);
  const second = entry(5, [
    ...RULES.map(r => answer('a.mjs', r, {why: 'now clean'})),
    answer('b.mjs', RULES[0], {why: 'updated'}),
    ...RULES.slice(1).map(r => answer('b.mjs', r)),
  ]);
  const merged = latestShapeAnswers([first, second]);
  assert.equal(merged.find(x => x.path === 'a.mjs' && x.rule === RULES[0]).verdict, 'met');
  assert.equal(merged.find(x => x.path === 'c.mjs' && x.rule === RULES[0]).verdict, 'met');
  const shown = shapeShown(three, [first, second]);
  assert.match(shown, /entry 5/);
  assert.match(shown, /- `a\.mjs`: 4 of 4 rules met/);
  assert.match(shown, /- `b\.mjs`: 4 of 4 rules met/);
  assert.match(shown, /- `c\.mjs`: 4 of 4 rules met/);
  assert.match(shown, /- Pure list: tools\/purity\.mjs: a/);
});
