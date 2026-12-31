// Pure follow-up ID/list/count/similarity/target-check/formatting functions from follow-up.mjs. No I/O imports.
import {footEntry, titleOf} from './foot.mjs';
import {NAME} from './paths.mjs';
import {hv, collapse} from './target-core.mjs';
import {ASSESSMENT_FORMAT} from './priorities-core.mjs';

export const TARGET_NEW = 'new capability';
export const STATUSES = ['offered', 'open', 'taken', 'dropped', 'done', 'merged'];
// `done`: the work is done or overtaken (the note says how); `dropped` is the owner's no. A `dropped` follow-up may be re-marked `done`, for one closed as dropped
// that was in fact done. `merged` is a duplicate the owner folded into another follow-up (`merge`); its note names the one kept.
export const MOVES = {offered: ['open', 'dropped', 'done', 'merged'], open: ['taken', 'dropped', 'done', 'merged'], dropped: ['done', 'merged']};
export const SECTIONS = {why: '## Why it matters', seen: '## What was seen', quote: "## Owner's words", approach: '## Possible approach', notChecked: '## Not checked'};

export const text = s => String(s ?? '').trim();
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

// The follow-ups `list` shows for its filters, and one line for each. With no status: open and offered, or all but merged with `all`.
export const listedFollowUps = (list, want) => list.filter(f => (want.for === undefined || f.for === want.for) && (want.status === undefined ? (want.all ? f.status !== 'merged' : f.status === 'open' || f.status === 'offered') : f.status === want.status) && (want.plan === undefined || f.seenIn === want.plan));
export const followUpListLine = f => `- ${f.id}${f.raisedBy === 'owner' ? ' [owner]' : ''} · ${f.status} · for ${f.for} · seen in ${f.seenIn} · ${f.summary}`;
// Strategy check (`## Strategy check` in # Intent): Kind, Depth, Evidence, Smallest, and an optional Waived line holding the owner's words.
export const STRATEGY_FORMAT = ['Kind: <fix | simplify | addition | portfolio>', 'Depth: <light | focused | full>', 'Evidence: <what was checked>', "Smallest: <the smallest version that meets the Purpose; then each thing proposed beyond it, and the owner's words that ask for it, or \"nothing beyond it\">", 'Upkeep: <"nothing lasting added", or: benefit: … · if we do nothing: … · replaces: … · later cost: … · verdict: …>', "Waived: <the owner's words lowering the minimum depth> (optional)", ...ASSESSMENT_FORMAT];
const KINDS = ['fix', 'simplify', 'addition', 'portfolio'], DEPTHS = ['light', 'focused', 'full'], real = v => { const s = collapse(v); return s !== '' && !/<[^>]*>/.test(s) && !/^(none|n\/a|tbd|todo|\.{3}|-)$/i.test(s); };
// Least depth: `full` for portfolio or high openness (a missing or placeholder openness is not high), `focused` for an addition, else `light`.
export const requiredDepth = (kind, openness) => kind === 'portfolio' || openness === 'high' ? 'full' : kind === 'addition' ? 'focused' : 'light';
const strategyField = (text, k) => new RegExp(`^${k}:[ \\t]*(.*)$`, 'im').exec(text ?? '')?.[1]?.trim() ?? '';
// The research entries the Evidence line cites as `#<n>`, each once.
export const evidenceCited = text => [...new Set([...strategyField(text, 'Evidence').matchAll(/(?<!\w)#(\d+)\b/g)].map(m => Number(m[1])))];
// Focused and full depth rest on research others can find: '' when the citations are sound or none is asked for, else what is wrong.
export function citationProblem(text, known = []) {
  const depth = strategyField(text, 'Depth').toLowerCase();
  if (!['focused', 'full'].includes(depth) || !real(strategyField(text, 'Evidence'))) return '';
  const cited = evidenceCited(text), have = new Set(known), missing = cited.filter(n => !have.has(n)), how = 'file one as `govkit rule research` says';
  if (!cited.length) return `Strategy check: Evidence at Depth ${depth} must cite at least one research entry as \`#<n>\`; ${how}`;
  return missing.length ? `Strategy check: Evidence cites ${missing.map(n => `#${n}`).join(', ')}, not on \`records\` as a research entry; cite entries that are, or ${how}` : '';
}
export function strategyProblems(text, openness, known = []) {
  const field = k => strategyField(text, k), kind = field('Kind').toLowerCase(), depth = field('Depth').toLowerCase(), need = requiredDepth(kind, openness), upkeep = field('Upkeep');
  const out = [...KINDS.includes(kind) ? [] : [`Strategy check: Kind must be ${KINDS.join(', ')}`], ...DEPTHS.includes(depth) ? [] : [`Strategy check: Depth must be ${DEPTHS.join(', ')}`], ...real(field('Evidence')) ? [] : ['Strategy check: Evidence must say what was checked'], ...real(field('Smallest')) ? [] : ['Strategy check: Smallest must name the smallest version that meets the Purpose, and why anything proposed goes beyond it'], ...real(upkeep) && !/:\s*(?:…|\.{3})(?:\s|·|$)/.test(upkeep) ? [] : ['Strategy check: Upkeep must say "nothing lasting added" or weigh benefit, doing nothing, what it replaces, later cost and verdict']];
  if (!out.length && !real(field('Waived')) && DEPTHS.indexOf(depth) < DEPTHS.indexOf(need)) out.push(`Strategy check: ${kind}${openness === 'high' ? ' at high openness' : ''} needs Depth ${need} or deeper, or a Waived line with the owner's words`);
  const uncited = citationProblem(text, known);
  if (uncited) out.push(uncited);
  return out.length ? [...out, `put this under "## Strategy check" in # Intent:\n${STRATEGY_FORMAT.join('\n')}`] : [];
}
// The design check: middle or high Openness needs `## Design` in # Intent, not left as the template's lines. `bound`: an item queued with a yes that
// still binds. `open`, on an open change only: it is checked when the Intent changed since its approval or Openness was low at opening.
const DESIGN_TEMPLATE = ['- How it works: <in plain words>', '- Options: <the recommended one first, and what speaks against each>', '- What could go wrong: <the main risks>'];
export function designProblems(design, openness, {bound = false, open = null} = {}) {
  if (bound || !['middle', 'high'].includes(openness) || (open && !open.intentChanged && open.openedAt !== 'low')) return [];
  const lines = String(design ?? '').split('\n').map(l => l.trim());
  return lines.some(Boolean) && !lines.some(l => DESIGN_TEMPLATE.includes(l)) ? [] : ["Openness is middle or high, so the Intent needs `## Design`: how it works, the options and what could go wrong. Agree it with the owner before the plan's detail."];
}
// One line when 15 or more follow-ups are open or offered, or the oldest is over 30 days old; '' otherwise. A missing or malformed date adds to the count only.
export function queueReminder(list, today) {
  const live = list.filter(f => f.status === 'open' || f.status === 'offered'), ages = live.map(f => /^\d{4}-\d\d-\d\d$/.test(f.date ?? '') ? (Date.parse(today) - Date.parse(f.date)) / 864e5 : 0).filter(Number.isFinite), oldest = Math.floor(Math.max(0, ...ages));
  return live.length >= 15 || oldest > 30 ? `strategy suggested: ${live.length} follow-ups open or offered, the oldest ${oldest} days old; see govkit rule follow-ups (reminder only)` : '';
}
// The cleanup offer, '' until a figure the project set is reached; `targetsOf` is asked only then.
export function cleanupReminder(set, {changes, growth}, targetsOf) {
  if (!(changes >= set.changes || growth >= set.growth)) return '';
  return `cleanup suggested: ${changes} accepted changes${growth ? ` and ${growth} net new lines of code and tests` : ''} since the last cleanup; offer the owner one cleanup change, likely targets ${targetsOf().join(', ')} (reminder only)`;
}
// A cut-off list of problems for a refusal message: the first `max` joined, how many were left out, and the format block (an entry containing "put this under", even after a file prefix) always last.
export function shownProblems(list, max = 8) {
  const block = list.filter(x => /(^|: )put this under "## /.test(x)), rest = list.filter(x => !block.includes(x));
  return `${rest.slice(0, max).join('; ')}${rest.length > max ? ` (and ${rest.length - max} more)` : ''}.${block.length ? `\n${block.join('\n')}` : ''}`;
}
