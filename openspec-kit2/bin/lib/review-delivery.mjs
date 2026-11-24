// review.delivery's start (C5 design D8): its admission after admitChange, and the run block's delivery part (the marks
// read-delivery 1–5 moved here). Reads only. Node built-ins only.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {git, readAt} from './git-store.mjs';
import {parseRecord, serializeEntry, get, numberOf, sectionLines} from './records.mjs';
import {readTasks, chainRead, renderChain} from './chain.mjs';
import {reviewBaseline, renderBaseline, gitChanges, renderChanges} from './git-changes.mjs';
import {reviewCoverage, planProgress} from './change-start.mjs';

const refuse = (code, kind, message) => ({ok: false, code, kind, message: `${code} (${kind}): ${message}`});
const short = c => (c ?? 'none').slice(0, 9);
const rel = (name, f) => `openspec/changes/${name}/${f}`;
const isRecord = name => p => p === rel(name, 'ledger.md') || p.startsWith(rel(name, 'units/')) || p.startsWith(rel(name, 'evidence/'));

// True when the ledger on disk is the committed one plus new entries that are `action`'s review entries only.
export function draftedReviewOnly(wt, tip, name, action) {
  try {
    const was = parseRecord(readAt(wt, tip, rel(name, 'ledger.md')) ?? '').entries, now = parseRecord(readFileSync(join(wt, rel(name, 'ledger.md')), 'utf8')).entries;
    const ser = e => serializeEntry(e).trimEnd(), seen = new Map(was.map(e => [numberOf(e), ser(e)]));
    if (was.some(e => !now.some(x => numberOf(x) === numberOf(e) && ser(x) === seen.get(numberOf(e))))) return false;
    return now.filter(e => !seen.has(numberOf(e))).every(e => get(e, 'kind') === 'review' && get(e, 'action') === action);
  } catch { return false; }
}
// The Osgk-Session trailer of a commit: "<profile> <reference>", or null.
export const sessionOf = (repo, commit) => { const t = (git(repo, ['log', '-1', '--format=%(trailers:key=Osgk-Session,valueonly,unfold)', commit], {soft: true}) ?? '').trim(); return t ? t.split('\n')[0].trim() : null; };

// D8's admission: no-delivery, tasks-open, delivery-moved, dirty-worktree (this action's drafted review entry allowed).
export function admitDelivery({repo, wt, name, tip}) {
  let b; try { b = reviewBaseline(repo, name); } catch (e) { return refuse(/^no-plan-passed/.test(e.message) ? 'no-delivery' : 'baseline-unreadable', 'stop', `${e.message.replace(/^[a-z-]+ \(stop\): /, '')}. Nothing was written.`); }
  if (!b.delivery) return refuse('no-delivery', 'stop', `change/${name} has no tasks done commit (Osgk-From: change.execute, Osgk-Route: tasks done). review.delivery reviews a complete delivery: run change.execute to its route "tasks done". Nothing was written.`);
  const open = readTasks(readAt(repo, b.delivery, rel(name, 'tasks.md')) ?? '').filter(t => !t.done).map(t => t.id);
  if (open.length) return refuse('tasks-open', 'stop', `the delivery commit ${short(b.delivery)} has unticked task${open.length === 1 ? '' : 's'} ${open.join(', ')}. change.execute finishes and ticks every task before tasks done. Nothing was written.`);
  const moved = (git(repo, ['diff', '--name-only', '-z', b.delivery, tip]) ?? '').split('\0').filter(Boolean).filter(p => !isRecord(name)(p));
  if (moved.length) return refuse('delivery-moved', 'stop', `commits after the delivery commit ${short(b.delivery)} change ${moved.join(', ')}; only the change's records may change after it. The delivery under review must be the delivery commit's. Nothing was written.`);
  const dirty = (git(wt, ['status', '--porcelain=v1', '--untracked-files=all'], {soft: true}) ?? '').split('\n').filter(Boolean);
  const bad = dirty.filter(l => l.slice(3) !== rel(name, 'ledger.md') || !draftedReviewOnly(wt, tip, name, 'review.delivery'));
  if (bad.length) return refuse('dirty-worktree', 'stop', `the worktree ${wt} has uncommitted changes (${bad.map(l => l.slice(3)).join(', ')}). The reviewer reads the files on disk, so they must be the delivery commit's; the only change allowed is this action's drafted review entry in the change ledger. Nothing was written.`);
  return {ok: true, baseline: b};
}

// The intent's "Definition of done" section, from the chain.
const doneItems = chain => { const t = chain?.idea?.intent?.body ?? ''; const ls = sectionLines(t, 'Definition of done'); return ls.length ? ls.join('\n').trim() : null; };

// The run block's delivery part (D8).
export function deliveryBlock({repo, wt, name, tip, baseline: b, me = null, defaultRef = null, env = process.env}) {
  const out = [renderBaseline(b)];
  let chain = null, text; try { chain = chainRead(repo, `change ${name}`, {...(defaultRef ? {defaultRef} : {}), at: b.delivery}); text = renderChain(chain); } catch (e) { text = `chain could not be read: ${e.message.split('\n')[0]}`; }
  out.push(`the chain at the delivery commit ${short(b.delivery)}:`, text, planProgress(wt, name, env));
  let ch; try { ch = renderChanges(gitChanges(wt)); } catch (e) { ch = `git-changes could not be read: ${e.message.split('\n')[0]}`; }
  out.push(`git-changes: ${ch}`, reviewCoverage(repo, tip, name));
  const d = doneItems(chain);
  out.push(`the intent's done items (Definition of done):`, d ?? 'none found in the intent');
  const s = sessionOf(repo, b.delivery), same = !!(me && s && s.split(/\s+/).includes(me));
  out.push(`the tasks done commit ${short(b.delivery)} was made by: ${s ?? 'no Osgk-Session trailer'}`);
  if (same) out.push('this review is not independent (review.isolation, In the same context as the work): this session executed the delivery; say so in the entry\'s Isolation section.');
  return out.join('\n');
}
