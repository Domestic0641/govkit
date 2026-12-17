// The project's items and purposes as drafts and as records: `govkit draft`, the checks a planning route (and `open`) runs on
// the item and purpose drafts, and `govkit items`, `govkit item show` and `govkit item drop`.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {templateOf} from './render.mjs';
import {newEntry, validateEntry, COMMAND_MARK} from './records.mjs';
import {footEntry, setFoot} from './foot.mjs';
import {readRecord, listRecords, commitRecords} from './store.mjs';
import {branchTip, inCommand, readAt, ConflictError} from './git-store.mjs';
import {NAME, RECORDS_BRANCH, itemFile, purposeFile} from './paths.mjs';
import {checkItem, checkItems, itemNotes, itemStates, orderOf, placeholderIn, scenarioLines, dropInstructionLines} from './plan.mjs';
import {today, sessionOf, defaultOrHead, shortRef, fullRef, capabilityNames, requirementsAt, readItem, projectItems, itemLines, templatePlaceholders, staleOf, whatItIs} from './inputs.mjs';
import {refuse, NOTHING_WRITTEN, NOTHING_COMMITTED} from './refusal.mjs';
import {targetOf, stageOf, checkout, draftDir, readStart, updateStart, pendingCommit, sha1, collapse, shortOf, firstLine} from './target.mjs';
import {didYouMean} from './suggest.mjs';
import {DRAFT_FILE} from './record-core.mjs';

// item.<id>.md and purpose.<capability>.md in a drafts folder.
const recordPath = (kind, id) => kind === 'item' ? itemFile(id) : purposeFile(id);

// ---- govkit draft <name> item <id> | purpose <capability>
export function draft(ctx, {name, kind, id}) {
  const {repo, kitRoot, env} = ctx, t = targetOf(name);
  if (!['item', 'purpose'].includes(kind)) throw refuse('bad-kind', 'retry-safe', `a draft is of an item or a purpose, not "${kind}".`, NOTHING_WRITTEN);
  if (typeof id !== 'string' || !NAME.test(id)) throw refuse('bad-name', 'retry-safe', `"${id}" is not a valid ${kind === 'item' ? 'item id' : 'capability name'} (lower-case letters, digits and hyphens).`, NOTHING_WRITTEN);
  const stage = stageOf(repo, t);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  const dir = draftDir(repo, t, stage), started = readStart(dir);
  if (!started || started.action !== 'planning' || started.target !== t.label)
    throw refuse('not-started', 'retry-safe', `planning was not started for ${t.label}; run: govkit start planning ${t.name}.`, NOTHING_WRITTEN);
  const earlier = pendingCommit(repo, started);
  if (earlier) throw refuse('earlier-commit-pending', 'stop', `the route ${started.recordsRoute ?? '?'} of planning already committed to the records branch (${shortOf(repo, earlier)}) and its commit in the worktree failed; take that route again to finish.`, NOTHING_WRITTEN);
  const file = `${kind}.${id}.md`, path = join(dir, file);
  if (existsSync(path)) throw refuse('draft-exists', 'retry-safe', `the draft ${path} already exists; edit it, or delete it to draft it again from the record.`, NOTHING_WRITTEN);
  const current = readRecord(repo, recordPath(kind, id)), tip = branchTip(repo, RECORDS_BRANCH).tip;
  const text = draftText(ctx, kind, id, current);
  if (kind === 'item' && current !== null) {
    const view = projectItems(repo, defaultOrHead(repo), {except: t.name});
    if (view.delivered.includes(id)) throw refuse('item-not-open', 'stop', `the item ${id} was delivered; a delivered item is not drafted again (draft a new item for more).`, NOTHING_WRITTEN);
    if (id in view.inProgress) throw refuse('item-not-open', 'stop', `the item ${id} is in progress in the plan ${view.inProgress[id]}; it is drafted there, or once that plan is withdrawn.`, NOTHING_WRITTEN);
  }
  writeFileSync(path, text);
  updateStart(dir, cur => { const o = cur ?? started; return {...o, drafts: {...(o.drafts ?? {}), [file]: {path, sha1: sha1(text), tip}}}; });
  return {output: `draft: ${path}\n${current === null ? `from the template: a new ${kind === 'item' ? 'item' : 'capability purpose'}` : `from the record on ${RECORDS_BRANCH}: ${recordPath(kind, id)}`}\n`, path};
}
// The text a draft starts from: the record as it stands (its header made ready for a new route), else the template.
export function draftText(ctx, kind, id, current) {
  const {repo, kitRoot, env} = ctx, record = kind === 'purpose' ? ['capability', 'purpose'] : ['items', 'item'];
  if (current !== null) {
    const it = kind === 'item' ? readItem(current) : footEntry(current) && {status: 'wanted'};
    if (!it || it.status !== 'wanted') throw refuse('item-not-open', 'stop', `the ${kind} ${id} is ${it ? it.status || 'without a status' : 'not readable (it needs a title first and a "## Record" foot: run bin/migrate-records.mjs)'}; only a wanted ${kind} is drafted again.`, NOTHING_WRITTEN);
    let raw = current;
    for (const [k, v] of [['action', 'planning'], ['route', 'pending'], ['date', today()], ['session', sessionOf(env)], ['authority', COMMAND_MARK]]) raw = setFoot(raw, k, v);
    return raw;
  }
  const text = newEntry(kitRoot, ...record, {action: 'planning', route: 'pending', date: today(), session: sessionOf(env), base: fullRef(repo, defaultOrHead(repo)), ...(kind === 'item' ? {status: 'wanted'} : {})});
  return kind === 'purpose' ? text.replace(/^# .*/, `# ${id}`) : text;
}

// A draft of an item, a purpose or a follow-up (kind 'follow-up', id the name it was seen in) that was overwritten without its "## Record" foot:
// the text with the foot `record new` would write now, or null when the text has a foot, or no title and sections to give one to.
export function restoreFoot(ctx, kind, id, text) {
  if (/^## Record\s*$/m.test(text) || !/^# \S/m.test(text) || !/^## /m.test(text)) return null;
  const made = kind === 'follow-up'
    ? newEntry(ctx.kitRoot, 'follow-ups', 'follow-up', {action: 'follow-up', route: 'none', date: today(), session: sessionOf(ctx.env), base: shortRef(ctx.repo, defaultOrHead(ctx.repo)), status: 'offered', 'seen-in': id === '-' ? 'direct work' : id}).replace(/^- entry: \?$/m, '- entry: 1')
    : draftText(ctx, kind, id, null);
  return `${text.replace(/\n*$/, '\n\n')}${made.slice(made.lastIndexOf('\n## Record\n') + 1)}`;
}

// The fields a capability's Purpose holds (records/capability.md), each "- **<field>:** <text>".
const PURPOSE_FIELDS = ['What it is', 'Why it exists', 'Who uses it, and for what', 'Scope', 'Success'];
export const purposeField = (text, f) => {
  text = dropInstructionLines(text);
  const m = new RegExp(`^- \\*\\*${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:\\*\\*(.*(?:\\n(?!- \\*\\*|#|\\n).*)*)`, 'm').exec(text);
  return m ? m[1].trim() : '';
};
const staleRecord = (repo, tip, id, ref) => {
  const rec = tip ? readItem(readAt(repo, tip, itemFile(id))) : null;
  return !!rec && rec.status === 'wanted' && staleOf(repo, rec, ref).length > 0;
};
// ---- what a planning route (and open) checks of the item and purpose drafts
// o: {t, dir, started, route, ownerRoute, collect, earlier, tail}. Returns {purposes, items, overlay, view}.
export function checkIntentDrafts(ctx, o) {
  const {repo, kitRoot} = ctx, {t, dir, started, route, tail = NOTHING_COMMITTED} = o, ref = defaultOrHead(repo);
  const touched = [], restored = [];
  for (const [file, d] of Object.entries(started.drafts ?? {})) {
    const m = DRAFT_FILE.exec(file);
    if (!m) continue;
    let text = null; try { text = readFileSync(join(dir, file), 'utf8'); } catch { /* removed: not collected */ }
    const back = text === null ? null : restoreFoot(ctx, m[1], m[2], text);
    if (back !== null) { text = back; writeFileSync(join(dir, file), text); restored.push(file); }
    const tip = d.tip ?? started.recordsTip ?? null;
    // An untouched draft is not collected, unless it is an item whose record is stale: the owner may approve it again as
    // written, against the requirements as they are now (only on the owner's route).
    if (text === null || (sha1(text) === d.sha1 && !(o.ownerRoute && m[1] === 'item' && staleRecord(repo, tip, m[2], ref)))) continue;
    // was: the record as it was when the draft was made; the commit is refused if the records branch holds anything else then.
    touched.push({file, kind: m[1], id: m[2], text, path: join(dir, file), tip, was: tip ? readAt(repo, tip, recordPath(m[1], m[2])) : null});
  }
  if (touched.length && !o.ownerRoute)
    throw refuse('needs-owner-route', 'retry-safe', `${touched.map(x => x.file).join(', ')} ${touched.length > 1 ? 'record' : 'records'} what the owner wants, and the route ${route} is not one the owner decides; take the owner's route, or put the draft back.`, tail);
  const out = {purposes: [], items: [], overlay: {}, view: null, notes: restored.map(f => `${f}: restored the Record foot`)};
  if (!o.collect) return out;
  const purposes = touched.filter(x => x.kind === 'purpose'), items = touched.filter(x => x.kind === 'item');
  const capHolders = templatePlaceholders(kitRoot, 'capability'), itemHolders = templatePlaceholders(kitRoot, 'items');
  const checkHeader = (x, kind, record) => {
    const e = footEntry(x.text), at = k => (e?.header.find(h => h.key === k)?.value ?? '').trim();
    if (!e) throw refuse('draft-invalid', 'retry-safe', `${x.file}: it must be a title, the sections, then a "## Record" foot of "- key: value" lines; to start it again, delete it and run govkit draft ${t.name} ${kind} ${x.id}.`, tail);
    if (at('kind') !== kind || at('record') !== record) throw refuse('draft-invalid', 'retry-safe', `${x.file}: its kind and record are "${at('kind')}" and "${at('record')}"; ${kind === 'item' ? 'an item is kind item, record items' : 'a purpose is kind purpose, record capability'}.`, tail);
    if (at('route') !== 'pending' && at('route') !== route) throw refuse('entry-elsewhere', 'retry-safe', `${x.file}: its "route" is "${at('route')}" but this call takes "${route}".`, tail);
    return {at, bad: validateEntry(kitRoot, footEntry(commitText(x.text, {route, owner: 'checked', base: 'checked', session: 'checked'})))};
  };
  for (const p of purposes) {
    if (!p.text.startsWith(`# ${p.id}\n`)) throw refuse('draft-invalid', 'retry-safe', `${p.file}: it must begin "# ${p.id}", the capability it is the purpose of.`, tail);
    const ph = placeholderIn(p.text, capHolders);
    if (ph) throw refuse('draft-invalid', 'retry-safe', `${p.file}: a placeholder is still in the text: ${ph}; replace it with what it asks for.`, tail);
    const empty = PURPOSE_FIELDS.find(f => !purposeField(p.text, f));
    if (empty) throw refuse('draft-invalid', 'retry-safe', `${p.file}: the Purpose field "${empty}" is empty; write what it asks for.`, tail);
    const {bad} = checkHeader(p, 'purpose', 'capability');
    if (bad.length) throw refuse('draft-invalid', 'retry-safe', `${p.file}: ${bad[0]}.`, tail);
    out.purposes.push({...p, capability: p.id});
  }
  const capabilities = [...new Set([...capabilityNames(repo), ...purposes.map(p => p.id)])];
  for (const x of items) {
    const it = readItem(x.text);
    if (!it) throw refuse('draft-invalid', 'retry-safe', `${x.file}: it must be a title, the sections, then a "## Record" foot of "- key: value" lines; to start it again, delete it and run govkit draft ${t.name} item ${x.id}.`, tail);
    if (it.status !== 'wanted') throw refuse('draft-invalid', 'retry-safe', `${x.file}: its status is "${it.status}"; a drafted item is wanted (an item is dropped with govkit item drop).`, tail);
    const {bad} = checkHeader(x, 'item', 'items');
    if (bad.length) throw refuse('draft-invalid', 'retry-safe', `${x.file}: ${bad[0]}.`, tail);
    const problems = checkItem(it.parsed, {id: x.id, requirementsOf: c => requirementsAt(repo, ref, c), capabilities, placeholders: itemHolders});
    if (problems.length) throw refuse('items-invalid', 'retry-safe', `${problems.slice(0, 8).join('; ')}${problems.length > 8 ? ` (+${problems.length - 8} more)` : ''}; fix ${x.file}.`, tail);
    out.notes.push(...itemNotes(it, x.id));
    out.items.push({...x, item: it});
    out.overlay[x.id] = it;
  }
  const view = projectItems(repo, ref, {overlay: out.overlay, except: t.name});
  for (const x of out.items) {
    const why = view.delivered.includes(x.id) ? 'it was delivered' : x.id in view.inProgress ? `it is in progress in the plan ${view.inProgress[x.id]}`
      : (() => { const rec = readItem(readRecord(repo, itemFile(x.id))); return rec && rec.status !== 'wanted' ? `it is ${rec.status}` : null; })();
    if (why) throw refuse('item-not-open', 'stop', `the item ${x.id} cannot be changed here: ${why}.`, tail);
  }
  const deps = checkItems(view.wanted, view.delivered);
  if (deps.length) throw refuse('items-invalid', 'retry-safe', `${deps.join('; ')}.`, tail);
  if (!o.earlier) for (const x of touched) {
    const path = recordPath(x.kind, x.id);
    if (x.was !== readRecord(repo, path)) throw changedSince(x, t, tail);
  }
  out.view = view;
  return out;
}
// The refusal for a record that another session changed after the draft was made.
export const changedSince = (x, t, tail = NOTHING_COMMITTED) => refuse('changed', 'retry-safe', `${recordPath(x.kind, x.id)} changed on the records branch since ${x.file} was drafted; move the draft aside, run govkit draft ${t.name} ${x.kind} ${x.id} again, and redo the edit on the new text.`, tail);
// An item or purpose draft as it is committed: entry 1, the route, today, the owner's words, the default ref's short id. A purpose
// with no summary gets its "What it is" line, and an item its title.
export function commitText(text, {route, owner, base, session}) {
  let raw = setFoot(String(text), 'entry', '1');
  for (const [k, v] of [['route', route], ['date', today()], ['authority', owner], ['base', base], ['session', session]]) raw = setFoot(raw, k, v);
  const e = footEntry(raw), at = k => e?.header.find(h => h.key === k)?.value.trim();
  if (at('kind') === 'purpose' && !at('summary')) raw = setFoot(raw, 'summary', collapse(whatItIs(raw)));
  if (at('kind') === 'item' && !at('summary')) raw = setFoot(raw, 'summary', collapse(/^# (.+)$/m.exec(raw)?.[1] ?? ''));
  return raw.endsWith('\n') ? raw : raw + '\n';
}

// Mechanical Phase 1 ordering and next-item recommendation from Depends on, item states, and optional Priority (deterministic ID tie-break).
export function composePhaseOneOrdering(items = {}, {delivered = [], inProgress = {}} = {}) {
  const orderedIds = orderOf(items, delivered);
  const states = itemStates(items, delivered, inProgress);
  const entries = orderedIds.map((id, i) => ({
    position: i + 1,
    id,
    title: items[id]?.title ?? id,
    state: states[id],
    priority: items[id]?.priority ?? '',
    dependsOn: items[id]?.dependsOn ?? [],
  }));
  const nextEntry = entries.find(e => e.state === 'ready') ?? null;
  const next = nextEntry ? nextEntry.id : null;
  const recommendation = nextEntry
    ? `Start with ${nextEntry.id}${nextEntry.priority ? ` (priority: ${nextEntry.priority})` : ''}`
    : 'No ready item to start';
  const lines = entries.length > 1
    ? entries.map(e => `${e.position}. ${e.id} (${e.state}${e.priority ? `, priority: ${e.priority}` : ''})`)
    : [];
  return {order: orderedIds, entries, next, recommendation, text: lines.join('\n')};
}

// ---- govkit items, item show, item drop
const ids = repo => listRecords(repo, 'items').map(p => /^items\/([^/]+)\.md$/.exec(p)?.[1]).filter(i => i && NAME.test(i)).sort();
export const items = (...a) => inCommand(() => itemsRun(...a));
function itemsRun(ctx, opts = {}) {
  const {repo} = ctx, capability = opts.capability === undefined ? null : collapse(opts.capability);
  if (capability !== null && !NAME.test(capability)) throw refuse('bad-name', 'retry-safe', `"${capability}" is not a valid capability name.`, NOTHING_WRITTEN);
  const view = projectItems(repo, defaultOrHead(repo)), lines = itemLines(view, {capability, ready: !!opts.ready, all: !!opts.all});
  return {output: (lines.length ? lines : ['none']).join('\n') + '\n', view};
}
function itemText(repo, id) {
  const raw = typeof id === 'string' && NAME.test(id) ? readRecord(repo, itemFile(id)) : null;
  if (raw === null) { const all = ids(repo); throw refuse('no-such-item', 'retry-safe', `there is no item "${id}" on the records branch; the items are ${all.join(', ') || 'none'}${didYouMean(String(id), all)}.`, NOTHING_WRITTEN); }
  return raw;
}
export function itemShow(ctx, {id}) {
  // The record, its base shown short.
  const raw = itemText(ctx.repo, id).replace(/^- base: ([0-9a-f]{40})$/m, (l, b) => `- base: ${shortRef(ctx.repo, b)}`);
  const lines = scenarioLines({[id]: readItem(raw)?.parsed ?? {capabilities: []}}, [id]);
  return {output: (raw.endsWith('\n') ? raw : raw + '\n') + (lines.length ? `\nScenarios (a plan may refer to one by its number or its name):\n${lines.join('\n')}\n` : '')};
}
export function itemDrop(ctx, {id, owner}) {
  const {repo} = ctx, raw = itemText(repo, id), it = readItem(raw);
  if (!it || it.status !== 'wanted') throw refuse('item-not-open', 'stop', `the item ${id} is ${it ? it.status || 'without a status' : 'not readable'}; only a wanted item is dropped.`, NOTHING_COMMITTED);
  const view = projectItems(repo, defaultOrHead(repo));
  if (view.delivered.includes(id)) throw refuse('item-not-open', 'stop', `the item ${id} was delivered; a delivered item is not dropped.`, NOTHING_COMMITTED);
  if (id in view.inProgress) throw refuse('item-not-open', 'stop', `the item ${id} is in progress in the plan ${view.inProgress[id]}; withdraw that plan first.`, NOTHING_COMMITTED);
  const needed = Object.keys(view.wanted).filter(x => x !== id && (view.wanted[x].dependsOn ?? []).includes(id));
  if (needed.length) throw refuse('item-needed', 'stop', `the wanted ${needed.length > 1 ? 'items' : 'item'} ${needed.join(', ')} ${needed.length > 1 ? 'depend' : 'depends'} on ${id}; change or drop ${needed.length > 1 ? 'them' : 'it'} first.`, NOTHING_COMMITTED);
  const words = collapse(owner);
  if (!words) throw refuse('needs-owner', 'owner-action', 'dropping an item is decided by the owner; ask them, then pass their words: --owner "<their words>".', NOTHING_COMMITTED);
  const content = setFoot(setFoot(raw, 'status', 'dropped'), 'note', `dropped: ${words}`);
  try {
    const done = commitRecords({repo, files: [{path: itemFile(id), content: content.endsWith('\n') ? content : content + '\n'}], message: `item: ${id} dropped`, afterCheck: ctx.afterCheck, expect: {[itemFile(id)]: raw}});
    return {output: `item: ${id} · dropped\ncommit: ${shortOf(repo, done.commit)} on ${RECORDS_BRANCH}: ${itemFile(id)}\n`};
  } catch (e) {
    if (e instanceof ConflictError) throw refuse('changed', 'retry-safe', `${itemFile(id)} changed on the records branch while it was being dropped; read it again (govkit item show ${id}) and ask the owner again if it still is to be dropped.`, NOTHING_COMMITTED);
    throw e;
  }
}
