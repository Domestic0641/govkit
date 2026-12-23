// Pure zero-I/O helpers for plan state, review freshness, and draft readiness.
import {CHANGE_PREFIX, changeFile} from './paths.mjs';
import {parsePlan, follows} from './plan.mjs';
import {hv} from './target-core.mjs';
import {refuse} from './refusal.mjs';
import {hashSections} from './section-hash.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {parseLedger} from './records-core.mjs';

export const LEDGER_DRAFT = /^(research|follow-ups|plan-ledger)\.[a-z-]+\.md$/;
export const planYesLine = t => `put the reviewed plan to the owner (govkit advance ${t.name} --check prints the ask), then record their yes: govkit advance ${t.name} --owner "<their words>"`;

// A fresh plan reviewer is due for the first independent plan review, or when the plan changed after its last passed review.
export function freshPlanDecision({action = 'plan-review', es = null, sourced = false, stale = false} = {}) {
  es = es ?? [];
  const prior = es.findLastIndex(e => hv(e, 'kind') === action), independent = es.some(e => hv(e, 'kind') === action && /^independent/.test(hv(e, 'reviewer') ?? ''));
  const first = (es.length > 0 || sourced) && !independent, changed = Boolean(stale && independent);
  const fresh = first || changed, why = first ? 'first' : changed ? 'changed' : null;
  return {fresh, why, reason: first ? 'this is the first independent plan review due' : changed ? 'the plan changed after its last review passed' : '', replaced: false, first, prior};
}

export function samePlanSections(a, b) {
  if (!isChangeFormat(a) || !isChangeFormat(b)) return false;
  const ha = hashSections(a), hb = hashSections(b);
  return ha.intent === hb.intent && ha.plan.meaning === hb.plan.meaning && ha.plan.exceptions === hb.plan.exceptions && ha.plan.tasks === hb.plan.tasks;
}

export const followsOf = (text, requirementText = false, gatesConfig = null) => {
  const p = parsePlan(text ?? '');
  if (!p.ratings?.present) return null;
  const r = p.ratings;
  const gateSnapshot = {
    files: [...new Set((p.tasks ?? []).flatMap(t => (t.write ?? []).map(x => typeof x === 'string' ? x : x.path)).filter(Boolean))],
    capabilityDeltas: p.capabilities.some(c => c.ops.length) && requirementText ? [true] : [],
    taskCount: (p.tasks ?? []).filter(t => t.n !== null).length,
    ratings: {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'},
  };
  return follows({...p, requirementText, gateSnapshot}, gatesConfig);
};

export function reviewedPlanRefusal({t, tail, reviewed = null, wasSimple = false, unapproved = false, itemYes = false, written = null, writtenAfterReview = false, planChanged = false, writtenShort = '', reviewedShort = '', standsShort = '', rel = ''}) {
  const targetRel = rel || changeFile(t.name), back = why => refuse('plan-moved', 'stop', `${why}; it goes back through planning: govkit start planning ${t.name}.`, tail);
  if (!reviewed) throw wasSimple ? refuse('plan-raised', 'stop', `a rating was raised after the plan was written; run govkit advance ${t.name} for plan review.`, tail) : back('no review of this plan has passed on its branch');
  if (unapproved) throw refuse('plan-not-approved', 'owner-action', `${itemYes ? 'the work left the simple path and needs plan approval' : 'the reviewed plan has not been approved yet'}; ${planYesLine(t)}.`, tail);
  if (written && writtenAfterReview) throw refuse('plan-moved', 'stop', `the plan was written again (${writtenShort}) after its review passed (${reviewedShort}); review it again: govkit advance ${t.name}.`, tail);
  if (planChanged) throw refuse('plan-moved', 'stop', `the plan changed after its review passed (${standsShort}). Put it back: git checkout ${standsShort} -- ${targetRel}.`, tail);
}

// What comes next for a target; callers read only the action, the why says how it was decided.
export function nextDecision({doc, t, stage, last = null, reviewed = false, unapproved = false}) {
  if (stage === 'meaning') return {action: 'planning', why: `${t.label} is at meaning, not approved (${CHANGE_PREFIX}${t.name}, nothing committed on it yet).`};
  if (!last) return {action: 'planning', why: stage === 'open' ? 'no milestone transition committed yet.' : `no change is open for ${t.label}.`};
  const via = `the last transition was ${last.action}: ${last.route}, which goes to ${last.to}.`;
  if (last.route === 'findings' || last.route === 'blocked') return {action: 'planning', why: via};
  if (stage === 'open' && ['execute', 'delivery-review', 'completion'].includes(last.to)) {
    if (!reviewed) return {action: 'plan-review', why: `${via} Plan review is required.`};
    if (unapproved) return {action: 'planning', why: `${via} ${planYesLine(t)}.`};
  }
  if (stage === 'open' && last.to === 'planning' && unapproved && reviewed) return {action: 'planning', why: `${via} ${planYesLine(t)}.`};
  const ids = doc.actions.map(a => a.id).filter(i => i !== 'worker');
  return {action: ids.includes(last.to) ? last.to : null, why: via};
}

// An approval binds the hashes of the sections it names: intent and ratings always, and plan.* when it names them. A missing or
// different hash is a change; nothing else is accepted in its place.
export function verifyApprovalHashes(entryOrRaw, text) {
  const body = typeof entryOrRaw === 'string' ? (parseLedger(entryOrRaw).entries[0]?.body ?? entryOrRaw) : (entryOrRaw?.body ?? '');
  const approvedSec = /^## Approved\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(body)?.[1] ?? '';
  const readKey = k => new RegExp(`^${k.replace(/\./g, '\\.')}:[ \\t]*(sha256:[0-9a-f]+)[ \\t]*$`, 'm').exec(approvedSec)?.[1] ?? null;
  const hashes = hashSections(text), current = {intent: hashes.intent, ratings: hashes.ratings, 'plan.meaning': hashes.plan.meaning, 'plan.exceptions': hashes.plan.exceptions, 'plan.tasks': hashes.plan.tasks};
  const recorded = Object.fromEntries(Object.keys(current).map(k => [k, readKey(k)]));
  const changed = Object.keys(current).filter(k => (k.startsWith('plan.') ? recorded[k] !== null : true) && recorded[k] !== current[k]);
  return {ok: changed.length === 0, changed, recorded, current: hashes};
}
