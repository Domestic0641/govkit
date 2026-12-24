// Pure finding helpers. Ledger parsing is supplied by the caller as `parseLedger` so this module has zero I/O imports.
import {isIntentYes} from './target-core.mjs';
export const SETTLES = ['corrected', 'accepted', 'dropped'], TOUCHES = ['meaning', 'tasks', 'delivery'];
export const LINE = /^- \[(open|note|corrected|accepted|narrowed|rejected|dropped)\] ?(.*)$/;
export const BLOCK_FORM = 'a blocking finding names its reason and what to do instead: `- [open] <agreed | requirement | harm | design>: <problem, with file and line> · instead: <what to do>`';
export const blockingProblem = t => /^(agreed|requirement|harm|design):\s*\S.*·\s*instead:\s*\S/.test(String(t ?? '').trim()) ? null : BLOCK_FORM;
export function joinFindings(text) {
  const out = []; let inF = false;
  for (const l of String(text ?? '').split('\n')) {
    if (LINE.test(l)) { out.push(l); inF = true; } else if (inF && /^\s+\S/.test(l)) out[out.length - 1] += ` ${l.trim()}`; else { out.push(l); inF = false; }
  }
  return out.join('\n');
}

// [{entry, n, status, text, line}] for the finding lines of each entry of a ledger text; `entry` is the number, or the file's name for a draft.
export function findingsOf(parseLedger, text, label = null) {
  const out = [];
  let ledger; try { ledger = parseLedger(text); } catch { return out; }
  let n = 0;
  ledger.entries.forEach((e, k) => {
    if (label === null) n = 0;   // a draft's findings are numbered through all its entries, which share the file's name
    for (const line of joinFindings(e.body).split('\n')) { const m = LINE.exec(line); if (m) out.push({entry: label ?? e.number ?? k + 1, n: ++n, status: m[1], text: m[2], line}); }
  });
  return out;
}
// The text with the k-th (from 0) of its finding lines replaced by `now`.
export const withLine = (text, k, now) => { let i = 0; return text.replace(/\r\n/g, '\n').split('\n').map(x => LINE.test(x) && i++ === k ? now : x).join('\n'); };
// The rounds since the owner last answered, from a plan ledger's text alone: {count, entries}. A round is a returned review of one kind
// (plan-review or delivery-review) with findings, since the last pass of that kind or the owner's last real answer. An approval marked
// `auto-` is not an owner's answer, and neither is an owner-answer that names no round. A ledger that cannot be parsed throws.
const RESTARTS = ['approval', 'owner-answer', 'completion'], REVIEWS = ['plan-review', 'delivery-review'];
export function roundsSince(parseLedger, text, cycle = null) {
  let ledger;
  try { ledger = parseLedger(text); } catch (e) { throw new Error(`the plan ledger cannot be read, so its rounds cannot be counted: ${e.message}`); }
  const get = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
  const byCycle = {'plan-review': [], 'delivery-review': []}, entryCycle = new Map();
  let lastCycle = null, lastIntent = null;
  const resetAll = () => { byCycle['plan-review'] = []; byCycle['delivery-review'] = []; lastCycle = null; };
  ledger.entries.forEach((e, k) => {
    const authority = get(e, 'authority'), kind = get(e, 'kind'), route = get(e, 'route'), n = e.number ?? k + 1;
    if (REVIEWS.includes(kind)) {
      if (kind === 'plan-review' && /^same context\b/.test(get(e, 'reviewer'))) return;
      if (route === 'passed') { byCycle[kind] = []; if (lastCycle === kind) lastCycle = null; }
      else if (route === 'findings') { byCycle[kind].push(n); entryCycle.set(n, kind); lastCycle = kind; }
    } else if (RESTARTS.includes(kind) && authority !== '' && authority !== 'none needed' && !/^auto-/i.test(authority) && (kind !== 'owner-answer' || /^- entry \d/m.test(e.body))) {
      if (kind === 'approval') {
        const h = /^intent:[ \t]*(sha256:[0-9a-f]+)[ \t]*$/m.exec(e.body)?.[1] ?? null;
        const same = isIntentYes(e) && h !== null && h === lastIntent;
        if (h !== null) lastIntent = h;
        if (!same) resetAll();
      } else if (kind !== 'owner-answer') resetAll();
      else {
        const cited = [...e.body.matchAll(/^- entry (\d+)/gm)].map(m => Number(m[1]));
        for (const c of new Set(cited.map(id => entryCycle.get(id)).filter(Boolean))) { byCycle[c] = []; if (lastCycle === c) lastCycle = null; }
      }
    }
  });
  const picked = cycle && cycle !== 'latest' ? (byCycle[cycle] ?? []) : (lastCycle ? byCycle[lastCycle] : []);
  return {count: picked.length, entries: picked};
}
export const idOf = f => `${f.entry}.${f.n}`;
