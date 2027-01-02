// Pure finding helpers. Ledger parsing is supplied by the caller as `parseLedger` so this module has zero I/O imports.
import {isIntentYes} from './target-core.mjs';
import {TEST} from './change-report-core.mjs';
import {isPlansPath} from './paths.mjs';
export const SETTLES = ['corrected', 'accepted', 'dropped'], TOUCHES = ['meaning', 'tasks', 'delivery'];
export const LINE = /^- \[(open|note|corrected|accepted|narrowed|rejected|dropped)\] ?(.*)$/;
const INDENTED_LINE = /^[ \t]+(- \[(?:open|note|corrected|accepted|narrowed|rejected|dropped)\] ?.*)$/;
const fieldOf = (s, name) => new RegExp(`·\\s*${name}:\\s*([^·]*)`).exec(s)?.[1]?.trim() ?? '';
const SAYS_NO = /^(?:none|no|nothing|n\/a)\.?$/i;
const PLAN_REASONS = ['agreed', 'requirement', 'harm', 'design'], DELIVERY_REASONS = ['agreed', 'requirement', 'result', 'proof', 'design'];
export const blockingProblem = (t, unit = 'plan-review') => {
  const reasons = unit === 'delivery-review' ? DELIVERY_REASONS : PLAN_REASONS, s = String(t ?? '').trim(), inUse = fieldOf(s, 'in use');
  const miss = [!new RegExp(`^(${reasons.join('|')}):\\s*[^\\s·]`).test(s) && 'its reason', (!inUse || SAYS_NO.test(inUse)) && 'what goes wrong in ordinary use (`in use:`)', !fieldOf(s, 'instead') && 'what to do instead (`instead:`)'].filter(Boolean);
  return miss.length ? `this blocking finding does not say ${miss.join(', ')}. The form: \`- [open] <${reasons.join(' | ')}>: <problem, with file and line> · in use: <what goes wrong in ordinary use> · instead: <what to do>\`. A finding with no such harm is a \`[note]\`.` : null;
};
const hasField = (f, name) => { const v = fieldOf(String(f?.text ?? ''), name); return Boolean(v) && !SAYS_NO.test(v); };
export const isAgain = f => hasField(f, 'again'), isHarm = f => hasField(f, 'harm');
// The words of the last field of a finding line, `· owner: "…"`, with any quotes inside them; '' when it is blank or another field follows it.
export const ownerWordsOf = text => {
  const words = /^.*·\s*owner:\s*"(.*)"\s*$/.exec(String(text ?? ''))?.[1] ?? '';
  return words.trim() && !/"\s*·\s*(?:why|touches|evidence|instead|in use|again):/.test(words) ? words : '';
};
// Whether the owner accepted a finding as a known limit: their words stand on its line.
export const ownerAccepted = f => f.status === 'accepted' && Boolean(ownerWordsOf(f.text));
// Tells for each line of a record, asked in order, whether it is a command's output (`## Proofs run`, `## Mechanical check`), which holds no finding.
const outputLines = () => {
  let inside = false;
  return l => {
    if (/^(?:## |entry:)/.test(l)) inside = /^## (?:Proofs run|Mechanical check)[ \t]*$/.test(l);
    return inside;
  };
};
export function joinFindings(text) {
  const out = [], isOutput = outputLines(); let inF = false;
  for (const l of String(text ?? '').split('\n')) {
    if (isOutput(l)) { out.push(l); inF = false; continue; }
    const ind = INDENTED_LINE.exec(l);
    if (LINE.test(l)) { out.push(l); inF = true; }
    else if (ind) { out.push(ind[1]); inF = true; }
    else if (inF && /^\s+\S/.test(l)) out[out.length - 1] += ` ${l.trim()}`;
    else { out.push(l); inF = false; }
  }
  return out.join('\n');
}
const bodyFindings = body => {
  const out = [], isOutput = outputLines();
  for (const line of joinFindings(body).split('\n')) { const m = isOutput(line) ? null : LINE.exec(line); if (m) out.push({status: m[1], text: m[2], line}); }
  return out;
};
// Whether every stopping finding in an entry body was accepted with the owner's words.
export const allAcceptedInBody = body => { const s = bodyFindings(body).filter(f => f.status !== 'note'); return s.length > 0 && s.every(ownerAccepted); };
// What is wrong with the findings of a review as its reviewer returns it. A delivery review's `## Shape` is judged by shape-core.mjs.
export function reviewFindingProblems(body, unit = 'plan-review') {
  const delivery = unit === 'delivery-review', text = String(body ?? '');
  return bodyFindings(delivery ? text.replace(/^## Shape\n[\s\S]*?(?=\n## |(?![\s\S]))/m, '') : text).map(f => {
    if (f.status === 'open') return blockingProblem(f.text, unit);
    return delivery && f.status !== 'note' ? `a returned delivery review may write only \`- [open]\` or \`- [note]\`, not \`- [${f.status}]\`` : null;
  }).filter(Boolean);
}

// [{entry, n, status, text, line}] for the finding lines of each entry of a ledger text; `entry` is the number, or the file's name for a draft.
export function findingsOf(parseLedger, text, label = null) {
  const out = [];
  let ledger; try { ledger = parseLedger(text); } catch { return out; }
  let n = 0;
  ledger.entries.forEach((e, k) => {
    if (label === null) n = 0;   // a draft's findings are numbered through all its entries, which share the file's name
    for (const f of bodyFindings(e.body)) out.push({entry: label ?? e.number ?? k + 1, n: ++n, ...f});
  });
  return out;
}
// The text with the k-th (from 0) of its finding lines replaced by `now`.
export function withLine(text, k, now) {
  const isOutput = outputLines(); let i = 0;
  return text.replace(/\r\n/g, '\n').split('\n').map(x => !isOutput(x) && (LINE.test(x) || INDENTED_LINE.test(x)) && i++ === k ? now : x).join('\n');
}
// The rounds since the owner last answered, from a plan ledger's text alone: {count, entries}. A round is a returned review of one kind
// (plan-review or delivery-review) with findings, since the last pass of that kind or the owner's last real answer. An approval marked
// `auto-` is not an owner's answer, and neither is an owner-answer that names no round. A ledger that cannot be parsed throws.
const RESTARTS = ['approval', 'owner-answer', 'completion'], REVIEWS = ['plan-review', 'delivery-review'];
const getH = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim(), isRealAuth = a => a !== '' && a !== 'none needed' && !/^auto-/i.test(a);
export function roundsSince(parseLedger, text, cycle = null) {
  let ledger;
  try { ledger = parseLedger(text); } catch (e) { throw new Error(`the plan ledger cannot be read, so its rounds cannot be counted: ${e.message}`); }
  const byCycle = {'plan-review': [], 'delivery-review': []}, entryCycle = new Map();
  let lastCycle = null, lastIntent = null;
  const resetAll = () => { byCycle['plan-review'] = []; byCycle['delivery-review'] = []; lastCycle = null; };
  ledger.entries.forEach((e, k) => {
    const authority = getH(e, 'authority'), kind = getH(e, 'kind'), route = getH(e, 'route'), n = e.number ?? k + 1;
    if (REVIEWS.includes(kind)) {
      if (kind === 'plan-review' && /^same context\b/.test(getH(e, 'reviewer'))) return;
      if (route === 'passed' || (kind === 'delivery-review' && route === 'findings' && allAcceptedInBody(e.body))) { byCycle[kind] = []; if (lastCycle === kind) lastCycle = null; }
      else if (route === 'findings') { byCycle[kind].push(n); entryCycle.set(n, kind); lastCycle = kind; }
    } else if (RESTARTS.includes(kind) && isRealAuth(authority) && (kind !== 'owner-answer' || /^- entry \d/m.test(e.body))) {
      if (kind === 'approval') {
        const h = /^intent:[ \t]*(sha256:[0-9a-f]+)[ \t]*$/m.exec(e.body)?.[1] ?? null;
        const sameIntent = h !== null && h === lastIntent, same = isIntentYes(e) && sameIntent;
        if (h !== null) lastIntent = h;
        if (!same) { byCycle['plan-review'] = []; if (lastCycle === 'plan-review') lastCycle = null; }
        if (!sameIntent) { byCycle['delivery-review'] = []; if (lastCycle === 'delivery-review') lastCycle = null; }
      } else if (kind !== 'owner-answer') resetAll();
      else {
        const cited = [...e.body.matchAll(/^- entry (\d+)/gm)].map(m => Number(m[1]));
        for (const c of new Set(cited.map(id => entryCycle.get(id)).filter(Boolean))) {
          if (c === 'delivery-review') byCycle[c] = byCycle[c].slice(-2);
          else { byCycle[c] = []; if (lastCycle === c) lastCycle = null; }
        }
      }
    }
  });
  const picked = cycle && cycle !== 'latest' ? (byCycle[cycle] ?? []) : (lastCycle ? byCycle[lastCycle] : []);
  return {count: picked.length, entries: picked};
}
export function roundNeedsOwner(parseLedger, text, cycle) {
  const r = roundsSince(parseLedger, text, cycle); if (r.count < 2) return null;
  const last = r.entries.at(-1), es = parseLedger(text).entries;
  if (cycle === 'delivery-review' && es.slice(es.findIndex((e, k) => (e.number ?? k + 1) === last) + 1).some(e => getH(e, 'kind') === 'owner-answer' && isRealAuth(getH(e, 'authority')) && new RegExp(`^- entry ${last}\\b`, 'm').test(e.body))) return null;
  return r.count >= 3 || findingsOf(parseLedger, text).some(f => f.entry === last && f.status !== 'note' && (isAgain(f) || isHarm(f) || /^(?:agreed|harm):/.test(f.text.trim()))) ? r : null;
}
export const idOf = f => `${f.entry}.${f.n}`;
export function blockersOf(parseLedger, text) {
  let ledger; try { ledger = parseLedger(text); } catch { return []; }
  const kinds = new Map(ledger.entries.map((e, k) => [e.number ?? k + 1, (e.header.find(h => h.key === 'kind')?.value ?? '').trim()]));
  return findingsOf(parseLedger, text).flatMap(f => {
    const kind = kinds.get(f.entry), t = String(f.text ?? '').trim();
    if (!REVIEWS.includes(kind) || ['note', 'dropped'].includes(f.status)) return [];
    const reasons = kind === 'delivery-review' ? DELIVERY_REASONS : PLAN_REASONS, m = /^([a-z]+):\s*(.*)$/.exec(t);
    return [m && reasons.includes(m[1]) ? {id: idOf(f), kind, reason: m[1], text: m[2]} : {id: idOf(f), kind, reason: 'no reason', text: t}];
  });
}

export const fixesToProve = review => !review || (review.header.find(h => h.key === 'route')?.value ?? '').trim() === 'passed'
  ? [] : bodyFindings(review.body).map((f, i) => ({...f, id: `${review.number}.${i + 1}`})).filter(f => f.status === 'corrected').map(f => f.id);
const fenceOpen = line => {
  const m = /^( *)(`{3,}|~{3,})(.*)$/.exec(line);
  return m && !(m[2][0] === '`' && m[3].includes('`')) ? {char: m[2][0], length: m[2].length, indent: m[1].length, lang: m[3].trim().toLowerCase()} : null;
};
const closesFence = (line, fence) => { const m = /^ *(`+|~+)[ \t]*$/.exec(line); return !!m && m[1][0] === fence.char && m[1].length >= fence.length; };
function fixProofOf(line) {
  const m = /^- (\d+\.\d+):[ \t]*(.*)$/.exec(line);
  if (!m) return null;
  const noTest = /^no test:[ \t]*(.*)$/i.exec(m[2]);
  if (noTest) return {id: m[1], reason: noTest[1].trim()};
  const testCode = /^test-code:[ \t]*(.*)$/i.exec(m[2]);
  if (testCode) {
    const body = testCode[1].trim(), parts = /^`([^`]*)`[ \t]*·[ \t]*(.*)$/.exec(body);
    return parts ? {id: m[1], testCode: true, test: parts[1].trim(), what: parts[2].trim()}
      : {id: m[1], testCode: true, test: (/^`([^`]*)`/.exec(body)?.[1] ?? '').trim(), what: ''};
  }
  return {id: m[1], test: (/^`([^`]+)`/.exec(m[2])?.[1] ?? '').trim(), patch: ''};
}
// The entries of `## Proof of fixes`: {id, test, patch}, {id, testCode: true, test, what}, or {id, reason}. A diff block belongs to the entry above it, less its fence's indent.
export function parseFixProofs(text) {
  const out = []; let fence = null, buf = [];
  const keepPatch = () => { const cur = out.at(-1); if (cur && 'test' in cur && !cur.testCode && fence.lang === 'diff') cur.patch = buf.map(l => `${l}\n`).join(''); };
  for (const line of String(text ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    if (!fence) {
      fence = fenceOpen(line); buf = [];
      const entry = fence ? null : fixProofOf(line);
      if (entry) out.push(entry);
    } else if (closesFence(line, fence)) { keepPatch(); fence = null; }
    else buf.push(line.slice(Math.min(line.search(/\S|$/), fence.indent)));
  }
  return out;
}
const patchPaths = patch => [...new Set(String(patch ?? '').split('\n').flatMap(l => {
  const d = /^diff --git a\/(.+?) b\/(.+)$/.exec(l), h = /^(?:---|\+\+\+) (?:[ab]\/)?(.+)$/.exec(l);
  return d ? [d[1], d[2]] : h ? [h[1]] : [];
}).map(p => p.split('\t')[0].trim().replace(/^\.\//, '')).filter(p => p && p !== '/dev/null'))];
export const isBadFixPath = p => TEST.test(p) || isPlansPath(p);
const testCodeProblem = (id, p, hasChangedTest) => {
  if (!p.test.trim()) return [`Proof of fixes: finding ${id} has no test command; write - ${id}: test-code: \`<command>\` · <what>`];
  if (!p.what.trim()) return [`Proof of fixes: finding ${id} has no test-code description; write - ${id}: test-code: \`${p.test}\` · <what>`];
  return hasChangedTest === false ? [`Proof of fixes: finding ${id} uses test-code: but no test file changed since the last standing delivery review; use a diff patch or no test:`] : [];
};
const patchProblemOf = (id, p) => {
  if (!p.test.trim()) return [`Proof of fixes: finding ${id} has no test command; write - ${id}: \`<command>\` with a diff block below it`];
  if (!p.patch.trim()) return [`Proof of fixes: finding ${id} has no diff patch; add a diff block below - ${id}: \`${p.test}\``];
  const bad = patchPaths(p.patch).filter(isBadFixPath);
  return bad.length ? [`Proof of fixes: finding ${id} patch touches ${bad.join(', ')} (a test file or under plans/); take out only the fix, not a test or plan record. For a test-only fix, write - ${id}: test-code: \`<command>\` · <what>`] : [];
};
export function fixProofProblems(ids, proofs, {hasChangedTest = null} = {}) {
  return (ids ?? []).flatMap(id => {
    const found = (proofs ?? []).filter(p => p.id === id);
    if (!found.length) return [`Proof of fixes: finding ${id} was corrected and has no proof; under # Delivery, in ## Proof of fixes, write - ${id}: \`<command that runs its test>\` with a diff block below it that takes out only this correction, or - ${id}: no test: <why this fix needs none>`];
    if (found.length > 1) return [`Proof of fixes: finding ${id} has two entries; keep one`];
    const p = found[0];
    if ('reason' in p) return p.reason.trim() ? [] : [`Proof of fixes: finding ${id} has an empty no test reason; say why this fix needs none`];
    return p.testCode ? testCodeProblem(id, p, hasChangedTest) : patchProblemOf(id, p);
  });
}
