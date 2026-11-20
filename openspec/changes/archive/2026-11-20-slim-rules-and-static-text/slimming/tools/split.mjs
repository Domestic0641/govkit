// Numbers the sentences of each rule and preamble topic Statement in a kit2 folder, so the slimming table can name them.
// Usage: node split.mjs <openspec-kit2 dir> [id…]      (prints "<paragraph>.<sentence> <text>" under each item)
// Reads only. A paragraph is a block between blank lines. A unit is a sentence, a list item or a table row. A bold lead
// that stands alone joins the sentence after it. Nothing splits inside backticks, parentheses or straight double quotes.
import {pathToFileURL} from 'node:url';
import {join, resolve} from 'node:path';

export const sentences = p => { const out = []; let cur = '', tick = false, quote = false, depth = 0;
  for (let i = 0; i < p.length; i++) { const c = p[i]; cur += c;
    if (c === '`') tick = !tick; if (tick) continue;
    if (c === '"') quote = !quote;
    if (c === '(') depth++; if (c === ')') depth = Math.max(0, depth - 1);
    if (depth === 0 && !quote && /[.?!]/.test(c)) { let j = i + 1; while (/[)"'*]/.test(p[j] ?? '')) { cur += p[j]; j++; }
      if (j >= p.length || (/\s/.test(p[j]) && /[A-Z`*"(\[]/.test(p[j + 1] ?? ''))) { out.push(cur.trim()); cur = ''; }
      i = j - 1; } }
  if (cur.trim()) out.push(cur.trim()); return out; };

// The units of one Statement: [{id: 'P.S', text}].
export const units = statement => { const out = []; let pn = 0;
  for (const para of String(statement).trim().split(/\n\s*\n+/)) { pn++; const raw = []; let buf = '';
    for (const l of para.split('\n')) { if (/^\s*([-*]|\d+\.)\s|^\|/.test(l)) { if (buf) { raw.push(...sentences(buf)); buf = ''; } raw.push(l.trim()); } else buf += (buf ? ' ' : '') + l.trim(); }
    if (buf) raw.push(...sentences(buf));
    const merged = []; for (let i = 0; i < raw.length; i++) { if (/^\*\*[^*]+\*\*$/.test(raw[i]) && i + 1 < raw.length) { merged.push(raw[i] + ' ' + raw[i + 1]); i++; } else merged.push(raw[i]); }
    merged.forEach((text, k) => out.push({id: `${pn}.${k + 1}`, text})); }
  return out; };

// Every item the change covers: the preamble topics, then the rules, in the order of framework.md.
export const items = async kit => { const {load} = await import(pathToFileURL(join(resolve(kit), 'bin/lib/framework.mjs')).href); const d = load(resolve(kit));
  return [...d.topics.map(t => ({id: t.id, title: t.title, kind: 'topic', applies: '-', fields: t.fields})), ...d.rules.map(r => ({id: r.id, title: r.title, kind: 'rule', applies: String(r.fields.Applies).trim(), fields: r.fields}))]; };

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) { const kit = process.argv[2], want = process.argv.slice(3);
  if (!kit) { console.error('usage: node split.mjs <openspec-kit2 dir> [id…]'); process.exit(2); }
  for (const x of await items(kit)) { if (want.length && !want.includes(x.id)) continue;
    console.log(`\n=== ${x.id} · ${x.title} [${x.kind}; ${x.applies}; ${Buffer.byteLength(String(x.fields.Statement))} bytes]`);
    console.log(`SUMMARY: ${x.fields.Summary}`);
    for (const u of units(x.fields.Statement)) console.log(`${u.id} ${u.text}`); } }
