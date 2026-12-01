// The ledger query (design D10, "The ledger query"): reads a target's change ledger and idea ledger from committed records and
// answers the seven queries of command `ledger-query`. Nothing is checked out and nothing is written. Every entry comes with its
// ledger path, the commit it was read at, its header fields and its body.
import {catalogue, parseRecord, get, numberOf, body, sectionLines} from './records.mjs';
import {git, readAt, listAt, childrenAt, branchTip, changeBranches, revParse, isAncestor, defaultRef} from './git-store.mjs';
import {changeNames, loadChange, ideasRead, ideaSlugs} from './state.mjs';
import {parseOf} from './view.mjs';

export const QUERIES = ['kind', 'rounds', 'next-finding', 'coverage', 'acceptance', 'execution-approval', 'open-items'];
const refuse = m => { throw new Error(m); };
const OWN = {change: 'change-ledger', idea: 'idea-ledger'};

// ---- target: `change <name>`, `idea <slug>`, or a bare name that is one of them and not both
export function resolveTarget(repo, text, opts = {}) {
  const t = String(text ?? '').trim(), m = t.match(/^(change|idea)\s+(\S+)$/), bare = !m && /^\S+$/.test(t) ? t : null;
  if (!m && !bare) refuse(`"${t}" is not a target: use "change <name>", "idea <slug>" or a bare name`);
  const ideas = ideasRead(repo, opts), isChange = n => changeNames(repo, opts).includes(n), isIdea = n => !!ideas && ideaSlugs(repo, ideas).includes(n);
  const kind = m ? m[1] : (() => {
    const c = isChange(bare), i = isIdea(bare);
    if (c && i) refuse(`"${bare}" is both a change and an idea: say "change ${bare}" or "idea ${bare}"`);
    if (!c && !i) refuse(`"${bare}" is neither a change nor an idea`);
    return c ? 'change' : 'idea';
  })(), name = m ? m[2] : bare;
  if (kind === 'change' && !isChange(name)) refuse(`target cannot be resolved: no change "${name}"`);
  if (kind === 'idea' && !isIdea(name)) refuse(`target cannot be resolved: no idea "${name}" at the ideas tip`);
  return {kind, name};
}

// ---- reading the ledgers
const lastChange = (repo, commit, path) => {   // the commit that last changed the ledger file at or before the commit read, and its time
  const [h, ct] = (git(repo, ['log', '-1', '--format=%H %ct', commit, '--', path], {soft: true}) ?? '').trim().split(' ');
  return {commit: h || commit, time: Number(ct) || 0};
};
function readLedger(repo, ledger, ref, commit, path, source) {
  const text = readAt(repo, commit, path);
  if (text === null) return null;
  let rec; try { rec = parseRecord(text); } catch (e) { refuse(`${path} at ${commit.slice(0, 9)}: ${e.message}`); }
  const last = lastChange(repo, commit, path);
  const entries = rec.entries.map(e => ({ledger, path, commit, source, number: Number(numberOf(e)), kind: get(e, 'kind'), header: Object.fromEntries(e.header.map(h => [h.key, h.value])), body: body(e), last}));
  return {ledger, path, commit, ref, source, last, entries};
}
// Where a change's records are read: its branch (local, else published), its archive branch when withdrawn, its archive folder at the
// default ref when archived, or the commit given with --at. Returns {commit, ref, source, folder}, or null when the change is nowhere.
export function changeSite(repo, name, opts, at) {
  const rel = `openspec/changes/${name}`, archiveOf = c => { const d = childrenAt(repo, c, 'openspec/changes/archive').find(x => /^\d{4}-\d\d-\d\d-/.test(x) && x.slice(11) === name); return d ? `openspec/changes/archive/${d}` : null; };
  if (at) {
    const c = revParse(repo, at); if (!c) refuse(`--at ${at} does not resolve to a commit`);
    const folder = listAt(repo, c, rel).length ? rel : archiveOf(c);
    return folder ? {commit: c, ref: at, source: 'commit', folder} : null;
  }
  const ch = loadChange(repo, name, opts);
  if (ch.state === 'withdrawn') { const t = branchTip(repo, `archive/change/${name}`, opts); return t.tip ? {commit: t.tip, ref: t.ref, source: t.source, folder: rel} : null; }
  if (ch.state === 'archived') { const def = defaultRef(repo, opts), folder = archiveOf(def); return folder ? {commit: revParse(repo, def), ref: def, source: 'archive', folder} : null; }
  const b = changeBranches(repo, opts).find(x => x.name === name), remote = opts.remote ?? 'origin';   // the branch tip, local else published
  if (!b || ch.state === 'unknown') return null;
  return b.local ? {commit: b.local, ref: `refs/heads/change/${name}`, source: 'local', folder: rel} : {commit: b.published, ref: `refs/remotes/${remote}/change/${name}`, source: 'published', folder: rel};
}
function changeLedger(repo, name, opts, at) {
  const site = changeSite(repo, name, opts, at);
  return site ? readLedger(repo, 'change-ledger', site.ref, site.commit, `${site.folder}/ledger.md`, site.source) : null;
}
function ideaLedger(repo, slug, opts, at) {
  const rel = `ideas/${slug}/ledger.md`;
  if (at) { const c = revParse(repo, at); if (!c) refuse(`--at ${at} does not resolve to a commit`); return readLedger(repo, 'idea-ledger', at, c, rel, 'commit'); }
  const ideas = ideasRead(repo, opts);
  return ideas ? readLedger(repo, 'idea-ledger', ideas.ref, ideas.tip, rel, ideas.source) : null;
}
// The ledgers of a target: a change has its own and the idea ledger of the idea its origin entry names; an idea has its own only.
// `--at` replaces the target's own ledger only; the idea ledger of a change stays at the ideas tip (Plan Review round 7, Z4).
export function readLedgers(repo, target, {at, ...opts} = {}) {
  const ledgers = [], notes = [];
  if (target.kind === 'idea') {
    const l = ideaLedger(repo, target.name, opts, at); if (l) ledgers.push(l); else notes.push(`no ledger for idea ${target.name}`);
    return {ledgers, notes, idea: target.name};
  }
  const own = changeLedger(repo, target.name, opts, at); if (own) ledgers.push(own); else notes.push(`no ledger found for change ${target.name}`);
  const origin = own?.entries.find(e => e.kind === 'origin'), idea = origin?.header.idea && origin.header.idea !== 'none' ? origin.header.idea : null;
  if (idea) { const l = ideaLedger(repo, idea, opts); if (l) ledgers.push(l); else notes.push(`no ledger for idea ${idea}`); }
  return {ledgers, notes, idea};
}

// ---- order: "latest" is the latest date, then the highest entry number within one ledger. G14: entries of the two ledgers with the same
// date are ordered by the commit that last changed each ledger file (the descendant, else the later commit time, else the idea ledger first).
export function compare(repo, a, b) {
  if (a.header.date !== b.header.date) return a.header.date < b.header.date ? -1 : 1;
  if (a.ledger === b.ledger) return a.number - b.number;
  if (a.last.commit !== b.last.commit) {
    if (isAncestor(repo, a.last.commit, b.last.commit)) return -1;
    if (isAncestor(repo, b.last.commit, a.last.commit)) return 1;
    if (a.last.time !== b.last.time) return a.last.time < b.last.time ? -1 : 1;
  }
  return a.ledger === 'idea-ledger' ? -1 : 1;
}
const latest = (repo, es) => es.length ? es.reduce((a, b) => compare(repo, a, b) >= 0 ? a : b) : null;
const sorted = (repo, es) => [...es].sort((a, b) => compare(repo, a, b));
// The review dispositions of the current round count (review.correction-routing, "The round count"): only a disposition that routes a
// correction is a round (route `blocked` or `resume` keeps the round where it was), and the count opens at the first review of the
// complete delivery (the first review.delivery review entry after the latest plan that passed or was held), so dispositions before it do not count. Owner direction opening a new
// count is read by review.dispose's route check from the drafted entry, not here. Returns them in order.
export const CORRECTION_ROUTES = ['revise objective', 'more research', 'revise sequence', 'revise meaning', 'correct plan', 'rework'];
export function countedDispositions(repo, all) {
  // tasks 9.5 and 10.1: the count opens at the first delivery-gate review written after the latest plan-gate review that passed or held the
  // plan with no delivery-gate review before it; a plan review entered for a delivery finding (a pass after a delivery review) does not move the anchor
  const isPass = e => e.kind === 'review' && e.header.action === 'review.planning' && ['plan passed', 'hold'].includes(String(e.header.route ?? '').trim());
  const delivery = sorted(repo, all.filter(e => e.kind === 'review' && e.header.action === 'review.delivery'));
  const first = delivery[0] ?? null;
  const planPass = sorted(repo, all.filter(e => isPass(e) && (!first || compare(repo, e, first) < 0))).at(-1) ?? null, from = first ?? planPass;
  return sorted(repo, all.filter(e => e.kind === 'review disposition' && CORRECTION_ROUTES.includes(String(e.header.route ?? '').trim()) && (!from || compare(repo, from, e) < 0)));
}

// ---- references in `--of`: an entry reference (D8's grammar) or a commit of 7 to 40 hex digits
const HEX = /^[0-9a-f]{7,40}$/i;
const lineRef = seg => { const m = seg.match(/^review (\d+) lines? (.+)$/); return m ? {entry: Number(m[1]), lines: m[2].split(/\s*,\s*|\s+and\s+/).map(x => x.trim())} : null; };
function ofMatches(value, ref) {
  const own = parseOf(ref)[0], segs = String(value ?? '').split(';').map(s => s.trim()).filter(Boolean);
  return parseOf(value).some((s, i) => {
    if (own.type === 'entries') return s.type === 'entries' && (!own.ledger || !s.ledger || own.ledger === s.ledger) && own.numbers.some(n => s.numbers.includes(n));
    if (own.type === 'line') { const l = lineRef(segs[i]); return (s.type === 'line' && s.entry === own.entry && s.line === own.line) || (l && l.entry === own.entry && l.lines.includes(own.line)); }
    if (own.type === 'artifact') return s.type === 'artifact' && own.refs.every(r => s.refs.some(x => x.record === r.record && x.name === r.name && x.version === r.version && x.entry === r.entry));
    return s.type === 'text' && s.text === own.text;
  });
}
const prefixed = (a, b) => a.startsWith(b) || b.startsWith(a);
function matchesRef(e, ref) {
  if (HEX.test(ref)) {
    const r = ref.toLowerCase(), hexes = String(e.header.of ?? '').toLowerCase().match(/\b[0-9a-f]{7,40}\b/g) ?? [], base = String(e.header.base ?? '').trim().toLowerCase();
    return hexes.some(h => prefixed(h, r)) || (HEX.test(base) && prefixed(base, r));
  }
  return ofMatches(e.header.of, ref);
}
function checkRef(es, ref) {   // a reference to an entry or a line must name one; a commit or an artifact entry is answered by an empty result
  if (HEX.test(ref)) return;
  const own = parseOf(ref)[0];
  if (own.type === 'text') refuse(`"${ref}" is neither an entry reference nor a commit of 7 to 40 hex digits`);
  const numbers = own.type === 'entries' ? own.numbers : own.type === 'line' ? [own.entry] : [];
  for (const n of numbers) if (!es.some(e => e.number === n && (own.type !== 'line' || e.kind === 'review'))) refuse(`--of ${ref}: no entry ${n}`);
}

// ---- sections of an entry
const linesOf = e => { const out = []; for (const l of sectionLines(e.body, 'Lines')) if (/^### /.test(l)) out.push({heading: l.slice(4), text: []}); else if (out.length) out.at(-1).text.push(l); return out; };
const field = (l, name) => (l.text.join('\n').match(new RegExp(`^- \\*\\*${name}\\*\\*: ?([\\s\\S]*?)(?=\\n- \\*\\*|(?![\\s\\S]))`, 'm')) ?? [])[1]?.trim() ?? null;
const wordIn = (text, w) => new RegExp(`(^|[^\\w.-])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\w-]|\\.(?=\\s|$))`).test(text);
const flat = e => ({ledger: e.ledger, path: e.path, commit: e.commit, source: e.source, number: e.number, kind: e.kind, header: e.header, body: e.body});

// ---- the queries
export function ledgerQuery(repo, query, {target: targetText, at, kind, of, entry, action, positional, ...opts} = {}) {
  if (!QUERIES.includes(query)) refuse(`unknown query "${query}": use ${QUERIES.join(', ')}`);
  const target = resolveTarget(repo, targetText, opts), {ledgers, notes} = readLedgers(repo, target, {at, ...opts});
  const all = ledgers.flatMap(l => l.entries), own = all.filter(e => e.ledger === OWN[target.kind]);
  const out = {query, target, ledgers: ledgers.map(l => ({ledger: l.ledger, path: l.path, commit: l.commit, ref: l.ref, source: l.source, entries: l.entries.length})), notes};
  const cat = catalogue(), changeOnly = () => { if (target.kind !== 'change') refuse(`${query} is for a change; "${target.name}" is an idea`); };
  if (query === 'kind') {
    if (!kind) refuse('kind needs --kind <kind>');
    if (!cat.def('change-ledger', kind) && !cat.def('idea-ledger', kind)) refuse(`"${kind}" is a kind of neither ledger`);
    if (of) checkRef(all, of);
    return {...out, kindName: kind, of: of ?? null, entries: sorted(repo, all.filter(e => e.kind === kind && (!of || matchesRef(e, of)))).map(flat)};
  }
  if (query === 'rounds') {
    const e = countedDispositions(repo, all).at(-1);
    if (!e) return {...out, round: 0, stoppedAtLimit: false, entry: null};
    const v = e.header.round ?? '', n = v.match(/^\s*(\d+)/);
    return {...out, round: n ? Number(n[1]) : null, stoppedAtLimit: /stopped at the limit:\s*yes/i.test(v), recorded: v, entry: flat(e)};
  }
  if (query === 'next-finding') {
    const reviews = own.filter(e => e.kind === 'review'), e = entry !== undefined ? reviews.find(x => x.number === Number(entry)) : latest(repo, reviews);
    if (entry !== undefined && !e) refuse(`--entry ${entry}: no review entry ${entry} in the ${OWN[target.kind]}`);
    if (!e) return {...out, next: 1, lines: 0, entry: null};
    const n = linesOf(e).length;   // G14: a line is a `### ` section under `## Lines`, numbered from 1 in order
    return {...out, next: n + 1, lines: n, entry: flat(e)};
  }
  if (query === 'coverage') {
    const n = Number(positional);
    if (!Number.isInteger(n)) refuse('coverage needs an entry number');
    const e = own.find(x => x.number === n);
    if (!e) refuse(`coverage ${positional}: no entry ${positional} in the ${OWN[target.kind]}`);
    if (e.kind !== 'review disposition') refuse(`coverage ${positional}: entry ${n} is a ${e.kind} entry, not a review disposition`);
    return {...out, entry: flat(e), coverage: e.header.coverage ?? null};
  }
  if (query === 'acceptance') {
    changeOnly();
    const e = latest(repo, own.filter(x => x.kind === 'acceptance'));
    return {...out, entry: e ? flat(e) : null, results: e ? sectionLines(e.body, 'Accepted').join('\n').trim() : null};
  }
  if (query === 'execution-approval') {
    changeOnly();
    const e = latest(repo, own.filter(x => x.kind === 'review' && x.header['execution-approved'] !== undefined));
    return {...out, entry: e ? flat(e) : null, value: e ? e.header['execution-approved'] : null};
  }
  // open-items --action: interim form (G14); the derived lines of fact ledger.open-items stay with the action command (C3)
  if (!action) refuse('open-items needs --action <action>');
  const last = latest(repo, all.filter(e => e.header.action === action)), routed = [], blockers = [];
  for (const d of all.filter(e => e.kind === 'review disposition' && (!last || compare(repo, e, last) > 0))) {
    for (const l of linesOf(d)) {
      const disp = field(l, 'Disposition'), cr = field(l, 'Class and reach');
      if (disp && /^(accepted|narrowed)\b/i.test(disp) && cr && wordIn(cr, action)) routed.push({disposition: flat(d), line: l.heading, of: (l.text.join('\n').match(/^of: ?(.*)$/m) ?? [])[1] ?? null, classAndReach: cr, realization: cr});
    }
  }
  const named = (d, n) => String(d.header.of ?? '').split(';').some(s => [...s.matchAll(/\bblockers?\s+(\d+(?:\s*(?:,|and|to)\s*\d+)*)/g)].some(m => m[1].split(/\s*,\s*|\s+and\s+/).some(p => { const r = p.split(/\s+to\s+/).map(Number); return r.length === 2 ? n >= r[0] && n <= r[1] : r[0] === n; })));
  for (const b of all.filter(e => e.kind === 'blocker' && e.header.action === action)) {
    if (!all.some(d => d.kind === 'review disposition' && d.ledger === b.ledger && compare(repo, d, b) > 0 && named(d, b.number))) blockers.push(flat(b));
  }
  return {...out, action, since: last ? flat(last) : null, routed, blockers};
}

// ---- readable output
const short = c => (c ?? '').slice(0, 9);
const line = e => `${e.ledger} ${e.path} @ ${short(e.commit)} · entry ${e.number} · ${e.kind} · ${e.header.action} / ${e.header.route} · ${e.header.date}: ${e.header.summary}`;
export function renderResult(r) {
  const head = [`${r.query} · ${r.target.kind} ${r.target.name}`, ...r.ledgers.map(l => `  read ${l.ledger} ${l.path} at ${short(l.commit)} (${l.source}; ${l.entries} entries)`), ...r.notes.map(n => `  ${n}`)];
  const one = (name, e, extra = '') => [`${name}: ${e ? line(e) : 'none'}${extra}`];
  let body;
  if (r.query === 'kind') body = r.entries.length ? r.entries.map(line) : [`no ${r.kindName} entries${r.of ? ` for ${r.of}` : ''}.`];
  else if (r.query === 'rounds') body = [`round ${r.round}${r.stoppedAtLimit ? ' (stopped at the limit)' : ''}${r.entry ? '' : ' (no review disposition entry)'}`, ...(r.entry ? [`  ${line(r.entry)}`] : [])];
  else if (r.query === 'next-finding') body = [`next finding: ${r.next} (${r.lines} lines)`, ...(r.entry ? [`  ${line(r.entry)}`] : [])];
  else if (r.query === 'coverage') body = [`coverage: ${r.coverage}`, `  ${line(r.entry)}`];
  else if (r.query === 'acceptance') body = [...one('latest acceptance', r.entry), ...(r.results ? ['  results:', ...r.results.split('\n').map(l => `    ${l}`)] : [])];
  else if (r.query === 'execution-approval') body = one('execution-approved', r.entry, r.entry ? ` = ${r.value}` : '');
  else body = [`open items for ${r.action}${r.since ? ` since ${line(r.since)}` : ''}`, `  routed: ${r.routed.length}`, ...r.routed.map(x => `    entry ${x.disposition.number} (${x.disposition.ledger}) ${x.line} — ${x.classAndReach}`), `  blockers: ${r.blockers.length}`, ...r.blockers.map(b => `    ${line(b)}`)];
  return [...head, ...body].join('\n');
}
