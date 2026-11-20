// Numbers the sentences of the four trial actions' steps and of the rules their cards paste, so the table can name them.
// Usage: node split.mjs <openspec-kit2 dir> [id…]     an id is an action id (its Purpose and steps) or a rule id; none: all in scope
// Reads only. A unit is a sentence, a list item or a table row; a bold lead that stands alone joins the sentence after it.
// Rule units are `<paragraph>.<sentence>`; step units are `<step label> <sentence>`, and `purpose <sentence>` for the Purpose.
import {pathToFileURL} from 'node:url';
import {join, resolve} from 'node:path';

export const ACTIONS = ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose'];

export const sentences = p => { const out = []; let cur = '', tick = false, quote = false, depth = 0;
  for (let i = 0; i < p.length; i++) { const c = p[i]; cur += c;
    if (c === '`') tick = !tick; if (tick) continue;
    if (c === '"') quote = !quote;
    if (c === '(') depth++; if (c === ')') depth = Math.max(0, depth - 1);
    if (depth === 0 && !quote && /[.?!]/.test(c)) { let j = i + 1; while (/[)"'*]/.test(p[j] ?? '')) { cur += p[j]; j++; }
      if (j >= p.length || (/\s/.test(p[j]) && /[A-Z`*"(\[]/.test(p[j + 1] ?? ''))) { out.push(cur.trim()); cur = ''; }
      i = j - 1; } }
  if (cur.trim()) out.push(cur.trim()); return out; };

// The units of one rule Statement: [{id: 'P.S', text}].
export const ruleUnits = statement => { const out = []; let pn = 0;
  for (const para of String(statement).trim().split(/\n\s*\n+/)) { pn++; const raw = []; let buf = '';
    for (const l of para.split('\n')) { if (/^\s*([-*]|\d+\.)\s|^\|/.test(l)) { if (buf) { raw.push(...sentences(buf)); buf = ''; } raw.push(l.trim()); } else buf += (buf ? ' ' : '') + l.trim(); }
    if (buf) raw.push(...sentences(buf));
    const merged = []; for (let i = 0; i < raw.length; i++) { if (/^\*\*[^*]+\*\*$/.test(raw[i]) && i + 1 < raw.length) { merged.push(raw[i] + ' ' + raw[i + 1]); i++; } else merged.push(raw[i]); }
    merged.forEach((text, k) => out.push({id: `${pn}.${k + 1}`, text})); }
  return out; };

// The units of one action: its Purpose, then each step's body text. [{id: '<label> <n>', text}].
export const actionUnits = a => { const out = [];
  sentences(String(a.fields.Purpose).replace(/\s+/g, ' ').trim()).forEach((text, k) => out.push({id: `purpose ${k + 1}`, text}));
  for (const s of a.steps) sentences(String(s.text ?? '').replace(/\s+/g, ' ').trim()).forEach((text, k) => out.push({id: `${s.label} ${k + 1}`, text}));
  return out; };

export const loadKit = async kit => { const {load, rulesOf} = await import(pathToFileURL(join(resolve(kit), 'bin/lib/framework.mjs')).href); const d = load(resolve(kit)); return {d, rulesOf}; };

// Everything in scope: the four actions, then the rules their steps cite, in the order of framework.md.
export const scope = async kit => { const {d, rulesOf} = await loadKit(kit);
  const actions = ACTIONS.map(id => d.actions.find(a => a.id === id));
  const cited = new Set(actions.flatMap(a => rulesOf(a)));
  const rules = d.rules.filter(r => cited.has(r.id) && String(r.fields.Applies).trim() !== 'always');
  return {d, actions, rules, citedBy: id => actions.filter(a => rulesOf(a).includes(id)).map(a => a.id)}; };

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) { const kit = process.argv[2], want = process.argv.slice(3);
  if (!kit) { console.error('usage: node split.mjs <openspec-kit2 dir> [id…]'); process.exit(2); }
  const s = await scope(kit);
  for (const a of s.actions) { if (want.length && !want.includes(a.id)) continue; const us = actionUnits(a);
    console.log(`\n=== ${a.id} · ${a.title} [action; ${us.length} units]`); for (const u of us) console.log(`${u.id} ${u.text}`); }
  for (const r of s.rules) { if (want.length && !want.includes(r.id)) continue; const us = ruleUnits(r.fields.Statement);
    console.log(`\n=== ${r.id} · ${r.title} [rule; cited by ${s.citedBy(r.id).join(', ')}; ${Buffer.byteLength(String(r.fields.Statement))} bytes; ${us.length} units]`); for (const u of us) console.log(`${u.id} ${u.text}`); } }
