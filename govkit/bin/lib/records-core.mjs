// Pure ledger parser, serializer, template definition, draft composer, and entry validator. No I/O imports.
import {FOOT, MERGED_HEADING} from './foot.mjs';
import {isDue, dueHeadings} from './plan.mjs';
import {LINE as FINDING_LINE} from './finding-core.mjs';
export const SEP = '\n\n---\n\n';
export const COMMAND_MARK = '(written by the command)';
const OPTIONAL = ['note', 'level', 'project', 'raised-by'];
const SHORT_SECTIONS = ['## What was corrected', '## Checked against', '## Findings'];
export const REQUIRED = ['entry', 'kind', 'record', 'action', 'route', 'date', 'session', 'authority', 'base', 'summary'];
export const KEY = /^([a-z][a-z-]*):(?: (.*))?$/s;
const HEADING = /^## /, BLOCK = /^### /;
const WHEN = /^When:[ \t]*(.*?)[ \t]*$/;
export const isInstruction = l => l === '>' || l.startsWith('> ');
const instructionText = l => l.slice(2), isWhen = l => isInstruction(l) && WHEN.test(instructionText(l));
const get = (e, key) => e.header.find(h => h.key === key)?.value, label = e => `entry ${e.number ?? '?'}`, line = (k, v) => v === '' || v == null ? `${k}:` : `${k}: ${v}`;
export const answerOf = lines => lines.filter(l => !isInstruction(l)).join('\n').trim();
function judgmentVerdict(lines) {
  const out = [];
  let inImp = false;
  for (const l of lines) {
    if (/^###\s+Improvements\b/.test(l)) { inImp = true; continue; }
    if (inImp && BLOCK.test(l)) inImp = false;
    if (!inImp) out.push(l);
  }
  return answerOf(out);
}
export const withoutInstructions = body => String(body ?? '').split('\n').reduce((acc, l) => {
  if (HEADING.test(l)) acc.push({heading: l, lines: []}); else if (acc.length) acc.at(-1).lines.push(l); else acc.push({heading: null, lines: [l]});
  return acc;
}, []).map(s => s.heading === null ? s.lines.filter(l => !isInstruction(l)) : [s.heading, ...(answerOf(s.lines) === '' ? s.lines : s.lines.filter(l => !isInstruction(l)))]).flat().join('\n');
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
function splitPieces(text) {
  const lines = String(text).split('\n'), blank = l => l.trim() === '', pieces = [];
  let cur = [], i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (/^---[ \t]*$/.test(l) && (i === 0 || blank(lines[i - 1])) && (i + 1 >= lines.length || blank(lines[i + 1]))) {
      let next = i + 1;
      while (next < lines.length && blank(lines[next])) next++;
      const inEntry = pieces.length > 0 || /^entry:/.test(cur[0] ?? '');
      if (!inEntry || /^entry:/.test(lines[next] ?? '')) {
        while (cur.length && blank(cur.at(-1))) cur.pop();
        pieces.push(cur.join('\n')); cur = []; i = next;
        continue;
      }
    }
    cur.push(l); i++;
  }
  pieces.push(cur.join('\n'));
  return pieces;
}
export function parseLedger(text) {
  text = String(text ?? '').replace(/\r\n/g, '\n');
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
// ---- template definitions & conditional sections
export function entryDef(record, kind, info, template) {
  if (!info) throw new Error(`the kit has no record "${record}"`);
  if (!(info.entries ?? []).some(e => e.name === kind)) throw new Error(`record "${record}" has no entry kind "${kind}"`);
  const lines = String(template).split('\n'), foot = lines.indexOf(FOOT), first = lines.findIndex(l => HEADING.test(l));
  const end = foot >= 0 ? foot : first < 0 ? lines.length : first, keys = [], enums = {}, fixed = {}, words = {};
  const keyLine = foot >= 0 ? /^- ([a-z][a-z-]*): (.*)$/ : /^([a-z][a-z-]*): (.*)$/;
  for (const l of foot >= 0 ? lines.slice(foot + 1) : lines.slice(1, end)) {
    const m = keyLine.exec(l);
    if (!m) continue;
    keys.push(m[1]);
    const f = /^(.*?) \(written by the command\)$/.exec(m[2].trim());
    if (f && !f[1].startsWith('<')) fixed[m[1]] = f[1];
    const e = /^<([^<>]*)>$/.exec((f ? f[1] : m[2]).trim());
    if (e && e[1].includes('|')) { enums[m[1]] = e[1].split('|').map(s => s.trim()); if (!f && !OPTIONAL.includes(m[1])) words[m[1]] = m[2].trim(); }
  }
  const sections = [], guidance = {}, commandFilled = new Set(), whens = {};
  if (first >= 0 && first < (foot >= 0 ? foot : lines.length)) {
    let cur = null, block = null;
    for (const l of lines.slice(first, foot >= 0 ? foot : lines.length)) {
      if (HEADING.test(l)) { cur = l; block = null; sections.push(l); guidance[l] = []; }
      else if (BLOCK.test(l)) block = l;
      else if (isInstruction(l)) { const w = cur && WHEN.exec(instructionText(l)); if (w) whens[block ?? cur] = w[1]; else guidance[cur].push(instructionText(l)); }
    }
    for (const h of sections) { if (guidance[h][0] === COMMAND_MARK) { commandFilled.add(h); guidance[h].shift(); } guidance[h] = guidance[h].join('\n').trim(); }
  }
  return {record, kind, keys, enums, fixed, words, sections, guidance, commandFilled, whens};
}
export const sectionsFor = (def, holds) => dueHeadings(def.sections, def.whens, holds);
export function dueText(text, def, holds) {
  const out = []; let on = true, sectionOn = true;
  for (const l of String(text).split('\n')) {
    if (HEADING.test(l)) on = sectionOn = isDue(def.whens?.[l], holds); else if (BLOCK.test(l)) on = sectionOn && isDue(def.whens?.[l], holds);
    if (on && !isWhen(l)) out.push(l);
  }
  return out.join('\n');
}
export function seedDuePlanSections(text, holds, templates) {
  const template = kind => dueText(templates[kind].text, templates[kind].def, holds);
  const add = (source, candidates, before) => {
    const headings = candidates.map(b => b.split('\n', 1)[0]);
    for (const [i, block] of candidates.entries()) {
      const lines = source.split('\n');
      if (lines.includes(headings[i])) continue;
      const following = new Set(headings.slice(i + 1)), next = lines.findIndex(l => following.has(l));
      const at = next < 0 ? source.search(before) : lines.slice(0, next).reduce((o, l) => o + l.length + 1, 0);
      const prefix = at < 0 ? source : source.slice(0, at), suffix = at < 0 ? '' : source.slice(at);
      source = `${prefix}${!prefix || prefix.endsWith('\n\n') ? '' : prefix.endsWith('\n') ? '\n' : '\n\n'}${block.trimEnd()}\n${suffix ? `\n${suffix}` : ''}`;
    }
    return source;
  };
  const out = add(text, template('meaning').split(/(?=^## )/m).slice(1).filter(b => !b.startsWith('## Entry kind:')), /^## Tasks\s*$/m);
  return /^## Tasks\s*$/m.test(out) ? add(out, template('tasks').split(/(?=^### )/m).slice(1).filter(b => !b.startsWith('### <')), /^### (?:<n>|\d+)\./m) : out;
}
export function sharedGuidance(headings = [], kind = null) {
  const out = ['Any section may be answered "not applicable: <why>".'];
  if (headings.includes('## Findings') && !['plan-review', 'delivery-review'].includes(kind)) out.push('Findings: one line each, or "none": `- [open] <finding> · evidence: <what> · touches: <meaning|tasks|delivery>` (or `- [note] <note>`).');
  if (headings.includes('## What could be improved')) out.push('What could be improved: one bullet per follow-up worth offering (what, why, where), or "none".');
  return out;
}
export function newEntry({keys, def, templateText}, header = {}, options = {}) {
  const given = {...header, record: def.record, kind: def.kind}, lines = [], has = k => given[k] !== undefined && given[k] !== null && given[k] !== '';
  for (const k of keys) {
    if (k === 'entry') lines.push('entry: ?');
    else if (k === 'authority' && !has(k)) lines.push(`authority: ${COMMAND_MARK}`);
    else if (has(k) || REQUIRED.includes(k)) lines.push(line(k, has(k) ? given[k] : ''));
  }
  for (const k of def.keys) if (!lines.some(l => l.startsWith(`${k}:`))) lines.push(line(k, given[k] ?? def.fixed[k] ?? def.words[k] ?? ''));
  const t = String(templateText).split('\n'), foot = t.indexOf(FOOT), first = t.findIndex(l => HEADING.test(l));
  let heads = def.sections;
  if (foot < 0 && first >= 0) {
    heads = sectionsFor(def, options.holds);
    const keep = new Set(heads), out = []; let on = true;
    for (const l of t.slice(first)) { if (HEADING.test(l)) on = keep.has(l); if (on && !isWhen(l)) out.push(l); }
    t.splice(first, t.length - first, ...out);
  }
  const shared = sharedGuidance(heads, def.kind).map(l => `> ${l}`);
  if (foot >= 0) return `${t.slice(0, foot).join('\n').replace(/\n+$/, '')}\n\n${shared.join('\n')}\n\n${FOOT}\n${lines.map(l => `- ${l}`).join('\n')}\n`;
  return `${lines.join('\n')}\n\n${first < 0 ? '' : `${shared.join('\n')}\n\n${t.slice(first).join('\n')}`}\n`;
}
const hasUnfilledPlaceholder = s => /<[^<>]+>/.test(String(s ?? '').replace(/(?<!`)(`+)(?!`)(?:[^\n]*?[^`\n])?\1(?!`)/g, ''));
export function validateEntry(entry, holds, {keys: headerKeys, def = null, defError = null}) {
  const out = [], L = label(entry), value = k => (get(entry, k) ?? '').trim();
  if (defError) out.push(`${L}: ${defError.message}`);
  for (const k of REQUIRED) if (value(k) === '') out.push(`${L}: required key "${k}" is missing or empty`);
  if (!def) return out;
  const allowed = new Set([...headerKeys, ...def.keys]);
  for (const k of new Set(entry.header.map(h => h.key))) if (!allowed.has(k)) out.push(`${L}: key "${k}" is neither a header key nor one of the template's keys`);
  for (const k of def.keys) if (!OPTIONAL.includes(k) && value(k) === '') out.push(`${L}: the template's key "${k}" is missing or empty`);
  for (const h of entry.header) {
    const v = h.value.trim();
    if (def.enums[h.key] && v !== '' && !def.enums[h.key].includes(v)) out.push(`${L}: "${h.key}" is "${v}"; it must be one of ${def.enums[h.key].join(' | ')}`);
    if (hasUnfilledPlaceholder(v)) out.push(`${L}: "${h.key}" still holds a placeholder: ${v}`);
  }
  if (def.record === 'capability') return out;
  const heads = [], text = {}; let cur = null;
  for (const l of entry.body.split('\n')) { if (HEADING.test(l)) { cur = l; heads.push(l); text[l] = []; } else if (cur) text[cur].push(l); }
  const brief = holds?.shape === true ? SHORT_SECTIONS.toSpliced(2, 0, '## Shape') : SHORT_SECTIONS;
  const short = def.kind === 'delivery-review' && /^same context\b/.test(value('reviewer')) && JSON.stringify(heads) === JSON.stringify(brief);
  const want = short ? brief : sectionsFor(def, holds);
  const tail = def.record === 'follow-ups' && heads.length > want.length ? heads.slice(want.length) : [];
  const merged = tail.length && new Set(tail).size === tail.length && tail.every(h => MERGED_HEADING.test(h)) ? tail : [];
  const expected = [...want, ...merged];
  if (JSON.stringify(heads) !== JSON.stringify(expected)) {
    const extra = heads.filter(h => !expected.includes(h)), missing = want.filter(h => !heads.includes(h));
    const why = extra.length ? `"${extra[0]}" is not one of the template's headings${extra.length > 1 ? ` (nor ${extra.length - 1} more)` : ''}` : missing.length ? `the template's heading "${missing[0]}" is missing` : 'the headings repeat or are out of the template\'s order';
    out.push(`${L}: ${why}. The template's headings, each once and in this order: ${want.join(' | ')}${def.kind === 'delivery-review' ? ` (a re-check with "reviewer: same context" holds only: ${brief.join(' | ')})` : ''}`);
  } else for (const h of heads) {
    const ans = answerOf(text[h]);
    if (ans === '') out.push(`${L}: section "${h}" is empty`);
    else if (h === '## Judgment') {
      const verdict = judgmentVerdict(text[h]);
      if (verdict === '') out.push(`${L}: section "${h}" has no verdict before "### Improvements"`);
      else if (hasUnfilledPlaceholder(verdict)) out.push(`${L}: section "${h}" still holds a placeholder: ${verdict.split('\n')[0]}`);
    } else if (def.kind === 'delivery-review' && h === '## Mechanical check' && /(^|\n) {0,3}(running|pending|unavailable|not available)\b/i.test(ans)) out.push(`${L}: section "${h}" is not terminal (running, pending or unavailable)`);
    else if (h === '## Findings' && ['plan-review', 'delivery-review', 'evidence'].includes(def.kind) && !/^none$/i.test(ans)) {
      let inFinding = false;
      for (const fl of text[h]) {
        if (isInstruction(fl) || fl.trim() === '') continue;
        if (FINDING_LINE.test(fl)) inFinding = true;
        else if (!inFinding || !/^\s+\S/.test(fl)) out.push(`${L}: section "${h}" has a line that is not a finding: "${fl.trim().slice(0, 80)}"`);
      }
    }
  }
  return out;
}
export function appendEntry(text, entryText) {
  text = String(text ?? '');
  const next = Math.max(0, ...parseLedger(text).entries.map(e => e.number ?? 0)) + 1;
  let entry = String(entryText);
  if (!/^entry:/.test(entry)) throw new Error('an entry starts with an "entry:" line');
  const added = parseLedger(entry);
  if (added.title !== '' || added.entries.length !== 1) throw new Error('the added text must be exactly one entry, with no title');
  entry = entry.replace(/^entry:[^\n]*/, `entry: ${next}`);
  if (!entry.endsWith('\n')) entry += '\n';
  return text === '' ? entry : text + (text.endsWith('\n') ? SEP.slice(1) : SEP) + entry;
}
export function appendOnly(oldText, newText) {
  const oldLedger = parseLedger(oldText), newLedger = parseLedger(newText), out = [];
  if (String(oldText ?? '') !== '' && oldLedger.title !== newLedger.title) out.push('the title block was changed');
  oldLedger.entries.forEach((o, i) => {
    const n = newLedger.entries[i], L = label(o);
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
