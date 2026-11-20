// Checks the slimming table and the reduced text against a kit2 folder that still holds the original rules.
// Usage: node check.mjs <openspec-kit2 dir at the base commit> [--sizes | --summary]
// --sizes prints each item's bytes before and after; --summary prints the one-line-per-rule table of summary.md.
// Reports: an item with no table or no reduced text; a sentence in no row or in two; a row naming a sentence that does not exist;
// a row whose kind or decision is not one of the allowed words; a reduced Statement larger than its original; a paragraph of a
// reduced Statement without a bold lead (schema §8, Statement style), except a single-paragraph Statement, a list and the paragraph that closes a list.
// Reads only. Exit 0 with "0 problems", 1 otherwise.
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {items, units} from './split.mjs';
import {sections, reducedOf} from './sections.mjs';

const here = join(dirname(fileURLToPath(import.meta.url)), '..'), kit = process.argv[2];
if (!kit) { console.error('usage: node check.mjs <openspec-kit2 dir> [--sizes]'); process.exit(2); }
export const EXCLUDED = ['how-to-work', 'how-to-read-a-step', 'docs.agent-instructions'];   // not in the static text and not pasted (proposal, Boundaries)
const KINDS = ['boundary', 'method', 'description'], DECISIONS = ['keep', 'shorten', 'cut', 'move'];
const B = s => Buffer.byteLength(String(s));
const problems = [], all = (await items(kit)).filter(x => !EXCLUDED.includes(x.id)), tables = sections(join(here, 'table')), reduced = sections(join(here, 'reduced'));
const ids = new Set(all.map(x => x.id)); let before = 0, after = 0, sb = 0, sa = 0; const rowsOut = [], summary = [], count = {};
for (const id of [...tables.keys(), ...reduced.keys()]) if (!ids.has(id)) problems.push(`${id}: not a rule or topic this change covers`);
for (const x of all) { const us = units(x.fields.Statement), order = us.map(u => u.id), seen = new Map(order.map(i => [i, 0]));
  const tally = {}; let biggest = {n: 0};
  if (!tables.has(x.id)) problems.push(`${x.id}: no table`);
  else for (const l of tables.get(x.id).split('\n')) { if (!/^\|/.test(l) || /^\|\s*(-|Sentences)/.test(l)) continue;
    const c = l.trim().replace(/^\||\|$/g, '').split('|').map(s => s.trim());
    if (c.length !== 4) { problems.push(`${x.id}: a row does not have four cells: ${l.slice(0, 60)}`); continue; }
    if (!KINDS.includes(c[1])) problems.push(`${x.id} ${c[0]}: kind "${c[1]}"`);
    if (!DECISIONS.includes(c[2])) problems.push(`${x.id} ${c[0]}: decision "${c[2]}"`);
    if (!c[3]) problems.push(`${x.id} ${c[0]}: no reason`);
    let n = 0;
    for (const part of c[0].split(',').map(s => s.trim())) { const [a, b] = part.split('–'), i = order.indexOf(a), j = b ? order.indexOf(b) : i;
      if (i < 0 || j < 0 || j < i) { problems.push(`${x.id}: row "${c[0]}" names no sentence range`); continue; }
      for (let k = i; k <= j; k++) { seen.set(order[k], seen.get(order[k]) + 1); n++; } }
    count[`${c[1]} ${c[2]}`] = (count[`${c[1]} ${c[2]}`] ?? 0) + n;
    tally[c[2]] = (tally[c[2]] ?? 0) + n; if ((c[2] === 'cut' || c[2] === 'move') && n > biggest.n) biggest = {n, reason: c[3], kind: c[1]}; }
  for (const [i, n] of seen) if (tables.has(x.id) && n !== 1) problems.push(`${x.id}: sentence ${i} is in ${n} rows`);
  const o = B(String(x.fields.Statement).trim()); let r = o;
  if (!reduced.has(x.id)) problems.push(`${x.id}: no reduced text`);
  else { const red = reducedOf(reduced.get(x.id)); r = B(red.statement);
    if (r > o) problems.push(`${x.id}: the reduced Statement (${r}) is larger than the original (${o})`);
    if (red.summary != null && B(red.summary) > 350) problems.push(`${x.id}: the Summary is ${B(red.summary)} bytes, over 350`);
    const paras = red.statement.split(/\n\s*\n/);
    const isList = p => /^\s*([-*]|\d+\.)\s|^\||^```/.test(p ?? '');   // a paragraph that closes a list needs no lead
    if (paras.length > 1 && red.statement !== String(x.fields.Statement).trim()) paras.forEach((p, i) => { if (!/^\*\*[^*]+\.\*\*( |$)/.test(p) && !isList(p) && !isList(paras[i - 1])) problems.push(`${x.id}: a paragraph has no bold lead: ${p.slice(0, 50)}`); }); }
  const isStatic = x.kind === 'topic' || x.applies === 'always';
  if (isStatic) { sb += o; sa += r; } else { before += o; after += r; }
  rowsOut.push(`${x.id} | ${isStatic ? 'static' : 'pasted'} | ${o} | ${r} | ${us.length}`);
  summary.push(`| \`${x.id}\` | ${isStatic ? 'static' : 'pasted'} | ${o.toLocaleString('en-US')} | ${r.toLocaleString('en-US')} | ${tally.keep ?? 0} / ${tally.shorten ?? 0} / ${(tally.cut ?? 0) + (tally.move ?? 0)} | ${biggest.n ? biggest.reason : 'Nothing is cut.'} |`); }
if (process.argv.includes('--sizes')) { console.log('item | where | bytes before | bytes after | sentences'); console.log(rowsOut.join('\n'));
  console.log(`\nstatic Statements: ${sb} -> ${sa}\npasted Statements: ${before} -> ${after}\nsentences by kind and decision: ${JSON.stringify(count)}`); }
if (process.argv.includes('--summary')) { console.log('| Rule or topic | Where | Bytes before | Bytes after | Sentences kept / shortened / cut or moved | The largest cut, and why |\n|---|---|---|---|---|---|'); console.log(summary.join('\n'));
  console.log(`| **Static text, Statements** | | ${sb.toLocaleString('en-US')} | ${sa.toLocaleString('en-US')} | | |\n| **Pasted rules, Statements** | | ${before.toLocaleString('en-US')} | ${after.toLocaleString('en-US')} | | |`); process.exit(problems.length ? 1 : 0); }
for (const p of problems) console.log('problem: ' + p);
console.log(`${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
