// The chain reader (design D10, "The chain reader"): one call returns the records of a target's chain, each with its path and the
// commit it was read at. Nothing is checked out and nothing is written.
import {parseRecord, get, numberOf, body} from './records.mjs';
import {git, readAt, listAt, childrenAt, revParse, defaultRef} from './git-store.mjs';
import {ideasRead} from './state.mjs';
import {resolveTarget, readLedgers, changeSite} from './ledger.mjs';

const entryOf = (path, commit, e) => ({path, commit, number: Number(numberOf(e)), kind: get(e, 'kind'), header: Object.fromEntries(e.header.map(h => [h.key, h.value])), body: body(e)});
function entriesAt(repo, commit, path) {
  const text = readAt(repo, commit, path);
  return text === null ? null : parseRecord(text).entries.map(e => entryOf(path, commit, e));
}
// The change's folder at a commit: the active one, else its archive folder, else null.
const folderAt = (repo, commit, name) => {
  if (listAt(repo, commit, `openspec/changes/${name}`).length) return `openspec/changes/${name}`;
  const d = childrenAt(repo, commit, 'openspec/changes/archive').find(x => /^\d{4}-\d\d-\d\d-/.test(x) && x.slice(11) === name);
  return d ? `openspec/changes/archive/${d}` : null;
};
const fileAt = (repo, commit, path) => { const text = readAt(repo, commit, path); return text === null ? null : {path, commit, text}; };

// ---- the idea's records, at the ideas tip (or at --at for an idea target): the latest intent whole, every research plan and report, the idea ledger
function ideaRecords(repo, slug, opts, at) {
  const ideas = ideasRead(repo, opts), commit = at ? revParse(repo, at) : ideas?.tip;
  if (at && !commit) throw new Error(`--at ${at} does not resolve to a commit`);
  if (!commit) return {idea: slug, commit: null, intent: null, research: [], ledger: [], note: 'no ideas branch'};
  const p = f => `ideas/${slug}/${f}`, idea = entriesAt(repo, commit, p('idea.md')) ?? [], research = entriesAt(repo, commit, p('research.md')) ?? [], ledger = entriesAt(repo, commit, p('ledger.md')) ?? [];
  const intents = idea.filter(e => e.kind === 'intent');
  return {idea: slug, commit, ref: at ?? ideas.ref, source: at ? 'commit' : ideas.source, intent: intents.length ? intents.reduce((a, b) => b.number > a.number ? b : a) : null,
    research: research.filter(e => e.kind === 'plan' || e.kind === 'report'), ledger};
}

// ---- tasks: every checkbox line with its id and tick
export function readTasks(text) {
  return String(text).split('\n').flatMap(l => { const m = l.match(/^\s*- \[( |x|X)\] (\d+(?:\.\d+)*)\.?\s+(.*)$/); return m ? [{id: m[2], done: m[1] !== ' ', text: m[3].trim()}] : []; });
}

// ---- the approval commit. G17: no record names it. The interim rule: the latest commit, in the history of the commit read, that adds a
// change-ledger entry whose action is `change.propose`, found by comparing the ledger's entries at each commit that changed it with those at
// its parent. An archived change's ledger moved with the archive commit, so the history of both paths is searched.
function ledgerPathsAt(repo, commit, name) {
  const paths = [`openspec/changes/${name}/ledger.md`], d = childrenAt(repo, commit, 'openspec/changes/archive').find(x => /^\d{4}-\d\d-\d\d-/.test(x) && x.slice(11) === name);
  return d ? [...paths, `openspec/changes/archive/${d}/ledger.md`] : paths;
}
const proposeKeys = (repo, commit, name) => {
  if (!commit) return new Set();
  const out = new Set();
  for (const path of ledgerPathsAt(repo, commit, name)) for (const e of entriesAt(repo, commit, path) ?? []) if (e.header.action === 'change.propose') out.add(`${e.number}`);
  return out;
};
export function approvalCommit(repo, name, commit, archivePath) {
  const paths = [`openspec/changes/${name}/ledger.md`, ...(archivePath ? [`${archivePath}/ledger.md`] : [])];
  const log = (git(repo, ['log', '--format=%H', commit, '--', ...paths], {soft: true}) ?? '').split('\n').filter(Boolean);
  for (const c of log) {
    const parent = revParse(repo, `${c}^`), before = proposeKeys(repo, parent, name);
    if ([...proposeKeys(repo, c, name)].some(k => !before.has(k))) return c;   // G17
  }
  return null;
}

// ---- the chain of one target
export function chainRead(repo, targetText, {at, ...opts} = {}) {
  const target = resolveTarget(repo, targetText, opts);
  if (target.kind === 'idea') return {target, commit: at ? revParse(repo, at) : null, idea: ideaRecords(repo, target.name, opts, at), change: null};
  const site = changeSite(repo, target.name, opts, at), {ledgers, idea} = readLedgers(repo, target, {at, ...opts});
  const ideaPart = idea ? ideaRecords(repo, idea, opts) : null;
  if (!site) return {target, commit: null, idea: ideaPart, change: null, notes: [`change ${target.name} has no records at the commit read`]};
  const f = site.folder, c = site.commit, archived = site.source === 'archive' || /^openspec\/changes\/archive\//.test(f);
  const specs = listAt(repo, c, `${f}/specs`).map(p => fileAt(repo, c, p)), drafts = listAt(repo, c, `${f}/drafts`).map(p => fileAt(repo, c, p));
  const tasksFile = fileAt(repo, c, `${f}/tasks.md`), tasks = tasksFile ? {...tasksFile, tasks: readTasks(tasksFile.text)} : null;
  const ledger = ledgers.find(l => l.ledger === 'change-ledger');
  // proposal and design at the approval commit
  const ap = approvalCommit(repo, target.name, c, archived ? f : null);
  const read = (file, commit) => { const dir = commit === c ? f : folderAt(repo, commit, target.name); return dir ? fileAt(repo, commit, `${dir}/${file}`) : null; };
  const doc = file => {
    const now = read(file, c);
    if (!ap) return {file, approval: 'unknown', gap: 'G17', changedSince: 'undetermined', record: now};   // G17
    const then = read(file, ap), same = (then === null && now === null) || (then !== null && now !== null && then.text === now.text);
    return {file, approval: ap, changedSince: !same, record: then, current: now && then && !same ? {path: now.path, commit: now.commit} : undefined};
  };
  // delivered work: the files changed since the merge base with the default ref, outside the change folder; not computed for an archived change
  let delivered = null, deliveredNote = null;
  if (archived) deliveredNote = 'not computed for an archived change';
  else {
    const def = defaultRef(repo, opts), base = (git(repo, ['merge-base', def, c], {soft: true}) ?? '').trim();
    delivered = base ? (git(repo, ['diff', '--name-only', '-z', base, c], {soft: true}) ?? '').split('\0').filter(p => p && !p.startsWith(`${f}/`)) : null;
    if (!base) deliveredNote = `no merge base of ${c.slice(0, 9)} with ${def}`;
    else deliveredNote = `changed between ${base.slice(0, 9)} (merge base with ${def}) and ${c.slice(0, 9)}, outside ${f}/`;
  }
  return {target, commit: c, site: {ref: site.ref, source: site.source, folder: f}, idea: ideaPart,
    change: {specs, tasks, drafts, ledger: ledger ? {path: ledger.path, commit: ledger.commit, entries: ledger.entries.map(({ledger: _l, last: _x, ...e}) => e)} : null,
      approval: ap ?? null, proposal: doc('proposal.md'), design: doc('design.md'), delivered, deliveredNote}};
}

// ---- readable output
const short = c => (c ?? '').slice(0, 9), at = r => r ? `${r.path} @ ${short(r.commit)}` : 'not found';
export function renderChain(r) {
  const out = [`chain · ${r.target.kind} ${r.target.name}${r.commit ? ` · read at ${short(r.commit)}` : ''}`, ...(r.notes ?? []).map(n => `  ${n}`)];
  const i = r.idea;
  if (i) {
    out.push(`idea ${i.idea}${i.commit ? ` · ideas read at ${short(i.commit)}` : ''}${i.note ? ` (${i.note})` : ''}`);
    out.push(`  intent: ${i.intent ? `version ${i.intent.number} · ${at(i.intent)}` : 'none'}`);
    for (const e of i.research) out.push(`  research ${e.kind} ${e.number} · ${at(e)}`);
    out.push(`  idea ledger: ${i.ledger.length} entries${i.ledger[0] ? ` · ${at(i.ledger[0])}` : ''}`);
  }
  const c = r.change;
  if (c) {
    out.push(`change ${r.target.name} · ${r.site.source} ${r.site.folder}`);
    for (const s of c.specs) out.push(`  spec ${at(s)}`);
    out.push(`  tasks: ${c.tasks ? `${c.tasks.tasks.filter(t => t.done).length} of ${c.tasks.tasks.length} ticked · ${at(c.tasks)}` : 'none'}`);
    for (const d of c.drafts) out.push(`  draft ${at(d)}`);
    out.push(`  change ledger: ${c.ledger ? `${c.ledger.entries.length} entries · ${c.ledger.path} @ ${short(c.ledger.commit)}` : 'none'}`);
    out.push(`  approval commit: ${c.approval ? short(c.approval) : `unknown (G17: no record names it)`}`);   // G17
    for (const d of [c.proposal, c.design]) out.push(`  ${d.file}: ${at(d.record)} · changed since approval: ${d.changedSince}`);
    out.push(`  delivered work: ${c.delivered ? `${c.delivered.length} files (${c.deliveredNote})` : c.deliveredNote}`);
    for (const p of c.delivered ?? []) out.push(`    ${p}`);
  }
  return out.join('\n');
}
