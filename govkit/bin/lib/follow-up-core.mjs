// Pure follow-up ID/list/count/similarity/target-check/formatting functions from follow-up.mjs. No I/O imports.
import {footEntry, titleOf} from './foot.mjs';
import {NAME} from './paths.mjs';

export const TARGET_NEW = 'new capability';
export const STATUSES = ['offered', 'open', 'taken', 'dropped', 'done', 'merged'];
// `done`: the work is done or overtaken (the note says how); `dropped` is the owner's no. A `dropped` follow-up may be re-marked `done`, for one closed as dropped
// that was in fact done. `merged` is a duplicate the owner folded into another follow-up (`merge`); its note names the one kept.
export const MOVES = {offered: ['open', 'dropped', 'done', 'merged'], open: ['taken', 'dropped', 'done', 'merged'], dropped: ['done', 'merged']};
export const SECTIONS = {why: '## Why it matters', seen: '## What was seen', quote: "## Owner's words", approach: '## Possible approach', notChecked: '## Not checked'};

export const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
export const text = s => String(s ?? '').trim();
export const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
export const idOf = path => path.replace(/^follow-ups\//, '').replace(/\.md$/, '');
// The moves out of a status, as a sentence's tail: `open, dropped, done or merged`.
export const movesText = allowed => allowed.length > 1 ? `${allowed.slice(0, -1).join(', ')} or ${allowed.at(-1)}` : allowed[0] ?? 'nothing';
export const targetOf = v => { const s = collapse(v); return s === '' ? '' : s === 'new' || s === TARGET_NEW ? TARGET_NEW : s; };

export const followUpIdsOf = paths => paths.map(idOf).filter(i => NAME.test(i));
// One follow-up parsed from its file text: {id, status, for, seenIn, date, summary, note} or null when it is not a title, sections and a foot.
export function followUpOf(id, raw, searchable = false) {
  const e = footEntry(raw ?? '');
  if (!e) return null;
  const seen = searchable ? e.body.split(`\n${SECTIONS.seen}\n`)[1]?.split('\n## ')[0] ?? '' : '';
  return {id, ...(searchable ? {seen} : {}), status: hv(e, 'status'), for: hv(e, 'for'), seenIn: hv(e, 'seen-in'), project: hv(e, 'project') || 'none', date: hv(e, 'date'), summary: hv(e, 'summary'), raisedBy: hv(e, 'raised-by') || 'agent', note: hv(e, 'note')};
}
// Newest first by date then id.
export const sortFollowUps = list => list.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
// One line of counts by status, computed from the follow-ups given: `2 offered, 5 open, 1 taken, 0 dropped, 0 done, 0 merged`.
export const countsLine = list => STATUSES.map(s => `${list.filter(f => f.status === s).length} ${s}`).join(', ');

// ---- similar follow-ups: a warning, never a refusal. Two summaries are compared by their significant words (lower-cased,
// punctuation split, the small words of the sentences below dropped): one contains the other, or they share at least half
// of the shorter one's words. A match for the same capability is named first.
const STOPWORDS = new Set(('a an the and or but if of to in on at for with from by as is are was were be been being it its this that these those ' +
  'so then than there here what when where which who whom how not no do does did done can could should would will may might must ' +
  'we you i he she they them our your their my me us all any each every some such more most other another only also just').split(' '));
const wordsOf = summary => collapse(summary).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(w => w !== '' && !STOPWORDS.has(w));
// The open and offered follow-ups a new summary looks like: [{id, status, for, summary, same}] , same-target first.
export function similarOf(summary, list, target) {
  const words = wordsOf(summary), text = words.join(' ');
  if (!words.length) return [];
  const hits = [];
  for (const f of list) {
    if (f.status !== 'open' && f.status !== 'offered') continue;
    const other = wordsOf(f.summary), otherText = other.join(' ');
    if (!other.length) continue;
    const [shorter, longer] = words.length <= other.length ? [words, other] : [other, words];
    const common = shorter.filter(w => longer.includes(w)).length;
    if (text.includes(otherText) || otherText.includes(text) || common * 2 >= shorter.length) hits.push({...f, same: f.for === target});
  }
  return hits.sort((a, b) => Number(b.same) - Number(a.same));
}
// The warning's lines, printed before the commit line: what looks the same, and how to join it to the one kept.
export function similarWarning(hits) {
  if (!hits.length) return '';
  const one = hits.length === 1;
  return `warning: ${one ? 'a follow-up is' : `${hits.length} follow-ups are`} already open or offered and may be the same:\n${hits.map(h => `- ${h.id} · ${h.status} · for ${h.for} · ${h.summary}`).join('\n')}\nIt is filed anyway. If it duplicates one, the owner may merge them: govkit follow-up merge <id> --into <kept-id> --owner "<their words>".\n`;
}

function parseImprovementLines(block, known) {
  const out = [];
  for (const raw of block.split('\n')) {
    const line = /^\s*[-*] (.*\S)\s*$/.exec(raw)?.[1];
    if (!line || /^none\b/i.test(line) || known.some(id => line.includes(id))) continue;
    const parts = line.split(' · ').map(x => x.trim()), part = k => parts.find(x => x.toLowerCase().startsWith(`${k}:`))?.slice(k.length + 1).trim() ?? '';
    const summary = collapse(parts.filter(x => !/^(why|seen|for):/i.test(x))[0] ?? ''), why = part('why'), seen = part('seen'), target = part('for');
    if (summary) out.push({summary, why, seen, target, line});
  }
  return out;
}

// The bullets under "What could be improved" in an entry's body, or under "### Improvements" inside "## Judgment" for a review,
// each `<summary> · why: … · seen: … · for: <capability>` (a missing part is tolerated): [{summary, why, seen, target, line}].
// "none" and a bullet that names a follow-up that exists (by its id) are not improvements to file.
export function improvementsOf(body, known = []) {
  const src = body ?? '', out = [];
  const worker = /^## What could be improved\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(src);
  if (worker) out.push(...parseImprovementLines(worker[1], known));
  const judgment = /^## Judgment\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(src);
  if (judgment) {
    const offers = /^### Improvements\n([\s\S]*?)(?=\n### |(?![\s\S]))/m.exec(judgment[1]);
    if (offers) out.push(...parseImprovementLines(offers[1], known));
  }
  return out;
}

// The lines a merge carries from the follow-up folded away: its title, then its sections with their headings demoted below the block's.
export function mergedLines(raw) {
  const e = footEntry(raw) ?? {header: [], body: ''}, out = [titleOf(raw) || hv(e, 'summary') || 'none'];
  for (const l of String(e.body).split('\n')) {
    if (/^# /.test(l)) continue;   // its title is carried once, above
    if (/^## /.test(l)) out.push(`### ${l.slice(3)}`);
    else if (!/^> /.test(l)) out.push(l);
  }
  while (out.length > 1 && !out.at(-1).trim()) out.pop();
  while (out.length > 1 && !out[1].trim()) out.splice(1, 1);
  return out;
}

// The follow-ups `list` shows for its filters, and one line for each.
export const listedFollowUps = (list, want) => list.filter(f => (want.for === undefined || f.for === want.for) && (want.status === undefined ? f.status !== 'merged' : f.status === want.status) && (want.plan === undefined || f.seenIn === want.plan));
export const followUpListLine = f => `- ${f.id}${f.raisedBy === 'owner' ? ' [owner]' : ''} · ${f.status} · for ${f.for} · seen in ${f.seenIn} · ${f.summary}`;

// A bare list is scope only when it names records, not just words that could be names.
export function startScope(request, known, wanted, previous) {
  const raw = text(request);
  if (!raw) return previous;
  const fields = [...raw.matchAll(/^[ \t]*(Item|Follow-ups):[ \t]*(.*)$/gim)];
  if (fields.length > 1) return {error: 'give one Item: or Follow-ups: scope'};
  const item = fields[0]?.[1].toLowerCase() === 'item';
  const value = (fields[0]?.[2] ?? raw).trim();
  if (item || (!fields.length && Object.hasOwn(wanted, value))) return {item: value};
  const records = new Set(known);
  const ids = [...new Set(value.split(/\s*,\s*|\s+/))];
  if (!fields.length) {
    const looksLikeId = id => records.has(id) || /-\d{8}(?:-\d+)?$/.test(id);
    const list = ids.every(looksLikeId) || (value.includes(',') && ids.some(looksLikeId) && !/\s/.test(value.replace(/\s*,\s*/g, ',')));
    if (!list) return previous;
  }
  const bad = ids.filter(id => !NAME.test(id) || !records.has(id));
  return bad.length ? {error: `invalid or unknown follow-up: ${bad.join(', ') || '(empty)'}`} : {ids};
}

// A path is one signal, never several shared words from a common directory or extension.
function signals(raw) {
  const paths = new Set();
  const prose = String(raw ?? '').replace(/(?:\.\/)?(?:[\w.-]+\/)+[\w.-]+|\b[\w-]+(?:\.[\w-]+)+\b/g, path => {
    paths.add(path.replace(/^\.\//, '').replace(/\.+$/, ''));
    return ' ';
  });
  return {paths, terms: wordsOf(prose)};
}
const similarWords = (a, b) => {
  if (!a.length || !b.length) return false;
  const [shorter, longer] = a.length <= b.length ? [a, b] : [b, a];
  const common = shorter.filter(w => longer.includes(w)).length;
  const aText = a.join(' '), bText = b.join(' ');
  return aText.includes(bText) || bText.includes(aText) || common * 2 >= shorter.length;
};
export function shortlist(records, touched, request) {
  const query = signals(request ?? '');
  const matched = [];
  for (const f of records) {
    if (f.status !== 'open') continue;
    const summary = signals(f.summary ?? ''), seen = signals(f.seen ?? '');
    const path = [...query.paths].some(p => summary.paths.has(p) || seen.paths.has(p));
    const terms = similarWords(query.terms, summary.terms);
    const capability = touched.includes(f.for);
    if (path || terms || capability) matched.push({f, path, terms, capability});
  }
  return matched.sort((a, b) =>
    Number(b.f.raisedBy === 'owner') - Number(a.f.raisedBy === 'owner') ||
    Number(b.path) - Number(a.path) ||
    Number(b.terms) - Number(a.terms) ||
    Number(b.capability) - Number(a.capability) ||
    (b.f.date ?? '').localeCompare(a.f.date ?? '') ||
    a.f.id.localeCompare(b.f.id)).slice(0, 8).map(({f}) => f);
}
