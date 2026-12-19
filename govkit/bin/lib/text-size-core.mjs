// Pure text-size measurement, list parsing/formatting, comparison, lowering and change reporting. No I/O imports.

export const LIST_FILE = 'text-limits.txt';
export const START_LIST_FILE = 'start-limits.txt';
export const LIST_PATH = `govkit/${LIST_FILE}`;   // where the lists are in this repository (a project that installs the kit has none)
export const FOLDERS = ['cards', 'rules', 'records', 'standards', 'preamble'];
export const bytes = text => Buffer.byteLength(String(text), 'utf8');
// Words: runs of characters between spaces (any whitespace).
export const wordsOf = text => String(text ?? '').split(/\s+/).filter(Boolean).length;

const sorted = map => new Map([...map].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
export {sorted};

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
// Each entry over its limit, under it, with no line, and each line with no entry. `limits` null is an empty list.
export function compare(sizes, limits) {
  const lim = limits ?? new Map(), r = {over: [], under: [], missing: [], stale: []};
  for (const [name, size] of sizes) { if (!lim.has(name)) r.missing.push({name, size}); else if (size > lim.get(name)) r.over.push({name, size, limit: lim.get(name)}); else if (size < lim.get(name)) r.under.push({name, size, limit: lim.get(name)}); }
  for (const [name, limit] of lim) if (!sizes.has(name)) r.stale.push({name, limit});
  return r;
}
export const isClean = r => !r.over.length && !r.under.length && !r.missing.length && !r.stale.length;
// Within the limits: nothing over, with no line, or with no entry. An entry under its limit is only a warning (`hasShrinkWarnings`).
export const isWithinLimits = r => !r.over.length && !r.missing.length && !r.stale.length;
export const hasShrinkWarnings = r => r.under.length > 0;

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
  for (const x of r.under) L.push(`under its limit: ${x.name}: ${x.size} bytes, limit ${x.limit} (warning, not blocking)`);
  for (const x of r.stale) L.push(`a line with no entry: ${x.name}, limit ${x.limit}`);
  if (r.under.length || r.stale.length) L.push(`Run \`${FIX}\` to lower each limit to its size and remove each line with no entry (a line with no entry blocks the check; an entry under its limit only warns).`);
  return L.join('\n');
}

// The changes to the list between two commits of a repository (`readAt(ref, path)` gives a file's text there, or null): the default branch's and
// the branch's or the merge result's.
export const changesBetween = (readAt, fromRef, toRef) => { const out = {raised: [], added: [], removed: []}; for (const path of [LIST_PATH, `govkit/${START_LIST_FILE}`]) { const at = ref => { const t = readAt(ref, path); return t == null ? null : parseList(t); }; const c = changes(at(fromRef), at(toRef)); for (const key of Object.keys(out)) out[key].push(...c[key]); } return out; };
// The same change as lines for the completion entry and the report: each with both sizes and the owner's words.
export const changeLines = (c, words) => [...c.raised.map(x => `raised ${x.name} from ${x.from} to ${x.to} bytes`), ...c.added.map(x => `added ${x.name} at ${x.size} bytes`), ...c.removed.map(x => `removed ${x.name}, which was ${x.limit} bytes`)].map(l => `${l}, on the owner's words: "${words}"`);

// Is a repository path kit text: a `.md` file under one of the kit's text folders in `govkit/` (the folders `measure` reads)?
export const clean = p => String(p ?? '').trim().replace(/^`+|`+$/g, '').replace(/^\.\//, '');
export const isKitText = path => new RegExp(`^govkit/(?:${FOLDERS.join('|')})/.+\\.md$`).test(clean(path));
// Is it a folder that holds such files: `govkit/`, a text folder of the kit, or a folder inside one (a path ending in "/")?
export function isKitTextFolder(path) {
  const p = clean(path), bare = p.replace(/\/+$/, '');
  return bare === 'govkit' || FOLDERS.some(d => bare === `govkit/${d}` || (p.endsWith('/') && bare.startsWith(`govkit/${d}/`)));
}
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
export function findSpan(text, sentence) {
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
