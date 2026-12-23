// Read-only plan state, approval, and review helpers.
import {commitOf, git, readAt, planAt, changeAt} from './git-store.mjs';
import {defaultOrHead, defaultDiverged, planText, holdsFor, completionOfTip} from './inputs.mjs';
import {NAME, CHANGE_PREFIX, planLedger, changeFile} from './paths.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {parseLedger} from './records-core.mjs';
import {parsePlan} from './plan.mjs';
import {protectedSurfaceTouched} from './gates-core.mjs';
import {loadGatesConfig, DEFAULT_KIT_ROOT} from './gates-config.mjs';
import {refuse} from './refusal.mjs';
import {hv, isIntentYes} from './target-core.mjs';
import {shortOf, stageOf} from './target.mjs';
import {reviewedPlanRefusal, freshPlanDecision as freshPlanDecisionCore, nextDecision, followsOf, verifyApprovalHashes, samePlanSections} from './plan-state-core.mjs';
export {verifyApprovalHashes, followsOf, samePlanSections} from './plan-state-core.mjs';

export {planAt as planAtRef};
export const refOf = t => `refs/heads/${CHANGE_PREFIX}${t.name}`;
const ledgerAt = (repo, t, ref = 'HEAD') => { try { return parseLedger(readAt(repo, ref, planLedger(t.name)) ?? '').entries; } catch { return []; } };
const reviewPassedOn = (repo, ref, t) => trailersWhere(repo, ref, '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.route === 'passed' && c.target === t.label);

// Whether a passed plan review in `ledger` covers `text`, or an approval that followed it still stands.
export function planReviewCurrent(repo, t, {ledger, text, rev = null} = {}) {
  const es = ledger ?? ledgerAt(repo, t), last = rev ?? es.findLast(e => hv(e, 'kind') === 'plan-review' && hv(e, 'route') === 'passed');
  if (!last) return false;
  const cur = text ?? planText(repo, t.name);
  if (!cur || !isChangeFormat(cur)) return false;
  const base = hv(last, 'base'), thenText = base ? planAt(repo, base, t.name) : null;
  if (thenText && samePlanSections(thenText, cur)) return true;
  const idx = es.indexOf(last), after = es.slice(idx + 1).findLast(e => hv(e, 'kind') === 'approval' && !isIntentYes(e));
  return Boolean(after && verifyApprovalHashes(after, cur).ok);
}

// Reads the plan's ledger when no entries are given; see plan-state-core for the rule.
export const freshPlanDecision = ({repo = null, t = null, es = null, stale = undefined, ...rest} = {}) => {
  const entries = es ?? (repo && t ? ledgerAt(repo, t) : []);
  const lastPass = repo && t ? entries.findLast(e => hv(e, 'kind') === 'plan-review' && hv(e, 'route') === 'passed') : null;
  const isStale = stale !== undefined ? stale : Boolean(lastPass && !planReviewCurrent(repo, t, {ledger: entries, text: rest.nowText, rev: lastPass}));
  return freshPlanDecisionCore({...rest, es: entries, sourced: Boolean(repo || t), stale: isStale});
};

export function checkDiverged(repo, tail) {
  const d = defaultDiverged(repo);
  if (d) throw refuse('default-diverged', 'owner-action', `the local ${d.name} and ${d.remoteName} have each moved on; bring them together (git pull, or publish ${d.name}), then run it again.`, tail);
}
const TRAILER = /^Govkit-(Action|Route|Target|To|Session|Plan-Format|Tip): (.*)$/;
export function trailersWhere(repo, ref, grep, wanted, oldest = false) {
  const out = git(repo, ['log', '--topo-order', ...(oldest ? ['--reverse'] : []), '--format=%H%x1f%B%x1e', `--grep=${grep}`, ref], {soft: true});
  if (!out) return null;
  for (const piece of out.split('\x1e')) {
    const at = piece.indexOf('\x1f'); if (at < 0) continue;
    const t = {commit: piece.slice(0, at).replace(/^\s+/, '')};
    for (const l of piece.slice(at + 1).split('\n')) { const m = TRAILER.exec(l); if (m) t[m[1].toLowerCase()] = m[2]; }
    if (wanted(t)) return t;
  }
  return null;
}
export const trailersOf = (repo, ref, target) => trailersWhere(repo, ref, '^Govkit-Target: ', t => t.target === target);
const isSimpleOnBranch = (repo, t) => followsOf(planAt(repo, refOf(t), t.name))?.path === 'simple';
function skipsReviewOnBranch(repo, t) {
  const text = planAt(repo, refOf(t), t.name), p = text ? parsePlan(text) : null, r = p?.ratings;
  if (!p || !r?.present || r.risk?.rating === 'high' || r.openness?.rating === 'high') return false;
  try { return !protectedSurfaceTouched((p.tasks ?? []).flatMap(x => (x.write ?? []).map(w => typeof w === 'string' ? w : w.path)).filter(Boolean), p.capabilities.some(c => c.ops.length) ? ['delta'] : [], loadGatesConfig(repo, {kitRoot: DEFAULT_KIT_ROOT}).config).protected; } catch { return false; }
}
export const writtenPlan = (repo, t) => trailersWhere(repo, refOf(t), '^Govkit-Action: planning$', c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label);
export const reviewedPlan = (repo, t) => {
  const passed = reviewPassedOn(repo, refOf(t), t);
  if (passed && planReviewCurrent(repo, t)) return passed;
  return skipsReviewOnBranch(repo, t) ? (writtenPlan(repo, t) ?? trailersWhere(repo, refOf(t), '^Govkit-Action: planning$', c => c.action === 'planning' && c.route === 'plan approved' && c.target === t.label)) : null;
};
export const approvalsAt = (repo, t, ref = 'HEAD') => ledgerAt(repo, t, ref).filter(e => hv(e, 'kind') === 'approval');
export const onlyItemYes = (repo, t, ref = 'HEAD') => { const a = approvalsAt(repo, t, ref); return a.length > 0 && a.every(isIntentYes); };
export const noPlanApproval = (repo, t, ref = 'HEAD') => readAt(repo, ref, planLedger(t.name)) != null && approvalsAt(repo, t, ref).every(isIntentYes);
export const planUnapproved = (repo, t, ref = 'HEAD') => !isSimpleOnBranch(repo, t) && noPlanApproval(repo, t, ref);

// Refuses a task or delivery-review hand unless the plan's review passed, the plan is approved, and the plan has not moved since.
export function checkReviewedPlan(repo, t, tail) {
  const reviewed = reviewedPlan(repo, t), wasSimple = !reviewed && (w => !!w && followsOf(planAt(repo, w.commit, t.name))?.path === 'simple')(writtenPlan(repo, t));
  if (!reviewed) reviewedPlanRefusal({t, tail, reviewed: null, wasSimple});
  const unapproved = planUnapproved(repo, t), itemYes = unapproved ? onlyItemYes(repo, t) : false;
  reviewedPlanRefusal({t, tail, reviewed, wasSimple, unapproved, itemYes});
  const written = writtenPlan(repo, t);
  const writtenAfterReview = !!written && git(repo, ['merge-base', '--is-ancestor', written.commit, reviewed.commit], {soft: true}) === null;
  // The plan stands as last reviewed or, when the owner said yes to it since, as last approved.
  const yes = approvalCommit(repo, t), stands = yes && git(repo, ['merge-base', '--is-ancestor', reviewed.commit, yes], {soft: true}) !== null ? yes : reviewed.commit;
  const thenText = planAt(repo, stands, t.name), headText = planAt(repo, 'HEAD', t.name), wtText = planText(repo, t.name);
  const planChanged = !samePlanSections(thenText, headText) || !samePlanSections(thenText, wtText), reviewedShort = shortOf(repo, reviewed.commit);
  reviewedPlanRefusal({t, tail, reviewed, wasSimple, unapproved, itemYes, written, writtenAfterReview, planChanged, writtenShort: written ? shortOf(repo, written.commit) : '', reviewedShort, standsShort: shortOf(repo, stands), rel: changeAt(repo, 'HEAD', t.name)?.path ?? changeFile(t.name)});
}

export function nextOf(ctx, doc, t) {
  const {repo} = ctx, stage = stageOf(repo, t);
  if (stage === 'meaning') return nextDecision({doc, t, stage});
  if (stage !== 'open') return nextDecision({doc, t, stage, last: trailersOf(repo, defaultOrHead(repo), t.label)});
  const last = trailersOf(repo, refOf(t), t.label);
  if (!last) return nextDecision({doc, t, stage, last: null});
  const rt = {name: t.name, label: t.label}, checked = ['execute', 'delivery-review', 'completion'].includes(last.to);
  const reviewed = checked || last.to === 'planning' ? Boolean(reviewedPlan(repo, rt)) : false;
  const unapproved = reviewed && (checked || last.to === 'planning') ? planUnapproved(repo, rt) : false;
  return nextDecision({doc, t, stage, last, reviewed, unapproved});
}

export function defaultName(repo) {
  let name = defaultOrHead(repo).replace(/^refs\/heads\//, '');
  for (const r of (git(repo, ['remote'], {soft: true}) ?? '').split('\n').filter(Boolean))
    if (name.startsWith(`${r}/`) && commitOf(repo, `refs/heads/${name.slice(r.length + 1)}`)) name = name.slice(r.length + 1);
  return name;
}

export function acceptedCompletionOf(repo, nameOrTarget, ref = null, {byTip = false} = {}) {
  const name = typeof nameOrTarget === 'string' ? nameOrTarget : nameOrTarget?.name;
  if (!name || !NAME.test(name)) return null;
  const at = ref ?? (() => { const local = `refs/heads/${defaultName(repo)}`; return commitOf(repo, local) ? local : defaultOrHead(repo); })();
  // byTip: while change/<name> exists, only the completion of its tip counts (completionOfTip), so a reused name is not taken as accepted.
  const tip = byTip ? commitOf(repo, `refs/heads/${CHANGE_PREFIX}${name}`) : null;
  if (tip) { const commit = completionOfTip(repo, at, name, tip); return commit && {commit}; }
  return trailersWhere(repo, at, '^Govkit-Action: completion$', x => x.action === 'completion' && x.route === 'accepted' && x.target === `plan ${name}`);
}
export const hasAcceptedCompletion = (repo, nameOrTarget, ref = null) => !!acceptedCompletionOf(repo, nameOrTarget, ref, {byTip: true});

// An entry draft's conditions: no ledger template has conditional sections, so the plan's own are enough.
export const holdsOfDraft = (repo, t) => holdsFor(repo, t.name);

export function approvalCommit(repo, t) {
  const rel = planLedger(t.name), count = ref => approvalsAt(repo, t, ref).length;
  return (git(repo, ['log', '--format=%H', 'HEAD', '--', rel], {soft: true}) ?? '').split('\n').filter(Boolean).find(x => count(x) > count(`${x}^`)) ?? null;
}
