// Pure assessment-line parsing/rewriting, priorities.md codec, and dependency+value ordering. No I/O imports.
import {collapse} from './target-core.mjs';

export const PRIORITIES_FILE = 'priorities.md';
export const ASSESSMENT_FORMAT = [
  "Priority: <one of the owner's priorities> (optional)",
  'Value: <high, middle or low>: <what it delivers or the barrier it removes, and for which objective> (optional)',
  'Effort: <low, middle or high> (optional)',
];

const SCORE = {low: 1, middle: 2, high: 3};
const PLACEHOLDER = v => v === '' || /<[^>]*>/.test(v) || /^(none|n\/a|tbd|todo|\.{3}|-)$/i.test(v);
const lineOf = (text, key) => new RegExp(`^${key}:[ \\t]*(.*)$`, 'im').exec(text ?? '')?.[1]?.trim() ?? null;

// Reads Priority, Value (level and reason) and Effort from a Strategy check, reporting leftover placeholders or unknown values.
export function parseAssessment(strategyText) {
  const problems = [], rawP = lineOf(strategyText, 'Priority'), rawV = lineOf(strategyText, 'Value'), rawE = lineOf(strategyText, 'Effort');
  let priority = null, value = null, reason = '', effort = null;
  if (rawP !== null) {
    const p = collapse(rawP);
    if (PLACEHOLDER(p)) problems.push(`Strategy check: Priority "${p}" is a placeholder or empty`);
    else priority = p;
  }
  if (rawV !== null) {
    const v = collapse(rawV), m = /^([a-z]+)[ \t]*:[ \t]*(.+)$/i.exec(v), lvl = m?.[1]?.toLowerCase() ?? '';
    if (PLACEHOLDER(collapse(m?.[2] ?? '')) || !Object.hasOwn(SCORE, lvl)) problems.push(`Strategy check: Value must be high, middle or low: <reason>`);
    else { value = lvl; reason = collapse(m[2]); }
  }
  if (rawE !== null) {
    const e = collapse(rawE), lvl = e.toLowerCase();
    if (PLACEHOLDER(e) || !Object.hasOwn(SCORE, lvl)) problems.push(`Strategy check: Effort must be low, middle or high`);
    else effort = lvl;
  }
  return {priority, value, reason, effort, assessed: value !== null && effort !== null, problems};
}

export function assessmentNotes(strategyText, names = {}, who = '') {
  const a = parseAssessment(strategyText), out = a.problems.map(p => `${who}${p}`);
  if (a.priority && !Object.hasOwn(names ?? {}, a.priority)) out.push(`${who}Priority "${a.priority}" is not listed in ${PRIORITIES_FILE}`);
  return out;
}

// Rewrites Priority/Value/Effort at the end of ## Strategy check, touching no other line and keeping its line endings. patch value: undefined=keep, null=remove, string=set.
export function setAssessment(text, patch = {}) {
  const lines = String(text ?? '').split('\n'), start = lines.findIndex(l => /^## Strategy check\s*$/i.test(l)), eol = lines[start]?.endsWith('\r') ? '\r' : '';
  if (start < 0) return String(text ?? '');
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) if (/^#{1,2} /.test(lines[i])) { end = i; break; }
  const cur = {priority: null, value: null, effort: null}, body = [];
  for (let i = start + 1; i < end; i++) {
    const m = /^(Priority|Value|Effort):/i.exec(lines[i]);
    if (m) cur[m[1].toLowerCase()] ??= lines[i];   // the first counts, as in parseAssessment
    else body.push(lines[i]);
  }
  const render = (key, label) => {
    if (patch[key] === undefined) return cur[key];
    if (patch[key] === null) return null;
    const v = collapse(patch[key]);
    return v && v.toLowerCase() !== 'none' ? `${label}: ${v}${eol}` : null;
  };
  const added = [render('priority', 'Priority'), render('value', 'Value'), render('effort', 'Effort')].filter(Boolean);
  let last = body.length - 1;
  while (last >= 0 && !body[last].trim()) last--;
  body.splice(last + 1, 0, ...added);
  return [...lines.slice(0, start + 1), ...body, ...lines.slice(end)].join('\n');
}

export function parsePriorities(text) {
  const out = {};
  for (const line of String(text ?? '').split('\n')) {
    const m = /^-\s+([^:\n]+?)(?:\s*:\s*(.*))?\s*$/.exec(line);
    if (m) out[collapse(m[1])] = collapse(m[2] ?? '');
  }
  return out;
}

export const formatPriorities = map => {
  const lines = Object.keys(map ?? {}).sort().map(k => { const d = collapse(map[k] ?? ''); return d ? `- ${k}: ${d}` : `- ${k}`; });
  return lines.length ? `${lines.join('\n')}\n` : '';
};

const cmpId = (a, b) => a < b ? -1 : a > b ? 1 : 0;
export const rankOf = wanted => {
  const rows = Object.keys(wanted ?? {}).map(id => {
    const a = parseAssessment(wanted[id].plan?.intent?.strategy);
    return {id, priority: a.priority, assessed: a.assessed, balance: a.assessed ? SCORE[a.value] - SCORE[a.effort] : -Infinity, value: a.assessed ? SCORE[a.value] : -Infinity};
  });
  rows.sort((a, b) => (b.assessed - a.assessed) || (b.balance - a.balance) || (b.value - a.value) || cmpId(a.id, b.id));
  return rows;
};

// One global order across all wanted items: better balance first, higher value, name; not assessed last; dependencies pulled ahead by the same ranking.
export function prioritizedOrder(wanted) {
  const ranked = rankOf(wanted), rankIdx = new Map(ranked.map((r, i) => [r.id, i])), seen = new Set(), out = [];
  const visit = id => {
    if (seen.has(id)) return;
    seen.add(id);
    const deps = (wanted[id].plan?.intent?.dependsOn ?? []).filter(d => d !== id && d in wanted).sort((a, b) => rankIdx.get(a) - rankIdx.get(b));
    for (const d of deps) visit(d);
    out.push(id);
  };
  for (const r of ranked) visit(r.id);
  return out;
}

export function isPrioritized(view) {
  if (Object.keys(view?.priorities ?? {}).length > 0) return true;
  return Object.values(view?.wanted ?? {}).some(q => { const a = parseAssessment(q.plan?.intent?.strategy); return a.priority || a.assessed; });
}

export function groupItems(ids, items, priorities = {}, {includeEmpty = false} = {}) {
  const groups = [], byKey = new Map();
  for (const id of ids) {
    const key = parseAssessment(items[id].plan?.intent?.strategy).priority ?? null;
    if (!byKey.has(key)) { const g = {key, label: key === null ? 'no priority' : key, description: key === null ? '' : (priorities[key] ?? ''), ids: []}; byKey.set(key, g); groups.push(g); }
    byKey.get(key).ids.push(id);
  }
  if (includeEmpty) for (const name of Object.keys(priorities ?? {}).sort()) {
    if (!byKey.has(name)) groups.push({key: name, label: name, description: priorities[name] ?? '', ids: [], empty: true});
  }
  return groups;
}
