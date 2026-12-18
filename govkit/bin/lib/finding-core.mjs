// Pure finding helpers. Ledger parsing is supplied by the caller as `parseLedger` so this module has zero I/O imports.
export const SETTLES = ['corrected', 'accepted', 'dropped'], TOUCHES = ['meaning', 'tasks', 'delivery'];
export const LINE = /^- \[(open|note|corrected|accepted|narrowed|rejected|dropped)\] ?(.*)$/;

// [{entry, n, status, text, line}] for the finding lines of each entry of a ledger text; `entry` is the number, or the file's name for a draft.
export function findingsOf(parseLedger, text, label = null) {
  const out = [];
  let ledger; try { ledger = parseLedger(text); } catch { return out; }
  ledger.entries.forEach((e, k) => {
    let n = 0;
    for (const line of e.body.split('\n')) { const m = LINE.exec(line); if (m) out.push({entry: label ?? e.number ?? k + 1, n: ++n, status: m[1], text: m[2], line}); }
  });
  return out;
}
// The rounds since the owner last answered, from a plan ledger's text alone: {count, entries}. A round is an entry whose route is `findings`
// or `blocked` (a review with findings, an execute that returned findings or was blocked); contiguous evidence entries of one route are one
// round across distinct tasks, and a duplicate report of one task's attempt stays in it, while the same task with a different attempt starts
// a new round. Passing evidence and advancing to review clear execution rounds, independently of review rounds. Any non-evidence entry
// breaks the run. The count restarts at an approval, an owner-answer or a completion entry holding the owner's words. A ledger that cannot be parsed throws, so that a count never falls to zero by mistake.
const RESTARTS = ['approval', 'owner-answer', 'completion'];
const cycleOf = (kind, action) => kind === 'plan-review' ? 'plan-review' : kind === 'delivery-review' ? 'delivery-review' : (kind === 'evidence' || action === 'execute') ? 'execution' : 'other';
export function roundsSince(parseLedger, text, cycle = null) {
  let ledger;
  try { ledger = parseLedger(text); } catch (e) { throw new Error(`the plan ledger cannot be read, so its rounds cannot be counted: ${e.message}`); }
  const get = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
  const attemptOf = e => ({task: get(e, 'task'), base: get(e, 'base'), summary: get(e, 'summary')});
  const sameAttempt = (a, b) => a.task === b.task && a.base === b.base && a.summary === b.summary;
  const byCycle = {'plan-review': [], 'delivery-review': [], execution: [], other: []}, entryCycle = new Map();
  let last = null, lastRoute = null, lastCycle = null, seen = new Map();
  const resetAll = () => { for (const k of Object.keys(byCycle)) byCycle[k] = []; last = null; lastRoute = null; seen = new Map(); };
  ledger.entries.forEach((e, k) => {
    const authority = get(e, 'authority'), kind = get(e, 'kind'), action = get(e, 'action'), route = get(e, 'route'), n = e.number ?? k + 1;
    if ((kind === 'evidence' && get(e, 'outcome') === 'done' && !['findings', 'blocked'].includes(route)) || ['delivered', 'delivery-review', 'plan-review'].includes(route) || ['delivery-review', 'plan-review'].includes(kind)) {
      byCycle.execution = [];
      last = null; lastRoute = null; seen = new Map();
    }
    if (RESTARTS.includes(kind) && authority !== '' && authority !== 'none needed' && (kind !== 'owner-answer' || /^- entry \d/m.test(e.body))) {
      if (kind !== 'owner-answer') resetAll();
      else {
        const cited = [...e.body.matchAll(/^- entry (\d+)/gm)].map(m => Number(m[1]));
        const cycles = new Set(cited.map(id => entryCycle.get(id)).filter(Boolean));
        if (!cycles.size) resetAll(); else for (const c of cycles) byCycle[c] = [];
        last = null; lastRoute = null; seen = new Map();
      }
    } else if (['findings', 'blocked'].includes(route)) {
      const isRecoverableScopeMiss = kind === 'evidence' && (get(e, 'blocker') === 'write-scope-miss' || get(e, 'outcome') === 'paused');
      if (isRecoverableScopeMiss) { last = null; lastRoute = null; seen = new Map(); }
      else {
        const c = cycleOf(kind, action), a = attemptOf(e);
        entryCycle.set(n, c); lastCycle = c;
        const startRound = () => { byCycle[c].push(n); seen = new Map(); };
        if (kind !== 'evidence' || last !== 'evidence' || lastRoute !== route) startRound();
        else if (!seen.has(a.task) || sameAttempt(seen.get(a.task), a)) { if (!seen.has(a.task)) seen.set(a.task, a); }
        else startRound();
        seen.set(a.task, a); last = kind; lastRoute = route;
      }
    } else { last = null; lastRoute = null; seen = new Map(); }
  });
  const picked = cycle && cycle !== 'latest' ? (byCycle[cycle] ?? []) : (lastCycle ? byCycle[lastCycle] : []);
  return {count: picked.length, entries: picked};
}
// The `touches` classification of a finding: its delimited `· touches: <meaning|tasks|delivery>` field only, never the claim, reason or
// evidence prose. A settlement that the reviewer classified differently carries `· touches: <the planner's> (the reviewer said <theirs>)`.
// Returns {state: 'absent'|'valid'|'malformed', value, reviewer}.
export function touchesOf(f) {
  const seg = String(f?.text ?? '').split(' · ').map(s => s.trim()).find(s => /^touches:/.test(s));
  if (!seg) return {state: 'absent', value: null, reviewer: null};
  const m = /^touches:\s*([^\s(]+)\s*(?:\(the reviewer said ([^)]+)\))?\s*$/.exec(seg);
  if (!m) return {state: 'malformed', value: null, reviewer: null};
  return {state: TOUCHES.includes(m[1]) ? 'valid' : 'malformed', value: TOUCHES.includes(m[1]) ? m[1] : null, reviewer: m[2]?.trim() ?? null};
}
// The cause a finding states (`· cause: <one phrase>`), or null. Findings of one cause are diagnosed together, each still settled on its own evidence.
export const causeOf = f => /·\s*cause:\s*([^·\n]+)/.exec(String(f?.text ?? ''))?.[1]?.trim() ?? null;
export const idOf = f => `${f.entry}.${f.n}`;
// The findings grouped by their stated cause, in the order each cause first appears; a finding without one is its own group.
export function groupRelated(found) {
  const groups = new Map();
  for (const f of found ?? []) {
    const key = causeOf(f) ?? `finding ${idOf(f)}`;
    groups.set(key, [...(groups.get(key) ?? []), f]);
  }
  return [...groups.values()];
}
// The settled findings (not open, not a note) of the last review entry and of every entry after it that carry no `· why:` (as `finding settle` writes it).
export function unexplained(parseLedger, text) {
  let ledger; try { ledger = parseLedger(text); } catch { return []; }
  const kind = e => e.header.find(h => h.key === 'kind')?.value.trim(), at = Math.max(0, ledger.entries.findLastIndex(e => ['plan-review', 'delivery-review'].includes(kind(e))));
  return findingsOf(parseLedger, text).filter(f => f.entry >= (ledger.entries[at]?.number ?? 1) && f.status !== 'open' && f.status !== 'note' && !/ · why: \S/.test(f.text));
}
const clip = (s, n = 90) => s.length > n ? s.slice(0, n - 1) + '…' : s;
// The refusal text for the first open line among `found`, naming it and what to run.
export const openLine = (f, plan) => typeof f.entry === 'number'
  ? `entry ${f.entry}, finding ${idOf(f)} is still open ("${clip(f.text)}"); settle it: govkit finding settle ${plan} ${idOf(f)} corrected|accepted|dropped --touches meaning|tasks|delivery --why "<one line>"`
  : `the draft ${f.entry} holds an open finding, line ${idOf(f)} ("${clip(f.text)}"); settle it in the draft, or take the route findings`;
