// review.dispose (C6 design D6): the open lines addressed to review.dispose and their records (the start, and its admission
// no-open-lines; the mark read-open-items 1–2 moved here), and the route's checks: no-disposition and the round limit. The kit counts
// the rounds from the committed dispositions and the times of the owner's messages, never from words, and writes each disposition's
// round and reach itself (`recordComputed`). Node built-ins only.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {git, readAt} from './git-store.mjs';
import {parseRecord, get, numberOf, body, sectionLines} from './records.mjs';
import {resolveTarget, readLedgers, compare, ledgerQuery, renderResult, nextRound, CORRECTION_ROUTES} from './ledger.mjs';
import {listFollowUps} from './follow-ups.mjs';
import {qualifiedDefault} from './action-start.mjs';
// the default ref the ledgers are read against: the one given, else the qualified default (a missing remote HEAD is no refusal)
const withDefault = (repo, opts) => opts.defaultRef ? opts : {...opts, defaultRef: qualifiedDefault(repo).ref};

const refuse = (code, kind, message, extra = {}) => ({ok: false, code, kind, message: `${code} (${kind}): ${message}`, ...extra});
const short = c => (c ?? 'none').slice(0, 9);
// The reach each route needs (F's routes of review.dispose, their `decided` correction-reach answer).
export const ROUTE_REACH = {'revise objective': 'objective', 'more research': 'research', 'revise sequence': 'sequence', 'revise meaning': 'meaning', 'correct plan': 'plan', rework: 'delivery', resume: 'none'};
// The routes that run execution-stop first (D6): every route to the plan or earlier.
export const STOPS_EXECUTION = ['revise objective', 'more research', 'revise sequence', 'revise meaning', 'correct plan'];
// The lines of a review entry: `### ` sections under `## Lines`, numbered from 1 in order.
export const linesOf = b => { const out = []; for (const l of sectionLines(b, 'Lines')) if (/^### /.test(l)) out.push({heading: l.slice(4), text: []}); else if (out.length) out.at(-1).text.push(l); return out; };
const fieldOf = (l, name) => (l.text.join('\n').match(new RegExp(`^- \\*\\*${name}\\*\\*: ?(.*)$`, 'm')) ?? [])[1]?.trim() ?? null;
export const isOpen = l => /^`?open`?\b/i.test(fieldOf(l, 'Result') ?? '');
// What a disposition's `of` names: `review 3 lines 2, 4; blocker 5; entry 7; follow-up <id>`. A review named without lines is whole.
export function parseOf(text) {
  const reviews = new Map(), entries = new Set(), followUps = new Set();
  for (const seg of String(text ?? '').split(';').map(s => s.trim()).filter(Boolean)) {
    const r = /^reviews? (?:entry )?(\d+)(?: lines? (.+))?$/i.exec(seg);
    if (r) { const ns = r[2] ? r[2].split(/\s*,\s*|\s+and\s+/).flatMap(p => { const m = /^(\d+)\s*(?:to|-|–)\s*(\d+)$/.exec(p); return m ? Array.from({length: Number(m[2]) - Number(m[1]) + 1}, (_, i) => Number(m[1]) + i) : [Number(p)]; }).filter(Number.isInteger) : null;
      const had = reviews.get(Number(r[1])); reviews.set(Number(r[1]), had === null || ns === null ? null : new Set([...(had ?? []), ...ns])); continue; }
    for (const m of seg.matchAll(/\b(?:blockers?|entry|entries|evidence) (\d+(?:\s*(?:,|and)\s*\d+)*)/gi)) for (const n of m[1].split(/\s*,\s*|\s+and\s+/)) entries.add(Number(n));
    for (const m of seg.matchAll(/\bfollow-up (\S+)/gi)) followUps.add(m[1]);
  }
  return {reviews, entries, followUps};
}
const disposedLine = (ds, e, i) => ds.some(d => d.ledger === e.ledger && (() => { const o = parseOf(d.header.of); return o.reviews.has(e.number) && (o.reviews.get(e.number) === null || o.reviews.get(e.number).has(i)); })());
const disposedEntry = (ds, e) => ds.some(d => d.ledger === e.ledger && parseOf(d.header.of).entries.has(e.number));
const ownerSource = (e, l) => e.header.action === 'change.complete' || /\bowner\b|\bfeedback\b/i.test(l.heading) || /^- \*\*Source\*\*: .*owner/im.test(l.text.join('\n'));

// The target's ledgers and the open lines addressed to review.dispose: the open lines of review entries no later disposition
// names, kept apart by source (review findings, owner feedback); the blockers (blocker entries, and evidence entries a blocked
// route committed) none names; and the open follow-ups for the target none names. Returns {target, ledgers, reviews, feedback,
// blockers, followUps, count, entries}.
export function openLines(repo, targetText, opts = {}) {
  opts = withDefault(repo, opts);
  const target = resolveTarget(repo, targetText, opts), {ledgers} = readLedgers(repo, target, opts);
  const all = ledgers.flatMap(l => l.entries), ds = all.filter(e => e.kind === 'review disposition');
  const reviews = [], feedback = [];
  for (const e of all.filter(x => x.kind === 'review')) linesOf(e.body).forEach((l, k) => {
    if (!isOpen(l) || disposedLine(ds, e, k + 1)) return;
    (ownerSource(e, l) ? feedback : reviews).push({entry: e, line: k + 1, heading: l.heading, result: fieldOf(l, 'Result'), of: (l.text.join('\n').match(/^of: ?(.*)$/m) ?? [])[1] ?? null});
  });
  const blockers = all.filter(e => (e.kind === 'blocker' || (e.kind === 'evidence' && /^(blocked|partly done)$/.test(String(e.header.outcome ?? '').trim()) && e.header.route === 'blocked')) && !disposedEntry(ds, e));
  let followUps = [];
  try { followUps = listFollowUps({repo}).filter(f => f.for === `${target.kind} ${target.name}` && ['open', 'unconfirmed'].includes(f.status) && !ds.some(d => parseOf(d.header.of).followUps.has(f.id) || d.body.includes(f.id))); } catch { /* no ideas branch */ }
  return {target, ledgers, all, reviews, feedback, blockers, followUps, count: reviews.length + feedback.length + blockers.length + followUps.length};
}

// The admission (D6): no-open-lines when nothing is addressed here.
export function admitDispose(repo, targetText, opts = {}) {
  let ol; try { ol = openLines(repo, targetText, opts); } catch (e) { return refuse('no-target', 'stop', `${e.message}. Nothing was written.`); }
  if (!ol.count) return refuse('no-open-lines', 'stop', `nothing is addressed to review.dispose for ${ol.target.kind} ${ol.target.name}: no review entry has an open line that no review disposition entry names, no blocker is undisposed, and no follow-up for the target is open (read through ledger-query and follow-up list --for "${ol.target.kind} ${ol.target.name}"). Nothing was written.`);
  return {ok: true, ...ol};
}

// The start's block (D6): the open lines with their source kept apart, and the records each concerns; the earlier review and
// disposition entries, ledger-query rounds and ledger-query execution-approval.
export function disposeBlock(repo, ol, {wt = null, opts = {}, env = process.env, self = null} = {}) {
  opts = withDefault(repo, opts);
  const at = e => `${e.ledger} entry ${e.number} (${e.path} @ ${short(e.commit)})`;
  const ln = x => `- ${at(x.entry)} line ${x.line}, ${x.entry.header.action}: ${x.heading}${x.of ? ` · of: ${x.of}` : ''}\n  result: ${x.result}`;
  const out = [`open lines addressed to review.dispose for ${ol.target.kind} ${ol.target.name} (${ol.count}), by source:`,
    `review findings (${ol.reviews.length}):`, ...ol.reviews.map(ln),
    `owner feedback written as a line (${ol.feedback.length}):`, ...ol.feedback.map(ln),
    `blockers (${ol.blockers.length}):`, ...ol.blockers.map(e => `- ${at(e)}, ${e.kind}${e.header.task ? ` task ${e.header.task}` : ''}, ${e.header.action} / ${e.header.route}: ${e.header.summary}`),
    `open follow-ups for the target (${ol.followUps.length}; osgk follow-up list --for "${ol.target.kind} ${ol.target.name}"):`, ...ol.followUps.map(f => `- ${f.id} (${f.status}): ${f.summary}${f.path ? ` · ${f.path}` : ''}`)];
  // the records they concern
  const origin = ol.all.find(e => e.kind === 'origin'), idea = origin?.header.idea && origin.header.idea !== 'none' ? origin.header.idea : ol.target.kind === 'idea' ? ol.target.name : null;
  out.push('', 'the records they concern:');
  if (idea) out.push(`- the intent and its done items: ideas/${idea}/idea.md on the ideas branch; the research: ideas/${idea}/research.md`);
  if (origin) out.push(`- the approvals: origin entry ${origin.number} (${origin.path}), authority: ${origin.header.authority ?? 'none'}`);
  if (ol.target.kind === 'change') {
    const F = `openspec/changes/${ol.target.name}`, own = ol.ledgers.find(l => l.ledger === 'change-ledger');
    if (own) {
      const files = (git(repo, ['ls-tree', '-r', '--name-only', own.commit, '--', F], {soft: true}) ?? '').split('\n').filter(Boolean);
      out.push(`- the proposal and design: ${files.filter(f => /\/(proposal|design)\.md$/.test(f)).join(', ') || 'none committed'}`, `- the plan: ${files.filter(f => /\/tasks\.md$|\/specs\//.test(f)).join(', ') || 'none committed'} (at ${short(own.commit)})`);
    }
  }
  const ev = ol.all.filter(e => e.kind === 'evidence');
  out.push(`- the evidence: ${ev.length ? ev.map(e => `entry ${e.number}${e.header.task ? ` (task ${e.header.task}, ${e.header.outcome ?? ''})` : ''}`).join(', ') : 'none'}`);
  const sorted = es => [...es].sort((a, b) => compare(repo, a, b));
  const earlier = sorted(ol.all.filter(e => ['review', 'review disposition'].includes(e.kind)));
  out.push('', `the earlier review and disposition entries (${earlier.length}):`, ...earlier.map(e => `- ${at(e)}: ${e.kind}, ${e.header.action} / ${e.header.route}${e.kind === 'review disposition' ? `, reach ${e.header.reach ?? '?'}, coverage ${e.header.coverage ?? '?'}, round ${String(e.header.round ?? '?').split(/\s/)[0]}` : `, result ${e.header.result ?? '?'}`}: ${e.header.summary}`));
  const q = (query, extra = {}) => { try { return renderResult(ledgerQuery(repo, query, {target: `${ol.target.kind} ${ol.target.name}`, env, self, ...opts, ...extra})); } catch (e) { return `${query}: ${e.message}`; } };
  out.push('', `ledger-query rounds:\n${q('rounds')}`);
  if (ol.target.kind === 'change') out.push(`ledger-query execution-approval:\n${q('execution-approval')}`);
  if (wt) out.push('', `the disposition entry is drafted in ${ol.target.kind === 'change' ? `openspec/changes/${ol.target.name}/ledger.md in ${wt}` : `ideas/${ol.target.name}/ledger.md`}, with its "## Owner direction" section, before the route.`);
  return out.join('\n');
}

// The drafted review disposition entry: in the ledger file, not in the committed text.
export function draftedDisposition(text, committed) {
  let now = [], was = []; try { now = parseRecord(text ?? '').entries; } catch { /* none */ } try { was = parseRecord(committed ?? '').entries; } catch { /* none */ }
  const seen = new Set(was.map(numberOf));
  return now.filter(e => !seen.has(numberOf(e)) && get(e, 'kind') === 'review disposition').at(-1) ?? null;
}
const filled = v => { const t = String(v ?? '').trim(); return t && !/^<.*>$/.test(t) && !/ \| /.test(t); };

// The route's check (D6), before anything is written: no-disposition, then the round limit. ledgerText and committedText: the ledger
// file and its committed text. `ol`: openLines (the committed dispositions). `self`: the calling session's record file, whose owner
// messages count as owner turns. A route that is not a correction route (blocked, resume, findings) is no round and is never
// refused for the limit. The round is the kit's, from `nextRound`; the drafted entry's own round and reach lines are not read.
// Returns {ok, entry, number, round, reach, previous, turns, raising} (round is null for a route that is no round) or a refusal.
export function disposeCheck({repo, route, ledgerText, committedText, ol, ask = '', self = null, env = process.env}) {
  const e = draftedDisposition(ledgerText, committedText);
  if (!e || !filled(get(e, 'coverage'))) return refuse('no-disposition', 'retry-safe', `${e ? `the drafted review disposition entry ${numberOf(e)} has no coverage` : 'no review disposition entry is drafted in the ledger'}. Draft it (./osgk record-header --record ${ol.target.kind}-ledger --kind "review disposition" …) with its coverage, then take the route. Nothing was committed.`);
  const reach = ROUTE_REACH[route] ?? 'none', raising = parseOf(get(e, 'of')), named = ol.all.filter(x => x.ledger === `${ol.target.kind}-ledger` && (raising.reviews.has(x.number) || raising.entries.has(x.number)));
  const done = extra => ({ok: true, entry: e, number: numberOf(e), reach, raising: named.map(x => x.header.action).filter(Boolean).at(-1) ?? null, round: null, previous: null, turns: 0, ...extra});
  if (!CORRECTION_ROUTES.includes(route)) return done();
  const n = nextRound(repo, ol.target, ol.all, {env, self}), m = n.previous?.number;
  if (n.round >= 3 && n.readable) return refuse('round-limit', 'owner-action', `round ${n.round} would be the third in the current count, with no owner turn since disposition ${m}. Nothing is routed. Stop for the owner: ${ask || 'continue with another correction round, or decide the open lines yourself'}. The owner's reply is an owner turn: then take the same route again with no other option. Nothing was committed.`);
  if (n.round >= 3) return refuse('round-unreadable', 'blocked', `round ${n.round} would be the third, and the session record cannot be read (${n.looked}), so an owner turn cannot be seen. Take the blocked route, naming this cause. Nothing was committed.`);
  return done({round: n.round, previous: n.previous ? Number(m) : null, turns: n.turns});
}
// Writes the kit's own round and reach into the drafted entry's header, replacing any such lines (the agent never types either).
export function recordComputed(file, number, {round, reach}) {
  const t = readFileSync(file, 'utf8'), blocks = t.split(/\n---\n/), i = blocks.findIndex(x => new RegExp(`^entry: ${number}$`, 'm').test(x));
  if (i < 0) return false;
  const cut = blocks[i].search(/\n## /), head = cut < 0 ? blocks[i] : blocks[i].slice(0, cut), tail = cut < 0 ? '' : blocks[i].slice(cut);
  const want = {reach: `reach: ${reach}`, round: `round: ${round === null ? 'none (not a correction route)' : round}`}, seen = new Set();
  const lines = head.split('\n').flatMap(l => { const k = /^(round|reach):/.exec(l)?.[1]; if (!k) return [l]; return seen.has(k) ? [] : (seen.add(k), [want[k]]); });
  const at = lines.findIndex(l => /^coverage:/.test(l));
  lines.splice(at < 0 ? lines.length : at + 1, 0, ...Object.keys(want).filter(k => !seen.has(k)).map(k => want[k]));
  blocks[i] = lines.join('\n') + tail;
  writeFileSync(file, blocks.join('\n---\n'));
  return true;
}
// The same-session execution (D6): the in-progress unit of this session, recorded on the disposition entry as an unverified edit of
// a stopped unit; execution-stop discards nothing of it.
export function recordOwnUnit(file, number, unit, commit) {
  const t = readFileSync(file, 'utf8'), blocks = t.split(/\n---\n/), i = blocks.findIndex(x => new RegExp(`^entry: ${number}$`, 'm').test(x));
  if (i < 0) return false;
  const line = `this session's own unit ${unit} was executing here at ${short(commit)}: execution-stop discarded nothing of it; its edits are kept as unverified edits of a stopped unit (the revised plan unwinds or re-proves them)`;
  blocks[i] = /\n## Execution stop\n/.test(blocks[i]) ? `${blocks[i].trimEnd()}\n${line}\n` : `${blocks[i].trimEnd()}\n\n## Execution stop\n\n${line}\n`;
  writeFileSync(file, blocks.join('\n---\n'));
  return true;
}
export const ledgerFile = (wt, name) => join(wt, `openspec/changes/${name}/ledger.md`);
export const committedLedger = (wt, name) => git(wt, ['cat-file', 'blob', `HEAD:openspec/changes/${name}/ledger.md`], {soft: true}) ?? '';
export const readFileOr = p => existsSync(p) ? readFileSync(p, 'utf8') : '';
export {readAt};

// C6 D9 return 3: change.write's start prints the latest disposition entry's "## Owner direction" section, so that the
// execution direction given during a correction is carried, in the owner's words, into the design's Execution direction.
// Task 5.2 (decision 5): when the latest disposition's `## Owner direction` holds text and design.md's `## Execution direction`
// does not yet quote it, writes it as that section's first paragraph (`The owner (change ledger entry <n>): <the words>`), leaving
// the rest as it is. Returns {entry, written}, or null when there is no direction or no such section.
export function writeOwnerDirection(wt, name) {
  const f = join(wt, 'openspec/changes', name, 'ledger.md'), d = join(wt, 'openspec/changes', name, 'design.md');
  if (!existsSync(f) || !existsSync(d)) return null;
  const last = parseRecord(readFileSync(f, 'utf8')).entries.filter(e => get(e, 'kind') === 'review disposition').at(-1); if (!last) return null;
  const words = sectionLines(body(last), 'Owner direction').join('\n').trim(); if (!words || /^none\.?$/i.test(words)) return null;
  const n = numberOf(last), ls = readFileSync(d, 'utf8').replace(/\n+$/, '').split('\n'); let at = ls.findIndex(l => l.trimEnd() === '## Execution direction');
  if (at < 0) { const sc = ls.findIndex(l => l.trimEnd() === '## Self-check'), pos = sc < 0 ? ls.length : sc; ls.splice(pos, 0, ...(pos && ls[pos - 1] !== '' ? [''] : []), '## Execution direction', ''); at = ls.indexOf('## Execution direction'); }
  let end = ls.findIndex((l, i) => i > at && /^## /.test(l)); if (end < 0) end = ls.length;
  const sec = ls.slice(at + 1, end).join('\n');
  if (sec.includes(words)) return {entry: n, written: false};
  const rest = ls.slice(at + 1, end).join('\n').trim();
  writeFileSync(d, [...ls.slice(0, at + 1), '', `The owner (change ledger entry ${n}): ${words}`, ...(rest ? ['', rest] : []), '', ...ls.slice(end)].join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n'));
  return {entry: n, written: true};
}
export function ownerDirectionBlock(wt, name, put = null) {
  const f = join(wt, 'openspec/changes', name, 'ledger.md');
  const es = existsSync(f) ? parseRecord(readFileSync(f, 'utf8')).entries.filter(e => get(e, 'kind') === 'review disposition') : [];
  const last = es.at(-1);
  if (!last) return 'owner direction from the latest disposition entry: none (no disposition entry)';
  const text = sectionLines(body(last), 'Owner direction').join('\n').trim() || 'none';
  return [`owner direction from the latest disposition entry (change ledger entry ${numberOf(last)}, route ${get(last, 'route') ?? 'none'}):`, text,
    ...(text === 'none' ? [] : put ? [`wrote the owner direction into design.md's Execution direction (entry ${numberOf(last)}); it is the first paragraph there. Write only the plan's realisation of it, below that paragraph.`] : [`carry it, in the owner's words and citing change ledger entry ${numberOf(last)}, into design.md's "## Execution direction" section (write-plan).`])].join('\n');
}
