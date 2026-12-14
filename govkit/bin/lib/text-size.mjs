// The size of the kit's text, and the list of limits that holds it (`text-limits.txt` in the kit's folder).
// An entry is a file of the kit's text (`file cards/planning.md`) or a card as `govkit start` prints it (`card planning intent`), measured in
// bytes of UTF-8. Everything here but `readList`, `writeList` and the file reads of `measure` is a pure function of its arguments.
import {readFileSync, readdirSync, existsSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {renderCard, renderStatic} from './render.mjs';
import {renderInputs} from './start-inputs.mjs';
import {follows, LEVELS} from './plan.mjs';

export const LIST_FILE = 'text-limits.txt';
export const START_LIST_FILE = 'start-limits.txt';
export const LIST_PATH = `govkit/${LIST_FILE}`;   // where the lists are in this repository (a project that installs the kit has none)
const FOLDERS = ['cards', 'rules', 'records', 'standards', 'preamble'];
const bytes = text => Buffer.byteLength(String(text), 'utf8');
// Words: runs of characters between spaces (any whitespace).
export const wordsOf = text => String(text ?? '').split(/\s+/).filter(Boolean).length;

// The ways a card can be printed: the work's ratings (and whether its items hold requirement text) change which steps a card holds.
const PATHS = [{}, {risk: 'low', openness: 'low', reach: 'middle'}, {risk: 'low', openness: 'low', reach: 'low', inPlace: true},
  {risk: 'low', openness: 'middle', reach: 'low'}, {risk: 'middle', openness: 'low', reach: 'low'}]
  .flatMap(p => [false, true].map(requirementText => ({...p, requirementText})));
const FLAGS = [false, true];
const phaseTwo = (...ways) => ways.flatMap(way => FLAGS.flatMap(hasOpenFindings => FLAGS.flatMap(correctionDue =>
  (way === 'review-first' ? FLAGS : [false]).flatMap(reviewPassed =>
    (way === 'ask-first' || (reviewPassed && !hasOpenFindings && !correctionDue) ? FLAGS : [false])
      .map(approved => ({phase: 2, way, hasOpenFindings, correctionDue, reviewPassed, approved}))))));
const planningVariants = {
  intent: FLAGS.map(hasOpenFindings => ({phase: 1, hasOpenFindings})),
  simple: phaseTwo('simple', 'in-place'),
  meaning: phaseTwo('ask-first'),
  open: phaseTwo('review-first'),
};
const STANDARDS = ['code-design', 'documentation', 'test-operations', 'testing'];

// The card entries: [name, the sizes of the card over each of its paths]. The largest of them is the entry's size.
function cardSizes(doc, kitRoot) {
  const size = (action, o, paths = PATHS) => Math.max(...paths.map(p => bytes(renderCard(doc, action, kitRoot, {...o, follows: p.risk ? follows(p) : (p.requirementText ? follows({requirementText: true}) : undefined)})))), out = new Map();
  for (const [key, variants] of Object.entries(planningVariants)) {
    out.set(`card planning ${key}`, Math.max(...variants.map(planning => bytes(renderCard(doc, 'planning', kitRoot, {planning})))));
  }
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

// A fixed multi-capability fixture for measuring `start` output, pinned to one date and session and touching no repository, disk or clock.
const START_PLAN = `# Plan: p1

Items: alpha, beta

## Executive summary
- Two items deliver the capability changes.

## Meaning
- Notes can be searched and exported.

## Tasks

### 1. Do the thing
- Body of the first task.
`;
const START_ITEM = `# Alpha

## Capability: notes
### No requirement changes
It serves notes.
`;
function startFixture(action, stage) {
  const planning = action === 'planning';
  return {
    action, name: 'p1', stage: planning ? stage : 'open', full: false,
    target: 'plan p1', date: '2026-12-14', session: 's1',
    next: {action: 'planning', why: 'the work goes on'},
    request: null, touched: ['notes', 'search', 'export'],
    capabilities: [
      {name: 'notes', whatItIs: 'keeps notes.', requirements: [{n: 1, name: 'Notes survive'}, {n: 2, name: 'Notes are searched'}]},
      {name: 'search', whatItIs: 'searches notes.', requirements: [{n: 1, name: 'Search finds notes'}]},
      {name: 'export', whatItIs: 'exports notes.', requirements: [{n: 1, name: 'Exports keep notes'}]},
    ],
    wantedItems: [
      '- alpha: search notes — ready · touches notes, search · depends on nothing',
      '- beta: export notes — ready · touches notes, export · depends on alpha',
    ],
    followUps: [
      {id: 'f-notes', status: 'open', for: 'notes', raisedBy: 'owner', summary: 'Notes follow-up', note: 'n1', seenIn: 'direct work', project: 'none'},
      {id: 'f-search', status: 'open', for: 'search', raisedBy: 'agent', summary: 'Search follow-up', note: 'n2', seenIn: 'direct work', project: 'none'},
      {id: 'f-export', status: 'open', for: 'export', raisedBy: 'agent', summary: 'Export follow-up', note: 'n3', seenIn: 'direct work', project: 'none'},
      {id: 'f-other', status: 'open', for: 'other', raisedBy: 'agent', summary: 'Other follow-up', note: '', seenIn: 'direct work', project: 'none'},
      {id: 'f-offer', status: 'offered', for: 'notes', raisedBy: 'agent', summary: 'Offered follow-up', note: '', seenIn: 'direct work', project: 'none'},
    ],
    offeredFollowUps: [{id: 'f-offer', for: 'notes', seenIn: 'direct work', project: 'none', summary: 'Offered follow-up'}],
    research: {
      readable: true, total: 4, names: ['p1', 'alpha', 'beta'],
      entries: [
        {number: 1, kind: 'report', date: '2026-12-01', summary: 'Notes report', status: 'answered', outcome: 'kept', concerns: 'notes', flag: false},
        {number: 2, kind: 'note', date: '2026-12-02', summary: 'Search note', status: 'answered', outcome: 'kept', concerns: 'search', flag: false},
        {number: 3, kind: 'report', date: '2026-12-03', summary: 'Export report', status: 'answered', outcome: 'kept', concerns: 'export', flag: false},
        {number: 4, kind: 'note', date: '2026-12-04', summary: 'Other note', status: 'answered', outcome: 'kept', concerns: 'other', flag: false},
      ],
    },
    openPlans: [{plan: 'p0', items: ['beta'], files: ['a.txt']}],
    projectRules: {rules: ['rule one'], read: [{path: 'docs/a.md', missing: false}]},
    plan: stage === 'intent' && planning ? null : {path: '/repo/plans/p1/plan.md', text: START_PLAN},
    planItems: {ids: ['alpha', 'beta'], items: [{id: 'alpha', text: START_ITEM, drafted: false}, {id: 'beta', text: START_ITEM, drafted: false}], scenarios: ['| alpha | shown |']},
    kitText: null, findings: [], rounds: "Rounds since the owner's last answer: 0.",
    changedFiles: ['- a.txt · task 1'],
    requirements: [
      {cap: 'notes', text: '# notes\n'},
      {cap: 'search', text: '# search\n'},
      {cap: 'export', text: '# export\n'},
    ],
    cited: [1, 2],
  };
}
// The seven start entries: the inputs a stage reads plus the card it prints, in bytes. The card is the largest one the stage can print.
function startSizes(doc, kitRoot) {
  const out = new Map(), planningCard = key => Math.max(...planningVariants[key].map(planning => bytes(renderCard(doc, 'planning', kitRoot, {planning}))));
  const add = (name, action, stage, options = {}) => out.set(name, bytes(renderInputs(startFixture(action, stage))) + bytes(renderCard(doc, action, kitRoot, options)));
  for (const stage of ['intent', 'meaning', 'open']) out.set(`start planning ${stage}`, bytes(renderInputs(startFixture('planning', stage))) + planningCard(stage));
  add('start plan-review whole', 'plan-review', 'open', {standards: STANDARDS});
  add('start execute whole', 'execute', 'open', {standards: STANDARDS});
  add('start delivery-review whole', 'delivery-review', 'open', {standards: STANDARDS});
  add('start completion whole', 'completion', 'open', {});
  return out;
}

// The size of every entry of the kit at `kitRoot`: a Map from the entry's name to its bytes, sorted by name. `doc` is the loaded kit
// (`load(kitRoot)`); a test passes one it has changed in memory.
export function measure(kitRoot, doc = load(kitRoot)) {
  const sizes = new Map(FOLDERS.flatMap(d => mdFiles(kitRoot, d)).map(f => [`file ${f}`, bytes(readFileSync(join(kitRoot, f), 'utf8'))]));
  for (const [k, v] of cardSizes(doc, kitRoot)) sizes.set(k, v);
  for (const [k, v] of startSizes(doc, kitRoot)) sizes.set(k, v);
  return sorted(sizes);
}
const sorted = map => new Map([...map].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));

// The list: one line for each entry, its name and then its bytes, sorted by the name.
export const formatList = limits => [...sorted(limits)].map(([n, b]) => `${n} ${b}`).join('\n') + (limits.size ? '\n' : '');
export function parseList(text) {
  const out = new Map();
  for (const line of String(text ?? '').replace(/\r\n/g, '\n').split('\n')) {
    if (!line.trim()) continue;
    const m = /^((?:file \S+|card \S+ \S+|start \S+ \S+)) (\d+)$/.exec(line.trim());
    if (!m) throw new Error(`${LIST_FILE}: not a line of the list: "${line}" (expected "file <path> <bytes>", "card <action> <stage> <bytes>" or "start <action> <stage> <bytes>")`);
    out.set(m[1], Number(m[2]));
  }
  return out;
}
// The lists at `kitRoot` together (file and card limits in text-limits.txt, start limits in start-limits.txt), or null when the kit has none.
export function readList(kitRoot) {
  const files = [LIST_FILE, START_LIST_FILE].map(f => join(kitRoot, f)).filter(f => existsSync(f));
  if (!files.length) return null;
  const out = new Map();
  for (const f of files) for (const [k, v] of parseList(readFileSync(f, 'utf8'))) out.set(k, v);
  return sorted(out);
}
// Split the list back into its two files: start entries in start-limits.txt, the rest in text-limits.txt.
export function writeList(kitRoot, limits) {
  const text = new Map(), start = new Map();
  for (const [k, v] of limits ?? []) (k.startsWith('start ') ? start : text).set(k, v);
  writeFileSync(join(kitRoot, LIST_FILE), formatList(text));
  writeFileSync(join(kitRoot, START_LIST_FILE), formatList(start));
}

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

// Is a repository path kit text: a `.md` file under one of the kit's text folders in `govkit/` (the folders `measure` reads)?
const clean = p => String(p ?? '').trim().replace(/^`+|`+$/g, '').replace(/^\.\//, '');
export const isKitText = path => new RegExp(`^govkit/(?:${FOLDERS.join('|')})/.+\\.md$`).test(clean(path));
// Is it a folder that holds such files: `govkit/`, a text folder of the kit, or a folder inside one (a path ending in "/")?
export function isKitTextFolder(path) {
  const p = clean(path), bare = p.replace(/\/+$/, '');
  return bare === 'govkit' || FOLDERS.some(d => bare === `govkit/${d}` || (p.endsWith('/') && bare.startsWith(`govkit/${d}/`)));
}
// Does the repository at `root` keep a list of limits for its kit text (only the kit's own repository does)?
export const keepsSizeList = root => existsSync(join(root, LIST_PATH));

// Text made comparable: line breaks, `> ` quote marks and repeated spaces ignored, `\|` read as a pipe. Returns the text and, for each of its
// characters, the index it came from in the original.
function squash(text) {
  const src = String(text ?? '').replace(/\r\n/g, '\n').replace(/\\\|/g, '|'), chars = [], at = [];
  let lineStart = true, space = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (/\s/.test(c)) { if (c === '\n') lineStart = true; space = true; continue; }
    if (lineStart && c === '>') { space = true; continue; }
    if (space && chars.length) { chars.push(' '); at.push(i - 1); }
    space = false; lineStart = false;
    chars.push(c); at.push(i);
  }
  return {text: chars.join(''), at};
}
// The span of `sentence` (or of `first words … last words`) in `text`: {start, end} in the original, or null.
function findSpan(text, sentence) {
  const hay = squash(text), parts = String(sentence).split('…').map(x => squash(x).text);
  if (!parts[0] || !parts.at(-1)) return null;
  const from = hay.text.indexOf(parts[0]);
  if (from < 0) return null;
  let to = from + parts[0].length;
  if (parts.length > 1) { const k = hay.text.indexOf(parts.at(-1), to); if (k < 0) return null; to = k + parts.at(-1).length; }
  return {start: hay.at[from], end: hay.at[to - 1] + 1};
}

// What a plan's proof rows ({file, change: 'add' | 'remove', sentence}) do to the size of each file they name. `texts` gives each file's text on
// the default branch (a Map or an object; a file missing from it is new and has size 0). Per file: its size before, planned after and the
// change; the total of those; each remove row found with its bytes; and the remove rows not found in their file (they take nothing off).
export function proofSizes(rows, texts, allWords = null) {
  const get = f => texts instanceof Map ? texts.get(f) : texts?.[f], files = new Map(), removed = [], notFound = [];
  for (const row of rows ?? []) {
    const file = clean(row.file), kind = String(row.change ?? '').trim().toLowerCase();
    if (!files.has(file)) { const before = bytes(get(file) ?? ''), wb = wordsOf(get(file)); files.set(file, {file, before, after: before, change: 0, wordsBefore: wb, wordsAfter: wb, wordsChange: 0}); }
    const f = files.get(file);
    if (kind === 'add') { const t = String(row.sentence).replace(/\\\|/g, '|'); f.change += bytes(t); f.wordsChange += wordsOf(t); }
    else if (kind === 'remove') {
      const span = findSpan(get(file) ?? '', row.sentence);
      if (!span) notFound.push({file, sentence: row.sentence});
      else { const cut = String(get(file)).slice(span.start, span.end), n = bytes(cut), w = wordsOf(squash(cut).text); f.change -= n; f.wordsChange -= w; removed.push({file, sentence: row.sentence, bytes: n, words: w}); }
    }
    f.after = f.before + f.change; f.wordsAfter = f.wordsBefore + f.wordsChange;
  }
  const list = [...files.values()], sum = k => list.reduce((n, f) => n + f[k], 0);
  const out = {files: list, total: {before: sum('before'), after: sum('after'), change: sum('change'), wordsBefore: sum('wordsBefore'), wordsAfter: sum('wordsAfter'), wordsChange: sum('wordsChange')}, removed, notFound};
  // All kit text on the default branch, in words, now and planned after (given `allWords`, the words of every kit text file there).
  if (Number.isFinite(allWords)) out.kit = {wordsBefore: allWords, wordsAfter: allWords + out.total.wordsChange, wordsChange: out.total.wordsChange};
  return out;
}
