// The card budget (design D4): reads the limits and the reference small change from docs/card-weight.md, measures every card rendered
// as built (asBuilt), the static rule text and the reference small change's two totals, and reports each figure over its limit.
// It never passes by finding nothing to compare. Reads only.
import {renderCard, renderStatic} from './render.mjs';

const B = s => Buffer.byteLength(String(s ?? ''));
const num = t => { const m = String(t).replace(/,/g, '').match(/\d+/); return m ? Number(m[0]) : NaN; };
const cells = line => line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
// The table rows under the heading "## <name>" (up to the next "## "); null when the heading is missing.
const rowsUnder = (text, name) => { const lines = text.split('\n'), i = lines.findIndex(l => l.trim() === `## ${name}`); if (i < 0) return null;
  const rows = []; for (const l of lines.slice(i + 1)) { if (/^## /.test(l)) break; if (/^\|/.test(l) && !/^\|\s*-/.test(l)) rows.push(cells(l)); } return rows; };

// The budget as CW holds it: {cards: Map(id -> limit), staticLimit, designedLimit, fullLimit, sessions: [{name, cards: [id]}], problems}.
export function readBudget(cw) {
  const problems = [], budget = {cards: new Map(), staticLimit: null, designedLimit: null, fullLimit: null, sessions: [], problems};
  if (cw == null) { problems.push('docs/card-weight.md is not beside the framework file'); return budget; }
  const rows = rowsUnder(cw, 'The budget'), ref = rowsUnder(cw, 'The reference small change');
  if (!rows) problems.push('card-weight.md has no "## The budget" table');
  else for (const r of rows) { const first = r[0] ?? '', limit = num(r[r.length - 1]), id = first.match(/^`([^`]+)`$/)?.[1];
    if (id) { if (Number.isNaN(limit)) problems.push(`the limit row of ${id} holds no number`); else budget.cards.set(id, limit); }
    else if (/^Static rule text/.test(first)) budget.staticLimit = limit;
    else if (/^Reference small change, designed/.test(first)) budget.designedLimit = limit;
    else if (/^Reference small change, in full/.test(first)) budget.fullLimit = limit; }
  for (const [key, label] of [['staticLimit', 'Static rule text'], ['designedLimit', 'Reference small change, designed'], ['fullLimit', 'Reference small change, in full']])
    if (rows && (budget[key] == null || Number.isNaN(budget[key]))) problems.push(`the budget table has no usable row "${label}"`);
  if (!ref) problems.push('card-weight.md has no "## The reference small change" table');
  else for (const r of ref) { const ids = [...(r[1] ?? '').matchAll(/`([^`]+)`/g)].map(m => m[1]); if (ids.length) budget.sessions.push({name: r[0], cards: ids}); }
  if (ref && !budget.sessions.length) problems.push('the reference small change table lists no session');
  return budget;
}

// The figures, in bytes of UTF-8, every card rendered with asBuilt.
export function measure(doc, templatesDir, budget) {
  const opt = o => ({asBuilt: true, ...o}), ids = doc.actions.map(a => a.id), staticBytes = B(renderStatic(doc));
  const cardBytes = new Map(ids.map(id => [id, B(renderCard(doc, id, templatesDir, opt()))]));
  let designed = 0, full = 0; const unknown = [];
  for (const s of budget.sessions) { designed += staticBytes; full += staticBytes; const seen = new Set();
    for (const id of s.cards) { if (!cardBytes.has(id)) { unknown.push(`${s.name}: ${id}`); continue; }
      full += cardBytes.get(id);
      const card = renderCard(doc, id, templatesDir, opt({given: [...seen]}));
      designed += B(card); for (const m of card.matchAll(/^## Rule `([^`]+)` · /gm)) seen.add(m[1]); } }
  return {cardBytes, staticBytes, designed, full, unknown};
}

// Problems, one string each; [] when every figure is within its limit and nothing is missing.
export function budgetProblems(doc, templatesDir, cw) {
  const budget = readBudget(cw), out = [...budget.problems];
  if (cw == null) return out;
  const m = measure(doc, templatesDir, budget), ids = new Set(doc.actions.map(a => a.id));
  for (const id of ids) if (!budget.cards.has(id)) out.push(`${id}: no limit row in the budget table`);
  for (const id of budget.cards.keys()) if (!ids.has(id)) out.push(`${id}: a limit row names no action`);
  for (const u of m.unknown) out.push(`the reference small change names a card that is no action (${u})`);
  for (const [id, bytes] of m.cardBytes) { const l = budget.cards.get(id); if (l != null && bytes > l) out.push(`${id}: the card is ${bytes} bytes, over its limit of ${l}`); }
  if (budget.staticLimit != null && m.staticBytes > budget.staticLimit) out.push(`the static rule text is ${m.staticBytes} bytes, over its limit of ${budget.staticLimit}`);
  if (budget.designedLimit != null && m.designed > budget.designedLimit) out.push(`the reference small change, designed, is ${m.designed} bytes, over its limit of ${budget.designedLimit}`);
  if (budget.fullLimit != null && m.full > budget.fullLimit) out.push(`the reference small change, in full, is ${m.full} bytes, over its limit of ${budget.fullLimit}`);
  return out;
}

// The table of node bin/render.mjs --sizes.
export function sizesTable(doc, templatesDir, cw) {
  const budget = readBudget(cw), m = measure(doc, templatesDir, budget), line = (name, bytes, limit) => `${name} | ${bytes} | ${limit ?? '(none)'} | ${limit == null ? '-' : bytes <= limit ? 'ok' : 'OVER'}`;
  return ['item | bytes (as built) | limit | status',
    ...doc.actions.map(a => line(a.id, m.cardBytes.get(a.id), budget.cards.get(a.id))),
    line('static rule text', m.staticBytes, budget.staticLimit), line('reference small change, designed', m.designed, budget.designedLimit), line('reference small change, in full', m.full, budget.fullLimit),
    ...budget.problems.map(p => `problem: ${p}`)].join('\n') + '\n';
}
