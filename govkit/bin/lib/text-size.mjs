// The size of the kit's text, and the list of limits that holds it (`text-limits.txt` in the kit's folder).
// An entry is a file of the kit's text (`file cards/planning.md`) or a card as `govkit start` prints it (`card planning intent`), measured in
// bytes of UTF-8. Everything here but `readList`, `writeList` and the file reads of `measure` is a pure function of its arguments.
import {readFileSync, readdirSync, existsSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {renderCard, renderStatic} from './render.mjs';
import {follows, LEVELS} from './plan.mjs';

export const LIST_FILE = 'text-limits.txt';
export const LIST_PATH = `govkit/${LIST_FILE}`;   // where the list is in this repository (a project that installs the kit has none)
const FOLDERS = ['cards', 'rules', 'records', 'standards', 'preamble'];
const bytes = text => Buffer.byteLength(String(text), 'utf8');

// The ways a card can be printed: the work's ratings (and whether its items hold requirement text) change which steps a card holds.
const PATHS = [{}, {risk: 'low', openness: 'low', reach: 'middle'}, {risk: 'low', openness: 'low', reach: 'low', inPlace: true},
  {risk: 'low', openness: 'middle', reach: 'low'}, {risk: 'middle', openness: 'low', reach: 'low'}]
  .flatMap(p => [false, true].map(requirementText => ({...p, requirementText})));
const SIMPLE = PATHS.filter(p => p.risk === 'low' && p.openness === 'low' && p.reach === 'middle');
const STANDARDS = ['testing', 'documentation'];

// The card entries: [name, the sizes of the card over each of its paths]. The largest of them is the entry's size.
function cardSizes(doc, kitRoot) {
  const size = (action, o, paths = PATHS) => Math.max(...paths.map(p => bytes(renderCard(doc, action, kitRoot, {...o, follows: p.risk ? follows(p) : (p.requirementText ? follows({requirementText: true}) : undefined)})))), out = new Map();
  for (const stage of ['intent', 'meaning', 'open']) out.set(`card planning ${stage}`, size('planning', {stage}));
  out.set('card planning simple', size('planning', {}, SIMPLE));
  for (const level of LEVELS) out.set(`card plan-review ${level}`, size('plan-review', {level, standards: STANDARDS}));
  out.set('card delivery-review whole', size('delivery-review', {standards: STANDARDS}));
  out.set('card completion whole', size('completion', {}));
  out.set('card execute whole', size('execute', {standards: STANDARDS}));
  out.set('card worker research', bytes(renderCard(doc, 'worker', kitRoot, {whole: true, only: [], standards: [], given: []})));
  out.set('card worker review', bytes(renderCard(doc, 'worker', kitRoot, {whole: true, only: [], standards: STANDARDS, given: []})));
  out.set('card always block', bytes(renderStatic(doc)));
  return out;
}
const mdFiles = (kitRoot, dir) => !existsSync(join(kitRoot, dir)) ? [] : readdirSync(join(kitRoot, dir), {recursive: true}).map(String).filter(f => f.endsWith('.md')).map(f => `${dir}/${f}`);

// The size of every entry of the kit at `kitRoot`: a Map from the entry's name to its bytes, sorted by name. `doc` is the loaded kit
// (`load(kitRoot)`); a test passes one it has changed in memory.
export function measure(kitRoot, doc = load(kitRoot)) {
  const sizes = new Map(FOLDERS.flatMap(d => mdFiles(kitRoot, d)).map(f => [`file ${f}`, bytes(readFileSync(join(kitRoot, f), 'utf8'))]));
  for (const [k, v] of cardSizes(doc, kitRoot)) sizes.set(k, v);
  return sorted(sizes);
}
const sorted = map => new Map([...map].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));

// The list: one line for each entry, its name and then its bytes, sorted by the name.
export const formatList = limits => [...sorted(limits)].map(([n, b]) => `${n} ${b}`).join('\n') + (limits.size ? '\n' : '');
export function parseList(text) {
  const out = new Map();
  for (const line of String(text ?? '').replace(/\r\n/g, '\n').split('\n')) {
    if (!line.trim()) continue;
    const m = /^((?:file \S+|card \S+ \S+)) (\d+)$/.exec(line.trim());
    if (!m) throw new Error(`${LIST_FILE}: not a line of the list: "${line}" (expected "file <path> <bytes>" or "card <action> <stage> <bytes>")`);
    out.set(m[1], Number(m[2]));
  }
  return out;
}
// The list at `kitRoot`, or null when the kit has none.
export const readList = kitRoot => existsSync(join(kitRoot, LIST_FILE)) ? parseList(readFileSync(join(kitRoot, LIST_FILE), 'utf8')) : null;
export const writeList = (kitRoot, limits) => writeFileSync(join(kitRoot, LIST_FILE), formatList(limits));

// Each entry over its limit, under it, with no line, and each line with no entry. `limits` null is an empty list.
export function compare(sizes, limits) {
  const lim = limits ?? new Map(), r = {over: [], under: [], missing: [], stale: []};
  for (const [name, size] of sizes) { if (!lim.has(name)) r.missing.push({name, size}); else if (size > lim.get(name)) r.over.push({name, size, limit: lim.get(name)}); else if (size < lim.get(name)) r.under.push({name, size, limit: lim.get(name)}); }
  for (const [name, limit] of lim) if (!sizes.has(name)) r.stale.push({name, limit});
  return r;
}
export const isClean = r => !r.over.length && !r.under.length && !r.missing.length && !r.stale.length;

// The list made smaller: each limit above its size is set to the size, each line with no entry is removed. A limit is never raised and no line is
// added. `left` holds the entries left for the owner's yes (over their limit, or with no line).
export function lower(sizes, limits) {
  const r = compare(sizes, limits), list = new Map(limits ?? []);
  for (const {name, size} of r.under) list.set(name, size);
  for (const {name} of r.stale) list.delete(name);
  return {list: sorted(list), lowered: r.under, removed: r.stale, left: {over: r.over, missing: r.missing}};
}

// What changed between two lists, the default branch's and the merged result's. A raise: a limit above the old one. Added: a line the old list had
// not. Removed: a line the new list lacks. A list that does not exist on the old side is the start of the list and holds no growth; a project with
// no list on either side has none.
export function changes(before, after) {
  const out = {raised: [], added: [], removed: []};
  if (!before) return out;
  for (const [name, to] of after ?? []) { if (!before.has(name)) out.added.push({name, size: to}); else if (to > before.get(name)) out.raised.push({name, from: before.get(name), to}); }
  for (const [name, limit] of before) if (!after?.has(name)) out.removed.push({name, limit});
  return out;
}
export const changed = c => c.raised.length + c.added.length + c.removed.length > 0;
// The text to put to the owner for a change of the list; '' when there is none.
export const changesText = c => !changed(c) ? '' : ['Kit text limits (text-limits.txt) this change raises, adds or removes:',
  ...c.raised.map(x => `- raised: ${x.name}, from ${x.from} to ${x.to} bytes`), ...c.added.map(x => `- added: ${x.name}, a new limit of ${x.size} bytes`), ...c.removed.map(x => `- removed: ${x.name}, which was ${x.limit} bytes`)].join('\n');

const FIX = 'node govkit/bin/text-limits.mjs --lower';
// The report of a comparison: one line for each entry, its size and its limit; '' when the list matches.
export function describe(r) {
  const L = [];
  for (const x of r.over) L.push(`over its limit: ${x.name}: ${x.size} bytes, limit ${x.limit} (a raise needs the owner's yes)`);
  for (const x of r.missing) L.push(`no line in the list: ${x.name}: ${x.size} bytes (a new limit needs the owner's yes; its line is "${x.name} ${x.size}")`);
  for (const x of r.under) L.push(`under its limit: ${x.name}: ${x.size} bytes, limit ${x.limit}`);
  for (const x of r.stale) L.push(`a line with no entry: ${x.name}, limit ${x.limit}`);
  if (r.under.length || r.stale.length) L.push(`Run \`${FIX}\` to lower each limit to its size and remove each line with no entry.`);
  return L.join('\n');
}

// The changes to the list between two commits of a repository (`readAt(ref, path)` gives a file's text there, or null): the default branch's and
// the branch's or the merge result's.
export const changesBetween = (readAt, fromRef, toRef) => { const at = ref => { const t = readAt(ref, LIST_PATH); return t === null || t === undefined ? null : parseList(t); }; return changes(at(fromRef), at(toRef)); };
// The same change as lines for the completion entry and the report: each with both sizes and the owner's words.
export const changeLines = (c, words) => [...c.raised.map(x => `raised ${x.name} from ${x.from} to ${x.to} bytes`), ...c.added.map(x => `added ${x.name} at ${x.size} bytes`), ...c.removed.map(x => `removed ${x.name}, which was ${x.limit} bytes`)].map(l => `${l}, on the owner's words: "${words}"`);
