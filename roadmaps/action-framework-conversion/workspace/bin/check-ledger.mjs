// Checks a conversion ledger against its source set and its converted card.
// Usage: node bin/check-ledger.mjs <workflow> <card-id> [--kit <kit>]
//   reads conversion/<workflow>/{sources.txt,ledger.md,rule-candidates.md,mechanics-candidates.md,for-owner.md}
//   and actions/<card-id>.md
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {kitRoot} from '../../../../openspec-kit2/bin/lib/kit.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [workflow, cardId] = process.argv.slice(2);
const kit = kitRoot(root);
if (!workflow || !cardId) { console.error('usage: node bin/check-ledger.mjs <workflow> <card-id>'); process.exit(2); }
const dir = join(root, 'conversion', workflow);
const problems = [];
const read = f => existsSync(f) ? readFileSync(f, 'utf8') : null;
const ledger = read(join(dir, 'ledger.md'));
if (ledger === null) { console.error(`missing ${join(dir, 'ledger.md')}`); process.exit(1); }

// --- ledger rows: | Row | Source | Statement | Destination | Step | Card item | Note |
const rows = ledger.split('\n')
  .filter(l => /^\|\s*R\d+\s*\|/.test(l))
  .map(l => l.split('|').slice(1, -1).map(c => c.trim()))
  .map(([row, source, statement, destination, step, item, note]) => ({row, source: source.replace(/`/g, ''), statement,
    destination: (destination ?? '').replace(/`/g, ''), step: (step ?? '').trim(), item: (item ?? '').replace(/`/g, ''), note}));
if (!rows.length) problems.push('ledger has no rows (expected lines starting "| R1 |")');
const seen = new Set();
for (const r of rows) { if (seen.has(r.row)) problems.push(`${r.row}: duplicate row id`); seen.add(r.row); }

// --- destinations use the fixed vocabulary, and land somewhere a reviewer can find them
const actionIds = new Set(readdirSync(join(root, 'actions')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)));
const ruleText = read(join(dir, 'rule-candidates.md')) ?? '';
const mechText = read(join(dir, 'mechanics-candidates.md')) ?? '';
const ownerText = read(join(dir, 'for-owner.md')) ?? '';
const ruleSections = Object.fromEntries(ruleText.split(/^## /m).slice(1).map(sec => [sec.split('\n')[0].trim(), sec]));
const mentions = (text, id) => new RegExp(`\\b${id}\\b`).test(text);
const DEST = /^(card:([a-z0-9.-]+)\/(spec|procedure|facts|input|on-invocation|dispositions)|rule:(rule\.[a-z0-9-]+)|mechanics:(invocation|helper|record)|superseded:(D\d+)|out-of-scope:.+|conflict:(C\d+))$/;
for (const r of rows) {
  const m = r.destination.match(DEST);
  if (!m) { problems.push(`${r.row}: destination "${r.destination}" is not in the vocabulary`); continue; }
  if (m[2] && !actionIds.has(m[2])) problems.push(`${r.row}: unknown action ${m[2]}`);
  if (m[2] === cardId && !r.item) problems.push(`${r.row}: goes to ${cardId} but names no card item`);
  if (m[2] === cardId && ['procedure', 'facts', 'spec'].includes(m[3]) && !/^\d+$/.test(r.step)) problems.push(`${r.row}: goes to ${cardId}/${m[3]} but names no procedure step`);
  if (r.step && r.step !== '-' && !/^\d+$/.test(r.step)) problems.push(`${r.row}: step "${r.step}" must be a number or -`);
  if (m[4] && !ruleSections[m[4]]) problems.push(`${r.row}: ${m[4]} has no "## ${m[4]}" heading in rule-candidates.md`);
  else if (m[4] && !mentions(ruleSections[m[4]], r.row)) problems.push(`${r.row}: not listed under ${m[4]} in rule-candidates.md`);
  if (m[5] && !mentions(mechText, r.row)) problems.push(`${r.row}: not listed in mechanics-candidates.md`);
  if (m[7] && !mentions(ownerText, m[7])) problems.push(`${r.row}: ${m[7]} is not described in for-owner.md`);
}

// --- source coverage: every heading in each listed source appears as a row source
const headingsOf = (text, from) => {
  const lines = text.split('\n'); const out = []; let inSec = !from; let level = 0;
  for (const l of lines) {
    const h = l.match(/^(#{1,6})\s+(.*)$/); if (!h) continue;
    const [lv, title] = [h[1].length, h[2].trim()];
    if (from) {
      if (!inSec && title === from) { inSec = true; level = lv; out.push(title); continue; }
      if (inSec && lv <= level) break;
    }
    if (inSec && lv > 1) out.push(title);
  }
  return out;
};
const covered = new Set(rows.map(r => r.source.replace(/\s+¶.*$/, '').trim()));
for (const line of readFileSync(join(dir, 'sources.txt'), 'utf8').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue;
  const [path, heading] = line.split('#');
  const file = join(kit, path);
  if (!existsSync(file)) { problems.push(`source missing in kit: ${path}`); continue; }
  const hs = headingsOf(readFileSync(file, 'utf8'), heading);
  if (heading && !hs.length) problems.push(`source heading not found: ${line}`);
  for (const h of hs) if (/^Scenario:/.test(h)) continue; else if (!covered.has(`${path}#${h}`)) problems.push(`not in ledger: ${path}#${h}`);
}

// --- the card
const card = read(join(root, 'actions', cardId + '.md')) ?? '';
if (!card) problems.push(`card missing: actions/${cardId}.md`);
const section = name => (card.split(/^## /m).find(s => s.startsWith(name + '\n')) ?? '').slice(name.length);
const procedure = section('Procedure');
const stepNumbers = new Set([...procedure.matchAll(/^(\d+)\.\s/gm)].map(m => Number(m[1])));
if (card && !stepNumbers.size) problems.push('card Procedure has no numbered steps');

// every requirement is named by a ledger row
const items = new Set(rows.filter(r => r.destination.startsWith(`card:${cardId}/`)).flatMap(r => r.item.split(/\s*;\s*/)));
for (const m of card.matchAll(/^### Requirement: (.+)$/gm)) if (!items.has(`Requirement: ${m[1].trim()}`)) problems.push(`card requirement has no ledger row: ${m[1].trim()}`);

// every scenario says how it is checked
for (const sc of card.split(/^#### Scenario: /m).slice(1)) {
  const name = sc.split('\n')[0].trim(); const body = sc.split(/^#{2,4} /m)[0];
  if (!/\*\*Checked by:\*\*/.test(body)) problems.push(`scenario "${name}" has no Checked by line`);
}

// facts and rules name the steps that use them, in order of first use; rules appear in those steps
const listed = name => section(name).split('\n').filter(l => /^- /.test(l));
for (const name of ['Facts', 'Rules']) {
  let last = 0;
  for (const l of listed(name)) {
    const m = l.match(/\(steps? ([\d, and]+)\)/);
    if (!m) { problems.push(`${name}: "${l.slice(2, 50)}…" names no step`); continue; }
    const steps = m[1].split(/[^\d]+/).filter(Boolean).map(Number);
    for (const n of steps) if (!stepNumbers.has(n)) problems.push(`${name}: "${l.slice(2, 50)}…" names step ${n}, which doesn't exist`);
    if (steps[0] < last) problems.push(`${name}: "${l.slice(2, 50)}…" is out of order of first use`);
    last = Math.max(last, steps[0]);
  }
}
const rulesListed = new Set(listed('Rules').flatMap(l => l.match(/rule\.[a-z0-9-]+/g) ?? []));
const rulesInSteps = new Set(procedure.match(/rule\.[a-z0-9-]+/g) ?? []);
for (const r of rulesListed) if (!rulesInSteps.has(r)) problems.push(`Rules: ${r} is listed but no procedure step uses it`);
for (const r of rulesInSteps) if (!rulesListed.has(r)) problems.push(`Procedure: ${r} is used but not listed under Rules`);

// --- summary
const counts = {};
for (const r of rows) { const k = r.destination.startsWith('card:') ? r.destination.replace(/^card:([^/]+)\/.*/, 'card:$1') : r.destination.split(':')[0]; counts[k] = (counts[k] ?? 0) + 1; }
console.log(`${rows.length} rows`); for (const [k, v] of Object.entries(counts).sort()) console.log(`  ${k}: ${v}`);
if (problems.length) { console.error(`${problems.length} problems:\n` + problems.map(p => ' - ' + p).join('\n')); process.exitCode = 1; } else console.log('0 problems');
