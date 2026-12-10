// The renderer turns an action into its card and the always-on text into the static text.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {load, STEP_PARTS} from '../../govkit/bin/lib/framework.mjs';
import {follows} from '../../govkit/bin/lib/plan.mjs';
import {routeDue} from '../../govkit/bin/lib/action.mjs';
import {renderCard, renderStatic, templateOf, splitOf, standardNames, projectPlanning} from '../../govkit/bin/lib/render.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const doc = load(kit);

test('every action renders and starts with the inputs slot', () => {
  assert.equal(doc.actions.length, 6);
  for (const a of doc.actions) for (const o of [{}, {whole: true}]) assert.ok(renderCard(doc, a.id, kit, o).startsWith('<!-- slot: inputs -->\n\n'), a.id);
});

// "Profile" means one of the six profiles (a model and an effort); the line on a card names the role the action runs as.
test('a card\'s line names its role ("role: planner"), in both forms, and never calls it a profile', () => {
  for (const o of [{}, {whole: true}]) {
    assert.ok(renderCard(doc, 'planning', kit, o).includes('\nRuns in: same · role: planner\n'), 'planning');
    assert.ok(renderCard(doc, 'worker', kit, o).includes('\nRuns in: either · role: worker\n'), 'worker');
    for (const a of doc.actions) assert.ok(!/^Runs in: .*profile:/m.test(renderCard(doc, a.id, kit, o)), a.id);
  }
});

test('the planning card holds its steps, the record lines, the rule lines, default routes, and no template, no rule text, not the always rule', () => {
  const card = renderCard(doc, 'planning', kit), planning = doc.actions.find(a => a.id === 'planning');
  assert.equal(planning.steps.length, 21);
  for (const s of planning.steps) assert.ok(card.includes('`' + s.label + '`'), s.label);
  assert.ok(card.includes('- `items` › item — `shape-items`') && card.includes('Each draft is printed with its fields and sections under Drafts below'));
  assert.ok(!card.includes('## Template') && !card.includes('### Tests') && !card.includes('Two rounds, then the owner'));
  assert.ok(card.includes('- `findings` · A finding is one line in the ledger entry of the action that raised it, settled once by whoever may settle it. · `govkit rule findings`'));
  assert.ok(card.includes('- **blocked** → planning') && card.includes('See: `blocked-route`'));
  assert.ok(card.includes('- **findings** → planning') && card.includes('See: `findings-route`'));
  assert.ok(!card.includes('Only the owner decides'));
  assert.ok(card.endsWith('\n') && !card.endsWith('\n\n') && !/\n\n\n/.test(card));
});

test('the records lines say where each draft is; a notice stands in for the card', () => {
  const card = renderCard(doc, 'execute', kit, {where: {'plan-ledger › evidence': '/w/plan-ledger.evidence.md'}});
  assert.ok(card.includes('- `plan-ledger` › evidence — `hand-tasks`, `assess-returns` · draft: /w/plan-ledger.evidence.md\n'));
  assert.equal(renderCard(doc, 'execute', kit, {notice: 'held'}), '<!-- slot: inputs -->\n\nheld\n');
});

// The helpers of the tests below: the labels of the steps a card prints, those of them that stop for the owner, and the names of its routes.
const stepLabels = card => [...card.matchAll(/^\d+\. \w+ `([^`]+)`/gm)].map(m => m[1]);
const stopLabels = card => card.slice(card.indexOf('# Procedure'), card.indexOf('# Records')).split(/\n(?=\d+\. )/).filter(b => /^ +- Stop: /m.test(b)).map(b => /^\d+\. \w+ `([^`]+)`/.exec(b)[1]);
const routeNames = card => [...card.matchAll(/^- \*\*([^*]+)\*\*/gm)].map(m => m[1]);
const INTENT = ['first-look', 'read-context', 'settle-findings', 'understand', 'plan-research', 'conduct-research', 'scope', 'shape-items', 'shape-requirements', 'order', 'write-intent', 'approve-intent', 'edit-in-place'];
const BEYOND_INTENT = INTENT.filter(l => l !== 'edit-in-place');
// The four ways, as `follows` gives them from the ratings and the mark.
const WAY = {
  inPlace: follows({risk: 'low', openness: 'low', reach: 'low', inPlace: true}), simple: follows({risk: 'low', openness: 'low', reach: 'middle'}),
  askFirst: follows({risk: 'low', openness: 'middle', reach: 'low'}), reviewFirst: follows({risk: 'middle', openness: 'low', reach: 'low'}),
};

test('planning has three stages: the intent stage ends with the ask about what is wanted and the edit done in place; the meaning stage writes the plan on its draft; the open stage has the steps that settle findings and those from develop-meaning; each shows its own routes and records', () => {
  const planning = doc.actions.find(a => a.id === 'planning'), split = splitOf(planning);
  assert.deepEqual(split, {cut: 13, settle: [2], meaning: [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20]});
  for (const id of ['plan-review', 'execute', 'delivery-review', 'completion', 'worker']) assert.equal(splitOf(doc.actions.find(a => a.id === id)), null, id);
  const intent = renderCard(doc, 'planning', kit, {stage: 'intent'}), open = renderCard(doc, 'planning', kit, {stage: 'open'}), meaning = renderCard(doc, 'planning', kit, {stage: 'meaning'});
  const PLAN = ['develop-meaning', 'compare-with-item', 'write-simple-tasks', 'write-meaning', 'approve-meaning', 'write-tasks', 'write-tasks-for-review', 'approve-reviewed-plan'];
  assert.deepEqual(stepLabels(intent), INTENT);
  assert.deepEqual(stepLabels(intent), planning.steps.slice(0, 13).map(s => s.label));
  assert.deepEqual(stepLabels(meaning), [...BEYOND_INTENT.filter(l => !['settle-findings', 'approve-intent'].includes(l)), ...PLAN], 'no ask for the item, no edit in place, no settling of findings');
  assert.deepEqual(stepLabels(open), ['settle-findings', ...PLAN]);
  assert.deepEqual(routeNames(intent), ['intent approved', 'intent approved and planning', 'done in place', 'withdrawn', 'blocked', 'findings']);
  assert.deepEqual(routeNames(open), ['plan written', 'plan approved', 'corrected', 'delivery corrected', 'withdrawn', 'blocked', 'findings']);
  assert.ok(intent.includes('`governance-ledger` › approval') && !intent.includes('`plan` › meaning'));
  assert.ok(open.includes('`plan` › meaning') && open.includes('`plan` › tasks') && !open.includes('`governance-ledger` › approval'));
  assert.ok(!/`ratings`/.test(intent.slice(intent.indexOf('# Rules'))) && /`ratings`/.test(open.slice(open.indexOf('# Rules'))));
  assert.equal(renderCard(doc, 'execute', kit, {stage: 'intent'}), renderCard(doc, 'execute', kit), 'an action with one stage ignores the stage');
});

// What `start` gives the card once the first look is known: the ratings' `follows`, and for simple work no stage (one procedure).
// Each way's card holds the steps of that way, in the order the way has them, and no stop of another way: a card that prints a stop on a way that has none
// would have an agent ask where no ask is due.
test('simple work and work done in place: one procedure whose one ask is the ask about what is wanted; then the edit done in place, or the plan, its comparison with the item and its tasks; no ask on the plan, and no step that works out capabilities, several items or their order', () => {
  const planning = doc.actions.find(a => a.id === 'planning');
  const ONE = ['first-look', 'read-context', 'settle-findings', 'understand', 'write-intent', 'approve-intent', 'edit-in-place', 'develop-meaning', 'compare-with-item', 'write-simple-tasks'];
  for (const fol of [WAY.inPlace, WAY.simple, follows({risk: 'low', openness: 'low', reach: 'low'})]) {
    const card = renderCard(doc, 'planning', kit, {follows: fol});
    assert.deepEqual(stepLabels(card), ONE, fol.way);
    assert.deepEqual(stopLabels(card), ['approve-intent', 'compare-with-item'], 'the ask about what is wanted, and the stop for a plan that goes outside its item');
    assert.match(planning.steps.find(x => x.label === 'compare-with-item').stop, /^only if /, 'the second stop is taken only for a plan outside its item');
    assert.deepEqual(routeNames(card), ['plan written', 'corrected', 'delivery corrected', 'intent approved', 'intent approved and planning', 'done in place', 'withdrawn', 'blocked', 'findings'], 'no route that approves a reviewed plan');
    assert.ok(card.includes('`governance-ledger` › approval') && card.includes('`plan` › tasks') && !card.includes('`research` › question'), 'the records of the steps that are due');
    // The planner the kit starts at the yes: the plan, the comparison and the tasks; the item was asked by the session that took the request.
    const planner = renderCard(doc, 'planning', kit, {stage: 'meaning', follows: fol});
    assert.deepEqual(stepLabels(planner), ['first-look', 'read-context', 'understand', 'write-intent', 'develop-meaning', 'compare-with-item', 'write-simple-tasks'], fol.way);
    assert.deepEqual(stopLabels(planner), ['compare-with-item'], 'the planner of simple work has no ask but the one for a plan outside its item');
    assert.ok(routeNames(planner).includes('plan written') && routeNames(planner).includes('withdrawn') && !routeNames(planner).includes('done in place') && !routeNames(planner).includes('plan approved'));
  }
  const simple = new Set(ONE);
  for (const s of planning.steps.filter(x => !simple.has(x.label))) assert.match(s.when.trim(), /^(beyond|ask-first|review-first)$/, `${s.label} is left out by its own condition`);
  const edit = planning.steps.find(x => x.label === 'edit-in-place');
  assert.equal(edit.type, 'act'); assert.equal(edit.stop, '', 'the edit done in place asks nothing more');
  assert.deepEqual(planning.routes.find(r => r.name === 'done in place').decided.map(d => d.label), ['edit-in-place']);
});

test('work beyond simple with a design choice: the owner is asked on the plan before its tasks are written and before the review; no ask after the review', () => {
  for (const fol of [WAY.askFirst, follows({risk: 'low', openness: 'high', reach: 'low'}), follows({risk: 'high', openness: 'middle', reach: 'high'})]) {
    const whole = renderCard(doc, 'planning', kit, {follows: fol}), planner = renderCard(doc, 'planning', kit, {stage: 'meaning', follows: fol}), open = renderCard(doc, 'planning', kit, {stage: 'open', follows: fol});
    assert.equal(fol.way, 'ask-first');
    assert.deepEqual(stepLabels(whole), [...BEYOND_INTENT, 'develop-meaning', 'write-meaning', 'approve-meaning', 'write-tasks']);
    assert.deepEqual(stopLabels(whole), ['approve-intent', 'approve-meaning']);
    assert.deepEqual(stepLabels(planner).slice(-4), ['develop-meaning', 'write-meaning', 'approve-meaning', 'write-tasks'], 'the ask, then the tasks');
    assert.deepEqual(stopLabels(planner), ['approve-meaning'], 'the planner asks once, on the plan');
    assert.deepEqual(stepLabels(open), ['settle-findings', 'develop-meaning', 'write-meaning', 'approve-meaning', 'write-tasks']);
    for (const card of [whole, planner, open]) assert.ok(!routeNames(card).includes('plan approved') && !routeNames(card).includes('done in place'), 'no route of another way');
    assert.deepEqual(stepLabels(renderCard(doc, 'planning', kit, {stage: 'intent', follows: fol})), BEYOND_INTENT);
  }
});

test('work beyond simple with no design choice: the tasks are written and the plan is recorded for its review with no ask; the one ask on the plan comes after the review, by the route plan approved', () => {
  const planning = doc.actions.find(a => a.id === 'planning');
  for (const fol of [WAY.reviewFirst, follows({risk: 'high', openness: 'low', reach: 'high'}), follows({risk: 'low', openness: 'low', reach: 'high'})]) {
    const whole = renderCard(doc, 'planning', kit, {follows: fol}), planner = renderCard(doc, 'planning', kit, {stage: 'meaning', follows: fol}), open = renderCard(doc, 'planning', kit, {stage: 'open', follows: fol});
    assert.equal(fol.way, 'review-first');
    assert.deepEqual(stepLabels(whole), [...BEYOND_INTENT, 'develop-meaning', 'write-tasks-for-review', 'approve-reviewed-plan']);
    assert.deepEqual(stopLabels(whole), ['approve-intent', 'approve-reviewed-plan']);
    assert.deepEqual(stepLabels(planner).slice(-3), ['develop-meaning', 'write-tasks-for-review', 'approve-reviewed-plan'], 'the tasks, then the ask on the reviewed plan');
    assert.deepEqual(stopLabels(planner), ['approve-reviewed-plan'], 'no ask before the review');
    assert.deepEqual(stepLabels(open), ['settle-findings', 'develop-meaning', 'write-tasks-for-review', 'approve-reviewed-plan']);
    assert.deepEqual(routeNames(open), ['plan written', 'plan approved', 'corrected', 'delivery corrected', 'withdrawn', 'blocked', 'findings']);
    assert.ok(!routeNames(whole).includes('done in place'));
  }
  const yes = planning.routes.find(r => r.name === 'plan approved');
  assert.deepEqual([yes.to, yes.kind, yes.decided.map(d => d.label).join()], ['execute', 'next', 'approve-reviewed-plan']);
  // On every way `plan written` is decided by a step that can stop for the owner: a changed Meaning is not recorded without them.
  for (const fol of Object.values(WAY)) {
    const due = planning.routes.find(r => r.name === 'plan written').decided.map(d => planning.steps.find(s => s.label === d.label)).filter(s => !s.when.trim() || fol.holds[s.when.trim()]);
    assert.ok(due.some(s => s.stop.trim()), `${fol.way}: plan written is an owner's route`);
    assert.equal(routeDue(planning, planning.routes.find(r => r.name === 'plan written'), fol), true, fol.way);
  }
  assert.equal(routeDue(planning, yes, WAY.reviewFirst), true);
  for (const fol of [WAY.inPlace, WAY.simple, WAY.askFirst]) assert.equal(routeDue(planning, yes, fol), false, `${fol.way}: no ask on a reviewed plan`);
});

test('every rule that a card, its notes or its templates name is among the rules the card lists, so the agent can find its command', () => {
  const ids = doc.rules.filter(r => r.fields.Applies.trim() !== 'always').map(r => r.id);
  for (const a of doc.actions.filter(x => x.id !== 'worker')) for (const stage of a.id === 'planning' ? ['intent', 'open'] : [undefined]) {
    const card = renderCard(doc, a.id, kit, {stage}), listed = ids.filter(id => card.includes(`\`govkit rule ${id}\``));
    const templates = (stage && splitOf(a) ? a.records.filter(r => card.includes(`- \`${r.id}\` › ${r.entry} `)) : a.records).map(r => templateOf(kit, r.id, r.entry)).join('\n');
    const text = card.slice(0, card.indexOf('# Rules') < 0 ? undefined : card.indexOf('# Rules')) + templates;
    for (const id of ids) if (new RegExp(`\\b${id} rule\\b|\\brule \`${id}\``).test(text)) assert.ok(listed.includes(id), `${a.id} ${stage ?? ''} names the ${id} rule but does not list it`);
  }
});

test('the worker card names its entries and has no default routes; whole, it shows the evidence template', () => {
  const card = renderCard(doc, 'worker', kit);
  assert.ok(card.includes('- `plan-ledger` › evidence') && !card.includes('## Proof observed'));
  assert.ok(!card.includes('See: `blocked-route`') && !card.includes('See: `findings-route`'));
  const whole = renderCard(doc, 'worker', kit, {whole: true});
  assert.ok(whole.includes('## Proof observed') && !whole.includes('See: `blocked-route`') && !whole.includes('See: `findings-route`'));
});

test('whole: every template and every rule in full, a left-out rule by its summary and its command only', () => {
  const rule = doc.rules.find(r => r.id === 'research'), card = renderCard(doc, 'planning', kit, {whole: true}), held = renderCard(doc, 'planning', kit, {whole: true, given: ['research']});
  assert.ok(card.includes('## Template: `items` › item') && card.includes('### Tests') && card.includes('Two rounds, then the owner'));
  // The rule's body line, taken from its file so that no prose heading is pinned here.
  const bodyLine = readFileSync(join(kit, 'rules', 'research.md'), 'utf8').split('\n').filter(l => l.trim() && !/^(#|Applies:|Summary:)/.test(l)).at(-1);
  assert.ok(card.includes(bodyLine));
  assert.ok(!held.includes(bodyLine));
  assert.ok(held.includes(`## Not included here\n\n- **${rule.title}** (\`research\`): ${rule.fields.Summary} \`govkit rule research\` prints it.`));
  assert.ok(!held.includes('already holds'));
  assert.throws(() => renderCard(doc, 'planning', kit, {whole: true, given: ['nope']}), /nope/);
});

test('standards are one line each in the card and whole in the whole form; an unknown one throws', () => {
  const card = renderCard(doc, 'plan-review', kit, {standards: ['testing', 'documentation']});
  assert.ok(card.includes('# Standards\n\n- `testing` · Given by the command when a plan\'s Tests section is not "none": ') && card.includes('· `govkit standard testing`\n- `documentation` · '));
  assert.ok(!card.includes('# Testing standard'));
  assert.ok(renderCard(doc, 'planning', kit, {whole: true, standards: ['testing']}).includes('# Testing standard'));
  assert.throws(() => renderCard(doc, 'planning', kit, {standards: ['nope']}), /nope/);
  assert.throws(() => renderCard(doc, 'nope', kit), /nope/);
  assert.deepEqual(standardNames(kit), ['documentation', 'live-check', 'testing', 'testing-guide']);
});

test('the static text holds the always rule and the blocked-route topic', () => {
  const text = renderStatic(doc);
  assert.ok(text.includes('Only the owner decides'));
  assert.ok(text.includes('Every action has one `blocked` route'));
});

test('templateOf throws for an entry that does not exist', () => {
  assert.throws(() => templateOf(kit, 'plan', 'nope'), /template for plan › nope not found in records\/plan\.md/);
  assert.ok(templateOf(kit, 'plan-ledger', 'evidence').includes('## Proof observed'));
});

test('a printed step has no When line when the conditions are known, and has it when none are; the left-out line names where the conditions come from', () => {
  const lines = card => card.split('\n').filter(l => /^   - When:/.test(l)), left = card => card.split('\n').find(l => l.startsWith('Not due for this work'));
  const rated = follows({risk: 'high', openness: 'low', reach: 'low'}), look = {...rated, source: 'look'};
  const known = renderCard(doc, 'planning', kit, {stage: 'intent', follows: rated});
  assert.deepEqual(lines(known), [], 'no When line under a step printed for known conditions');
  assert.ok(lines(renderCard(doc, 'planning', kit, {stage: 'intent'})).length > 0, 'with no conditions known the When line prints');
  const simple = follows({risk: 'low', openness: 'low', reach: 'low'});
  assert.ok(left(renderCard(doc, 'planning', kit, {stage: 'intent', follows: simple})), 'the simple path leaves steps out');
  assert.notEqual(left(renderCard(doc, 'planning', kit, {stage: 'intent', follows: {...simple, source: 'look'}})), left(renderCard(doc, 'planning', kit, {stage: 'intent', follows: simple})), 'the line differs between the first look and the plan ratings');
  assert.ok(look.source === 'look');
});

test('every field line the card source gives a step of the planning card is one the parser knows', () => {
  const src = readFileSync(join(kit, 'cards', 'planning.md'), 'utf8'), proc = src.slice(src.indexOf('**Procedure:**'), src.indexOf('**Records:**')), known = STEP_PARTS.map(p => p[1]);
  const labels = [...proc.matchAll(/^ {3}- ([A-Za-z ]+?):/gm)].map(m => m[1]);
  assert.ok(labels.length > 0);
  for (const l of labels) assert.ok(known.includes(l), `unknown step field "${l}"`);
  const step = doc.actions.find(a => a.id === 'planning').steps.find(s => s.label === 'approve-intent');
  assert.ok(step.ask.includes('\n') && step.ask.split('\n').length > 3, 'the follow-up text is part of the Ask field');
});

// The execute card with a condition on its hand-tasks step, and its two routes decided by the step assess-returns (here the one with a condition).
test('a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kit-'));
  try {
    for (const d of ['cards', 'rules', 'records', 'preamble', 'config', 'standards']) cpSync(join(kit, d), join(dir, d), {recursive: true});
    const p = join(dir, 'cards', 'execute.md');
    writeFileSync(p, readFileSync(p, 'utf8').replace('   - Invokes: worker', '   - When: beyond\n   - Invokes: worker').replace('3. judge `assess-returns`', '3. judge `assess-returns`').replace('   - Ref: rules `findings`, `follow-ups`\n   - Produces: `plan-ledger` › evidence\n\n**Records', '   - When: open\n   - Ref: rules `findings`, `follow-ups`\n   - Produces: `plan-ledger` › evidence\n\n**Records'));
    const d = load(dir), labels = card => [...card.matchAll(/^\d+\. \w+ `([^`]+)`/gm)].map(m => m[1]), routes = card => [...card.matchAll(/^- \*\*([^*]+)\*\*/gm)].map(m => m[1]);
    const simple = follows({risk: 'low', openness: 'low', reach: 'low'}), open = follows({risk: 'low', openness: 'high', reach: 'middle'}), beyond = follows({risk: 'high', openness: 'low', reach: 'low'});
    const card = renderCard(d, 'execute', dir, {follows: simple});
    assert.deepEqual(labels(card), ['read-tasks']);
    assert.ok(card.includes("Not due for this work, left out: step 2 (When: beyond), step 3 (When: open); the plan's ratings put it on the simple path."), card);
    assert.deepEqual(routes(card), ['blocked', 'findings'], 'the routes decided only by a step that is not due are not printed');
    const execute = d.actions.find(x => x.id === 'execute'), named = n => execute.routes.find(r => r.name === n);
    assert.equal(routeDue(execute, named('delivered'), simple), false, 'a route decided only by a step that is not due is not offered');
    assert.equal(routeDue(execute, named('delivered'), open), true);
    assert.equal(routeDue(execute, named('findings'), simple), true, 'findings and blocked are always offered');
    assert.equal(routeDue(execute, named('delivered'), null), true, 'a plan with no ratings offers every route');
    assert.deepEqual(labels(renderCard(d, 'execute', dir, {follows: beyond})), ['read-tasks', 'hand-tasks']);
    assert.deepEqual(labels(renderCard(d, 'execute', dir, {follows: open})), ['read-tasks', 'hand-tasks', 'assess-returns']);
    assert.deepEqual(routes(renderCard(d, 'execute', dir, {follows: open})), ['delivered', 'findings', 'blocked']);
    for (const o of [{}, {follows: follows({level: 'review'})}]) { const plain = renderCard(d, 'execute', dir, o); assert.deepEqual(labels(plain), ['read-tasks', 'hand-tasks', 'assess-returns']); assert.ok(!plain.includes('Not due')); }
    assert.ok(!renderCard(load(kit), 'execute', kit, {follows: simple}).includes('Not due'), 'a card with no condition is printed as today');
  } finally { rmSync(dir, {recursive: true, force: true}); }
});

// Compared by form: a step opener by its label, a field line by its field name, any other line by its text with the indent removed.
test('the full card prints every Procedure line except phase metadata', () => {
  for (const a of doc.actions) {
    const src = readFileSync(join(kit, 'cards', a.id + '.md'), 'utf8'), from = src.indexOf('**Procedure:**'), rest = src.slice(from + 14), end = rest.search(/^\*\*[A-Za-z ]+:\*\*\s*$/m);
    const printed = renderCard(doc, a.id, kit, {whole: true}), printedLines = printed.split('\n').map(l => l.trim());
    assert.ok(from >= 0, a.id);
    for (const line of (end < 0 ? rest : rest.slice(0, end)).split('\n').filter(l => l.trim())) {
      const opener = line.match(/^\d+\. \w+ `([^`]+)`/), field = line.match(/^ {3}- ([A-Za-z ]+?):/);
      if (opener) assert.ok(printed.includes('`' + opener[1] + '`'), `${a.id}: step ${opener[1]} is not printed`);
      else if (field?.[1] === 'Phase') assert.ok(!printedLines.some(l => l.startsWith('- Phase:')), a.id);
      else if (field) assert.ok(printedLines.some(l => l.startsWith('- ' + field[1] + ':')), `${a.id}: field ${field[1]} is not printed`);
      else assert.ok(printed.includes(line.trim()), `${a.id}: line not printed: ${line.trim()}`);
    }
  }
});


// Exercise the projector on a tagged version of the loaded card while the
// card rewrite is a separate task. The fixture has the planned phase/way tags.
const research = ['plan-research', 'conduct-research'];
const phaseOne = ['read-context', 'understand', 'scope', 'shape-items', 'shape-requirements', 'order', 'rate-starting', 'write-intent', 'approve-intent'];
const whenByLabel = {'settle-findings': 'findings', 'edit-in-place': 'in-place', 'develop-meaning': 'simple or ask-first or review-first'};
const tagged = {...doc, actions: doc.actions.map(a => a.id !== 'planning' ? a : {...a, steps: a.steps.filter(s => s.label !== 'first-look').map(s => ({
  ...s, phase: research.includes(s.label) ? '1 or 2' : phaseOne.includes(s.label) ? '1' : '2',
  when: phaseOne.includes(s.label) || research.includes(s.label) ? '' : whenByLabel[s.label] ?? s.when,
}))})};
const project = state => projectPlanning(tagged, state);
const labelsOf = a => a.steps.map(s => s.label);
const decidersOf = (a, name) => a.routes.find(r => r.name === name)?.decided.map(d => d.label);

test('phase one keeps the intent steps and shared research regardless of the eventual way', () => {
  const a = project({phase: 1, way: 'simple'});
  assert.deepEqual(labelsOf(a).filter(l => !research.includes(l)), phaseOne.filter(l => l !== 'rate-starting' || tagged.actions.find(a => a.id === 'planning').steps.some(s => s.label === l)));
  assert.ok(research.every(l => labelsOf(a).includes(l)));
  assert.deepEqual(a.routes.map(r => r.name), ['intent approved', 'intent approved and planning', 'withdrawn']);
  assert.deepEqual(decidersOf(a, 'withdrawn'), ['approve-intent']);
  assert.ok(!a.records.some(r => r.id === 'plan'));
});

test('phase two selects the steps of each way and the current approval or review stop', () => {
  const plan = [...research, 'develop-meaning'];
  assert.deepEqual(labelsOf(project({phase: 2, way: 'simple'})), [...plan, 'compare-with-item', 'write-simple-tasks']);
  assert.deepEqual(labelsOf(project({phase: 2, way: 'ask-first'})), [...plan, 'write-meaning', 'approve-meaning']);
  assert.deepEqual(labelsOf(project({phase: 2, way: 'ask-first', approved: true})), [...plan, 'write-tasks']);
  const preReview = project({phase: 2, way: 'review-first'});
  assert.deepEqual(labelsOf(preReview), [...plan, 'write-tasks-for-review']);
  assert.equal(decidersOf(preReview, 'plan approved'), undefined);
  const reviewed = project({phase: 2, way: 'review-first', reviewPassed: true});
  assert.deepEqual(labelsOf(reviewed), [...plan, 'approve-reviewed-plan']);
  assert.deepEqual(decidersOf(reviewed, 'plan approved'), ['approve-reviewed-plan']);
  assert.deepEqual(labelsOf(project({phase: 2, way: 'in-place'})), ['edit-in-place']);
});

test('settling findings disappears after settlement without losing due correction routes', () => {
  const state = {phase: 2, way: 'review-first', correctionDue: true};
  const open = project({...state, hasOpenFindings: true}), settled = project(state);
  assert.ok(labelsOf(open).includes('settle-findings'));
  assert.deepEqual(decidersOf(open, 'corrected'), ['settle-findings']);
  assert.ok(!labelsOf(settled).includes('settle-findings'));
  for (const name of ['corrected', 'delivery corrected']) {
    assert.deepEqual(decidersOf(settled, name), []);
    assert.equal(decidersOf(project({...state, correctionDue: false}), name), undefined);
  }
});

test('projection prunes stale producers and deciders but preserves the phase two item revision records', () => {
  const a = project({phase: 2, way: 'simple'});
  assert.deepEqual(decidersOf(a, 'withdrawn'), ['compare-with-item']);
  assert.deepEqual(decidersOf(a, 'plan written'), ['compare-with-item', 'write-simple-tasks']);
  assert.deepEqual(a.records.filter(r => r.id === 'plan').map(r => [r.entry, r.steps]), [['meaning', ['develop-meaning']], ['tasks', ['write-simple-tasks']]]);
  assert.deepEqual(a.records.filter(r => ['items', 'governance-ledger'].includes(r.id)).map(r => [r.id, r.entry, r.steps]), [['items', 'item', []], ['governance-ledger', 'approval', []]]);
  const intent = project({phase: 1});
  assert.deepEqual(intent.records.find(r => r.id === 'items').steps, ['shape-items', 'shape-requirements', 'write-intent']);
});

test('the direct in-place card has just the edit step and its terminal route', () => {
  const card = renderCard(tagged, 'planning', kit, {planning: {phase: 2, way: 'in-place'}});
  assert.deepEqual(stepLabels(card), ['edit-in-place']);
  assert.deepEqual(routeNames(card), ['done in place', 'blocked', 'findings']);
  assert.doesNotMatch(card, /^ +- (Phase|When):/m);
});
