// Follow-ups (rules/follow-ups.md): work noticed for another target, one file per follow-up on the records branch. The
// command writes it (`add`), the owner settles it (`set`), and the reads (`list`, `show`, and the shared `followUpsOf`)
// serve the inputs of planning and purpose, and completion's list. Every write goes through commitRecords, so a follow-up
// file may only change its `status` and `note` lines once it exists.
import {parseLedger, newEntry, entryDef, validateEntry} from './records.mjs';
import {readRecord, listRecords, commitRecords} from './store.mjs';
import {git, ConflictError} from './git-store.mjs';
import {NAME, CHANGE_PREFIX, capabilityFile, followUpFile} from './paths.mjs';
import {parseCapability} from './plan.mjs';
import {refuse, branchOf, setHeader, NOTHING_WRITTEN, NOTHING_COMMITTED} from './action.mjs';
import {today, sessionOf, defaultOrHead, deliveredIds} from './inputs.mjs';
import {didYouMean} from './suggest.mjs';

export const TARGET_NEW = 'new capability';
const STATUSES = ['offered', 'open', 'taken', 'dropped'];
const MOVES = {offered: ['open', 'dropped'], open: ['taken', 'dropped']};
const SECTIONS = {why: '## Why it matters', seen: '## What was seen', quote: "## Owner's words", approach: '## Possible approach', notChecked: '## Not checked'};
// validateEntry reads the template's `for: <capability | new capability>` as an enum, which refuses every named capability.
// The target is checked here instead, so that one message is set aside.

const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const text = s => String(s ?? '').trim();
const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
const idOf = path => path.replace(/^follow-ups\//, '').replace(/\.md$/, '');
const shortOf = (repo, commit) => git(repo, ['rev-parse', '--short', commit], {soft: true})?.trim() || String(commit).slice(0, 7);
const targetOf = v => { const s = collapse(v); return s === '' ? '' : s === 'new' || s === TARGET_NEW ? TARGET_NEW : s; };
export const followUpIds = repo => listRecords(repo, 'follow-ups').map(idOf).filter(i => NAME.test(i));

// Every follow-up on the records branch, newest first by date then id: [{id, status, for, seenIn, date, summary, note}].
// A file that does not parse is left out.
export function followUpsOf(repo) {
  const out = [];
  for (const path of listRecords(repo, 'follow-ups')) {
    const id = idOf(path);
    if (!NAME.test(id)) continue;
    let e;
    try { e = parseLedger(readRecord(repo, path) ?? '').entries[0]; } catch { continue; }
    if (!e) continue;
    out.push({id, status: hv(e, 'status'), for: hv(e, 'for'), seenIn: hv(e, 'seen-in'), date: hv(e, 'date'), summary: hv(e, 'summary'), note: hv(e, 'note')});
  }
  return out.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}
// The open follow-ups whose target is one of `targets`: what planning and purpose read as input.
export function openFollowUps(repo, targets) {
  return followUpsOf(repo).filter(f => f.status === 'open' && targets.includes(f.for));
}

// Whether a wanted item is on a capability's record, or delivered by an accepted plan (on the default branch).
function heldBy(repo, capability, item) {
  const rec = readRecord(repo, capabilityFile(capability));
  const wanted = rec === null ? [] : parseCapability(rec).wanted.map(i => i.id);
  return wanted.includes(item) || deliveredIds(repo, defaultOrHead(repo), capability).includes(item);
}

// The file's text for a new follow-up: the header that newEntry writes, then the template's sections with the given words.
function entryText(kitRoot, header, bodies) {
  const made = newEntry(kitRoot, 'follow-ups', 'follow-up', header).replace(/^entry: \?$/m, 'entry: 1');
  const def = entryDef(kitRoot, 'follow-ups', 'follow-up'), head = made.slice(0, made.indexOf('\n\n'));
  const byHeading = Object.fromEntries(Object.entries(SECTIONS).map(([k, h]) => [h, bodies[k]]));
  return `${head}\n\n${def.sections.map(h => `${h}\n${byHeading[h]}`).join('\n\n')}\n`;
}

// ---- add
export function add(ctx, opts = {}) {
  const {repo, kitRoot, env} = ctx;
  const target = targetOf(opts.for);
  if (!target) throw refuse('no-capability', 'retry-safe', '--for is required: a capability name, or new.', NOTHING_WRITTEN);
  if (target !== TARGET_NEW && (!NAME.test(target) || readRecord(repo, capabilityFile(target)) === null))
    throw refuse('no-capability', 'retry-safe', `there is no capability record for ${target} on the records branch; use the name of a capability that has one, or --for new when the work is for a capability that does not exist yet.`, NOTHING_WRITTEN);
  const summary = text(opts.summary);
  if (summary === '' || /\n/.test(summary)) throw refuse('bad-summary', 'retry-safe', '--summary is required, and it is one line.', NOTHING_WRITTEN);
  const why = text(opts.why), seen = text(opts.seen);
  if (why === '') throw refuse('missing', 'retry-safe', '--why is required: how this bears on the target.', NOTHING_WRITTEN);
  if (seen === '') throw refuse('missing', 'retry-safe', '--seen is required: what happened, with the commit, file or entry that shows it.', NOTHING_WRITTEN);
  let seenIn = collapse(opts.seenIn);
  if (seenIn === '') { const b = branchOf(repo); seenIn = b?.startsWith(CHANGE_PREFIX) ? b.slice(CHANGE_PREFIX.length) : 'direct work'; }
  if (seenIn !== 'direct work' && !NAME.test(seenIn)) throw refuse('bad-name', 'retry-safe', `--seen-in "${seenIn}" is neither a plan's name nor "direct work".`, NOTHING_WRITTEN);
  const owner = collapse(opts.owner), status = owner ? 'open' : 'offered';
  const slug = summary.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
  if (slug === '') throw refuse('bad-summary', 'retry-safe', '--summary needs a letter or a digit to name the follow-up by.', NOTHING_WRITTEN);
  const stem = `${slug}-${today().replace(/-/g, '')}`, base = git(repo, ['rev-parse', '--short', 'HEAD'], {soft: true})?.trim() || 'none';
  const bodies = {why, seen, quote: owner ? `"${owner}"` : 'none yet', approach: text(opts.approach) || 'none', notChecked: text(opts.notChecked) || 'none'};
  const header = {...(target === TARGET_NEW ? {} : {capability: target}), action: 'follow-up', route: 'none', date: today(), session: sessionOf(env),
    authority: owner || 'none needed', base, summary, for: target, 'seen-in': seenIn, status, note: ''};
  const problems = validateEntry(kitRoot, parseLedger(entryText(kitRoot, header, bodies)).entries[0]);
  if (problems.length) throw refuse('draft-invalid', 'retry-safe', `${problems[0]}.`, NOTHING_WRITTEN);
  for (let attempt = 1; attempt <= 3; attempt++) {
    let id = stem, n = 1;
    while (readRecord(repo, followUpFile(id)) !== null) id = `${stem}-${++n}`;
    try {
      const done = commitRecords({repo, files: [{path: followUpFile(id), content: entryText(kitRoot, header, bodies)}], message: `follow-up: ${id} (${target})`});
      return {output: `follow-up: ${id} · ${status} · for ${target}\ncommit: ${shortOf(repo, done.commit)} on records: follow-ups/${id}.md\n`, id};
    } catch (e) {
      if (!(e instanceof ConflictError)) throw e;
      if (attempt === 3) throw refuse('clash', 'retry-safe', `another session changed the follow-ups on the records branch at the same time (${String(e.message).split('\n')[0]}); run the command again.`);
    }
  }
}

// ---- set
export function set(ctx, opts = {}) {
  const {repo} = ctx, id = collapse(opts.id), status = collapse(opts.status), ids = followUpIds(repo);
  const raw = NAME.test(id) ? readRecord(repo, followUpFile(id)) : null;
  if (raw === null) throw refuse('no-such-follow-up', 'retry-safe', `there is no follow-up "${id}"${didYouMean(id, ids)}; the follow-ups are ${ids.join(', ') || 'none'}.`, NOTHING_WRITTEN);
  const e = parseLedger(raw).entries[0], cur = hv(e, 'status'), target = hv(e, 'for'), allowed = MOVES[cur] ?? [];
  if (!allowed.includes(status)) throw refuse('bad-move', 'stop', `follow-up ${id} is ${cur}; it can move to ${allowed.join(' or ') || 'nothing'}, not to ${status || 'no status'}.`, NOTHING_WRITTEN);
  const owner = collapse(opts.owner), item = collapse(opts.item), forCap = collapse(opts.for);
  let note;
  if (status !== 'taken') {
    if (item || forCap) throw refuse('bad-option', 'retry-safe', `--item and --for are for taken only, and this move is to ${status}.`, NOTHING_WRITTEN);
    if (!owner) throw refuse('needs-owner', 'owner-action', `${status} is decided by the owner; ask them, then pass their words: --owner "<their words>".`, NOTHING_WRITTEN);
    note = `${status}: ${owner}`;
  } else {
    if (!item) throw refuse('needs-item', 'retry-safe', '--item <id> is required for taken: the wanted item that took the follow-up.', NOTHING_WRITTEN);
    let cap;
    if (target === TARGET_NEW) {
      if (!forCap) throw refuse('needs-for', 'retry-safe', '--for <capability> is required: the capability that took a follow-up for a new capability.', NOTHING_WRITTEN);
      if (!NAME.test(forCap)) throw refuse('bad-name', 'retry-safe', `"${forCap}" is not a valid capability name.`, NOTHING_WRITTEN);
      cap = forCap; note = `taken: ${cap} › ${item}`;
    } else {
      if (forCap) throw refuse('bad-option', 'retry-safe', `--for is only for a follow-up whose target is ${TARGET_NEW}; this one is for ${target}.`, NOTHING_WRITTEN);
      cap = target; note = `taken: ${item}`;
    }
    if (!heldBy(repo, cap, item)) {
      const rec = readRecord(repo, capabilityFile(cap));
      const wanted = rec === null ? [] : parseCapability(rec).wanted.map(i => i.id).filter(Boolean);
      throw refuse('no-such-item', 'retry-safe', `${cap} has no wanted item "${item}" on the records branch, and no accepted plan delivered it; its wanted items are ${wanted.join(', ') || 'none'}${didYouMean(item, wanted)}.`, NOTHING_WRITTEN);
    }
  }
  const content = setHeader(setHeader(raw, 'status', status), 'note', note);
  try {
    const done = commitRecords({repo, files: [{path: followUpFile(id), content}], message: `follow-up: ${id} ${status}`});
    return {output: `follow-up: ${id} · ${status} · for ${target}\ncommit: ${shortOf(repo, done.commit)} on records: follow-ups/${id}.md\n`, id, status};
  } catch (err) {
    if (err instanceof ConflictError) throw refuse('clash', 'retry-safe', `the follow-up changed on the records branch at the same time (${String(err.message).split('\n')[0]}); run the command again.`, NOTHING_COMMITTED);
    throw err;
  }
}

// ---- list and show
export function list(ctx, opts = {}) {
  const want = {for: opts.for === undefined ? undefined : targetOf(opts.for), status: opts.status === undefined ? undefined : collapse(opts.status), plan: opts.plan === undefined ? undefined : collapse(opts.plan)};
  if (want.status !== undefined && !STATUSES.includes(want.status)) throw refuse('bad-status', 'retry-safe', `--status is one of ${STATUSES.join(', ')}, not "${want.status}".`, NOTHING_WRITTEN);
  const items = followUpsOf(ctx.repo).filter(f => (want.for === undefined || f.for === want.for) && (want.status === undefined || f.status === want.status) && (want.plan === undefined || f.seenIn === want.plan));
  const lines = items.map(f => `- ${f.id} · ${f.status} · for ${f.for} · seen in ${f.seenIn} · ${f.summary}`);
  return {output: (lines.length ? lines : ['none']).join('\n') + '\n', items};
}
export function show(ctx, opts = {}) {
  const id = collapse(opts.id), ids = followUpIds(ctx.repo), raw = NAME.test(id) ? readRecord(ctx.repo, followUpFile(id)) : null;
  if (raw === null) throw refuse('no-such-follow-up', 'retry-safe', `there is no follow-up "${id}"${didYouMean(id, ids)}; the follow-ups are ${ids.join(', ') || 'none'}.`, NOTHING_WRITTEN);
  return {output: raw.endsWith('\n') ? raw : raw + '\n'};
}
