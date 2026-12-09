// What a project's test times decide: plain functions on plain data, with no file, git or clock access (the callers read and write).
// Two shapes, used by every caller:
//   the reporter's file (govkit/examples/test-times.mjs, named by GOVKIT_TEST_TIMES):  {"files": {"<absolute path>": {"seconds": <n>, "tests": <n>}}}
//   the committed plans/<name>/test-times.json:  {"total": <check seconds>, "files": {"<path relative to the top folder>": {"seconds": <n>, "tests": <n>}}}
//     where `files` is empty when the runner gave no times.
// A time is seconds in the run (under load, beside other files), not a time of the file alone.
export const START_LIMIT = 60;
export const LEVELS = ['start', 'growing', 'large'];
const round = n => Math.round(n * 10) / 10;
const num = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const escape = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// A path made relative to `top` (a folder's absolute path), or null when it cannot be: a path from another worktree of the project is cut at its `.govkit/worktrees/<name>/` part.
export function relativeTo(path, top) {
  const p = String(path ?? '').replace(/\\/g, '/'), t = String(top ?? '').replace(/\\/g, '/').replace(/\/+$/, '');
  if (!p) return null;
  if (!p.startsWith('/') && !/^[A-Za-z]:\//.test(p)) return p.replace(/^\.\//, '');
  if (t && p.startsWith(`${t}/`)) return p.slice(t.length + 1);
  const m = /\/\.govkit\/worktrees\/[^/]+\/(.+)$/.exec(p);
  return m ? m[1] : null;
}
// A times text (either shape) read into {total: <seconds or null>, files: {<relative path>: {seconds, tests}}}; null for an empty or bad text.
export function readTimes(text, top) {
  let doc; try { doc = JSON.parse(String(text ?? '')); } catch { return null; }
  if (!isMap(doc) || !isMap(doc.files)) return null;
  const files = {};
  for (const [path, v] of Object.entries(doc.files)) {
    const rel = relativeTo(path, top);
    if (rel === null || !isMap(v) || !num(v.seconds)) continue;
    files[rel] = {seconds: round(v.seconds), tests: num(v.tests) ? Math.round(v.tests) : 0};
  }
  return {total: num(doc.total) ? round(doc.total) : null, files};
}
// The committed shape, as the delivery review's route writes it.
export const timesText = (total, files = {}) => `${JSON.stringify({total: round(total), files}, null, 2)}\n`;
export const timesPath = name => `plans/${name}/test-times.json`;
export const sumTests = files => Object.values(files ?? {}).reduce((n, f) => n + (f.tests ?? 0), 0);

// ---- the level
// The level a setting names: start, growing or large (anything else is start).
export const levelOf = v => LEVELS.includes(v) ? v : 'start';
// The figure the whole run is judged against at a level: the Start figure at Start, the project's target above.
export const figureOf = (level, {target, startLimit = START_LIMIT} = {}) => levelOf(level) === 'start' ? startLimit : target ?? null;
// Per-file limits are used only from Growing up.
export const perFileApplies = level => levelOf(level) !== 'start';
export const nextLevel = level => ({start: 'growing', growing: 'large'})[levelOf(level)] ?? null;
// Whether a move up is recommended: this run and the two before are all over the figure (`earlier`: the earlier totals, newest first, null where unknown); never at Large.
export function recommendMove({level, total, earlier = [], figure}) {
  if (!nextLevel(level) || !num(total) || !num(figure)) return false;
  const last = earlier.slice(0, 2);
  return last.length === 2 && [total, ...last].every(x => num(x) && x > figure);
}
export const moveLine = ({level, total, earlier, figure}) => `The whole run took ${total} s against ${figure} s at ${levelOf(level)}, and ${earlier.slice(0, 2).join(' s and ')} s in the two changes before: over in three changes in a row, so moving up to ${nextLevel(level)} is recommended. The owner decides.`;
export const moveSummary = level => `Consider moving the project's testing level from ${levelOf(level)} to ${nextLevel(level)}: its everyday run was over the level's figure in three changes in a row`;
// Whether an offered or open follow-up (`{status, summary}`) already says it: the one for a move up, or the one naming a file.
const live = f => f.status === 'offered' || f.status === 'open';
export const moveOffered = (followUps, level) => (followUps ?? []).some(f => live(f) && f.summary.startsWith(moveSummary(level)));
export const fileOffered = (followUps, file) => (followUps ?? []).some(f => live(f) && named(f.summary, file));
// Whether `text` names `file` as a whole path.
export const named = (text, file) => new RegExp(`(^|[^\\w./-])${escape(file)}(?![\\w./-])`).test(String(text ?? ''));

// ---- the files over a limit
// [{file, seconds, tests, mark}] for each file over `limit` seconds (exactly at the limit is not over), by file; `mark`: new, changed (in `added` / `changed`) or old.
export function filesOver(files, limit, {added = [], changed = []} = {}) {
  if (!num(limit) || !isMap(files)) return [];
  const a = new Set(added), c = new Set(changed);
  return Object.entries(files).filter(([, v]) => v.seconds > limit).sort(([x], [y]) => x < y ? -1 : x > y ? 1 : 0)
    .map(([file, v]) => ({file, seconds: v.seconds, tests: v.tests ?? 0, mark: a.has(file) ? 'new' : c.has(file) ? 'changed' : 'old'}));
}
// The mechanical-check lines (each is indented by the caller under the project check line): the whole time against the figure, the tests, then each file over.
export function checkLines({total, figure, level, tests = null, over = [], limit = null, perFile = true}) {
  const out = [];
  if (num(total)) out.push(`Time: ${total} s in the run${num(figure) ? `, against ${figure} s at ${levelOf(level)}` : ''}${tests === null ? '' : `; ${tests} tests`}`);
  if (perFile && num(limit)) {
    if (over.length) out.push(`Test files over ${limit} s: ${over.map(o => `${o.file} ${o.seconds} s in the run (${o.mark})`).join('; ')}`);
    else out.push(`Test files over ${limit} s: none`);
  }
  return out;
}
// The totals line of an owner's text: the tests and how many the change added or removed on the files it touched, against a baseline.
export const totalsLine = ({tests, delta}) => `${tests} tests${delta === null || delta === undefined ? ', no baseline to say how many were added or removed' : delta === 0 ? ', none added or removed' : `, ${Math.abs(delta)} ${delta > 0 ? 'added' : 'removed'} by this change`}`;

// ---- the baseline and the change's cost against it
// The baseline among candidates ({at: when the file's last commit was made, as a number, name, times}): the latest; null for none.
export function pickBaseline(candidates) {
  const ok = (candidates ?? []).filter(c => c && isMap(c.times?.files) && Number.isFinite(c.at));
  return ok.length ? ok.reduce((best, c) => c.at > best.at || (c.at === best.at && String(c.name) > String(best.name)) ? c : best) : null;
}
// For the files the change added, changed or removed: each file's time and tests before and now, and the net seconds and tests, counted on those files only.
// Null with no baseline. `before` and `now` are `files` maps.
export function costAgainst({before, now, added = [], changed = [], removed = []}) {
  if (!isMap(before)) return null;
  const touched = [...new Set([...added, ...changed, ...removed])].sort(), rows = [];
  for (const file of touched) {
    const b = before[file] ?? null, n = now?.[file] ?? null;
    if (!b && !n) continue;
    rows.push({file, before: b, now: n, kind: removed.includes(file) ? 'removed' : added.includes(file) ? 'new' : 'changed'});
  }
  const sum = (key, side) => rows.reduce((x, r) => x + (r[side]?.[key] ?? 0), 0);
  return {rows, seconds: round(sum('seconds', 'now') - sum('seconds', 'before')), tests: sum('tests', 'now') - sum('tests', 'before')};
}
const sec = x => x === null ? 'not timed' : `${x.seconds} s`;
// The lines the owner is shown for a cost (or one line saying there is no baseline).
export function costLines(cost) {
  if (!cost) return ['Test files this change touched, before and now: no baseline (no earlier change recorded its times)'];
  const net = cost.seconds === 0 ? 'no net change' : `${Math.abs(cost.seconds)} s ${cost.seconds > 0 ? 'added' : 'saved'}`;
  return [`Test files this change touched, before and now: ${cost.rows.length ? cost.rows.map(r => `${r.file} ${sec(r.before)} → ${sec(r.now)}`).join('; ') : 'none timed'}`, `Net on those files: ${net}`];
}

// ---- the finding for a new or changed file over its limit
export const slowClaim = (o, limit) => `the test file \`${o.file}\` is ${o.mark} and took ${o.seconds} s in the run, over its ${limit} s limit: trim it, or let it stand and the owner allows it at acceptance`;
export const slowLine = (o, limit) => `- [open] ${slowClaim(o, limit)} · evidence: the project check in the mechanical check · touches: delivery`;
// The files of `over` (new or changed ones) that no `accepted` finding line names, among the finding lines of the ledger and of the draft (`{status, text}`).
export function unsettled(over, lines) {
  const accepted = (lines ?? []).filter(l => l.status === 'accepted');
  return over.filter(o => o.mark !== 'old' && !accepted.some(l => named(l.text, o.file)));
}
export const acceptedOver = (over, lines) => over.filter(o => o.mark !== 'old' && !unsettled([o], lines).length);
// The follow-up an old file over its limit gives.
export const oldSummary = (o, limit) => `The test file ${o.file} took ${o.seconds} s in the run, over its ${limit} s limit: trim it or let the owner allow it`;
