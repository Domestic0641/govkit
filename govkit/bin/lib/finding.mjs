// Findings in a plan's ledger (rules/findings.md): `govkit finding list` and `govkit finding settle`, and the reads the routes use.
// A finding is a body line `- [<status>] …`; it is numbered `<entry>.<n>`, n counting such lines in that entry.
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {parseLedger, appendOnly, SEP} from './records.mjs';
import {planLedger} from './paths.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {targetOf, stageOf, checkout, draftDir, collapse} from './target.mjs';

const LINE = /^- \[(open|note|corrected|accepted|narrowed|rejected|dropped)\] ?(.*)$/;
export const SETTLES = ['corrected', 'accepted', 'dropped'], TOUCHES = ['meaning', 'tasks', 'delivery'];

// [{entry, n, status, text, line}] for the finding lines of each entry of a ledger text; `entry` is the number, or the file's name for a draft.
export function findingsOf(text, label = null) {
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
// a new round. Any non-evidence entry breaks the run. The count restarts at an approval, an owner-answer or a completion entry holding the
// owner's words. A ledger that cannot be parsed throws, so that a count never falls to zero by mistake.
const RESTARTS = ['approval', 'owner-answer', 'completion'];
export function roundsSince(text) {
  let ledger;
  try { ledger = parseLedger(text); } catch (e) { throw new Error(`the plan ledger cannot be read, so its rounds cannot be counted: ${e.message}`); }
  const get = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
  const attemptOf = e => ({task: get(e, 'task'), base: get(e, 'base'), summary: get(e, 'summary')});
  const sameAttempt = (a, b) => a.task === b.task && a.base === b.base && a.summary === b.summary;
  let entries = [], last = null, lastRoute = null, seen = new Map();
  const startRound = n => { entries.push(n); seen = new Map(); };
  ledger.entries.forEach((e, k) => {
    const authority = get(e, 'authority'), kind = get(e, 'kind'), route = get(e, 'route');
    // An owner-answer entry that answers no round (the owner's words on a route that needed none) does not restart the count.
    if (RESTARTS.includes(kind) && authority !== '' && authority !== 'none needed' && (kind !== 'owner-answer' || /^- entry \d/m.test(e.body))) { entries = []; last = null; lastRoute = null; seen = new Map(); }
    else if (['findings', 'blocked'].includes(route)) {
      const n = e.number ?? k + 1, a = attemptOf(e);
      if (kind !== 'evidence' || last !== 'evidence' || lastRoute !== route) startRound(n);
      else if (!seen.has(a.task) || sameAttempt(seen.get(a.task), a)) { if (!seen.has(a.task)) seen.set(a.task, a); }
      else startRound(n);
      seen.set(a.task, a);
      last = kind; lastRoute = route;
    } else { last = null; lastRoute = null; seen = new Map(); }
  });
  return {count: entries.length, entries};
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
export function unexplained(text) {
  let ledger; try { ledger = parseLedger(text); } catch { return []; }
  const kind = e => e.header.find(h => h.key === 'kind')?.value.trim(), at = Math.max(0, ledger.entries.findLastIndex(e => ['plan-review', 'delivery-review'].includes(kind(e))));
  return findingsOf(text).filter(f => f.entry >= (ledger.entries[at]?.number ?? 1) && f.status !== 'open' && f.status !== 'note' && !/ · why: \S/.test(f.text));
}
export const idOf = f => `${f.entry}.${f.n}`;
const clip = (s, n = 90) => s.length > n ? s.slice(0, n - 1) + '…' : s;
export const readLedger = (repo, plan) => { try { return readFileSync(join(repo, planLedger(plan)), 'utf8'); } catch { return ''; } };
// The finding lines of the plan's drafts in the drafts folder, numbered by the draft's file name.
export function draftFindings(dir) {
  let files = []; try { files = readdirSync(dir).filter(f => /^plan-ledger\..*\.md$/.test(f)); } catch { /* none */ }
  return files.flatMap(f => { try { return findingsOf(readFileSync(join(dir, f), 'utf8'), f); } catch { return []; } });
}
// The refusal text for the first open line among `found`, naming it and what to run.
export const openLine = (f, plan) => typeof f.entry === 'number'
  ? `entry ${f.entry}, finding ${idOf(f)} is still open ("${clip(f.text)}"); settle it: govkit finding settle ${plan} ${idOf(f)} corrected|accepted|dropped --touches meaning|tasks|delivery --why "<one line>"`
  : `the draft ${f.entry} holds an open finding, line ${idOf(f)} ("${clip(f.text)}"); settle it in the draft, or take the route findings`;

function context(ctx, name) {
  const {repo} = ctx, t = targetOf(name), stage = stageOf(repo, t);
  if (stage !== 'open') throw refuse('not-open', 'stop', `findings are in the plan ledger of an open change, and ${stage === 'meaning' ? `the plan of ${t.label} is not approved yet, so it has no ledger` : `there is no branch for ${t.label}`}.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  return {repo, t, dir: draftDir(repo, t, stage)};
}
// ---- govkit finding list <plan>
export function list(ctx, {name}) {
  const {repo, t, dir} = context(ctx, name);
  const found = [...findingsOf(readLedger(repo, t.name)), ...draftFindings(dir)].filter(f => f.status === 'open' || f.status === 'note');
  return {output: (found.length ? found.map(f => `${idOf(f)} ${f.line}`) : ['none']).join('\n') + '\n', found};
}
// ---- govkit finding settle <plan> <entry>.<n> [<entry>.<n> …] <corrected|accepted|dropped> --touches <meaning|tasks|delivery> --why "<one line>"
// Rewrites each named line in the plan's ledger in the worktree; the next route commits it. `why`: one reason for all, or one for each id, in order.
// A line that is a note or already settled is skipped, and said so; nothing is written when no id can be settled, or one is no finding.
export function settle(ctx, {name, refs, ref, status, touches, why}) {
  const {repo, t} = context(ctx, name), ids = [].concat(refs ?? ref ?? []), whys = [].concat(why ?? []);
  if (!SETTLES.includes(status)) throw refuse('bad-status', 'retry-safe', `a finding is settled as ${SETTLES.join(', ')}, not "${status ?? ''}".`, NOTHING_WRITTEN);
  if (!TOUCHES.includes(touches)) throw refuse('bad-touches', 'retry-safe', `--touches is one of ${TOUCHES.join(', ')}${touches ? `, not "${touches}"` : ''}.`, NOTHING_WRITTEN);
  if (whys.length !== 1 && whys.length !== ids.length) throw refuse('bad-reason', 'retry-safe', `give one --why for all ${ids.length} findings, or one for each, in order; ${whys.length} were given.`, NOTHING_WRITTEN);
  const reasons = ids.map((_, i) => collapse(whys[whys.length === 1 ? 0 : i]));
  for (const [i, reason] of reasons.entries())
    if (reason === '' || /[\r\n]/.test(String(whys[whys.length === 1 ? 0 : i])) || /[<>]/.test(reason)) throw refuse('bad-reason', 'retry-safe', '--why is one line, with no "<" or ">": say why the finding is settled so.', NOTHING_WRITTEN);
  const first = readLedger(repo, t.name);
  let text = first;
  const skipped = [];
  const done = ids.map((ref, i) => {
    const m = /^(\d+)\.(\d+)$/.exec(String(ref ?? '')), found = findingsOf(text), f = m && found.find(x => x.entry === Number(m[1]) && x.n === Number(m[2]));
    if (!f) throw refuse('no-such-finding', 'retry-safe', `the plan ledger has no finding ${ref ?? ''}; the findings are ${found.map(idOf).join(', ') || 'none'} (govkit finding list ${t.name}).`, NOTHING_WRITTEN);
    if (f.status !== 'open') { skipped.push(`${ref} is already ${f.status}${f.status === 'note' ? ' (a note needs no settling)' : ''}`); return null; }
    const had = /touches: *([a-z ]+?)(?= · |$)/.exec(f.text)?.[1], claim = had ? f.text.replace(/touches: *[a-z ]+?(?= · |$)/, `touches: ${touches}${had === touches ? '' : ` (the reviewer said ${had})`}`) : `${f.text} · touches: ${touches}`;
    const now = `- [${status}] ${claim} · why: ${reasons[i]}`;
    // The ledger text with that one line replaced: entry pieces in order, the line found by counting the finding lines of its body.
    const ledger = parseLedger(text), e = ledger.entries.find(x => x.number === f.entry), lines = e.raw.split('\n');
    let n = 0, at = lines.indexOf('') + 1;
    for (; at < lines.length; at++) if (LINE.test(lines[at]) && ++n === f.n) break;
    lines[at] = now;
    text = (ledger.title === '' ? [] : [ledger.title]).concat(ledger.entries.map(x => x === e ? lines.join('\n') : x.raw)).join(SEP);
    return `${ref}: ${now}`;
  });
  if (!done.some(Boolean)) throw refuse('already-settled', 'retry-safe', `finding ${skipped[0]}.`, NOTHING_WRITTEN);
  const bad = appendOnly(first, text);
  if (bad.length) throw refuse('ledger-changed', 'stop', bad[0], NOTHING_WRITTEN);
  writeFileSync(join(repo, planLedger(t.name)), text);
  return {output: `${done.filter(Boolean).join('\n')}\n${skipped.length ? `skipped: ${skipped.join('; ')}\n` : ''}It is committed with the next route.\n`};
}
