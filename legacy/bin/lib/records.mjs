// Record files: the reader, the lossless writer-back and the entry writer (design D2, D3 of change build-ledger-layer).
// A record file is a title and preamble followed by entries, or one entry. Entries are separated by a line that is
// exactly `---` with a blank line on each side. An entry is: lines before the header (heading, comments), the header
// block of `key: value` lines, and the body, kept verbatim. Writing a parsed file back gives the same bytes.
// Node built-ins only. The catalogue comes from framework.md through lib/framework.mjs `load()`.
import {readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from './framework.mjs';

export const K = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const SEP = '\n\n---\n\n';
const KEY = /^([a-z][a-z-]*):(?: (.*))?$/s;
const START = /^(entry|version): /;
// Fixed header keys after the number key and `kind`/`record`, in the writer's order (preamble `record-header`).
const AFTER_TARGET = ['action', 'route', 'date', 'session', 'source', 'purpose', 'authority', 'base', 'summary'];
export const HEADER_KEYS = AFTER_TARGET;   // the one key list: record-header's fixed options and the writer's header order
// What a header already holds when the file and the label are known (decision 3, task 1.1): the record and its target from the file's
// path, and the route `pending`. A file that is no ledger of a change or an idea derives nothing but the route.
export function derivedHeader({file, label = null, action} = {}) {
  const f = String(file ?? '').replace(/\\/g, '/'), out = {route: 'pending'};
  const c = /(?:^|\/)openspec\/changes\/([^/]+)\/(?:ledger\.md|units\/[^/]+\.md)$/.exec(f), i = /(?:^|\/)ideas\/([^/]+)\/ledger\.md$/.exec(f);
  if (c) { out.record = 'change-ledger'; out.change = c[1]; }
  else if (i) { out.record = 'idea-ledger'; out.idea = i[1]; }
  const a = action ?? label?.action; if (a) out.action = a;
  return out;
}
const MULTI = ['idea-ledger', 'change-ledger', 'idea', 'research'];
const TITLES = {
  'idea-ledger': s => `# Idea ledger · idea ${s} · \`ideas/${s}/ledger.md\``,
  'change-ledger': s => `# Change ledger · change ${s} · \`openspec/changes/${s}/ledger.md\``,
  idea: s => `# Idea artifact · idea ${s} · \`ideas/${s}/idea.md\``,
  research: s => `# Research artifact · idea ${s} · \`ideas/${s}/research.md\``,
};
const lineOf = h => h.raw ?? (h.value === '' ? `${h.key}:` : `${h.key}: ${h.value}`);

// ---- the catalogue, as the reader and writer need it
export const LINE_MARKER = '<!-- agent: complete this line -->';   // task 3.2: written with a review line the agent still completes; the route refuses it
export const OPTIONAL = 'Optional: left out means none.';
const cache = new Map();
export function catalogue(kroot = K) {
  if (cache.has(kroot)) return cache.get(kroot);
  const doc = load(kroot), defs = new Map();
  for (const info of doc.information) for (const e of info.entries ?? []) {
    if (!e.template.startsWith('templates/')) continue;   // change artifacts are OpenSpec's: no record header
    const text = readFileSync(join(kroot, e.template), 'utf8'), t = parseRecord(text).entries[0];
    const keys = t?.header.map(h => h.key) ?? [];
    const numKey = keys[0], targetKey = info.id === 'follow-ups' ? null : keys[3];
    const fixed = [numKey, 'kind', 'record', ...(targetKey ? [targetKey] : []), ...AFTER_TARGET];
    const props = (e.propValues ?? []).filter(p => !fixed.includes(p.name));
    const tl = text.split('\n'), sections = tl.filter(l => /^## /.test(l));
    // task 4.1: a section whose guidance begins with this line may be left out of a body and reads as none (decision 7)
    const optional = new Set(sections.filter(h => tl[tl.indexOf(h) + 1] === OPTIONAL));
    defs.set(`${info.id}/${e.name}`, {record: info.id, kind: e.name, write: e.write, template: e.template, numKey, targetKey, fixed, declared: e.propValues ?? [], props,
      order: [...fixed, ...props.map(p => p.name)], templateKeys: keys, sections, optional});
  }
  const cat = {doc, defs, root: kroot, def: (record, kind) => defs.get(`${record}/${kind}`), records: [...new Set([...defs.values()].map(d => d.record))]};
  cache.set(kroot, cat);
  return cat;
}

// ---- parse and serialize (lossless)
function parseEntry(piece) {
  const lines = piece.split('\n'), i = lines.findIndex(l => START.test(l));
  if (i < 0) return null;
  let j = i;
  while (j < lines.length && KEY.test(lines[j])) j++;
  const header = lines.slice(i, j).map(raw => { const m = raw.match(KEY); return {key: m[1], value: m[2] ?? '', raw}; });
  const pre = lines.slice(0, i), rest = lines.slice(j);
  return {pre, heading: pre.find(l => /^# /.test(l)) ?? null, header, rest};
}
export function parseRecord(text) {
  const pieces = String(text).split(SEP);
  let preamble = null;
  if (pieces.length > 1 && !pieces[0].split('\n').some(l => START.test(l))) preamble = pieces.shift();
  // A piece with no header between two separators is a note (for example an italic line after the last entry): kept, not an entry.
  const all = pieces.map(p => parseEntry(p) ?? {note: p});
  if (all.length === 1 && all[0].note !== undefined) throw new Error('the file has no entry header (no line starting "entry: " or "version: ")');
  return {preamble, pieces: all, entries: all.filter(x => x.note === undefined)};
}
export const serializeEntry = e => e.note !== undefined ? e.note : [...e.pre, ...e.header.map(lineOf)].join('\n') + (e.rest.length ? '\n' + e.rest.join('\n') : '');
export const serializeRecord = r => [...(r.preamble === null ? [] : [r.preamble]), ...r.pieces.map(serializeEntry)].join(SEP);

export const get = (e, key) => e.header.find(h => h.key === key)?.value;
export const numberOf = e => get(e, 'entry') ?? get(e, 'version');
export function setHeader(e, key, value) {   // replaces the value of an existing key, or adds the line at the end of the header
  const h = e.header.find(x => x.key === key);
  if (h) { h.value = value; delete h.raw; } else e.header.push({key, value});
}
export const body = e => e.rest.join('\n').replace(/^\n/, '');
const label = e => `entry ${numberOf(e) ?? '?'} (${get(e, 'kind') ?? 'no kind'})`;

// ---- validation against the catalogue
export function validateEntry(e, cat, {template = false} = {}) {
  const errs = [], L = label(e), keys = e.header.map(h => h.key);
  for (const k of new Set(keys)) if (keys.filter(x => x === k).length > 1) errs.push(`${L}: key "${k}" appears twice in the header`);
  const record = get(e, 'record'), kind = get(e, 'kind');
  if (!record || !cat.records.includes(record)) { errs.push(`${L}: unknown record "${record ?? ''}"`); return errs; }
  const def = cat.def(record, kind);
  if (!def) { errs.push(`${L}: record "${record}" has no kind "${kind ?? ''}"`); return errs; }
  const allowed = new Set(def.record === 'follow-ups' ? [...def.order, 'idea', 'change'] : def.order);
  for (const k of new Set(keys)) if (!allowed.has(k)) errs.push(`${L}: key "${k}" is neither fixed nor declared for ${record} › ${kind}`);
  for (const k of def.fixed) if (!keys.includes(k)) errs.push(`${L}: fixed key "${k}" is missing`);
  if (def.record === 'follow-ups' && keys.includes('idea') && keys.includes('change')) errs.push(`${L}: a follow-up names an idea or a change, not both`);
  if (!template) for (const p of def.declared) { const v = get(e, p.name); if (v !== undefined && p.values.length && !p.values.includes(v)) errs.push(`${L}: key "${p.name}" is "${v}", not one of ${p.values.join(' | ')}`); }
  const b = body(e);
  if (def.record === 'idea' && kind === 'sequence') { const r = readItems(b, cat); errs.push(...r.errors.map(x => `${L}: ${x}`)); }
  return errs;
}
export function validateRecord(rec, cat, opts) { return rec.entries.flatMap(e => validateEntry(e, cat, opts)); }

// task 4.1: the lines of a section; a section the template marks optional and the entry leaves out reads as none.
export function sectionOrNone(entry, def, name) {
  const h = name.startsWith('## ') ? name : `## ${name}`, ls = sectionLines(body(entry), h.slice(3));
  const present = body(entry).split('\n').includes(h);
  return !present && def?.optional?.has(h) ? ['none'] : ls;
}
// ---- sequence items and review lines
export const sectionLines = (b, name) => { const ls = b.split('\n'), i = ls.findIndex(l => l === `## ${name}`); if (i < 0) return []; const out = []; for (let k = i + 1; k < ls.length && !/^## /.test(ls[k]); k++) out.push(ls[k]); return out; };
// The first `<key>: <7 to 40 hex>` at the start of a line in an entry's section "Coverage and rigor", or null.
export const sectionSha = (entry, key) => (new RegExp(`^${key}:\\s*([0-9a-f]{7,40})\\b`, 'mi').exec(sectionLines(body(entry), 'Coverage and rigor').join('\n')) ?? [])[1] ?? null;
export const reviewedCommit = entry => sectionSha(entry, 'reviewed commit');
// The drafted review entry's lines: each `### <label> · <what>` section with its result.
export function reviewLines(entry) {
  const ls = body(entry).split('\n'), i = ls.findIndex(l => l === '## Lines'), out = [];
  if (i < 0) return out;
  for (const l of ls.slice(i + 1)) {
    if (/^## /.test(l)) break;
    const h = l.match(/^### (.+?) · (.+)$/); if (h) { out.push({label: h[1].replace(/`/g, '').trim(), text: ''}); continue; }
    if (out.length) out.at(-1).text += l + '\n';
  }
  // both forms: the full one (Step and product, Reference, Result) and the short pass line (`of:` then `- **Result**: pass at <commit>, against <reference>`)
  return out.map(x => ({...x, open: /\*\*Result\*\*:?\s*`?open\b/i.test(x.text), pass: /\*\*Result\*\*:?\s*`?pass\b/i.test(x.text)}));
}
const itemKeysCache = new Map();
export function itemKeys(cat) {   // the field names the sequence template gives an item, parsed once per catalogue root (task 5.8)
  if (itemKeysCache.has(cat.root)) return itemKeysCache.get(cat.root);
  const t = readFileSync(join(cat.root, 'templates/idea/sequence.md'), 'utf8');
  const keys = sectionLines(t, 'Items').map(l => l.match(/^([a-z][a-z-]*): /)?.[1]).filter(Boolean);
  itemKeysCache.set(cat.root, keys);
  return keys;
}
export function readItems(b, cat) {
  const keys = itemKeys(cat), items = [], errors = [];
  let item = null, last = null;
  for (const l of sectionLines(b, 'Items')) {
    const h = l.match(/^### (\d+)\. (.+)$/);
    if (h) { item = {number: Number(h[1]), name: h[2].trim(), fields: {}}; items.push(item); last = null; continue; }
    if (!item) continue;
    // change fewer-mechanical-steps, decision 7: a line of the item's own, before any field, that starts `As in version N, item M` and ends
    // there or goes on after `.` or `;`, says the item is item M of sequence version N (state.mjs resolves it); prose after it is ignored.
    const inh = last === null && !item.inherits ? l.match(/^As in version (\d+), item (\d+)(?=[.;]|\s*$)/) : null;
    if (inh) { item.inherits = {version: Number(inh[1]), item: Number(inh[2])}; continue; }
    const k = l.match(/^([a-z][a-z-]*): ?(.*)$/);
    if (k && keys.includes(k[1])) { if (k[1] in item.fields) errors.push(`item ${item.number} has the field "${k[1]}" twice`); item.fields[k[1]] = k[2]; last = k[1]; }
    else if (l.trim() && last) item.fields[last] += '\n' + l;
  }
  return {items, errors};
}
export function readLines(b) {   // review lines: `### <label> · <what>`, first line `of: <references>`
  const out = [];
  let cur = null;
  for (const l of sectionLines(b, 'Lines')) {
    const h = l.match(/^### (.+?) · (.+)$/);
    if (h) { cur = {label: h[1], what: h[2], of: null, first: true}; out.push(cur); continue; }
    if (cur && cur.first && l.trim()) { cur.first = false; const m = l.match(/^of: ?(.*)$/); if (m) cur.of = m[1]; }
  }
  return out.map(({first, ...x}) => x);
}

// ---- the writer
const today = () => new Date().toISOString().slice(0, 10);
const one = (k, v) => { if (typeof v !== 'string' || v.trim() === '') throw new Error(`"${k}" is missing`); if (/[\r\n]/.test(v)) throw new Error(`"${k}" has a line break`); return v; };
export function nextNumber(text, def) {
  if (!text) return 1;
  const ns = parseRecord(text).entries.map(e => Number(get(e, def.numKey))).filter(Number.isFinite);
  return (ns.length ? Math.max(...ns) : 0) + 1;
}
// Builds the entry text. `fields` holds the fixed keys the caller gives (action, route, session, source, purpose,
// authority, base, summary, date), `props` the declared properties. A fixed key is also a declared one for some entries
// (summary, route, change): the caller gives it once, in `fields`.
export function buildEntry(cat, {record, kind, target, fields = {}, props = {}, number, date, body: bodyText = null}) {
  const def = cat.def(record, kind);
  if (!def) throw new Error(`record "${record}" has no entry "${kind}" with a kit template`);
  const given = {...fields, ...props}, vals = {};
  for (const k of Object.keys(fields)) if (!AFTER_TARGET.includes(k)) throw new Error(`"${k}" is not a fixed header field`);
  const declared = new Set(def.props.map(p => p.name));
  for (const k of Object.keys(props)) if (!declared.has(k)) throw new Error(`"${k}" is not a property declared for ${record} › ${kind}; its properties: ${def.props.map(p => p.name).join(', ') || 'none'}`);
  vals[def.numKey] = String(number);
  vals.kind = kind; vals.record = record;
  if (def.targetKey) { const t = target?.[def.targetKey]; if (!t) throw new Error(`the target ${def.targetKey} is missing; ${record} › ${kind} needs --${def.targetKey} <name> (or, in a session, a label naming the ${def.targetKey})`); vals[def.targetKey] = one(def.targetKey, t); }
  else if (target && (target.idea || target.change)) { const k = target.idea ? 'idea' : 'change'; vals[k] = one(k, target[k]); }
  const absent = AFTER_TARGET.filter(k => k !== 'date' && (typeof given[k] !== 'string' || given[k].trim() === ''));
  if (absent.length) throw new Error(`"${absent[0]}" is missing; ${record} › ${kind} requires ${AFTER_TARGET.filter(k => k !== 'date').join(', ')} (missing: ${absent.join(', ')})`);
  for (const k of AFTER_TARGET) vals[k] = k === 'date' ? one('date', given.date ?? date ?? today()) : one(k, given[k]);
  for (const p of def.props) if (p.name in props) {
    if (p.name === 'note' && props.note === '') { vals.note = ''; continue; }   // a follow-up's note starts empty
    const v = one(p.name, props[p.name]);
    if (p.values.length && !p.values.includes(v)) throw new Error(`"${p.name}" is "${v}", not one of ${p.values.join(' | ')}`);
    vals[p.name] = v;
  }
  const order = def.record === 'follow-ups' ? [def.numKey, 'kind', 'record', ...(vals.idea ? ['idea'] : vals.change ? ['change'] : []), ...AFTER_TARGET, ...def.props.map(p => p.name)] : def.order;
  const header = order.filter(k => k in vals).map(k => vals[k] === '' ? `${k}:` : `${k}: ${vals[k]}`);
  const heading = def.record === 'follow-ups' ? [] : [`# ${def.numKey === 'version' ? 'version ' : ''}${number} · ${kind} · ${vals.action} / ${vals.route}`, ''];
  if (bodyText !== null) return [...heading, ...header, ''].join('\n') + '\n' + bodyChecked(def, bodyText);
  return [...heading, ...header, '', ...def.sections.flatMap(s => [s, ''])].join('\n') + '\n';
}
// R2b D3: a body given with the header (record-header --body-file). Its level-2 headings must be the template's, in order;
// deeper headings are not compared. Refused as body-form (form), naming the heading, before anything is written.
export function bodyChecked(def, text) {
  const t = String(text).replace(/\r\n/g, '\n').replace(/^\n+/, '').replace(/\n*$/, '\n');
  let fence = false; const heads = [];
  for (const l of t.split('\n')) { if (/^(```|~~~)/.test(l)) fence = !fence; else if (!fence && /^## /.test(l)) heads.push(l.trimEnd()); }
  const all = def.sections, opt = def.optional ?? new Set(), want = all.filter(h => opt.has(h) ? heads.includes(h) : true), shown = all.join(', ') + (opt.size ? `. Optional, may be left out: ${all.filter(h => opt.has(h)).join(', ')}` : ''), err = m => Object.assign(new Error(`body-form (form): ${m}; the body's level-2 headings must be the template's, in order: ${shown}. Nothing was written. Write it in one call, the header options and the body as a here-document:\n./osgk record-header <the same options> --body-file - <<'BODY'\n${all.map(h => `${h}\n<text>\n`).join('\n')}BODY`), {code: 1});
  if (t.trim() && !/^## /.test(t)) throw err('the body has text before its first heading');
  for (let i = 0; i < Math.max(heads.length, want.length); i++) {
    if (heads[i] === want[i]) continue;
    if (heads[i] === undefined) throw err(`the heading "${want[i]}" is missing`);
    if (!want.includes(heads[i])) throw err(`the heading "${heads[i]}" is not in the template`);
    if (heads.indexOf(heads[i]) !== i) throw err(`the heading "${heads[i]}" appears twice`);
    if (want[i] !== undefined && heads.includes(want[i])) throw err(`the heading "${heads[i]}" is out of order (expected "${want[i]}" here)`);
    throw err(`the heading "${want[i]}" is missing`);
  }
  return t;
}
// Pure: the new file text for an existing text (or null) and one entry.
export function appendEntry(cat, existing, spec) {
  const def = cat.def(spec.record, spec.kind);
  if (!def) throw new Error(`record "${spec.record}" has no entry "${spec.kind}" with a kit template`);
  const number = spec.number ?? (def.record === 'follow-ups' ? (() => { throw new Error('a follow-up is numbered by its id: pass number'); })() : nextNumber(existing, def));
  const entry = buildEntry(cat, {...spec, number});
  if (existing) return {number, text: existing.replace(/\n+$/, '\n') + '\n---\n\n' + entry};
  if (!MULTI.includes(def.record)) return {number, text: entry};
  const t = spec.target?.idea ?? spec.target?.change;
  if (!t) throw new Error('a new file needs the target name for its title');
  return {number, text: `${TITLES[def.record](t)}\n\n---\n\n${entry}`};
}
export function writeEntry({root = K, path, ...spec}) {
  const cat = catalogue(root), existing = existsSync(path) ? readFileSync(path, 'utf8') : null;
  const r = appendEntry(cat, existing, spec);
  mkdirSync(dirname(path), {recursive: true});
  writeFileSync(path, r.text);
  return {path, number: r.number};
}
