// Pure action decisions and text composition from action.mjs. No I/O imports.
import {join} from 'node:path';
import {ACTIONS, NAME, CHANGE_PREFIX, RECORDS_BRANCH, GOVERNANCE_LEDGER, RESEARCH_FILE, changeFile, planLedger} from './paths.mjs';
import {FACTORS, RATINGS, isDue, follows, holdsOf, parsePlan, phaseOneRatingsOf, assignmentOf, revisedShown, intentShown, placeholderIn, tasksPartProblem, parseWarmAnchor} from './plan.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {SEP, parseLedger, listEntries, answerOf} from './records-core.mjs';
import {hv, collapse, setHeader} from './target-core.mjs';
import {idOf} from './finding-core.mjs';
import {heldLine} from './level-core.mjs';
import {standingLine} from './models-core.mjs';
import {BLOCKED_TARGET, FINDINGS_TARGET} from './framework-core.mjs';
import {didYouMean} from './suggest.mjs';
import {evaluateGates, evaluateTaskExecution} from './gates-core.mjs';
import {protectedPlanMeaning, hashSections} from './section-hash.mjs';
import {isChangeFormat} from './change-artifact.mjs';

// Checks that `nowText` only appends task(s) to `thenText` while keeping protected sections and all prior tasks unchanged.
export function appendOnlyDiff(thenText, nowText, {expectedAppended = null} = {}) {
  if (thenText == null || nowText == null) return {ok: false, reason: 'missing standing plan or current plan'};
  if (isChangeFormat(thenText) && isChangeFormat(nowText)) {
    const ha = hashSections(thenText), hb = hashSections(nowText);
    if (ha.intent !== hb.intent) return {ok: false, reason: '# Intent was modified'};
    if (ha.plan.meaning !== hb.plan.meaning) return {ok: false, reason: 'protected plan meaning was modified'};
    if (ha.plan.exceptions !== hb.plan.exceptions) return {ok: false, reason: '## Execution exceptions was modified'};
  }
  const prior = parsePlan(thenText).tasks.filter(x => x.n !== null);
  const curr = parsePlan(nowText).tasks.filter(x => x.n !== null);
  const priorByN = new Map(prior.map(x => [x.n, x]));
  const appended = [];
  for (const x of curr) {
    const was = priorByN.get(x.n);
    if (!was) appended.push(x.n);
    else if (was.raw !== x.raw) return {ok: false, reason: `prior task ${x.n} was modified`};
  }
  for (const x of prior) {
    if (!curr.some(c => c.n === x.n)) return {ok: false, reason: `prior task ${x.n} was removed`};
  }
  if (expectedAppended !== null) {
    const exp = new Set(expectedAppended);
    const extra = appended.filter(n => !exp.has(n));
    if (extra.length) return {ok: false, reason: `unexpected appended task${extra.length > 1 ? 's' : ''}: ${extra.join(', ')}`};
  }
  return {ok: true, prior, curr, appended};
}

// One canonical `Govkit-Disposition` line from a parsed declaration, or null when it is not canonical.
export const dispositionLine = ({id, review, tasks}) => `${id}=${review ? 'review' : tasks.join(',')}`;
// A declaration the route pinned: `FINDING=review` or `FINDING=TASK[,TASK...]`, taken only from the delimited shape the CLI accepts.
export function parseDeclaration(text) {
  const m = /^(\d+\.\d+)=(review|[1-9]\d*(?:,[1-9]\d*)*)$/.exec(String(text ?? '').trim());
  if (!m) return null;
  return {id: m[1], review: m[2] === 'review', tasks: m[2] === 'review' ? [] : [...new Set(m[2].split(',').map(Number))].sort((a, b) => a - b)};
}

// The one enforced decision on whether a plan review needs a fresh reviewer, over plain ledger entries and counts.
// It takes the plan's ledger entries `es`, the re-check line `rc`, and returns why `fresh` holds:
// `replaced` (over half of the protected Meaning replaced since the last plan review), `first` (first independent review due),
// `beyond` (the revised Meaning's re-check line asks for a fresh reviewer), or `missing` (a revised Meaning without an in-context line).
// A revision answering findings with at most half replaced is checked in context unless its re-check line asks for a fresh reviewer.
const REVIEW_LEVELS = ['review', 'challenge'];
export function freshPlanDecision({level = undefined, meaningChanged = false, action = 'plan-review', es = null, yes = true, rc = undefined, replaced = false, first: firstIn = undefined, revised: revisedIn = undefined, sourced = false} = {}) {
  es = es ?? [];
  const last = f => es.findLastIndex(f), prior = last(e => hv(e, 'kind') === action), ap = last(e => hv(e, 'kind') === 'approval');
  const indAt = last(e => hv(e, 'kind') === action && /^independent/.test(hv(e, 'reviewer') ?? ''));
  const approved = ap >= 0 ? hv(es[ap], 'approved') : '';
  const revised = revisedIn !== undefined ? revisedIn : (prior >= 0 && ap > prior && approved === 'revised meaning');
  const postApproval = prior >= 0 && ap > prior && approved === 'meaning' && meaningChanged;
  const rcText = rc !== undefined ? rc : ((revised || postApproval) && ap >= 0 ? hv(es[ap], 're-check') : '');
  const freshLine = /^fresh reviewer(?:: \S.*)?$/.test(rcText ?? ''), inContext = /^in context: \S.*$/.test(rcText ?? '');
  const first = firstIn !== undefined ? firstIn : ((es.length || sourced) ? yes && indAt < 0 : false);
  const raised = level !== undefined && REVIEW_LEVELS.includes(level) && indAt >= 0 && REVIEW_LEVELS.indexOf(hv(es[indAt], 'level')) < REVIEW_LEVELS.indexOf(level);
  const why = replaced ? 'replaced' : first ? 'first' : raised ? 'level' : postApproval && !inContext ? 'post-review-approval' : revised ? (freshLine ? 'beyond' : !inContext ? 'missing' : null) : null;
  const fresh = why !== null;
  const reason = why === 'replaced' ? 'over half of the protected Meaning was replaced since the last plan review'
    : why === 'first' ? 'this is the first independent plan review due'
    : why === 'level' ? 'the required review level is higher than the prior independent review or its level is unknown'
    : why === 'post-review-approval' ? 'Meaning changed after the review and its first approval has no in-context re-check line'
    : why === 'beyond' ? ((/^fresh reviewer:\s*(.*)$/.exec(rcText ?? '')?.[1] ?? '').trim() || 'the revision goes beyond the findings that caused it')
    : why === 'missing' ? 'the revised Meaning has no in-context re-check line' : '';
  return {fresh, why, reason, replaced, first, revised, rc: rcText ?? '', freshLine, inContext, prior};
}

const LEDGERS = ['governance-ledger', 'research', 'follow-ups', 'plan-ledger'];

// `intent approved` and `intent approved and planning` share one check.
const CHECKED_ROUTES = ['intent approved', 'intent approved and planning', 'plan written', 'plan approved', 'accepted'];
// The header lines of an entry that the route writes, which a check does not compare (docs/action-command.md, "What `route` checks").
const ROUTE_LINES = /^(authority|date|route|checked|approved|recorded):/;
export const withoutRouteLines = text => String(text).split(SEP).map(piece => {
  const lines = piece.split('\n'), end = lines.indexOf('');
  return (end < 0 ? lines : [...lines.slice(0, end).filter(l => !ROUTE_LINES.test(l)), ...lines.slice(end)]).join('\n');
}).join(SEP);

// The "Shown to the owner" section of an entry, as written.
// It ends at the next heading of the approval templates, so a `## ` line inside the summary stays in it.
const AFTER_SHOWN = ['Actions that need a yes', 'What it serves', 'What changed', 'Follow-ups read', 'How it was worked out', 'Research relied on', 'Capabilities and overlaps', 'Why these items', 'What comes next'];
const shownOf = raw => new RegExp(`^## Shown to the owner\\n([\\s\\S]*?)(?=\\n## (?:${AFTER_SHOWN.join('|')})\\n|(?![\\s\\S]))`, 'm').exec(parseLedger(raw).entries[0].body)?.[1].trim() ?? '';

const recheckSaid = rc => { const m = /^(in context|fresh reviewer)(?:: (\S.*))?$/.exec(rc ?? ''); if (!m) return rc ? `re-check: ${rc}` : '';
  const d = freshPlanDecision({rc, revised: true}), why = m[2] ? ` Why: ${m[2]}` : '';
  return !d.fresh ? `After your yes: the planner checks this revision itself, against the findings that caused it; no new fresh review.${why} Say "fresh review" to have one.`
    : `After your yes: a new fresh reviewer reviews the revised plan (recommended).${why} Say "no fresh review" to have the planner check it instead.`; };
// What the owner is shown of an approval entry: the summary, and a plan's re-check line under it. A revised meaning's plan show is its delta;
// a simple ask passed as `simple` is composed from its item's scope, outcome, exclusions and scenario delta.
const shownBlock = (raw, revised = null, simple = null) => { const rc = hv(parseLedger(raw).entries[0], 're-check'), shown = revised ? revisedShown(revised.was, revised.now, {sizes: revised.sizes}) : simple ? intentShown({...simple, actions: simple.actions ?? knownOf(raw)}) : shownOf(raw); return shown + (rc ? `\n\n${recheckSaid(rc)}` : ''); };
// The text the owner is shown of an intent approval, composed by the command from the drafted items and purposes and the entry's "What comes next".
const comesNextOf = raw => new RegExp(`^## What comes next\\n([\\s\\S]*?)(?=\\n## (?:${[...AFTER_SHOWN, 'Approved', 'Shown to the owner', 'Follow-ups read'].join('|')})\\n|(?![\\s\\S]))`, 'm').exec(parseLedger(raw).entries[0].body)?.[1].trim() ?? '';
const specItem = (id, p, before = null) => ({id, title: p.title, capabilities: p.capabilities.map(c => c.name), dependsOn: p.dependsOn, why: p.why, whatChanges: p.whatChanges, see: p.see, notIncluded: p.notIncluded,
  ...(before || p.before ? {before: before ?? p.before} : {}), capabilityOps: p.capabilities.map(c => ({name: c.name, ops: c.ops ?? []}))});

const lookOfPlan = plan => Object.fromEntries(FACTORS.map(f => [f, {rating: plan.ratings?.[f]?.rating ?? '', reason: plan.ratings?.[f]?.reason ?? ''}]));

const LONG_START = 40;   // lines of a start output after which its first lines name the next command
// The `approved:` of a plan's approval entry that records the owner's yes to what is wanted, under which simple work's plan is recorded.
export const ITEM_YES = 'what is wanted';
const YES_RECORDED = "the owner's yes is already recorded: take the route, no new ask";
const checkGroup = name => name.startsWith('intent approved') ? 'intent approved' : name;

const REVIEWED_ACTIONS = ['execute', 'delivery-review', 'completion'];

export const droppedRefusal = (dropped, why, tail) => refuse('item-not-wanted', 'stop', `${dropped.join('; ')}; the plan cannot be completed with it. ${why}`, tail);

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

export function reviewedPlanRefusal({t, tail, forAsk = false, reviewed = null, wasSimple = false, again = '', unapproved = false, itemYes = false, written = null, writtenAfterReview = false, dropped = [], moved = null, planChanged = false, inPlanning = false, writtenShort = '', reviewedShort = '', standsShort = '', rel = ''}) {
  const targetRel = rel || changeFile(t.name), back = why => refuse('plan-moved', 'stop', `${why}; it goes back through planning: govkit start planning ${t.name}.`, tail);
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
    throw refuse('plan-moved', 'stop', `the plan changed after its review passed (${id}). Put it back: git checkout ${id} -- ${targetRel}. ${inPlanning ? 'This session is in planning: if the plan must change, take the route corrected (the Meaning as approved) or plan written (the Meaning changed).' : 'If the plan must change, put it back first, take the route findings with an open finding that says so, and planning will change it.'}`, tail);
  }
}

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
// After two rounds with findings or blocks since the owner's last words, the next unsupervised retry is refused.
export const STOP_AT = 2;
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

export function nextDecision({doc, t, stage, last = null, rec = null, inPlace = false, heldMark = null, folder = '', reviewed = false, again = '', unapproved = false, itemYes = false, held = null, gatesConfig = null, gateSnapshot = null, openFindings = false}) {
  const ids = doc.actions.map(a => a.id).filter(i => i !== 'worker');
  const gates = gatesConfig && gateSnapshot ? evaluateGates(gateSnapshot, gatesConfig) : null;
  if (stage === 'meaning') {
    // The place is made and the plan not approved: nothing is committed on the branch, so the routes taken so far are on the records branch.
    return {action: 'planning', last: rec, stage, ...(gates ? {gates} : {}), why: `${t.label} is at meaning, not approved (${CHANGE_PREFIX}${t.name}, nothing committed on it yet)${rec ? `; the last route was ${rec.action}: ${rec.route}, on the records branch` : ''}.${inPlace ? ` It is done in place: the session that took it makes the edit in ${folder}, then closes it: govkit route planning ${t.name} "${DONE_IN_PLACE}".` : ''}`};
  }
  if (!last) {
    if (stage === 'open') return {action: 'planning', last, ...(gates ? {gates} : {}), why: 'no route has been committed for the plan yet.'};
    // Work done in place whose yes was recorded on a route that holds it: the mark stands, and the edit is next, with no second ask.
    return {action: 'planning', last: rec, stage: 'intent', ...(gates ? {gates} : {}), why: (rec ? `no change is open for ${t.label}; the last route was ${rec.action}: ${rec.route}, on the records branch.` : `no route has been committed for ${t.label}, and no change is open for it.`)
      + (heldMark ? ` It is marked as done in place and the owner's yes to what is wanted is recorded ("${heldMark.words}"): no new ask and no plan. Unless the owner said to hold it, open the change for the edit (${inPlaceOpen(t, heldMark.items)}), make the edit in the folder that names, then close it: govkit route planning ${t.name} "${DONE_IN_PLACE}".` : '')};
  }
  const via = `the last route was ${last.action}: ${last.route}, which goes to ${last.to}.`;
  if (openFindings || last.route === 'findings' || last.route === 'blocked') return {action: 'planning', last, ...(gates ? {gates} : {}), why: openFindings ? `${via} An open finding must be settled in planning.` : via};
  const unapprovedWhyHere = () => itemYes
    ? `${via} The work left the simple path and its plan was reviewed; the owner's yes to what is wanted is not an approval of the plan, so the reviewed plan is put to the owner next (planning), before more is built: ${planYesLine(t)}.`
    : `${via} The plan was reviewed before the owner was asked, and they have not approved it yet, so the reviewed plan is put to the owner next (planning), before anything is built: ${planYesLine(t)}.`;
  // A rating raised after the plan was written, or the plan checked again for a raise of openness: work that is not on the simple path and has no passed plan review goes to the plan review first.
  if (stage === 'open' && ['execute', 'delivery-review', 'completion'].includes(last.to)) {
    if (!reviewed || gates?.byGate?.[3]?.status === 'fail') return {action: 'plan-review', last, ...(gates ? {gates} : {}), why: `${via} A rating was raised after the plan was written, so the work is off the simple path: the plan review is next, by a fresh reviewer, and the reviewed plan is put to the owner before more is built; the owner is to be told now and accepts at the end.`};
    if (again) return {action: 'plan-review', last, ...(gates ? {gates} : {}), why: `${via} ${again}: the plan review is next.`};
    if (unapproved || gates?.byGate?.[4]?.status === 'fail') return {action: 'planning', last, ...(gates ? {gates} : {}), why: unapprovedWhyHere()};
  }
  // A review that passed a plan the owner has not approved, or a correction of it, goes to planning, which puts the reviewed plan to them.
  if (stage === 'open' && last.to === 'planning' && (unapproved || gates?.byGate?.[4]?.status === 'fail') && reviewed) return {action: 'planning', last, ...(gates ? {gates} : {}), why: unapprovedWhyHere()};
  if (ids.includes(last.to)) {
    // Approved work the owner holds waits at the build: the plan is still written and reviewed, and `held` is the next, in a shape of its own.
    const heldNow = last.to === 'execute' && stage === 'open' ? held : null;
    if (heldNow?.state === 'held') return {action: null, held: heldNow, last, ...(gates ? {gates} : {}), why: heldLine(t, heldNow)};
    return {action: last.to, last, ...(gates ? {gates} : {}), why: via};
  }
  return {action: null, last, ended: last.route, ...(gates ? {gates} : {}), why: via};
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

const isReview = a => !a.steps.some(s => s.type === 'act') && a.steps.some(s => s.type === 'review');

export function cheaperPlannerPrompt(called, call, name) {
  return ['Cheaper planner (offer this with the rest):', `This session is stronger than the work calls for (the ${called}: ${call}). Offer the owner a cheaper planner, two ways, and carry on as it is if they decline:`,
      `- Change this session's model to ${call} (recommended: it keeps what has been learned; the agent changes it itself where its host has a tool for it, then runs govkit models ${name}; Paseo's agent tool takes the Paseo agent ID, not the printed session ID; on a host without a model-change tool, tell the owner how to change it).`,
      `- Hand the planning to a new session on that slot: govkit hand ${name} --unit planning --brief <file>.`,
      `Record the answer with their words, carry on included: govkit models set ${name} planner [--provider <name>] --model <id> --thinking <effort> --owner "<their words>". Say yes to changing the model.`].join('\n');
}

export const isHere = t => /^here\b/i.test(String(t?.where ?? '').trim());
// The next unit of pending work: a task with Where: here yields to the planner, any other task is one worker unit; never a batch.
export function nextUnit(tasks, ctx = {}) {
  const list = (tasks ?? []).filter(Boolean), first = list[0] ?? null;
  if (!first) return {kind: 'none', task: null, remaining: false};
  let planner = isHere(first);
  if (ctx.gatesConfig) {
    const has = (xs, n) => xs instanceof Set ? xs.has(n) : Array.isArray(xs) && xs.includes(n);
    const fresh = !has(ctx.reopenedTasks, first.n) || has(ctx.freshWarmTasks, first.n);
    const reopened = has(ctx.reopenedTasks, first.n);
    const freshWarmAnchor = has(ctx.freshWarmTasks, first.n);
    const files = (first.write ?? []).map(x => typeof x === 'string' ? x : x.path);
    const verdict = evaluateTaskExecution({
      files,
      taskCount: list.length,
      pendingCount: list.length,
      where: first.where ?? '',
      reopened,
      freshWarmAnchor,
      ratings: ctx.ratings,
      capabilityDeltas: ctx.capabilityDeltas,
      verify: first.verify,
    }, ctx.gatesConfig);
    planner = Boolean(parseWarmAnchor(first.where) && fresh && verdict.mode === 'in-context');
  }
  return {kind: planner ? 'planner' : 'worker', task: first, remaining: list.length > 1};
}

// What follows from a plan's ratings, for the card and the routes: null for a plan with none (a Review line, or no plan yet), so every step is due.
// `requirementText`: whether the plan's items hold requirement text (the delivery review's step on scenarios is due for it, on the simple path too).
// `kitText`: whether the project keeps a size list for its kit text (`kitTextOf(repo)`), which makes the proof of kit text due.
export const followsOf = (text, requirementText = false, kitText = false, gatesConfig = null) => {
  const p = parsePlan(text ?? '');
  if (!p.ratings?.present) return null;
  const r = p.ratings;
  const gateSnapshot = {
    files: [...new Set((p.tasks ?? []).flatMap(t => (t.write ?? []).map(x => typeof x === 'string' ? x : x.path)).filter(Boolean))],
    capabilityDeltas: p.items?.length && requirementText ? [true] : [],
    taskCount: (p.tasks ?? []).filter(t => t.n !== null).length,
    ratings: {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'},
  };
  return follows({...p, requirementText, kitText, gateSnapshot}, gatesConfig);
};
// The conditions a draft is made under before the change is open: those of the plan draft's ratings once it holds them, else those of the first look; while neither is known,
// those of work with no ratings (beyond the simple path, as `follows` gives them).
const lookFollows = (look, kitText = false) => look && FACTORS.every(f => RATINGS.includes(look[f]?.rating)) ? {...follows({risk: look.risk.rating, openness: look.openness.rating, reach: look.reach.rating, kitText}), source: 'look'} : null;
// Work done in place: the first look all low and the session's mark in the start record. It has no planner and no place made at the yes here.
const inPlaceOf = started => !!started?.inPlace && FACTORS.every(f => phaseOneRatingsOf(started)?.[f]?.rating === 'low');
const rated = started => FACTORS.every(f => RATINGS.includes(phaseOneRatingsOf(started)?.[f]?.rating));

const holdsToDraft = (planDraft, look, kitText = false) => holdsOf(planDraft, kitText) ?? (lookFollows(look, kitText) ?? follows({kitText})).holds;

// The conditions under which a ledger draft is made (`making`) or asked and checked. A draft made before the change was open is asked as it was made: the start record keeps
// the conditions with it, and they go with it into the worktree. One made for simple work whose ratings have since left the
// simple path is asked for what they now call for. Any other draft is asked by the plan's ratings.
// The draft-conditions decision over plain start-record and holds facts; `holdsOfDraft` reads the repository for them.
export function draftHolds({open = false, started = null, file = '', making = false, now = null} = {}) {
  const kept = started?.drafts?.[file];
  if (making || !kept || !('holds' in kept)) return open || making ? now : null;
  return kept.holds?.simple && now && !now.simple ? now : kept.holds;
}

// A route decided only by steps that are not due (their `When:` does not hold) is not offered for that work.
export const routeDue = (a, r, fol, gatesConfig = null, gateSnapshot = null) => {
  if (!fol?.rated || !r.decided.length || r.name === 'blocked' || r.name === 'findings') return true;
  const effectiveFol = gatesConfig && !fol.gates && gateSnapshot ? {...fol, gates: evaluateGates(gateSnapshot, gatesConfig)} : fol;
  if (a?.id === 'plan-review' && effectiveFol?.gates?.byGate?.[3]?.mode === 'skipped' && r.name === 'passed') return false;
  return r.decided.some(d => { const s = a.steps.find(x => x.label === d.label); return !s || isDue(s.when?.trim(), effectiveFol.holds); });
};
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

const ledgerCount = text => { try { return listEntries(text ?? '').length; } catch { return 0; } };

// A plan with ratings always has a first review by a fresh reviewer (the simple path, which has none, is never at a plan review); only a Review line at the level check lets the planner review it.
const ratedPlan = text => Boolean(parsePlan(text ?? '').ratings?.present);
const isReviewEntry = x => x === 'plan-review' || x === 'delivery-review';

const pathOf = (d, t) => d.id === 'governance-ledger' ? GOVERNANCE_LEDGER : d.id === 'research' ? RESEARCH_FILE : planLedger(t.name);

const withdrawing0 = (action, stage, name) => action === 'planning' && stage !== 'intent' && name === 'withdrawn';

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
export function dispositionsOf({declared = null, lines = [], tasks = [], reviewEntry = null, completedTasks = null, appendedTasks = null}) {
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
  // Append-only grouped remediation: refuse reopening already-completed original tasks and require all corrected
  // task dispositions to map to the single newly appended grouped remediation task.
  if (completedTasks !== null || appendedTasks !== null) {
    const completed = new Set(completedTasks ?? []);
    const appended = [...(appendedTasks ?? [])];
    const mappedTasks = new Set([...byId.values()].flatMap(d => d.tasks));
    for (const n of mappedTasks) {
      if (completed.has(n))
        throw bad(`task ${n} is already completed and cannot be reopened; append a new grouped remediation task and map corrected delivery findings to it, or use =review.`);
    }
    if (appended.length > 1)
      throw bad(`delivery remediation may append only one grouped task, not ${appended.length} (${appended.join(', ')}).`);
    if (appended.length === 1) {
      const target = appended[0];
      const unmapped = [...mappedTasks].filter(n => n !== target);
      if (unmapped.length)
        throw bad(`all corrected delivery findings mapped to a task must name the newly appended grouped remediation task ${target}, not ${unmapped.join(', ')}.`);
      if (!mappedTasks.has(target))
        throw bad(`appended remediation task ${target} is not mapped by any --disposition.`);
    } else if (mappedTasks.size > 0 && appendedTasks !== null) {
      throw bad(`corrected delivery findings mapped to task ${[...mappedTasks].join(', ')} must map to a newly appended grouped remediation task.`);
    }
  }
  const order = [...byId.keys()].sort((a, b) => { const [ae, an] = a.split('.').map(Number), [be, bn] = b.split('.').map(Number); return ae - be || an - bn; });
  return {map: byId, tasks: new Set([...byId.values()].flatMap(d => d.tasks)), lines: order.map(id => dispositionLine(byId.get(id))), reviewEntry};
}
// The destination of a correction from the tasks, the done ones and whether a delivery repair reopened a task.
export function correctedTo({tasks = [], delivered = [], reopened = 0}) {
  const done = new Set(delivered), todo = tasks.filter(x => !done.has(x.n));
  return {to: reopened || !(tasks.length && todo.length === 0) ? 'execute' : 'delivery-review', todo};
}
// The check gate of an owner-decided route: section digests and checked inputs compared with the stored check.
export const SECTION_LABELS = {
  intent: '# Intent',
  ratings: '## Ratings & models',
  'plan.meaning': '# Plan',
  'plan.exceptions': '## Execution exceptions',
  'plan.tasks': '## Tasks',
  delivery: '# Delivery',
};
export function flatSections(sections) {
  if (!sections) return {};
  if (sections.plan && typeof sections.plan === 'object') {
    return {
      ...(sections.intent !== undefined ? {intent: sections.intent} : {}),
      ...(sections.ratings !== undefined ? {ratings: sections.ratings} : {}),
      ...(sections.plan.meaning !== undefined ? {'plan.meaning': sections.plan.meaning} : {}),
      ...(sections.plan.exceptions !== undefined ? {'plan.exceptions': sections.plan.exceptions} : {}),
      ...(sections.plan.tasks !== undefined ? {'plan.tasks': sections.plan.tasks} : {}),
      ...(sections.delivery !== undefined ? {delivery: sections.delivery} : {}),
    };
  }
  return {...sections};
}
export function checkedSectionsFor(sections, keys = []) {
  const flat = flatSections(sections);
  const want = keys.includes('intent') && !keys.includes('ratings') && flat.ratings !== undefined ? [...keys, 'ratings'] : keys;
  return Object.fromEntries(want.filter(k => flat[k] !== undefined).map(k => [k, flat[k]]));
}
export function changedDraftKeys({drafts = {}, sections = null, legacyIntent = null, inputs = null, was = null} = {}) {
  const changed = [];
  if (was?.sections || sections) {
    const nowSec = flatSections(sections), wasSec = flatSections(was?.sections);
    const keys = was?.sections ? Object.keys(wasSec) : Object.keys(nowSec);
    for (const k of keys) {
      if (nowSec[k] === wasSec[k]) continue;
      if (k === 'intent' && wasSec.ratings === undefined && legacyIntent !== null && legacyIntent === wasSec.intent) continue;
      changed.push(SECTION_LABELS[k] ?? k);
    }
  }
  const nowDrafts = inputs ? {...(drafts ?? {}), ...inputs} : (drafts ?? {});
  const wasDrafts = was?.inputs ? {...(was?.drafts ?? {}), ...was.inputs} : (was?.drafts ?? {});
  for (const k of new Set([...Object.keys(nowDrafts), ...Object.keys(wasDrafts)])) {
    if (nowDrafts[k] !== wasDrafts[k]) changed.push(k);
  }
  return changed;
}
export function routeCheckGate({action, name, t, stopped = false, byItem = false, drafts = null, sections = null, legacyIntent = null, inputs = null, policyDigest = null, was = null}) {
  if (!CHECKED_ROUTES.includes(name) || !stopped || byItem) return;
  if (!was || was.group !== checkGroup(name))
    throw refuse('no-check', 'stop', `no check was run for ${name}; run govkit route ${action} ${t.name} "${name}" --check, show the owner what it checked, and ask again.`);
  if (policyDigest && was.policyDigest && policyDigest !== was.policyDigest)
    throw refuse('changed-since-check', 'stop', `gates policy changed since the check; check again: govkit route ${action} ${t.name} "${name}" --check, and show the owner the changed text.`);
  const changed = changedDraftKeys({drafts, sections, legacyIntent, inputs, was});
  if (changed.length)
    throw refuse('changed-since-check', 'stop', `${changed.join(', ')} changed since the check (an owner is asked only about what was checked); check again: govkit route ${action} ${t.name} "${name}" --check, and show the owner the changed text.`);
}

// The refusal for a session weaker than the planner's tier slot: nothing is put to the owner from it.
function weakerRefusal(planning, t, route) {
  const m = planning.st.calledModel, call = `${m.provider && m.provider !== 'pi' ? `${m.provider} · ` : ''}${m.model} · ${m.thinking}`;
  return refuse('planner-weaker', 'retry-safe', `this session is weaker than the tier slot ${planning.st.called} the work calls for: ${standingLine(planning.st)} Nothing is put to the owner from it. Ask the owner first, with these three choices, and recommend the first: (1) change this session's model to ${call} (slot ${planning.st.called}), which keeps what you have learned (change it yourself with your host's tool where it has one, then run govkit models ${t.name} and take this route again); (2) hand the planning to a new session on ${planning.st.called} (govkit hand ${t.name} --unit planning --brief <file>); (3) carry on as it is. Record their answer with their words: govkit models set ${t.name} planner [--provider <name>] --model <id> --thinking <effort> --owner "<their words>" (for (3), the model and effort this session runs on).`, NOTHING_WRITTEN);
}

// Distinguish recoverable committed snapshots from digest-only --check/yesFor records.
// Legacy digest-only records store digests without draft text, so they cannot be upgraded
// and must fail closed (requiring a fresh --check).
export function snapshotCheckKind({snapshot = null, digest = null} = {}) {
  if (typeof snapshot === 'string' && snapshot.length > 0) return 'snapshot';
  if (typeof digest === 'string' && digest.length > 0) return 'digest-only';
  return 'none';
}

// A revised Meaning's "What changed" as the command writes it when the draft has none: the parts of the Meaning that differ from the approved plan.
const LISTING_KEY = /^(parts affected|kit text proof)$/i;
const isChangeMetadataKey = k => !protectedPlanMeaning(`## ${k}\n`).trim();
function changedParts(was, plan) {
  if (was === null) return 'a revised meaning';
  const then = parsePlan(was), isChange = plan.format === 'change' || then.format === 'change';
  const keys = [...new Set([...Object.keys(then.meaning), ...Object.keys(plan.meaning)])]
    .filter(k => !(isChange ? isChangeMetadataKey(k) : LISTING_KEY.test(k.trim())) && collapse(then.meaning[k] ?? '') !== collapse(plan.meaning[k] ?? ''));
  if ([...then.items].sort().join() !== [...plan.items].sort().join()) keys.unshift('Items');
  return keys.length ? `revised meaning; changed since the last approval: ${keys.join(', ')}` : 'revised meaning; only the Review and Why lines differ';
}
// An intent approval's `concerns` is the drafted items and purposes with their capabilities, and an empty "Actions that need a yes" says none is known.
// Historical "Follow-ups read" sections are left as they were; a new Phase 1 approval does not fill one.
function fillIntentApproval(raw, intent) {
  const caps = x => x.item.parsed.capabilities.map(c => c.name).join(', ');
  raw = setHeader(raw, 'concerns', [...intent.items.map(x => `${x.id} (${caps(x)})`), ...intent.purposes.map(p => `purpose ${p.capability}`)].join('; '));
  return raw.replace(/(^## Actions that need a yes\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, head, body) => answerOf(body.split('\n')) === '' ? `${head}none known\n` : all);   // left empty: none is known
}
// The actions an approval of what is wanted lists under "Actions that need a yes": one for each bullet; "none known" (or no section) is none.
const knownOf = raw => { const m = /^## Actions that need a yes\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(raw ?? ''), out = [];
  for (const l of (m?.[1] ?? '').split('\n').filter(x => !/^>/.test(x))) { if (/^- /.test(l)) out.push(l.slice(2)); else if (out.length && l.trim()) out[out.length - 1] += ` ${l.trim()}`; }
  return out.map(collapse).filter(x => x && !/^none\b/i.test(x)); };

// The sizes of the proof as one line for the check's output; none for a plan with no rows.
const sizesLine = kit => { const z = kit?.sizes; return z?.files.length ? `kit text sizes on the default branch, now and planned: ${z.files.map(f => `${f.file} ${f.before} -> ${f.after} (${f.change >= 0 ? '+' : ''}${f.change})`).join('; ')}; total ${z.total.before} -> ${z.total.after} (${z.total.change >= 0 ? '+' : ''}${z.total.change}) bytes` : null; };
// The refusal of an item whose approved meaning has moved on: both steps that refresh it, and who approves it at this stage.
// At the intent stage the owner approves the item on its own; once the change is at meaning or open, the plan carries the approval.
const staleItemMessage = (t, id, why, stage) => `the item ${id} is stale: ${why.join('; ')}; draft it again (govkit draft ${t.name} item ${id}), submit it (govkit record submit ${t.name} item --id ${id}), and ${stage === 'intent' ? 'have the owner approve it against the requirements as they are now' : 'it is approved with the plan rather than through a separate intent-approval route'}.`;

// plan written: the plan file, its items, its check, and the items' freshness.
// The early plan-file checks over plain plan text and items; `checkPlanWritten` reads the repository for them.
export function planWrittenBasics({t, text = '', plan = null, placeholders = [], partly = false, expected = [], rel = ''}) {
  if (text === '') throw refuse('no-plan-file', 'retry-safe', `${rel || changeFile(t.name)} is not in the worktree; write the plan there.`);
  // Under --check, the template's own task (its title still a placeholder) is "tasks not yet written", not a task to check.
  const p = partly ? {...plan, tasks: plan.tasks.filter(x => !(x.n === null && placeholderIn(x.title, placeholders)))} : plan;
  if (p.name !== t.name && !(p.format === 'change' && p.name === '')) throw refuse('plan-invalid', 'retry-safe', `the plan's title names "${p.name}", not ${t.name}.`);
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
export function openCheckGate({t, itemYes = false, reviewFirst = false, startedCheck = null, changed = [], drafts = null, sections = null, inputs = null}) {
  if (itemYes || reviewFirst) return;
  if (!startedCheck || startedCheck.group !== 'plan written') throw refuse('no-check', 'stop', `no check was run on the plan draft; run govkit route planning ${t.name} "plan written" --check, show the owner what it checked, and ask again.`, NOTHING_WRITTEN);
  const drift = changed.length ? changed : (drafts || sections || inputs ? changedDraftKeys({drafts, sections, inputs, was: startedCheck}) : []);
  if (drift.length) throw refuse('changed-since-check', 'stop', `${drift.join(', ')} changed since the check (an owner is asked only about what was checked); check again: govkit route planning ${t.name} "plan written" --check, and show the owner the changed text.`, NOTHING_WRITTEN);
}
// The draft-plan refusals over plain existence and ratings facts.
export function draftPlanRefusal({t, path, exists = false, stage, rated = false}) {
  if (exists) throw refuse('draft-exists', 'retry-safe', `the draft ${path} already exists; edit it, or delete it to draft it again.`, NOTHING_WRITTEN);
  if (stage === 'intent' && !rated) throw refuse('no-phase-one-ratings', 'retry-safe', 'Rate the starting items before drafting the plan.');
}


export {CHECKED_ROUTES, AFTER_SHOWN, shownOf, recheckSaid, shownBlock, comesNextOf, specItem, lookOfPlan, LONG_START, YES_RECORDED, checkGroup, REVIEWED_ACTIONS, inPlaceYes, inPlaceOpen, inPlaceLocation, inPlaceNext, planYesLine, checkAction, taskTermsChanged, runLine, ownerRoutes, LEDGERS, draftsOf, draftNotDue, needOf, isReview, lookFollows, inPlaceOf, rated, holdsToDraft, routesOf, ledgerCount, ratedPlan, isReviewEntry, pathOf, withdrawing0, weakerRefusal, LISTING_KEY, changedParts, fillIntentApproval, knownOf, sizesLine, staleItemMessage, LEDGER_DRAFT};
