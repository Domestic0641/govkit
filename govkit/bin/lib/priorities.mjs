// `govkit assess` and `govkit priorities`: locked, conflict-checked updates to queued Strategy checks and priorities.md on records.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {inCommand, readsChanged, ConflictError} from './git-store.mjs';
import {readRecord, commitRecords} from './store.mjs';
import {takeLock, changeLockPath} from './hand-store.mjs';
import {parseLedger, appendEntry} from './records.mjs';
import {parsePlan} from './plan.mjs';
import {approvalBase, deliveredIds, defaultOrHead} from './inputs.mjs';
import {targetOf, hasBranch, draftDir, collapse, hv, firstLine} from './target.mjs';
import {NAME, changeFile, planLedger} from './paths.mjs';
import {refuse, NOTHING_WRITTEN, NOTHING_COMMITTED} from './refusal.mjs';
import {approvalEntry, queuedYes, INTENT_SECTIONS} from './milestones.mjs';
import {PRIORITIES_FILE, parseAssessment, assessmentNotes, setAssessment, parsePriorities, formatPriorities} from './priorities-core.mjs';

const part = v => v === '' ? undefined : v.toLowerCase() === 'none' ? null : v;
const fmt = a => `priority ${a.priority ?? 'none'} · value ${a.value ? `${a.value}${a.reason ? `: ${a.reason}` : ''}` : 'none'} · effort ${a.effort ?? 'none'}`;

// Takes locks in name order, drops cached reads, reads paths, runs edit, commits with expect and owner words, always releases locks.
function editRecords(repo, {locks, paths, edit, after}) {
  const rels = [];
  try {
    for (const name of [...new Set(locks)].sort()) rels.push(takeLock(changeLockPath(repo, name), name));
    readsChanged();
    const expect = Object.fromEntries(paths.map(p => [p, readRecord(repo, p)]));
    const {files, message, out, state} = edit(expect);
    if (!files.length) return {commit: null, out};
    let done;
    try { done = commitRecords({repo, files, expect, message}); }
    catch (err) {
      readsChanged();
      if (err instanceof ConflictError || paths.some(p => readRecord(repo, p) !== expect[p])) throw refuse('clash', 'retry-safe', `a record changed on the records branch since it was read (${firstLine(err)}); run the command again.`, NOTHING_COMMITTED);
      throw err;
    }
    const extra = after?.(state) ?? [];
    return {commit: done.commit, out: [...out, ...extra]};
  } finally { for (const r of rels.reverse()) r(); }
}

function parseSpec(raw) {
  const parts = String(raw ?? '').split('|').map(s => s.trim());
  if (parts.length !== 4 || !NAME.test(parts[0])) throw refuse('bad-spec', 'retry-safe', `expected "<id> | <priority> | <value> | <effort>", got "${raw}".`, NOTHING_WRITTEN);
  return {id: parts[0], patch: {priority: part(parts[1]), value: part(parts[2]), effort: part(parts[3])}};
}

export const assess = (...a) => inCommand(() => assessRun(...a));
function assessRun(ctx, {specs = [], owner} = {}) {
  const {repo} = ctx, words = collapse(owner);
  if (!words) throw refuse('needs-owner', 'owner-action', 'assessing queued items needs the owner\'s words: --owner "<their words>".', NOTHING_WRITTEN);
  if (!specs.length) throw refuse('bad-spec', 'retry-safe', 'name at least one item as "<id> | <priority> | <value> | <effort>".', NOTHING_WRITTEN);
  const parsed = specs.map(parseSpec), ids = parsed.map(s => s.id);
  if (new Set(ids).size !== ids.length) throw refuse('bad-spec', 'retry-safe', 'each item may be named only once per assess call.', NOTHING_WRITTEN);
  const paths = [...ids.flatMap(id => [changeFile(id), planLedger(id)]), PRIORITIES_FILE];
  const r = editRecords(repo, {
    locks: ids.map(id => `${id}.open`), paths,
    edit: read => {
      const names = parsePriorities(read[PRIORITIES_FILE] ?? ''), delivered = deliveredIds(repo, defaultOrHead(repo)), files = [], out = [], notes = [], items = [];
      for (const {id, patch} of parsed) {
        if (hasBranch(repo, id)) throw refuse('already-open', 'stop', `${id} already has a branch; nothing was written for any item.`, NOTHING_WRITTEN);
        if (delivered.includes(id)) throw refuse('already-delivered', 'stop', `${id} is already delivered; nothing was written for any item.`, NOTHING_WRITTEN);
        const oldText = read[changeFile(id)], oldLedger = read[planLedger(id)] ?? '';
        if (oldText === null || parsePlan(oldText).intent?.status !== 'wanted') throw refuse('not-queued', 'retry-safe', `${id} is not a queued wanted item; nothing was written for any item.`, NOTHING_WRITTEN);
        if (!queuedYes({text: oldText, ledger: oldLedger}, oldText)) throw refuse('approval-stale', 'stop', `${id} does not match its earlier approval (edited by hand or unapproved); nothing was written for any item.`, NOTHING_WRITTEN);
        const newText = setAssessment(oldText, patch), oldA = parseAssessment(parsePlan(oldText).intent?.strategy), newA = parseAssessment(parsePlan(newText).intent?.strategy);
        if (newA.problems.length) throw refuse('bad-assessment', 'retry-safe', `${id}: ${newA.problems.join('; ')}; nothing was written for any item.`, NOTHING_WRITTEN);
        const asked = parseAssessment(Object.entries(patch).filter(([, v]) => v).map(([k, v]) => `${k}: ${collapse(v)}`).join('\n'));
        if (['priority', 'value', 'reason', 'effort'].some(k => newA[k] !== (patch[k === 'reason' ? 'value' : k] === undefined ? oldA : asked)[k])) throw refuse('not-assessable', 'stop', `${id}: its Intent has no Strategy check the assessment can be written to; nothing was written for any item.`, NOTHING_WRITTEN);
        const prior = (() => { try { return parseLedger(oldLedger).entries.findLast(e => hv(e, 'kind') === 'approval'); } catch { return null; } })();
        const entry = approvalEntry(ctx, targetOf(id), {text: newText, base: approvalBase(oldLedger) ?? 'none', owner: words, route: 'intent approved', approved: 'intent', summary: `assessment updated: ${id} (queued)`, sections: INTENT_SECTIONS, prior});
        files.push({path: changeFile(id), content: newText}, {path: planLedger(id), content: appendEntry(oldLedger, entry)});
        out.push(`${id}: ${fmt(oldA)} -> ${fmt(newA)}`);
        notes.push(...assessmentNotes(parsePlan(newText).intent?.strategy, names, `note: ${id}: `));
        items.push({id, oldText, newText});
      }
      return {files, message: `assess: ${ids.join(', ')} (${words})`, out: [...out, ...notes], state: items};
    },
    after: items => items.flatMap(({id, oldText, newText}) => {
      const f = join(draftDir(repo, targetOf(id), 'intent'), 'change.md');
      if (!existsSync(f)) return [];
      const cur = readFileSync(f, 'utf8');
      if (cur === oldText) { writeFileSync(f, newText); return []; }
      return cur === newText ? [] : [`note: ${id} has an edited draft (${f}); left as it is, so opening it will ask for the owner's yes.`];
    }),
  });
  return {output: r.out.join('\n') + '\n', commit: r.commit};
}

export const priorities = (...a) => inCommand(() => prioritiesRun(...a));
function prioritiesRun(ctx, {items = [], remove = false, owner} = {}) {
  const {repo} = ctx;
  if (!items.length) {
    const out = formatPriorities(parsePriorities(readRecord(repo, PRIORITIES_FILE) ?? ''));
    return {output: out || 'none\n'};
  }
  const words = collapse(owner);
  if (!words) throw refuse('needs-owner', 'owner-action', 'changing priorities needs the owner\'s words: --owner "<their words>".', NOTHING_WRITTEN);
  const r = editRecords(repo, {
    locks: [PRIORITIES_FILE], paths: [PRIORITIES_FILE],
    edit: read => {
      const map = parsePriorities(read[PRIORITIES_FILE] ?? '');
      for (const raw of items) {
        if (remove) { const k = collapse(raw); if (k) delete map[k]; continue; }
        const m = /^([^:]+?)(?::(.*))?$/.exec(String(raw ?? '')), k = collapse(m?.[1] ?? ''), d = collapse(m?.[2] ?? '');
        if (!k) throw refuse('bad-priority', 'retry-safe', `expected "<name>: <what belongs in it>", got "${raw}".`, NOTHING_WRITTEN);
        map[k] = d;
      }
      const content = formatPriorities(map);
      return {files: [{path: PRIORITIES_FILE, content}], message: `priorities: ${remove ? 'remove' : 'set'} (${words})`, out: (content || 'none\n').trimEnd().split('\n')};
    },
  });
  return {output: r.out.join('\n') + '\n', commit: r.commit};
}
