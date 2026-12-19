// Pure limit-warning decisions: code line limits, kit text-limit changes against approval, proof file times and their text. No I/O imports.
import {readTimes} from './test-times.mjs';

export const DEFAULT_CODE_LINE_LIMIT = 400;

// tests/govkit/code-limits.txt: lines "<path>.mjs <limit>" read into a Map; a malformed line throws.
export function parseCodeLimits(text) {
  const limits = new Map();
  for (const [i, line] of String(text ?? '').replace(/\r\n/g, '\n').split('\n').entries()) {
    if (!line) continue;
    const m = /^(govkit\/bin\/\S+\.mjs) (\d+)$/.exec(line);
    if (!m) throw new Error(`code-limits.txt:${i + 1}: malformed line "${line}"`);
    limits.set(m[1], Number(m[2]));
  }
  return limits;
}

// Lines of a text are its newline characters.
export function countLines(text) {
  let n = 0;
  for (const ch of String(text ?? '')) if (ch === '\n') n++;
  return n;
}

// Files over their limit (a listed limit, else the default cap), each as {file, lines, limit, base}. `counts` and `baseline` are Maps path -> lines
// (`baseline` null when unknown: every overage is then `alreadyOver`, caps only). newlyOver: at or under the limit at the base, or absent there.
// grewOver: over at the base and longer now. alreadyOver: over at the base and not longer. `stale`: listed limits with no file.
export function checkCodeLines({counts, limits, baseline = null, cap = DEFAULT_CODE_LINE_LIMIT}) {
  const r = {newlyOver: [], grewOver: [], alreadyOver: [], stale: []};
  for (const [file, lines] of [...counts].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)) {
    const limit = limits.has(file) ? limits.get(file) : cap;
    if (lines <= limit) continue;
    const base = baseline && baseline.has(file) ? baseline.get(file) : null;
    const row = {file, lines, limit, base};
    if (baseline && (base === null || base <= limit)) r.newlyOver.push(row);
    else if (baseline && lines > base) r.grewOver.push(row);
    else r.alreadyOver.push(row);
  }
  for (const [file, limit] of limits) if (!counts.has(file)) r.stale.push({file, limit});
  r.ordered = [...r.newlyOver, ...r.grewOver, ...r.alreadyOver];
  return r;
}

// Raises and additions to the kit text limits (`changes`: {raised: [{name, from, to}], added: [{name, size}]}, names like "file <path>",
// "card <action> <stage>", "start <action> <stage>") against the owner's approval (`approved`: [{name, from, to}], `from` null for a new line).
// A change is covered when a line names it exactly, its base is the approved `from` and it goes no higher than the approved `to`.
// A change that does not go above its base is not a raise and is left out. Everything else is `uncovered`, with its reason.
export function partitionLimitChanges(changes, approved) {
  const lines = Array.isArray(approved) ? approved : [];
  const out = {covered: [], uncovered: []};
  const rows = [...(changes?.raised ?? []).map(x => ({name: x.name, from: x.from, to: x.to})),
    ...(changes?.added ?? []).map(x => ({name: x.name, from: null, to: x.size}))];
  for (const row of rows) {
    if (row.from !== null && row.to <= row.from) continue;
    const named = lines.filter(a => a.name === row.name);
    const hit = named.find(a => (a.from ?? null) === row.from);
    if (!named.length) out.uncovered.push({...row, reason: 'not approved'});
    else if (!hit) out.uncovered.push({...row, reason: 'base moved'});
    else if (row.to > hit.to) out.uncovered.push({...row, reason: 'over the approved limit', approvedTo: hit.to});
    else out.covered.push({...row, approvedTo: hit.to});
  }
  return out;
}

// The reporter's JSON text read into {<path>: {seconds, tests}} for the paths asked (touched or verified), or null when the timing is missing or
// unreadable. A path with no row is left out: no time is attributed to it.
export function extractProofFileTimes(text, paths, top) {
  const times = readTimes(text, top);
  if (!times || !Object.keys(times.files).length) return null;
  const out = {};
  for (const p of paths ?? []) if (Object.hasOwn(times.files, p)) out[p] = times.files[p];
  return out;
}

// The warnings as text lines; '' when there is nothing to say. `code` is a checkCodeLines result, `limitChanges` a partitionLimitChanges result,
// `times` an extractProofFileTimes result or null.
export function formatLimitWarnings({code, limitChanges, times} = {}) {
  const L = [];
  const row = (tag, x) => `- ${tag}: ${x.file}: ${x.lines} lines, limit ${x.limit}${x.base === null ? '' : `, was ${x.base}`}`;
  for (const x of code?.newlyOver ?? []) L.push(row('newly over', x));
  for (const x of code?.grewOver ?? []) L.push(row('grew over', x));
  for (const x of code?.alreadyOver ?? []) L.push(row('already over', x));
  for (const x of limitChanges?.uncovered ?? []) L.push(`- text limit ${x.reason}: ${x.name}: ${x.from === null ? 'new' : `from ${x.from}`} to ${x.to}${x.approvedTo === undefined ? '' : `, approved to ${x.approvedTo}`}`);
  for (const [p, t] of Object.entries(times ?? {})) L.push(`- time: ${p}: ${t.seconds} s, ${t.tests} tests`);
  return L.length ? ['Limit warnings:', ...L].join('\n') : '';
}
