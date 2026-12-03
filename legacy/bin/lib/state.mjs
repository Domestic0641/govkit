// Derived state (design D6): sequence item status, change state and idea state, read from committed records. Nothing here
// writes a state. Each rule cites adopted text in design.md D6; a case that text does not settle returns `undetermined`
// with the id of the gap in design-gaps.md (change build-ledger-layer), and an interim choice names its gap in a comment.
// The pure functions take parsed entries; the loaders read through git-store.mjs without a checkout.
import {parseRecord, get, numberOf, readItems, catalogue} from './records.mjs';
import {branchTip, changeBranches, archiveBranches, readChangeFile, archivedChange, listAt, readAt, readManyAt, childrenAt, defaultRef, defaultResolution, listDrafts} from './git-store.mjs';

const entriesOf = text => parseRecord(text).entries;
const ofKind = (entries, kind) => entries.filter(e => get(e, 'kind') === kind);

// ---- sequence
export function latestSequence(ideaText, cat = catalogue()) {
  const seqs = ofKind(entriesOf(ideaText), 'sequence');
  if (!seqs.length) return null;
  const entry = seqs.reduce((a, b) => Number(numberOf(b)) > Number(numberOf(a)) ? b : a);
  const read = e => readItems(e.rest.join('\n'), cat).items, byVersion = new Map(seqs.map(e => [Number(numberOf(e)), e]));
  // Change fewer-mechanical-steps, decision 7: an item that says `As in version N, item M` takes item M's fields from version N (itself
  // resolved the same way), and a field written beside the line replaces the inherited one. A missing version or item, or a loop, leaves
  // the item with `unresolved` and its own fields only: nothing is guessed.
  const cache = new Map(), items = (v, e) => cache.get(v) ?? (cache.set(v, read(e)), cache.get(v));
  const resolve = (item, e, trail) => {
    if (!item.inherits) return item;
    const {version, item: n} = item.inherits, key = `${version}/${n}`, parentEntry = byVersion.get(version);
    const unresolved = why => ({...item, unresolved: `${why} (as in version ${version}, item ${n})`});
    if (trail.includes(key)) return unresolved('a loop of inherited items');
    if (!parentEntry) return unresolved(`sequence version ${version} does not exist`);
    const parent = items(version, parentEntry).find(i => i.number === n);
    if (!parent) return unresolved(`item ${n} is not in sequence version ${version}`);
    const base = resolve(parent, parentEntry, [...trail, key]);
    return {...item, fields: {...base.fields, ...item.fields}, ...(base.unresolved ? {unresolved: base.unresolved} : {})};
  };
  return {entry, version: Number(numberOf(entry)), items: items(Number(numberOf(entry)), entry).map(i => resolve(i, entry, [`${Number(numberOf(entry))}/${i.number}`]))};
}
// G2: the adopted text does not fix the form of the origin entry's `item` value; the item number or its heading text (`<n>. <name>`) is accepted.
export const itemMatches = (item, value) => { const v = String(value ?? '').trim(); return v === String(item.number) || v === `${item.number}. ${item.name}`; };

// The facts about one change that the derivations need, from its ledger text.
export function ledgerFacts(text) {
  const es = entriesOf(text), o = ofKind(es, 'origin')[0];
  return {origin: o ? {idea: get(o, 'idea') ?? null, item: get(o, 'item') ?? null, change: get(o, 'change') ?? null, entry: Number(numberOf(o))} : null, completed: ofKind(es, 'completion').length > 0};
}

// Item status. `changes`: [{name, state, completed, origin}] for every change that could name an item.
export function itemStatus(idea, item, changes) {
  const r = itemStatusOf(idea, item, changes);
  return item.unresolved ? {...r, note: [r.note, `inherited fields unresolved: ${item.unresolved}`].filter(Boolean).join('; ')} : r;
}
function itemStatusOf(idea, item, changes) {
  const naming = changes.filter(c => c.origin && c.origin.idea === idea && itemMatches(item, c.origin.item)).map(c => ({name: c.name, state: c.state, completed: c.completed, reads: c.reads}));
  if ('dropped' in item.fields) return {status: 'dropped', changes: naming};   // the sequence entry's own `dropped:` line
  if (!naming.length) {
    // No origin entry names the item. A `change:` line counts only for a change archived without a ledger (governed before origin entries existed).
    const named = item.fields.change?.trim(), c = named ? changes.find(x => x.name === named) : null;
    if (!named) return {status: 'not started', changes: []};
    if (c && c.state === 'archived' && !c.reads.length) return {status: 'delivered', changes: [{name: c.name, state: c.state, completed: c.completed, reads: c.reads}]};
    return {status: 'not started', changes: [], note: `change: ${named} ignored: not a change archived without a ledger`};
  }
  const statuses = new Set(naming.map(c => c.completed ? 'delivered' : 'underway'));
  if (statuses.size > 1) return {status: 'undetermined', gap: 'G6', changes: naming, note: 'more than one change names this item and they disagree'};   // G6
  return {status: [...statuses][0], changes: naming};
}

// ---- change state (design D6)
// archived: a folder under openspec/changes/archive at the default ref. active: not archived, and a change/<name> branch (local or
// published) not merged into the default ref; a change with both change/<name> and archive/change/<name> is active until branch-cleanup
// has removed change/<name>. withdrawn: neither, and an archive/change/<name> branch exists. unknown: none of these. A change folder on
// the default ref counts for nothing: since P an active change lives only on its branch.
export function changeState({archived, branch, withdrawn}) {
  if (archived) return {state: 'archived'};
  if (branch && !branch.merged) return {state: 'active'};
  if (withdrawn) return {state: 'withdrawn'};
  return {state: 'unknown'};
}

// ---- idea state
const CLOSING = ['absorbed', 'withdrawn', 'superseded'];
// ledgerEntries: the idea ledger's entries; intentEntered: the idea artifact has an intent; naming: [{name, state}] changes whose origin names the idea.
export function ideaState({ledgerEntries, intentEntered, naming}) {
  const disp = ofKind(ledgerEntries, 'disposition').map(e => ({outcome: get(e, 'outcome'), target: get(e, 'target') ?? null, entry: Number(numberOf(e))}));
  const became = disp.filter(d => d.outcome === 'became'), ends = disp.filter(d => d.outcome !== 'became');
  const base = {changes: naming, became};
  const outcomes = new Set(ends.map(d => d.outcome));
  if (outcomes.size > 1) return {...base, state: 'undetermined', gap: 'G11', note: `dispositions with different outcomes: ${[...outcomes].join(', ')}`};   // G11
  if (outcomes.size === 1) { const o = ends[0].outcome; return {...base, state: o === 'realized' ? 'realized' : 'closed', outcome: o, closing: CLOSING.includes(o)}; }
  if (!intentEntered) return {...base, state: 'undetermined', gap: 'G5', note: 'the idea has no intent entry'};   // G5
  return {...base, state: naming.length ? 'started' : 'not started'};
}

// ---- loaders: read through git-store.mjs
const ledgerText = r => r.text;
// Every change the repository knows: change branches (local and published), archive branches (withdrawn) and archived folders.
export function changeNames(repo, opts = {}) {
  const def = defaultRef(repo, opts), names = new Set([...changeBranches(repo, opts), ...archiveBranches(repo, opts)].map(b => b.name));
  for (const d of childrenAt(repo, def, 'openspec/changes/archive')) { const m = d.match(/^\d{4}-\d\d-\d\d-(.+)$/); if (m) names.add(m[1]); }
  return [...names].sort();
}
// A withdrawn or unknown change is listed with its state, but its ledger is not read (design D6: origin and completion entries come only from active and archived changes).
// `archived`, when given, is the archive answer loadChanges prepared for a name that has no change branch: {path, text} (path
// null when the change is not archived; text null when its ledger is missing). It stands in for archivedChange and readChangeFile.
export function loadChange(repo, name, opts = {}, branches = changeBranches(repo, opts), archives = archiveBranches(repo, opts), archived = null) {
  const st = changeState({archived: (archived ? archived.path : archivedChange(repo, name, opts)) !== null, branch: branches.find(b => b.name === name), withdrawn: archives.some(b => b.name === name)});
  const reads = ['withdrawn', 'unknown'].includes(st.state) ? [] : archived ? (archived.text === null ? [] : [{source: 'archive', ref: archived.ref, tip: archived.tip, text: archived.text, path: archived.path}]) : readChangeFile(repo, name, 'ledger.md', opts), facts = reads.map(r => ledgerFacts(ledgerText(r)));
  return {name, ...st, origin: facts.map(f => f.origin).find(Boolean) ?? null, completed: facts.some(f => f.completed), reads: reads.map(r => ({source: r.source, tip: r.tip, ref: r.ref}))};
}
// The archived changes without a change branch have their ledgers read together (one batched read at the default commit);
// every other change is read as loadChange reads it alone.
export function loadChanges(repo, opts = {}) {
  const branches = changeBranches(repo, opts), archives = archiveBranches(repo, opts), names = changeNames(repo, opts);
  const d = defaultResolution(repo, opts), folder = new Map();
  for (const dir of childrenAt(repo, d.commit, 'openspec/changes/archive')) { const m = dir.match(/^\d{4}-\d\d-\d\d-(.+)$/); if (m && !folder.has(m[1])) folder.set(m[1], `openspec/changes/archive/${dir}`); }
  const unbranched = names.filter(n => !branches.some(b => b.name === n) && folder.has(n));
  const texts = readManyAt(repo, d.commit, unbranched.map(n => `${folder.get(n)}/ledger.md`));
  return names.map(n => {
    if (branches.some(b => b.name === n)) return loadChange(repo, n, opts, branches, archives);
    const path = folder.get(n) ?? null;
    return loadChange(repo, n, opts, branches, archives, {path, ref: d.ref, tip: d.commit, text: path ? texts.get(`${path}/ledger.md`) ?? null : null});
  });
}
// The `ideas` tip a reader uses (design D5), or null when the branch exists nowhere.
export function ideasRead(repo, opts = {}) {
  const t = branchTip(repo, 'ideas', opts);
  return t.tip ? {tip: t.tip, ref: t.ref, source: t.source, diverged: t.diverged, other: t.other} : null;
}
export function ideaSlugs(repo, ideas) {
  return [...new Set(listAt(repo, ideas.ref, 'ideas').map(p => p.split('/')[1]).filter(Boolean))].sort();
}
export function loadIdea(repo, slug, opts = {}, changes = loadChanges(repo, opts), ideas = ideasRead(repo, opts)) {
  if (!ideas) return {slug, state: 'unknown', note: 'no ideas branch'};   // not a gap: D9 counts a name that matches no idea as orphaned
  const ideaText = readAt(repo, ideas.ref, `ideas/${slug}/idea.md`), ledger = readAt(repo, ideas.ref, `ideas/${slug}/ledger.md`);
  if (ideaText === null && ledger === null) return {slug, state: 'unknown', note: 'no records for this idea'};
  const naming = changes.filter(c => c.origin?.idea === slug).map(c => ({name: c.name, state: c.state, completed: c.completed}));
  const intentEntered = ideaText !== null && ofKind(entriesOf(ideaText), 'intent').length > 0;
  return {slug, ...ideaState({ledgerEntries: ledger ? entriesOf(ledger) : [], intentEntered, naming}), read: {tip: ideas.tip, source: ideas.source, diverged: ideas.diverged}};
}
// Status of every sequence on `ideas` (or of one idea's): [{idea, version, items: [{number, name, status, …}]}] and the commits read.
export function sequenceStatus(repo, {idea, ...opts} = {}) {
  const ideas = ideasRead(repo, opts), found = listDrafts({repo, remote: opts.remote});   // D7: an idea's uncommitted drafts are findings; they never change a status
  if (!ideas) return {ideas: null, sequences: [], changes: [], unreadable: found.unreadable};
  const changes = loadChanges(repo, opts), cat = catalogue(), sequences = [];
  for (const slug of idea ? [idea] : ideaSlugs(repo, ideas)) {
    const text = readAt(repo, ideas.ref, `ideas/${slug}/idea.md`);
    if (text === null) continue;
    const seq = latestSequence(text, cat);
    if (!seq) continue;
    sequences.push({idea: slug, version: seq.version, items: seq.items.map(item => ({number: item.number, name: item.name, ...itemStatus(slug, item, changes)})),
      drafts: found.drafts.filter(d => d.kind === 'idea' && d.path.split('/')[1] === slug)});
  }
  return {ideas, sequences, changes, unreadable: found.unreadable};
}
// Where a follow-up's destination stands: {kind: 'idea'|'change', name, state, …}.
export function resolveTarget(repo, kind, name, opts = {}, ctx = {}) {
  if (kind === 'change') { const c = (ctx.changes ?? loadChanges(repo, opts)).find(x => x.name === name); return c ? {kind, name, state: c.state} : {kind, name, state: 'unknown'}; }
  const i = loadIdea(repo, name, opts, ctx.changes, ctx.ideas);
  return {kind, name, state: i.state, outcome: i.outcome, closing: i.closing};   // G7: a realized idea is not closing, so a follow-up for it is not orphaned
}
