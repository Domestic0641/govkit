// Entries of a ledger file. A ledger file is an optional title block, then entries separated by a line that is exactly
// `---` with a blank line on each side. An entry is a header block of `key: value` lines, starting with `entry: <n>`,
// then a blank line, then the body in Markdown. Writing a parsed ledger back gives the same bytes.
import {FOOT} from './foot.mjs';
import {inLevel, LEVELS, CONDITIONS, conditionOk, isDue, follows, dueHeadings} from './plan.mjs';

export const SEP = '\n\n---\n\n';
const KEY = /^([a-z][a-z-]*):(?: (.*))?$/s;
const HEADING = /^## /, BLOCK = /^### /, MERGED_HEADING = /^## Merged from [a-z0-9][a-z0-9-]*$/;
// An instruction line of a template section starts with "> ". A section the command fills starts with the line "> (written by the command)".
export const COMMAND_MARK = '(written by the command)';
export const isInstruction = l => l === '>' || l.startsWith('> ');
const instructionText = l => l.slice(2);
// A template section (a `## ` heading), or a block of it (a `### ` heading), may carry the line `> When: <condition>` among its instruction lines (the condition is one of plan.mjs CONDITIONS, the same list a card step uses);
// the section is due only when the condition holds. A section with none is always due.
const WHEN = /^When:[ \t]*(.*?)[ \t]*$/, isWhen = l => isInstruction(l) && WHEN.test(instructionText(l));

// The sections of an entry body: [{heading, lines}] (lines before the first heading are not a section).
export function sectionsOf(body) {
  const out = [];
  for (const l of String(body ?? '').split('\n')) { if (HEADING.test(l)) out.push({heading: l, lines: []}); else if (out.length) out.at(-1).lines.push(l); }
  return out;
}
// What a section holds besides its instruction lines.
export const answerOf = lines => lines.filter(l => !isInstruction(l)).join('\n').trim();
// The verdict text of a Judgment section, excluding any optional `### Improvements` subsection.
export function judgmentVerdict(lines) {
  const out = [];
  let inImp = false;
  for (const l of lines) {
    if (/^###\s+Improvements\b/.test(l)) { inImp = true; continue; }
    if (inImp && BLOCK.test(l)) inImp = false;
    if (!inImp) out.push(l);
  }
  return answerOf(out);
}
// The body with the instruction lines of every section that holds an answer taken out.
export const withoutInstructions = body => String(body ?? '').split('\n').reduce((acc, l) => { if (HEADING.test(l)) acc.push({heading: l, lines: []}); else if (acc.length) acc.at(-1).lines.push(l); else acc.push({heading: null, lines: [l]}); return acc; }, [])
  .map(s => s.heading === null ? s.lines.filter(l => !isInstruction(l)) : [s.heading, ...(answerOf(s.lines) === '' ? s.lines : s.lines.filter(l => !isInstruction(l)))]).flat().join('\n');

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
// The pieces around each separator line: a line that is exactly `---` with only blank lines about it, however many. The blank lines just
// about a separator belong to it, so that extra blank lines around `---` do not make an entry unreadable, while blank lines elsewhere in a
// piece are kept as written and a piece written the usual way reads and writes back byte for byte.
function splitPieces(text) {
  const lines = String(text).split('\n'), blank = l => l.trim() === '', pieces = [];
  let cur = [], i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (/^---[ \t]*$/.test(l) && (i === 0 || blank(lines[i - 1])) && (i + 1 >= lines.length || blank(lines[i + 1]))) {
      while (cur.length && blank(cur.at(-1))) cur.pop();
      pieces.push(cur.join('\n')); cur = []; i++;
      while (i < lines.length && blank(lines[i])) i++;
      continue;
    }
    cur.push(l); i++;
  }
  pieces.push(cur.join('\n'));
  return pieces;
}
export function parseLedger(text) {
  text = String(text ?? '').replace(/\r\n/g, '\n');   // a file saved with Windows line endings reads the same
  if (text === '') return {title: '', entries: []};
  const pieces = splitPieces(text);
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
export function entryDef(record, kind, info, template) {
  if (!info) throw new Error(`the kit has no record "${record}"`);
  if (!(info.entries ?? []).some(e => e.name === kind)) throw new Error(`record "${record}" has no entry kind "${kind}"`);
  const lines = String(template).split('\n'), foot = lines.indexOf(FOOT), first = lines.findIndex(l => HEADING.test(l));
  // A template with a foot (an item, a purpose, a follow-up) has its header lines "- key: value" under `## Record`, at the end.
  const end = foot >= 0 ? foot : first < 0 ? lines.length : first, keys = [], enums = {}, fixed = {}, words = {}, keyLine = foot >= 0 ? /^- ([a-z][a-z-]*): (.*)$/ : /^([a-z][a-z-]*): (.*)$/;
  for (const l of foot >= 0 ? lines.slice(foot + 1) : lines.slice(1, end)) {
    const m = keyLine.exec(l);
    if (!m) continue;
    keys.push(m[1]);
    const f = /^(.*?) \(written by the command\)$/.exec(m[2].trim());
    if (f && !f[1].startsWith('<')) fixed[m[1]] = f[1];   // a command-filled field with a plain value: the command writes that value when it makes the draft
    const e = /^<([^<>]*)>$/.exec((f ? f[1] : m[2]).trim());
    if (e && e[1].includes('|')) { enums[m[1]] = e[1].split('|').map(s => s.trim()); if (!f && !OPTIONAL.includes(m[1])) words[m[1]] = m[2].trim(); }   // `words`: the choice a writer makes, shown in the draft's field line
  }
  const sections = [], guidance = {}, commandFilled = new Set(), whens = {};
  if (first >= 0 && first < (foot >= 0 ? foot : lines.length)) {
    let cur = null, block = null;
    for (const l of lines.slice(first, foot >= 0 ? foot : lines.length)) {
      if (HEADING.test(l)) { cur = l; block = null; sections.push(l); guidance[l] = []; } else if (BLOCK.test(l)) block = l;
      else if (isInstruction(l)) { const w = cur && WHEN.exec(instructionText(l)); if (w) whens[block ?? cur] = w[1]; else guidance[cur].push(instructionText(l)); }
    }
    for (const h of sections) { if (guidance[h][0] === COMMAND_MARK) { commandFilled.add(h); guidance[h].shift(); } guidance[h] = guidance[h].join('\n').trim(); }
  }
  return {record, kind, keys, enums, fixed, words, sections, guidance, commandFilled, whens};
}

// Keys a template names that an entry may leave empty: a note, the project a follow-up came from, the re-check line of a first approval, the level of a review written before reviews had one, and raised-by on legacy follow-ups.
// An entry written before the three levels may still hold `depth:` (any review entry).
export const OPTIONAL = ['note', 're-check', 'level', 'project', 'raised-by'];
const LEGACY = ['depth'];
// The short entry of a re-check made in the planner's context (plan-review, delivery-review): the full template is for an independent review.
export const SHORT_SECTIONS = ['## What was corrected', '## Checked against', '## Findings'];
export const REQUIRED = ['entry', 'kind', 'record', 'action', 'route', 'date', 'session', 'authority', 'base', 'summary'];

// ---- the question sections of a review entry: one section for each question of the reviewer's level
// A card step with an `Ask:` line is a question; its section heading is the question, capitalised, with a "?". The template holds every
// question's section with its instruction; an entry keeps those of its level.
export const questionHeading = ask => { const q = String(ask).replace(/\s+/g, ' ').trim(); return `## ${q[0].toUpperCase()}${q.slice(1)}?`; };
const levelOfEntry = (kind, level) => kind === 'delivery-review' ? 'challenge' : LEVELS.includes(level) ? level : 'check';
// The questions of a review card: Map(heading → step label).
export const questionsOf = (doc, kind) => new Map((doc.actions.find(a => a.id === kind)?.steps ?? []).filter(s => s.ask).map(s => [questionHeading(s.ask), s.label]));
// The sections an entry of this level holds, in the template's order.
// With `holds`, the sections whose `When:` does not hold are left out.
export function sectionsFor(def, level, holds, questions = new Map()) {
  const due = dueHeadings(def.sections, def.whens, holds);
  if (def.record !== 'plan-ledger' || !['plan-review', 'delivery-review'].includes(def.kind)) return due;
  const at = levelOfEntry(def.kind, level);
  return due.filter(h => !questions.has(h) || inLevel(questions.get(h), at));
}
// The headings (without `## `) of the sections of a template that are due for a plan with these `holds` and are asked for: a section whose instruction begins "Optional" is not.
export function dueSections(def, holds, questions = new Map()) {
  return sectionsFor(def, undefined, holds, questions).filter(h => !/^Optional\b/.test(def.guidance[h] ?? '')).map(h => h.replace(/^## /, ''));
}
// The sections of the Meaning that a parsed plan with ratings must hold, read from the template; null for a plan with none (its check asks as it always did).
// `kitText`: whether the project keeps a size list for its kit text (the caller reads it from the project's repository); without it, false.
export const dueOf = (plan, kitText, def, questions) => plan?.ratings?.present ? dueSections(def, follows({...plan, kitText}).holds, questions) : null;
// The text of a template with the sections that are not due taken out (its other lines stay as they are).
export function dueText(text, def, holds) {
  const out = []; let on = true;
  let sectionOn = true;
  for (const l of String(text).split('\n')) {
    if (HEADING.test(l)) on = sectionOn = isDue(def.whens?.[l], holds); else if (BLOCK.test(l)) on = sectionOn && isDue(def.whens?.[l], holds);
    if (on && !isWhen(l)) out.push(l);
  }
  return out.join('\n');
}
// Add only missing template sections/blocks; never replace an authored section.
export function seedDuePlanSections(text, holds, templates) {
  const template = kind => { const t = templates[kind]; return dueText(t.text, t.def, holds); };
  const blocks = (source, boundary) => source.split(boundary).slice(1);
  const add = (source, candidates, before) => {
    const headings = candidates.map(block => block.split('\n', 1)[0]);
    for (const [i, block] of candidates.entries()) {
      const lines = source.split('\n');
      if (lines.includes(headings[i])) continue;
      const following = new Set(headings.slice(i + 1)), next = lines.findIndex(line => following.has(line));
      const at = next < 0 ? source.search(before) : lines.slice(0, next).reduce((offset, line) => offset + line.length + 1, 0);
      const prefix = at < 0 ? source : source.slice(0, at);
      const suffix = at < 0 ? '' : source.slice(at);
      source = `${prefix}${!prefix || prefix.endsWith('\n\n') ? '' : prefix.endsWith('\n') ? '\n' : '\n\n'}${block.trimEnd()}\n${suffix ? `\n${suffix}` : ''}`;
    }
    return source;
  };
  const meaning = blocks(template('meaning'), /(?=^## )/m).filter(b => !b.startsWith('## Entry kind:'));
  const out = add(text, meaning, /^## Tasks\s*$/m);
  if (!/^## Tasks\s*$/m.test(out)) return out;
  const tasks = blocks(template('tasks'), /(?=^### )/m).filter(b => !b.startsWith('### <'));
  return add(out, tasks, /^### (?:<n>|\d+)\./m);
}

// The `### ` blocks of a template that are due for a plan with these `holds` (headings without `### `); a block with no `When:` is always due.
export function dueBlocks(templateText, def, holds) {
  return String(templateText).split('\n').filter(l => BLOCK.test(l) && isDue(def.whens?.[l], holds)).map(l => l.replace(/^### /, ''));
}
// The blocks of the tasks part that a parsed plan with ratings must hold, read from the template; null for a plan with none.
export const dueBlocksOf = (plan, kitText, def, templateText) => plan?.ratings?.present ? dueBlocks(templateText, def, follows({...plan, kitText}).holds) : null;
// Why a template's `When:` lines are wrong: a condition outside the list (the card check reports them).
export function templateConditionProblems(entries) {
  const out = [];
  for (const {record, kind, def} of entries) {
    if (!def) continue;
    for (const [h, w] of Object.entries(def.whens)) if (!conditionOk(w)) out.push(`${record} › ${kind}: the section "${h}" has When: ${w || '(nothing)'}, which is not one of ${CONDITIONS.join(', ')}`);
  }
  return out;
}

const line = (key, value) => value === '' || value == null ? `${key}:` : `${key}: ${value}`;

// Shared instructions emitted once per draft or description rather than repeated in every template section.
export function sharedGuidance(headings = []) {
  const out = ['Any section may be answered "not applicable: <why>".'];
  if (headings.includes('## Findings')) out.push('Findings: one line each, or "none": `- [open] <finding> · evidence: <what> · touches: <meaning|tasks|delivery>` (or `- [note] <note>`).');
  if (headings.includes('## What could be improved')) out.push('What could be improved: one bullet per follow-up worth offering (what, why, where), or "none".');
  return out;
}

// The text of a draft entry: the header, a blank line, and the template's sections.
// `options.holds`: for a plan with ratings, the sections that are not due are left out of the draft.
export function newEntry({keys, def, templateText, questions}, header = {}, options = {}) {
  const record = def.record, kind = def.kind, given = {...header, record, kind};
  const lines = [], has = k => given[k] !== undefined && given[k] !== null && given[k] !== '';
  for (const k of keys) {
    if (k === 'entry') lines.push('entry: ?');
    else if (k === 'authority' && !has(k)) lines.push(`authority: ${COMMAND_MARK}`);
    else if (has(k) || REQUIRED.includes(k)) lines.push(line(k, has(k) ? given[k] : ''));
  }
  for (const k of def.keys) if (!lines.some(l => l.startsWith(`${k}:`))) lines.push(line(k, given[k] ?? def.fixed[k] ?? def.words[k] ?? ''));
  const t = String(templateText).split('\n'), foot = t.indexOf(FOOT), first = t.findIndex(l => HEADING.test(l));
  let heads = def.sections;
  if (foot < 0 && first >= 0) {   // a review entry holds the question sections of its level
    heads = sectionsFor(def, given.level, options.holds, questions);
    const keep = new Set(heads), out = []; let on = true;
    for (const l of t.slice(first)) { if (HEADING.test(l)) on = keep.has(l); if (on && !isWhen(l)) out.push(l); }
    t.splice(first, t.length - first, ...out);
  }
  const shared = sharedGuidance(heads).map(l => `> ${l}`);
  if (foot >= 0) {
    const body = t.slice(0, foot).join('\n').replace(/\n+$/, '');
    return `${body}\n\n${shared.join('\n')}\n\n${FOOT}\n${lines.map(l => `- ${l}`).join('\n')}\n`;
  }
  const body = first < 0 ? '' : `${shared.join('\n')}\n\n${t.slice(first).join('\n')}`;
  return lines.join('\n') + '\n\n' + body + '\n';
}

// Why an entry is not complete: an array of plain messages, empty when it is. The body of an item or a purpose is not checked here.
export function validateEntry(entry, holds, {keys: headerKeys, def = null, defError = null, questions = new Map()}) {
  const out = [], L = label(entry), keys = entry.header.map(h => h.key), value = k => (get(entry, k) ?? '').trim();
  if (defError) out.push(`${L}: ${defError.message}`);
  for (const k of REQUIRED) {
    if (value(k) === '') out.push(`${L}: required key "${k}" is missing or empty`);
  }
  if (!def) return out;
  const allowed = new Set([...headerKeys, ...LEGACY, ...def.keys]);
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
  const want = short ? SHORT_SECTIONS : sectionsFor(def, value('level'), holds, questions);
  const tail = def.record === 'follow-ups' && heads.length > want.length ? heads.slice(want.length) : [];
  const merged = tail.length && new Set(tail).size === tail.length && tail.every(h => MERGED_HEADING.test(h)) ? tail : [];
  const expected = [...want, ...merged];
  if (JSON.stringify(heads) !== JSON.stringify(expected)) {
    const extra = heads.filter(h => !expected.includes(h)), missing = want.filter(h => !heads.includes(h));
    const why = extra.length ? `"${extra[0]}" is not one of the template's headings${extra.length > 1 ? ` (nor ${extra.length - 1} more)` : ''}` : missing.length ? `the template's heading "${missing[0]}" is missing` : 'the headings repeat or are out of the template\'s order';
    out.push(`${L}: ${why}. The template's headings, each once and in this order: ${want.join(' | ')}${def.kind.endsWith('-review') ? ` (a re-check with "reviewer: same context" holds only: ${SHORT_SECTIONS.join(' | ')})` : ''}`);
  }
  else for (const h of heads) {
    const ans = answerOf(text[h]);
    if (ans === '') out.push(`${L}: section "${h}" is empty`);
    else if (h === '## Judgment') {
      const verdict = judgmentVerdict(text[h]);
      if (verdict === '') out.push(`${L}: section "${h}" has no verdict before "### Improvements"`);
      else if (/<[^<>]+>/.test(verdict)) out.push(`${L}: section "${h}" still holds a placeholder: ${verdict.split('\n')[0]}`);
    } else if (def.kind === 'delivery-review' && h === '## Mechanical check' && /(^|\n)\s*(running|pending|unavailable|not available)\b/i.test(ans)) {
      out.push(`${L}: section "${h}" is not terminal (running, pending or unavailable)`);
    }
  }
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

// ---- research `answers:` and projected citations
// An `answers:` value is a list: `#<n>` names a persistent question entry of the research ledger; a bare `<n>` is the draft position
// (1..N) of a question in the batch being submitted. Mixing the two in one number is impossible: the `#` decides.
export function parseAnswers(value) {
  const out = [], bad = [];
  for (const tok of String(value ?? '').split(/[\s,]+/).filter(Boolean)) {
    const m = /^(#?)(\d+)$/.exec(tok);
    if (!m || Number(m[2]) < 1) bad.push(tok); else out.push({id: m[1] === '#', n: Number(m[2])});
  }
  return {refs: out, bad};
}

// The question entries of a ledger text that no report answers yet, by entry number.
export function openQuestionIds(ledgerText) {
  const entries = parseLedger(String(ledgerText ?? '')).entries, kinds = new Map(entries.map(e => [e.number, get(e, 'kind')])), answered = new Set();
  for (const e of entries) if (get(e, 'kind') === 'report') for (const r of parseAnswers(get(e, 'answers')).refs) answered.add(r.n);
  return {kinds, open: new Set([...kinds].filter(([n, k]) => k === 'question' && !answered.has(n)).map(([n]) => n))};
}

// Why an `answers:` value is wrong: plain messages, empty when it is right. `batchQuestions` is the number of question entries submitted with it.
export function answersProblems(value, {ledgerText = '', batchQuestions = 0} = {}) {
  const {refs, bad} = parseAnswers(value), {kinds, open} = openQuestionIds(ledgerText), out = bad.map(t => `"answers" holds "${t}", which is not a number`), seen = new Set();
  for (const r of refs) {
    const key = `${r.id ? '#' : ''}${r.n}`;
    if (seen.has(key)) { out.push(`"answers" names ${key} twice`); continue; }
    seen.add(key);
    if (!r.id) { if (r.n > batchQuestions) out.push(`"answers" position ${r.n} is not one of the ${batchQuestions} question(s) submitted with it; name a recorded question as #<n>`); }
    else if (!kinds.has(r.n)) out.push(`"answers" #${r.n} is not an entry of the research ledger`);
    else if (kinds.get(r.n) !== 'question') out.push(`"answers" #${r.n} is a ${kinds.get(r.n)}, not a question`);
    else if (!open.has(r.n)) out.push(`"answers" #${r.n} is a question that a report answers already`);
  }
  return out;
}

// The report text with draft-position `answers:` replaced by the persistent ids in `positionToId` (an array, index 0 = position 1); `#<n>` stays as the number.
export function remapAnswers(raw, positionToId) {
  const m = /^answers:[ \t]*(.*)$/m.exec(raw);
  if (!m) return raw;
  const ids = parseAnswers(m[1]).refs.map(r => r.id ? r.n : positionToId[r.n - 1]).filter(n => n !== undefined);
  return raw.replace(/^answers:[^\n]*$/m, `answers: ${[...new Set(ids)].join(', ')}`);
}

// `#<n>` citations in the "Research relied on" section of a plan text, moved from projected numbers to the numbers the append allocated (a Map).
export function remapCitations(text, moved) {
  if (!moved.size) return text;
  return String(text).replace(/(^#{1,6}[ \t]+Research relied on[ \t]*\n)([\s\S]*?)(?=^#{1,6}[ \t]|(?![\s\S]))/m,
    (all, head, body) => head + body.replace(/#(\d+)\b/g, (x, n) => moved.has(Number(n)) ? `#${moved.get(Number(n))}` : x));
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
