// The action command's logic: `next`, `start`, `route` and `open`. Everything specific to an action comes from its card, so a new
// or changed card needs no code here. Each function takes {repo, cwd, env, kitRoot, ...} and returns {output, ...} or throws
// Refusal. Every call names one plan; before `open` it is at the intent stage (target.mjs).
import {randomUUID} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync, statSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {load, BLOCKED_TARGET, FINDINGS_TARGET} from './framework.mjs';
import {renderCard, templateOf, projectPlanning} from './render.mjs';
import {newEntry, entryDef, dueText, dueOf, dueBlocksOf, sharedGuidance, validateEntry, parseLedger, appendEntry, listEntries, answerOf, withoutInstructions, SEP} from './records.mjs';
import {footEntry} from './foot.mjs';
import {readRecord, commitRecords} from './store.mjs';
import {git, inCommand, readsChanged, ConflictError, branchTip, readAt, listAt, defaultRef, commitOf, codeId, inspectCallerOrigin, decideIntakeCaller} from './git-store.mjs';
import {HAND, NAME, ACTIONS, draftsDir, CHANGE_PREFIX, RECORDS_BRANCH, GOVERNANCE_LEDGER, RESEARCH_FILE, itemFile, purposeFile, planLedger, planFile, worktreeDir, requirementsFile} from './paths.mjs';
import {intakeText, standing, standingLine, standingText, readingLimitLine, choiceCovers, kitRoles, ratingsOf, UNIT_WORKFLOW, ratingWords} from './models.mjs';
import {follows, holdsOf, isDue, RATINGS, FACTORS, phaseOneRatingsOf, inPlaceEligible, realizableNames, planLevel, approvedOf, withoutLevel, lineDiff, parsePlan, checkPlan, checkPlanRefs, itemCoverageProblems, planNotes, protectedChanges, planShown, askShown, reviewedShown, intentParts, ratingLinesOf, intentShown, orderOf, meaningDraft, scenariosOf, tasksPartProblem, placeholderIn, taskSummary, PLAN_FORMAT, assignmentOf, revisedShown} from './plan.mjs';
import {findingsOf, readLedger, openLine, draftFindings, idOf, roundsSince, unexplained, touchesOf} from './finding.mjs';
import {set as setFollowUp, openFor, followUpsOf} from './follow-up.mjs';
import {isKitText, isKitTextFolder, proofSizes, wordsOf} from './text-size.mjs';
import {splitInputs, changedInputs, NAMED_INPUTS, levelText, holdsFor, itemsHoldText, kitTextOf, today, sessionOf, primaryTop, worktreeOf, defaultOrHead, shortRef, fullRef, openPlans, planText, standardsFor, inputsBlock, templatePlaceholders, projectItems, capabilityNames, itemLines, capsOfItems, staleOf, itemBlobs, readItem, itemsTrailer, parseItemsTrailer, defaultDiverged, defaultPair} from './inputs.mjs';
import {capabilitiesFromRequest} from './start-inputs.mjs';
import {didYouMean} from './suggest.mjs';
import {ensureWorkspace, renameSession, usageOf, archiveWorkspaces, archiveNotes, ownSession, resolveRole, operationsOf} from './launch.mjs';
import {hand, handStop, outFor, handedAtHead, endHands, startPlanner, plannerNotStarted, canStartPlanner, currentPlannerHands, loopLines, loopActive} from './hand.mjs';
import {engine, runLoop, recover, readLoopHands, startLoopHost, stopLoopHost, executionPolicy, executionHost, fileStore, markStarted, authorizedPaths, LOOP_MARKER, pendingQueue, loopTasks, loopQueue} from './loop.mjs';
import {completionBlocks, costBlock, finishedCompletion, accepted, publishAlways, completionEntry, requirementChanges, removeChange, retryCleanup, endLines, within, doneInPlace, acceptedCompletionOf, hasAcceptedCompletion, preflight} from './complete.mjs';
import {usageLine, resultLine} from './usage.mjs';
import {checkFor, checkCurrent, fillDelivery, initiateCheck, reviewBase, needsFresh, whoReviews, deliveredTasks, worktreeTree, filesSince, clearCheckWakeup, deliveryCorrections, currentDeliveryReview, activeDisposition, outstandingRepairs, repairFreshness, repairTasks, parseDeclaration, dispositionLine, pendingTaskList, draftEvidence} from './deliver.mjs';
import {readRun} from './verification-run.mjs';
import {heldBy, remember} from './session.mjs';
import {unsettled, slowLine, named as namesFile, timesText, timesPath} from './test-times.mjs';
import {readConfig, ConfigError} from './config.mjs';
import {Refusal, refuse, NOTHING_WRITTEN, NOTHING_COMMITTED} from './refusal.mjs';
import {sha1, firstLine, collapse, shortOf, hv, setHeader, targetOf, branchOf, hasBranch, stageOf, changeFolder, ownCommitsOf, checkout, draftDir, readStart, updateStart, pendingCommit, ensureExcluded, shownPath} from './target.mjs';
import {gate, gateRefusal, kindOfFile, submitLine, prefill, startRecords, recheckText, validateLedgerEntry, effectiveItems} from './record-cmd.mjs';
import {holdOf, heldLine} from './level.mjs';
import {DRAFT_FILE, purposeField, draftText, checkIntentDrafts, commitText, changedSince} from './items.mjs';

export {Refusal, refuse, NOTHING_WRITTEN, NOTHING_COMMITTED, sha1, hv, setHeader, targetOf, branchOf, stageOf, checkout, draftDir, readStart, updateStart, ensureExcluded};

const LEDGERS = ['governance-ledger', 'research', 'follow-ups', 'plan-ledger'];
const OPEN = /^- \[open\]/, SLOT = '<!-- slot: inputs -->';
// The owner's routes whose drafts are fingerprinted by `--check` and compared by the real route (docs/action-command.md).
// `intent approved` and `intent approved and planning` share one check.
const CHECKED_ROUTES = ['intent approved', 'intent approved and planning', 'plan written', 'accepted'];
// The header lines of an entry that the route writes, which a check does not compare (docs/action-command.md, "What `route` checks").
const ROUTE_LINES = /^(authority|date|route|checked|approved|recorded):/;
export const withoutRouteLines = text => String(text).split(SEP).map(piece => {
  const lines = piece.split('\n'), end = lines.indexOf('');
  return (end < 0 ? lines : [...lines.slice(0, end).filter(l => !ROUTE_LINES.test(l)), ...lines.slice(end)]).join('\n');
}).join(SEP);
// What a check fingerprints of a draft: its text; an approval without its route lines, a plan's with what the owner is shown of the plan (`shown()`).
export const printOf = (file, text, shown) => sha1(/\.approval\.md$/.test(file) ? withoutRouteLines(text) + (file.startsWith('plan-ledger.') ? `\n${shown()}` : '') : text);
// The "Shown to the owner" section of an entry, as written.
// It ends at the next heading of the approval templates, so a `## ` line inside the summary stays in it.
const AFTER_SHOWN = ['Actions that need a yes', 'What it serves', 'What changed', 'Follow-ups read', 'How it was worked out', 'Research relied on', 'Capabilities and overlaps', 'Why these items', 'What comes next'];
const shownOf = raw => new RegExp(`^## Shown to the owner\\n([\\s\\S]*?)(?=\\n## (?:${AFTER_SHOWN.join('|')})\\n|(?![\\s\\S]))`, 'm').exec(parseLedger(raw).entries[0].body)?.[1].trim() ?? '';
// The one enforced decision on whether a plan review needs a fresh reviewer. It reads the plan's ledger (or takes `es`),
// the plan text (or takes `nowText`), and the re-check line (or takes `rc`), and returns why `fresh` holds:
// `replaced` (over half of the protected Meaning replaced since the last plan review), `first` (first independent review due),
// `beyond` (the revised Meaning's re-check line asks for a fresh reviewer), or `missing` (a revised Meaning without an in-context line).
// A revision answering findings with at most half replaced is checked in context unless its re-check line asks for a fresh reviewer.
export function freshPlanDecision({repo = null, t = null, action = 'plan-review', es = null, yes = true, nowText = null, rc = undefined, replaced: replacedIn = undefined, first: firstIn = undefined, revised: revisedIn = undefined} = {}) {
  if (es === null && repo && t) { try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { es = []; } }
  es = es ?? [];
  const last = f => es.findLastIndex(f), prior = last(e => hv(e, 'kind') === action), ap = last(e => hv(e, 'kind') === 'approval');
  const indAt = last(e => hv(e, 'kind') === action && /^independent/.test(hv(e, 'reviewer') ?? ''));
  const approved = ap >= 0 ? hv(es[ap], 'approved') : '';
  const revised = revisedIn !== undefined ? revisedIn : (prior >= 0 && ap > prior && approved === 'revised meaning');
  const rcText = rc !== undefined ? rc : (revised && ap >= 0 ? hv(es[ap], 're-check') : '');
  const freshLine = /^fresh reviewer(?:: \S.*)?$/.test(rcText ?? ''), inContext = /^in context: \S.*$/.test(rcText ?? '');
  let replaced = replacedIn;
  if (replaced === undefined) {
    replaced = false;
    if (prior >= 0 && repo && t) {
      const base = hv(es[prior], 'base');
      const was = base && commitOf(repo, base) !== null ? approvedOf(readAt(repo, base, planFile(t.name)) ?? '') : null;
      const nowText0 = nowText !== null ? nowText : readAt(repo, 'HEAD', planFile(t.name)) ?? '';
      const now = was === null ? null : approvedOf(nowText0);
      if (was !== null && now !== null) { const d = lineDiff(was, now); replaced = d.changed * 2 > d.length; }
    }
  }
  const first = firstIn !== undefined ? firstIn : ((es.length || repo || t) ? yes && indAt < 0 : false);
  const why = replaced ? 'replaced' : first ? 'first' : revised ? (freshLine ? 'beyond' : !inContext ? 'missing' : null) : null;
  const fresh = why !== null;
  const reason = why === 'replaced' ? 'over half of the protected Meaning was replaced since the last plan review'
    : why === 'first' ? 'this is the first independent plan review due'
    : why === 'beyond' ? ((/^fresh reviewer:\s*(.*)$/.exec(rcText ?? '')?.[1] ?? '').trim() || 'the revision goes beyond the findings that caused it')
    : why === 'missing' ? 'the revised Meaning has no in-context re-check line' : '';
  return {fresh, why, reason, replaced, first, revised, rc: rcText ?? '', freshLine, inContext, prior};
}
// How a revised Meaning is checked after the owner's yes, said to the owner in plain words with the planner's reason and the word that changes it.
const recheckSaid = rc => { const m = /^(in context|fresh reviewer)(?:: (\S.*))?$/.exec(rc ?? ''); if (!m) return rc ? `re-check: ${rc}` : '';
  const d = freshPlanDecision({rc, revised: true}), why = m[2] ? ` Why: ${m[2]}` : '';
  return !d.fresh ? `After your yes: the planner checks this revision itself, against the findings that caused it; no new fresh review.${why} Say "fresh review" to have one.`
    : `After your yes: a new fresh reviewer reviews the revised plan (recommended).${why} Say "no fresh review" to have the planner check it instead.`; };
// What the owner is shown of an approval entry: the summary, and a plan's re-check line under it. A revised meaning's plan show is its delta.
const shownBlock = (raw, revised = null) => { const rc = hv(parseLedger(raw).entries[0], 're-check'), shown = revised ? revisedShown(revised.was, revised.now, {sizes: revised.sizes}) : shownOf(raw); return shown + (rc ? `\n\n${recheckSaid(rc)}` : ''); };
// The text the owner is shown of an intent approval, composed by the command from the drafted items and purposes and the entry's "What comes next".
const comesNextOf = raw => new RegExp(`^## What comes next\\n([\\s\\S]*?)(?=\\n## (?:${[...AFTER_SHOWN, 'Approved', 'Shown to the owner', 'Follow-ups read'].join('|')})\\n|(?![\\s\\S]))`, 'm').exec(parseLedger(raw).entries[0].body)?.[1].trim() ?? '';
const specItem = (id, p) => ({id, title: p.title, capabilities: p.capabilities.map(c => c.name), dependsOn: p.dependsOn, contributesText: p.contributesText, why: p.why, whatChanges: p.whatChanges, see: p.see, notIncluded: p.notIncluded, least: p.least,
  capabilityOps: p.capabilities.map(c => ({name: c.name, ops: c.ops ?? []}))});
// `more`: {inPlace, actions}: the mark of work done in place and the actions needing a yes that are known, for the ask of simple work.
// `followUps`: what the one Phase 1 ask settles on every path, {offered: <the offered follow-ups of these capabilities>, proposals: <the
// keep, merge or drop lines of the approval's "## Follow-ups read">}.
function intentSpec(repo, intent, raw, firstLook, planner = '', more = {}) {
  const parsed = Object.fromEntries(intent.items.map(x => [x.id, x.item.parsed]));
  return {items: orderOf(parsed).map(id => specItem(id, parsed[id])),
    newCapabilities: intent.purposes.map(p => ({name: p.capability, whatItIs: purposeField(p.text, 'What it is')})), existing: capabilityNames(repo), next: raw ? comesNextOf(raw) : '', followUps: followUpsSpec(repo, intent, raw), ...(firstLook ? {phaseOneRatings: firstLook} : {}), ...(planner ? {planner} : {}), ...more};
}
// The capabilities the intent's items and purposes draft.
const intentCaps = intent => new Set([...intent.purposes.map(p => p.capability), ...intent.items.flatMap(x => x.item.parsed.capabilities.map(c => c.name))]);
// The follow-ups the Phase 1 ask settles: the open and offered ones for the capabilities drafted here, which the planner reads and answers, and
// the proposals it makes in "## Follow-ups read" to keep, merge or drop offered, duplicate or obsolete ones. The proposals are the answered
// lines of that section, without its instructions and without the "none open" the command writes.
const followUpsSpec = (repo, intent, raw) => {
  const caps = intentCaps(intent);
  return {offered: followUpsOf(repo).filter(f => f.status === 'offered' && caps.has(f.for)),
    proposals: (/^## Follow-ups read\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(raw ?? '')?.[1] ?? '').split('\n')
      .map(l => collapse(l.replace(/^[-*]\s*/, ''))).filter(l => l && !/^none open$/i.test(l))};
};
// The spec of the items a plan names, for the ask of simple work: the drafts of this intent, else the items already recorded.
function planSpec(repo, intent, plan) {
  if (intent.items.length) return intentSpec(repo, intent, '', null);
  return {items: plan.items.map(id => NAME.test(id) ? readItem(readRecord(repo, itemFile(id)))?.parsed : null).map((p, i) => p ? specItem(plan.items[i], p) : null).filter(Boolean), newCapabilities: [], existing: capabilityNames(repo), next: ''};
}
// The one ask of simple work where its plan is at hand: the ask about what is wanted (the item whole, the ratings, the actions the plan names, the way), with no parts and no tasks.
// The ratings are the first look's; a plan with no first look kept gives its own.
const lookOfPlan = plan => Object.fromEntries(FACTORS.map(f => [f, {rating: plan.ratings?.[f]?.rating ?? '', reason: plan.ratings?.[f]?.reason ?? ''}]));
const simpleAsk = (repo, intent, plan, {firstLook, inPlace} = {}) => intentShown({...planSpec(repo, intent, plan), firstLook: firstLook ?? lookOfPlan(plan), way: follows({...plan, inPlace: Boolean(inPlace ?? plan.ratings?.path?.inPlace)}).way, actions: plan.actions});
const LONG_START = 40;   // lines of a start output after which its first lines name the next command
// The `approved:` of a plan's approval entry that records the owner's yes to what is wanted, under which simple work's plan is recorded.
export const ITEM_YES = 'what is wanted';
const YES_RECORDED = "the owner's yes is already recorded: take the route, no new ask";
const checkGroup = name => name.startsWith('intent approved') ? 'intent approved' : name;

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
// The plan as it stood when its review passed: plans/<p>/plan.md at the newest commit on the change's branch that carries
// Govkit-Action: plan-review, Govkit-Route: passed and this target; when none passed, the oldest `corrected` commit (tasks corrected after a
// review's findings, the Meaning unchanged, no second review). Execute, delivery review and completion all rest on it, so each refuses, at start
// and at every route, when the plan at HEAD or in the worktree is not the plan as it stands now (see `standingPlan`); git compares them, not bytes.
const REVIEWED_ACTIONS = ['execute', 'delivery-review', 'completion'];
const refOf = t => `refs/heads/${CHANGE_PREFIX}${t.name}`;
const correctedAt = (repo, t, oldest) => trailersWhere(repo, refOf(t), '^Govkit-Action: planning$', c => c.action === 'planning' && c.route === 'corrected' && c.target === t.label, oldest);
// On the simple path nothing is reviewed: the `plan written` commit stands for the reviewed plan, while the plan on the branch is on the simple path; as soon as
// it is not (a rating was raised), a passed plan review is needed.
export const simpleOnBranch = (repo, t) => followsOf(readAt(repo, refOf(t), planFile(t.name)))?.path === 'simple';
export function reviewedPlan(repo, t) {
  return trailersWhere(repo, refOf(t), '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.route === 'passed' && c.target === t.label) ?? correctedAt(repo, t, true)
    ?? (simpleOnBranch(repo, t) ? writtenPlan(repo, t) : null);
}
// The commit whose plan is the plan now: the newest `corrected` after the review that passed, else that review.
const standingPlan = (repo, t) => {
  const reviewed = reviewedPlan(repo, t), corrected = reviewed ? correctedAt(repo, t, false) : null;
  return corrected && git(repo, ['merge-base', '--is-ancestor', reviewed.commit, corrected.commit], {soft: true}) !== null ? corrected : reviewed;
};
// The review passed on what the plan was then and on each of its items as the records branch held it (Govkit-Items). A plan
// written again after it, or an item that reads otherwise now, needs a new review.
export const writtenPlan = (repo, t) => trailersWhere(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, '^Govkit-Action: planning$', c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label);
const writtenFirst = (repo, t) => trailersWhere(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, '^Govkit-Action: planning$', c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label, true);
// The task format a plan was first written in, from the kit-written commit that first wrote it: a plan whose first write carries no
// record is a plan from before the format, whatever labels its tasks hold. Null when that write is not on the branch.
export const planFormatOf = (repo, t) => writtenFirst(repo, t)?.['plan-format'] ?? null;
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
export const droppedRefusal = (dropped, why, tail) => refuse('item-not-wanted', 'stop', `${dropped.join('; ')}; the plan cannot be completed with it. ${why}`, tail);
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
const approvalsAt = (repo, t, ref = 'HEAD') => { try { return parseLedger(readAt(repo, ref, planLedger(t.name)) ?? '').entries.filter(e => hv(e, 'kind') === 'approval'); } catch { return []; } };
// Simple work raised off its path after its plan was recorded: the ledger holds only the yes to what is wanted, so the plan itself was never put to the owner.
export const onlyItemYes = (repo, t, ref = 'HEAD') => { const a = approvalsAt(repo, t, ref); return a.length > 0 && a.every(e => hv(e, 'approved') === ITEM_YES); };
// A plan off the simple path that the owner has not approved: its ledger holds no approval of it (none at all, as for a plan reviewed before the ask, or only the yes to
// what is wanted, as for simple work raised off its path). "Reviewed, not yet approved" is read from this and a passed review, not from a mark of its own.
// A branch whose ledger cannot be read (made by hand, or by the old kit) is not read as unapproved.
// `noPlanApproval`: the ledger alone, whatever the plan's ratings say now (a rating lowered by hand does not make a plan approved).
const noPlanApproval = (repo, t, ref = 'HEAD') => readAt(repo, ref, planLedger(t.name)) != null && approvalsAt(repo, t, ref).every(e => hv(e, 'approved') === ITEM_YES);
export const planUnapproved = (repo, t, ref = 'HEAD') => !simpleOnBranch(repo, t) && noPlanApproval(repo, t, ref);
// The route that records the owner's yes to a plan reviewed before they were asked, and the `approved:` of its approval entry.
export const PLAN_APPROVED = 'plan approved';
// The route that closes work done in place: the session that made the edit takes it, and it checks, records, merges and reports (complete.mjs).
export const DONE_IN_PLACE = 'done in place';
// Work done in place has one route at the owner's yes: the one that records the yes and opens the change for the edit. The route that holds work is named only
// for an owner who says to hold it; a yes recorded on it, or with `govkit open`, keeps the mark, and the edit and its closing route are next with no second ask.
const inPlaceYes = (t, start) => `govkit route planning ${t.name} "intent approved and planning"${start ? ` --start ${start}` : ''} --owner "<their words>"`;
const inPlaceOpen = (t, items) => `govkit open ${t.name} --items ${(items ?? []).join(',') || '<id>'}`;
const inPlaceLocation = wt => `Make the edit only in ${wt}.`;
const inPlaceNext = t => `next: the route ${DONE_IN_PLACE} for ${t.label}, taken by this session once it has made the edit`;
const planYesLine = t => `put the reviewed plan to the owner (govkit route planning ${t.name} "${PLAN_APPROVED}" --check prints the ask), then record their yes as the plan's approval: govkit route planning ${t.name} "${PLAN_APPROVED}" --owner "<their words>"`;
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
export function reviewedPlanRefusal({t, tail, forAsk = false, reviewed = null, wasSimple = false, again = '', unapproved = false, itemYes = false, written = null, writtenAfterReview = false, dropped = [], moved = null, planChanged = false, inPlanning = false, writtenShort = '', reviewedShort = '', standsShort = ''}) {
  const rel = planFile(t.name), back = why => refuse('plan-moved', 'stop', `${why}; it goes back through planning: govkit start planning ${t.name}.`, tail);
  if (!reviewed) {
    throw wasSimple ? refuse('plan-raised', 'stop', `a rating was raised after the plan was written, so the work is off the simple path and no plan review has passed; the owner is to be told, the plan is reviewed by a fresh reviewer (govkit start plan-review ${t.name}) and the work ends with the owner's acceptance.`, tail) : back('no review of this plan has passed on its branch');
  }
  if (again) throw refuse('recheck-due', 'stop', `${again}; run: govkit start plan-review ${t.name}.`, tail);
  if (!forAsk && unapproved)
    throw refuse('plan-not-approved', 'owner-action', `${itemYes
      ? `the work left the simple path after its plan was recorded, and the owner's yes to what is wanted is not an approval of the plan`
      : `the plan was written and reviewed before the owner was asked, and they have not approved it yet`}: nothing is built, reviewed as delivered or merged until they approve it; ${planYesLine(t)}.`, tail);
  if (written && writtenAfterReview)
    throw refuse('plan-moved', 'stop', `the plan was written again (${writtenShort}) after its review passed (${reviewedShort}); review it again: govkit start plan-review ${t.name}.`, tail);
  if (dropped.length) throw droppedRefusal(dropped, `Take the route blocked: planning settles it with the owner.`, tail);
  if (moved) throw refuse('plan-moved', 'stop', `${moved}; review the plan again: govkit start plan-review ${t.name}.`, tail);
  if (planChanged) {
    const id = standsShort;
    throw refuse('plan-moved', 'stop', `the plan changed after its review passed (${id}). Put it back: git checkout ${id} -- ${rel}. ${inPlanning ? 'This session is in planning: if the plan must change, take the route corrected (the Meaning as approved) or plan written (the Meaning changed).' : 'If the plan must change, put it back first, take the route findings with an open finding that says so, and planning will change it.'}`, tail);
  }
}
export function checkReviewedPlan(repo, t, tail, {forAsk = false} = {}) {
  const rel = planFile(t.name), reviewed = reviewedPlan(repo, t);
  const wasSimple = !reviewed && (w => !!w && followsOf(readAt(repo, w.commit, rel))?.path === 'simple')(writtenPlan(repo, t));
  if (!reviewed) reviewedPlanRefusal({t, tail, forAsk, reviewed: null, wasSimple});
  const again = recheckDue(repo, t);
  const unapproved = !forAsk && planUnapproved(repo, t), itemYes = unapproved ? onlyItemYes(repo, t) : false;
  reviewedPlanRefusal({t, tail, forAsk, reviewed, wasSimple, again, unapproved, itemYes});
  const written = writtenPlan(repo, t), stands = standingPlan(repo, t);
  const writtenAfterReview = !!written && git(repo, ['merge-base', '--is-ancestor', written.commit, reviewed.commit], {soft: true}) === null;
  const planned = parsePlan(readAt(repo, reviewed.commit, rel) ?? '').items;
  const approvedItems = trailersWhere(repo, refOf(t), '^Govkit-Route: plan approved$', c => c.target === t.label && c.items);
  const itemsAt = approvedItems && git(repo, ['merge-base', '--is-ancestor', reviewed.commit, approvedItems.commit], {soft: true}) !== null ? approvedItems : reviewed;
  const dropped = itemsDropped(repo, itemsAt, planned), moved = itemsMoved(repo, itemsAt, planned);
  // The owner may change the level at any stop (govkit level): the Review and Why lines are not part of what the review passed.
  const core = text => withoutLevel(text ?? ''), then = core(readAt(repo, stands.commit, rel));
  const planChanged = core(readAt(repo, 'HEAD', rel)) !== then || core(planText(repo, t.name)) !== then;
  const inPlanning = readStart(draftDir(repo, t))?.action === 'planning';
  reviewedPlanRefusal({t, tail, forAsk, reviewed, wasSimple, again, unapproved, itemYes, written, writtenAfterReview, dropped, moved, planChanged, inPlanning,
    writtenShort: written ? shortOf(repo, written.commit) : '', reviewedShort: shortOf(repo, reviewed.commit), standsShort: shortOf(repo, stands.commit)});
}

// ---- actions and stages
function checkAction(doc, action, t, stage, tail) {
  const ids = doc.actions.map(a => a.id);
  if (action === 'worker') throw refuse('worker-only', 'stop', 'the worker is started by another action, never by this command.', tail);
  if (!ids.includes(action)) throw refuse('no-such-action', 'retry-safe', `"${action}" is not an action; the actions are ${ids.filter(i => i !== 'worker').join(', ')}${didYouMean(action, ids)}.`, tail);
  if (!ACTIONS.includes(action)) throw refuse('no-such-action', 'retry-safe', `"${action}" cannot be started by this command.`, tail);
  if (action !== 'planning' && stage === 'meaning')
    throw refuse('not-open', 'stop', `${action} runs on an open change, and the plan of ${t.label} is not approved yet (meaning, not approved; ${CHANGE_PREFIX}${t.name} holds nothing of its own); plan it first: govkit start planning ${t.name}, draft its plan (govkit draft ${t.name} plan --items <id>), and open the change on the owner's yes (govkit open ${t.name} --items <id> --approved "<their words>").`, tail);
  if (action !== 'planning' && stage === 'intent')
    throw refuse('not-open', 'stop', `${action} runs on an open change, and there is no branch ${CHANGE_PREFIX}${t.name}; plan it first: govkit start planning ${t.name}, draft its plan (govkit draft ${t.name} plan --items <id>), and open the change on the owner's yes (govkit open ${t.name} --items <id> --approved "<their words>").`, tail);
}
// The third review round with findings since the owner's last words stops the corrections that need no new approval.
export const STOP_AT = 3;
// What a task's terms are compared by in a mixed correction: its assignment as a hand pins it and the rest of its block.
const taskTermsOf = t => JSON.stringify({...assignmentOf(t, {actions: t.actions}), proofText: t.proof, realizes: t.realizes, steps: t.stepsText, where: t.where, profile: t.profile});
// Whether a correction changed an approved task's terms: compared with the standing plan, never with arbitrary text against an old review.
const taskTermsChanged = (then, now) => {
  const a = parsePlan(then ?? '').tasks.filter(t => t.n !== null), b = parsePlan(now ?? '').tasks.filter(t => t.n !== null);
  return a.length !== b.length || a.some((t, i) => b[i].n !== t.n || taskTermsOf(t) !== taskTermsOf(b[i]));
};
const runLine = (to, t) => `Run: govkit start ${to} ${t.name}`;
// The routes the owner decides: those decided by a step that stops for the owner.
// A step that is not due for this work (its `When:` does not hold for the plan's ratings, `fol`) does not stop it: simple work's yes was given at the plan.
const ownerRoutes = (a, fol) => a.routes.filter(r => r.decided.some(d => { const s = a.steps.find(x => x.label === d.label); return String(s?.stop ?? '').trim() && (!fol?.rated || isDue(s.when?.trim(), fol.holds)); })).map(r => r.name);

// ---- what is next
// The next-step decision from plain stage, route and check facts; `nextOf` gathers them from the repository.
export function nextDecision({doc, t, stage, last = null, rec = null, inPlace = false, heldMark = null, folder = '', reviewed = false, again = '', unapproved = false, itemYes = false, held = null}) {
  const ids = doc.actions.map(a => a.id).filter(i => i !== 'worker');
  if (stage === 'meaning') {
    // The place is made and the plan not approved: nothing is committed on the branch, so the routes taken so far are on the records branch.
    return {action: 'planning', last: rec, stage, why: `${t.label} is at meaning, not approved (${CHANGE_PREFIX}${t.name}, nothing committed on it yet)${rec ? `; the last route was ${rec.action}: ${rec.route}, on the records branch` : ''}.${inPlace ? ` It is done in place: the session that took it makes the edit in ${folder}, then closes it: govkit route planning ${t.name} "${DONE_IN_PLACE}".` : ''}`};
  }
  if (!last) {
    if (stage === 'open') return {action: 'planning', last, why: 'no route has been committed for the plan yet.'};
    // Work done in place whose yes was recorded on a route that holds it: the mark stands, and the edit is next, with no second ask.
    return {action: 'planning', last: rec, stage: 'intent', why: (rec ? `no change is open for ${t.label}; the last route was ${rec.action}: ${rec.route}, on the records branch.` : `no route has been committed for ${t.label}, and no change is open for it.`)
      + (heldMark ? ` It is marked as done in place and the owner's yes to what is wanted is recorded ("${heldMark.words}"): no new ask and no plan. Unless the owner said to hold it, open the change for the edit (${inPlaceOpen(t, heldMark.items)}), make the edit in the folder that names, then close it: govkit route planning ${t.name} "${DONE_IN_PLACE}".` : '')};
  }
  const via = `the last route was ${last.action}: ${last.route}, which goes to ${last.to}.`;
  if (last.route === 'findings' || last.route === 'blocked') return {action: 'planning', last, why: via};
  const unapprovedWhyHere = () => itemYes
    ? `${via} The work left the simple path and its plan was reviewed; the owner's yes to what is wanted is not an approval of the plan, so the reviewed plan is put to the owner next (planning), before more is built: ${planYesLine(t)}.`
    : `${via} The plan was reviewed before the owner was asked, and they have not approved it yet, so the reviewed plan is put to the owner next (planning), before anything is built: ${planYesLine(t)}.`;
  // A rating raised after the plan was written, or the plan checked again for a raise of openness: work that is not on the simple path and has no passed plan review goes to the plan review first.
  if (stage === 'open' && ['execute', 'delivery-review', 'completion'].includes(last.to)) {
    if (!reviewed) return {action: 'plan-review', last, why: `${via} A rating was raised after the plan was written, so the work is off the simple path: the plan review is next, by a fresh reviewer, and the reviewed plan is put to the owner before more is built; the owner is to be told now and accepts at the end.`};
    if (again) return {action: 'plan-review', last, why: `${via} ${again}: the plan review is next.`};
    if (unapproved) return {action: 'planning', last, why: unapprovedWhyHere()};
  }
  // A review that passed a plan the owner has not approved, or a correction of it, goes to planning, which puts the reviewed plan to them.
  if (stage === 'open' && last.to === 'planning' && unapproved && reviewed) return {action: 'planning', last, why: unapprovedWhyHere()};
  if (ids.includes(last.to)) {
    // Approved work the owner holds waits at the build: the plan is still written and reviewed, and `held` is the next, in a shape of its own.
    const heldNow = last.to === 'execute' && stage === 'open' ? held : null;
    if (heldNow?.state === 'held') return {action: null, held: heldNow, last, why: heldLine(t, heldNow)};
    return {action: last.to, last, why: via};
  }
  return {action: null, last, ended: last.route, why: via};
}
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
export const next = (...a) => inCommand(() => nextRun(...a));
function nextRun(ctx, {name} = {}) {
  const doc = load(ctx.kitRoot);
  if (name === undefined || name === null) {
    const view = projectItems(ctx.repo, defaultOrHead(ctx.repo)), lines = itemLines(view);
    return {output: [...(lines.length ? lines : ['none']), 'next: planning (govkit start planning <a name> --request "<what the owner asks>")'].join('\n') + '\n', action: 'planning'};
  }
  const t = targetOf(name, NOTHING_COMMITTED), n = nextOf(ctx, doc, t);
  let cleanup = {removed: [], kept: []};
  try { cleanup = retryCleanup(ctx, t); } catch { /* the next command still reports its own route */ }
  const lines = [n.action ? `next: ${n.action} for ${t.label}` : n.held ? `held: ${t.label} is held by the owner` : `nothing: the plan ended with ${n.ended}`, n.why,
    ...cleanup.removed.map(x => `removed: ${x}`), ...cleanup.kept.map(x => `kept: ${x}`)];
  // The loop's own state comes next: work it holds is not repeated here, and a stopped loop is settled before the next command.
  const loops = loopLines(ctx, {name: t.name});
  lines.push(...loops);
  if (!loops.length && n.action === 'execute') {
    const tasks = loopQueue(ctx.repo, t.name);
    if (tasks.length) lines.push(`The remaining ${tasks.length === 1 ? `task ${tasks[0].n} runs` : `tasks ${tasks.map(x => x.n).join(', ')} run`} in the mechanical loop: govkit loop start ${t.name}`,
      'It runs in a visible background task, checks each task in code and wakes this session once when it finishes or stops.');
  }
  return {output: lines.join('\n') + '\n', action: n.action, last: n.last};
}

// ---- the mechanical execution loop: `govkit loop start|run|status|stop <plan>` (lib/loop.mjs runs it)
// A plan whose remaining tasks are all eligible for a mechanical executor is run by one code-owned loop in a visible background task: it hands each task
// to its own worker, runs the task's approved proof in code, files the one settled evidence entry and wakes the planner once, when it finishes or stops.
// `start` writes the record and starts the host, `run` is the loop process itself and adopts that record, `status` reads it, `stop` ends the host and
// records the stop. The planner's own lib/loop.mjs decisions are tested there; these verbs carry the record and its guards.
const newLoopRun = () => `loop-${new Date().toISOString().replace(/\D/g, '').slice(0, 14)}`;
// The pending tasks, the loop's queue and what a start recommends all come from loop.mjs, which reads the one ledger and draft evidence pair: a
// separate copy here is what let `loop start` and `loop run` see different queues.
export {pendingQueue as pendingTasks, loopTasks, loopQueue};
const loopWorkspace = (ctx, t) => { try { return ensureWorkspace(ctx.launcher, {repo: primaryTop(ctx.repo), path: ctx.repo, title: t.name}).id ?? null; } catch { return null; } };

export function loopCommand(ctx, {sub, name, host = null, policy = null, startHost = startLoopHost, stopHost = stopLoopHost}) {
  const {repo, env} = ctx, t = targetOf(name), stage = stageOf(repo, t), store = fileStore(repo, t.name), saved = store.load();
  if (sub === 'status') {
    const lines = loopLines(ctx, {name: t.name});
    return {output: lines.length ? lines.join('\n') + '\n' : `no loop is recorded for ${t.label}: start one with govkit loop start ${t.name}.\n`};
  }
  if (stage !== 'open')
    throw refuse('not-open', 'stop', `the loop runs an open change's tasks, and ${stage === 'meaning' ? `the plan of ${t.label} is not approved yet (nothing is committed on ${CHANGE_PREFIX}${t.name} before it is)` : `there is no branch ${CHANGE_PREFIX}${t.name}`}; the owner's yes opens it (govkit open).`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  if (sub !== 'stop') {
    const held = holdOf(repo, t);
    if (held?.state === 'held') throw refuse('held', 'stop', `the loop is not ${sub === 'run' ? 'run' : 'started'}: ${heldLine(t, held)}`, NOTHING_WRITTEN);
  }
  if (sub === 'start') {
    // The record is read again, judged and written inside the store's lock with the host's start, so two starts at once cannot both read no active
    // run and both launch one: the second finds the first's record and is refused.
    return store.exclusive(() => {
      const current = store.load();
      if (loopActive(current))
        throw refuse('loop-active', 'stop', `the loop of ${t.label} is already ${current.state} (run ${current.run}); watch it with govkit loop status ${t.name}, or stop it: govkit loop stop ${t.name}.`, NOTHING_WRITTEN);
      const tasks = loopTasks(repo, t.name);
      if (!tasks.length)
        throw refuse('no-loop-tasks', 'retry-safe', `the loop runs a plan's remaining tasks when every one of them is eligible for a mechanical executor, and ${t.label} has ${pendingQueue(repo, t.name).length ? 'work that is not all eligible' : 'none left'}; hand its work one task at a time: govkit hand ${t.name} --unit tasks`, NOTHING_WRITTEN);
      const base = policy ?? executionPolicy({repo, name: t.name, ctx}), h = host ?? executionHost({repo, ctx});
      // The edits the worktree already holds from a task the draft evidence says is done are the plan's own work, so they are seeded as authorized and
      // the first looped task is not stopped by them. A dirty path no completed task names stays unauthorized and still blocks the run (dirty-workspace).
      const completed = (() => { try { return parsePlan(readAt(repo, 'HEAD', planFile(t.name)) ?? '').tasks; } catch { return []; } })();
      const seeded = (() => { try { return authorizedPaths({dirty: h.dirty?.() ?? [], entries: draftEvidence(repo, t.name), tasks: completed}); } catch { return []; } })();
      // The engine is seeded with the queue this admission computed, not with a full-plan prefix: the pending work, its eligible prefix and each
      // task's pinned plan and terms. The record is saved by the engine and adopted by `run` as it stands.
      const p = {...base, tasks: () => tasks.map(x => ({...x})), authorized: () => seeded};
      // The record says `launching` before anything is made, and a run from an earlier, ended record is replaced by one of its own name.
      const loop = engine({plan: t.name, run: loopActive(current) ? null : newLoopRun(), policy: p, host: h, repo});
      let made;
      try { made = startHost({repo, plan: t.name, workspace: loopWorkspace(ctx, t), launcher: ctx.launcher,
        command: [process.execPath, join(ctx.kitRoot, 'bin', 'govkit.mjs'), 'loop', 'run', t.name], env}); }
      catch (e) { made = {kind: 'unknown', why: firstLine(e)}; }
      loop.state.host = {kind: made.kind ?? 'unknown', id: made.id ?? null, pid: made.pid ?? null, at: new Date().toISOString(), why: made.why ?? null};
      loop.save();
      const where = made.kind === 'terminal' ? `a terminal (${made.id})` : made.kind === 'detached' ? `a detached process (pid ${made.pid})` : null;
      return {output: [`loop ${loop.run} of ${t.label}: ${where ? `started in ${where}` : `not started (${made.why ?? 'the host did not say'})`}`,
        `tasks: ${tasks.map(x => x.n).join(', ')}, each handed to its own worker one at a time`,
        ...(where ? [`watch: govkit loop status ${t.name}`, `stop it: govkit loop stop ${t.name}`,
          'The planner is woken once, when every task has passed or the loop stops on a blocker: end this turn now and leave the loop to it.'] : [`look for it before starting another: govkit loop status ${t.name}`])].join('\n') + '\n', state: made.kind === 'unknown' ? 'unknown' : 'running', run: loop.run};
    });
  }

  if (sub === 'run') {
    if (saved?.state === 'finished') return {output: `the loop of ${t.label} has finished (run ${saved.run}); nothing is run.\n`, state: 'finished'};
    const p = policy ?? executionPolicy({repo, name: t.name, ctx}), h = host ?? executionHost({repo, ctx});
    const loop = engine({plan: t.name, policy: p, host: h, repo});
    // This process is the host the record names: it writes the started marker before recovery reads that record, so its own launch is never read as an
    // interrupted one that never entered.
    const marker = loop.state.started ? null : markStarted(loop);
    let rec = null;
    try { rec = recover(loop, readLoopHands(repo, loop.state.run)); } catch (e) { rec = {action: 'unknown', why: firstLine(e)}; }
    const r = runLoop(loop);
    return {output: [marker ?? LOOP_MARKER, ...r.lines].join('\n') + '\n', state: r.state, recovered: rec?.action ?? null};
  }
  if (sub === 'stop') {
    // The record is read, ended and written inside the lock, so a stop beside a start or another stop decides on the record as it stands.
    return store.exclusive(() => {
      const current = store.load();
      if (!current) return {output: `no loop is recorded for ${t.label}; nothing was stopped.\n`};
      if (!loopActive(current)) return {output: `the loop of ${t.label} is ${current.state} already (run ${current.run}); nothing was stopped.\n`};
      const stopped = stopHost({launcher: ctx.launcher, host: current.host, env});
      const at = new Date().toISOString();
      store.save({...current, state: 'blocked', notified: true, updatedAt: at,
        blocker: {...(current.blocker ?? {}), kind: current.blocker?.kind ?? 'stopped', why: 'stopped by a govkit command', at}});
      return {output: [`loop ${current.run} of ${t.label}: ${stopped.ok === true ? (stopped.did === false ? 'its host was already gone' : 'stopped') : `its host could not be stopped (${stopped.why})`}`,
        `recorded: ${current.state} → blocked, so nothing goes on from it`, `look at what it left, then settle it: govkit next ${t.name}`].join('\n') + '\n', state: 'blocked'};
    });
  }

  throw refuse('no-such-loop-command', 'retry-safe', `the loop takes start, run, status or stop, not "${sub}".`, NOTHING_WRITTEN);
}

// ---- the drafts a card asks for: [{file, id, entry, whens}], one per ledger entry kind. The plan's ledger is drafted only
// once the change is open or the plan is drafted in the drafts folder (`withPlan`).
// `open`: a start the route made for itself in an open change; the intent approval belongs to the intent stage only, so it makes none.
function draftsOf(doc, action, withPlan, open = false) {
  const a = doc.actions.find(x => x.id === action), files = new Map();
  for (const r of a.records) {
    if (!LEDGERS.includes(r.id) || (r.id === 'plan-ledger' && !withPlan) || (r.id === 'governance-ledger' && open)) continue;
    const file = `${r.id}.${r.entry}.md`, d = files.get(file) ?? {file, id: r.id, entry: r.entry, whens: []};
    d.whens.push(String(r.when ?? '').trim());
    d.steps = [...(d.steps ?? []), ...(r.steps ?? [])];
    files.set(file, d);
  }
  return [...files.values()];
}
// How a route treats a draft: 'on' (required on this route), 'plain' (no condition: required, unless the route leaves early),
// 'optional' (collected when touched) or 'skip' (a record that belongs to other routes only).
// A draft whose steps are all not due for this work (its ratings' `fol`) is not made or asked for; planning's drafts are left to its stages.
const draftNotDue = (a, d, fol) => a.id !== 'planning' && !!fol?.rated && !!d.steps?.length && d.steps.every(l => { const s = a.steps.find(x => x.label === l); return !!s && !isDue(s.when?.trim(), fol.holds); });
const ON = /^on (.+)$/;
function needOf(d, name) {
  const ons = d.whens.map(w => ON.exec(w)).filter(Boolean).map(m => m[1].split(', ').map(x => x.trim()));
  if (ons.some(n => n.includes(name))) return 'on';
  if (d.whens.some(w => w === '')) return 'plain';
  if (d.whens.some(w => w !== '' && !ON.test(w))) return 'optional';
  return 'skip';
}
// Where each record of the card is written, for its line on the card: the draft file the command made (in the folder `start` prints once), or the command that makes it.
const whereOf = (ctx, a, t, stage, drafts) => Object.fromEntries(a.records.map(r => {
  const file = `${r.id}.${r.entry}.md`, made = drafts[file], k = kindOfFile(file);
  if (made) return [`${r.id} › ${r.entry}`, `${file}, printed under Drafts below (record kind \`${k?.kind ?? r.entry}\`)`];
  return [`${r.id} › ${r.entry}`, r.entry === 'purpose' ? `govkit record new ${t.name} purpose --id <capability>` : r.entry === 'item' ? `govkit record new ${t.name} item --id <id>`
    : r.id === 'plan' ? (drafts['plan.md'] ? `plan.md (${submitLine(t.name, 'plan.md')})` : stage === 'open' ? shownPath(ctx, join(ctx.repo, planFile(t.name))) : `govkit record new ${t.name} plan --items <id>`) : null];
}).filter(([, w]) => w));
const isReview = a => !a.steps.some(s => s.type === 'act') && a.steps.some(s => s.type === 'review');

// ---- workspaces (hand-over.md, "Workspaces"): one output line; never fails the call.
export function workspaceLine(ctx, {path, title}) {
  if (!ctx.launcher) return null;
  try {
    const w = ensureWorkspace(ctx.launcher, {repo: primaryTop(ctx.repo), path, title});
    return w.id ? `workspace: ${title} (${w.id})` : `workspace: not made (${w.why ?? 'no id'})`;
  } catch (e) { return `workspace: not made (${firstLine(e)})`; }
}

// The session memory survives draft renewal and worktree retirement. The place marker
// binds it to this incarnation; approval of an earlier incarnation cannot release it.
const continuationFile = wt => join(wt, '.govkit', 'continuation');
function placeToken(wt) {
  if (!wt) return null;
  try { return readFileSync(continuationFile(wt), 'utf8').trim(); }
  catch (e) { if (e.code === 'ENOENT') return null; throw e; }
}
export function ensurePlaceToken(wt) {
  const existing = placeToken(wt);
  if (existing) return existing;
  const token = randomUUID();
  try { writeFileSync(continuationFile(wt), `${token}\n`, {flag: 'wx'}); }
  catch (e) { if (e.code === 'EEXIST') return placeToken(wt); throw e; }
  return token;
}
export function bindContinuation(ctx, t, wt) {
  const id = sessionOf(ctx.env ?? {});
  if (!id || id === 'unknown') return; // Without an ID the actual worktree is the only ownership evidence.
  const token = ensurePlaceToken(wt);
  const base = commitOf(ctx.repo, defaultOrHead(ctx.repo));
  remember(ctx, 'continuations', t.name, {token, base});
}
export function releaseContinuation(ctx, name) {
  if (heldBy(ctx).continuations?.[name]) remember(ctx, 'continuations', name, null);
}
const plannerProof = hand => `${hand.id} ${hand.ref}`;
const recordedPlanner = c => /^planning-\d{14}(?:-\d+)? (.+)$/.exec(c['planner-hand'] ?? '')?.[1];
function withdrawalOf(repo, name, tip, matches) {
  const terminal = c => c.action === 'planning' && c.route === 'withdrawn' && c.to === 'withdrawn' &&
    c.target === `plan ${name}` && !!c.continuation && matches(c);
  // A records commit alone is not terminal for a retained branch: the branch commit may have failed,
  // or the place may have moved on since an older withdrawal.
  if (tip && !trailersWhere(repo, tip, '^Govkit-Route: withdrawn$', c => c.commit === tip && terminal(c))) return null;
  return trailersWhere(repo, RECORDS_BRANCH, '^Govkit-Route: withdrawn$', terminal);
}
function ownershipFor(ctx, repo, origin, target, tail) {
  const active = new Map(), withdrawn = new Set();
  const env = ctx.env ?? {}, session = sessionOf(env), host = ownSession(ctx.launcher, env);
  const hands = host ? currentPlannerHands(repo, placeToken) : new Map();
  for (const [name, claim] of Object.entries(heldBy({...ctx, repo}).continuations ?? {})) {
    if (!claim || !NAME.test(name)) continue;
    const {token, base} = claim, branch = `refs/heads/${CHANGE_PREFIX}${name}`;
    const wt = worktreeOf(repo, CHANGE_PREFIX + name), matches = !!token && placeToken(wt) === token;
    const tip = commitOf(repo, branch);
    const defaults = [...new Set([defaultOrHead(repo), defaultPair(repo)?.local].filter(Boolean))];
    const retired = base && defaults.some(ref => {
      const acceptance = acceptedCompletionOf(repo, name, `${base}..${ref}`);
      return acceptance && (!matches || !tip || git(repo, ['merge-base', '--is-ancestor', tip, acceptance.commit], {soft: true}) !== null);
    });
    if (retired) continue;
    if (token && (!tip || (matches && !hands.has(name))) && withdrawalOf(repo, name, tip, c => c.continuation === token && c.session === session)) {
      withdrawn.add(name);
      continue;
    }
    active.set(name, {name, matches});
  }
  for (const [name, hand] of hands) {
    if (hand.launcher !== ctx.launcher.kind || hand.ref !== host.id) continue;
    const tip = commitOf(repo, `refs/heads/${CHANGE_PREFIX}${name}`);
    if (tip && hand.token && withdrawalOf(repo, name, tip, c => c.continuation === hand.token && c['planner-hand'] === plannerProof(hand))) {
      withdrawn.add(name);
      continue;
    }
    active.set(name, {name, matches: !!tip});
  }
  if (!active.size) {
    if (host && origin.kind === 'retired-child' && !hasBranch(repo, origin.name) &&
        withdrawalOf(repo, origin.name, null, c => recordedPlanner(c) === host.id)) withdrawn.add(origin.name);
    return {verifiedWithdrawal: withdrawn.has(origin.name)};
  }
  const [claim] = active.values();
  if (active.size !== 1 || origin.kind === 'ambiguous' || (origin.kind === 'active' && origin.name !== claim.name))
    throw refuse('ambiguous-origin', 'stop', 'the caller origin and its current ownership do not establish one change', tail);
  if (target === claim.name && claim.matches) return {decision: {allowed: true, mode: 'own-change', change: claim.name, origin}};
  throw refuse('active-change', 'stop', `this session owns active change ${claim.name} and cannot take unrelated intake`, tail);
}

// Validates caller origin for intake / mutating named work, carrying the validated decision without granting authority from target alone.
export function checkIntakeCaller(ctx, target = null, {top = null, tail = NOTHING_WRITTEN} = {}) {
  if (ctx?.intake) {
    if (!ctx.intake.allowed) throw refuse(ctx.intake.code ?? 'caller-refused', 'stop', `${ctx.intake.reason}.`, tail);
    return ctx.intake;
  }
  const repoTop = top ?? ctx?.repo;
  if (!repoTop || !ctx?.cwd) return null;
  const origin = inspectCallerOrigin(ctx.cwd, repoTop);
  const {decision: owned, verifiedWithdrawal} = ownershipFor(ctx, repoTop, origin, target, tail);
  if (owned) return owned;
  const branchExists = origin.kind === 'retired-child' ? hasBranch(repoTop, origin.name) : false;
  const receiptExists = origin.kind === 'retired-child' ? hasAcceptedCompletion(repoTop, origin.name) : false;
  const decision = decideIntakeCaller({origin, target, hasBranch: branchExists, hasReceipt: receiptExists, verifiedWithdrawal});
  if (!decision.allowed) throw refuse(decision.code, 'stop', `${decision.reason}.`, tail);
  return decision;
}

// The name of the session a planning route is called from: `planning · <change>` in the change's folder, `main · <change>` anywhere else
// (the main checkout, a retired change folder, or a session outside the change's folder).
export function plannerTitle(ctx, t) {
  if (ctx.intake?.mode === 'retired') return `main · ${t.name}`;
  const wt = ctx.repo ? worktreeOf(ctx.repo, CHANGE_PREFIX + t.name) : null;
  const inFolder = !!wt && !!ctx.cwd && (ctx.cwd === wt || ctx.cwd.startsWith(wt + '/'));
  return `${inFolder ? 'planning' : 'main'} · ${t.name}`;
}

// Names the calling session `name` when it runs under Paseo: one line says what happened, or null when it is no session or is already so named.
export function nameLine(ctx, name, {retiredChange = null} = {}) {
  const id = ownSession(ctx.launcher, ctx.env)?.id;
  if (!id) return null;
  try {
    const r = renameSession(ctx.launcher, id, name, {retiredChange});
    if (r.ok && r.kept) return 'session: not renamed (it keeps its own name)';
    return r.ok ? (r.same ? null : `session: renamed to ${name}`) : `session: not renamed (${r.why ?? 'failed'})`;
  } catch (e) { return `session: not renamed (${firstLine(e)})`; }
}

// The calling session, named for a planning route (plannerTitle).
const retiredForTopic = (intake, topic) => intake?.allowed && intake.mode === 'retired' && intake.retiredChange !== topic ? intake.retiredChange : null;
export function renameLine(ctx, t, {phaseOne = false} = {}) {
  return nameLine(ctx, plannerTitle(ctx, t), {retiredChange: phaseOne ? retiredForTopic(ctx.intake, t.name) : null});
}

// `govkit name <keyword>`: names the calling session `main · <keyword>`. A host that cannot name sessions says so and names nothing.
export function nameCommand(ctx, {keyword}) {
  const words = String(keyword ?? '').trim();
  if (!words) throw refuse('no-name', 'retry-safe', 'name takes a keyword: govkit name <keyword>.', NOTHING_WRITTEN);
  const intake = checkIntakeCaller(ctx, null);
  const title = `main · ${words}`, ops = operationsOf(ctx.launcher);
  if (ops.name !== true || ops.ownSession !== true) return {output: `session: not named: this host cannot name sessions, so ${title} was not set.\n`};
  if (!ownSession(ctx.launcher, ctx.env)) return {output: `session: not named: this command is not run inside a session, so ${title} was not set.\n`};
  return {output: `${nameLine(ctx, title, {retiredChange: retiredForTopic(intake, words)}) ?? `session: already named ${title}`}\n`};
}

export function cheaperPlannerPrompt(called, call, name) {
  return ['Cheaper planner (offer this with the rest):', `This session is stronger than the work calls for (the ${called}: ${call}). Offer the owner a cheaper planner, two ways, and carry on as it is if they decline:`,
      `- Change this session's model to ${call} (recommended: it keeps what has been learned; the agent changes it itself where its host has a tool for it, then runs govkit models ${name}; Paseo's agent tool takes the Paseo agent ID, not the printed session ID; on a host without a model-change tool, tell the owner how to change it).`,
      `- Hand the planning to a new session on that profile: govkit hand ${name} --unit planning --brief <file>.`,
      `Record the answer with their words, carry on included: govkit models set ${name} planner [--provider <name>] --model <id> --thinking <effort> --owner "<their words>". Say yes to changing the model.`].join('\n');
}

// The work of a started action that goes to a worker, as {what, cmd}, or null when the planning session does it itself: a first plan review at the level review
// or challenge, an execute whose tasks all name a worker in Where, a delivery review that needs a fresh session.
export function leadingWorkerTasks(tasks) {
  // A caller-provided task may leave Where out: that is ordinary worker work, not a reason to throw before grouping.
  const whereOf = x => String(x.where ?? '').trim();
  tasks = tasks.filter(x => !/^here\b/i.test(whereOf(x)));
  if (!tasks.length) return {tasks: [], remaining: false};
  // Cheap mechanical assignments are deliberately handed one at a time. They
  // must also break an ordinary group immediately before the next eligible job.
  if (tasks[0].mechanical?.eligible) return {tasks: tasks.slice(0, 1), remaining: tasks.length > 1};
  const profile = tasks[0].profile?.name ?? 'executor';
  const end = tasks.findIndex(x => x.mechanical?.eligible || (x.profile?.name ?? 'executor') !== profile);
  return {tasks: end < 0 ? tasks : tasks.slice(0, end), remaining: end >= 0};
}

function handedWork(repo, t, action, stage, dc, done = new Map()) {
  if (stage !== 'open') return null;
  let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  if (action === 'plan-review') {
    const level = planLevel(planText(repo, t.name) ?? ''), d = freshPlanDecision({repo, t, action, es, yes: ratedPlan(planText(repo, t.name)) || level !== 'check'});
    return d.fresh ? {what: `the plan review, at the level ${level}, by a fresh reviewer`, cmd: `govkit hand ${t.name} --unit plan-review`} : null;
  }
  if (action === 'delivery-review') {
    const need = dc ? needsFresh(repo, {name: t.name, es, dc, base: reviewBase(repo, t)}) : {};
    return need.fresh ? {what: `the delivery review, by a fresh session, because ${need.why}`, cmd: `govkit hand ${t.name} --unit delivery-review`} : null;
  }
  if (action === 'execute') {
    const all = parsePlan(planText(repo, t.name) ?? '').tasks.filter(x => x.n !== null), tasks = all.filter(x => !done.has(x.n));
    if (all.length && !tasks.length) return {what: 'nothing: every task is already delivered', none: true};
    // A task the plan puts in the planner's own hands stays there, a reopened repair included: the hand keeps the original Where line, and only the
    // tasks before it that a worker owns are gathered.
    const firstPlanner = tasks.findIndex(x => /^here\b/i.test(String(x.where ?? '').trim()));
    if (firstPlanner === 0) return null;
    const pending = firstPlanner < 0 ? tasks : tasks.slice(0, firstPlanner);
    const batch = leadingWorkerTasks(pending), group = batch.tasks;
    // Mixed work (a task the planner does here is still to come) keeps the full card: only all-worker execution is a short start.
    return group.length ? {what: `${group.length === 1 ? 'task' : 'tasks'} ${group.map(x => x.n).join(', ')}, each with a worker in its Where line${batch.remaining ? '; further tasks remain' : ''}`, cmd: `govkit hand ${t.name} --unit tasks --tasks ${group.map(x => x.n).join(',')}`, short: firstPlanner < 0} : null;
  }
  return null;
}
// The evidence entries already filed in a draft this session keeps: a start reads them as the intended additions of the round in hand, so a task whose
// evidence is already answered is not handed again. An entry with no summary is the fresh skeleton, not filed evidence.
function answeredDraftEntries(file) {
  try { return parseLedger(readFileSync(file, 'utf8')).entries.filter(e => hv(e, 'summary') !== ''); } catch { return []; }
}
// The key a check stores the fingerprint of the plan's rating lines under (the Meaning's fingerprint leaves them out).
const ratingsKey = t => `${planFile(t.name)} (ratings)`;
// What follows from a plan's ratings, for the card and the routes: null for a plan with none (a Review line, or no plan yet), so every step is due.
// `requirementText`: whether the plan's items hold requirement text (the delivery review's step on scenarios is due for it, on the simple path too).
// `kitText`: whether the project keeps a size list for its kit text (`kitTextOf(repo)`), which makes the proof of kit text due.
export const followsOf = (text, requirementText = false, kitText = false) => { const p = parsePlan(text ?? ''); return p.ratings?.present ? follows({...p, requirementText, kitText}) : null; };
// The conditions a draft is made under before the change is open: those of the plan draft's ratings once it holds them, else those of the first look; while neither is known,
// those of work with no ratings (beyond the simple path, as `follows` gives them).
const lookFollows = (look, kitText = false) => look && FACTORS.every(f => RATINGS.includes(look[f]?.rating)) ? {...follows({risk: look.risk.rating, openness: look.openness.rating, reach: look.reach.rating, kitText}), source: 'look'} : null;
// Work done in place: the first look all low and the session's mark in the start record. It has no planner and no place made at the yes here.
const inPlaceOf = started => !!started?.inPlace && FACTORS.every(f => phaseOneRatingsOf(started)?.[f]?.rating === 'low');
const rated = started => FACTORS.every(f => RATINGS.includes(phaseOneRatingsOf(started)?.[f]?.rating));
const revised = (dir, started) => Object.entries(started?.drafts ?? {}).some(([f, d]) => DRAFT_FILE.test(f) && existsSync(join(dir, f)) && sha1(readFileSync(join(dir, f), 'utf8')) !== d.sha1);
function itemRevisionFiles(dir, started) {
  return Object.entries(started?.drafts ?? {}).filter(([f, d]) => f.startsWith('item.') && DRAFT_FILE.test(f) && existsSync(join(dir, f)) && sha1(readFileSync(join(dir, f), 'utf8')) !== d.sha1);
}
function clearActionDrafts(dir, keep = []) {
  if (!keep.length) return rmSync(dir, {recursive: true, force: true});
  for (const f of readdirSync(dir)) if (!keep.some(([file]) => f === file)) rmSync(join(dir, f), {recursive: true, force: true});
  updateStart(dir, () => ({drafts: Object.fromEntries(keep)}));
}
const revisionPrint = (dir, files) => sha1(JSON.stringify(files.map(([f]) => [f, sha1(readFileSync(join(dir, f), 'utf8'))]).sort()));
function planningViewOf(repo, t, stage, started, text) {
  const phase = stage === 'intent' && !started?.items?.length ? 1 : 2;
  const way = inPlaceOf(started) && phase === 2 ? 'in-place' : (followsOf(text) ?? lookFollows(phaseOneRatingsOf(started)))?.way ?? 'ask-first';
  const hasOpenFindings = [...findingsOf(readLedger(repo, t.name)), ...draftFindings(draftDir(repo, t, stage))].some(f => f.status === 'open');
  const reviewPassed = stage === 'open' && Boolean(reviewedPlan(repo, t));
  const approved = stage === 'open' && (Boolean(started?.approved) || hasApproval(repo, t));
  const correctionDue = stage === 'open' && (hasOpenFindings || Boolean(correctable(repo, t)) || reviewedSinceWritten(repo, t) || (reviewPassed && (approved || Boolean(recheckDue(repo, t)))));
  return {phase, way, hasOpenFindings, correctionDue, reviewPassed, approved};
}
const phaseCard = (doc, kitRoot, planning) => renderCard(doc, 'planning', kitRoot, {planning}).replace(SLOT, '');
const holdsToDraft = (planDraft, look, kitText = false) => holdsOf(planDraft, kitText) ?? (lookFollows(look, kitText) ?? follows({kitText})).holds;
const planDraftOf = (repo, t) => { const st = stageOf(repo, t); try { return readFileSync(join(draftDir(repo, t, st === 'open' ? 'intent' : st), 'plan.md'), 'utf8'); } catch { return null; } };
// The conditions under which a ledger draft is made (`making`) or asked and checked. A draft made before the change was open is asked as it was made: the start record keeps
// the conditions with it, and they go with it into the worktree. One made for simple work whose ratings have since left the
// simple path is asked for what they now call for. Any other draft is asked by the plan's ratings.
// The draft-conditions decision over plain start-record and holds facts; `holdsOfDraft` reads the repository for them.
export function draftHolds({open = false, started = null, file = '', making = false, now = null} = {}) {
  const kept = started?.drafts?.[file];
  if (making || !kept || !('holds' in kept)) return open || making ? now : null;
  return kept.holds?.simple && now && !now.simple ? now : kept.holds;
}
export function holdsOfDraft(repo, t, file, making = false) {
  const open = stageOf(repo, t) === 'open', started = readStart(draftDir(repo, t)), now = open ? holdsFor(repo, t.name) : holdsToDraft(planDraftOf(repo, t), phaseOneRatingsOf(started), kitTextOf(repo));
  return draftHolds({open, started, file, making, now});
}
// A route decided only by steps that are not due (their `When:` does not hold) is not offered for that work.
export const routeDue = (a, r, fol) => !fol?.rated || !r.decided.length || r.name === 'blocked' || r.name === 'findings' || r.decided.some(d => { const s = a.steps.find(x => x.label === d.label); return !s || isDue(s.when?.trim(), fol.holds); });
// The routes of an action as `name → target`, with findings and blocked.
const routesOf = (a0, fol) => [...a0.routes.filter(r => routeDue(a0, r, fol)).map(r => [r.name, r.to]), ...(a0.routes.some(r => r.name === 'findings') ? [] : [['findings', FINDINGS_TARGET]]), ...(a0.routes.some(r => r.name === 'blocked') ? [] : [['blocked', BLOCKED_TARGET]])].map(([name, to]) => `${name} → ${to}`).join(' · ');

// ---- start
// The admission decision of `start` over plain next-step and plan facts; `startRun` reads the repository for them.
export function startAdmission({t, stage, action, n = {}, planOnDefault = false}) {
  const runnable = ['planning', 'plan-review', 'delivery-review'];
  if (stage === 'open' && n.held && !runnable.includes(action))
    throw refuse('held', 'stop', `${action} is refused: ${n.why}`, NOTHING_WRITTEN);
  if (stage === 'open' && !runnable.includes(action) && action !== n.action)
    throw refuse('not-next', 'stop', `the next action for ${t.label} is ${n.action ?? 'nothing (it ended)'}, not ${action}.${n.action ? ' ' + runLine(n.action, t) + '.' : ''}`, NOTHING_WRITTEN);
  if (stage !== 'open' && planOnDefault)
    throw refuse('plan-exists', 'stop', `plans/${t.name}/ is on the default branch: a plan of that name was opened before; choose another name.`, NOTHING_WRITTEN);
}
export const start = (...a) => inCommand(() => startRun(...a));
function startRun(ctx, opts) {
  const {repo, kitRoot, env} = ctx, {action} = opts, doc = load(kitRoot);
  const t = targetOf(opts.name), stage = stageOf(repo, t);
  checkIntakeCaller(ctx, t.name);
  checkAction(doc, action, t, stage, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  const config = configOf(repo, NOTHING_WRITTEN);
  // Admission.
  const n = nextOf(ctx, doc, t), ref = defaultOrHead(repo);
  startAdmission({t, stage, action, n, planOnDefault: stage !== 'open' && listAt(repo, ref, `plans/${t.name}`).length > 0});
  if (REVIEWED_ACTIONS.includes(action)) checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  if (stage === 'open' && (REVIEWED_ACTIONS.includes(action) || action === 'plan-review')) checkRatingsHeld(repo, t, NOTHING_WRITTEN);
  const dir = draftDir(repo, t, stage), prior = readStart(dir), startKey = `${t.name}:${action}`, before = heldBy(ctx).starts?.[startKey];
  {
    const pend = pendingCommit(repo, prior);
    if (pend) throw refuse('earlier-commit-pending', 'stop', `the route ${prior.recordsRoute ?? '?'} of ${prior.action} already committed to the records branch (${shortOf(repo, pend)}) and its commit in the worktree failed; take that route again to finish.`, NOTHING_WRITTEN);
    if (prior?.action && prior.action !== action && !opts.fresh)
      throw refuse('other-action-started', 'stop', `the drafts folder ${dir} belongs to ${prior.action}, which was started for ${t.label} and not finished; finish it with govkit route ${prior.action} ${t.name}, or start ${action} again with --fresh to replace the folder.`, NOTHING_WRITTEN);
  }
  let request = null;
  if (opts.request != null) request = opts.request;
  if (opts.requestFile != null) {
    try { request = readFileSync(resolve(ctx.cwd ?? repo, opts.requestFile), 'utf8'); }
    catch (e) { throw refuse('bad-request-file', 'retry-safe', `cannot read ${opts.requestFile}: ${firstLine(e)}.`, NOTHING_WRITTEN); }
  }
  const same = prior && prior.action === action && prior.target === t.label, keep = same && !opts.fresh;
  // The plan's items: the committed plan's, else those `open` recorded.
  // A plan drafted in the drafts folder with no change open: the meaning stage, drafted and not approved.
  const planPath = join(dir, 'plan.md'), planDrafted = stage !== 'open' && keep && !!prior.drafts?.['plan.md'] && existsSync(planPath);
  // At the meaning stage the items are those the place was made for (its start record), whether or not the plan is drafted.
  const items = stage === 'open' ? (parsePlan(readAt(repo, 'HEAD', planFile(t.name)) ?? '').items.length ? parsePlan(readAt(repo, 'HEAD', planFile(t.name))).items : (same ? prior.items ?? [] : [])) : same ? prior.items ?? [] : [];
  const standards = ['plan-review', 'execute', 'delivery-review'].includes(action) ? standardsFor(planText(repo, t.name)) : [];
  const look = action === 'planning' && (keep || stage !== 'intent') ? phaseOneRatingsOf(prior) : undefined;
  const planningView = action === 'planning' ? planningViewOf(repo, t, stage, same ? prior : null, stage === 'open' ? planText(repo, t.name) : planDrafted ? readFileSync(planPath, 'utf8') : null) : undefined;
  const effectiveStage = stage === 'open' ? 'open' : stage === 'meaning' || planningView?.phase === 2 || planDrafted ? 'meaning' : 'intent';
  const capabilities = items.length ? capsOfItems(repo, t.name, items)
    : opts.capability != null ? String(opts.capability).split(',').map(c => c.trim()).filter(Boolean)
    : request != null ? capabilitiesFromRequest(request, capabilityNames(repo)) : [];
  let inputs = inputsBlock(ctx, t, action, n, request, {stage: effectiveStage, capabilities, full: !!opts.full, items, config, plan: planDrafted ? {path: planPath, text: readFileSync(planPath, 'utf8')} : null});
  // The start of planning says which profile this session is measured against and where it stands: the profile the project takes requests in on for a session that
  // takes in a request, the planner's profile the ratings give for the change's planner (profileText); it stops nothing.
  if (action === 'planning') { let line; try { line = profileText(ctx, t, planningView.phase === 2 && stage === 'intent' ? 'meaning' : stage); } catch (e) { line = `The profile this project takes requests in on could not be worked out: ${firstLine(e)}.`; } inputs = inputs.replace(/\n+$/, '\n\n') + `## Profile\n\n${line}\n`; }
  if (action === 'plan-review' && unchangedReasons(repo, t).length) inputs = inputs.replace(/\n+$/, '\n\n') + `Written with --unchanged since the last plan review: ${unchangedReasons(repo, t).join('; ')}\n`;
  const told = isReviewEntry(action) ? levelText(doc, parsePlan(planText(repo, t.name) ?? ''), action, false) : '';
  if (told) inputs = inputs.replace(/\n+$/, '\n\n') + `${told}\n`;
  if (action === 'completion') inputs = inputs.replace(/\n+$/, '\n\n') + completionBlocks(ctx, t);
  else if (action === 'execute') inputs = inputs.replace(/\n+$/, '\n\n') + costBlock(ctx, t);
  // After a correction: a task with evidence, whose text in the plan and the code are as that evidence found them, needs no work.
  const done = action === 'execute' && stage === 'open' ? deliveredTasks(repo, t.name) : new Map(), allTasks = action === 'execute' && stage === 'open' ? parsePlan(planText(repo, t.name) ?? '').tasks.filter(x => x.n !== null) : [];
  // The selection is the same current one the route pinned: a named repair is not delivered from its pre-correction evidence. One whose genuine
  // current-round evidence is already committed, or filed in this round's draft, is done and is not handed again merely because the round exists.
  const filedHere = new Set();
  if (action === 'execute' && stage === 'open' && repairTasks(repo, t.name).length) {
    const repairs = repairTasks(repo, t.name), extra = answeredDraftEntries(join(dir, 'plan-ledger.evidence.md'));
    const fresh = repairFreshness(repo, t.name, {text: readLedger(repo, t.name), extra, plan: planText(repo, t.name), tree: worktreeTree(repo)});
    for (const n of repairs) {
      const was = done.get(n); done.delete(n);
      const settled = fresh.genuine.get(n);
      if (!settled) continue;
      if (was) done.set(n, was); else { done.set(n, settled.number ?? 0); filedHere.add(n); }
    }
  }
  if (done.size) inputs = inputs.replace(/\n+$/, '\n\n') + `## Already delivered\n\n${[...done].map(([n, e]) => filedHere.has(n)
    ? `- task ${n}: its evidence is filed in this round's draft and not yet committed; neither the task's text in the plan nor the code changed since. It is not handed again.`
    : `- task ${n}: evidence entry ${e}; neither the task's text in the plan nor the code changed since. It is not handed again.`).join('\n')}\n${allTasks.every(x => done.has(x.n)) ? `\nNo task needs work: take the route delivered, which needs no new evidence entry: govkit route execute ${t.name} delivered\n` : ''}`;
  // The mechanical delivery check (deliver.mjs): made at each start of a delivery review, for the corrected tasks only after an earlier review. On code an earlier check
  // covered, its proofs and the project's check are reused and the start says so; --fresh runs them again.
  const mech = action === 'delivery-review' && stage === 'open';
  let dc = null, es = [], need = null;
  if (mech) {
    try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ }
    // The same initiator as the explicit command: a host that can notify and wake a session leaves the check to a detached run, and
    // any other host checks here in the foreground, visibly. A run still going is stated, never read as a pass, and never replaced.
    const started = initiateCheck(repo, t, {ctx, fresh: opts.fresh, held: prior?.deliverCheck, stored: true});
    dc = started.dc;
    need = needsFresh(repo, {name: t.name, es, dc, base: reviewBase(repo, t)});
    inputs = inputs.replace(/\n+$/, '\n\n') + `## Mechanical check\n\n${started.reuse ? `${started.reuse}\n\n` : ''}${dc.text.replace(/^# .*\n\n/, '')}\n${whoReviews(repo, t.name, need)}\n`;
    // A short re-check: the files changed since the commit the fresh review read, not the diff.
    if (need.recheck) inputs += `\n## Changed since the fresh review (${need.recheck.since.slice(0, 9)})\n\n${filesSince(repo, t.name, need.recheck.since).join('\n') || 'no file'}\n`;
  }
  const folNow = stage === 'open' ? followsOf(planText(repo, t.name), false, kitTextOf(repo)) : null, a1 = doc.actions.find(x => x.id === action);
  const drafts = draftsOf(doc, action, stage === 'open' || planDrafted, stage === 'open' && !!opts.auto).filter(d => !draftNotDue(a1, d, folNow));
  const tip = branchTip(repo, RECORDS_BRANCH).tip, base = git(repo, ['rev-parse', '--short', 'HEAD'], {soft: true})?.trim() || 'none';
  const header = {action, route: 'pending', date: today(), session: sessionOf(env), base};
  // Nothing has been written so far. Build the drafts to write.
  const record = {action, target: t.label, stage, date: today(), head: commitOf(repo, 'HEAD'), recordsTip: tip,
    ...(stage === 'open' || planDrafted || items.length ? {items} : {}), ...(dc ? {deliverCheck: dc} : {}), drafts: {}};
  const retained = stage === 'open' && planUnapproved(repo, t) ? itemRevisionFiles(dir, prior) : [];
  const toWrite = [];
  for (const d of drafts.filter(x => x.id !== 'research')) {   // a research question waits on the planner's choice: `record new <name> question`
    const path = join(dir, d.file);
    // Before the change is open the draft is made under the conditions known now (the plan draft's ratings, else the first look), and they are kept with it.
    const due = stage === 'open' ? holdsFor(repo, t.name) : holdsToDraft(planDrafted ? readFileSync(planPath, 'utf8') : null, look, kitTextOf(repo)), kept = stage === 'open' ? {} : {holds: due};
    const old = prior?.drafts?.[d.file], untouched = old && existsSync(path) && sha1(readFileSync(path, 'utf8')) === old.sha1;
    const keepIt = keep && existsSync(path) && !(mech && d.entry === 'delivery-review' && untouched)   // an untouched delivery draft is made again from a new check
      && !(stage !== 'open' && untouched && JSON.stringify(old.holds ?? null) !== JSON.stringify(due));   // and an untouched draft whose conditions changed (the first look was given since) is made again
    if (keepIt) record.drafts[d.file] = {path, sha1: old?.sha1 ?? sha1(readFileSync(path, 'utf8')), ...(old && 'holds' in old ? {holds: old.holds} : {})};
    else {
      let text = newEntry(kitRoot, d.id, d.entry, {...header, ...(d.id === 'plan-ledger' ? {plan: t.name} : {}), ...(d.entry === 'plan-review' ? {level: planLevel(planText(repo, t.name) ?? '')} : {})}, {holds: due});
      if (d.entry === 'delivery-review' && need?.recheck) text = recheckText(ctx, text);
      else { if (d.entry === 'delivery-review' && dc) text = fillDelivery(text, dc); text = prefill(ctx, t, d.entry, text); }
      if (d.entry === 'delivery-review' && need?.recheck && dc) text = fillDelivery(text, dc);
      // Evidence already filed in this draft (by an earlier execution cycle or the loop) is kept as it was, before the fresh skeleton: a new
      // start makes the next cycle's draft, never discarding the entries a cycle settled. An unreadable file or one with no answered entry
      // keeps the old behaviour.
      if (d.id === 'plan-ledger' && d.entry === 'evidence' && existsSync(path)) {
        try {
          const answered = parseLedger(readFileSync(path, 'utf8')).entries.filter(e => hv(e, 'summary') !== '');
          if (answered.length) text = [...answered.map(e => e.raw.replace(/\n+$/, '')), text.replace(/\n+$/, '')].join(SEP) + '\n';
        } catch { /* not a ledger, or unreadable: made anew as before */ }
      }
      toWrite.push({path, text});
      record.drafts[d.file] = {path, sha1: sha1(text), ...kept};
    }
  }
  // The item and purpose drafts a restart keeps. One untouched since it was made, whose record has moved since, is made anew.
  if (keep) for (const [file, old] of Object.entries(prior.drafts ?? {})) {
    const m = DRAFT_FILE.exec(file), path = join(dir, file);
    if (!m && file.startsWith('research.') && existsSync(path)) { record.drafts[file] = {...old, path}; continue; }   // a research draft the planner made stays
    if (!m || !existsSync(path)) continue;
    const text = readFileSync(path, 'utf8'), rel = m[1] === 'item' ? itemFile(m[2]) : purposeFile(m[2]);
    if (sha1(text) === old.sha1 && (old.tip ?? null) !== (tip ?? null) && (old.tip ? readAt(repo, old.tip, rel) : null) !== readRecord(repo, rel)) {
      let fresh;
      try { fresh = draftText(ctx, m[1], m[2], readRecord(repo, rel)); } catch { continue; }   // no longer wanted: the route refuses it
      toWrite.push({path, text: fresh});
      record.drafts[file] = {path, sha1: sha1(fresh), tip};
    } else record.drafts[file] = {...old, path};
  }
  if (planDrafted) record.drafts['plan.md'] = {...prior.drafts['plan.md'], path: planPath};
  // The receipts of the drafts a restart keeps as they were.
  if (keep && prior.receipts) record.receipts = Object.fromEntries(Object.entries(prior.receipts).filter(([f]) => record.drafts[f] && !toWrite.some(w => w.path === record.drafts[f].path)));
  // What the calling session has used so far (docs/completion.md, "Cost"); a restart of the same action keeps the first reading.
  const agent = ownSession(ctx.launcher, env)?.id;
  if (look) record.phaseOneRatings = look;
  // The mark of work done in place stands on the first look, and is kept with it.
  if (look && prior?.inPlace) record.inPlace = prior.inPlace;
  // The owner's yes to what is wanted, kept with the place of simple work: its plan is recorded under it (a fresh start keeps it too: it belongs to the place).
  // Work done in place whose yes was recorded on a route that holds it keeps that yes with its mark, before any place is made.
  if ((stage === 'meaning' || (stage === 'intent' && look && (prior?.inPlace || prior?.carriedOn))) && action === 'planning' && prior?.itemYes && prior.target === t.label) record.itemYes = prior.itemYes;
  if (keep && prior.usage0) record.usage0 = prior.usage0;
  else if (ctx.launcher?.kind === 'paseo' && agent) { const u = usageOf(ctx.launcher, agent); if (u) record.usage0 = {ref: agent, ...u}; }
  if (prior?.target === t.label) for (const k of ['approved', 'yesFor', 'yesItem', 'reviewFirst', 'check', 'itemYes']) {
    if (prior[k] !== undefined) record[k] = prior[k];
  }
  // The task format a plan is held to: recorded at a fresh start and kept through opening, every plan write and every correction. A later
  // action replaces the start draft, so it is also read back from the kit-written first-plan commit when the draft no longer holds it.
  // A plan already written on its branch before a start recorded none is a plan from before the format, and keeps the old checks.
  if (action === 'planning') {
    const committed = planFormatOf(repo, t);
    if (prior?.planFormat) record.planFormat = prior.planFormat;
    else if (committed) record.planFormat = committed;
    else if (!(stage === 'open' && readAt(repo, 'HEAD', planFile(t.name)) !== null)) record.planFormat = PLAN_FORMAT;
  }
  if (keep && Array.isArray(prior.hands)) record.hands = prior.hands;
  // A kept review draft that is still as the independent reviewer returned it keeps its record.
  const ind = prior?.independent, indFile = ind ? join(dir, `plan-ledger.${ind.unit}.md`) : null;
  if (keep && ind?.unit === action && existsSync(indFile) && sha1(readFileSync(indFile, 'utf8')) === ind.sha1) record.independent = ind;
  if (prior && (!same || opts.fresh)) clearActionDrafts(dir, retained);
  for (const [file, data] of retained) record.drafts[file] = data;
  ensureExcluded(repo);
  mkdirSync(dir, {recursive: true});
  for (const w of toWrite) writeFileSync(w.path, w.text);
  updateStart(dir, () => record);
  const paths = Object.values(record.drafts).map(d => d.path);
  // The inputs this session was given at earlier starts of this plan (any action): the named ones that have not changed are not printed again.
  const given = Object.entries(heldBy(ctx).starts ?? {}).filter(([k, v]) => k.startsWith(`${t.name}:`) && v.sections).map(([, v]) => v.sections);
  const parts = splitInputs(inputs), hashes = Object.fromEntries(parts.sections.map(x => [x.title, sha1(x.text)]));
  // Work that will be handed gets a short start: the target, the findings, what is handed and how, what to do on its return, the routes. `--full` prints everything.
  let handed = opts.auto || opts.full ? null : handedWork(repo, t, action, stage, dc, done);
  // A reviewer a route (or an earlier hand) already started for this commit is not handed again: the text says so and names no command.
  const reviewUnit = handed && handed.cmd ? (action === 'plan-review' ? 'plan-review' : action === 'delivery-review' ? 'delivery-review' : null) : null, was = reviewUnit ? handedAtHead(ctx, {target: t.label, unit: reviewUnit}) : null;
  if (was) handed = {what: `${handed.what} was already handed for this commit (${was.id}, ${was.state}); it returns by itself, and no hand command is run`, started: true, short: handed.short};
  // A plan whose remaining tasks are all eligible runs in the mechanical loop: the start names it in place of the single hand, one task at a time.
  if (action === 'execute' && stage === 'open' && handed?.cmd && !was) {
    const tasks = loopQueue(repo, t.name);
    if (tasks.length) handed = {...handed, loop: true, cmd: `govkit loop start ${t.name}`,
      what: `${tasks.length === 1 ? `task ${tasks[0].n}` : `tasks ${tasks.map(x => x.n).join(', ')}`}, each handed to its own worker by the mechanical loop`};
  }
  // A short start prints no input section. A handed action whose card is printed whole (mixed work) shows its inputs as usual, so they are recorded as given.
  const shortStart = Boolean(opts.auto) || Boolean(handed && handed.short !== false);
  remember(ctx, 'starts', startKey, {head: record.head, date: today(), sections: shortStart ? before?.sections : hashes});   // an auto start prints nothing, and a short one prints no section, so they add nothing to what the session was given
  if (planningView) planningView.hasRevisionDraft = Boolean(record.drafts['governance-ledger.approval.md']);
  if (opts.auto) return {output: '', drafts: paths, dir, records: startRecords(ctx, t, dir, record, planningView)};
  // The card: whole the first time this session is given it, a line after that (unless `--full`). It is held by the kit's own text of the stage.
  // At the intent stage, with no plan drafted yet, the first look's ratings say which steps are due (a step of research beyond the repository is not, for simple work).
  const folText = stage === 'open' ? planText(repo, t.name) : planDrafted ? readFileSync(planPath, 'utf8') : null;
  const fol = followsOf(folText, action === 'delivery-review' && itemsHoldText(repo, parsePlan(folText ?? '')), kitTextOf(repo)) ?? lookFollows(look, kitTextOf(repo));
  const lvl = action === 'plan-review' ? planLevel(planText(repo, t.name) ?? '') : undefined;
  const cardStage = planningView ? undefined : stage, cardOptions = {stage: cardStage, level: lvl, follows: fol, planning: planningView};
  const key = `${action}:${planningView ? `${planningView.phase}:${planningView.way}` : cardStage}${lvl ? ':' + lvl : ''}`;
  const hash = sha1(renderCard(doc, action, kitRoot, cardOptions)), holds = !opts.full && heldBy(ctx).procedures?.[key] === hash;
  const a0 = planningView ? projectPlanning(doc, planningView) : doc.actions.find(x => x.id === action);
  const owned = ownerRoutes(a0, planningView ? null : fol)[0] ?? (action === 'planning' && stage === 'open' ? 'plan written' : undefined);
  // What is handed and what follows from it: the loop leads its own workers, so its return and the commands after it are its own.
  const handedTail = h => h.loop
    ? [`- Start it: ${h.cmd}`, '', '## When it returns', '',
      '- The loop gives each task to its own worker, runs the task\'s proof in code and files its one settled evidence entry; it wakes this session once, when every task has passed or it stops on a blocker.',
      `- Watch it: govkit loop status ${t.name}; stop it: govkit loop stop ${t.name}`,
      `- When it ends: govkit next ${t.name}, then submit the drafts and take a route.`, '']
    : [`- Hand it: ${h.cmd}`, '', '## When it returns', '',
      '- Judge the return by its entry: the summary, the findings and the cost the command prints. Do not do the work again.',
      `- Submit the drafts: govkit record submit ${t.name}`, `- Take a route: ${routesOf(a0, fol)}`, ''];
  const free = action === 'planning' && stage === 'open' ? correctable(repo, t) : null;
  // The newest delivery review round leaves corrected or accepted delivery lines: the start names the destination that answers them, not a fixed one.
  const deliveryRound = (() => { try { const round = currentDeliveryReview(readLedger(repo, t.name)); return round && deliveryCorrections(round).length ? round : null; } catch { return null; } })();
  let hint = '';
  let rounds = null; if (free && stage === 'open') { try { rounds = roundsSince(readLedger(repo, t.name)); } catch { /* the route refuses it */ } }
  if (owned && free && rounds?.count >= STOP_AT) hint = `\nThe owner's answer is needed first: ${rounds.count} rounds of findings or blocks (entries ${rounds.entries.join(', ')}) have passed since the owner last answered. Show them what keeps failing and why, then pass their words: govkit route ${action} ${t.name} "corrected" --owner "<their words>"\n`;
  else if (owned && free) hint = `\nThe Meaning is unchanged since its approval (${shortOf(repo, free)}). A correction of the tasks needs no owner and no new review: govkit route ${action} ${t.name} "corrected"; it goes to execute, or to the delivery review when every task is delivered.${deliveryRound ? ` A corrected or accepted delivery line is answered by govkit route ${action} ${t.name} "delivery corrected": =review returns to the delivery review, and =<approved task> reopens that task and goes to execute (an accepted line takes =review only).` : ''}\nIf you change the Meaning, check the drafts before you ask the owner: govkit route ${action} ${t.name} "${owned}" --check\n`;
  else if (owned) hint = `\nBefore you ask the owner, check the drafts. The check exits 0 and prints the text to put to the owner: govkit route ${action} ${t.name} "${owned}" --check\n`;
  const drafted = `\nThe drafts are in ${shownPath(ctx, dir)}.\n\n${startRecords(ctx, t, dir, record, planningView)}`;
  let full;
  if (handed && handed.short !== false) {
    const found = parts.sections.find(x => x.title === 'Open findings')?.text ?? '## Open findings\n\nnone';
    full = [`# Start (short, the work is handed): ${action} for ${t.label}`, '', parts.head.replace(/^# .*\n+/, '').trimEnd(), '', found, '',
      ...(done.size ? ['## Already delivered', '', ...[...done].map(([n, e]) => `- task ${n}: evidence entry ${e}; neither its text in the plan nor the code changed since`), ''] : []),
      '## What will be handed', '', `- ${handed.what}`, ...(handed.none ? [`- Take the route, which needs no new evidence entry: govkit route ${action} ${t.name} delivered`, ''] : handed.started ? [''] : handedTail(handed)),
      `To print the plan, the items, the requirements, the standards and the card: govkit start ${action} ${t.name} --full`].join('\n') + '\n' + `\nThe drafts are in ${shownPath(ctx, dir)}.\n` + hint;
  } else {
    const card = holds ? renderCard(doc, action, kitRoot, {notice: `You hold the ${action} card (printed earlier in this session). To print it again: govkit start ${action} ${t.name} --full`})
      : renderCard(doc, action, kitRoot, {...cardOptions, standards, where: whereOf(ctx, a0, t, cardStage, record.drafts)});
    if (!holds) remember(ctx, 'procedures', key, hash);
    // The inputs go where the card has its slot (a function replacer: project text may hold `$` sequences).
    // A restart after commits: the inputs that changed since this session's last start, the others in a line each.
    // What this session was given: by an earlier start of this action (any input), or of another action of this plan (the named inputs).
    const known = (title, h) => before?.sections?.[title] === h || (NAMED_INPUTS.includes(title) && given.some(g => g[title] === h));
    const shown = (before?.sections || given.length) && !opts.full && !opts.fresh ? changedInputs(parts, known, sha1, {action, name: t.name}) : inputs;
    // Mixed work keeps this card whole and names the next hand below it: that is a recommendation, not a short start.
    const recommend = !handed ? '' : ['', '## What will be handed', '', `- ${handed.what}`, ...(handed.none ? [`- Take the route, which needs no new evidence entry: govkit route ${action} ${t.name} delivered`, ''] : handed.started ? [''] : handedTail(handed)), ''].join('\n');
    full = card.replace(SLOT, () => shown.replace(/\n+$/, '\n')) + recommend + drafted + hint;
  }
  const named = action === 'planning' || stage === 'open' ? renameLine(ctx, t, {phaseOne: action === 'planning' && stage === 'intent'}) : null;
  if (named) full = `${named}\n\n${full}`;   // first, so the last lines stay the next command
  // A long output names the next command in its first lines too: the drafts' submit, then the route its last lines give.
  const route1 = /govkit route [^\n]*?(?= *\n|$)/m.exec(hint)?.[0], nextLine = full.split('\n').length > LONG_START ? `Next command: govkit record submit ${t.name} (after you answer the drafts)${route1 ? `; then ${route1}` : ''}\n` : '';
  full = `This output is ${full.split('\n').length + 1 + (nextLine ? 1 : 0)} lines. Read it whole.\n${nextLine}\n${full}`;   // the count: the lines below, the notice and its blank line (the text ends in a newline)
  return {output: full, drafts: paths, dir};
}

// ---- route
const ledgerCount = text => { try { return listEntries(text ?? '').length; } catch { return 0; } };
// yes when the Meaning at HEAD equals the Meaning at the newest `plan written` commit of this plan on its branch.
export function meaningUnchanged(repo, t) {
  const written = writtenPlan(repo, t);
  if (!written) return false;
  const at = ref => { const o = git(repo, ['show', `${ref}:${planFile(t.name)}`], {soft: true}); return o === null ? null : approvedOf(o); };
  const now = at('HEAD'), then = at(written.commit);
  return now !== null && now === then;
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
// Compare with the latest approval, or a later recorded wording-only revision of it.
const hasApproval = (repo, t) => { try { return parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries.some(e => hv(e, 'kind') === 'approval'); } catch { return false; } };
function approvedMeaning(repo, t) {
  const approval = approvalCommit(repo, t), text = planText(repo, t.name);
  if (!approval || text === null || readAt(repo, approval, planFile(t.name)) === null) return null;
  const wording = trailersWhere(repo, `${approval}..HEAD`, '^Govkit-Meaning-Unchanged: ', c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label && c['meaning-unchanged']);
  const baseline = wording?.commit ?? approval, saved = readAt(repo, baseline, planFile(t.name));
  if (saved === null) return null;
  const then = approvedOf(saved);
  return then !== null && approvedOf(text) === then ? baseline : null;
}
// yes when a plan review (passed or findings) was routed after the newest `plan written`: the Meaning as written has been reviewed.
const reviewedSinceWritten = (repo, t) => {
  const written = writtenPlan(repo, t), review = trailersWhere(repo, refOf(t), '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.target === t.label);
  return !!written && !!review && git(repo, ['merge-base', '--is-ancestor', written.commit, review.commit], {soft: true}) !== null;
};
// The newest `plan written` commit when a tasks-only correction may take the route `corrected`: the Meaning is as approved and has been reviewed.
const correctable = (repo, t) => reviewedSinceWritten(repo, t) ? approvedMeaning(repo, t) : null;
// The plan as it was in the commit that added the newest approval entry to the plan's ledger, or null.
function approvalCommit(repo, t) {
  const rel = planLedger(t.name), count = ref => { try { return parseLedger(readAt(repo, ref, rel) ?? '').entries.filter(e => hv(e, 'kind') === 'approval').length; } catch { return 0; } };
  return (git(repo, ['log', '--format=%H', 'HEAD', '--', rel], {soft: true}) ?? '').split('\n').filter(Boolean).find(x => count(x) > count(`${x}^`)) ?? null;
}
function approvedPlan(repo, t) {
  const c = approvalCommit(repo, t);
  return c ? readAt(repo, c, planFile(t.name)) : null;
}
// A rating lower than at the approval, or a Path line that was not there, needs a `govkit level` commit since the approval that holds the owner's words for it
// (its trailer `Govkit-Level: <what was set> · set by the owner: <words>`). The rating lines are outside the approved Meaning, so this is what keeps an agent from
// lowering one by editing the plan. Checked against the committed plan and the one in the worktree; a plan with no ratings at the approval is not checked.
// The session against the planner's profile the work's ratings call for: {st, covered}, or null while the work has no ratings or nothing can be worked out.
function plannerStanding(ctx, t) {
  try {
    const ratings = ratingsOf(ctx.repo, t.name);
    if (!ratings) return null;
    const st = standing(ctx, ratings);
    return {st, covered: choiceCovers(ctx.repo, t.name, st.called, kitRoles(ctx.kitRoot))};
  } catch { return null; }
}
// The profile line a start of planning prints. Only a session that takes in a request (no place is made for the change yet) is measured against the profile the
// project takes requests in on. Once the change has its place, the session that starts planning there is its planner (the one the kit started, or the session
// that carries on as the planner or does the work in place), and it is measured against the planner's profile the work's ratings give: the profile the kit
// started it on, and the measure by which `plan written` refuses a weaker session (plannerStanding). It stops nothing.
function profileText(ctx, t, stage) {
  if (stage === 'intent') return intakeText(ctx);
  let planning = null, ratings = null, first;
  try { ratings = ratingsOf(ctx.repo, t.name); planning = ratings ? plannerStanding(ctx, t) : null; first = planning ? standingText(ctx, t.name, ratings) : null; } catch { planning = null; }
  if (!planning || !first) return intakeText(ctx);
  const {st, covered} = planning, started = readStart(draftDir(ctx.repo, t, stage));
  // The profile the kit started this change's planner on, from the record of that hand-over.
  let kit = null; try { const h = started?.planner?.hand; if (h) kit = JSON.parse(readFileSync(join(changeFolder(ctx.repo, t.name), HAND, h, 'hand.json'), 'utf8')).profile ?? null; } catch { /* no record: not said */ }
  // Work done in place after its yes: no ask follows, so nothing about the model is put to the owner.
  if (started?.target === t.label && inPlaceOf(started) && started.itemYes?.words)
    return `${standingLine(st)}\nThis session does the work of ${t.name} in place, with no planner, and the owner's yes is recorded: nothing more is asked for this work, its model included.\n${readingLimitLine(ctx.repo)}`;
  const who = `This session is the planner of ${t.name}`;
  const tail = st.state === 'enough' ? ' It is on the right profile: ask the owner nothing about its model.'
    : covered ? ' Ask the owner nothing more about its model.'
    : st.state === 'weaker' ? ' The route plan written is refused from it until the owner\'s answer is recorded.' : '';
  return `${first}\n${who}, so it is measured against the planner's profile the work's ratings give${kit && kit === st.called ? ', which is the profile the kit started it on' : ''}, not against the profile this project takes requests in on.${tail}\n${readingLimitLine(ctx.repo)}`;
}
// Whether the planner can be started at the yes that makes the place: the branch and folder are free (the refusals makePlace makes), the host can start a session, and the planner's profile resolves (the first steps of startPlanner). Checked before the route writes, so that when it cannot, this session is compared with the planner's profile as before.
// The line of the item ask that names the planner: its profile, model and effort and the ratings that picked it, from the first look. Simple work has it too, since it goes to a planner.
// Empty for work done in place (`inPlace`: its mark), which has no planner, and where the host cannot start a planner.
function plannerLine(ctx, t, look, inPlace = false) {
  if (!look || !canStartPlanner(ctx.launcher) || (inPlace && FACTORS.every(f => look[f]?.rating === 'low'))) return '';
  try {
    const r = resolveRole(ctx.kitRoot, UNIT_WORKFLOW.planning, {repo: ctx.repo, env: ctx.env, plan: t.name, ratings: ratingWords(look), choice: null});
    return r.profile ? `Planner: when you say yes, it starts on the ${r.profile} (${r.provider} · ${r.model}${r.thinking ? ` · ${r.thinking}` : ''}), picked by ${r.profileWhy}.` : '';
  } catch { return ''; }
}
export function checkRatingsHeld(repo, t, tail) {
  // A plan reviewed before the owner's yes has no approval yet: its ratings are held from its first `plan written` on the branch.
  const unapproved = noPlanApproval(repo, t), approval = approvalCommit(repo, t) ?? (unapproved ? writtenFirst(repo, t)?.commit : null); if (!approval) return;
  const then = parsePlan(readAt(repo, approval, planFile(t.name)) ?? '').ratings; if (!then.present) return;
  // The yes to what is wanted is no approval of the plan's ratings, and a plan not yet approved has none: each rating is held at the highest it has been since, so a raise is not undone without the owner.
  if (unapproved) for (const c of (git(repo, ['log', '--format=%H', `${approval}..HEAD`, '--', planFile(t.name)], {soft: true}) ?? '').split('\n').filter(Boolean)) {
    const r = parsePlan(readAt(repo, c, planFile(t.name)) ?? '').ratings;
    for (const f of FACTORS) if (RATINGS.indexOf(r[f]?.rating) > RATINGS.indexOf(then[f].rating)) then[f] = r[f];
  }
  const owned = new Set(), log = git(repo, ['log', '--format=%B%x1e', `${approval}..HEAD`, '--grep=^Govkit-Level: '], {soft: true}) ?? '';
  for (const piece of log.split('\x1e')) for (const l of piece.split('\n')) {
    const m = /^Govkit-Level: (.*?) · set by the owner: \S/.exec(l);
    if (m) for (const w of m[1].toLowerCase().split(/[\s,]+/)) owned.add(w);
  }
  const bad = [];
  for (const [where, text] of [['the plan', readAt(repo, 'HEAD', planFile(t.name))], ['the plan in the worktree', planText(repo, t.name)]]) {
    if (text === null || text === undefined) continue;
    const now = parsePlan(text).ratings, low = rating => RATINGS.indexOf(rating);
    for (const f of FACTORS) if (low(now[f].rating) < low(then[f].rating) && !owned.has(f)) bad.push(`${f} is ${now[f].rating || 'missing'} in ${where}, lower than ${then[f].rating} ${onlyItemYes(repo, t) ? 'since the yes to what is wanted' : unapproved ? 'since the plan was written' : 'at the approval'}`);
    if (now.path.line && !then.path.line && !owned.has('simple')) bad.push(`${where} has a Path line that the approved plan did not`);
  }
  if (bad.length) throw refuse('rating-lowered', 'stop', `${[...new Set(bad)].join('; ')}, and no \`govkit level\` commit holds the owner's words for it. Put the lines back, or ask the owner and give their words: govkit level ${t.name} <risk|openness|reach> <rating> --owner "<their words>" (or simple).`, tail);
}
const pathsOf = (repo, commit) => git(repo, ['show', '--name-only', '--format=', commit]).split('\n').filter(Boolean).join(', ');

// A plan with ratings always has a first review by a fresh reviewer (the simple path, which has none, is never at a plan review); only a Review line at the level check lets the planner review it.
const ratedPlan = text => Boolean(parsePlan(text ?? '').ratings?.present);
const isReviewEntry = x => x === 'plan-review' || x === 'delivery-review';
// Whether a plan review (`action`, with the plan's ledger entries `es`) needs a fresh reviewer, and why: once an independent review of this action is committed
// on the branch, a later one, a re-review of corrections, may be made in context. After a revised Meaning that holds only when the newest approval entry says
// `re-check: in context: …`. A plan with over half of its Meaning replaced since the last review is new: its review is a first review. `yes`: the level needs one.
function planNeedsFresh(repo, t, action, es, yes) {
  return freshPlanDecision({repo, t, action, es, yes});
}
// On every route of a review action (hand-over.md, "Independent review"). Returns the owner's words when they let the planner review in context what needed a fresh reviewer.
function checkIndependent(repo, t, action, dir, started, name, owner) {
  const head = commitOf(repo, 'HEAD'), ind = started.independent;
  const held = ind && ind.unit === action, taken = held && ind.head === head, file = `plan-ledger.${action}.md`;
  let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  // A plan review: a fresh reviewer for a first review at the level review or challenge. A delivery review: see needsFresh (deliver.mjs).
  const level = planLevel(readAt(repo, 'HEAD', planFile(t.name)) ?? ''), delivery = action === 'delivery-review';
  const need = delivery ? needsFresh(repo, {name: t.name, es, dc: started.deliverCheck, base: reviewBase(repo, t)}) : null, yes = delivery ? !!need.fresh : ratedPlan(readAt(repo, 'HEAD', planFile(t.name))) || level !== 'check';
  const again = `Run govkit hand ${t.name} --unit ${action} again for a new one.`;
  let text = null; try { text = readFileSync(join(dir, file), 'utf8'); } catch { /* absent */ }
  let reviewer = '';
  try { reviewer = text === null ? '' : parseLedger(text).entries.map(e => hv(e, 'reviewer')).find(v => /^independent/.test(v)) ?? ''; } catch { /* the parse check says why */ }
  // A review taken from a worker is committed as written; the caller may instead review in its own name when the plan allows it.
  if (held && (text === null || sha1(text) !== ind.sha1) && (reviewer || yes || text === null))
    throw refuse('review-edited', 'stop', `the draft ${file} is not as the independent reviewer returned it; an independent review is committed as it was written. ${again}`);
  if (reviewer && !taken) throw refuse('not-independent', 'retry-safe', `the draft ${file} says "reviewer: ${reviewer}", but no independent review was returned for this commit; take the review in this context (the command writes the reviewer line), or hand the review: govkit hand ${t.name} --unit ${action}.`);
  if (taken || !['passed', 'findings'].includes(name)) return null;
  if (delivery) {
    if (need.missing) throw refuse('no-mechanical-check', 'retry-safe', `no mechanical check was made for this commit; run: govkit deliver-check ${t.name}.`);
    if (!need.fresh) return null;
    if (owner) return owner;
    throw refuse('needs-independent', 'stop', `${need.why}; this review is independent: run govkit hand ${t.name} --unit ${action}, or, if the owner says the planner may review it, route again with --owner "<their words>".`);
  }
  const decision = freshPlanDecision({repo, t, action, es, yes});
  if (decision.fresh)
    throw refuse('needs-independent', 'stop', decision.why === 'replaced' ? `over half of the Meaning was replaced since the last plan review, so the plan is new and its review is a first review, independent: run: govkit hand ${t.name} --unit ${action}.`
      : decision.why === 'first' ? (ratedPlan(readAt(repo, 'HEAD', planFile(t.name))) ? `the plan has ratings, so its first review is by a fresh reviewer (level ${level}); run: govkit hand ${t.name} --unit ${action}.` : `the plan's Review line gives this review the level ${level}, which needs an independent review; run: govkit hand ${t.name} --unit ${action}.`)
        : decision.why === 'beyond' ? `the revised Meaning's re-check line asks for a fresh reviewer (${decision.reason}); the re-review is independent: run: govkit hand ${t.name} --unit ${action}.`
          : `the Meaning was revised after the last plan review, and its approval entry does not say "re-check: in context: <why>"; the re-review is independent: run: govkit hand ${t.name} --unit ${action}.`);
  return null;
}

// The usage trailers of a route (docs/completion.md, "Cost"): the calling session's use since the start, and each worker taken.
export function usageTrailers(ctx, started) {
  const out = [], u0 = started?.usage0, l = ctx.launcher;
  if (u0?.ref && l?.kind === 'paseo' && ownSession(l, ctx.env)?.id === u0.ref) {
    const now = usageOf(l, u0.ref);
    if (now) out.push(`Govkit-Usage: ${usageLine({model: now.model, input: Math.max(0, now.input - (u0.input ?? 0)), output: Math.max(0, now.output - (u0.output ?? 0)), cached: Math.max(0, now.cached - (u0.cached ?? 0))})}`);
  }
  for (const id of Array.isArray(started?.hands) ? started.hands : []) {
    for (const top of [...new Set([ctx.repo, primaryTop(ctx.repo)])]) {
      let h = null; try { h = JSON.parse(readFileSync(join(top, '.govkit', 'hand', String(id), 'hand.json'), 'utf8')); } catch { continue; }
      if (h?.usage?.model) out.push(`Govkit-Worker-Usage: ${usageLine(h.usage)}`);
      // A result that came back: its kind, the minutes it ran and how it came back, for the expected time of the next of its kind.
      if (h?.state === 'returned' && typeof h.minutes === 'number' && h.minutes >= 0) out.push(`Govkit-Worker-Result: ${resultLine({kind: h.unit, minutes: h.minutes, came: h.came ?? 'later'})}`);
      break;
    }
  }
  return out;
}
const pathOf = (d, t) => d.id === 'governance-ledger' ? GOVERNANCE_LEDGER : d.id === 'research' ? RESEARCH_FILE : planLedger(t.name);
// What can be planned now: the ready items.
const readyLines = repo => { const l = itemLines(projectItems(repo, defaultOrHead(repo)), {ready: true}); return l.length ? l : ['none']; };

// The commits on the change's branch beyond its base (the default branch); null when that cannot be read.
const withdrawing0 = (action, stage, name) => action === 'planning' && stage !== 'intent' && name === 'withdrawn';
const ownCommits = repo => { const n = git(repo, ['rev-list', '--count', `${defaultOrHead(repo)}..HEAD`], {soft: true}); return n === null ? null : Number(n.trim()); };
// The governance-ledger entry of a withdrawn change: the command writes all of it (the owner's words are its authority).
// `unapproved`: the branch holds a plan and its review and no approval, so it was removed with them.
function withdrawnEntry(ctx, t, started, owner, bare, unapproved = false) {
  const {repo, kitRoot, env} = ctx, items = (started.items ?? []).join(', ') || 'none', branch = `${CHANGE_PREFIX}${t.name}`;
  const why = unapproved ? `no approval was recorded on ${branch}, so it was removed with the plan and its review` : `nothing was committed on ${branch}, so it was removed`;
  let raw = newEntry(kitRoot, 'governance-ledger', 'withdrawn', {action: 'planning', route: 'withdrawn', date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD'), authority: owner || '(the owner, asked after this check)',
    summary: `the plan ${t.name} was withdrawn${bare ? `; ${why}` : `; ${branch} holds commits and was kept`}`, concerns: items});
  raw = raw.replace(/(^## What was withdrawn\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, head) => `${head}The plan ${t.name}, for the items ${items}. ${bare ? `${unapproved ? `No approval was recorded on ${branch}, so the command removed the branch, with the plan and its review, its worktree, its drafts and its workspaces.` : `Nothing was committed on ${branch}, so the command removed the branch, its worktree, its drafts and its workspaces.`}` : `${branch} holds commits, so the command kept it and its worktree.`}`);
  const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]);
  if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the withdrawn entry: ${bad[0]}.`);
  return raw;
}

// The commit that added each plan-ledger entry, by entry number: the first commit on this branch whose ledger holds it (a plan's ledger is short).
function addedCommits(repo, t) {
  const commits = (git(repo, ['log', '--reverse', '--format=%H', 'HEAD', '--', planLedger(t.name)], {soft: true}) ?? '').split('\n').filter(Boolean), out = new Map();
  for (const h of commits) {
    let es = []; try { es = parseLedger(readAt(repo, h, planLedger(t.name)) ?? '').entries; } catch { continue; }
    for (const x of es) if (!out.has(x.number)) out.set(x.number, h);
  }
  return out;
}

// The gate a passing delivery verdict passes: one active check generation, then each task's current evidence with a verified proof, a
// base at or after the plan review, and an authority the commands write. A refusal names what is missing; it never substitutes a guess.
function passEvidenceGate(repo, t) {
  const run = readRun(repo, t.name);
  if (run && ['starting', 'running', 'uncertain'].includes(run.state))
    throw refuse('check-running', 'stop', `the delivery check of ${t.name} is ${run.state} (run ${run.id}); a passing verdict waits for its terminal result: govkit next ${t.name} --timed.`);
  if (run && run.state !== 'passed')
    throw refuse('check-unfinished', 'stop', `the last delivery check of ${t.name} ${run.state} (run ${run.id}); a passing verdict needs a passing check of this code: govkit deliver-check ${t.name}.`);
  let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  const ledgerText = readAt(repo, 'HEAD', planLedger(t.name)) ?? '';
  // The same round rule as the delivered route: the current correction's named repairs need genuine current-round evidence.
  const left = outstandingRepairs(repo, t.name, {text: ledgerText});
  if (left.length) throw refuse('repair-outstanding', 'stop', `the correction reopened ${left.length === 1 ? `task ${left[0]}` : `tasks ${left.join(', ')}`}, and ${left.length === 1 ? 'its evidence is' : 'their evidence entries are'} not genuine for this round: each needs an entry added after the correction commit, with a base at or after it and the outcome done. A passing verdict waits for that: run the repair and take the delivered route again.`);
  const tasks = parsePlan(readAt(repo, 'HEAD', planFile(t.name)) ?? '').tasks.filter(x => x.n !== null), ev = es.filter(e => hv(e, 'kind') === 'evidence');
  const rb = commitOf(repo, reviewBase(repo, t)) ?? reviewBase(repo, t), done = deliveredTasks(repo, t.name), addedBy = addedCommits(repo, t);
  for (const task of tasks) {
    const e = ev.findLast(x => Number(hv(x, 'task')) === task.n);
    if (!e) throw refuse('evidence-missing', 'stop', `task ${task.n} has no evidence entry; a passing verdict needs every task's evidence, not a promise of it: govkit next ${t.name}.`);
    const outcome = hv(e, 'outcome');
    if (outcome !== 'done') throw refuse('evidence-incomplete', 'stop', `task ${task.n}'s evidence outcome is "${outcome || 'blank'}", not done; a passing verdict needs complete evidence: run the task, or settle what is missing first.`);
    const proof = /^## Proof observed\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(e.body)?.[1]?.trim() ?? '';
    if (!proof || /^(not verified|not run|pending|unavailable)\b/i.test(proof))
      throw refuse('evidence-unverified', 'stop', `task ${task.n}'s proof is ${proof ? `not verified: ${collapse(proof)}` : 'missing'}; a worker's account is not a verified result: run the delivery check and record what it observed.`);
    const base = hv(e, 'base') || '', at = base ? git(repo, ['rev-parse', '--verify', '--quiet', `${base}^{commit}`], {soft: true})?.trim() : null;
    // A plan-only revision after the evidence (a task correction, or a review of the plan alone) moves the review base past it while the task and
    // its code stay as they were: `deliveredTasks` holds the task and its code against the commit that added this entry, so its evidence stands and
    // a pass does not need it recorded again. Whichever way it stands, the base is bound to that commit: no earlier than the plan's first write (a
    // forged root is unrelated), no later than the entry's own commit (a base after the evidence is forged in, which the review-base way would take),
    // and it must hold the code the entry was added on (its parent's; a later plan-only commit is the same code, a changed one is stale evidence).
    const written = writtenFirst(repo, t), added = at ? addedBy.get(e.number) ?? null : null;
    const genuine = !!written && git(repo, ['merge-base', '--is-ancestor', written.commit, at], {soft: true}) !== null
      && !!added && git(repo, ['merge-base', '--is-ancestor', at, added], {soft: true}) !== null;
    const afterReview = genuine && git(repo, ['merge-base', '--is-ancestor', rb, at], {soft: true}) !== null;
    const settled = genuine && done.has(task.n) && codeId(repo, t.name, at) === codeId(repo, t.name, `${added}^`);
    // A genuine deliberate red baseline (test-only, failing before the implementation, with its original proof and provenance pinned
    // to this task) is a historical observation: it stands after the later implementation or a plan-only re-review only when the
    // task's terms are unchanged and the current passing check independently proves the final behaviour.
    const termsAt = added ? (() => { try { return parsePlan(readAt(repo, added, planFile(t.name)) ?? '').tasks.find(x => x.n === task.n); } catch { return null; } })() : null;
    const termsOfTask = x => x.fresh
      ? JSON.stringify({...assignmentOf(x, {actions: x.actions}), proofText: x.proof, realizes: x.realizes, steps: x.stepsText, where: x.where, profile: x.profile})
      : [x.title, x.realizes, x.stepsText, x.proof, x.read, x.where].join('\n');
    const isTestPath = p => /(^|\/)(tests?|__tests__)\//.test(p) || /\.(test|spec)\.[cm]?[jt]sx?$/i.test(p);
    const redProof = /\b(deliberate(?:ly)?\s+red|red\s+baseline|failed\s+as\s+expected|expected\s+to\s+fail)\b/i.test(proof);
    const scope = genuine && at && added ? (git(repo, ['diff', '--name-only', '-z', '--no-renames', at, added], {soft: true}) ?? '').split('\0').filter(Boolean).filter(p => p !== `plans/${t.name}` && !p.startsWith(`plans/${t.name}/`)) : [];
    const testOnly = scope.length > 0 && scope.every(isTestPath);
    const historicalRed = genuine && redProof && testOnly && !!termsAt && termsOfTask(termsAt) === termsOfTask(task);
    if (!afterReview && !settled && !historicalRed)
      throw refuse('evidence-stale', 'stop', `task ${task.n}'s evidence was read against ${base || 'no base'}, which is neither at or after the plan review (${String(rb).slice(0, 9)}) nor the code its entry (${added ? String(added).slice(0, 9) : 'none found'}) was added on; that evidence is stale: check the correction again.`);
    const who = hv(e, 'authority') || '';
    if (!/^(none needed|yes|the owner|waived)\b/i.test(who) && !/\bthe owner\b/i.test(who))
      throw refuse('evidence-authority', 'stop', `task ${task.n}'s evidence carries the authority "${who}", which no command writes; its provenance is not established, so it cannot support a pass.`);
  }
}

// The plan-ledger entry that records the owner's answer at the third round: the command writes all of it (the owner's words are its authority).
// With no rounds (rs null) it records the owner's words given on a route that needed none; the count is not restarted.
function ownerAnswerEntry(ctx, t, owner, rs, route) {
  const {repo, kitRoot, env} = ctx, n = rs?.count ?? 0;
  let raw = newEntry(kitRoot, 'plan-ledger', 'owner-answer', {action: 'planning', route, date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD'), plan: t.name, authority: owner,
    summary: rs ? `the owner answered ${n} ${n === 1 ? 'round' : 'rounds'} of findings` : `the owner's words on the route ${route}, which needed none`});
  raw = raw.replace(/(^## Rounds answered\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, head) => `${head}${rs ? rs.entries.map(e => `- entry ${e}`).join('\n') : '- none: the route needed no owner, so no round is answered'}\n`);
  const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]);
  if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the owner-answer entry: ${bad[0]}.`);
  return raw;
}

// A session that started `action` for this target before, when it is the next action, starts it again without printing: [the start record, the line saying so], or null.
// With `any`, an action this session never started is started too when it is the next one, except planning, which the owner's request begins.
export function autoStart(ctx, t, actions, {any = false} = {}) {
  const held = heldBy(ctx).starts ?? {}, doc = load(ctx.kitRoot);
  let next; try { next = nextOf(ctx, doc, t).action; } catch { return null; }
  const action = actions.find(a => a === next && (held[`${t.name}:${a}`] || (any && a !== 'planning')));
  if (!action) return null;
  const r = start(ctx, {action, name: t.name, auto: true});
  return [readStart(draftDir(ctx.repo, t)), `started ${action} for ${t.label} again: this session started it before and it is the next action. Its card is as printed earlier (govkit start ${action} ${t.name} --full prints it).`, r.records];
}
// The reviewer a route makes due, started as `govkit hand` would: after `plan written` a plan review that needs a fresh reviewer, after `delivered` a delivery
// review that does (its start runs the mechanical check). Returns the lines to print in place of the next command, or null when nothing is due or nothing
// is to be started from here (simple work, a review in the planner's own context). A route never hands tasks. With no launcher or outside a session, or when the
// start fails or is uncertain, the route stands and the lines name what failed and the command to run by hand. Never throws.
function startReviewer(ctx, doc, t, {action, name, to}) {
  const unit = action === 'planning' && name === 'plan written' && to === 'plan-review' ? 'plan-review' : action === 'execute' && name === 'delivered' && to === 'delivery-review' ? 'delivery-review' : null;
  if (!unit) return null;
  const {repo} = ctx, l = ctx.launcher, by = `govkit hand ${t.name} --unit ${unit}`;
  const what = unit === 'plan-review' ? 'the plan review, by a fresh reviewer' : 'the delivery review, by a fresh reviewer';
  try {
    let cmd = by;
    if (unit === 'plan-review') {
      const due = handedWork(repo, t, 'plan-review', 'open', null);
      if (!due) return null;
      cmd = due.cmd;
    }
    const was = handedAtHead(ctx, {target: t.label, unit});
    if (was) return [`${what} was already handed for this commit (${was.id}, ${was.state}); no second reviewer is started`];
    const why = !l ? 'this call has no launcher' : !ownSession(l, ctx.env) ? 'this call is not inside a session the host can tell when the review is back' : null;
    if (why) return unit === 'plan-review' ? [`${what} is due, and it is not started from here (${why}); run: ${cmd}`] : [`a fresh reviewer, if one is due, is not started from here (${why}); the start of the review says who reviews: ${runLine(to, t)}`];
    if (unit === 'delivery-review') {
      // The hand-over's own start runs the mechanical check; it is started here to know whether a fresh reviewer is due, and hands the review only when it is.
      const auto = autoStart(ctx, t, ['delivery-review'], {any: true});
      if (!auto) return null;
      let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ }
      const need = needsFresh(repo, {name: t.name, es, dc: auto[0].deliverCheck, base: reviewBase(repo, t)});
      if (!need.fresh) return null;
    }
    const made = hand(ctx, {name: t.name, unit});
    const lines = made.output.split('\n').filter(x => x && !/^started \S+ for .* again: this session started it before/.test(x));
    const a = doc.actions.find(x => x.id === unit);
    return [`${what} was handed:`, ...lines,
      `When the review is back (the host tells this session, or a timed check does): run govkit next ${t.name}, judge the review by its entry, then take one of its routes: ${routesOf(a, followsOf(planText(repo, t.name), false, kitTextOf(repo)))}.`,
      `This session was not shown the review's card; to print it: govkit start ${unit} ${t.name} --full`];
  } catch (e) {
    return [`${what} was not started: ${firstLine(e).replace(/^[a-z-]+ \([a-z-]+\): /, '')}; the route stands; run: ${by}`];
  }
}
// The timed check's recovery of the delivery review: when this plan's check has ended and the delivery review is next, the reviewer
// that its completed current result makes due is started and, when a fresh one is due, handed — as the delivered route does. A check
// with no result admits nobody, and this path never starts a check of its own.
export function timedReviewRecovery(ctx, t) {
  let cleanup = {removed: [], kept: []};
  try { cleanup = retryCleanup(ctx, t); } catch { /* the timed check still reports its own state */ }
  const cleanupLines = [...cleanup.removed.map(x => `removed: ${x}`), ...cleanup.kept.map(x => `kept: ${x}`)];
  // Only a session the host can name takes a check's end: a command run from outside any session only shows the state.
  if (!ownSession(ctx.launcher, ctx.env)) return cleanupLines.length ? cleanupLines : null;
  const doc = load(ctx.kitRoot);
  let next; try { next = nextOf(ctx, doc, t); } catch { return cleanupLines.length ? cleanupLines : null; }
  if (next.action !== 'delivery-review') return cleanupLines.length ? cleanupLines : null;
  if (!readRun(ctx.repo, t.name)) return cleanupLines.length ? cleanupLines : null;
  const review = startReviewer(ctx, doc, t, {action: 'execute', name: 'delivered', to: 'delivery-review'});
  return review ? [...cleanupLines, ...review] : (cleanupLines.length ? cleanupLines : null);
}
// The routes of an action: its card's, plus the always-present findings and blocked, and for planning the owner's plan approval and the close of work done in place.
export function routesOfAction({a, action}) {
  const defaults = [{name: 'blocked', to: BLOCKED_TARGET, kind: 'blocked', decided: []}, {name: 'findings', to: FINDINGS_TARGET, kind: 're-route', decided: []},
    ...(action === 'planning' ? [{name: PLAN_APPROVED, to: 'execute', kind: 'next', decided: []}, {name: DONE_IN_PLACE, to: 'integrated', kind: 'end', decided: []}] : [])];
  return [...a.routes, ...defaults.filter(d => !a.routes.some(r => r.name === d.name))];
}
// The chosen route of an action over its card; an unknown route is refused with the routes that exist.
export function routeNamed({a, action, name}) {
  const routes = routesOfAction({a, action}), names = routes.map(r => r.name), r = routes.find(x => x.name === name);
  if (!r) throw refuse('no-such-route', 'retry-safe', `"${name}" is not a route of ${action}; the routes are: ${names.join(', ')}${didYouMean(name, names)}.`);
  return {r, routes, names};
}
export function routeWorkerOutRefusal({action, name, t, outNow = []}) {
  if (!outNow.length || ['blocked', 'findings', 'withdrawn'].includes(name)) return;
  throw refuse('worker-out', 'stop', `${name} is refused: ${outNow.length === 1 ? `the worker ${outNow[0].id} (${outNow[0].unit}) handed for ${action} is still out` : `${outNow.length} workers handed for ${action} are still out: ${outNow.map(o => `${o.id} (${o.unit})`).join(', ')}`}. Look at ${outNow.length === 1 ? 'it' : 'them'}: govkit next ${t.name}; or stop ${outNow.length === 1 ? 'it' : 'each'}: ${outNow.map(o => `govkit hand stop ${o.id} --why "<reason>"`).join('; ')}. The routes blocked, findings and withdrawn stop ${outNow.length === 1 ? 'it' : 'them'} themselves.`);
}
// The delivery-correction dispositions from plain declaration, line and task facts; every refusal is the route's own.
export function dispositionsOf({declared = null, lines = [], tasks = [], reviewEntry = null}) {
  const bad = msg => refuse('bad-disposition', 'retry-safe', msg, NOTHING_WRITTEN);
  const acceptedIds = new Set(lines.filter(f => f.status === 'accepted').map(idOf));
  if (!declared?.length) throw refuse('no-disposition', 'retry-safe', `each corrected or accepted delivery line says what the delivery still needs: give --disposition <finding>=review or =<approved task>[,<task>…] (${lines.map(idOf).join(', ')}). Nothing was written.`, NOTHING_WRITTEN);
  const byId = new Map();
  for (const raw of declared) {
    const d = parseDeclaration(raw);
    if (!d) throw bad(`--disposition takes FINDING=review or FINDING=TASK[,TASK...], not "${raw}". Nothing was written.`);
    if (byId.has(d.id)) throw bad(`finding ${d.id} is given more than once; one disposition stands for each corrected or accepted delivery line. Nothing was written.`);
    byId.set(d.id, d);
  }
  const wanted = new Set(lines.map(idOf)), stale = [...byId.keys()].filter(id => !wanted.has(id));
  if (stale.length) throw bad(`the disposition${stale.length > 1 ? 's' : ''} ${stale.join(', ')} ${stale.length > 1 ? 'do' : 'does'} not answer a corrected or accepted delivery line of the current delivery review round (${[...wanted].join(', ') || 'none'}); a later review's correction needs a fresh map. Nothing was written.`);
  const missing = [...wanted].filter(id => !byId.has(id));
  if (missing.length) throw refuse('no-disposition', 'retry-safe', `the corrected or accepted delivery line${missing.length > 1 ? 's' : ''} ${missing.join(', ')} still ${missing.length > 1 ? 'say' : 'says'} what the delivery needs: give ${missing.length > 1 ? 'each' : 'it'} one --disposition <finding>=review or =<approved task>[,<task>…]. Nothing was written.`, NOTHING_WRITTEN);
  // An accepted line is not work to reopen: the review accepted it, so only the review can say what it needs next.
  for (const d of byId.values()) if (acceptedIds.has(d.id) && !d.review)
    throw bad(`finding ${d.id} is accepted, not corrected: it reopens no task, so its disposition is =review only. Nothing was written.`);
  const known = new Set(tasks.map(x => x.n));
  for (const d of byId.values()) for (const n of d.tasks) if (!known.has(n))
    throw bad(`task ${n} is not an approved task of the plan (its tasks are ${[...known].join(', ') || 'none'}); name an existing approved task, or review. Nothing was written.`);
  const order = [...byId.keys()].sort((a, b) => { const [ae, an] = a.split('.').map(Number), [be, bn] = b.split('.').map(Number); return ae - be || an - bn; });
  return {map: byId, tasks: new Set([...byId.values()].flatMap(d => d.tasks)), lines: order.map(id => dispositionLine(byId.get(id))), reviewEntry};
}
// The destination of a correction from the tasks, the done ones and whether a delivery repair reopened a task.
export function correctedTo({tasks = [], delivered = [], reopened = 0}) {
  const done = new Set(delivered), todo = tasks.filter(x => !done.has(x.n));
  return {to: reopened || !(tasks.length && todo.length === 0) ? 'execute' : 'delivery-review', todo};
}
// The check gate of an owner-decided route: plain fingerprints compared with the stored check.
export function changedDraftKeys({drafts = {}, was = null}) {
  return [...new Set([...Object.keys(drafts ?? {}), ...Object.keys(was?.drafts ?? {})])].filter(k => (drafts ?? {})[k] !== was?.drafts?.[k]);
}
export function routeCheckGate({action, name, t, stopped = false, byItem = false, drafts = null, was = null}) {
  if (!CHECKED_ROUTES.includes(name) || !stopped || byItem) return;
  if (!was || was.group !== checkGroup(name))
    throw refuse('no-check', 'stop', `no check was run for ${name}; run govkit route ${action} ${t.name} "${name}" --check, show the owner what it checked, and ask again.`);
  const changed = changedDraftKeys({drafts, was});
  if (changed.length)
    throw refuse('changed-since-check', 'stop', `${changed.join(', ')} changed since the check (an owner is asked only about what was checked); check again: govkit route ${action} ${t.name} "${name}" --check, and show the owner the changed text.`);
}
export const route = (...a) => inCommand(() => routeRun(...a));
function routeRun(ctx, opts) {
  const {repo, kitRoot, env} = ctx, {action, route: name} = opts, doc = load(kitRoot);
  const t = targetOf(opts.name, NOTHING_COMMITTED), stage = stageOf(repo, t);
  // A completion whose merge is already on the default branch: finish what an earlier call left, from any checkout,
  // also once its branch is gone (then nothing is left and the call says so).
  if (action === 'completion' && name === 'accepted' && !opts.check) { const done = finishedCompletion(ctx, t); if (done) return done; }
  checkAction(doc, action, t, stage, NOTHING_COMMITTED);
  const branch = checkout(repo, t, NOTHING_COMMITTED, stage);
  configOf(repo, NOTHING_COMMITTED);
  const a = doc.actions.find(x => x.id === action);
  const phaseOneApproval = action === 'planning' && ['intent approved', 'intent approved and planning'].includes(name);
  if (opts.start !== undefined && !phaseOneApproval) throw refuse('bad-start', 'retry-safe', '--start is only for intent approval.');
  const {r, routes} = routeNamed({a, action, name});
  // A step cannot be recorded as done while a worker handed for it is out; the three routes that give a step up stop that worker instead (below, before they commit).
  const givingUp = ['blocked', 'findings', 'withdrawn'].includes(name), outNow = outFor(ctx, {target: t.label, action});
  routeWorkerOutRefusal({action, name, t, outNow});
  if (action === 'planning' && name === PLAN_APPROVED) return planApprovedRun(ctx, opts, {t, stage, branch, doc});
  if (action === 'planning' && name === DONE_IN_PLACE) return doneInPlace(ctx, opts, {t, stage});
  // The plan is drafted in the drafts folder and checked there; the change is opened only on the owner's yes (`govkit open --approved`).
  // At the intent and meaning stages the plan is a draft in the drafts folder (`meaning` here: plan written on that draft, which only checks).
  const meaning = action === 'planning' && stage !== 'open' && name === 'plan written';
  if (meaning && !existsSync(join(draftDir(repo, t, stage), 'plan.md')))
    throw refuse('no-plan-draft', 'retry-safe', `the plan is not drafted: govkit draft ${t.name} plan --items <id>[,<id>]; the change is opened only on the owner's yes.`);
  // Simple work whose place was made at the owner's yes to what is wanted: that yes covers the plan. plan written opens the change on it (or on the
  // owner's words, for a plan put to them) and records the plan with no second ask. A plan whose ratings no longer fit the simple path is not covered:
  // with openness low (no design choice) it is recorded and reviewed under that yes, with no owner's words, and then asked on the reviewed plan (reviewFirst below);
  // with openness middle or high it is put to the owner before its review.
  if (meaning && !opts.check && stage === 'meaning' && !revised(draftDir(repo, t, stage), readStart(draftDir(repo, t, stage)))) {
    // Nothing is recorded from a session weaker than the planner's profile the plan's ratings call for, unless a recorded choice of planner covers it: checked before the change is opened.
    const standingNow = plannerStanding(ctx, t);
    if (standingNow?.st.state === 'weaker' && !standingNow.covered) throw weakerRefusal(standingNow, t, name);
    const st = readStart(draftDir(repo, t, stage)), draftText = readFileSync(join(draftDir(repo, t, stage), 'plan.md'), 'utf8'), fol = followsOf(draftText, false, kitTextOf(repo));
    if (st?.itemYes?.words && st.action === 'planning' && st.target === t.label && !(fol?.path !== 'simple' && fol?.way === 'review-first' && opts.owner === undefined)) {
      if (fol?.path !== 'simple')
        throw refuse('not-simple', 'owner-action', `the plan's ratings no longer fit the simple path, so the owner's yes to what is wanted ("${st.itemYes.words}") does not cover it: the plan has a design choice, so it is put to the owner before its review and before anything is built. Check it (govkit route planning ${t.name} "plan written" --check), ask the owner, then govkit open ${t.name} --items ${(st.items ?? []).join(',') || '<id>'} --approved "<their words>".`);
      const words = collapse(opts.owner);
      const opened = openRun(ctx, {name: t.name, items: (st.items ?? []).join(','), approved: words || st.itemYes.words}, {itemYes: words ? null : st.itemYes});
      const rest = routeRun(ctx, opts);
      return {...rest, output: `${opened.output.split('\n').filter(l => /^(opened|worktree): /.test(l)).join('\n')}\n${rest.output}`};
    }
  }
  // A plan beyond the simple path with openness low, its tasks written, is reviewed before the owner is asked: plan written needs no owner's words. It is checked whole
  // first; then the plan moves into the change's folder and is committed there with its ledger and no approval, and the fresh reviewer is started.
  // Simple work whose plan's ratings left the simple path for this way goes the same way, under the yes to its item that the start record holds.
  // The plan review sees the drafted revisions, but they stay drafts until the reviewed plan's approval.
  const reviewFirst = meaning && opts.owner === undefined
    && followsOf(readFileSync(join(draftDir(repo, t, stage), 'plan.md'), 'utf8'))?.way === 'review-first'
    && (stage === 'meaning' || !canStartPlanner(ctx.launcher));
  if (reviewFirst && !opts.check) {
    routeRun(ctx, {...opts, check: true});   // the whole plan, its tasks too, as the route on the branch will check it; nothing is written yet
    const st = readStart(draftDir(repo, t, stage)), draftPath = join(draftDir(repo, t, stage), 'plan.md'), planDraft = readFileSync(draftPath, 'utf8');
    const opened = openRun(ctx, {name: t.name, items: (st.items ?? []).join(',')}, {reviewFirst: true});
    let rest;
    try { rest = routeRun(ctx, opts); }
    catch (e) {
      // Nothing was committed on the branch: the plan goes back to the drafts, and the place is as it was before.
      const now = draftDir(repo, t, 'open');
      try { rmSync(join(opened.worktree, 'plans', t.name), {recursive: true, force: true}); writeFileSync(join(now, 'plan.md'), planDraft); updateStart(now, () => st); } catch { /* the refusal below says what failed */ }
      throw e;
    }
    return {...rest, output: `${opened.output.split('\n').filter(l => /^(opened|worktree): /.test(l)).join('\n')}\nno ask: the plan has no design choice, so it is reviewed before the owner is asked once, on the reviewed plan\n${rest.output}`};
  }
  if (meaning && !opts.check)
    throw refuse('not-open', 'retry-safe', `${stage === 'meaning' ? `the plan of ${t.label} is not approved` : 'no change is open'}, and the owner's yes opens it: check the plan draft (govkit route planning ${t.name} "plan written" --check), ask the owner, then govkit open ${t.name} --items <id>[,<id>] --approved "<their words>"; write the tasks in the worktree and take plan written there.`);
  if (action === 'planning' && stage !== 'intent' && name.startsWith('intent approved'))
    throw refuse('not-at-intent', 'retry-safe', `the change ${CHANGE_PREFIX}${t.name} ${stage === 'open' ? 'is open' : 'has its place, and its item was approved at the yes that made it'}, so the intent is committed with the plan: take plan written; the routes here are plan written, withdrawn, findings, blocked.`);
  // The start record.
  const dir = draftDir(repo, t, stage), planNow = () => meaning ? readFileSync(join(dir, 'plan.md'), 'utf8') : planText(repo, t.name) ?? '';
  // The tasks whose current implementation and latest evidence both say done; an older or incomplete evidence entry cannot stand for a completed task.
  const doneTasksNow = () => {
    const done = deliveredTasks(repo, t.name, {plan: planNow(), tree: worktreeTree(repo)});
    let es = [];
    try { es = parseLedger(readLedger(repo, t.name)).entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { return done; }
    for (const n of [...done.keys()]) {
      const e = es.findLast(x => Number(hv(x, 'task')) === n);
      if (!e || !/^done\b/i.test(hv(e, 'outcome'))) done.delete(n);
    }
    // This round's named repairs stay outstanding whatever earlier evidence says.
    for (const n of repairTasks(repo, t.name)) done.delete(n);
    return done;
  };
  {
    const fol = followsOf(planNow(), action === 'delivery-review' && itemsHoldText(repo, parsePlan(planNow())), kitTextOf(repo));
    const projected = action === 'planning' ? projectPlanning(doc, planningViewOf(repo, t, stage, readStart(dir), planNow())) : a;
    if (action === 'planning' && !['blocked', 'findings', 'withdrawn'].includes(name) && !projected.routes.some(x => x.name === name))
      throw refuse('route-not-due', 'retry-safe', `"${name}" is not due; the routes are: ${routesOf(projected, null)}.`);
    if (action !== 'planning' && !routeDue(a, r, fol)) throw refuse('route-not-due', 'retry-safe', `"${name}" is decided only by steps that are not due for this work (the plan's ratings put it on the ${fol.path} path); the routes offered are: ${routes.filter(x => routeDue(a, x, fol)).map(x => x.name).join(', ')}.`);
  }
  let started = readStart(dir), auto = null;
  if (!started || started.action !== action || started.target !== t.label) { auto = opts.check ? null : autoStart(ctx, t, [action]); started = auto ? auto[0] : null; }
  if (phaseOneApproval && started?.action === action && started.target === t.label && !rated(started))
    throw refuse('no-phase-one-ratings', 'retry-safe', `Rate what starts now before the ask: govkit level ${t.name} risk <rating> openness <rating> reach <rating> --why "<risk reason>" --why "<openness reason>" --why "<reach reason>".`, NOTHING_WRITTEN);
  if (!started || started.action !== action || started.target !== t.label)
    throw refuse('not-started', 'retry-safe', `${action} was not started for ${t.label}; run: govkit start ${action} ${t.name}.`);
  const look = phaseOneRatingsOf(started);
  const planning = action === 'planning' && ((!phaseOneApproval && name === 'plan written') || (phaseOneApproval && !inPlaceOf(started) && (!canStartPlanner(ctx.launcher) || folderTaken(join(primaryTop(repo), worktreeDir(t.name))) || hasBranch(repo, t.name)))) ? plannerStanding(ctx, t) : null;
  if (planning?.st.state === 'weaker' && !planning.covered) throw weakerRefusal(planning, t, name);
  if (REVIEWED_ACTIONS.includes(action) || (action === 'planning' && name === 'delivery corrected')) checkReviewedPlan(repo, t, NOTHING_COMMITTED);
  // A passing verdict needs the current, complete evidence and a check that is not still running: the judgement is deferred, never weakened,
  // and no duplicate reviewer is started to get round it.
  // A passing verdict is gated on the shared readiness completion will apply: every discoverable blocker is printed at once, and
  // an absent or failed preflight cannot pass. A later revalidation refusal is still a refusal, never a completed merge.
  if (action === 'delivery-review' && stage === 'open' && name === 'passed' && !opts.check) {
    const ready = preflight(ctx, {name: t.name, check: started?.deliverCheck});
    // A missing check is the reviewer gate's refusal (no-mechanical-check), which speaks for it; every other blocker is printed here.
    const substantive = ready.blockers.filter(b => b.code !== 'evidence');
    if (!ready.ok && (started?.deliverCheck || substantive.length)) throw refuse('not-ready', 'retry-safe', `the delivery cannot pass yet: ${ready.blockers.map(b => `${b.code}: ${b.detail}`).join('; ')}.`);
    passEvidenceGate(repo, t);
  }
  if (stage === 'open') checkRatingsHeld(repo, t, NOTHING_COMMITTED);
  const earlier = pendingCommit(repo, started);
  if (earlier) {
    if (started.recordsRoute && started.recordsRoute !== name)
      throw refuse('earlier-commit-pending', 'stop', `the route ${started.recordsRoute} of ${action} already committed to the records branch (${shortOf(repo, earlier)}) and its commit in the worktree failed; take the route ${started.recordsRoute} again to finish.`);
    for (const [file, sum] of Object.entries(started.recordsDrafts ?? {})) {
      let text = null; try { text = readFileSync(join(dir, file), 'utf8'); } catch { /* missing */ }
      if (text === null || sha1(text) !== sum)
        throw refuse('earlier-commit-differs', 'stop', `the draft ${file} ${text === null ? 'is missing' : 'differs'} from what the records-branch commit ${shortOf(repo, earlier)} holds; this draft was already committed as it then was; put it back as it was and take the route again. A later change is a new entry in a later action.`);
    }
  }
  const decidedIdx = r.decided.map(d => a.steps.findIndex(s => s.label === d.label)), firstAct = a.steps.findIndex(s => s.type === 'act');
  const lenient = name === 'blocked' || name === 'findings' || ((r.kind === 're-route' || r.kind === 'end') && decidedIdx.every(i => i < (firstAct < 0 ? Infinity : firstAct)));
  const drafted = revised(dir, started), onWritten = action === 'planning' && stage === 'open' && name === 'plan written', corrects = action === 'planning' && stage === 'open' && name === 'corrected';
  // Before the owner's yes to a plan reviewed first (its ledger holds no approval of it): the plan written that the meaning stage took with no ask, and the corrections
  // of the review's findings, the Meaning's too, need no owner; the owner is asked once, on the reviewed plan (the route plan approved).
  const askFirstNow = action === 'planning' && stage === 'open' && followsOf(planNow())?.way === 'ask-first';
  const preYes = action === 'planning' && stage === 'open' && !askFirstNow && (planUnapproved(repo, t) || (onWritten && !!started.reviewFirst && !hasApproval(repo, t) && !writtenPlan(repo, t)));
  // `plan written` is for a Meaning that changed and for the first writing of the tasks: once the plan was reviewed, a Meaning as approved goes by `corrected`.
  const approvedBase = onWritten && !drafted ? approvedMeaning(repo, t) : null;
  const simpleOnlyItem = onWritten && !drafted && onlyItemYes(repo, t);
  const free = approvedBase && !(simpleOnlyItem && (followsOf(planNow())?.path !== 'simple' || protectedChanges(approvedPlan(repo, t), planNow()).length)) ? approvedBase : null;
  if (free && !preYes && reviewedSinceWritten(repo, t))
    throw refuse('use-corrected', 'retry-safe', `the Meaning is unchanged since its approval and the plan was reviewed, so a correction of the tasks needs no owner and no new review: take the route corrected (govkit route planning ${t.name} corrected).`);
  // A corrected or accepted delivery line says what the delivery still needs: `review` returns to the review, a task reopens that approved
  // task, and an accepted line takes `review` only. The option is read only here and on a mixed `corrected`; every other route rejects it
  // before anything is written.
  const declared = opts.disposition === undefined ? null : [].concat(opts.disposition);
  let disposition = null, answered = null;
  // A disposition answers a corrected or accepted delivery line: only the two correction routes take it, and `corrected` only with a real
  // task amendment. Every other route rejects it before anything is read or written, rather than swallowing it.
  if (declared !== null && !(action === 'planning' && stage === 'open' && (corrects || name === 'delivery corrected')))
    throw refuse('bad-disposition', 'retry-safe', `--disposition answers a corrected or accepted delivery line, and only the routes corrected and delivery corrected take it; "${name}" does not. Nothing was written.`, NOTHING_WRITTEN);
  // A third round with no owner answer is refused as a stop before any declaration is read: on the two correction routes the supplied
  // disposition is neither parsed nor accepted nor rejected until the owner has answered.
  const thirdRound = () => {
    let rs; try { rs = roundsSince(readLedger(repo, t.name)); } catch (e) { throw refuse('ledger-unreadable', 'stop', firstLine(e), NOTHING_WRITTEN); }
    if (rs.count < STOP_AT) return;
    if (!collapse(opts.owner)) throw refuse('owner-action', 'owner-action', `${name} is refused: ${rs.count} rounds of findings or blocks (ledger entries ${rs.entries.join(', ')}) have passed since the owner last answered. Show the owner what keeps failing and why, and ask how to go on; then take the route again with --owner "<their words>", which records their answer and starts the count again.`, NOTHING_WRITTEN);
    answered = rs;
  };
  if (action === 'planning' && stage === 'open' && (corrects || name === 'delivery corrected')) thirdRound();
  const unansweredRound = () => {
    if (collapse(opts.owner)) return false;
    try { return roundsSince(readLedger(repo, t.name)).count >= STOP_AT; } catch { return false; }
  };
  const declareDispositions = (lines, tasks, reviewEntry) => dispositionsOf({declared, lines, tasks, reviewEntry});
  const roundLine = () => { const round = currentDeliveryReview(readLedger(repo, t.name)); return {round, lines: deliveryCorrections(round)}; };
  if (corrects && opts.unchanged !== undefined) throw refuse('unchanged-refused', 'retry-safe', '--unchanged belongs to the route plan written.');
  // `corrected`: tasks corrected with the Meaning as approved, after a plan review; it goes on from the step that raised the finding, to execute or, when every task is delivered, to the delivery review.
  let corrected = null;
  if (corrects && preYes) {
    // A correction before the owner's yes: the Meaning may change too. A fresh reviewer reads it again only when more than half of the Meaning was replaced since
    // the last review; then it goes by plan written. No delivery mapping belongs here: the delivery review has not happened.
    if (declared !== null) throw refuse('bad-disposition', 'retry-safe', `--disposition answers a corrected or accepted delivery line of a delivery review, and this correction comes before the owner's yes, so there is none. Nothing was written.`, NOTHING_WRITTEN);
    if (!reviewedSinceWritten(repo, t)) throw refuse('meaning-changed', 'retry-safe', `no plan review was routed since the plan was written: the plan is reviewed before it is corrected.`);
    const last = trailersWhere(repo, refOf(t), '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.target === t.label);
    const was = approvedOf(readAt(repo, last.commit, planFile(t.name)) ?? ''), now = approvedOf(planNow()), d = was !== null && now !== null ? lineDiff(was, now) : null;
    if (d && d.changed * 2 > d.length) throw refuse('meaning-replaced', 'retry-safe', `more than half of the Meaning was replaced since the last plan review (${shortOf(repo, last.commit)}), so the plan is new and a fresh reviewer reads it: take plan written (govkit route planning ${t.name} "plan written").`);
    const bare = unexplained(readLedger(repo, t.name))[0];
    if (bare) throw refuse('no-reason', 'retry-safe', `finding ${idOf(bare)} is settled without its reason; add ` + '`· why: <one line>`' + ` to its line (as govkit finding settle ${t.name} writes it).`);
    r = {...r, to: 'planning'};
    corrected = `the plan is corrected before the owner's yes (${now === was ? 'the Meaning unchanged' : 'the Meaning too'}); it is not reviewed again, and the reviewed plan is put to the owner next: ${planYesLine(t)}`;
  } else if (corrects) {
    const same = drafted ? null : correctable(repo, t);
    if (!same) throw refuse('meaning-changed', 'retry-safe', `${drafted ? 'an item or a purpose is drafted' : approvedMeaning(repo, t) ? 'no plan review was routed since the plan was written' : 'the Meaning is not as the owner approved it'}: that goes by plan written (with --owner for a Meaning that changed), and the plan is reviewed.`);
    const bare = unexplained(readLedger(repo, t.name))[0];
    if (bare) throw refuse('no-reason', 'retry-safe', `finding ${idOf(bare)} is settled without its reason; add ` + '`· why: <one line>`' + ` to its line (as govkit finding settle ${t.name} writes it).`);
    const all = parsePlan(planNow()).tasks.filter(x => x.n !== null);
    // A mixed correction carries the delivery repair mapping too: the delivery findings are settled in this same round, and a task amendment
    // is no substitute for saying what each still needs.
    const {round, lines} = roundLine();
    if (lines.length && !unansweredRound()) {
      disposition = declareDispositions(lines, all, round.number);
      const stands = standingPlan(repo, t), then = stands ? readAt(repo, stands.commit, planFile(t.name)) : null;
      if (then === null || !taskTermsChanged(then, planNow()))
        throw refuse('bad-disposition', 'retry-safe', `the corrected or accepted delivery line${lines.length > 1 ? 's' : ''} ${lines.map(idOf).join(', ')} ${lines.length > 1 ? 'are' : 'is'} settled through corrected, but no approved task's terms changed since the standing plan${stands ? ` (${shortOf(repo, stands.commit)})` : ''}: a delivery correction goes by delivery corrected, with each line's disposition, and a repair through corrected changes the repaired task's terms. Nothing was written.`, NOTHING_WRITTEN);
    } else if (declared !== null)
      throw refuse('bad-disposition', 'retry-safe', 'corrected takes --disposition only when a real task amendment is made and the current delivery review also left corrected or accepted delivery lines; there is none here. Nothing was written.', NOTHING_WRITTEN);
    const done = doneTasksNow(), {to, todo} = correctedTo({tasks: all, delivered: [...done.keys()], reopened: disposition?.tasks.size ?? 0});
    r = {...r, to};
    corrected = `the Meaning is unchanged since its approval (${shortOf(repo, same)}): no approval, no review of the plan; ${to === 'execute' ? `${todo.length === 1 ? 'task' : 'tasks'} ${todo.map(x => x.n).join(', ') || 'none'} still ${todo.length === 1 ? 'needs' : 'need'} work${disposition?.tasks.size ? ` (the delivery repair reopens ${[...disposition.tasks].sort((a, b) => a - b).join(', ')})` : ''}` : 'every task is already delivered'}, so the target is ${to}`;
  }
  // A corrected delivery returns to the review that raised what was settled when only evidence or a decision was missing; a
  // settlement that touches the tasks, or a task whose current done evidence is missing, still goes to execute.
  if (action === 'planning' && stage === 'open' && name === 'delivery corrected') {
    const {round, lines} = roundLine();
    const raised = round ? findingsOf(round.raw, round.number) : [];
    // A task or Meaning settlement is an amendment to the plan, which this route cannot reopen: it is refused before it can promise execute.
    const real = raised.some(f => f.status === 'corrected' && ['tasks', 'meaning'].includes(touchesOf(f).value));
    if (round && real)
      throw refuse('bad-disposition', 'retry-safe', `the newest delivery review (entry ${round.number}) settled a line that touches the ${raised.some(f => touchesOf(f).value === 'meaning') ? 'Meaning' : 'tasks'}: that amends the plan, so it goes by corrected, with the task repaired in planning; delivery corrected carries a delivery line's mapping only. Nothing was written.`, NOTHING_WRITTEN);
    if (round && (lines.length || declared !== null) && !(unansweredRound() && declared === null)) {
      if (!lines.length) throw refuse('bad-disposition', 'retry-safe', `the newest delivery review (entry ${round.number}) left no corrected or accepted delivery line, so --disposition has nothing to answer; a plan or task point goes by corrected. Nothing was written.`, NOTHING_WRITTEN);
      disposition = declareDispositions(lines, parsePlan(planNow()).tasks.filter(x => x.n !== null), round.number);
    } else if (declared !== null) throw refuse('bad-disposition', 'retry-safe', 'there is no delivery review entry whose corrected or accepted delivery lines this disposition could answer. Nothing was written.', NOTHING_WRITTEN);
    // A settlement that touches the tasks or the Meaning was refused above; separated accepted, dropped and note lines are never work.
    const all = parsePlan(planNow()).tasks.filter(x => x.n !== null), done = doneTasksNow();
    const {to} = correctedTo({tasks: all, delivered: [...done.keys()], reopened: disposition?.tasks.size ?? 0});
    r = {...r, to};
  }
  // On the simple path nothing is reviewed: the plan written goes to execute.
  if (onWritten && followsOf(planNow())?.path === 'simple') r = {...r, to: 'execute'};
  // A plan review that passes a plan the owner has not approved goes to planning, which puts the reviewed plan to them; nothing is built before.
  const toAsk = action === 'plan-review' && name === 'passed' && stage === 'open' && planUnapproved(repo, t);
  if (toAsk) r = {...r, to: 'planning'};
  // `plan written --unchanged "<why>"`: a Meaning changed only in wording or an implementation detail, on a plan that holds an approval, goes back without the owner;
  // the reason is recorded in the commit's trailer and judged by the next plan review.
  const reason = opts.unchanged;
  if (reason !== undefined) {
    if (!onWritten) throw refuse('unchanged-refused', 'retry-safe', '--unchanged belongs to the route plan written.');
    if (opts.owner !== undefined) {
      let n = 0; try { n = roundsSince(readLedger(repo, t.name)).count; } catch { /* not counted here */ }
      throw refuse('unchanged-refused', 'retry-safe', `give --owner or --unchanged, not both: --unchanged is for a Meaning that needs no owner.${n >= STOP_AT ? ' After three rounds a change of wording goes as a revised Meaning, put to the owner: take plan written with --owner and no --unchanged.' : ''}`);
    }
    if (typeof reason !== 'string' || reason.trim() === '' || /[\r\n<>]/.test(reason))
      throw refuse('bad-reason', 'retry-safe', '--unchanged needs a reason in one line, with no "<" or ">": say what in the Meaning changed and why it is not a change of meaning.');
  }
  if (reason !== undefined && preYes) throw refuse('unchanged-refused', 'retry-safe', `the plan is not approved yet, so a changed Meaning needs no owner and no --unchanged: take plan written without it.`);
  const wording = reason !== undefined && !free ? (drafted || followsOf(planNow())?.path === 'simple' ? null : hasApproval(repo, t) ? reason.trim() : null) : null;
  if (reason !== undefined && !free && wording === null)
    throw refuse('unchanged-refused', 'retry-safe', drafted ? 'an item or a purpose is drafted: that needs the owner, so take plan written with --owner.' : followsOf(planNow())?.path === 'simple' ? 'the work is on the simple path, whose yes was to what is wanted: a plan that goes outside its item needs the owner, so put it to them and take plan written with --owner.' : 'the plan ledger holds no approval of the Meaning: it needs the owner, so take plan written with --owner.');
  if (wording !== null) {
    const was = approvedPlan(repo, t), differs = was === null ? [] : protectedChanges(was, planText(repo, t.name) ?? '');
    if (differs.length) throw refuse('unchanged-refused', 'retry-safe', `${differs.length > 1 ? 'the lines' : 'the line'} ${differs.map(l => `"${l}"`).join(', ')} differ${differs.length > 1 ? '' : 's'} from the approved Meaning; that is not a change in wording (a wording change is possible only in Decisions and Research relied on), so take plan written with --owner.`);
  }
  const deferredItems = !askFirstNow && (reviewFirst || preYes && (onWritten || corrects));
  const ownerless = !!free || wording !== null || corrects || (!askFirstNow && preYes && onWritten);
  const folHere = followsOf(planNow()), simpleEnd = action === 'completion' && name === 'accepted' && folHere?.path === 'simple';
  const stopped = ownerRoutes(a, folHere).includes(name) && !ownerless, kept = corrected ?? (free ? `the Meaning is unchanged since its approval (${shortOf(repo, free)}): no approval is needed to send the corrected tasks back` : wording !== null ? `the Meaning was changed in wording only, as you say: ${wording}; the plan review judges it` : null);
  // A route decided by a step that stops for the owner needs the owner's words, whatever drafts there are.
  // The owner's yes given at `open` stands for the first `plan written`, while the Meaning is as it was when they said it (the rest is held by the check's fingerprints).
  // Simple work opened on the owner's yes to what is wanted (`yesItem`): that yes covers its plan while the plan is on the simple path; no check of it is asked for.
  // The check of such a plan at the meaning stage: nothing is put to the owner; the route opens the change and records it.
  const itemCovered = !drafted && meaning && stage === 'meaning' && opts.owner === undefined && !!started.itemYes?.words && folHere?.path === 'simple';
  const byItem = !drafted && onWritten && stopped && opts.owner === undefined && !!started.yesItem?.words && !hasApproval(repo, t) && folHere?.path === 'simple';
  const yes = byItem ? collapse(started.yesItem.words) : onWritten && stopped && opts.owner === undefined && started.approved && !hasApproval(repo, t)
    && started.yesFor === sha1(approvedOf(planNow()) ?? '') ? collapse(started.approved) : '';
  const owner = collapse(opts.owner) || yes;
  if (stopped && !owner && !opts.check) {
    const was = action === 'planning' && name === 'plan written' ? approvalCommit(repo, t) : null;
    throw refuse('needs-owner', 'owner-action', `${name} is decided by the owner${was ? ` (the Meaning is not as it was when it was approved, ${shortOf(repo, was)})` : ''}; ask them, then pass their words: --owner "<their words>".`);
  }
  // The third round: a plan written that needs no new approval (the Meaning unchanged or a wording change) needs the owner's words first.
  // The two correction routes were stopped before their declaration was read.
  if (stage === 'open' && action === 'planning' && onWritten && ownerless) thirdRound();
  // planning commits what the owner wants (purposes, items, their approval) only on intent approved and plan written.
  const intentRoute = action === 'planning' && ['intent approved', 'intent approved and planning', 'plan written'].includes(name);
  // Collect the drafts.
  const collected = [], unfilled = [], allDelivered = () => {
    const all = parsePlan(planNow()).tasks.filter(x => x.n !== null), done = deliveredTasks(repo, t.name);
    for (const n of repairTasks(repo, t.name)) done.delete(n);
    return all.length > 0 && all.every(x => done.has(x.n));
  };
  for (const d of draftsOf(doc, action, stage === 'open' || meaning).filter(x => !draftNotDue(a, x, folHere))) {
    const need = needOf(d, name), path = join(dir, d.file);
    let text = null; try { text = readFileSync(path, 'utf8'); } catch { /* absent */ }
    const untouched = text === null || sha1(text) === started.drafts?.[d.file]?.sha1;
    // The check of a plan that is recorded with no ask refuses the draft the route will refuse once the change is open.
    if (!untouched && reviewFirst && d.entry === 'approval')
      throw refuse('needs-owner-route', 'retry-safe', `${d.file} records an owner decision, and this plan is recorded with no ask and reviewed before the owner is asked, so nothing is approved on this route; put the draft back as the start made it, or delete it. The owner's yes is recorded later, by the route ${PLAN_APPROVED}.`);
    if (!untouched && !stopped && ['approval', 'completion'].includes(d.entry))
      throw refuse('needs-owner-route', 'retry-safe', ownerless ? `${d.file} records an owner decision, and the Meaning needs no owner here, so nothing is approved on this route; put the draft back.` : `${d.file} records an owner decision, and the route ${name} is not one the owner decides; take the owner's route, or put the draft back.`);
    if (need === 'skip' || (action === 'planning' && !intentRoute && d.id !== 'research') || (ownerless && d.entry === 'approval')) continue;
    if (untouched) {
      // A plan's approval needs nothing written by the agent for a first approval: the command fills it from the plan.
      if (text !== null && d.id === 'plan-ledger' && d.entry === 'approval' && action === 'planning' && name === 'plan written') { collected.push({...d, path, text, commandOnly: true}); continue; }
      // Under --check the completion entry, which is written after the owner's answer, is reported and not refused; an approval entry is written before the check.
      if (opts.check && stopped && d.entry === 'completion' && (need === 'on' || (need === 'plain' && !lenient))) { unfilled.push(d.file); continue; }
      if (action === 'execute' && name === 'delivered' && d.entry === 'evidence' && allDelivered()) continue;   // every task is delivered as an earlier evidence entry found it
      if (need === 'on' || (need === 'plain' && !lenient)) throw refuse('record-missing', 'retry-safe', `the draft ${d.file} (${path}) was not filled in; fill it, or take a route that does not need it.`);
      continue;
    }
    collected.push({...d, path, text});
  }
  // The gate: a record this route commits is validated here when it was never submitted or changed since its receipt; the route refuses only for what is missing or wrong.
  {
    const files = collected.filter(d => !d.commandOnly).map(d => ({file: d.file, text: d.text, path: d.path}));
    if (intentRoute) for (const [file, old] of Object.entries(started.drafts ?? {})) {
      if (!DRAFT_FILE.test(file)) continue;
      let text = null; try { text = readFileSync(join(dir, file), 'utf8'); } catch { /* removed */ }
      if (text !== null && sha1(text) !== old.sha1) files.push({file, text, path: join(dir, file)});
    }
    const {problems, texts} = gate(ctx, {t, stage, dir, started, name: t.name, files});
    for (const d of collected) if (texts[d.file] !== undefined) d.text = texts[d.file];
    if (problems.length) throw gateRefusal(problems);
  }
  // The item and purpose drafts.
  const intent = action === 'planning'
    ? checkIntentDrafts(ctx, {t, dir, started, route: name, ownerRoute: stopped || deferredItems || action === 'planning' && !intentRoute && planUnapproved(repo, t), collect: intentRoute || deferredItems, earlier})
    : {purposes: [], items: [], overlay: {}, view: null};
  const wants = intent.purposes.length + intent.items.length;
  if (action === 'planning' && name === 'plan written' && wants === 0) {
    for (let i = collected.length - 1; i >= 0; i--) if (collected[i].id === 'governance-ledger' && collected[i].entry === 'approval') collected.splice(i, 1);
  }
  if (!phaseOneApproval && started.items?.length && intent.items.some(x => !started.items.includes(x.id)))
    throw refuse('bad-items', 'retry-safe', 'Phase 2 may revise only the starting items selected for this plan.');
  if (deferredItems && intent.purposes.length) throw refuse('needs-owner-route', 'retry-safe', 'A purpose revision needs the owner before taking this route.');
  if (wants && !deferredItems && !collected.some(d => d.id === 'governance-ledger' && d.entry === 'approval'))
    throw refuse('record-missing', 'retry-safe', `a purpose or an item is drafted, so the approval is required: fill governance-ledger.approval.md (${join(dir, 'governance-ledger.approval.md')}).`);
  if (action === 'planning' && name.startsWith('intent approved') && !wants)
    throw refuse('nothing-drafted', 'retry-safe', `intent approved records purposes and items, and no item or purpose draft was changed; draft them first: govkit draft ${t.name} item <id> or govkit draft ${t.name} purpose <capability>.`);
  if (phaseOneApproval && (!canStartPlanner(ctx.launcher) || inPlaceOf(started) || folderTaken(join(primaryTop(repo), worktreeDir(t.name))) || hasBranch(repo, t.name))) {
    const planning = plannerStanding(ctx, t);
    if (planning?.st.state === 'weaker' && !planning.covered) throw weakerRefusal(planning, t, name);
  }
  const selected = phaseOneApproval ? (opts.start === undefined ? intentSpec(repo, intent).items.slice(0, 1).map(x => x.id) : itemsOf({items: opts.start})) : [];
  if (phaseOneApproval) {
    if (name === 'intent approved and planning' && !selected.length) throw refuse('bad-start', 'retry-safe', 'Select an item to start planning.', NOTHING_WRITTEN);
    if (selected.some(id => !intent.items.some(x => x.id === id)))
      throw refuse('bad-start', 'retry-safe', '--start must name items in the drafted sequence.', NOTHING_WRITTEN);
    if (name === 'intent approved and planning' || opts.start !== undefined || inPlaceOf(started)) {
      const unavailable = selected.find(id => intent.view?.states?.[id] !== 'ready');
      if (unavailable) throw refuse('item-not-ready', 'stop', `The starting item ${unavailable} is not ready.`, NOTHING_WRITTEN);
    }
    if (inPlaceOf(started) && !inPlaceEligible(look, selected.map(id => intent.overlay[id]?.parsed)))
      throw refuse('in-place-requirement', 'stop', 'The starting items cannot be done in place. Change the selection or remove the in-place mark before the ask.', NOTHING_WRITTEN);
  }
  // The actions needing a yes that are known at the ask about what is wanted: those a plan drafted beside the item names; none where no plan is drafted.
  // The actions needing a yes that are known at the ask about what is wanted: those the approval draft lists, and those a plan drafted beside the item names.
  const knownActions = raw => { let fromPlan = []; try { const text = planNow(); fromPlan = text ? parsePlan(text).actions : []; } catch { /* none */ }
    return [...new Set([...knownOf(raw), ...fromPlan].map(collapse).filter(Boolean))]; };
  // Check each collected ledger draft.
  const parsed = [];
  for (const d of collected) {
    if (d.id === 'follow-ups') throw refuse('unsupported', 'stop', `${d.file}: a follow-up is a file of its own, and this command does not write one.`);
    let ledger;
    try { ledger = parseLedger(d.text); } catch (e) { throw refuse('draft-invalid', 'retry-safe', `${d.file}: ${firstLine(e)}.`); }
    if (ledger.title !== '' || !ledger.entries.length) throw refuse('draft-invalid', 'retry-safe', `${d.file}: it must hold entries and nothing else (each starting with an "entry:" line).`);
    for (const e of ledger.entries) {
      if (e.body.split('\n').some(l => /^entry: /.test(l))) throw refuse('draft-invalid', 'retry-safe', `${d.file}: an entry's body holds an "entry:" line; entries are separated by a line "---" with a blank line on each side.`);
      const want = {record: d.id, kind: d.entry, action, ...(d.id === 'plan-ledger' ? {plan: t.name} : {})};
      for (const [k, v] of Object.entries(want)) if (hv(e, k) !== v) throw refuse('entry-elsewhere', 'retry-safe', `${d.file}: its "${k}" is "${hv(e, k)}" but this call is for "${v}"; an entry written for other work is not committed here.`);
      const route = hv(e, 'route');
      if (route !== 'pending' && route !== name) throw refuse('entry-elsewhere', 'retry-safe', `${d.file}: its "route" is "${route}" but this call takes "${name}".`);
    }
    parsed.push({d, ledger});
  }
  // The time of the check the owner's answer follows: this call's under --check, else the stored one.
  const checkedAt = opts.check ? new Date().toISOString() : started.check?.at ?? 'not checked';
  const entries = [];   // {d, raw, body}
  for (const {d, ledger} of parsed) for (const e of ledger.entries) {
    let raw = e.raw;
    raw = setHeader(raw, 'authority', stopped && ['approval', 'completion'].includes(d.entry) ? owner || '(the owner, asked after this check)' : 'none needed');
    raw = setHeader(raw, 'date', today());
    if (hv(e, 'route') === 'pending') raw = setHeader(raw, 'route', name);
    if (d.entry === 'completion') {
      // The outcome follows the route, and the summary is the plan's first Executive summary bullet, unless the draft says otherwise.
      const blank = k => { const v = hv(parseLedger(raw).entries[0], k); return v === '' || /<[^<>]+>/.test(v); }, first = collapse(firstLine(parsePlan(planNow()).meaning['Executive summary'] ?? '').replace(/^- /, '').replace(/[<>]/g, ''));
      if (blank('outcome') && ['accepted', 'not accepted'].includes(name)) raw = setHeader(raw, 'outcome', name);
      if (blank('summary')) raw = setHeader(raw, 'summary', `${name === 'accepted' ? 'accepted' : 'not accepted'}: ${first || t.name}`.slice(0, 160));
      raw = completionEntry(raw, name);
    }
    if (d.entry === 'evidence' && hv(e, 'summary') === '' && Number.isInteger(Number(hv(e, 'task'))) && hv(e, 'task') !== '') { const k = parsePlan(planNow()).tasks.find(x => x.n === Number(hv(e, 'task'))); if (k) raw = setHeader(raw, 'summary', taskSummary(k.n, k.title)); }
    if (/^checked:.*\(written by the command\)/m.test(templateOf(kitRoot, d.id, d.entry))) raw = setHeader(raw, 'checked', checkedAt);
    if (/^recorded:.*\(written by the command\)/m.test(templateOf(kitRoot, d.id, d.entry))) raw = setHeader(raw, 'recorded', new Date().toISOString());
    if (d.id === 'plan-ledger' && d.entry === 'approval') raw = fillApproval(ctx, raw, {t, d, text: planNow(), intent, started, byItem});
    // An intent approval's "Shown to the owner" is composed from the items, whatever the draft held there.
    if (d.id === 'governance-ledger' && d.entry === 'approval' && wants) {
      const listed = [...intent.purposes.map(p => `- purpose ${p.capability}`), ...intent.items.map(x => `- item ${x.id}`)].join('\n');
      raw = raw.replace(/(^## Approved\n)([\s\S]*?)(?=\n?^## |(?![\s\S]))/m, (all, head) => `${head}${listed}\n`);   // written by the command, whatever the draft held
    }
    if (d.id === 'governance-ledger' && d.entry === 'approval' && wants) raw = fillIntentApproval(raw, intent, followUpsOf(repo).filter(f => (f.status === 'open' || f.status === 'offered') && intentCaps(intent).has(f.for)));
    if (d.id === 'governance-ledger' && d.entry === 'approval' && wants) { const shown = intentShown(intentSpec(repo, intent, raw, look, plannerLine(ctx, t, look, Boolean(started.inPlace)), {start: phaseOneApproval ? selected : undefined, inPlace: Boolean(started.inPlace), actions: knownActions(raw)})); raw = raw.replace(/(^## Shown to the owner\n)([\s\S]*?)(?=\n?^## |(?![\s\S]))/m, (all, head) => `${head}${shown}`); }
    if (/^meaning-unchanged:.*\(written by the command\)/m.test(templateOf(kitRoot, d.id, d.entry)))
      raw = setHeader(raw, 'meaning-unchanged', stage === 'open' && meaningUnchanged(repo, t) ? (unchangedReasons(repo, t).length ? `wording: ${unchangedReasons(repo, t).join('; ')}` : 'yes') : 'no');
    if (d.entry === 'plan-review') raw = setHeader(raw, 'level', planLevel(planText(repo, t.name) ?? ''));
    raw = withoutInstructions(raw);
    const fixed = parseLedger(raw).entries[0], bad = validateLedgerEntry(kitRoot, fixed, holdsOfDraft(repo, t, d.file));
    if (bad.length) throw refuse('draft-invalid', 'retry-safe', `${d.file}: ${bad[0]}.`);
    entries.push({d, raw, body: fixed.body});
  }
  // The owner's no to an open change: their words go on the records branch, not on the branch the change may lose. A change nothing
  // was committed on (nothing approved yet) is removed with it; one that holds commits is kept.
  // At the meaning stage nothing is committed on the branch, so a withdraw removes the place.
  // A change whose ledger holds no approval (a plan reviewed before the ask) is removed too, with what was committed for the review.
  const noApproval = withdrawing0(action, stage, name) && readAt(repo, 'HEAD', planLedger(t.name)) != null && approvalsAt(repo, t).length === 0;
  const withdrawing = withdrawing0(action, stage, name), bare = withdrawing && (stage === 'meaning' || ownCommits(repo) === 0 || noApproval);
  if (withdrawing) { const raw = withdrawnEntry(ctx, t, started, owner, bare, noApproval && ownCommits(repo) !== 0); entries.push({d: {id: 'governance-ledger', entry: 'withdrawn', file: '(written by the command)', text: raw}, raw, body: ''}); }
  // Words given on a route that needs none are recorded, not dropped (an answer at a stop is the other case; a review reads them as a reviewer's leave).
  const spare = !!owner && !stopped && !answered && !withdrawing && stage === 'open' && !isReview(a);
  if ((answered || spare) && !opts.check) { const raw = ownerAnswerEntry(ctx, t, owner, answered, name); entries.push({d: {id: 'plan-ledger', entry: 'owner-answer', file: '(written by the command)', text: raw}, raw, body: parseLedger(raw).entries[0].body}); }
  // An independent review (hand-over.md, "Independent review").
  if (['plan-review', 'delivery-review'].includes(action)) {
    const by = checkIndependent(repo, t, action, dir, started, name, owner);
    // The owner let the planner review in context what needed a fresh reviewer: their words go on the reviewer line.
    if (by) for (const x of entries.filter(x => x.d.entry === 'delivery-review')) x.raw = setHeader(x.raw, 'reviewer', `${hv(parseLedger(x.raw).entries[0], 'reviewer')} · the owner said: ${by}`);
  }
  // A new or changed test file over its limit (the stored check lists it) is settled before the delivery review passes: `accepted`, by the owner's yes, on a line naming it. Simple work has no acceptance, so it passes with none over.
  // A review whose entry dropped the line still has a route: `findings` writes the line into the entry.
  if (action === 'delivery-review' && stage === 'open' && ['passed', 'findings'].includes(name) && checkCurrent(repo, {name: t.name, base: reviewBase(repo, t), dc: started.deliverCheck}) && started.deliverCheck.over?.length) {
    const dc = started.deliverCheck, mineEntries = entries.filter(x => x.d.id === 'plan-ledger' && x.d.entry === 'delivery-review');
    const lines = [...findingsOf(readLedger(repo, t.name)), ...mineEntries.flatMap(x => findingsOf(x.raw, x.d.file))], slow = dc.over.filter(o => o.mark !== 'old');
    if (name === 'passed') {
      const left = folHere?.path === 'simple' ? slow : unsettled(dc.over, lines, {name: t.name, today: today()});
      if (left.length) throw refuse('slow-file', 'retry-safe', `the check lists ${left.length === 1 ? 'a test file' : 'test files'} this change added or changed over the ${dc.fileLimit} s limit: ${left.map(o => `${o.file} (${o.seconds} s in the run)`).join(', ')}. ${folHere?.path === 'simple'
        ? 'Simple work has no acceptance to allow it: trim the file, or raise the work off the simple path (govkit level) so that the owner is asked.'
        : `Settle each as a finding: trim the file and take the route findings, or let it stand and have the owner allow it (govkit finding settle ${t.name} <id> accepted --touches delivery --why "<their words>").`}`);
    } else for (const x of mineEntries) {
      const missing = slow.filter(o => !findingsOf(x.raw).some(f => namesFile(f.text, o.file)));
      if (!missing.length) continue;
      x.raw = x.raw.replace(/(^## Findings\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, head, body) => `${head}${body.replace(/\n+$/, '')}\n${missing.map(o => slowLine(o, dc.fileLimit)).join('\n')}\n`);
      x.body = parseLedger(x.raw).entries[0].body;
    }
  }
  // A named repair is cleared only by genuine current-round evidence, at the delivered route as at the passing verdict: the same rule reads the
  // draft about to be committed and the ledger as it stands. A partial submission, a pre-round base or an incomplete outcome leaves it outstanding.
  if (action === 'execute' && name === 'delivered' && stage === 'open') {
    const extra = entries.filter(x => x.d.id === 'plan-ledger' && x.d.entry === 'evidence').flatMap(x => { try { return parseLedger(x.raw).entries; } catch { return []; } });
    const left = outstandingRepairs(repo, t.name, {text: readLedger(repo, t.name), extra, plan: planNow(), tree: worktreeTree(repo)});
    if (left.length) throw refuse('repair-outstanding', 'retry-safe', `the correction reopened ${left.length === 1 ? `task ${left[0]}` : `tasks ${left.join(', ')}`}, and ${left.length === 1 ? 'it has' : 'they have'} no genuine current-round evidence: each needs an evidence entry added after the correction commit, with a base at or after it and the outcome done. Run the task and record its evidence, then take delivered again; nothing was committed.`);
  }
  // No route past an open finding of the plan's ledger (settled with `govkit finding settle`) or of a draft being committed.
  if (['plan written', 'corrected', 'delivery corrected', 'delivered', 'accepted'].includes(name) && stage === 'open') {
    const open = [...findingsOf(readLedger(repo, t.name)), ...entries.filter(x => x.d.id === 'plan-ledger').flatMap(x => findingsOf(x.raw, x.d.file))].find(f => f.status === 'open');
    if (open) throw refuse('open-findings', 'retry-safe', `${openLine(open, t.name)}.${simpleEnd ? ' Nothing was merged: the work is simple, which merges on the owner\'s yes given at the plan, and it cannot with a finding open; the owner is to be asked what to do with it (a finding that cannot be settled within what they approved stops the work for them).' : ''}`);
  }
  // Open findings.
  if (entries.some(x => x.body.split('\n').some(l => OPEN.test(l))) && name !== 'findings' && name !== 'blocked' && name !== 'not accepted')   // the owner's reasons are the open lines; planning settles them
    throw refuse('findings-open', 'retry-safe', `a draft holds a finding that is still open; take the route findings (or blocked), or settle the finding first.`);
  if (name === 'findings' && !entries.some(x => x.body.split('\n').some(l => OPEN.test(l))))
    throw refuse('no-finding', 'retry-safe', 'the route findings needs at least one open finding line in an entry.');
  // Review actions change nothing but their ledger.
  if (isReview(a)) {
    const dirty = git(repo, ['status', '--porcelain']).split('\n').filter(l => l && !/^\?\? "?\.govkit\//.test(l)).map(l => l.slice(3));
    if (dirty.length) throw refuse('dirty-worktree', 'stop', `a review changes nothing it reviews, and the worktree has changes: ${dirty.slice(0, 5).join(', ')}${dirty.length > 5 ? ', …' : ''}; put them back or commit them first.`);
  }
  const wrote = action === 'planning' && (name === 'plan written' || corrects) ? checkPlanWritten(ctx, {t, started, intent, entries, text: planNow(), forAsk: meaning && !reviewFirst, partly: !!opts.check && stopped && !reviewFirst && followsOf(planNow())?.path !== 'simple'}) : null;
  const putToOwner0 = list => {
    const approvals = list.filter(x => x.d.entry === 'approval'), gov = approvals.find(x => x.d.id === 'governance-ledger'), pl = approvals.find(x => x.d.id === 'plan-ledger');
    // A plan of simple work is put to the owner only when it goes outside its item or on their word (its one ask was the ask about what is wanted):
    // it is then asked as the ask on a plan of any other work, composed below.
    // An intent approval and a plan approval put together are one text: the items, how it will be built, one "If you say yes".
    if (gov && pl && wants) {
      const rc = hv(parseLedger(pl.raw).entries[0], 're-check'), plan = parsePlan(planNow()), sizes = kitProofOf(repo, plan)?.sizes;
      const spec = intentSpec(repo, intent, gov.raw, look, plannerLine(ctx, t, look, Boolean(started.inPlace)));
      const body = hv(parseLedger(pl.raw).entries[0], 'approved') === 'revised meaning'
        ? [...intentParts(spec).blocks, revisedShown(approvedPlan(repo, t) ?? '', planNow(), {sizes})].filter(Boolean).join('\n\n')
        : askShown(spec, plan, {sizes});
      return ['Put this to the owner:', '', body + (rc ? `\n\n${recheckSaid(rc)}` : '')].join('\n');
    }
    const plan = parsePlan(planNow()), sizes = kitProofOf(repo, plan)?.sizes;
    return ['Put this to the owner:', '', ...approvals.map(x => {
      const revised = x.d.id === 'plan-ledger' && hv(parseLedger(x.raw).entries[0], 'approved') === 'revised meaning';
      return shownBlock(x.raw, revised ? {was: approvedPlan(repo, t) ?? '', now: planNow(), sizes} : null);
    }).flatMap((text, i) => i ? ['', text] : [text])].join('\n');
  };
  // While the session is stronger than the work calls for and no recorded choice of planner covers that profile, the text ends with one block offering the cheaper planner; nothing is refused for it.
  const putToOwner = list => {
    const text = putToOwner0(list);
    if (planning?.st.state !== 'stronger' || planning.covered) return text;
    const m = planning.st.calledModel, call = `${m.provider && m.provider !== 'pi' ? `${m.provider} · ` : ''}${m.model} · ${m.thinking}`;
    return `${text}\n\n${cheaperPlannerPrompt(planning.st.called, call, t.name)}`;
  };
  // The text to put to the owner, written under the drafts folder so that it can be shown as it is.
  const askFile = list => { const ask = join(dir, 'owner-text.md'); mkdirSync(dir, {recursive: true}); writeFileSync(ask, putToOwner(list) + '\n'); return `the text to show: ${shownPath(ctx, ask)}`; };
  // The fingerprints of what the owner is shown (docs/action-command.md, "What `route` checks", item 5).
  const fingerprints = () => {
    if (!CHECKED_ROUTES.includes(name) || !stopped) return null;
    const drafts = {};
    for (const x of [...intent.purposes, ...intent.items]) drafts[x.file] = sha1(x.text);
    for (const c of collected) if (c.entry !== 'completion') drafts[c.file] = printOf(c.file, c.text, () => {
      const pl = parsePlan(planNow()), sizes = kitProofOf(repo, pl)?.sizes;
      if (c.id === 'plan-ledger' && c.entry === 'approval' && hasApproval(repo, t)) return revisedShown(approvedPlan(repo, t) ?? '', planNow(), {sizes});
      return planShown(pl, {sizes});
    });
    if (phaseOneApproval) drafts['what starts now and its ratings'] = sha1(JSON.stringify({selected, look, inPlace: started.inPlace ?? null}));
    if (name === 'plan written') drafts[`${planFile(t.name)} (Meaning)`] = sha1(approvedOf(planNow()) ?? '');
    // The Meaning's fingerprint leaves the rating lines out, so they are fingerprinted here: a rating changed after the check was not what the owner was shown.
    if (name === 'plan written' && ratingLinesOf(planNow())) drafts[ratingsKey(t)] = sha1(ratingLinesOf(planNow()));
    return drafts;
  };
  const storeCheck = () => { const drafts = fingerprints(); if (drafts) updateStart(dir, cur => ({...(cur ?? started), check: {group: checkGroup(name), at: checkedAt, drafts}})); };
  if (!opts.check && !earlier && CHECKED_ROUTES.includes(name) && stopped && !byItem)
    routeCheckGate({action, name, t, stopped, byItem, drafts: fingerprints(), was: started.check});
  if (wrote?.pending.length) {
    storeCheck();
    const said = `meaning checked; tasks not yet written: ${wrote.pending.slice(0, 8).join('; ')}${wrote.pending.length > 8 ? ` (+${wrote.pending.length - 8} more)` : ''}. The Meaning's fingerprint was stored. The command wrote the approval entry from the plan; show the owner the text below unchanged (${askFile(entries)}); ${meaning ? `on their yes open the change (govkit open ${t.name} --items ${(started.items ?? []).join(',')} --approved "<their words>"), write the tasks in the worktree, then take the route there (the owner's yes given at open is used while the Meaning is unchanged).` : 'after their answer write the tasks, then take the route with --owner.'}\n\n${putToOwner(entries)}\n\n${stepText(doc, kitRoot, 'write-tasks')}`;
    if (opts.check) return {output: `check passed for the Meaning: ${said}\n`, check: true};   // the owner's ask comes from this command, which succeeds
    throw refuse('plan-invalid', 'retry-safe', said);
  }
  // ---- Commit.
  // A review that passes records the version of each of the plan's items it saw.
  const simpleWritten = onWritten && followsOf(planNow())?.path === 'simple';
  const reviewedItems = (action === 'plan-review' && name === 'passed') || corrects ? `Govkit-Items: ${itemsTrailer(itemBlobs(repo, parsePlan(readAt(repo, 'HEAD', planFile(t.name)) ?? '').items))}\n`
    : simpleWritten ? `Govkit-Items: ${itemsTrailer(itemBlobs(repo, parsePlan(planNow()).items))}\n` : '';
  const withdrawalFolder = withdrawing ? worktreeOf(repo, CHANGE_PREFIX + t.name) : null;
  const host = withdrawalFolder && ownSession(ctx.launcher, env);
  const hand = host && currentPlannerHands(repo, placeToken).get(t.name);
  const withdrawnHand = hand && hand.launcher === ctx.launcher.kind && hand.ref === host.id ? plannerProof(hand) : null;
  const withdrawnPlace = withdrawnHand && !opts.check ? ensurePlaceToken(withdrawalFolder) : placeToken(withdrawalFolder);
  // A fresh plan's format is written into the kit's own first-plan commit, so it survives every later action that replaces the drafts.
  const firstPlanWrite = action === 'planning' && (name === 'plan written' || name === 'corrected') && started?.planFormat === PLAN_FORMAT && !writtenPlan(repo, t);
  const session = sessionOf(env), dispositionTrail = disposition ? `Govkit-Review-Entry: ${disposition.reviewEntry}\n` + disposition.lines.map(l => `Govkit-Disposition: ${l}\n`).join('') : '';
  const message = `${action}: ${name} (${t.label})\n\nGovkit-Action: ${action}\nGovkit-Route: ${name}\nGovkit-Target: ${t.label}\nGovkit-To: ${r.to}\nGovkit-Session: ${session}\n` + dispositionTrail + (firstPlanWrite ? `Govkit-Plan-Format: ${PLAN_FORMAT}\n` : '') + (withdrawnPlace ? `Govkit-Continuation: ${withdrawnPlace}\n` : '') + (withdrawnHand ? `Govkit-Planner-Hand: ${withdrawnHand}\n` : '') + reviewedItems + (action === 'plan-review' && name === 'passed' || corrects ? `Govkit-Item-Drafts: ${revisionPrint(dir, itemRevisionFiles(dir, started))}\n` : '') + (wording !== null ? `Govkit-Meaning-Unchanged: ${wording}\n` : '') + usageTrailers(ctx, started).map(l => l + '\n').join('');
  const onRecords = entries.filter(x => x.d.id !== 'plan-ledger'), base = fullRef(repo, defaultOrHead(repo));
  const artifacts = deferredItems ? [] : [...intent.purposes.map(p => ({file: p.file, text: p.text, path: purposeFile(p.capability), content: commitText(p.text, {route: name, owner, base, session}), draft: p})),
    ...intent.items.map(x => ({file: x.file, text: x.text, path: itemFile(x.id), content: commitText(x.text, {route: name, owner, base, session}), draft: x}))];
  const expect = Object.fromEntries(artifacts.map(x => [x.path, x.draft.was]));
  // --check: everything above has run; report what the route would do and change nothing.
  const report = (mid = [], more = []) => {
    if (itemCovered) {
      storeCheck();
      // The kit cannot tell whether a plan stays inside its item, so this line never says "take the route" without the condition and the way out.
      return {output: [`the owner's yes to what is wanted ("${started.itemYes.words}") covers this plan of simple work only while the plan stays within the item. This check does not compare them: you do, at the card's step compare-with-item. If your comparison found the plan inside the item, no ask is due: take the route. If the plan goes outside the item, do not take the route on that yes: put the plan to the owner, and on their yes take it with --owner "<their words>"; nothing is built before that`, `check passed: ${action} for ${t.label}: ${name} can be taken.`,
        `would commit, on that yes: the plan on ${CHANGE_PREFIX}${t.name}, brought up to ${defaultOrHead(repo)} first, with an approval entry that records the yes to what is wanted`,
        ...[...(intent.notes ?? []), ...(wrote?.notes ?? [])].map(n => `note: ${n}`), `Next: govkit route ${action} ${t.name} "${name}"`].join('\n') + '\n', check: true};
    }
    const out = [...(yes ? [YES_RECORDED] : free ? ["Meaning unchanged since the owner's yes: no ask; take the route"] : []), `check passed: ${action} for ${t.label}: ${name} can be taken.`];
    const recPaths = earlier ? [] : [...new Set([...onRecords.map(x => pathOf(x.d, t)), ...artifacts.map(x => x.path)])];
    if (recPaths.length) out.push(`would commit on ${RECORDS_BRANCH}: ${recPaths.join(', ')}`);
    if (bare) out.push(`would remove: the branch ${branch}, its worktree, its drafts and its workspaces; ${noApproval && ownCommits(repo) !== 0 ? 'no approval is recorded on the branch, so the plan and its review go with it' : 'nothing is committed on the branch'}`);
    else if (stage === 'open' && !(action === 'completion' && name === 'accepted')) {
      const rel = planLedger(t.name), mineHere = entries.some(x => x.d.id === 'plan-ledger');
      const dirty = isReview(a) ? [] : (git(repo, ['status', '--porcelain', '-uall']) ?? '').split('\n').filter(l => l && !/^\?\? "?\.govkit\//.test(l)).map(l => l.slice(3));
      const files = [...new Set([...dirty, ...(mineHere ? [rel] : [])])];
      out.push(`would commit on ${branch}: ${files.length ? files.join(', ') : 'no file changes'}`);
    }
    if (reviewFirst) out.push(`would commit, with no ask: the plan and its ledger, with no approval, on ${CHANGE_PREFIX}${t.name}, brought up to ${defaultOrHead(repo)} first; then a fresh reviewer reviews it, and the owner is asked once, on the reviewed plan, with what the review found; nothing is built before that yes`);
    else if (meaning) out.push(stage === 'meaning' ? `would commit, on the owner's yes (govkit open): the plan on ${CHANGE_PREFIX}${t.name}, brought up to ${defaultOrHead(repo)} first; nothing is committed on it before` : `would create, on the owner's yes (govkit open): the branch ${CHANGE_PREFIX}${t.name} and its worktree; nothing exists before it but the drafts`);
    // The destination is computed, not promised: a correction's disposition decides execute or the review.
    if (action === 'planning' && (name === 'delivery corrected' || (corrects && disposition))) {
      const repairs = disposition?.tasks.size ? `; the repair reopens task${disposition.tasks.size === 1 ? '' : 's'} ${[...disposition.tasks].sort((a, b) => a - b).join(', ')}` : disposition ? '; review-only, no task reopens' : '';
      out.push(`destination: ${r.to}${repairs}`);
    }
    out.push(...more, ...mid, ...[...(intent.notes ?? []), ...(wrote?.notes ?? [])].map(n => `note: ${n}`));
    if (unfilled.length) out.push(`still to write after the owner answers: ${[...new Set(unfilled)].join(', ')}`);
    storeCheck();
    if (stopped && !yes && !reviewFirst && entries.some(x => x.d.entry === 'approval')) out.push(askFile(entries), '', putToOwner(entries), '');
    const softened = name === 'accepted' ? unchangedReasons(repo, t, true) : [];
    if (stopped && softened.length) out.push(`The Meaning was changed in wording only, without your approval, by plan written --unchanged: ${softened.join('; ')}`, '');
    const cmd = `govkit route ${action} ${t.name} "${name}"${phaseOneApproval && opts.start !== undefined ? ` --start ${selected.join(',')}` : ''}`;
    if (stopped && onWritten && !Object.keys(started.drafts ?? {}).some(f => DRAFT_FILE.test(f)) && hasApproval(repo, t)) out.push(`If the Meaning changed only in wording (Decisions, Research relied on), no owner is needed: ${cmd} --unchanged "<what changed and why it is not a change of meaning>"`);
    // Work marked as done in place: one route records the yes and opens the change for the edit; the route that holds work is named for a hold only.
    if (action === 'planning' && stage === 'intent' && name.startsWith('intent approved') && inPlaceOf(started) && stopped && !yes) out.push(
      `Ask the owner. At their yes take this one route, with their words: it records the yes and opens the change for the edit: ${inPlaceYes(t, opts.start === undefined ? null : selected.join(','))}`,
      `Then make the edit in the folder the route names and close it: govkit route planning ${t.name} "${DONE_IN_PLACE}". No plan is written and nothing more is asked.`,
      `Only when the owner says to hold the work: govkit route planning ${t.name} "intent approved"${opts.start === undefined ? '' : ` --start ${selected.join(',')}`} --owner "<their words>". It opens nothing, so it is not the route for a yes to the edit; nor is govkit open.`);
    else out.push(reviewFirst ? `Next: ${cmd}` : stopped && !yes ? (meaning ? `Ask the owner, then: govkit open ${t.name} --items ${(started.items ?? []).join(',')} --approved "<their words>"` : `Ask the owner, then: ${cmd} --owner "<their words>"`)
      : `Next: ${cmd}${wording !== null ? ` --unchanged ${JSON.stringify(wording)}` : ''}`);
    return {output: out.join('\n') + '\n', check: true};
  };
  if (action === 'completion' && name === 'accepted') return accepted(ctx, {t, r, entries, dir, started, message, branch, report: opts.check ? report : null, owner});
  if (opts.check) return report([], kept ? [kept] : []);
  const lines = [], gaveUp = [];
  // A step given up stops the worker handed for it first, through the hand-over's stop; its session is left open and its record says it failed.
  if (givingUp) for (const w of outNow) {
    try { gaveUp.push(`stopped the worker ${w.id} (${w.unit}) handed for ${action}: ${handStop(ctx, {id: w.id, why: `the step ${action} was given up by the route ${name}`}).output.split('\n')[0]}`); }
    catch (e) { gaveUp.push(`the worker ${w.id} (${w.unit}) handed for ${action} could not be stopped: ${firstLine(e).replace(/^[a-z-]+ \([a-z-]+\): /, '')}; it may still be running: govkit hand stop ${w.id}`); }
  }
  if (earlier) lines.push(`commit: ${shortOf(repo, earlier)} on ${RECORDS_BRANCH}: ${pathsOf(repo, earlier)} (made by an earlier try)`);
  else if (onRecords.length || artifacts.length) {
    let done = null;
    for (let attempt = 1; attempt <= 3 && !done; attempt++) {
      const texts = new Map();
      for (const x of onRecords) {
        const p = pathOf(x.d, t);
        texts.set(p, appendEntry(texts.has(p) ? texts.get(p) : readRecord(repo, p) ?? '', x.raw));
      }
      const files = [...[...texts].map(([path, content]) => ({path, content})), ...artifacts.map(x => ({path: x.path, content: x.content}))];
      try { done = commitRecords({repo, files, message, afterCheck: ctx.afterCheck, expect}); }
      catch (e) {
        if (!(e instanceof ConflictError)) throw e;
        // Only a ledger is read again and appended to anew; an item or a purpose another session changed is not overwritten.
        const art = artifacts.find(x => (e.paths ?? []).includes(x.path));
        if (art) throw changedSince(art.draft, t);
        if (attempt === 3) throw refuse('clash', 'retry-safe', `another session changed the same record on the records branch; run the route again. (${firstLine(e)}).`);
      }
    }
    if (!done.unchanged && stage === 'open') {
      started.recordsCommit = done.commit; started.recordsRoute = name;
      started.recordsDrafts = Object.fromEntries([...onRecords.map(x => x.d), ...artifacts].map(d => [d.file, sha1(d.text)]));
      const note = {recordsCommit: started.recordsCommit, recordsRoute: started.recordsRoute, recordsDrafts: started.recordsDrafts};
      updateStart(dir, cur => ({...(cur ?? started), ...note}));
    }
    lines.push(done.unchanged ? 'commit: none on records: the records branch already holds this text' : `commit: ${shortOf(repo, done.commit)} on ${RECORDS_BRANCH}: ${pathsOf(repo, done.commit)}`);
    if (name.startsWith('intent approved')) lines.push(...takeFollowUps(ctx, intent.items, owner));
  }
  if (stage === 'open' && !bare) {
    const rel = planLedger(t.name), abs = join(repo, rel), mine = entries.filter(x => x.d.id === 'plan-ledger');
    let original = null; try { original = readFileSync(abs, 'utf8'); } catch { /* new */ }
    if (mine.length || (preYes && original === null)) {   // a plan reviewed first is committed with its ledger, which holds no approval
      let text = original ?? `# Plan ledger: ${t.name}\n`;
      for (const x of mine) text = appendEntry(text, x.raw);
      mkdirSync(join(abs, '..'), {recursive: true});
      writeFileSync(abs, text);
    }
    // The delivery review's route writes the check's times beside the ledger (plans/<name>/test-times.json), for the baseline of later changes.
    // The check's times go with its verdict, under the same current-result test: a hold or a plan-only commit keeps them, and a reused
    // current result is filed like a new one. Only a passing result with a complete measured shape is filed; an incomplete or unavailable
    // result leaves the record as it was rather than marking unknown time as measured.
    const dc = started.deliverCheck, tm = dc?.times;
    const measured = dc?.state === 'passed' && tm && typeof tm.total === 'number' && Number.isFinite(tm.total) && tm.total >= 0
      && tm.files && typeof tm.files === 'object' && !Array.isArray(tm.files)
      && Object.values(tm.files).every(v => v && typeof v.seconds === 'number' && Number.isFinite(v.seconds) && v.seconds >= 0);
    const stored = action === 'delivery-review' && mine.length && measured && checkCurrent(repo, {name: t.name, base: reviewBase(repo, t), dc}) ? tm : null, timesRel = stored ? timesPath(t.name) : null;
    let timesWas; if (timesRel) { try { timesWas = readFileSync(join(repo, timesRel), 'utf8'); } catch { timesWas = null; } writeFileSync(join(repo, timesRel), timesText(stored.total, stored.files)); }
    const review = isReview(a), spec = review && mine.length ? ['--', rel, ...(timesRel ? [timesRel] : [])] : [];
    const saved = git(repo, ['write-tree'], {soft: true})?.trim() || null;   // the index as the user left it
    try {
      if (review) { if (mine.length) git(repo, ['add', '--', rel, ...(timesRel ? [timesRel] : [])]); } else git(repo, ['add', '-A']);
      ctx.beforeBranchCommit?.(); readsChanged();   // a seam for tests: the commit on the change's branch fails here
      // A route always leaves its trailers on the branch, even when it changes no file: that is how `next` is read.
      // On the simple path the items are read again here: one first recorded by this same route (above) is held as it now stands, not as 'none', so it is not read as changed since the plan was approved.
      const branchMessage = simpleWritten ? message.replace(/^Govkit-Items: .*$/m, `Govkit-Items: ${itemsTrailer(itemBlobs(repo, parsePlan(planNow()).items))}`) : message;
      git(repo, ['commit', '-q', '--allow-empty', '-F', '-', ...spec], {input: branchMessage});
      const id = commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim();
      lines.push(`commit: ${shortOf(repo, id)} on ${branch}: ${pathsOf(repo, id) || 'no file changes'}`);
    } catch (e) {
      if (mine.length || (preYes && original === null)) { if (original === null) rmSync(abs, {force: true}); else writeFileSync(abs, original); }
      if (timesRel) { if (timesWas === null) rmSync(join(repo, timesRel), {force: true}); else writeFileSync(join(repo, timesRel), timesWas); }
      if (saved) git(repo, ['read-tree', saved], {soft: true}); else git(repo, ['reset', '-q'], {soft: true});
      throw refuse('commit-failed', 'stop', `the commit on ${branch} failed: ${firstLine(e)}.${lines.length ? ' The records branch commit above was made.' : ''}`, 'The ledger file was put back.');
    }
  }
  if (!lines.length) lines.push('commit: none');
  // The delivery review has passed: the check's timed wake-up is removed with it, so no timer lingers for a review that is done.
  if (action === 'delivery-review' && name === 'passed') {
    const w = clearCheckWakeup(repo, {name: t.name, launcher: ctx.launcher, env: ctx.env});
    if (w.failed.length) lines.push(`kept: the check's wake-up ${w.failed.map(f => f.id).join(', ')} was not removed (${w.failed[0].why})`);
  }
  const committed = [...(lines.some(l => l.includes(` on ${RECORDS_BRANCH}: `)) ? [RECORDS_BRANCH] : []), ...(stage === 'open' && !bare ? [branch] : [])];
  lines.push(...publishAlways(repo, committed));
  // Approve and plan now: the drafts committed are removed and the start record stays, so that `open` and `plan written` follow in this session.
  const carryOn = action === 'planning' && name === 'intent approved and planning';
  // A yes to work marked as done in place that was recorded on the route that holds work: the mark, the first look and the yes stay in the start record, so that
  // the edit and its closing route are next with no second ask (`govkit open` then makes the place).
  const heldInPlace = action === 'planning' && name === 'intent approved' && stage === 'intent' && inPlaceOf(started) && !!owner;
  if (carryOn) {
    carryStart(ctx, {dir, started, gone: [...collected.map(d => d.file), ...artifacts.map(x => x.file)], name});
    updateStart(dir, cur => ({...cur, items: selected}));
  }
  else if (heldInPlace) {
    const gov = entries.find(x => x.d.id === 'governance-ledger' && x.d.entry === 'approval');
    carryStart(ctx, {dir, started, gone: [...collected.map(d => d.file), ...artifacts.map(x => x.file)], name});
    updateStart(dir, cur => ({...(cur ?? started), items: selected, itemYes: {words: owner, shown: gov ? shownBlock(gov.raw) : ''}}));
  }
  else clearActionDrafts(dir, stage === 'open' && name !== 'withdrawn' && (preYes || planUnapproved(repo, t)) ? itemRevisionFiles(dir, started) : []);
  const spaces = [];
  // Work gets its place at the yes to the item: the branch (nothing committed on it), the folder with the drafts, and the workspace.
  // There its planner is started, one session of its own; on a host that cannot start one, this session carries on as the planner, as before.
  // Simple work too: its place keeps the owner's words and the ask as shown, the yes its plan is recorded under with no second ask. Work done in place has no planner.
  let place = null, planner = null;
  const simpleYes = lookFollows(look)?.path === 'simple';
  // Work done in place: its place is made with the owner's yes recorded, and no planner is started; this session makes the edit there and closes it by the route done in place.
  let inPlaceMade = false;
  if (carryOn && stage === 'intent' && inPlaceOf(started)) {
    const ids = selected, gov = entries.find(x => x.d.id === 'governance-ledger' && x.d.entry === 'approval');
    try {
      place = makePlace(ctx, t, {dir, started: readStart(dir), items: ids, record: owner ? {itemYes: {words: owner, shown: gov ? shownBlock(gov.raw) : ''}} : {}});
      inPlaceMade = true;
      spaces.push(`made: ${CHANGE_PREFIX}${t.name} (nothing committed on it until the route done in place records the edit, under the owner's yes to what is wanted)`, `made: ${place.wt}`, ...(place.ws ? [place.ws] : []), phaseCard(doc, kitRoot, {phase: 2, way: 'in-place'}), inPlaceLocation(place.wt));
    } catch (e) { spaces.push(`place: not made (${firstLine(e.message ?? e)}); the drafts stay in ${dir}`); }
    if (place) bindContinuation(ctx, t, place.wt);
  }
  if (heldInPlace) spaces.push(`The owner's yes is recorded and ${t.label} stays marked as done in place. This route holds the work: it opened nothing.`,
    `Unless the owner said to hold it, open the change for the edit now, with no new ask and no plan (when they said to hold it, do this once they say to go on): ${inPlaceOpen(t, selected)}`,
    `Then make the edit in the folder that names and close it: govkit route planning ${t.name} "${DONE_IN_PLACE}"`);
  if (carryOn && stage === 'intent' && !inPlaceOf(started)) {
    const ids = selected, gov = entries.find(x => x.d.id === 'governance-ledger' && x.d.entry === 'approval');
    const itemYes = simpleYes && owner ? {words: owner, shown: gov ? shownBlock(gov.raw) : ''} : null;
    try {
      place = makePlace(ctx, t, {dir, started: readStart(dir), items: ids, ...(itemYes ? {record: {itemYes}} : {})});
      spaces.push(`made: ${CHANGE_PREFIX}${t.name} (nothing committed on it until ${simpleYes ? "its plan is recorded, under the owner's yes to what is wanted" : "the owner's yes to the plan"})`, `made: ${place.wt}`, ...(place.ws ? [place.ws] : []));
    } catch (e) { spaces.push(`place: not made (${firstLine(e.message ?? e)}); the drafts stay in ${dir}, and govkit open makes it at the plan's yes`); }
    if (place) {
      planner = startPlanner(ctx, {t, wt: place.wt, items: ids, firstLook: look, owner, simple: simpleYes});
      if (!planner.ok) bindContinuation(ctx, t, place.wt);
      if (planner.ok) spaces.push(...planner.lines, `This session writes nothing more for ${t.name}: its planner owns it from here, and the owner talks to it in the workspace ${t.name}.`);
      else if (planner.state === 'cannot') spaces.push(`planner: not started (${planner.why}); this session carries on as the planner`, `Go on in the change's folder: cd ${place.wt}`);
      else spaces.push(...plannerNotStarted(t, place.wt, ids, planner));
    }
  }
  const handedOn = !!planner && planner.state !== 'cannot';
  if (bare) {
    const gone = removeChange(ctx, t, {force: true});
    spaces.push(`removed: ${dir} (the drafts)`, ...gone.removed.map(x => `removed: ${x}`), ...gone.kept.map(x => `kept: ${x}`));
    spaces.push(...endLines(t, gone.primary, gone.emptied));
  } else if (name === 'withdrawn' && stage === 'open') {
    const wt = worktreeOf(repo, branch) ?? join(primaryTop(repo), worktreeDir(t.name));
    spaces.push(`kept: ${branch} and its worktree: they hold commits. To remove them later: git worktree remove ${wt} && git branch -D ${branch}`);
  }
  if (!bare && name === 'withdrawn') {
    // The workers of the change are closed and their wake-ups removed, beside the archiving of its workspaces; a failure stops nothing.
    const e = endHands(ctx, {name: t.name});
    spaces.push(...e.ended.map(x => `removed: ${x.replace(/^closed: /, '')}`), ...e.failed.map(x => `kept: ${x}`));
  }
  if (!bare && name === 'withdrawn' && ctx.launcher) {
    const primary = primaryTop(repo), w = archiveNotes(archiveWorkspaces(ctx.launcher, {repo: primary, paths: [primary, worktreeOf(repo, CHANGE_PREFIX + t.name) ?? join(primary, worktreeDir(t.name))], title: t.name, leave: [worktreeOf(repo, CHANGE_PREFIX + t.name) ?? join(primary, worktreeDir(t.name))]}), t.name);
    spaces.push(...w.removed.map(x => `removed: ${x}`), ...w.kept.map(x => `kept: ${x}`));
  }
  const out = [...gaveUp, ...lines, ...spaces, ...(kept ? [kept] : []), ...(spare ? [`the owner's words are recorded as an owner-answer entry in the plan's ledger; the route needed none, so the count of rounds is not restarted`] : []), inPlaceMade ? inPlaceNext(t) : heldInPlace ? `next: the edit of ${t.label}, done in place by this session once the change is opened for it` : `next: ${r.to} for ${t.label}`, ...(toAsk ? [`The plan is reviewed and the owner has not approved it: nothing is built before their yes; ${planYesLine(t)}.`] : [])];
  // The reviewer that is due is started by the route that makes it due; otherwise the next command is printed.
  const review = !carryOn && stage === 'open' && !bare ? startReviewer(ctx, doc, t, {action, name, to: r.to}) : null;
  if (review) out.push(...review);
  else if (ACTIONS.includes(r.to) && !carryOn && !toAsk && !(corrects && preYes)) out.push(runLine(r.to, t));
  if (action === 'planning' && name === 'intent approved' && !heldInPlace)
    out.push('', '## What can be planned now', '', ...readyLines(repo), '', 'Run: govkit start planning <a name>', `Then: govkit draft <a name> plan --items <id>`);
  if (carryOn && !handedOn && !inPlaceMade) out.push(phaseCard(doc, kitRoot, {phase: 2, way: lookFollows(look)?.way ?? 'ask-first'}), '', `Then: govkit draft ${t.name} plan --items ${selected.join(',') || '<id>'}`);
  return {output: (auto ? `${auto[1]}\n${auto[2] ? `\n${auto[2]}\n` : ''}` : '') + out.join('\n') + '\n', commits: lines, to: r.to};
}

// ---- plan approved: the owner's yes to a plan reviewed before they were asked (a plan with no design choice). `--check` composes the ask from the plan and the
// ledger's review entries, with each finding and how it was settled, and stores what was shown; the route, with the owner's words after that check, writes the
// plan's approval entry and goes to execute, which reuses delivery evidence when it still holds. "Approve and hold" is the same yes followed by `govkit hold`.
const reviewOf = (repo, t) => {
  let es = []; try { es = parseLedger(readLedger(repo, t.name)).entries; } catch { /* none */ }
  return {findings: es.filter(e => hv(e, 'kind') === 'plan-review').flatMap(e => findingsOf(e.raw).map(f => ({status: f.status, text: f.text})))};
};
const allTasksDelivered = (repo, name, plan) => {
  const tasks = plan.tasks.filter(x => x.n !== null);
  if (!tasks.length) return false;
  const valid = deliveredTasks(repo, name);
  if (!tasks.every(x => valid.has(x.n))) return false;
  // Reusable evidence can still describe incomplete work. Only a done outcome supports this wording.
  const done = new Set(parseLedger(readAt(repo, 'HEAD', planLedger(name)) ?? '').entries
    .filter(e => hv(e, 'kind') === 'evidence' && hv(e, 'outcome') === 'done').map(e => e.number));
  return tasks.every(x => done.has(valid.get(x.n)));
};
const askKey = 'the ask on the reviewed plan';
function planApprovedRun(ctx, opts, {t, stage, branch, doc}) {
  const {repo, kitRoot, env} = ctx, name = PLAN_APPROVED;
  if (stage !== 'open') throw refuse('not-due', 'retry-safe', `${name} records the owner's yes to a plan reviewed before they were asked, and the plan of ${t.label} is not on its branch yet; take plan written first.`, NOTHING_COMMITTED);
  if (!planUnapproved(repo, t)) throw refuse('not-due', 'retry-safe', `${name} is for a plan reviewed before the owner was asked, and ${simpleOnBranch(repo, t) ? `the plan of ${t.label} is on the simple path` : `the plan of ${t.label} is already approved`}; there is no ask on a reviewed plan to record.`, NOTHING_COMMITTED);
  const dir = draftDir(repo, t, stage), prior = readStart(dir), earlier = pendingCommit(repo, prior);
  if (earlier && (prior.recordsRoute !== name || opts.check || collapse(opts.owner) !== prior.reviewedOwner))
    throw refuse('earlier-commit-pending', 'stop', 'The records commit already holds the approved item revisions. Finish the same route with the same owner words.');
  if (!earlier) checkReviewedPlan(repo, t, NOTHING_COMMITTED, {forAsk: true});
  checkRatingsHeld(repo, t, NOTHING_COMMITTED);
  const open = findingsOf(readLedger(repo, t.name)).find(f => f.status === 'open');
  if (open) throw refuse('open-findings', 'retry-safe', `${openLine(open, t.name)}; the reviewed plan is put to the owner with every finding settled.`, NOTHING_COMMITTED);
  let started = readStart(dir), auto = null;
  if (!started || started.action !== 'planning' || started.target !== t.label) { auto = opts.check ? null : autoStart(ctx, t, ['planning']); started = auto ? auto[0] : null; }
  if (!started || started.action !== 'planning' || started.target !== t.label) throw refuse('not-started', 'retry-safe', `planning was not started for ${t.label}; run: govkit start planning ${t.name}.`, NOTHING_COMMITTED);
  const planning = plannerStanding(ctx, t);
  if (planning?.st.state === 'weaker' && !planning.covered) throw weakerRefusal(planning, t, name);
  const text = planText(repo, t.name) ?? '', plan = parsePlan(text), head = commitOf(repo, 'HEAD');
  const intent = checkIntentDrafts(ctx, {t, dir, started, route: name, ownerRoute: true, collect: true, earlier});
  if (intent.purposes.length || intent.items.some(x => !plan.items.includes(x.id))) throw refuse('bad-items', 'retry-safe', 'Only this plan’s own items can be revised here.');
  const revisionFiles = itemRevisionFiles(dir, started), revision = revisionPrint(dir, revisionFiles), reviewed = standingPlan(repo, t);
  if ((revisionFiles.length || reviewed?.['item-drafts']) && reviewed?.['item-drafts'] !== revision)
    throw refuse('plan-moved', 'stop', 'The drafted item revisions were not reviewed as they now stand; route the plan for review again.', NOTHING_COMMITTED);
  if (revisionFiles.length) checkPlanWritten(ctx, {t, started, intent, text, entries: []});
  const delivered = allTasksDelivered(repo, t.name, plan), holdWhen = delivered ? 'before moving forward' : 'before anything is built';
  const reviewedText = reviewedShown(plan, reviewOf(repo, t), {sizes: kitProofOf(repo, plan)?.sizes, delivered});
  const shown = intent.items.length ? [...intentParts(intentSpec(repo, intent)).blocks, reviewedText].join('\n\n') : reviewedText;
  const prints = {[`${planFile(t.name)} (Meaning)`]: sha1(approvedOf(text) ?? ''), [ratingsKey(t)]: sha1(ratingLinesOf(text) ?? ''), [askKey]: sha1(shown), 'the commit reviewed': head, ...Object.fromEntries(intent.items.map(x => [x.file, sha1(x.text)]))};
  const cmd = `govkit route planning ${t.name} "${name}"`;
  if (opts.check) {
    const at = new Date().toISOString(), ask = join(dir, 'owner-text.md');
    mkdirSync(dir, {recursive: true}); writeFileSync(ask, `Put this to the owner:\n\n${shown}\n`);
    updateStart(dir, cur => ({...(cur ?? started), check: {group: name, at, drafts: prints}}));
    return {output: [`check passed: planning for ${t.label}: ${name} can be taken.`, `would commit on ${branch}: ${planLedger(t.name)} (the plan's approval entry, with the owner's words)`,
      `the text to show: ${shownPath(ctx, ask)}`, '', 'Put this to the owner:', '', shown, '',
      `Ask the owner, then: ${cmd} --owner "<their words>"`, `If they choose to approve and hold, take the route with their words, then hold it ${holdWhen}: govkit hold ${t.name} --owner "<their words>".`].join('\n') + '\n', check: true};
  }
  const owner = collapse(opts.owner);
  if (!owner) throw refuse('needs-owner', 'owner-action', `${name} is decided by the owner; check it (${cmd} --check), put the reviewed plan to them, then pass their words: --owner "<their words>".`, NOTHING_COMMITTED);
  const was = started.check;
  if (!was || was.group !== name) throw refuse('no-check', 'stop', `no check was run for ${name}; run ${cmd} --check, show the owner what it printed, and ask again.`, NOTHING_COMMITTED);
  const changed = [...new Set([...Object.keys(prints), ...Object.keys(was.drafts ?? {})])].filter(k => prints[k] !== was.drafts?.[k]);
  if (changed.length) throw refuse('changed-since-check', 'stop', `${changed.join(', ')} changed since the check (an owner is asked only about what was checked); check again: ${cmd} --check, and show the owner the changed text.`, NOTHING_COMMITTED);
  let raw = newEntry(kitRoot, 'plan-ledger', 'approval', {plan: t.name, action: 'planning', route: name, date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD')});
  raw = setHeader(raw, 'authority', owner);
  raw = fillApproval(ctx, raw, {t, d: {file: '(written by the command)'}, text, intent: null, started, reviewed: {shown, at: shortOf(repo, head)}});
  raw = setHeader(setHeader(raw, 'checked', was.at), 'recorded', new Date().toISOString());
  raw = withoutInstructions(raw);
  const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]);
  if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the approval entry: ${bad[0]}.`, NOTHING_COMMITTED);
  const rel = planLedger(t.name), abs = join(repo, rel), original = readFileSync(abs, 'utf8');
  const message = `planning: ${name} (${t.label})\n\nGovkit-Action: planning\nGovkit-Route: ${name}\nGovkit-Target: ${t.label}\nGovkit-To: execute\nGovkit-Session: ${sessionOf(env)}\n` + usageTrailers(ctx, started).map(l => l + '\n').join('');
  let recordsCommit = earlier;
  if (intent.items.length) {
    const files = intent.items.map(x => ({path: itemFile(x.id), content: commitText(x.text, {route: name, owner, base: fullRef(repo, defaultOrHead(repo)), session: sessionOf(env)})}));
    if (earlier && files.some(x => readRecord(repo, x.path) !== readAt(repo, earlier, x.path)))
      throw refuse('changed', 'stop', 'The item records moved after the approval began; do not finish the route over a different revision.', NOTHING_COMMITTED);
    try {
      if (!earlier) {
        recordsCommit = commitRecords({repo, files, message, expect: Object.fromEntries(intent.items.map(x => [itemFile(x.id), x.was])), afterCheck: ctx.afterCheck}).commit;
        updateStart(dir, cur => ({...cur, recordsCommit, recordsRoute: name, reviewedOwner: owner}));
      }
    }
    catch (e) { if (e instanceof ConflictError) throw refuse('changed', 'retry-safe', 'A revised item changed on the records branch; check it again.', NOTHING_COMMITTED); throw e; }
  }
  const approvedMessage = `${message}Govkit-Items: ${itemsTrailer(itemBlobs(repo, plan.items))}\n`;
  writeFileSync(abs, appendEntry(original, raw));
  let id;
  try { git(repo, ['add', '--', rel]); ctx.beforeBranchCommit?.(); git(repo, ['commit', '-q', '-F', '-', '--', rel], {input: approvedMessage}); readsChanged(); id = commitOf(repo, 'HEAD'); }
  catch (e) { writeFileSync(abs, original); git(repo, ['reset', '-q', '--', rel], {soft: true}); throw refuse('commit-failed', 'stop', `the commit on ${branch} failed: ${firstLine(e)}.`, recordsCommit ? 'The ledger file was put back; the approved item revisions are on records. Repeat the route with the same words to finish.' : 'The ledger file was put back.'); }
  rmSync(dir, {recursive: true, force: true});
  const out = [...(recordsCommit ? [`commit: ${shortOf(repo, recordsCommit)} on ${RECORDS_BRANCH}: ${pathsOf(repo, recordsCommit)}`] : []), `commit: ${shortOf(repo, id)} on ${branch}: ${pathsOf(repo, id)}`, ...publishAlways(repo, intent.items.length ? [RECORDS_BRANCH, branch] : [branch]), `the owner approved the reviewed plan ("${owner}")`,
    `If they chose to approve and hold, hold it now, ${holdWhen}: govkit hold ${t.name} --owner "<their words>".`, `next: execute for ${t.label}`, runLine('execute', t)];
  return {output: (auto ? `${auto[1]}\n` : '') + out.join('\n') + '\n', commits: out.filter(line => line.startsWith('commit: ')), to: 'execute'};
}
// The refusal for a session weaker than the planner's profile: nothing is put to the owner from it.
function weakerRefusal(planning, t, route) {
  const m = planning.st.calledModel, call = `${m.provider && m.provider !== 'pi' ? `${m.provider} · ` : ''}${m.model} · ${m.thinking}`;
  return refuse('planner-weaker', 'retry-safe', `this session is weaker than the work calls for: ${standingLine(planning.st)} Nothing is put to the owner from it. Ask the owner first, with these three choices, and recommend the first: (1) change this session's model to ${call}, which keeps what you have learned (change it yourself with your host's tool where it has one, then run govkit models ${t.name} and take this route again); (2) hand the planning to a new session on it (govkit hand ${t.name} --unit planning --brief <file>); (3) carry on as it is. Record their answer with their words: govkit models set ${t.name} planner [--provider <name>] --model <id> --thinking <effort> --owner "<their words>" (for (3), the model and effort this session runs on).`, NOTHING_WRITTEN);
}

// The requirement changes of a plan's items, applied together to the requirements at the default ref, as completion will.
function checkApplicable(repo, ids, itemOf, ref, tail = NOTHING_COMMITTED) {
  const items = Object.fromEntries(ids.map(id => [id, itemOf(id)]).filter(([, it]) => it));
  const bad = requirementChanges(items, ids, c => readAt(repo, ref, requirementsFile(c)), 'check').filter(r => r.problems.length);
  if (bad.length) throw refuse('items-invalid', 'retry-safe', `the item${ids.length > 1 ? 's' : ''} ${ids.join(', ')} cannot ${ids.length > 1 ? 'all ' : ''}be applied: ${bad.map(r => `${r.capability}: ${r.problems.join('; ')}`).join('; ')}; draft them so that they agree, or plan them apart.`, tail);
}
// The follow-ups each approved item lists under "Follow-ups taken up" are set taken with the item's id, with the owner's words. One
// annotated "(answered …)" was answered some other way: it is left, and listed. An offered one is covered by the owner's words on the route.
function takeFollowUps(ctx, items, owner) {
  const out = [];
  for (const x of items) {
    const section = /^## Follow-ups taken up\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(footEntry(x.text)?.body ?? '')?.[1] ?? '';
    for (const m of section.matchAll(/^- (\S+)(.*)$/gm)) {
      const id = m[1].replace(/^`|`$/g, ''), rest = m[2].trim();
      if (!NAME.test(id)) continue;
      if (/^\(\s*answered\b/.test(rest)) { out.push(`not marked: ${id} ${rest}`); continue; }
      try {
        // The owner's yes to the item is their yes to an offered follow-up it takes up: it is opened with their words, then taken.
        if (owner && followUpsOf(ctx.repo).find(f => f.id === id)?.status === 'offered') setFollowUp(ctx, {id, status: 'open', owner});
        out.push(setFollowUp(ctx, {id, status: 'taken', item: x.id, owner}).output.split('\n')[0]);
      }
      catch (e) { if (!(e instanceof Refusal)) throw e; out.push(`not marked: ${id} (${firstLine(e.message.replace(/^[a-z-]+ \([a-z-]+\): /, '')).replace(/ Nothing was (written|committed)\.$/, '')})`); }
    }
  }
  return out;
}
// A revised Meaning's "What changed" as the command writes it when the draft has none: the parts of the Meaning that differ from the approved plan.
const LISTING_KEY = /^(parts affected|kit text proof)$/i;
function changedParts(was, plan) {
  if (was === null) return 'a revised meaning';
  const then = parsePlan(was), keys = [...new Set([...Object.keys(then.meaning), ...Object.keys(plan.meaning)])]
    .filter(k => !LISTING_KEY.test(k.trim()) && collapse(then.meaning[k] ?? '') !== collapse(plan.meaning[k] ?? ''));
  if ([...then.items].sort().join() !== [...plan.items].sort().join()) keys.unshift('Items');
  return keys.length ? `revised meaning; changed since the last approval: ${keys.join(', ')}` : 'revised meaning; only the Review and Why lines differ';
}
// An intent approval's `concerns` is the drafted items and purposes with their capabilities; "Follow-ups read" is "none open" when it was left
// empty and none is open or offered for them, on any Phase 1 path.
function fillIntentApproval(raw, intent, due) {
  const caps = x => x.item.parsed.capabilities.map(c => c.name).join(', ');
  raw = setHeader(raw, 'concerns', [...intent.items.map(x => `${x.id} (${caps(x)})`), ...intent.purposes.map(p => `purpose ${p.capability}`)].join('; '));
  raw = raw.replace(/(^## Actions that need a yes\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, head, body) => answerOf(body.split('\n')) === '' ? `${head}none known\n` : all);   // left empty: none is known
  return due.length ? raw : raw.replace(/(^## Follow-ups read\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, head, body) => answerOf(body.split('\n')) === '' ? `${head}none open\n` : all);
}
// The actions an approval of what is wanted lists under "Actions that need a yes": one for each bullet; "none known" (or no section) is none.
const knownOf = raw => { const m = /^## Actions that need a yes\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(raw ?? ''), out = [];
  for (const l of (m?.[1] ?? '').split('\n').filter(x => !/^>/.test(x))) { if (/^- /.test(l)) out.push(l.slice(2)); else if (out.length && l.trim()) out[out.length - 1] += ` ${l.trim()}`; }
  return out.map(collapse).filter(x => x && !/^none\b/i.test(x)); };
// A plan's approval entry as the route completes it: `approved`, the summary line and the sections the command knows are written here,
// "Shown to the owner" among them, from the plan (what the owner approves is the plan's own text, never a second summary). The agent writes
// only, for a revised meaning, the `re-check` line and the finding behind "What changed", which are kept; the command writes the rest of it.
// `byItem`: simple work recorded under the owner's yes to what is wanted (`approved:` ITEM_YES). The entry says so, shows the ask as it was put to them,
// and claims no approval of the plan or its Meaning, which they did not see.
// `reviewed`: the owner's yes to a plan reviewed before the ask (the route plan approved): a first approval of the plan, showing `reviewed.shown`, the ask as it was put.
function fillApproval(ctx, raw, {t, d, text, intent, started = null, byItem = false, reviewed = null}) {
  const {repo, kitRoot} = ctx, revised = !reviewed && hasApproval(repo, t), e = parseLedger(raw).entries[0], rc = hv(e, 're-check');
  raw = setHeader(raw, 'approved', byItem ? ITEM_YES : revised ? 'revised meaning' : 'meaning');
  if (!revised) { const l = raw.split('\n'), end = l.indexOf(''); raw = [...l.slice(0, end).filter(x => !x.startsWith('re-check:')), ...l.slice(end)].join('\n'); }
  else if (!/^(in context: \S.*|fresh reviewer(: \S.*)?)$/.test(rc)) throw refuse('draft-invalid', 'retry-safe', `${d.file}: a revised meaning needs its "re-check:" line: "in context: <which findings the revision answers>" (the default), or "fresh reviewer: <why: over half the meaning is replaced, or the revision goes beyond what the findings asked>". The owner is shown it and may change it with a word.`);
  let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  if (revised) {
    const decision = freshPlanDecision({repo, t, action: 'plan-review', es, yes: ratedPlan(text) || planLevel(text) !== 'check', nowText: text, rc});
    if (decision.fresh && !decision.freshLine) throw refuse('draft-invalid', 'retry-safe', `${d.file}: the re-check line says "in context", but ${decision.reason}; the plan review needs a fresh reviewer, so write "re-check: fresh reviewer: <why>".`);
  }
  const plan = parsePlan(text);
  const caps = new Set(plan.items.flatMap(id => NAME.test(id) ? (readItem(readRecord(repo, itemFile(id)))?.parsed?.capabilities ?? []).map(c => c.name) : []));
  const open = openFor(repo, caps);
  const fills = {'Approved': byItem ? `What is wanted: the item${plan.items.length === 1 ? '' : 's'} ${plan.items.join(', ')}, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.`
      : reviewed ? `The plan ${planFile(t.name)} as reviewed before the ask and put to the owner (the Meaning's fingerprint ${sha1(approvedOf(text) ?? '').slice(0, 12)}; the plan at ${reviewed.at}).`
      : `The Meaning part of ${planFile(t.name)} as checked (fingerprint ${sha1(approvedOf(text) ?? '').slice(0, 12)}).`,
    'Follow-ups read': open.length ? open.map(f => `- ${f.id} · ${f.summary} (open when the Meaning was checked)`).join('\n') : 'none open', 'What changed': revised ? changedParts(approvedPlan(repo, t), plan) : reviewed ? 'first approval, on the plan as reviewed' : 'first approval'};
  // A plan on the simple path has no Executive summary: its summary is the title of its item.
  const titleOf = collapse(((intent?.items ?? []).find(x => plan.items.includes(x.id))?.item.parsed ?? (NAME.test(plan.items[0] ?? '') ? readItem(readRecord(repo, itemFile(plan.items[0])))?.parsed : null))?.title ?? '').slice(0, 160);
  if (hv(e, 'summary') === '') raw = setHeader(raw, 'summary', collapse(firstLine(plan.meaning['Executive summary'] ?? '').replace(/^- /, '').replace(/[<>]/g, '')).slice(0, 160) || titleOf || `the Meaning of ${t.name}`);
  const sizes = kitProofOf(repo, plan)?.sizes;
  const shown = reviewed ? reviewed.shown : byItem ? (started?.yesItem?.shown || simpleAsk(repo, intent ?? {items: [], purposes: []}, plan, started ?? {}))
    : revised ? revisedShown(approvedPlan(repo, t) ?? '', text, {sizes}) : planShown(plan, {sizes});   // a simple plan put to the owner was shown the ask on a plan
  raw = raw.replace(/(^## Shown to the owner\n)([\s\S]*?)(?=\n?^## |(?![\s\S]))/m, (all, head) => `${head}${shown}`);
  for (const [h, to] of Object.entries(fills))
    raw = raw.replace(new RegExp(`(^## ${h}\\n)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm'), (all, head, body) => answerOf(body.split('\n')) === '' ? `${head}${to}` : all);
  return raw;
}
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
// The sizes of the proof as one line for the check's output; none for a plan with no rows.
const sizesLine = kit => { const z = kit?.sizes; return z?.files.length ? `kit text sizes on the default branch, now and planned: ${z.files.map(f => `${f.file} ${f.before} -> ${f.after} (${f.change >= 0 ? '+' : ''}${f.change})`).join('; ')}; total ${z.total.before} -> ${z.total.after} (${z.total.change >= 0 ? '+' : ''}${z.total.change}) bytes` : null; };
// The refusal of an item whose approved meaning has moved on: both steps that refresh it, and who approves it at this stage.
// At the intent stage the owner approves the item on its own; once the change is at meaning or open, the plan carries the approval.
const staleItemMessage = (t, id, why, stage) => `the item ${id} is stale: ${why.join('; ')}; draft it again (govkit draft ${t.name} item ${id}), submit it (govkit record submit ${t.name} item --id ${id}), and ${stage === 'intent' ? 'have the owner approve it against the requirements as they are now' : 'it is approved with the plan rather than through a separate intent-approval route'}.`;
// plan written: the plan file, its items, its check, and the items' freshness.
// The early plan-file checks over plain plan text and items; `checkPlanWritten` reads the repository for them.
export function planWrittenBasics({t, text = '', plan = null, placeholders = [], partly = false, expected = []}) {
  if (text === '') throw refuse('no-plan-file', 'retry-safe', `${planFile(t.name)} is not in the worktree; write the plan there.`);
  // Under --check, the template's own task (its title still a placeholder) is "tasks not yet written", not a task to check.
  const p = partly ? {...plan, tasks: plan.tasks.filter(x => !(x.n === null && placeholderIn(x.title, placeholders)))} : plan;
  if (p.name !== t.name) throw refuse('plan-invalid', 'retry-safe', `the plan's title names "${p.name}", not ${t.name}.`);
  const key = l => [...l].sort().join(', ');
  if (key(p.items) !== key(expected)) throw refuse('plan-invalid', 'retry-safe', `the plan's items are ${p.items.join(', ') || 'none'}; the change was opened for ${expected.join(', ') || 'none'}. A plan keeps the items it was opened for.`);
  return {plan: p};
}
// The check-plan verdict over plain problems, taken items and stale items; `checkPlanWritten` gathers those facts.
export function planWrittenVerdict({t, bad = [], mechanical = [], partly = false, taken = [], stale = [], notes = []}) {
  if (mechanical.length) throw refuse('plan-invalid', 'retry-safe', [...new Set([...bad, ...mechanical])].map((l, i) => `${i ? '\n  ' : ''}${l}`).join('') + '.');
  // Under --check, a Meaning that passes its own checks is fingerprinted though Tests, Documentation or the tasks are not yet written.
  const pending = partly && bad.length && bad.every(tasksPartProblem) ? bad : [];
  if (bad.length && !pending.length) throw refuse('plan-invalid', 'retry-safe', `${bad.slice(0, 8).join('; ')}${bad.length > 8 ? ` (+${bad.length - 8} more)` : ''}.`);
  if (taken.length) throw refuse('item-taken', 'stop', `${taken.map(x => `the item ${x.id} is already planned by the open plan ${x.plan}`).join('; ')}; one item has one plan.`);
  if (stale.length) throw refuse('item-stale', 'owner-action', staleItemMessage(t, stale[0].id, stale[0].why, stale[0].stage));
  return {pending, notes};
}
function checkPlanWritten(ctx, {t, started, intent, entries, text, partly = false, forAsk = false}) {
  const {repo, kitRoot} = ctx, ref = defaultOrHead(repo);
  const placeholders = templatePlaceholders(kitRoot, 'plan'), atHead = parsePlan(readAt(repo, 'HEAD', planFile(t.name)) ?? '').items, expected = atHead.length ? atHead : started.items ?? [];
  let {plan} = planWrittenBasics({t, text, plan: parsePlan(text), placeholders, partly, expected});
  const view = intent.view ?? projectItems(repo, ref, {except: t.name});
  const items = effectiveItems(repo, t, stageOf(repo, t), draftDir(repo, t), plan.items);
  const researchCount = ledgerCount(readRecord(repo, RESEARCH_FILE)) + entries.filter(x => x.d.id === 'research').length;
  // A plan written on the simple path and raised since is still the short plan: it is not refused for the sections it lacks.
  const raised = hasBranch(repo, t.name) && plan.ratings?.present && follows(plan).path !== 'simple' && (w => !!w && followsOf(readAt(repo, w.commit, planFile(t.name)))?.path === 'simple')(writtenPlan(repo, t));
  const asShort = raised ? {...plan, ratings: {...plan.ratings, path: {line: 'Path: simple: as written', simple: true, words: 'as written'}}} : plan;
  const kit = kitProofOf(repo, plan), bad = checkPlan(asShort, {items, researchCount, placeholders, forAsk, raised, due: dueOf(kitRoot, asShort, kitTextOf(repo)), blocks: dueBlocksOf(kitRoot, asShort, kitTextOf(repo)), kit, format: started?.planFormat});
  // The mechanical checks of the tasks against the repository and the ledger: every problem, one line each.
  let numbers = []; try { numbers = parseLedger(readLedger(repo, t.name)).entries.map(e => e.number); } catch { /* none */ }
  for (const x of entries.filter(x => x.d.id === 'plan-ledger')) numbers.push(Math.max(0, ...numbers) + 1);
  const mb = (git(repo, ['merge-base', defaultOrHead(repo), 'HEAD'], {soft: true}) ?? '').trim(), gone = new Set();
  if (mb) for (const line of (git(repo, ['diff', '--name-status', '-M', '--diff-filter=DR', mb, 'HEAD'], {soft: true}) ?? '').split('\n')) {
    const [st, from] = line.split('\t');
    if (from && /^[DR]/.test(st)) gone.add(from);
  }
  const refs = checkPlanRefs(plan, {items, format: started?.planFormat, entries: numbers,
    has: path => git(repo, ['cat-file', '-e', `HEAD:${path}`], {soft: true}) !== null,
    wasThere: path => gone.has(path),
    isFile: path => git(repo, ['cat-file', '-t', `HEAD:${path}`], {soft: true})?.trim() === 'blob'});
  // A simple plan stays inside the item it was written for: items match, every requirement is named, every Write is in Parts affected.
  const coverage = !partly && plan.ratings?.present && follows(plan).path === 'simple' ? itemCoverageProblems({startedItems: expected, plan, items}) : [];
  const mechanical = [...new Set([...refs, ...coverage])];
  const taken = plan.items.filter(id => view.inProgress[id]).map(id => ({id, plan: view.inProgress[id]})), stale = [];
  for (const id of plan.items) {
    if (id in intent.overlay) continue;   // drafted in this action: approved now, against the requirements as they are now
    const why = staleOf(repo, view.all[id], ref);
    if (why.length) { stale.push({id, why, stage: stageOf(repo, t)}); break; }
  }
  const verdict = planWrittenVerdict({t, bad, mechanical, partly, taken, stale, notes: [...planNotes(plan), ...[sizesLine(kit)].filter(Boolean)]});
  checkApplicable(repo, plan.items, id => intent.overlay[id] ?? view.all[id], ref);
  return verdict;
}

// The start record after approve and plan now: the committed drafts are gone, nothing is marked checked, no hand or usage is counted twice.
function carryStart(ctx, {dir, started, gone, name}) {
  for (const f of gone) rmSync(join(dir, f), {force: true});
  const agent = ownSession(ctx.launcher, ctx.env)?.id, reading = ctx.launcher?.kind === 'paseo' && agent ? usageOf(ctx.launcher, agent) : null;
  updateStart(dir, cur => {
    const o = {...(cur ?? started), carriedOn: name, hands: [], drafts: Object.fromEntries(Object.entries((cur ?? started).drafts ?? {}).filter(([f]) => !gone.includes(f)))};
    for (const k of ['check', 'recordsCommit', 'recordsRoute', 'recordsDrafts', 'independent', 'usage0']) delete o[k];
    if (reading) o.usage0 = {ref: agent, ...reading};
    return o;
  });
}
// One step of the planning card, as the card prints it.
function stepText(doc, kitRoot, label) {
  const card = phaseCard(doc, kitRoot, {phase: 2, way: 'ask-first', approved: true}), from = card.indexOf('# Procedure'), to = card.indexOf('# Records');
  return card.slice(from, to).split(/\n(?=\d+\. )/).find(b => b.includes(`\`${label}\``))?.trimEnd() ?? label;
}
// ---- draft <name> plan --items <id>[,<id>] and open <name> --items <id>[,<id>] --approved "<words>"
// Before the owner's yes to the Meaning only the drafts folder exists: `draft plan` writes the plan and its approval entry there, the route
// `plan written --check` checks them, and `open` (the yes) makes the change's branch and worktree and moves the plan and the drafts into it.
const LEDGER_DRAFT = /^(governance-ledger|research|follow-ups|plan-ledger)\.[a-z-]+\.md$/;
export function itemsOf(opts) {
  const wanted = String(opts.items ?? '').split(',').map(s => s.trim()).filter(Boolean);
  if (!wanted.length) throw refuse('bad-items', 'retry-safe', 'name the items the change is for: --items <id>[,<id>].', NOTHING_WRITTEN);
  for (const id of wanted) if (!NAME.test(id)) throw refuse('bad-name', 'retry-safe', `"${id}" is not a valid item id (lower-case letters, digits and hyphens).`, NOTHING_WRITTEN);
  if (new Set(wanted).size !== wanted.length) throw refuse('bad-items', 'retry-safe', `an item is named twice in --items ${wanted.join(',')}.`, NOTHING_WRITTEN);
  return wanted;
}
// The item validation of `readyToPlan` and `open` over plain item, draft and state facts.
export function readyItemChecks({t, stage, dir, wanted = [], known = [], hasDraft = {}, states = {}, overlay = {}, stale = {}}) {
  for (const id of wanted) {
    if (!known.includes(id) && hasDraft[id]) throw refuse('item-not-submitted', 'retry-safe', `the item ${id} is drafted (${join(dir, `item.${id}.md`)}) and not yet submitted; submit it first: govkit record submit ${t.name} item --id ${id}.`, NOTHING_WRITTEN);
    if (!known.includes(id)) throw refuse('no-such-item', 'retry-safe', `"${id}" is neither a drafted item nor a wanted item on ${RECORDS_BRANCH}; the items are ${known.join(', ') || 'none'}${didYouMean(id, known)}.`, NOTHING_WRITTEN);
    const state = states[id];
    if (state !== 'ready') throw refuse('item-not-ready', 'stop', `the item ${id} is not ready: ${state ?? 'unknown'}.`, NOTHING_WRITTEN);
    if (overlay[id]) continue;
    const why = stale[id] ?? [];
    if (why.length) throw refuse('item-stale', 'owner-action', staleItemMessage(t, id, why, stage), NOTHING_WRITTEN);
  }
}
// The plan-draft checks of `open` over plain plan text and changed-draft facts.
export function openPlanDraft({t, plan = '', wanted = [], planExists = true}) {
  if (!planExists) throw refuse('no-plan-draft', 'retry-safe', `the plan is not drafted: govkit draft ${t.name} plan --items ${wanted.join(',')}; the owner is asked about it, and then the change is opened.`, NOTHING_WRITTEN);
  const parsedPlan = parsePlan(plan), key = l => [...l].sort().join(', ');
  if (key(parsedPlan.items) !== key(wanted)) throw refuse('bad-items', 'retry-safe', `the plan draft is for the items ${parsedPlan.items.join(', ') || 'none'}, not ${wanted.join(', ')}.`, NOTHING_WRITTEN);
  return parsedPlan;
}
export function openCheckGate({t, itemYes = false, reviewFirst = false, startedCheck = null, changed = []}) {
  if (itemYes || reviewFirst) return;
  if (!startedCheck || startedCheck.group !== 'plan written') throw refuse('no-check', 'stop', `no check was run on the plan draft; run govkit route planning ${t.name} "plan written" --check, show the owner what it checked, and ask again.`, NOTHING_WRITTEN);
  if (changed.length) throw refuse('changed-since-check', 'stop', `${changed.join(', ')} changed since the check (an owner is asked only about what was checked); check again: govkit route planning ${t.name} "plan written" --check, and show the owner the changed text.`, NOTHING_WRITTEN);
}
// The draft-plan refusals over plain existence and ratings facts.
export function draftPlanRefusal({t, path, exists = false, stage, rated = false}) {
  if (exists) throw refuse('draft-exists', 'retry-safe', `the draft ${path} already exists; edit it, or delete it to draft it again.`, NOTHING_WRITTEN);
  if (stage === 'intent' && !rated) throw refuse('no-phase-one-ratings', 'retry-safe', 'Rate the starting items before drafting the plan.');
}
// What both calls need before they write: the change is not open, planning was started, the items are ready. Returns what they use.
// At the intent stage the drafts are in the primary checkout and the change's folder must not exist; at the meaning stage they are in the
// change's folder, which `open` then uses.
// An empty folder (the one the end of a change leaves for its planner) is not taken: the worktree is made in it.
const folderTaken = wt => existsSync(wt) && !(statSync(wt).isDirectory() && readdirSync(wt).length === 0);
function readyToPlan(ctx, t, wanted) {
  const {repo, kitRoot} = ctx, stage = stageOf(repo, t), branch = CHANGE_PREFIX + t.name;
  // An open change that already has its plan has it in the checkout that runs the call or on its branch: neither place is drafted again.
  if (stage === 'open' && (existsSync(join(repo, planFile(t.name))) || listAt(repo, branch, `plans/${t.name}`).length)) throw refuse('plan-exists', 'stop', `the branch ${branch} already exists.`, NOTHING_WRITTEN);
  // An open change with no plan file is drafted only in its own checkout; from another one the branch it cannot reach is the answer.
  if (stage === 'open' && branchOf(repo) !== branch) throw refuse('plan-exists', 'stop', `the branch ${branch} already exists.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  checkDiverged(repo, NOTHING_WRITTEN);
  const ref = defaultOrHead(repo), wt = stage === 'meaning' || stage === 'open' ? changeFolder(repo, t.name) : join(primaryTop(repo), worktreeDir(t.name));
  const dir = draftDir(repo, t, stage), started = readStart(dir);
  if (!started || started.action !== 'planning' || started.target !== t.label)
    throw refuse('not-started', 'retry-safe', `planning was not started for ${t.label}; run: govkit start planning ${t.name}.`, NOTHING_WRITTEN);
  if (started.items?.length && (wanted.length !== started.items.length || wanted.some(id => !started.items.includes(id))))
    throw refuse('bad-items', 'retry-safe', 'Use the item selection recorded for this change.', NOTHING_WRITTEN);
  const earlier = pendingCommit(repo, started);
  if (earlier) throw refuse('earlier-commit-pending', 'stop', `the route ${started.recordsRoute ?? '?'} of ${started.action} already committed to the records branch (${shortOf(repo, earlier)}); take that route again to finish.`, NOTHING_WRITTEN);
  if (listAt(repo, ref, `plans/${t.name}`).length) throw refuse('plan-exists', 'stop', `plans/${t.name}/ already exists on ${ref}.`, NOTHING_WRITTEN);
  if (stage === 'intent' && folderTaken(wt)) throw refuse('plan-exists', 'stop', `the folder ${wt} already exists.`, NOTHING_WRITTEN);
  configOf(repo, NOTHING_WRITTEN);
  // The drafts as they stand, checked as a planning route would (the approval is not required yet).
  const intent = checkIntentDrafts(ctx, {t, dir, started, route: 'plan written', ownerRoute: true, collect: true, earlier: null, tail: NOTHING_WRITTEN});
  const view = intent.view ?? projectItems(repo, ref, {except: t.name});
  const known = [...new Set([...Object.keys(view.wanted), ...intent.items.map(x => x.id)])].sort(), hasDraft = {}, states = {}, stale = {};
  for (const id of wanted) {
    hasDraft[id] = existsSync(join(dir, `item.${id}.md`));
    states[id] = view.states?.[id] ?? view.states?.get?.(id);
    if (known.includes(id) && states[id] === 'ready' && !(id in intent.overlay)) stale[id] = staleOf(repo, view.all[id], ref);
  }
  readyItemChecks({t, stage, dir, wanted, known, hasDraft, states, overlay: intent.overlay, stale});
  checkApplicable(repo, wanted, id => intent.overlay[id] ?? view.all[id], ref, NOTHING_WRITTEN);
  return {ref, branch, wt, dir, started, intent, view, stage};
}

export const draftPlan = (...a) => inCommand(() => draftPlanRun(...a));
function draftPlanRun(ctx, opts) {
  const {repo, kitRoot, env} = ctx, t = targetOf(opts.name, NOTHING_WRITTEN), wanted = itemsOf(opts);
  const {ref, dir, started, intent, view, stage} = readyToPlan(ctx, t, wanted), path = join(dir, 'plan.md'), approvalPath = join(dir, 'plan-ledger.approval.md');
  draftPlanRefusal({t, path, exists: existsSync(path), stage, rated: rated(started)});
  const parsed = Object.fromEntries(wanted.map(id => [id, (intent.overlay[id] ?? view.all[id])?.parsed]).filter(([, p]) => p));
  const asked = rated(started) ? phaseOneRatingsOf(started) : null, withRatings = md => asked ? FACTORS.reduce((s, f) => s.replace(new RegExp(`^${f[0].toUpperCase()}${f.slice(1)}: <.*$`, 'm'), () => `${f[0].toUpperCase()}${f.slice(1)}: ${asked[f].rating} (first guess): ${asked[f].reason}`), md) : md;
  const holds = asked ? follows({risk: asked.risk.rating, openness: asked.openness.rating, reach: asked.reach.rating, kitText: kitTextOf(repo)}).holds : null, meaningTemplate = dueText(templateOf(kitRoot, 'plan', 'meaning'), entryDef(kitRoot, 'plan', 'meaning'), holds);
  // The tasks part holds the blocks its template makes due, by the conditions the template carries.
  const simpleWork = lookFollows(asked)?.path === 'simple', tasksTemplate = ((x) => simpleWork ? x.replace(/^Where: <.*>$/m, 'Where: a worker') : x)(dueText(templateOf(kitRoot, 'plan', 'tasks'), entryDef(kitRoot, 'plan', 'tasks'), holds));
  const shared = sharedGuidance([]).map(l => `> ${l}`).join('\n');
  const text = `# Plan: ${t.name}\n\n${shared}\n${withRatings(meaningDraft(meaningTemplate, wanted, scenariosOf(parsed, wanted)))}\n\n${tasksTemplate.replace(/^> Realizes: .*$/m, `> Realizes: copy the names exactly, separated by semicolons. The requirements of the items (an item that changes none is named by its id): ${realizableNames(parsed, wanted).join('; ') || 'none'}.`)}\n`;
  const approval = newEntry(kitRoot, 'plan-ledger', 'approval', {plan: t.name, action: 'planning', route: 'pending', date: today(), session: sessionOf(env), base: shortRef(repo, ref)});
  writeFileSync(path, text);
  writeFileSync(approvalPath, approval);
  updateStart(dir, cur => { const o = cur ?? started; return {...o, items: wanted, drafts: {...(o.drafts ?? {}), 'plan.md': {path, sha1: sha1(text)}, 'plan-ledger.approval.md': {path: approvalPath, sha1: sha1(approval)}}}; });
  const enteringPhaseTwo = stage === 'intent' && !started.items?.length && !canStartPlanner(ctx.launcher) && wanted.every(id => !(id in intent.overlay));
  const card = enteringPhaseTwo ? `\n${phaseCard(load(kitRoot), kitRoot, {phase: 2, way: lookFollows(asked).way})}` : '';
  return {output: `draft: ${path}\nitems: ${wanted.join(', ')}\n${stageOf(repo, t) === 'meaning' ? `The plan's Meaning is written here, in the change's folder; nothing is committed on ${CHANGE_PREFIX}${t.name} until the owner says yes.` : "The plan's Meaning is written here; no branch or worktree exists until the owner says yes."} Check it: govkit route planning ${t.name} "plan written" --check\n${card}`, path};
}

export const open = (...a) => inCommand(() => openRun(...a));
// `itemYes` (from plan written only): simple work opened on the owner's yes to what is wanted, kept with its place; no check of the plan is asked for,
// since the owner was not shown it.
// `reviewFirst` (from plan written only): a plan with no design choice, opened with no owner's words so that it is reviewed before they are asked; the route checked it whole.
function openRun(ctx, opts, {itemYes = null, reviewFirst = false} = {}) {
  const {repo, kitRoot} = ctx;
  load(kitRoot);
  const t = targetOf(opts.name, NOTHING_WRITTEN), wanted = itemsOf(opts), words = collapse(opts.approved);
  if (!itemYes && !reviewFirst && markedNoPlan(repo, t)) return openInPlace(ctx, t, wanted, words);
  if (!words && !reviewFirst) throw refuse('needs-owner', 'owner-action', `the change is opened on the owner's yes to the Meaning; check the plan draft, ask them, then pass their words: --approved "<their words>".`, NOTHING_WRITTEN);
  const {branch, wt, dir, started, stage} = readyToPlan(ctx, t, wanted);
  // The plan draft, as the owner was shown it: checked, and not changed since.
  let plan = null; try { plan = readFileSync(join(dir, 'plan.md'), 'utf8'); } catch { /* absent */ }
  const parsedPlan = openPlanDraft({t, plan: plan ?? '', wanted, planExists: plan !== null});
  const was = itemYes || reviewFirst ? null : started.check;
  openCheckGate({t, itemYes, reviewFirst, startedCheck: was});
  const changed = itemYes || reviewFirst ? [] : Object.entries(was?.drafts ?? {}).filter(([k, sum]) => {
    if (k === `${planFile(t.name)} (Meaning)`) return sha1(approvedOf(plan) ?? '') !== sum;
    if (k === `${planFile(t.name)} (whole)`) return false;   // a check made before the fingerprint of the whole simple plan was dropped
    if (k === ratingsKey(t)) return sha1(ratingLinesOf(plan)) !== sum;
    try { return printOf(k, readFileSync(join(dir, k), 'utf8'), () => planShown(parsedPlan, {sizes: kitProofOf(repo, parsedPlan)?.sizes})) !== sum; } catch { return true; }
  }).map(([k]) => k);
  openCheckGate({t, itemYes, reviewFirst, startedCheck: was, changed});
  // At the meaning stage the place exists: its branch has no commits of its own, so it is brought up to the default branch and the plan is written there.
  // At the intent stage the place is made now, as at a yes that comes before the plan.
  const made = stage === 'meaning' ? null : makePlace(ctx, t, {dir, started, items: wanted, record: {check: was}});
  const where = made ?? {wt, newDir: dir, record: readStart(dir)};
  try {
    if (!made) {
      const own = ownCommitsOf(repo, t.name);
      if (own !== 0) throw refuse('plan-exists', 'stop', `${branch} has commits of its own (${own ?? 'unreadable'}), so it is not at the meaning stage.`, NOTHING_WRITTEN);
      git(where.wt, ['merge', '-q', '--ff-only', defaultOrHead(repo)]);
      readsChanged();
    }
    const planPath = join(where.wt, planFile(t.name));
    mkdirSync(join(planPath, '..'), {recursive: true});
    writeFileSync(planPath, plan);
    rmSync(join(where.newDir, 'plan.md'), {force: true});
    const drafts = Object.fromEntries(Object.entries(where.record.drafts ?? {}).filter(([f]) => f !== 'plan.md'));
    const record = reviewFirst ? {...where.record, reviewFirst: true, stage: 'open', head: commitOf(where.wt, 'HEAD'), items: wanted, drafts}
      : {...where.record, ...(was ? {check: was} : {}), approved: words, yesFor: itemYes ? sha1(approvedOf(plan) ?? '') : was.drafts?.[`${planFile(t.name)} (Meaning)`], stage: 'open', head: commitOf(where.wt, 'HEAD'), items: wanted, drafts};
    if (reviewFirst) { delete record.approved; delete record.yesFor; delete record.check; }
    if (itemYes) record.yesItem = itemYes; else delete record.yesItem;
    delete record.itemYes;
    updateStart(where.newDir, () => record);
  } catch (e) {
    if (made) removePlace(repo, t, made.wt);
    if (e instanceof Refusal) throw e;
    throw refuse('open-failed', 'stop', `${firstLine(e)}; ${made ? 'the branch and the worktree were removed' : 'the place is as it was'}.`);
  }
  if (made && !canStartPlanner(ctx.launcher)) bindContinuation(ctx, t, where.wt);
  const planPath = join(where.wt, planFile(t.name)), paths = Object.values(readStart(where.newDir).drafts).map(d => d.path), ws = made ? made.ws : null, named = renameLine(ctx, t);
  return {output: [`opened: ${branch}`, `items: ${wanted.join(', ')}`, `worktree: ${where.wt}`, `plan file: ${planPath}`, 'drafts:', ...paths.map(p => `- ${p}`), ...(ws ? [ws] : []),
    ...(made && ownSession(ctx.launcher, ctx.env) ? [`The change's workspace is ${t.name}; this session cannot be moved into it and stays where it is${named ? `: ${named.replace(/^session: /, '')}` : ', named ' + plannerTitle(ctx, t)}.`] : []),
    `Go on in the worktree: cd ${where.wt}`, `Then: write the tasks (the step write-tasks), then govkit route planning ${t.name} "plan written"`, YES_RECORDED].join('\n') + '\n', worktree: where.wt, branch, drafts: paths};
}

// Work marked as done in place, before its place is made, with no plan drafted: `open` makes the place for the edit and keeps the mark.
function markedNoPlan(repo, t) {
  try {
    if (stageOf(repo, t) !== 'intent') return false;
    const dir = draftDir(repo, t, 'intent'), st = readStart(dir);
    return st?.action === 'planning' && st.target === t.label && inPlaceOf(st) && !existsSync(join(dir, 'plan.md'));
  } catch { return false; }
}
// `open` for work marked as done in place: the owner's yes to what is wanted (the one a holding route recorded, else the words given here) makes the change's
// place; the mark stays, no plan is written and no planner is started, and the edit and its closing route are next. The item must be wanted already: the
// approval of what is wanted is recorded by a route, never here.
function openInPlace(ctx, t, wanted, words) {
  const {repo} = ctx, {dir, started, intent, view} = readyToPlan(ctx, t, wanted);
  const notYet = wanted.filter(id => id in intent.overlay || !(id in view.wanted));
  if (started.itemYes?.words && (wanted.length !== started.items?.length || wanted.some(id => !started.items.includes(id))))
    throw refuse('bad-items', 'retry-safe', 'Use the starting items the owner’s recorded yes covers.', NOTHING_WRITTEN);
  if (!notYet.length && !inPlaceEligible(phaseOneRatingsOf(started), wanted.map(id => view.wanted[id])))
    throw refuse('in-place-requirement', 'stop', 'The starting items cannot be done in place.', NOTHING_WRITTEN);
  if (notYet.length) throw refuse('item-not-approved', 'owner-action', `the item ${notYet.join(', ')} is drafted and not approved yet, and govkit open records no approval of what is wanted. For work done in place one route records the owner's yes and opens the change for the edit: ${inPlaceYes(t)}`, NOTHING_WRITTEN);
  const kept = collapse(started.itemYes?.words), yes = kept ? started.itemYes : words ? {words, shown: ''} : null;
  if (!yes) throw refuse('needs-owner', 'owner-action', `${t.label} is marked as done in place and no owner's yes to the edit is recorded with it; pass their words: ${inPlaceOpen(t, wanted)} --approved "<their words>".`, NOTHING_WRITTEN);
  const place = makePlace(ctx, t, {dir, started, items: wanted, record: {itemYes: yes}});
  bindContinuation(ctx, t, place.wt);
  return {output: [`opened for the edit: ${CHANGE_PREFIX}${t.name} (nothing committed on it until the route done in place records the edit, under the owner's yes to what is wanted: "${collapse(yes.words)}")`,
    `items: ${wanted.join(', ')}`, `worktree: ${place.wt}`, ...(place.ws ? [place.ws] : []), `${t.label} stays marked as done in place: no plan is written, and the owner is not asked again.`,
    phaseCard(load(ctx.kitRoot), ctx.kitRoot, {phase: 2, way: 'in-place'}), inPlaceLocation(place.wt), `Close: govkit route planning ${t.name} "${DONE_IN_PLACE}"`, inPlaceNext(t)].join('\n') + '\n', worktree: place.wt, branch: CHANGE_PREFIX + t.name, drafts: []};
}

// Removes a place this call made: the worktree, its folder and the branch.
function removePlace(repo, t, wt) {
  git(repo, ['worktree', 'remove', '--force', wt], {soft: true});
  rmSync(wt, {recursive: true, force: true});
  git(repo, ['worktree', 'prune'], {soft: true});
  git(repo, ['branch', '-D', CHANGE_PREFIX + t.name], {soft: true});
}
// The change's place: its branch from the default branch, its folder (a worktree), the drafts moved there from the primary checkout with their start record,
// and its workspace. Callable before a plan exists; the start record carries no `approved`, so the change reads as at the meaning stage until the plan's yes.
// `record`: fields added to the start record. Returns {wt, newDir, record, ws}; on a failure nothing is left and the drafts are as they were.
export function makePlace(ctx, t, {dir, started, items, record: extra = {}}) {
  const {repo} = ctx, branch = CHANGE_PREFIX + t.name, wt = join(primaryTop(repo), worktreeDir(t.name));
  if (hasBranch(repo, t.name)) throw refuse('plan-exists', 'stop', `the branch ${branch} already exists.`, NOTHING_WRITTEN);
  if (folderTaken(wt)) throw refuse('plan-exists', 'stop', `the folder ${wt} already exists.`, NOTHING_WRITTEN);
  // The drafts as they will be in the worktree (read now, so that a draft that does not parse refuses before any write).
  const newDir = join(wt, draftsDir(t.name)), files = readdirSync(dir).filter(f => !f.startsWith('.start.')), moved = new Map();
  for (const f of files) {
    const text = readFileSync(join(dir, f), 'utf8');
    if (LEDGER_DRAFT.test(f)) { try { parseLedger(text); } catch (e) { throw refuse('draft-invalid', 'retry-safe', `${f}: ${firstLine(e)}.`, NOTHING_WRITTEN); } }
    moved.set(f, text);
  }
  ensureExcluded(repo);
  let ok = false, created = false;   // created: this call made the branch and the worktree, so only then may it remove them
  try {
    git(repo, ['worktree', 'add', '-q', '--no-track', '-b', branch, wt, defaultOrHead(repo)]);
    created = true;
    ctx.afterWorktree?.(wt); readsChanged();
    mkdirSync(newDir, {recursive: true});
    const record = {...started, ...extra, stage: 'meaning', head: commitOf(wt, 'HEAD'), items, drafts: {}};
    delete record.approved;
    for (const [f, text] of moved) {
      writeFileSync(join(newDir, f), text);
      record.drafts[f] = {...(started.drafts?.[f] ?? {sha1: null}), path: join(newDir, f)};   // same text, same sha1: touched stays touched
    }
    updateStart(newDir, () => record);
    ctx.afterDrafts?.(wt); readsChanged();
    ok = true;
    rmSync(dir, {recursive: true, force: true});
    return {wt, newDir, record, ws: workspaceLine(ctx, {path: wt, title: t.name})};
  } catch (e) {
    if (ok) throw e;
    if (created) removePlace(repo, t, wt);
    if (e instanceof Refusal) throw e;
    throw refuse('open-failed', 'stop', `${firstLine(e)}; ${created ? 'the branch and the worktree were removed' : 'nothing was created'} and the drafts are as they were.`);
  }
}
