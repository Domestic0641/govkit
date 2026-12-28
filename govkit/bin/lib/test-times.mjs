// What a project's test times decide: plain functions on plain data, with no file, git or clock access (the callers read and write).
// The reporter's file (govkit/examples/test-times.mjs, named by GOVKIT_TEST_TIMES):  {"files": {"<absolute path>": {"seconds": <n>, "tests": <n>}}}
// A time is seconds in the run (under load, beside other files), not a time of the file alone.
export const round = n => Math.round(n * 10) / 10;
const num = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);

// A path made relative to `top` (a folder's absolute path), or null when it cannot be: a path from another worktree of the project is cut at its `.govkit/worktrees/<name>/` part.
export function relativeTo(path, top) {
  const p = String(path ?? '').replace(/\\/g, '/'), t = String(top ?? '').replace(/\\/g, '/').replace(/\/+$/, '');
  if (!p) return null;
  if (!p.startsWith('/') && !/^[A-Za-z]:\//.test(p)) return p.replace(/^\.\//, '');
  if (t && p.startsWith(`${t}/`)) return p.slice(t.length + 1);
  const m = /\/\.govkit\/worktrees\/[^/]+\/(.+)$/.exec(p);
  return m ? m[1] : null;
}
// A times text read into {total: <seconds or null>, files: {<relative path>: {seconds, tests}}, slowest?: [{name, file, seconds}]}; null for an empty or bad text.
// Two rows that normalize to one path with different values conflict, and that file is left unknown: a time is never picked between them.
export function readTimes(text, top) {
  let doc; try { doc = JSON.parse(String(text ?? '')); } catch { return null; }
  if (!isMap(doc) || !isMap(doc.files)) return null;
  const files = {}, conflicting = new Set();
  for (const [path, v] of Object.entries(doc.files)) {
    const rel = relativeTo(path, top);
    if (rel === null || !isMap(v) || !num(v.seconds)) continue;
    const row = {seconds: round(v.seconds), tests: num(v.tests) ? Math.round(v.tests) : 0};
    const seen = files[rel];
    if (seen && (seen.seconds !== row.seconds || seen.tests !== row.tests)) conflicting.add(rel);
    files[rel] = row;
  }
  for (const rel of conflicting) delete files[rel];
  const slowest = (Array.isArray(doc.slowest) ? doc.slowest : []).filter(x => isMap(x) && typeof x.name === 'string' && num(x.seconds))
    .map(x => ({name: x.name, file: relativeTo(x.file, top), seconds: round(x.seconds)}));
  return {total: num(doc.total) ? round(doc.total) : null, files, ...(slowest.length ? {slowest} : {})};
}

// ---- the everyday budget: nothing within it; over it, the overrun and the first five slowest tests (the slowest files when the reporter listed no tests).
export function budgetLines({total, budget, times = null}) {
  if (!num(total) || !num(budget) || total <= budget) return [];
  const rows = times?.slowest ?? Object.entries(times?.files ?? {}).map(([file, v]) => ({file, seconds: v.seconds})).sort((x, y) => y.seconds - x.seconds);
  const top = rows.slice(0, 5).map(r => `${[r.file, r.name?.replace(/\s+/g, ' ')].filter(Boolean).join(' · ')} ${r.seconds} s`);
  return [`Over budget: the everyday run took ${total} s, budget ${budget} s; trimming the slowest tests is offered`, ...(top.length ? [`Slowest: ${top.join('; ')}`] : [])];
}
// ---- which feature sets run. `sets`: {<test path>: [folders], none: [folders]}. A changed file selects each set that lists it or holds it as its own test;
// a file that is neither, nor listed under `none`, selects every set. Returns {run: [<test path>], why}.
export const allSets = feature => Object.keys(feature?.sets ?? {}).filter(k => k !== 'none');
const within = (file, folder) => { const f = folder.replace(/^\.\//, '').replace(/\/+$/, ''); return f !== '' && (file === f || file.startsWith(`${f}/`)); };
export function featureSets(changed, sets) {
  const keys = allSets({sets}), chosen = new Map();
  for (const file of changed) {
    const hits = keys.filter(k => within(file, k.replace(/[^/]*[*?[{].*$/, '')) || sets[k].some(f => within(file, f)));
    if (!hits.length && !(sets?.none ?? []).some(f => within(file, f))) return {run: keys, why: `all: ${file} is not listed`};
    for (const k of hits) if (!chosen.has(k)) chosen.set(k, file);
  }
  const run = keys.filter(k => chosen.has(k));
  return {run, why: run.map(k => `${k} for ${chosen.get(k)}`).join(', ') || 'no changed file needs one'};
}
// The whole-check warnings of several runs, grouped by the cause they share (what ran long), with every measurement kept:
// [{cause, expected, measurements: [{seconds, tests}]}]. One line is said for the group, never one per run.
export function groupWarnings(runs) {
  const by = new Map();
  for (const r of runs ?? []) {
    if (!r || typeof r.what !== 'string' || !r.what) continue;
    const g = by.get(r.what) ?? {cause: r.what, expected: r.expected ?? null, measurements: []};
    g.measurements.push({seconds: r.seconds, tests: r.tests ?? null});
    if (r.expected !== null && r.expected !== undefined) g.expected = r.expected;
    by.set(r.what, g);
  }
  return [...by.values()];
}
// One warning line for a group, naming each measurement.
export const warningLine = g => `${g.cause} took ${g.measurements.map(m => `${m.seconds} s`).join(' and ')}${g.expected === null || g.expected === undefined ? '' : ` (expected ${g.expected} s)`}`;
