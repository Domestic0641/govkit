// change.complete's admission and start (C6 design D1). Reads only. Node built-ins only.
import {existsSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {git, readAt, revParse, isAncestor} from './git-store.mjs';
import {parseRecord, get, numberOf, body, sectionLines} from './records.mjs';
import {chainRead} from './chain.mjs';
import {worktreeVerify, worktreePlace} from './change-place.mjs';
import {preflight} from '../openspec-preflight.mjs';
import * as O from './openspec.mjs';
import * as Store from './practice-store.mjs';
import {ledgerQuery, renderResult} from './ledger.mjs';
import {projectContext, renderContext} from './project.mjs';
import {listFollowUps, renderList} from './follow-ups.mjs';
import {sequenceStatus} from './state.mjs';
import {render as renderSequence} from '../sequence-status.mjs';
import {cleanupList, renderCleanupList, recordCleanupAsks} from './cleanup-list.mjs';
import {notGitHub} from './publish.mjs';

const refuse = (code, kind, message, extra = {}) => ({ok: false, code, kind, message: `${code} (${kind}): ${message}`, ...extra});
const short = c => (c ?? 'none').slice(0, 9);
export const CHANGE_NAME = /^[a-z0-9][a-z0-9.-]*$/;
const reviewedOf = e => (/^reviewed commit:\s*([0-9a-f]{7,40})\b/mi.exec(sectionLines(body(e), 'Coverage and rigor').join('\n')) ?? [])[1] ?? null;
const names = (repo, a, b) => (git(repo, ['diff', '--name-only', '-z', a, b], {soft: true}) ?? '').split('\0').filter(Boolean);

// Where the change's folder is at a commit: {folder, archived}. The active folder wins; otherwise the one archived folder
// `openspec/changes/archive/<date>-<name>/` (recovery.archived-change). null when there is neither.
export function folderAt(repo, commit, name) {
  if (readAt(repo, commit, `openspec/changes/${name}/ledger.md`) !== null) return {folder: `openspec/changes/${name}`, archived: false};
  const ls = (git(repo, ['ls-tree', '--name-only', commit, 'openspec/changes/archive/'], {soft: true}) ?? '').split('\n').filter(Boolean)
    .filter(p => /^openspec\/changes\/archive\/\d{4}-\d{2}-\d{2}-/.test(p) && p.slice(36) === name);
  return ls.length === 1 ? {folder: ls[0], archived: true} : null;
}
// The records of a change (the ledger, units/ and evidence/), under either folder.
const isRecord = (folder) => p => p === `${folder}/ledger.md` || p.startsWith(`${folder}/units/`) || p.startsWith(`${folder}/evidence/`);
// The delivery review: the newest review.delivery entry whose route is `delivery passed`, with its delivery commit.
export function deliveryPassed(ledgerText) {
  let es = []; try { es = parseRecord(ledgerText ?? '').entries; } catch { /* none */ }
  const e = es.filter(x => get(x, 'kind') === 'review' && get(x, 'action') === 'review.delivery' && /^delivery passed\b/.test(String(get(x, 'route') ?? '').trim())).at(-1) ?? null;
  return e ? {entry: e, number: Number(numberOf(e)), delivery: reviewedOf(e)} : null;
}
// This action's own earlier effects on an archived change's branch (D1, `ready-to-archive`): the archive folder, the accepted
// specs of the capabilities the change has deltas for, the active folder's removal, and the saved inventory's rewrite sources.
export function ownEffects(repo, name, at, delivery) {
  const f = folderAt(repo, at, name); if (!f?.archived) return () => false;
  const caps = new Set((git(repo, ['ls-tree', '-r', '--name-only', delivery, `openspec/changes/${name}/specs/`], {soft: true}) ?? '').split('\n').filter(Boolean).map(p => p.split('/')[4]));
  const links = Store.load(repo, name, 'links'), sources = new Set([...(links?.incoming ?? []), ...(links?.links ?? [])].filter(l => l.rewrite).map(l => l.source));
  return p => p.startsWith(`${f.folder}/`) || p.startsWith(`openspec/changes/${name}/`) || caps.has(p.split('/')[2]) && p.startsWith('openspec/specs/') || sources.has(p);
}
// Admission, in D1's order: no-change, no-delivery-passed, delivery-moved, preflight-failed, wrong-checkout.
export function admitComplete({place, name, env = process.env}) {
  const action = 'change.complete';
  if (!CHANGE_NAME.test(name ?? '')) return refuse('invalid-name', 'stop', `"${name ?? ''}" is not a change name.`);
  const repo = place.primary, tip = revParse(repo, `refs/heads/change/${name}`), f = tip ? folderAt(repo, tip, name) : null;
  const ledger = f ? readAt(repo, tip, `${f.folder}/ledger.md`) : null;
  let origin = null; try { origin = parseRecord(ledger ?? '').entries.find(e => get(e, 'kind') === 'origin') ?? null; } catch { /* none */ }
  if (!tip || !origin) return refuse('no-change', 'stop', `${!tip ? `there is no branch change/${name}` : !f ? `change/${name} at ${short(tip)} holds neither openspec/changes/${name}/ nor one archived folder of it` : `the change ledger at the tip ${short(tip)} of change/${name} has no origin entry`}. Nothing was written.`);
  const dp = deliveryPassed(ledger);
  if (!dp || !dp.delivery) return refuse('no-delivery-passed', 'stop', `${dp ? `the review.delivery entry ${dp.number} with route "delivery passed" names no reviewed commit` : `the change ledger of change/${name} has no review.delivery entry with route "delivery passed"`}. change.complete is entered after review.delivery passes the delivery. Nothing was written.`);
  const delivery = revParse(repo, dp.delivery);
  if (!delivery || !isAncestor(repo, delivery, tip)) return refuse('delivery-moved', 'stop', `the delivery commit ${short(dp.delivery)} that review.delivery entry ${dp.number} passed is not on change/${name}. Nothing was written.`);
  const own = ownEffects(repo, name, tip, delivery), rec = isRecord(`openspec/changes/${name}`), recA = f.archived ? isRecord(f.folder) : () => false;
  const moved = names(repo, delivery, tip).filter(p => !rec(p) && !recA(p) && !own(p));
  if (moved.length) return refuse('delivery-moved', 'stop', `commits after the delivery commit ${short(delivery)} change ${moved.join(', ')}, outside the records${f.archived ? ' and this action\'s own earlier effects' : ''}. The accepted delivery must be the one review.delivery passed: route the change back through change.execute. Nothing was written.`);
  let wt; try { wt = worktreeVerify(repo, name); } catch (e) {
    return refuse('wrong-checkout', 'stop', `${e.message}. change.complete runs in the change's worktree ${worktreePlace(repo, name)}. Nothing was written.`);
  }
  let status = {artifactPaths: {}};
  if (f.archived || !existsSync(join(wt.path, 'openspec/changes', name))) { const v = O.version({cwd: wt.path, env}); if (!v.ok) return refuse('preflight-failed', 'stop', `the OpenSpec runtime in ${wt.path}: ${v.failure}. Nothing was written.`); }
  else { const pf = preflight({repo: wt.path, change: name, env}); if (!pf.ok) return refuse('preflight-failed', 'stop', `openspec-preflight (ordinary) in ${wt.path}: ${pf.failure}. Nothing was written.`); status = {artifactPaths: pf.artifactPaths}; }
  if (resolve(place.top ?? '') !== resolve(wt.path)) return refuse('wrong-checkout', 'stop', `this command runs in ${place.top ?? 'no checkout'} (branch ${place.branch ?? 'detached'}); ${action} for change ${name} runs in the change's worktree ${wt.path}. Run it from there. Nothing was written.`, {worktree: wt.path});
  return {ok: true, wt: wt.path, tip, status, origin, folder: f.folder, archived: f.archived, delivery, review: dp};
}

// The cleanup inventory (D5): `osgk cleanup list --for <name>`, read-only. Built in this process: after the archived route's
// cleanup has removed the change's worktree, the kit files the command was started from may be gone with it.
// With `askFor` (the planner session that relays the report), the list also notes its asks; the start of change.complete records none.
export const cleanupLine = (repo, name, env, askFor = null) => { const list = cleanupList({repo, for: name, env}); if (askFor) recordCleanupAsks(list.items, askFor, env);
  return `cleanup list (osgk cleanup list --for ${name}):\n${renderCleanupList(list)}`; };
// K2 design D12: on a remote that is not GitHub (D1's test), the sentence the acceptance question carries, so that the yes
// is also the local-only grant; null on a GitHub remote or with no remote. The planner puts it in the question as written.
export function localOnlyAsk(repo, name, defaultRef = null, remote = 'origin') {
  const url = git(repo, ['remote', 'get-url', remote], {soft: true})?.trim();
  if (!url || !notGitHub(repo, remote)) return null;
  const def = String(defaultRef ?? '').replace(/^refs\/(?:heads|remotes\/[^/]+)\//, '') || 'default';
  return {url, sentence: `A yes also grants a local-only integration: change/${name} is merged into the local ${def} branch and nothing is pushed, since remote ${remote} (${url}) is not a GitHub repository.`};
}
// The start's block (owner-acceptance; D1): reads only.
export function completeBlock({repo, wt, name, ad, defaultRef = null, env = process.env}) {
  const out = [`delivery review: change ledger entry ${ad.review.number} (review.delivery, route delivery passed) at the delivery commit ${short(ad.delivery)}${ad.archived ? `; the change is archived at ${ad.folder}/ (recovery.archived-change)` : ''}`];
  const entries = (() => { try { return parseRecord(readAt(repo, ad.tip, `${ad.folder}/ledger.md`) ?? '').entries; } catch { return []; } })();
  const oe = sectionLines(body(ad.review.entry), 'Outcome evidenced').concat(String(get(ad.review.entry, 'outcome-evidenced') ?? '').split('\n')).join('\n');
  const refs = [...new Set([...String(get(ad.review.entry, 'of') ?? '').matchAll(/\b(\d+)\b/g)].map(m => Number(m[1])))];
  out.push('evidence per done item (the entries the review names in `of`):', ...(refs.length ? refs.map(n => { const e = entries.find(x => Number(numberOf(x)) === n); return e ? `- entry ${n} (${get(e, 'kind')}, task ${get(e, 'task') ?? 'none'}): ${get(e, 'summary') ?? ''}` : `- entry ${n}: not found in the ledger`; }) : ['- none named']), ...(oe.trim() ? [`outcome evidenced: ${oe.trim()}`] : []));
  let chain = null; try { chain = chainRead(repo, `change ${name}`, {...(defaultRef ? {defaultRef} : {}), at: ad.delivery}); } catch { /* reported below */ }
  const intent = chain?.idea?.intent?.body ?? '';
  out.push(`the intent's done items (Definition of done):`, sectionLines(intent, 'Definition of done').join('\n').trim() || 'none found in the intent',
    `the intent's success measures:`, (sectionLines(intent, 'Success measures').join('\n').trim() || sectionLines(intent, 'Measures of success').join('\n').trim()) || 'none found in the intent');
  // the helpers run in process (the same libraries as their commands), so the start costs no extra processes
  const opts = defaultRef ? {defaultRef} : {}, safe = f => { try { return f(); } catch (e) { return `could not be read: ${e.message.split('\n')[0]}`; } };
  out.push(`ledger-query acceptance:\n${safe(() => renderResult(ledgerQuery(repo, 'acceptance', {target: `change ${name}`, ...opts})))}`);
  out.push(`project-context (the publication policy says what a yes sets going):\n${safe(() => renderContext(projectContext(repo, {env})))}`);
  const lo = safe(() => localOnlyAsk(repo, name, defaultRef));
  if (lo && typeof lo === 'object') out.push(`local-only grant: remote origin (${lo.url}) is not a GitHub repository. Put this sentence in the acceptance question as written: "${lo.sentence}" On the yes, the acceptance entry records local-only-grant: asked; the archived route then takes the grant from that entry's Approval section: the owner's words, in quotes.`);
  for (const [flag, what, rec] of [['--origin', 'the follow-ups the change raised', 'recommendation: confirm each for its target or drop it, in one question'],
    ['--for', 'the open follow-ups for the change', 'recommendation: drop each in the owner\'s words, point it at another target, or answer "not accepted"'],
    ['--orphaned', 'the orphaned follow-ups', 'recommendation: drop each, or point it at a target that will take it']])
    out.push(`${what} (osgk follow-up list ${flag}${flag === '--orphaned' ? '' : ` "change ${name}"`}), ${rec}:\n${safe(() => renderList(listFollowUps({repo, filters: {[flag.slice(2)]: flag === '--orphaned' ? true : `change ${name}`}, opts})))}`);
  const idea = String(get(ad.origin, 'idea') ?? '').trim();
  if (idea) { const s = safe(() => renderSequence(sequenceStatus(repo, {idea, ...opts}))); if (!/no sequence|not a sequence/i.test(s)) out.push(`sequence-status (idea ${idea}):\n${s}`); }
  out.push(cleanupLine(repo, name, env));
  return out.join('\n');
}
