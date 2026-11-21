// Numbers the sentences of an action, a rule, a preamble topic or a fact, so that a row of the trace tables can name them.
// A unit is a sentence, a list item or a table row; a bold lead that stands alone joins the sentence after it.
// Rule, topic and fact units are `<paragraph>.<sentence>`; action units are `<step label> <sentence>`, and `purpose <sentence>`.
// The numbering is the trial's (openspec/changes/archive/2026-11-20-trial-outcome-cards/trial/tools/split.mjs), unchanged.
// Reads only.
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parse, rulesOf, factsOf, ruleNamedBy} from '../../bin/lib/framework.mjs';

export const KIT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const REFERENCE = 'reference/framework-before-m3.md';

export const sentences = p => { const out = []; let cur = '', tick = false, quote = false, depth = 0;
  for (let i = 0; i < p.length; i++) { const c = p[i]; cur += c;
    if (c === '`') tick = !tick; if (tick) continue;
    if (c === '"') quote = !quote;
    if (c === '(') depth++; if (c === ')') depth = Math.max(0, depth - 1);
    if (depth === 0 && !quote && /[.?!]/.test(c)) { let j = i + 1; while (/[)"'*]/.test(p[j] ?? '')) { cur += p[j]; j++; }
      if (j >= p.length || (/\s/.test(p[j]) && /[A-Z`*"(\[]/.test(p[j + 1] ?? ''))) { out.push(cur.trim()); cur = ''; }
      i = j - 1; } }
  if (cur.trim()) out.push(cur.trim()); return out; };

// The units of a Statement or a Definition: [{id: 'P.S', text}].
export const ruleUnits = statement => { const out = []; let pn = 0;
  for (const para of String(statement).trim().split(/\n\s*\n+/)) { if (!para.trim()) continue; pn++; const raw = []; let buf = '';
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

// One version of the framework: 'base' is the reference copy, 'now' is framework.md. kit: the openspec-kit2 folder read.
const cache = new Map();
export const doc = (which = 'base', kit = KIT) => { const f = join(kit, which === 'now' ? 'framework.md' : REFERENCE);
  if (!cache.has(f)) cache.set(f, parse(readFileSync(f, 'utf8'))); return cache.get(f); };

export const KINDS = ['action', 'rule', 'topic', 'fact'];
// Every element in scope of one version, in the order of the file: [{kind, id, title, item, units, always}].
export const elements = d => [
  ...d.actions.map(a => ({kind: 'action', id: a.id, title: a.title, item: a, units: actionUnits(a)})),
  ...d.rules.map(r => ({kind: 'rule', id: r.id, title: r.title, item: r, units: ruleUnits(r.fields.Statement), applies: String(r.fields.Applies).trim()})),
  ...d.topics.map(t => ({kind: 'topic', id: t.id, title: t.title, item: t, units: ruleUnits(t.fields.Statement)})),
  ...d.facts.map(f => ({kind: 'fact', id: f.id, title: f.title, item: f, units: ruleUnits(f.fields.Definition)}))];
// An id may be given as `topic:<id>` or `fact:<id>` when it names both a topic or a fact and another element (the topic and the command `record-header`; facts and actions share no id today).
export const find = (d, id) => { const m = String(id).match(/^(action|rule|topic|fact):(.+)$/); return elements(d).filter(e => m ? e.kind === m[1] && e.id === m[2] : e.id === id); };
export const citedBy = (d, e) => e.kind === 'rule' ? (n => [...n.actions, ...n.topics])(ruleNamedBy(d, e.id)) : e.kind === 'fact' ? d.actions.filter(a => factsOf(a).includes(e.id)).map(a => a.id) : [];
export const norm = t => String(t).replace(/\s+/g, ' ').trim();

export const printSplit = (ids, which, kit = KIT, log = console.log) => { const d = doc(which, kit); let all = elements(d), missing = 0;
  if (ids.length) { all = ids.flatMap(id => { const f = find(d, id); if (!f.length) { console.error(`${id}: no action, rule, topic or fact of that id ${which === 'now' ? 'in framework.md' : 'in the reference copy'}`); missing++; } return f; }); }
  for (const e of all) { const by = citedBy(d, e), bytes = e.kind === 'action' ? '' : `; ${Buffer.byteLength(String(e.kind === 'fact' ? e.item.fields.Definition : e.item.fields.Statement))} bytes`;
    log(`\n=== ${e.id} · ${e.title} [${e.kind}${e.kind === 'rule' ? `; Applies: ${e.applies}` : ''}${e.kind === 'fact' ? `; Use: ${String(e.item.fields.Use).trim()}` : ''}${e.kind === 'rule' || e.kind === 'fact' ? `; cited by ${by.join(', ') || 'no step'}` : ''}${bytes}; ${e.units.length} units]`);
    for (const u of e.units) log(`${u.id} ${u.text}`); }
  if (!ids.length) { const n = k => all.filter(e => e.kind === k).reduce((s, e) => s + e.units.length, 0); log(`\ntotals: ${KINDS.map(k => `${all.filter(e => e.kind === k).length} ${k}s, ${n(k)} sentences`).join('; ')}`); }
  return missing ? 1 : 0; };
