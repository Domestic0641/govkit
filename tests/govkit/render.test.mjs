// The renderer turns an action into its card and the always-on text into the static text.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {renderCard, renderStatic, templateOf, splitOf, standardNames} from '../../govkit/bin/lib/render.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const doc = load(kit);

test('every action renders and starts with the inputs slot', () => {
  assert.equal(doc.actions.length, 6);
  for (const a of doc.actions) for (const o of [{}, {whole: true}]) assert.ok(renderCard(doc, a.id, kit, o).startsWith('<!-- slot: inputs -->\n\n'), a.id);
});

test('the planning card holds its steps, the record lines, the rule lines, default routes, and no template, no rule text, not the always rule', () => {
  const card = renderCard(doc, 'planning', kit), planning = doc.actions.find(a => a.id === 'planning');
  assert.equal(planning.steps.length, 15);
  for (const s of planning.steps) assert.ok(card.includes('`' + s.label + '`'), s.label);
  assert.ok(card.includes('- `items` › item — `shape-items`') && card.includes('The draft file holds the template: its fields are the judgments to make.'));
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

test('planning has two stages: the intent stage ends at approve-intent; the open stage has the steps that settle findings and those from develop-meaning; each shows its own routes and records', () => {
  const planning = doc.actions.find(a => a.id === 'planning'), split = splitOf(planning);
  assert.deepEqual(split, {cut: 11, settle: [1]});
  for (const id of ['plan-review', 'execute', 'delivery-review', 'completion', 'worker']) assert.equal(splitOf(doc.actions.find(a => a.id === id)), null, id);
  const labels = card => [...card.matchAll(/^\d+\. \w+ `([^`]+)`/gm)].map(m => m[1]);
  const intent = renderCard(doc, 'planning', kit, {stage: 'intent'}), open = renderCard(doc, 'planning', kit, {stage: 'open'});
  assert.deepEqual(labels(intent), planning.steps.slice(0, 11).map(s => s.label));
  assert.deepEqual(labels(open), ['settle-findings', 'develop-meaning', 'write-meaning', 'approve-meaning', 'write-tasks']);
  const routes = card => [...card.matchAll(/^- \*\*([^*]+)\*\*/gm)].map(m => m[1]);
  assert.deepEqual(routes(intent), ['delivery corrected', 'intent approved', 'intent approved and planning', 'withdrawn', 'blocked', 'findings']);
  assert.deepEqual(routes(open), ['plan written', 'delivery corrected', 'withdrawn', 'blocked', 'findings']);
  assert.ok(intent.includes('`governance-ledger` › approval') && !intent.includes('`plan` › meaning'));
  assert.ok(open.includes('`plan` › meaning') && open.includes('`plan` › tasks') && !open.includes('`governance-ledger` › approval'));
  assert.ok(!/`independent-review`/.test(intent.slice(intent.indexOf('# Rules'))) && /`independent-review`/.test(open.slice(open.indexOf('# Rules'))));
  assert.equal(renderCard(doc, 'execute', kit, {stage: 'intent'}), renderCard(doc, 'execute', kit), 'an action with one stage ignores the stage');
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
  assert.ok(card.includes('The repository first, and completely'));
  assert.ok(!held.includes('The repository first, and completely'));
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
