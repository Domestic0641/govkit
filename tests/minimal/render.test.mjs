// The renderer turns an action into its card and the always-on text into the static text.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from '../../minimal-kit/bin/lib/framework.mjs';
import {renderCard, renderStatic, templateOf} from '../../minimal-kit/bin/lib/render.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'minimal-kit');
const doc = load(kit);

test('every action renders and starts with the inputs slot', () => {
  assert.equal(doc.actions.length, 7);
  for (const a of doc.actions) assert.ok(renderCard(doc, a.id, kit).startsWith('<!-- slot: inputs -->\n\n'), a.id);
});

test('the planning card holds its steps, templates, rule, default routes, and not the always rule', () => {
  const card = renderCard(doc, 'planning', kit), planning = doc.actions.find(a => a.id === 'planning');
  assert.equal(planning.steps.length, 11);
  for (const s of planning.steps) assert.ok(card.includes('`' + s.label + '`'), s.label);
  assert.ok(card.includes('**Delivered changes:**'));
  assert.ok(card.includes('### Tests'));
  assert.ok(card.includes('Two rounds, then the owner'));
  assert.ok(card.includes('- **blocked** → planning') && card.includes('See: `blocked-route`'));
  assert.ok(card.includes('- **findings** → planning') && card.includes('See: `findings-route`'));
  assert.ok(!card.includes('Only the owner decides'));
  assert.ok(card.endsWith('\n') && !card.endsWith('\n\n') && !/\n\n\n/.test(card));
});

test('the worker card shows the evidence template and has no default routes', () => {
  const card = renderCard(doc, 'worker', kit);
  assert.ok(card.includes('## Proof observed'));
  assert.ok(!card.includes('See: `blocked-route`') && !card.includes('See: `findings-route`'));
});

test('a rule the session already holds is shown by its summary only', () => {
  const rule = doc.rules.find(r => r.id === 'research'), card = renderCard(doc, 'planning', kit, {given: ['research']});
  assert.ok(renderCard(doc, 'planning', kit).includes('The repository first, and completely'));
  assert.ok(!card.includes('The repository first, and completely'));
  assert.ok(card.includes(`## Rules this session already holds\n\n- **${rule.title}** (\`research\`): ${rule.fields.Summary}`));
  assert.throws(() => renderCard(doc, 'planning', kit, {given: ['nope']}), /nope/);
});

test('standards are appended, and an unknown one throws', () => {
  assert.ok(renderCard(doc, 'planning', kit, {standards: ['testing']}).includes('# Testing standard'));
  assert.throws(() => renderCard(doc, 'planning', kit, {standards: ['nope']}), /nope/);
  assert.throws(() => renderCard(doc, 'nope', kit), /nope/);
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
