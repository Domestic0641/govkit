// What a start of an action command observes and renders (C3b design D2, D4, D5): the run block, the open items and the fact
// slots. Reads only; the label is written by bin/action.mjs. Names no harness.
import {join} from 'node:path';
import {readAt, git, listDrafts} from './git-store.mjs';
import {parseRecord, get, numberOf, serializeEntry} from './records.mjs';
import {ideasRead, ideaSlugs, sequenceStatus} from './state.mjs';
import {ledgerQuery} from './ledger.mjs';
import {listFollowUps, renderList} from './follow-ups.mjs';
import {projectContext, renderContext, qualifiedDefault} from './project.mjs';
import {ACTIONS, lineageOf} from './action-admission.mjs';

export const RECORD_FILES = ['idea.md', 'research.md', 'ledger.md'];
const short = c => (c ?? 'none').slice(0, 9);
const entriesAt = (repo, ref, path) => { const t = ref ? readAt(repo, ref, path) : null; return t ? parseRecord(t).entries : []; };

// The run block (D4).
export function runBlock({action, slug, label, replaced, reference, date, base, primary, routes, decidedOptions, deliveryLine}) {
  const lines = ['<!-- run block -->', `run: ${action} · target idea ${slug}`,
    `label: mode: ${label.mode} · target: ${label.target} · action: ${label.action}${replaced ? ` (replaced: ${replaced})` : ''}`,
    `header values (record-header and follow-up add write them): session ${reference} · date ${date} · base ${base}`,
    `drafts, in the primary checkout ${primary}: ${RECORD_FILES.map(f => `ideas/${slug}/${f}`).join(', ')}`, 'routes:'];
  for (const r of routes) {
    const dec = (decidedOptions[r.name] ?? []).map(d => ` --decided ${d.step}=<${d.answers.join(' | ')}>`).join('');
    const change = r.name === 'meaning written' ? ' --change <name>' : '';
    lines.push(`- ${r.name} (${r.kind} → ${r.to}): ./osgk ${action} --route "${r.name}"${dec}${change}${r.name === 'meaning written' ? '   (from the primary checkout or from the change\'s worktree)' : ''}`);
  }
  lines.push(deliveryLine, 'print a rule again: ./osgk rule <id>');
  return lines.join('\n');
}
// Where a route lists more than one answer for one step, --decided <step>=<answer> is needed (D8, step 2).
export function decidedOptions(routes) {
  const out = {};
  for (const r of routes) {
    const by = new Map();
    for (const d of r.decided ?? []) if (d.answer) by.set(d.label, [...(by.get(d.label) ?? []), d.answer]);
    out[r.name] = [...by].filter(([, a]) => a.length > 1).map(([step, answers]) => ({step, answers}));
  }
  return out;
}

// The open items (D4): the header line, the lines, the diffs and the downstream list, each with a count.
export function openItems(repo, {action, slug, defaultRef}) {
  const ideas = ideasRead(repo), ref = ideas?.ref ?? null, target = `idea ${slug}`;
  const all = RECORD_FILES.flatMap(f => entriesAt(repo, ref, `ideas/${slug}/${f}`).map(e => ({file: f, e})));
  const own = all.filter(x => get(x.e, 'action') === action);
  const latest = own.length ? own.reduce((a, b) => (String(get(b.e, 'date')) > String(get(a.e, 'date')) || (get(b.e, 'date') === get(a.e, 'date') && Number(numberOf(b.e)) > Number(numberOf(a.e)))) ? b : a) : null;
  const base = latest ? get(latest.e, 'base') : null;
  const header = latest ? `re-entry: this action's latest record is ${latest.file} entry ${numberOf(latest.e)} (${get(latest.e, 'kind')}), base ${short(base)}` : `first run: no record of ${action} for ${target}`;
  // the lines
  const lines = [];
  if (ideas && all.length) {
    try {
      const q = ledgerQuery(repo, 'open-items', {target, action, defaultRef});
      for (const r of q.routed ?? []) lines.push(`routed line: ${r.line} (${r.classAndReach}) from ${r.disposition?.ledger ?? 'the ledger'} entry ${r.disposition?.number ?? '?'}`);
      for (const b of q.blockers ?? []) lines.push(`blocker: entry ${b.number} · ${b.header?.summary ?? ''}`);
    } catch (e) { lines.push(`open-items could not be read: ${e.message.split('\n')[0]}`); }
  }
  // the lineage (C4 D1): a change the idea became is the same target, so a line its change ledger routes to this action is
  // an open item here too (a correction of the proposal routed to change.propose, D11 case 2)
  for (const t of lineageOf(repo, target).names.filter(x => x.startsWith('change '))) {
    try {
      const q = ledgerQuery(repo, 'open-items', {target: t, action, defaultRef});
      for (const r of (q.routed ?? []).filter(r => r.disposition?.ledger === 'change-ledger')) lines.push(`routed line: ${r.line} (${r.classAndReach}) from ${t}'s change-ledger entry ${r.disposition.number}`);
    } catch (e) { lines.push(`open-items of ${t} could not be read: ${e.message.split('\n')[0]}`); }
  }
  for (const f of listFollowUps({repo, filters: {for: target}, opts: {defaultRef}})) lines.push(`open follow-up: ${f.id}${f.uncommitted ? ` [uncommitted in ${f.checkout}]` : ''} · ${f.summary}`);
  for (const d of listDrafts({repo}).drafts.filter(d => d.kind === 'idea' && d.path.startsWith(`ideas/${slug}/`))) lines.push(`uncommitted draft: ${d.path} in ${d.checkout} (${d.committed}) — a finding of this action`);
  // the diffs: each entry of the target's records at the header's base and now
  const diffs = [];
  if (latest && base && git(repo, ['cat-file', '-e', `${base}^{commit}`], {soft: true}) !== null && ref) {
    for (const f of RECORD_FILES) {
      const was = new Map(entriesAt(repo, base, `ideas/${slug}/${f}`).map(e => [`${get(e, 'kind')} ${numberOf(e)}`, serializeEntry(e)]));
      for (const e of entriesAt(repo, ref, `ideas/${slug}/${f}`)) {
        const k = `${get(e, 'kind')} ${numberOf(e)}`, now = serializeEntry(e);
        if (was.get(k) === now) continue;
        diffs.push(`${f} ${k}: ${was.has(k) ? 'changed' : 'added'} since ${short(base)}`);
      }
    }
  }
  // downstream: records of later actions that exist now
  const later = ACTIONS.slice(ACTIONS.indexOf(action) + 1);
  const down = all.filter(x => later.includes(get(x.e, 'action'))).map(x => {
    const c = git(repo, ['log', '-1', '--format=%H', ref, '--', `ideas/${slug}/${x.file}`], {soft: true})?.trim();
    return `ideas/${slug}/${x.file} entry ${numberOf(x.e)} (${get(x.e, 'kind')}, ${get(x.e, 'action')}) at ${short(c)}`;
  });
  const text = !latest && !lines.length && !diffs.length && !down.length
    ? 'first run: no open items (lines 0, diffs 0, downstream 0)'
    : [header, `lines (${lines.length}):`, ...lines.map(l => `- ${l}`), `diffs (${diffs.length}):`, ...diffs.map(l => `- ${l}`), `downstream (${down.length}):`, ...down.map(l => `- ${l}`)].join('\n');
  return {first: !latest, header, lines, diffs, downstream: down, base, text};
}

// The fact slots (schema invariant 10). `printed` holds the facts the action's steps cite whose Use is `always`; the start fills a slot for
// exactly those and observes nothing else. Returns {<fact id>: text}.
export function factSlots(repo, {printed, slug, env = process.env, defaultRef}) {
  const out = {}, target = `idea ${slug}`;
  const ctx = () => { try { return projectContext(repo, {env}); } catch (e) { return {ok: false, limitation: e.message.split('\n')[0]}; } };
  let pc = null;
  const want = id => printed.includes(id);
  const unknown = printed.filter(id => !OBSERVED.includes(id));
  if (unknown.length) throw new Error(`the start command observes no value for the printed fact ${unknown.join(', ')}`);
  if (want('project.inventory') || want('project.context')) {
    pc = ctx();
    const text = renderContext(pc);
    if (want('project.inventory')) out['project.inventory'] = pc.ok ? text.split('\n\nproject.context')[0] : text;
    if (want('project.context')) out['project.context'] = pc.ok ? 'project.context' + text.split('\n\nproject.context')[1] : text;
  }
  if (want('idea.summary')) {
    const ideas = ideasRead(repo);
    const rows = ideas ? ideaSlugs(repo, ideas).map(s => {
      const intents = entriesAt(repo, ideas.ref, `ideas/${s}/idea.md`).filter(e => get(e, 'kind') === 'intent');
      const l = intents.length ? intents.reduce((a, b) => Number(numberOf(b)) > Number(numberOf(a)) ? b : a) : null;
      return l ? `- ${s}: ${get(l, 'summary')}` : null;
    }).filter(Boolean) : [];
    out['idea.summary'] = `idea.summary (at the ideas tip ${short(ideas?.tip)}): ${rows.length}\n${rows.join('\n')}`.trimEnd();
  }
  if (want('follow-ups.new-ideas')) out['follow-ups.new-ideas'] = `follow-up list --new-idea:\n${renderList(listFollowUps({repo, filters: {newIdea: true}, opts: {defaultRef}}))}`;
  if (want('follow-ups.raised')) out['follow-ups.raised'] = `follow-up list --origin "${target}":\n${renderList(listFollowUps({repo, filters: {origin: target}, opts: {defaultRef}}))}`;
  if (want('sequence.item-status')) {
    try {
      const r = sequenceStatus(repo, {idea: slug, defaultRef});
      const s = r.sequences[0];
      out['sequence.item-status'] = s ? [`sequence-status for ${slug}: version ${s.version}`, ...s.items.map(i => `- ${i.number}. ${i.name} — ${i.status}`)].join('\n') : `sequence-status for ${slug}: no sequence`;
    } catch (e) { out['sequence.item-status'] = `sequence-status could not be read: ${e.message.split('\n')[0]}`; }
  }
  return out;
}
// The facts the start command can observe.
export const OBSERVED = ['project.inventory', 'project.context', 'idea.summary', 'follow-ups.new-ideas', 'follow-ups.raised', 'sequence.item-status', 'plan.progress', 'review.coverage', 'ledger.open-items'];   // plan.progress, review.coverage: a change target's start fills them (lib/change-start.mjs); ledger.open-items: review.dispose's start fills it (lib/dispose.mjs, C6 D6)
// Fills the card's slots. A slot the start has no value for keeps its comment line.
export function fillSlots(card, {openItemsText, facts}) {
  // A function replacer: `$` sequences in project or record text are printed as they are.
  let t = card.replace('<!-- slot: open items -->', () => openItemsText);
  for (const [id, v] of Object.entries(facts)) t = t.replace(`<!-- slot: fact ${id} -->`, () => v);
  return t;
}
export const baseOf = (repo, defaultRef) => ideasRead(repo)?.tip ?? git(repo, ['rev-parse', defaultRef]).trim();
export {qualifiedDefault};
