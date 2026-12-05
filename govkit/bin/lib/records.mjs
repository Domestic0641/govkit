// Entries of a ledger file. A ledger file is an optional title block, then entries separated by a line that is exactly
// `---` with a blank line on each side. An entry is a header block of `key: value` lines, starting with `entry: <n>`,
// then a blank line, then the body in Markdown. Writing a parsed ledger back gives the same bytes.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {templateOf} from './render.mjs';
import {FOOT} from './foot.mjs';
import {inLevel, LEVELS} from './plan.mjs';

export const SEP = '\n\n---\n\n';
const KEY = /^([a-z][a-z-]*):(?: (.*))?$/s;
const HEADING = /^## /;
// An instruction line of a template section starts with "> ". A section the command fills starts with the line "> (written by the command)".
export const COMMAND_MARK = '(written by the command)';
export const isInstruction = l => l === '>' || l.startsWith('> ');
const instructionText = l => l.slice(2);
// The sections of an entry body: [{heading, lines}] (lines before the first heading are not a section).
export function sectionsOf(body) {
  const out = [];
  for (const l of String(body ?? '').split('\n')) { if (HEADING.test(l)) out.push({heading: l, lines: []}); else if (out.length) out.at(-1).lines.push(l); }
  return out;
}
// What a section holds besides its instruction lines.
export const answerOf = lines => lines.filter(l => !isInstruction(l)).join('\n').trim();
// The body with the instruction lines of every section that holds an answer taken out.
export const withoutInstructions = body => String(body ?? '').split('\n').reduce((acc, l) => { if (HEADING.test(l)) acc.push({heading: l, lines: []}); else if (acc.length) acc.at(-1).lines.push(l); else acc.push({heading: null, lines: [l]}); return acc; }, [])
  .map(s => s.heading === null ? s.lines : [s.heading, ...(answerOf(s.lines) === '' ? s.lines : s.lines.filter(l => !isInstruction(l)))]).flat().join('\n');

// ---- parse and serialize
function parseEntry(piece, at) {
  const lines = piece.split('\n');
  if (!/^entry:/.test(lines[0])) throw new Error(`ledger piece ${at} does not start with an "entry:" line`);
  let j = 0;
  while (j < lines.length && lines[j] !== '') {
    if (!KEY.test(lines[j])) throw new Error(`ledger piece ${at}: "${lines[j]}" is not a "key: value" header line`);
    j++;
  }
  const header = lines.slice(0, j).map(l => { const m = KEY.exec(l); return {key: m[1], value: m[2] ?? ''}; });
  const n = header[0].value.trim();
  return {number: /^\d+$/.test(n) ? Number(n) : null, header, body: lines.slice(j + 1).join('\n'), raw: piece};
}
export function parseLedger(text) {
  text = String(text ?? '');
  if (text === '') return {title: '', entries: []};
  const pieces = text.split(SEP);
  let title = '';
  if (!/^entry:/.test(pieces[0])) {
    if (pieces[0] === '') throw new Error('ledger starts with a separator and no title');
    title = pieces.shift();
    if (!pieces.length) return {title, entries: []};
  }
  return {title, entries: pieces.map((p, i) => parseEntry(p, i + 1))};
}
export const serializeLedger = ledger => [...(ledger.title === '' ? [] : [ledger.title]), ...ledger.entries.map(e => e.raw)].join(SEP);

const get = (e, key) => e.header.find(h => h.key === key)?.value;
const label = e => `entry ${e.number ?? '?'}`;

// ---- the definition of one kind of entry, from its template
export function entryDef(kitRoot, record, kind) {
  const info = load(kitRoot).information.find(i => i.id === record);
  if (!info) throw new Error(`the kit has no record "${record}"`);
  if (!(info.entries ?? []).some(e => e.name === kind)) throw new Error(`record "${record}" has no entry kind "${kind}"`);
  const lines = templateOf(kitRoot, record, kind).split('\n'), foot = lines.indexOf(FOOT), first = lines.findIndex(l => HEADING.test(l));
  // A template with a foot (an item, a purpose, a follow-up) has its header lines "- key: value" under `## Record`, at the end.
  const end = foot >= 0 ? foot : first < 0 ? lines.length : first, keys = [], enums = {}, keyLine = foot >= 0 ? /^- ([a-z][a-z-]*): (.*)$/ : /^([a-z][a-z-]*): (.*)$/;
  for (const l of foot >= 0 ? lines.slice(foot + 1) : lines.slice(1, end)) {
    const m = keyLine.exec(l);
    if (!m) continue;
    keys.push(m[1]);
    const e = /^<([^<>]*)>$/.exec(m[2].trim());
    if (e && e[1].includes('|')) enums[m[1]] = e[1].split('|').map(s => s.trim());
  }
  const sections = [], guidance = {}, commandFilled = new Set();
  if (first >= 0 && first < (foot >= 0 ? foot : lines.length)) {
    let cur = null;
    for (const l of lines.slice(first, foot >= 0 ? foot : lines.length)) {
      if (HEADING.test(l)) { cur = l; sections.push(l); guidance[l] = []; } else if (isInstruction(l)) guidance[cur].push(instructionText(l));
    }
    for (const h of sections) { if (guidance[h][0] === COMMAND_MARK) { commandFilled.add(h); guidance[h].shift(); } guidance[h] = guidance[h].join('\n').trim(); }
  }
  return {record, kind, keys, enums, sections, guidance, commandFilled};
}

const headerKeys = kitRoot => readFileSync(join(kitRoot, 'records', 'header.md'), 'utf8').replace(/\r\n/g, '\n').split('\n').filter(l => KEY.test(l)).map(l => KEY.exec(l)[1]);
const OWN_KIT = join(import.meta.dirname, '..', '..');
export const HEADER_KEYS = headerKeys(OWN_KIT);
// Keys a template names that an entry may leave empty: a note, the re-check line of a first approval, and the level of a review written before reviews had one.
// An entry written before the three levels may still hold `depth:` (any review entry).
const OPTIONAL = ['note', 're-check', 'level'], LEGACY = ['depth'];
// The short entry of a re-check made in the planner's context (plan-review, delivery-review): the full template is for an independent review.
export const SHORT_SECTIONS = ['## What was corrected', '## Checked against', '## Findings'];
export const REQUIRED = ['entry', 'kind', 'record', 'action', 'route', 'date', 'session', 'authority', 'base', 'summary'];

// ---- the Answers section of a review entry: one line for each step of the reviewer's level
const ANSWERS = '## Answers', PLACEHOLDER = /<[^<>]+>/;
const isReview = (record, kind) => record === 'plan-ledger' && ['plan-review', 'delivery-review'].includes(kind);
const levelOfEntry = (kind, level) => kind === 'delivery-review' ? 'challenge' : LEVELS.includes(level) ? level : 'review';
// A step's placeholder: the instruction an unanswered line carries.
const HINT = {'review-risks': '<what you checked, and any risk or assumption the plan left out (or why there is none)>', 'challenge-research': '<is the research enough, and what it rests on>',
  'challenge-alternatives': '<what you read, and any alternative the plan did not list (or why none exists)>'};
// The steps of a card that carry a line: those of the level; a plan review's read step has its own section, Read.
const answerSteps = (kitRoot, kind, level) => (load(kitRoot).actions.find(a => a.id === kind)?.steps ?? []).filter(s => inLevel(s.label, levelOfEntry(kind, level)) && (kind === 'delivery-review' || s.type !== 'observe'));
export const answerLines = (kitRoot, kind, level) => answerSteps(kitRoot, kind, level).map(s => `- ${s.label} · ${String(s.ask ?? '').replace(/\s+/g, ' ').trim() || s.label.replace(/-/g, ' ')}: ${HINT[s.label] ?? '<what you checked and what it showed>'}`);
// The Answers lines that are missing or still the template's text: [{step, why}]. Only presence is checked, never the words.
export function answerGaps(kitRoot, kind, level, body) {
  const found = {};
  for (const l of body.split('\n')) { const m = /^- ([a-z][a-z0-9-]*) · [^:]*:\s*(.*)$/.exec(l); if (m) found[m[1]] ??= m[2].trim(); }
  // An entry written before the levels has no level: it owes the steps it lists.
  return answerSteps(kitRoot, kind, level).filter(s => LEVELS.includes(level) || kind === 'delivery-review' || found[s.label] !== undefined).flatMap(s => { const a = found[s.label]; return a === undefined ? [{step: s.label, why: 'missing'}] : a === '' || PLACEHOLDER.test(a) ? [{step: s.label, why: 'still the template\'s text'}] : []; });
}

const line = (key, value) => value === '' || value == null ? `${key}:` : `${key}: ${value}`;

// The text of a draft entry: the header, a blank line, and the template's sections.
export function newEntry(kitRoot, record, kind, header = {}) {
  const def = entryDef(kitRoot, record, kind), given = {...header, record, kind};
  const lines = [], has = k => given[k] !== undefined && given[k] !== null && given[k] !== '';
  for (const k of headerKeys(kitRoot)) {
    if (k === 'entry') lines.push('entry: ?');
    else if (has(k) || REQUIRED.includes(k)) lines.push(line(k, has(k) ? given[k] : ''));
  }
  for (const k of def.keys) lines.push(line(k, given[k] ?? ''));
  const t = templateOf(kitRoot, record, kind).split('\n'), foot = t.indexOf(FOOT), first = t.findIndex(l => HEADING.test(l));
  if (isReview(record, kind)) {   // a review entry opens with one line for each step of its level
    const at = t.findIndex(l => l === ANSWERS);
    if (at >= 0) { const end = t.findIndex((l, i) => i > at && HEADING.test(l)), keep = t.slice(at + 1, end < 0 ? t.length : end).filter(isInstruction); t.splice(at + 1, (end < 0 ? t.length : end) - at - 1, ...keep, ...answerLines(kitRoot, kind, given.level), ''); }
  }
  if (foot >= 0) return `${t.slice(0, foot).join('\n').replace(/\n+$/, '')}\n\n${FOOT}\n${lines.map(l => `- ${l}`).join('\n')}\n`;
  return lines.join('\n') + '\n\n' + (first < 0 ? '' : t.slice(first).join('\n')) + '\n';
}

// Why an entry is not complete: an array of plain messages, empty when it is. The body of an item or a purpose is not checked here.
export function validateEntry(kitRoot, entry) {
  const out = [], L = label(entry), keys = entry.header.map(h => h.key), value = k => (get(entry, k) ?? '').trim();
  let def = null;
  try { def = entryDef(kitRoot, value('record'), value('kind')); } catch (e) { out.push(`${L}: ${e.message}`); }
  for (const k of REQUIRED) {
    if (value(k) === '') out.push(`${L}: required key "${k}" is missing or empty`);
  }
  if (!def) return out;
  const allowed = new Set([...headerKeys(kitRoot), ...LEGACY, ...def.keys]);
  for (const k of new Set(keys)) if (!allowed.has(k)) out.push(`${L}: key "${k}" is neither a header key nor one of the template's keys`);
  for (const k of def.keys) if (!OPTIONAL.includes(k) && value(k) === '') out.push(`${L}: the template's key "${k}" is missing or empty`);
  for (const h of entry.header) {
    const v = h.value.trim();
    if (def.enums[h.key] && v !== '' && !def.enums[h.key].includes(v)) out.push(`${L}: "${h.key}" is "${v}"; it must be one of ${def.enums[h.key].join(' | ')}`);
    if (/<[^<>]+>/.test(v)) out.push(`${L}: "${h.key}" still holds a placeholder: ${v}`);
  }
  // An item's body has a `## Capability: <name>` section for each capability it touches: checkItem (plan.mjs) checks it.
  if (def.record === 'items' || def.record === 'capability') return out;
  const heads = [], text = {};
  let cur = null;
  for (const l of entry.body.split('\n')) {
    if (HEADING.test(l)) { cur = l; heads.push(l); text[l] = []; } else if (cur) text[cur].push(l);
  }
  const short = ['plan-review', 'delivery-review'].includes(def.kind) && /^same context\b/.test(value('reviewer')) && JSON.stringify(heads) === JSON.stringify(SHORT_SECTIONS);
  const want = short ? SHORT_SECTIONS : def.sections;
  if (JSON.stringify(heads) !== JSON.stringify(want)) {
    const extra = heads.filter(h => !want.includes(h)), missing = want.filter(h => !heads.includes(h));
    const why = extra.length ? `"${extra[0]}" is not one of the template's headings${extra.length > 1 ? ` (nor ${extra.length - 1} more)` : ''}` : missing.length ? `the template's heading "${missing[0]}" is missing` : 'the headings repeat or are out of the template\'s order';
    out.push(`${L}: ${why}. The template's headings, each once and in this order: ${def.sections.join(' | ')}${def.kind.endsWith('-review') ? ` (a re-check with "reviewer: same context" holds only: ${SHORT_SECTIONS.join(' | ')})` : ''}`);
  }
  else for (const h of heads) {
    if (answerOf(text[h]) === '') out.push(`${L}: section "${h}" is empty`);
  }
  if (!short && isReview(def.record, def.kind) && heads.includes(ANSWERS)) for (const g of answerGaps(kitRoot, def.kind, value('level'), text[ANSWERS].join('\n'))) out.push(`${L}: Answers, step ${g.step}: ${g.why}`);
  return out;
}

// The ledger text with the entry added last, numbered one more than the highest number present.
export function appendEntry(text, entryText) {
  text = String(text ?? '');
  const next = Math.max(0, ...parseLedger(text).entries.map(e => e.number ?? 0)) + 1;
  let entry = String(entryText);
  if (!/^entry:/.test(entry)) throw new Error('an entry starts with an "entry:" line');
  const added = parseLedger(entry);
  if (added.title !== '' || added.entries.length !== 1) throw new Error('the added text must be exactly one entry, with no title');
  entry = entry.replace(/^entry:[^\n]*/, `entry: ${next}`);
  if (!entry.endsWith('\n')) entry += '\n';
  if (text === '') return entry;
  return text + (text.endsWith('\n') ? SEP.slice(1) : SEP) + entry;
}

export function listEntries(text) {
  return parseLedger(text).entries.map(e => {
    const status = get(e, 'status');
    return {number: e.number, kind: get(e, 'kind') ?? '', date: get(e, 'date') ?? '', summary: get(e, 'summary') ?? '', ...(status ? {status} : {})};
  });
}

// What a new text changes in the entries of an old one beyond what a ledger allows: an array of messages.
// Allowed: new entries after the old ones; a header line whose key is `status` or `note`; a body line that starts with `- [`
// and still does.
export function appendOnly(oldText, newText) {
  const oldLedger = parseLedger(oldText), newLedger = parseLedger(newText), a = oldLedger.entries, b = newLedger.entries, out = [];
  if (String(oldText ?? '') !== '' && oldLedger.title !== newLedger.title) out.push('the title block was changed');
  a.forEach((o, i) => {
    const n = b[i], L = label(o);
    if (!n || n.number !== o.number) { out.push(`${L} was removed or moved`); return; }
    const fixed = e => e.header.filter(h => h.key !== 'status' && h.key !== 'note').map(h => `${h.key}: ${h.value}`);
    const oh = fixed(o), nh = fixed(n);
    if (oh.length !== nh.length || oh.some((l, k) => l !== nh[k])) out.push(`${L}: its header was changed (only "status" and "note" lines may change)`);
    const ol = o.body.replace(/\n+$/, '').split('\n'), nl = n.body.replace(/\n+$/, '').split('\n');
    if (ol.length !== nl.length) { out.push(`${L}: its body was changed (lines added or removed)`); return; }
    const bad = ol.findIndex((l, k) => l !== nl[k] && !(l.startsWith('- [') && nl[k].startsWith('- [')));
    if (bad >= 0) out.push(`${L}: its body was changed at line ${bad + 1} ("${ol[bad].slice(0, 40)}")`);
  });
  return out;
}
