// review.dispose (C6 design D6): the open lines addressed to review.dispose and their records (the start, and its admission
// no-open-lines; the mark read-open-items 1–2 moved here), and the route's checks: no-disposition, the reach check and the round
// count (the mark correction-reach 1–14 moved here: round-mismatch, round-limit, --continue). Reads only, but for the one line
// --continue writes into the drafted disposition entry's Round section. Node built-ins only.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {git, readAt} from './git-store.mjs';
import {parseRecord, get, numberOf, body, sectionLines} from './records.mjs';
import {resolveTarget, readLedgers, compare, ledgerQuery, renderResult, countedDispositions} from './ledger.mjs';
import {listFollowUps} from './follow-ups.mjs';
import {qualifiedDefault} from './action-start.mjs';
import {readEntries, currentBranch, ownerMessages, quotes, quotesOrIsWhole} from './session-adapter.mjs';
// the default ref the ledgers are read against: the one given, else the qualified default (a missing remote HEAD is no refusal)
const withDefault = (repo, opts) => opts.defaultRef ? opts : {...opts, defaultRef: qualifiedDefault(repo).ref};

const refuse = (code, kind, message, extra = {}) => ({ok: false, code, kind, message: `${code} (${kind}): ${message}`, ...extra});
const short = c => (c ?? 'none').slice(0, 9);
// The reach each route needs (F's routes of review.dispose, their `decided` correction-reach answer).
export const ROUTE_REACH = {'revise objective': 'objective', 'more research': 'research', 'revise sequence': 'sequence', 'revise meaning': 'meaning', 'correct plan': 'plan', rework: 'delivery', resume: 'none'};
// The routes that run execution-stop first (D6): every route to the plan or earlier.
export const STOPS_EXECUTION = ['revise objective', 'more research', 'revise sequence', 'revise meaning', 'correct plan'];
// The owner direction that opens a new count (F review.correction-routing, "The round count"), and the first review of a delivery.
const NEW_COUNT = /^new count: *(review request|feedback|approved correction|rejected correction|answer|acceptance|first review of the complete delivery)\b(.*)$/im;
const OWNER_KINDS = ['review request', 'feedback', 'approved correction', 'rejected correction', 'answer', 'acceptance'];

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
export function disposeBlock(repo, ol, {wt = null, opts = {}} = {}) {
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
  out.push('', `the earlier review and disposition entries (${earlier.length}):`, ...earlier.map(e => `- ${at(e)}: ${e.kind}, ${e.header.action} / ${e.header.route}${e.kind === 'review disposition' ? `, reach ${e.header.reach ?? '?'}, coverage ${e.header.coverage ?? '?'}, round ${e.header.round ?? '?'}` : `, result ${e.header.result ?? '?'}`}: ${e.header.summary}`));
  const q = (query, extra = {}) => { try { return renderResult(ledgerQuery(repo, query, {target: `${ol.target.kind} ${ol.target.name}`, ...opts, ...extra})); } catch (e) { return `${query}: ${e.message}`; } };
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

// C7a D1: the owner's words must come from the owner. The bound for `--continue` is the tool result of the last bash call that ran
// review.dispose with --route and whose result begins with the round-limit refusal, or, when the record holds no such refusal, the
// tool result of the last bash call that ran review.dispose without --route (the action start, which presents the stop); the later
// of the two wins. A later result that only mentions the code (a card, a ledger read, a `session read`, the continue-unverified
// refusal) does not move it. (The refusal comes only from the route of the session's own target, which the label check guarantees,
// so no further match on the change name is needed.)
const LIMIT_CODE = 'round-limit (owner-action)';
export function roundLimitBound(file) {
  let entries; try { entries = currentBranch(readEntries(file)); } catch { return null; }
  const calls = new Map(); let bound = null;
  for (const e of entries) {
    if (e.type !== 'message') continue;
    const m = e.message;
    if (m?.role === 'assistant') { for (const c of Array.isArray(m.content) ? m.content : []) if (c?.type === 'toolCall' && c.name === 'bash' && c.id) calls.set(c.id, String(c.arguments?.command ?? '')); }
    else if (m?.role === 'toolResult' && calls.has(m.toolCallId)) {
      const cmd = calls.get(m.toolCallId), text = (Array.isArray(m.content) ? m.content.map(b => b?.text ?? '').join('') : String(m.content ?? '')).trimStart();
      if (/review\.dispose/.test(cmd) && (/--route/.test(cmd) ? text.startsWith(LIMIT_CODE) : /\bosgk review\.dispose\b/.test(cmd))) bound = m.toolCallId;
    }
  }
  return bound;
}
// The --continue words, checked against the session record (D1). Returns null when they quote an owner message given after the
// round-limit refusal or, with no refusal, after the action start, or are the whole of such a message; else the refusal. Where no
// record can be read, it is refused as unverifiable: nothing falls back to accepting.
function continueVerified(record, words) {
  const file = record?.file ?? null;
  if (!file || ownerMessages({file}) === null) return refuse('continue-unverified', 'owner-action', `the --continue words cannot be checked: ${file ? `the session record ${file} cannot be read` : 'this session has no readable session record'}, so they are not accepted. Ask the owner whether to continue, in a message of their own; then take the route again with words quoted from it. Nothing was committed.`);
  const bound = roundLimitBound(file);
  if (bound && quotesOrIsWhole(words, ownerMessages({file, after: bound}))) return null;
  return refuse('continue-unverified', 'owner-action', `the --continue words were not found in an owner message given after the round-limit refusal${bound ? '' : ' or the action start (this session\'s record holds neither)'}. They must quote the owner's own message (at least 12 characters), or be the whole of a short one. Ask the owner whether to continue, and pass words quoted from their answer. Nothing was committed.`);
}
// A `new count:` line opens a count only when the words it quotes are in an owner message of the session record (no bound: the
// direction may have come earlier). No record, no quote, or a quote that matches nothing: the count runs on.
function quotesOwner(record, text) {
  const q = /["\u201C]([^"\u201D]+)["\u201D]/.exec(text)?.[1];
  const msgs = record?.file ? ownerMessages({file: record.file}) : null;
  return !!q && !!msgs && quotes(q, msgs);
}

// The route's check (D6), before anything is written: no-disposition; the reach the route needs; the round count. ledgerText and
// committedText: the ledger file and its committed text. `ol`: openLines (the committed dispositions). Returns {ok, entry, round,
// raising} or a refusal ({ok: false, code, message}).
export function disposeCheck({repo, route, ledgerText, committedText, ol, continueWords = null, ask = '', record = null}) {
  const e = draftedDisposition(ledgerText, committedText);
  if (!e || !['reach', 'coverage', 'round'].every(k => filled(get(e, k)))) return refuse('no-disposition', 'retry-safe', `${e ? `the drafted review disposition entry ${numberOf(e)} has no ${['reach', 'coverage', 'round'].filter(k => !filled(get(e, k))).join(', ')}` : 'no review disposition entry is drafted in the ledger'}. Draft it (./osgk record-header --record ${ol.target.kind}-ledger --kind "review disposition" …) with reach, coverage and round, then take the route. Nothing was committed.`);
  const reach = String(get(e, 'reach')).trim(), need = ROUTE_REACH[route];
  if (need && reach !== need) return refuse('reach-mismatch', 'retry-safe', `the drafted review disposition entry ${numberOf(e)} reads reach: ${reach}, and the route "${route}" is taken for reach ${need}. Take the route of its reach (${Object.entries(ROUTE_REACH).find(([, v]) => v === reach)?.[0] ?? 'none'}) or correct the entry. Nothing was committed.`);
  const b = body(e), roundText = sectionLines(b, 'Round').join('\n'), m = NEW_COUNT.exec(roundText);
  // C7a D3: when the Owner direction section quotes owner words, the `authority` line must carry at least one of those quotes.
  const quoted = [...sectionLines(b, 'Owner direction').join('\n').matchAll(/["\u201C]([^"\u201D]+)["\u201D]/g)].map(x => x[1].trim()).filter(Boolean), auth = String(get(e, 'authority') ?? '');
  if (quoted.length && !quoted.some(q => auth.includes(q))) return refuse('authority-not-quoted', 'form', `the drafted review disposition entry ${numberOf(e)} quotes the owner's words in its Owner direction section, and its authority line does not carry them (the first quote is "${quoted[0]}"). Put at least one quoted string of that section in the authority line, as the owner said it. Nothing was committed.`);
  const opens = m && (!OWNER_KINDS.includes(m[1].toLowerCase()) || (/["“].+["”]/.test(m[2]) && /\bmessage\b/i.test(m[2]) && quotesOwner(record, m[2])));
  const ds = countedDispositions(repo, ol.all);
  const prevRaw = ds.at(-1)?.header.round ?? '', prev = Number((/^\s*(\d+)/.exec(prevRaw) ?? [])[1] ?? 0);
  const expected = opens ? 1 : prev + 1, drafted = Number((/^\s*(\d+)/.exec(String(get(e, 'round'))) ?? [])[1] ?? NaN);
  if (drafted !== expected) return refuse('round-mismatch', 'form', `the drafted entry ${numberOf(e)} reads round ${get(e, 'round')}; ${opens ? `its Round section quotes owner direction that opens a new count (${m[1]}), so the round is 1` : `the previous review disposition's round is ${prev}${ds.length ? ` (entry ${ds.at(-1).number})` : ' (none)'}, so this one is ${expected}${m ? `; its "new count:" line opens no count: owner direction (${OWNER_KINDS.join(', ')}) is quoted with the message it came in` : ''}`}. Correct the entry and take the route again. Nothing was committed.`);
  // the same finding returns after its correction: a line heading an earlier disposition of the current count already had
  const count = opens ? [] : ds.slice(Math.max(0, ds.length - (expected - 1)));
  const heads = new Set(count.flatMap(d => linesOf(d.body).map(l => l.heading))), returned = linesOf(b).map(l => l.heading).filter(h => heads.has(h));
  const words = String(continueWords ?? '').trim();
  if ((expected >= 3 || returned.length) && !words) return refuse('round-limit', 'owner-action', `${expected >= 3 ? `round ${expected} would be the ${expected === 3 ? 'third' : `${expected}th`} in the current count` : `the same finding returns after its correction (${returned.join('; ')})`}. Nothing is routed. Stop for the owner: ${ask || 'continue with another correction round, or decide the open lines yourself'}. The owner's decision to continue is passed as --continue "<owner's words>", quoted from the owner's message given after this refusal, and recorded in the Round section. Nothing was committed.`);
  if ((expected >= 3 || returned.length) && words) { const bad = continueVerified(record, words); if (bad) return bad; }
  const raising = parseOf(get(e, 'of')), named = ol.all.filter(x => x.ledger === `${ol.target.kind}-ledger` && (raising.reviews.has(x.number) || raising.entries.has(x.number)));
  return {ok: true, entry: e, number: numberOf(e), round: expected, continued: words || null, raising: named.map(x => x.header.action).filter(Boolean).at(-1) ?? null};
}
// Records --continue in the drafted entry's Round section: the owner's words continue the same count past the limit.
export function recordContinue(file, number, words) {
  const t = readFileSync(file, 'utf8'), blocks = t.split(/\n---\n/), i = blocks.findIndex(x => new RegExp(`^entry: ${number}$`, 'm').test(x));
  if (i < 0) return false;
  const line = `The owner continued the count past the limit: "${words}" (--continue).`;
  if (blocks[i].includes(line)) return true;
  blocks[i] = /\n## Round\n/.test(blocks[i]) ? blocks[i].replace(/\n## Round\n/, `\n## Round\n${line}\n`) : `${blocks[i].trimEnd()}\n\n## Round\n${line}\n`;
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
export function ownerDirectionBlock(wt, name) {
  const f = join(wt, 'openspec/changes', name, 'ledger.md');
  const es = existsSync(f) ? parseRecord(readFileSync(f, 'utf8')).entries.filter(e => get(e, 'kind') === 'review disposition') : [];
  const last = es.at(-1);
  if (!last) return 'owner direction from the latest disposition entry: none (no disposition entry)';
  const text = sectionLines(body(last), 'Owner direction').join('\n').trim() || 'none';
  return [`owner direction from the latest disposition entry (change ledger entry ${numberOf(last)}, route ${get(last, 'route') ?? 'none'}):`, text,
    ...(text === 'none' ? [] : [`carry it, in the owner's words and citing change ledger entry ${numberOf(last)}, into design.md's "## Execution direction" section (write-plan).`])].join('\n');
}
