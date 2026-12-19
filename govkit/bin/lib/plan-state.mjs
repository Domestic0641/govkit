// Read-only plan state and approval/review helpers shared by action, completion, delivery, hand and record commands.
import {footEntry} from './foot.mjs';
import {commitOf, git, branchTip, readAt, listAt} from './git-store.mjs';
import {defaultOrHead, defaultDiverged, defaultPair, itemBlobs, readItem, staleOf, deliveredIds, kitTextOf, planText, resolveDraftIn, today, sessionOf, shortRef, capabilityNames, holdsFor, parseItemsTrailer, baselineOfItems} from './inputs.mjs';
import {NAME, CHANGE_PREFIX, RECORDS_BRANCH, changeFile, planLedger, itemFile} from './paths.mjs';
import {resolveArtifactAt, isChangeFormat, artifactPathFor} from './change-artifact.mjs';
import {hashSections, hashLegacyIntent, hashLegacyPlanMeaning} from './section-hash.mjs';
import {parseLedger, answerOf} from './records-core.mjs';
import {newEntry, withoutInstructions} from './records.mjs';
import {readRecord} from './store.mjs';
import {parsePlan, follows, phaseOneRatingsOf, approvedOf, withoutLevel, lineDiff, orderOf, intentShown, revisedShown, planShown, planLevel, isPlanFormat, criteriaOf} from './plan.mjs';
import {refuse, NOTHING_WRITTEN, NOTHING_COMMITTED} from './refusal.mjs';
import {hv, collapse, setHeader, firstLine} from './target-core.mjs';
import {targetOf, shortOf, hasBranch, stageOf, changeFolder, checkout, draftDir, readStart, sha1} from './target.mjs';
import {specItem, comesNextOf, lookOfPlan, ITEM_YES, DONE_IN_PLACE, reviewedPlanRefusal, freshPlanDecision as freshPlanDecisionCore, holdsToDraft, draftHolds, inPlaceOf, nextDecision, followsOf, ratedPlan, changedParts} from './action-core.mjs';
import {confirmRows, requirementChanges} from './complete-core.mjs';
import {followUpsOf} from './follow-up.mjs';
import {resolveProfiles} from './models.mjs';
import {isKitText, isKitTextFolder, proofSizes, wordsOf, projectedLimits, changed as limitsChanged, changesText} from './text-size.mjs';
import {partitionLimitChanges} from './limit-warnings-core.mjs';
import {purposeField} from './items.mjs';
import {holdFromText} from './level-core.mjs';
import {readConfig, ConfigError} from './config.mjs';

const sha = commitOf;
export const artifactAt = (repo, ref, name) => resolveArtifactAt((r, path) => readAt(repo, r, path), ref, name);
export const planAtRef = (repo, ref, name) => artifactAt(repo, ref, name)?.text ?? null;

// The decision on whether a plan review needs a fresh reviewer: gathers the ledger, the current plan and the replaced share when
// given a repository, then delegates to the pure core decision.
export function freshPlanDecision({repo = null, t = null, action = 'plan-review', es: esIn = null, yes = true, nowText: nowIn = null, rc = undefined, replaced: replacedIn = undefined, first: firstIn = undefined, revised: revisedIn = undefined} = {}) {
  let es = esIn;
  if (es === null && repo && t) { try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { es = []; } }
  let replaced = replacedIn, meaningChanged = false;
  const prior = (es ?? []).findLastIndex(e => hv(e, 'kind') === action);
  const nowText = nowIn !== null ? nowIn : repo && t ? planAtRef(repo, 'HEAD', t.name) : null;
  if (prior >= 0 && repo && t) {
    const base = hv(es[prior], 'base');
    const was = base && commitOf(repo, base) !== null ? approvedOf(planAtRef(repo, base, t.name) ?? '') : null;
    const now = was === null || nowText === null ? null : approvedOf(nowText);
    if (was !== null && now !== null) {
      meaningChanged = was !== now;
      if (replaced === undefined) { const d = lineDiff(was, now); replaced = d.changed * 2 > d.length; }
    }
  }
  return {...freshPlanDecisionCore({action, es, yes, rc, replaced: replaced ?? false, level: nowText === null ? undefined : planLevel(nowText), meaningChanged, first: firstIn, revised: revisedIn, sourced: Boolean(repo || t)}), meaningChanged};
}

// How a revised Meaning is checked after the owner's yes, said to the owner in plain words with the planner's reason and the word that changes it.
// `more`: {inPlace, actions}: the mark of work done in place and the actions needing a yes that are known, for the ask of simple work.
// `followUps`: the follow-ups the drafted items explicitly take up, for the one Phase 1 ask.
export function intentSpec(repo, intent, raw, firstLook, planner = '', more = {}) {
  const parsed = Object.fromEntries(intent.items.map(x => [x.id, x.item.parsed]));
  const rawById = Object.fromEntries(intent.items.map(x => [x.id, x.text]));
  return {items: orderOf(parsed).map(id => {
      const item = specItem(id, parsed[id]);
      const prevRaw = readRecord(repo, itemFile(id)), prevParsed = prevRaw ? readItem(prevRaw)?.parsed : null;
      if (!prevParsed) return item;
      const prevIds = new Set(takeUpLinks(prevRaw).filter(l => !l.answered).map(l => l.id));
      const followUpsAdded = takeUpLinks(rawById[id] ?? '').some(l => !l.answered && !prevIds.has(l.id));
      return {...item, prior: specItem(id, prevParsed), followUpsAdded};
    }),
    newCapabilities: intent.purposes.map(p => ({name: p.capability, whatItIs: purposeField(p.text, 'What it is')})), existing: capabilityNames(repo), next: raw ? comesNextOf(raw) : '', followUps: followUpsSpec(repo, intent), ...(firstLook ? {phaseOneRatings: firstLook} : {}), ...(planner ? {planner} : {}), ...more};
}
// The capabilities the intent's items and purposes draft.
export const intentCaps = intent => new Set([...intent.purposes.map(p => p.capability), ...intent.items.flatMap(x => x.item.parsed.capabilities.map(c => c.name))]);
// The follow-ups the drafted items list under "## Follow-ups taken up": only these explicit take-ups reach the Phase 1 ask.
const followUpsSpec = (repo, intent) => ({takeUps: takeUpList(repo, intent.items.map(x => ({id: x.id, raw: x.text})))});
// The unanswered take-ups of items: [{id, item, followUp}], with the follow-up record when it is found.
// For an item that already exists on records, only newly added take-ups are shown so unchanged links are not repeated.
function takeUpList(repo, items) {
  const found = new Map(followUpsOf(repo).map(f => [f.id, f]));
  return items.flatMap(({id, raw}) => {
    const prevRaw = readRecord(repo, itemFile(id));
    const prevIds = prevRaw ? new Set(takeUpLinks(prevRaw).filter(l => !l.answered).map(l => l.id)) : new Set();
    return takeUpLinks(raw).filter(l => !l.answered && !prevIds.has(l.id)).map(l => ({id: l.id, item: id, followUp: found.get(l.id) ?? null}));
  });
}
// The spec of the items a plan names, for the ask of simple work: the drafts of this intent, else the items already recorded.
function planSpec(repo, intent, plan) {
  if (intent.items.length) return intentSpec(repo, intent, '', null);
  return {items: plan.items.map(id => NAME.test(id) ? readItem(readRecord(repo, itemFile(id)))?.parsed : null).map((p, i) => p ? specItem(plan.items[i], p) : null).filter(Boolean), newCapabilities: [], existing: capabilityNames(repo), next: ''};
}
// The one ask of simple work where its plan is at hand: the ask about what is wanted (the item whole, the ratings, the actions the plan names, the way), with no parts and no tasks.
// The ratings are the first look's; a plan with no first look kept gives its own.
const simpleAsk = (repo, intent, plan, {firstLook, inPlace} = {}) => intentShown({...planSpec(repo, intent, plan), firstLook: firstLook ?? lookOfPlan(plan), way: follows({...plan, inPlace: Boolean(inPlace ?? plan.ratings?.path?.inPlace)}).way, actions: plan.actions});

// The project's govkit.yaml at the default ref; a malformed file refuses the call.
// In a clone, the local and the remote default branch must not have each moved on: a change opened or merged then would
// rest on one and miss the other.
export function checkDiverged(repo, tail) {
  const d = defaultDiverged(repo);
  if (d) throw refuse('default-diverged', 'owner-action', `the local ${d.name} and ${d.remoteName} have each moved on; bring them together (git pull, or publish ${d.name}), then run it again.`, tail);
}
export function configOf(repo, tail) {
  try { return readConfig(repo, defaultOrHead(repo)); }
  catch (e) { if (e instanceof ConfigError) throw refuse('bad-config', 'stop', `${e.message}; correct it on the default branch.`, tail); throw e; }
}

// ---- trailers
const TRAILER = /^Govkit-(Action|Route|Target|To|Session|Items|Item-Drafts|Meaning-Unchanged|Plan-Format|Continuation|Planner-Hand): (.*)$/;
// The trailers of the newest commit reachable from `ref` whose message matches `grep` and that `wanted` accepts, or null.
// With `oldest`, the oldest such commit.
export function trailersWhere(repo, ref, grep, wanted, oldest = false) {
  const out = git(repo, ['log', '--topo-order', ...(oldest ? ['--reverse'] : []), '--format=%H%x1f%B%x1e', `--grep=${grep}`, ref], {soft: true});
  if (!out) return null;
  for (const piece of out.split('\x1e')) {
    const at = piece.indexOf('\x1f');
    if (at < 0) continue;
    const t = {commit: piece.slice(0, at).replace(/^\s+/, '')};
    for (const l of piece.slice(at + 1).split('\n')) { const m = TRAILER.exec(l); if (m) t[m[1].toLowerCase()] = m[2]; }
    if (wanted(t)) return t;
  }
  return null;
}
export const trailersOf = (repo, ref, target) => trailersWhere(repo, ref, '^Govkit-Target: ', t => t.target === target);
// The plan as it stood when its review passed: the plan artifact at the newest commit on the change's branch that carries
// Govkit-Action: plan-review, Govkit-Route: passed and this target; when none passed, the oldest `corrected` commit (tasks corrected after a
// review's findings, the Meaning unchanged, no second review). Execute, delivery review and completion all rest on it, so each refuses, at start
// and at every route, when the plan at HEAD or in the worktree is not the plan as it stands now (see `standingPlan`); git compares them, not bytes.
export const refOf = t => `refs/heads/${CHANGE_PREFIX}${t.name}`;
const correctedAt = (repo, t, oldest, includeDelivery = true) => trailersWhere(repo, refOf(t), '^Govkit-Action: planning$', c => c.action === 'planning' && (c.route === 'corrected' || (includeDelivery && c.route === 'delivery corrected')) && c.target === t.label, oldest);
// On the simple path nothing is reviewed: the `plan written` commit stands for the reviewed plan, while the plan on the branch skips review; as soon as
// it does not (a rating was raised), a passed plan review is needed.
const skipsReviewOnBranch = (repo, t) => followsOf(planAtRef(repo, refOf(t), t.name))?.path === 'simple';
export function reviewedPlan(repo, t) {
  return trailersWhere(repo, refOf(t), '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.route === 'passed' && c.target === t.label) ?? correctedAt(repo, t, true, false)
    ?? (skipsReviewOnBranch(repo, t) ? writtenPlan(repo, t) : null);
}
// The commit whose plan is the plan now: the newest `corrected` after the review that passed, else that review.
export const standingPlan = (repo, t) => {
  const reviewed = reviewedPlan(repo, t), corrected = reviewed ? correctedAt(repo, t, false) : null;
  return corrected && git(repo, ['merge-base', '--is-ancestor', reviewed.commit, corrected.commit], {soft: true}) !== null ? corrected : reviewed;
};
// The review passed on what the plan was then and on each of its items as the records branch held it (Govkit-Items). A plan
// written again after it, or an item that reads otherwise now, needs a new review.
export const writtenPlan = (repo, t) => trailersWhere(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, '^Govkit-Action: planning$', c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label);
export const writtenFirst = (repo, t) => trailersWhere(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, '^Govkit-Action: planning$', c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label, true);
// The task format a plan was first written in, from the kit-written commit that first wrote it: a plan whose first write carries no
// record is a plan from before the format, whatever labels its tasks hold. Null when that write is not on the branch.
export const planFormatOf = (repo, t) => {
  const format = writtenFirst(repo, t)?.['plan-format'] ?? null;
  return isPlanFormat(format) ? format : null;
};
export function itemsMoved(repo, reviewed, ids, blobs = itemBlobs(repo, ids)) {
  const then = parseItemsTrailer(reviewed.items);
  if (!then) return ids.length ? `the review (${shortOf(repo, reviewed.commit)}) recorded no version of the plan's items` : null;
  const moved = blobs.filter(([id, b]) => then.get(id) !== b).map(([id]) => id);
  return moved.length ? `the item${moved.length > 1 ? 's' : ''} ${moved.join(', ')} changed on the ${RECORDS_BRANCH} branch since the plan's review passed (${shortOf(repo, reviewed.commit)})` : null;
}
// Items of the reviewed plan that changed since its review and are now dropped on the records branch: the refusal names
// the drop and the owner's words (its note), not a bare change.
export function itemsDropped(repo, reviewed, ids, blobs = itemBlobs(repo, ids)) {
  const then = parseItemsTrailer(reviewed.items), tip = branchTip(repo, RECORDS_BRANCH).tip;
  if (!then || !tip) return [];
  return blobs.filter(([id, b]) => then.get(id) !== b).flatMap(([id]) => {
    const it = NAME.test(id) ? readItem(readAt(repo, tip, itemFile(id))) : null;
    return it?.status === 'dropped' ? [`the item ${id} was dropped${it.note ? ` (${it.note})` : ''}`] : [];
  });
}
// A raise of openness to middle or high after a plan review passed needs the plan checked again: a later passed review whose entry answers the two openness
// questions and cites a research entry. Null when none is due, else the reason. A raise before any review passed belongs to the first review, not to this.
const OPENNESS_QUESTIONS = ['Is the research enough to judge the approach?', 'Is there a better way the plan did not list?'];
export function recheckDue(repo, t) {
  const log = git(repo, ['log', '--topo-order', '--format=%H%x1f%B%x1e', '--grep=^Govkit-Level: ', refOf(t)], {soft: true}) ?? '';
  let raise = null;
  for (const piece of log.split('\x1e')) {
    const at = piece.indexOf('\x1f'); if (at < 0) continue;
    const head = /^Govkit-Level: (.*?)(?: · |$)/m.exec(piece.slice(at + 1))?.[1] ?? '';
    if (/\bopenness (middle|high)\b/.test(head)) { raise = piece.slice(0, at).replace(/^\s+/, ''); break; }
  }
  if (!raise) return null;
  const passed = trailersWhere(repo, refOf(t), '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.route === 'passed' && c.target === t.label);
  if (!passed || !trailersWhere(repo, raise, '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.route === 'passed' && c.target === t.label)) return null;
  const why = `the openness was raised (${shortOf(repo, raise)}) after a plan review passed, so the plan is checked again, and the check answers "${OPENNESS_QUESTIONS[0]}" and "${OPENNESS_QUESTIONS[1]}" and cites a research entry as #<n>`;
  if (passed.commit === raise || git(repo, ['merge-base', '--is-ancestor', raise, passed.commit], {soft: true}) === null) return why;
  const entriesAt = ref => { try { return parseLedger(readAt(repo, ref, planLedger(t.name)) ?? '').entries; } catch { return []; } };
  // The entries written since the raise: any plan review among them that answers both questions and cites a research entry is the re-check.
  const since = entriesAt(passed.commit).slice(entriesAt(raise).length).filter(x => hv(x, 'kind') === 'plan-review');
  const sec = (e, title) => { const m = new RegExp(`^## ${title.replace(/[?]/g, '\\?')}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(e.body ?? ''); return m ? m[1].split('\n').filter(l => l.trim() && !l.startsWith('>')).join('\n') : ''; };
  return since.some(e => OPENNESS_QUESTIONS.every(q => sec(e, q)) && /#\d+/.test(sec(e, OPENNESS_QUESTIONS[0]))) ? null : why;
}
// The approvals in the plan's ledger at `ref`: [] when none. One with `approved: what is wanted` is the yes to the item of simple work, not an approval of the plan.
export const approvalsAt = (repo, t, ref = 'HEAD') => { try { return parseLedger(readAt(repo, ref, planLedger(t.name)) ?? '').entries.filter(e => hv(e, 'kind') === 'approval'); } catch { return []; } };
// Simple work raised off its path after its plan was recorded: the ledger holds only the yes to what is wanted, so the plan itself was never put to the owner.
export const onlyItemYes = (repo, t, ref = 'HEAD') => { const a = approvalsAt(repo, t, ref); return a.length > 0 && a.every(e => hv(e, 'approved') === ITEM_YES); };
// A plan off the simple path that the owner has not approved: its ledger holds no approval of it (none at all, as for a plan reviewed before the ask, or only the yes to
// what is wanted, as for simple work raised off its path). "Reviewed, not yet approved" is read from this and a passed review, not from a mark of its own.
// A branch whose ledger cannot be read (made by hand, or by the old kit) is not read as unapproved.
// `noPlanApproval`: the ledger alone, whatever the plan's ratings say now (a rating lowered by hand does not make a plan approved).
export const noPlanApproval = (repo, t, ref = 'HEAD') => readAt(repo, ref, planLedger(t.name)) != null && approvalsAt(repo, t, ref).every(e => hv(e, 'approved') === ITEM_YES);
export const planUnapproved = (repo, t, ref = 'HEAD') => !skipsReviewOnBranch(repo, t) && noPlanApproval(repo, t, ref);
// The route that records the owner's yes to a plan reviewed before they were asked, and the `approved:` of its approval entry.
// What `next` says of a reviewed plan the owner has not approved.
const unapprovedWhy = (repo, t, via) => onlyItemYes(repo, t)
  ? `${via} The work left the simple path and its plan was reviewed; the owner's yes to what is wanted is not an approval of the plan, so the reviewed plan is put to the owner next (planning), before more is built: ${planYesLine(t)}.`
  : `${via} The plan was reviewed before the owner was asked, and they have not approved it yet, so the reviewed plan is put to the owner next (planning), before anything is built: ${planYesLine(t)}.`;
// Why nothing is built yet, for a plan the owner has not approved: the refusals and `next` say it.
const notApprovedWhy = (repo, t) => onlyItemYes(repo, t)
  ? `the work left the simple path after its plan was recorded, and the owner's yes to what is wanted is not an approval of the plan`
  : `the plan was written and reviewed before the owner was asked, and they have not approved it yet`;
// The decision core of `checkReviewedPlan` over plain facts: every refusal in the same order and wording, with no repository read.
// `forAsk`: checked for the ask on the reviewed plan (the route plan approved), which is what records the approval, so its absence is not refused.
export function checkReviewedPlan(repo, t, tail, {forAsk = false, forDeliveryCorrected = false} = {}) {
  const reviewed = reviewedPlan(repo, t);
  const wasSimple = !reviewed && (w => !!w && followsOf(planAtRef(repo, w.commit, t.name))?.path === 'simple')(writtenPlan(repo, t));
  if (!reviewed) reviewedPlanRefusal({t, tail, forAsk, reviewed: null, wasSimple});
  const again = recheckDue(repo, t);
  const unapproved = !forAsk && planUnapproved(repo, t), itemYes = unapproved ? onlyItemYes(repo, t) : false;
  reviewedPlanRefusal({t, tail, forAsk, reviewed, wasSimple, again, unapproved, itemYes});
  const written = writtenPlan(repo, t), stands = standingPlan(repo, t);
  const writtenAfterReview = !!written && git(repo, ['merge-base', '--is-ancestor', written.commit, reviewed.commit], {soft: true}) === null;
  const planned = parsePlan(planAtRef(repo, reviewed.commit, t.name) ?? '').items;
  const approvedItems = trailersWhere(repo, refOf(t), '^Govkit-Route: plan approved$', c => c.target === t.label && c.items);
  const itemsAt = approvedItems && git(repo, ['merge-base', '--is-ancestor', reviewed.commit, approvedItems.commit], {soft: true}) !== null ? approvedItems : reviewed;
  const dropped = itemsDropped(repo, itemsAt, planned), moved = itemsMoved(repo, itemsAt, planned);
  // The owner may change the level at any stop (govkit level): the Review and Why lines are not part of what the review passed.
  const thenText = planAtRef(repo, stands.commit, t.name), headText = planAtRef(repo, 'HEAD', t.name), wtText = planText(repo, t.name);
  const samePlanSections = (a, b, {allowAppendedTasks = false} = {}) => {
    if (a == null || b == null) return false;
    if (isChangeFormat(a) && isChangeFormat(b)) {
      const ha = hashSections(withoutLevel(a)), hb = hashSections(withoutLevel(b));
      return ha.intent === hb.intent && ha.plan.meaning === hb.plan.meaning && ha.plan.exceptions === hb.plan.exceptions && (allowAppendedTasks || ha.plan.tasks === hb.plan.tasks);
    }
    return allowAppendedTasks || withoutLevel(a) === withoutLevel(b);
  };
  const planChanged = forDeliveryCorrected
    ? (!samePlanSections(thenText, headText, {allowAppendedTasks: true}) || !samePlanSections(thenText, wtText, {allowAppendedTasks: true}) || (isChangeFormat(headText) && isChangeFormat(wtText) && withoutLevel(headText) !== withoutLevel(wtText)))
    : (!samePlanSections(thenText, headText) || !samePlanSections(thenText, wtText));
  const inPlanning = readStart(draftDir(repo, t))?.action === 'planning';
  reviewedPlanRefusal({t, tail, forAsk, reviewed, wasSimple, again, unapproved, itemYes, written, writtenAfterReview, dropped, moved, planChanged, inPlanning,
    writtenShort: written ? shortOf(repo, written.commit) : '', reviewedShort: shortOf(repo, reviewed.commit), standsShort: shortOf(repo, stands.commit),
    rel: artifactAt(repo, 'HEAD', t.name)?.path ?? artifactPathFor(t.name, {isChange: false})});
}

// ---- actions and stages

// ---- what is next
// The next-step decision from plain stage, route and check facts; `nextOf` gathers them from the repository.
export function nextOf(ctx, doc, t) {
  const {repo} = ctx, stage = stageOf(repo, t);
  if (stage === 'meaning') {
    const rb = branchTip(repo, RECORDS_BRANCH), rec = rb.ref ? trailersOf(repo, rb.ref, t.label) : null;
    // Work done in place: the owner's yes made its place, and the session that took it makes the edit and closes it by its route.
    const st = readStart(draftDir(repo, t, stage)), inPlace = st?.target === t.label && inPlaceOf(st) && !!st.itemYes?.words;
    return nextDecision({doc, t, stage, rec, inPlace, folder: changeFolder(repo, t.name)});
  }
  if (stage === 'open') {
    const last = trailersOf(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, t.label);
    if (!last) return nextDecision({doc, t, stage, last: null});
    const rt = {name: t.name, label: t.label}, checked = ['execute', 'delivery-review', 'completion'].includes(last.to);
    const reviewed = checked || last.to === 'planning' ? Boolean(reviewedPlan(repo, rt)) : false;
    const again = checked && reviewed ? recheckDue(repo, rt) : '';
    const unapproved = ((checked && reviewed && !again) || (last.to === 'planning' && reviewed)) ? planUnapproved(repo, rt) : false;
    const itemYes = unapproved ? onlyItemYes(repo, rt) : false, held = last.to === 'execute' ? holdOf(repo, t) : null;
    return nextDecision({doc, t, stage, last, reviewed, again, unapproved, itemYes, held});
  }
  // A plan that ended left its route commits on the default branch; before `open`, its routes are on the records branch.
  let ref = null; try { ref = defaultRef(repo); } catch { /* unknown: use HEAD */ }
  const last = trailersOf(repo, ref ?? 'HEAD', t.label);
  if (!last) {
    const rb = branchTip(repo, RECORDS_BRANCH), rec = rb.ref ? trailersOf(repo, rb.ref, t.label) : null;
    // Work done in place whose yes was recorded on a route that holds it: the mark stands, and the edit is next, with no second ask.
    const st = readStart(draftDir(repo, t, 'intent')), heldMark = st?.target === t.label && inPlaceOf(st) && !!st.itemYes?.words ? {words: st.itemYes.words, items: st.items} : null;
    return nextDecision({doc, t, stage: 'intent', rec, heldMark});
  }
  return nextDecision({doc, t, stage, last});
}
// The default branch's local name (as integrate.mjs takes it).
export function defaultName(repo) {
  let name = defaultOrHead(repo).replace(/^refs\/heads\//, '');
  for (const r of (git(repo, ['remote'], {soft: true}) ?? '').split('\n').filter(Boolean))
    if (name.startsWith(`${r}/`) && sha(repo, `refs/heads/${name.slice(r.length + 1)}`)) name = name.slice(r.length + 1);
  return name;
}

// ---- the requirement changes of a plan's items (docs/completion.md)
// The plan's items as they are on the records branch, and why one cannot be delivered: missing, not wanted, delivered by
// another plan, or stale (a requirement it changes or removes no longer reads as it did when the item was approved).
// `blobs`: each item's blob id at the records tip the items were read at (compared with what the plan's review saw).
export function planItems(repo, ids, ref) {
  const items = {}, notWanted = [], stale = [], delivered = deliveredIds(repo, ref), tip = branchTip(repo, RECORDS_BRANCH).tip;
  const blobs = itemBlobs(repo, ids, tip);
  for (const id of ids) {
    const it = NAME.test(id) && tip ? readItem(readAt(repo, tip, itemFile(id))) : null;
    if (!it) { notWanted.push(`the item ${id} is not on the ${RECORDS_BRANCH} branch`); continue; }
    items[id] = it;
    if (it.status !== 'wanted') { notWanted.push(`the item ${id} is ${it.status || 'without a status'}${it.note ? ` (${it.note})` : ''}`); continue; }
    if (delivered.includes(id)) { notWanted.push(`the item ${id} was delivered by another plan`); continue; }
    const why = staleOf(repo, it, ref);
    if (why.length) stale.push(`the item ${id} is stale: ${why.join('; ')}`);
  }
  // Carry the criteria computed against each item's stored base on its parsed text, so completion reports the original
  // scenario identity and text (removed and changed scenarios included) instead of recomputing from the proposed text alone.
  const baseline = baselineOfItems(repo, Object.fromEntries(ids.map(id => [id, items[id]]).filter(([, it]) => it)));
  for (const id of ids) {
    const parsed = items[id]?.parsed;
    if (!parsed) continue;
    Object.defineProperty(parsed, '__criteria', {value: criteriaOf({[id]: parsed}, [id], baseline).filter(c => c.authored), enumerable: false, configurable: true});
  }
  return {items, notWanted, stale, blobs};
}
// The plan's scenario rows with who confirms each ({key, also, by, text}), for the plan at HEAD.
export function scenarioRows(ctx, t) {
  const {repo} = ctx, plan = parsePlan(planAtRef(repo, 'HEAD', t.name) ?? '');
  return confirmRows(planItems(repo, plan.items, defaultOrHead(repo)).items, plan);
}

// ---- the route accepted, when the merge is already on the default branch
// Read-only receipt predicate: the accepted completion commit on the default branch for a plan (by name or target), or null.
export function acceptedCompletionOf(repo, nameOrTarget, ref = null) {
  const name = typeof nameOrTarget === 'string' ? nameOrTarget : nameOrTarget?.name;
  if (!name || !NAME.test(name)) return null;
  const label = `plan ${name}`;
  const at = ref ?? (() => { const local = `refs/heads/${defaultName(repo)}`; return sha(repo, local) ? local : defaultOrHead(repo); })();
  return trailersWhere(repo, at, '^Govkit-Action: completion$', x => x.action === 'completion' && x.route === 'accepted' && x.target === label);
}
export const hasAcceptedCompletion = (repo, nameOrTarget, ref = null) => !!acceptedCompletionOf(repo, nameOrTarget, ref);

const planDraftOf = (repo, t) => { const st = stageOf(repo, t), d = draftDir(repo, t, st === 'open' ? 'intent' : st); return resolveDraftIn(d, t.name)?.text ?? null; };
export function holdsOfDraft(repo, t, file, making = false) {
  const open = stageOf(repo, t) === 'open', started = readStart(draftDir(repo, t)), now = open ? holdsFor(repo, t.name) : holdsToDraft(planDraftOf(repo, t), phaseOneRatingsOf(started), kitTextOf(repo));
  return draftHolds({open, started, file, making, now});
}

// The reasons given with `--unchanged` by the `plan written` commits on the branch since the last plan-review route, oldest first.
// With `all`, those on every commit of the change (what completion shows the owner).
export function unchangedReasons(repo, t, all = false) {
  const branch = `refs/heads/${CHANGE_PREFIX}${t.name}`, last = all ? null : trailersWhere(repo, branch, '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.target === t.label);
  const out = git(repo, ['log', '--reverse', '--format=%B%x1e', '--grep=^Govkit-Meaning-Unchanged: ', ...(last ? [`${last.commit}..${branch}`] : [branch])], {soft: true}) ?? '';
  return out.split('\x1e').flatMap(piece => {
    const lines = piece.split('\n'), m = {};
    for (const l of lines) { const x = TRAILER.exec(l); if (x) m[x[1].toLowerCase()] = x[2]; }
    return m.action === 'planning' && m.route === 'plan written' && m.target === t.label && m['meaning-unchanged'] ? [m['meaning-unchanged']] : [];
  });
}
// A plan's approval entry as the route completes it: `approved`, the summary line and the sections the command knows are written here,
// "Shown to the owner" among them, from the plan (what the owner approves is the plan's own text, never a second summary). The agent writes
// only, for a revised meaning, the `re-check` line and the finding behind "What changed", which are kept; the command writes the rest of it.
// `byItem`: simple work recorded under the owner's yes to what is wanted (`approved:` ITEM_YES). The entry says so, shows the ask as it was put to them,
// and claims no approval of the plan or its Meaning, which they did not see.
// `reviewed`: the owner's yes to a plan reviewed before the ask (the route plan approved): a first approval of the plan, showing `reviewed.shown`, the ask as it was put.
export function fillApproval(ctx, raw, {t, d, text, intent, started = null, byItem = false, reviewed = null}) {
  const projected = byItem ? null : projectedLimitsOf(ctx.repo, parsePlan(text));
  const {repo, kitRoot} = ctx, revised = !reviewed && hasApproval(repo, t), e = parseLedger(raw).entries[0], rc = hv(e, 're-check');
  const cleanAuthority = hv(e, 'authority').replace(/\s*\[to:[^\]]*\]/gi, '').trim();
  if (cleanAuthority !== hv(e, 'authority')) raw = setHeader(raw, 'authority', cleanAuthority);
  raw = setHeader(raw, 'approved', byItem ? ITEM_YES : revised ? 'revised meaning' : 'meaning');
  const firstRecheck = reviewed && /^in context: \S.*$/.test(rc ?? '') && freshPlanDecision({repo, t, nowText: text}).meaningChanged;
  if (!revised && !firstRecheck) { const l = raw.split('\n'), end = l.indexOf(''); raw = [...l.slice(0, end).filter(x => !x.startsWith('re-check:')), ...l.slice(end)].join('\n'); }
  if (revised && !/^(in context: \S.*|fresh reviewer(: \S.*)?)$/.test(rc)) throw refuse('draft-invalid', 'retry-safe', `${d.file}: a revised meaning needs its "re-check:" line: "in context: <which findings the revision answers>" (the default), or "fresh reviewer: <why: over half the meaning is replaced, or the revision goes beyond what the findings asked>". The owner is shown it and may change it with a word.`);
  let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  if (revised) {
    const decision = freshPlanDecision({repo, t, action: 'plan-review', es, yes: ratedPlan(text) || planLevel(text) !== 'check', nowText: text, rc});
    if (decision.fresh && !decision.freshLine) throw refuse('draft-invalid', 'retry-safe', `${d.file}: the re-check line says "in context", but ${decision.reason}; the plan review needs a fresh reviewer, so write "re-check: fresh reviewer: <why>".`);
  }
  const plan = parsePlan(text);
  const taken = takeUpList(repo, plan.items.map(id => ({id, raw: NAME.test(id) ? readRecord(repo, itemFile(id)) ?? '' : ''})));
  const rel = artifactPathFor(t.name, {isChange: isChangeFormat(text)});
  const hashes = isChangeFormat(text) ? hashSections(text) : null;
  const approvedBody = hashes
    ? (byItem
        ? [`items: ${plan.items.join(', ')}`, `intent: ${hashes.intent}`, `ratings: ${hashes.ratings}`].join('\n')
        : reviewed
          ? [`artifact: ${rel} @ ${reviewed.at}`, `intent: ${hashes.intent}`, `ratings: ${hashes.ratings}`, `plan.meaning: ${hashes.plan.meaning}`, `plan.exceptions: ${hashes.plan.exceptions}`, `plan.tasks: ${hashes.plan.tasks}`].join('\n')
          : [`artifact: ${rel}`, `intent: ${hashes.intent}`, `ratings: ${hashes.ratings}`, `plan.meaning: ${hashes.plan.meaning}`, `plan.exceptions: ${hashes.plan.exceptions}`].join('\n'))
    : (byItem
        ? `items: ${plan.items.join(', ')}`
        : `artifact: ${rel}${reviewed ? ` @ ${reviewed.at}` : ''}\nfingerprint: ${sha1(approvedOf(text) ?? '').slice(0, 12)}`);
  const fills = {'Approved': [approvedBody, ...approvedLimitLines(projected)].join('\n'),
    'Follow-ups read': taken.length ? taken.map(({id, item, followUp}) => `- ${id} · ${followUp?.summary ?? 'follow-up'} (taken up by item ${item})`).join('\n') : 'none open', 'What changed': revised ? changedParts(approvedPlan(repo, t), plan) : reviewed ? 'first approval, on the plan as reviewed' : 'first approval'};
  // A plan on the simple path has no Executive summary: its summary is the title of its item.
  const titleOf = collapse(((intent?.items ?? []).find(x => plan.items.includes(x.id))?.item.parsed ?? (NAME.test(plan.items[0] ?? '') ? readItem(readRecord(repo, itemFile(plan.items[0])))?.parsed : null))?.title ?? '').slice(0, 160);
  if (hv(e, 'summary') === '') raw = setHeader(raw, 'summary', collapse(firstLine(plan.meaning['Executive summary'] ?? '').replace(/^- /, '').replace(/[<>]/g, '')).slice(0, 160) || titleOf || `the Meaning of ${t.name}`);
  const sizes = kitProofOf(repo, plan)?.sizes, slots = resolveProfiles({kitRoot, repo, env: ctx.env ?? {}});
  const shown = reviewed ? reviewed.shown : byItem ? (started?.yesItem?.shown || simpleAsk(repo, intent ?? {items: [], purposes: []}, plan, started ?? {}))
    : revised ? revisedShown(approvedPlan(repo, t) ?? '', text, {sizes, slots}) : planShown(plan, {sizes, slots});   // a simple plan put to the owner was shown the ask on a plan
  const shownWithLimits = projected && !String(shown).includes(changesText(projected)) ? `${shown}\n\n${changesText(projected)}` : shown;
  raw = raw.replace(/(^## Shown to the owner\n)([\s\S]*?)(?=\n?^## |(?![\s\S]))/m, (all, head) => `${head}${shownWithLimits}`);
  for (const [h, to] of Object.entries(fills))
    raw = raw.replace(new RegExp(`(^## ${h}\\n)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm'), (all, head, body) => answerOf(body.split('\n')) === '' ? `${head}${to}` : all);
  return raw;
}
// The exact named limit changes the plan's Kit text proof makes (text-size.mjs `projectedLimits`), or null when it makes none or the kit's list cannot be measured.
function projectedLimitsOf(repo, plan) {
  if (!kitTextOf(repo) || plan?.kitProof?.notApplicable || !plan?.kitProof?.rows?.length) return null;
  try { const c = projectedLimits(repo, defaultOrHead(repo), plan.kitProof.rows); return c && limitsChanged(c) ? c : null; } catch { return null; }
}
// The lines of an approval's Approved section that record the projected limit changes, one each, which `approvedKitGrowth` reads back.
const LIMIT_LINE = /^kit text limit: (.+?) (new|\d+) -> (\d+) bytes$/, LIMIT_GONE = 'kit text limit removed: ';
const approvedLimitLines = c => !c ? [] : [...c.raised.map(x => `kit text limit: ${x.name} ${x.from} -> ${x.to} bytes`), ...c.added.map(x => `kit text limit: ${x.name} new -> ${x.size} bytes`), ...c.removed.map(x => `${LIMIT_GONE}${x.name} ${x.limit} bytes`)];
// The kit text limit raises and additions the owner approved with the plan: {ownerWords, limits: [{name, from (null for a new line), to}]}. Only the latest
// approval entry of the plan ledger that holds the owner's words counts, and only while the Meaning it approved (its `plan.meaning` digest, or a legacy plan's `fingerprint`) is the
// plan's current one; a stale or mismatched approval gives no authority ({ownerWords: '', limits: []}). `plan`: the plan text.
export function approvedKitGrowth(repo, plan, ledgerEntries) {
  const none = {ownerWords: '', limits: []}, text = typeof plan === 'string' ? plan : plan?.text ?? '';
  const e = [...(ledgerEntries ?? [])].reverse().find(x => hv(x, 'kind') === 'approval' && hv(x, 'authority'));
  if (!e || !text) return none;
  const sec = /^## Approved\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(e.body ?? '')?.[1] ?? '';
  // A change artifact records the digest of its Meaning, a legacy plan the fingerprint of its approved Meaning.
  const recorded = isChangeFormat(text) ? /^plan\.meaning:[ \t]*(sha256:[0-9a-f]+)[ \t]*$/m.exec(sec)?.[1] : /^fingerprint:[ \t]*([0-9a-f]+)[ \t]*$/m.exec(sec)?.[1];
  if (!recorded || recorded !== (isChangeFormat(text) ? hashSections(text).plan.meaning : sha1(approvedOf(text) ?? '').slice(0, 12))) return none;
  const limits = sec.split('\n').map(l => LIMIT_LINE.exec(l.trim())).filter(Boolean).map(m => ({name: m[1], from: m[2] === 'new' ? null : Number(m[2]), to: Number(m[3])}));
  return {ownerWords: collapse(hv(e, 'authority')), limits};
}
// The merge's limit changes `lim` (text-size.mjs `changes` shape) split by what the plan's approval covers: {covered, uncovered, removed, ownerWords}. A removed line is
// never covered. `covered` and `uncovered` are `partitionLimitChanges` rows; `needsWords` says whether the owner's words are still due at completion.
export function limitCoverage(repo, plan, ledgerEntries, lim) {
  const g = approvedKitGrowth(repo, plan, ledgerEntries), p = partitionLimitChanges(lim, g.limits), removed = lim?.removed ?? [];
  return {...p, removed, ownerWords: g.ownerWords, needsWords: p.uncovered.length + removed.length > 0};
}
// A partition's rows back in the shape of `changes` (for `changeLines` and `changesText`).
export const limitsOf = rows => ({raised: rows.filter(x => x.from !== null).map(x => ({name: x.name, from: x.from, to: x.to})), added: rows.filter(x => x.from === null).map(x => ({name: x.name, size: x.to})), removed: []});

// The approval entry of work done in place: what is wanted was approved, as for simple work, with the ask as it was put (`started.itemYes`).
export function inPlaceApproval(ctx, {t, text, started, words}) {
  const {repo, kitRoot, env} = ctx;
  let raw = newEntry(kitRoot, 'plan-ledger', 'approval', {plan: t.name, action: 'planning', route: DONE_IN_PLACE, date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD')});
  raw = setHeader(raw, 'authority', words);
  raw = fillApproval(ctx, raw, {t, d: {file: '(written by the command)'}, text, intent: null, started: {...started, yesItem: started.itemYes}, byItem: true});
  raw = setHeader(setHeader(raw, 'checked', started.itemYes?.at ?? new Date().toISOString()), 'recorded', new Date().toISOString());
  return withoutInstructions(raw);
}
// The proof of kit text for a plan in a project that keeps a size list for its kit text (null in any other): what the plan check and the asks need of text-size.mjs, worked out from the plan's
// proof rows and each file's text on the default branch. Every caller that checks or shows a plan passes the same.
export function kitProofOf(repo, plan) {
  if (!kitTextOf(repo)) return null;
  const ref = defaultOrHead(repo), rows = plan?.kitProof?.rows ?? [], texts = Object.fromEntries([...new Set(rows.map(r => r.file))].map(f => [f, readAt(repo, ref, f)]));
  // The words of every kit text file on the default branch (the paths at that ref that `isKitText` calls kit text).
  const allWords = listAt(repo, ref, 'govkit').filter(isKitText).reduce((n, f) => n + wordsOf(readAt(repo, ref, f)), 0);
  return {isText: isKitText, isFolder: isKitTextFolder, sizes: proofSizes(rows, texts, allWords)};
}

// The hold of a change: {state: 'held' | 'go', words} from the newest commit on its branch with a hold trailer; null when it has none.
export function holdOf(repo, t) {
  if (!hasBranch(repo, t.name)) return null;
  const out = git(repo, ['log', '-1', '--format=%B', '--grep=^Govkit-Hold: ', `refs/heads/${CHANGE_PREFIX}${t.name}`], {soft: true}) ?? '';
  return holdFromText(out);
}

// Whether the plan's ledger already holds an approval entry at HEAD.
export const hasApproval = (repo, t) => { try { return parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries.some(e => hv(e, 'kind') === 'approval'); } catch { return false; } };

// Verify persisted ## Approved section digests against change.md text; preserves legacy whole-Intent entries (no ratings line)
// and snapshot-bound legacy plan.meaning digests when a committed git snapshot is provided.
export function verifyApprovalHashes(entryOrRaw, text, snapshotText = null) {
  const body = typeof entryOrRaw === 'string' ? (parseLedger(entryOrRaw).entries[0]?.body ?? entryOrRaw) : (entryOrRaw?.body ?? '');
  const approvedSec = /^## Approved\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(body)?.[1] ?? '';
  const readKey = k => new RegExp(`^${k.replace(/\./g, '\\.')}:[ \\t]*(sha256:[0-9a-f]+)[ \\t]*$`, 'm').exec(approvedSec)?.[1] ?? null;
  const recorded = {intent: readKey('intent'), ratings: readKey('ratings'), 'plan.meaning': readKey('plan.meaning'), 'plan.exceptions': readKey('plan.exceptions'), 'plan.tasks': readKey('plan.tasks')};
  const hashes = hashSections(text), changed = [];
  let legacy = !recorded.ratings;
  if (recorded.ratings) {
    if (recorded.intent !== hashes.intent) changed.push('intent');
    if (recorded.ratings !== hashes.ratings) changed.push('ratings');
  } else if (recorded.intent && recorded.intent !== hashes.intent && recorded.intent !== hashLegacyIntent(text)) {
    changed.push('intent');
  }
  if (recorded['plan.meaning'] && recorded['plan.meaning'] !== hashes.plan.meaning) {
    const legacyOk = typeof snapshotText === 'string'
      && recorded['plan.meaning'] === hashLegacyPlanMeaning(snapshotText)
      && hashSections(snapshotText).plan.meaning === hashes.plan.meaning;
    if (legacyOk) legacy = true;
    else changed.push('plan.meaning');
  }
  for (const [k, v] of [['plan.exceptions', hashes.plan.exceptions], ['plan.tasks', hashes.plan.tasks]]) {
    if (recorded[k] && recorded[k] !== v) changed.push(k);
  }
  return {ok: changed.length === 0, legacy, changed, recorded, current: hashes};
}

// Compare with the latest approval, or a later recorded wording-only revision of it.
export function approvedMeaning(repo, t) {
  const approval = approvalCommit(repo, t), text = planText(repo, t.name);
  if (!approval || text === null || planAtRef(repo, approval, t.name) === null) return null;
  const wording = trailersWhere(repo, `${approval}..HEAD`, '^Govkit-Meaning-Unchanged: ', c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label && c['meaning-unchanged']);
  const baseline = wording?.commit ?? approval, saved = planAtRef(repo, baseline, t.name);
  if (saved === null) return null;
  if (isChangeFormat(saved) && isChangeFormat(text)) {
    const ha = hashSections(withoutLevel(saved)), hb = hashSections(withoutLevel(text));
    return ha.intent === hb.intent && ha.plan.meaning === hb.plan.meaning && ha.plan.exceptions === hb.plan.exceptions ? baseline : null;
  }
  const then = approvedOf(saved);
  return then !== null && approvedOf(text) === then ? baseline : null;
}
// yes when a plan review (passed or findings) was routed after the newest `plan written`: the Meaning as written has been reviewed.
export const reviewedSinceWritten = (repo, t) => {
  const written = writtenPlan(repo, t), review = trailersWhere(repo, refOf(t), '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.target === t.label);
  return !!written && !!review && git(repo, ['merge-base', '--is-ancestor', written.commit, review.commit], {soft: true}) !== null;
};
// The newest `plan written` commit when a tasks-only correction may take the route `corrected`: the Meaning is as approved and has been reviewed.
export const correctable = (repo, t) => reviewedSinceWritten(repo, t) ? approvedMeaning(repo, t) : null;
// The plan as it was in the commit that added the newest approval entry to the plan's ledger, or null.
export function approvalCommit(repo, t) {
  const rel = planLedger(t.name), count = ref => { try { return parseLedger(readAt(repo, ref, rel) ?? '').entries.filter(e => hv(e, 'kind') === 'approval').length; } catch { return 0; } };
  return (git(repo, ['log', '--format=%H', 'HEAD', '--', rel], {soft: true}) ?? '').split('\n').filter(Boolean).find(x => count(x) > count(`${x}^`)) ?? null;
}
export function approvedPlan(repo, t) {
  const c = approvalCommit(repo, t);
  return c ? planAtRef(repo, c, t.name) : null;
}

// The same links drive both the start and the later status transitions on approval.
export function takeUpLinks(raw) {
  const section = /^## Follow-ups taken up\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(footEntry(raw)?.body ?? '')?.[1] ?? '';
  return [...section.matchAll(/^- (\S+)(.*)$/gm)].map(([, token, note]) => ({
    id: token.replace(/^`|`$/g, ''), rest: note.trim(), answered: /^\s*\(\s*answered\b/.test(note),
  }));
}
export function wantedLinks(view, id) {
  if (!NAME.test(id) || !Object.hasOwn(view.open, id)) return {error: `not a wanted item: ${id || '(empty)'}`};
  const ids = takeUpLinks(view.open[id].raw).filter(x => !x.answered).map(x => x.id);
  const bad = ids.filter(i => !NAME.test(i));
  return bad.length ? {error: `invalid follow-up: ${bad.join(', ')}`} : {ids: [...new Set(ids)]};
}
