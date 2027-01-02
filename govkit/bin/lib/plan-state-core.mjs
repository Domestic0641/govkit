// Pure zero-I/O helpers for plan state, review freshness, and draft readiness.
import {changeFile} from './paths.mjs';
import {parsePlan, follows} from './plan.mjs';
import {hv, isIntentYes} from './target-core.mjs';
import {refuse} from './refusal.mjs';
import {hashSections} from './section-hash.mjs';
import {isChangeFormat, plannedProofs} from './change-artifact.mjs';
import {parseLedger, serializeLedger} from './records-core.mjs';
import {findingsOf, roundNeedsOwner, allAcceptedInBody} from './finding-core.mjs';
import {standingReviews} from './deliver-core.mjs';

export const LEDGER_DRAFT = /^(research|follow-ups|plan-ledger)\.[a-z-]+\.md$/;
const planYesLine = t => `put the reviewed plan to the owner (govkit advance ${t.name} --check prints the ask), then record their yes: govkit advance ${t.name} --owner "<their words>"`;

export const isRealOwner = e => { const a = hv(e, 'authority'); return a !== '' && a !== 'none needed' && !/^auto-/i.test(a); };
// Whether a plan approval still holds: it binds the text, or the owner gave it and only reach moved since, by recorded `level` steps that
// join its ratings to those of now. A change of risk or openness asks the owner again; a raised reach can still make a plan review due.
export function approvalStands(approval, entriesAfter, text) {
  const v = verifyApprovalHashes(approval, text);
  if (v.ok) return true;
  if (!isRealOwner(approval) || v.changed.length !== 1 || v.changed[0] !== 'ratings') return false;
  let at = v.recorded.ratings;
  for (const e of entriesAfter.filter(x => hv(x, 'kind') === 'owner-answer' && hv(x, 'action') === 'level')) {
    const read = label => new RegExp(`^- ${label}: (sha256:[0-9a-f]+)$`, 'm').exec(e.body ?? '')?.[1];
    if (!/^level: reach (?:low|middle|high) \(/.test(hv(e, 'summary')) || !at || read('ratings before') !== at) return false;
    at = read('ratings');
  }
  return at === v.current.ratings;
}
const intentHashIn = e => /^intent:[ \t]*(sha256:[0-9a-f]+)[ \t]*$/m.exec(e.body ?? '')?.[1] ?? null;
// Whether the Intent is another one than at the commit a review read, or that one cannot be read.
const intentMoved = (thenText, text) => !thenText || !isChangeFormat(thenText) || (text && isChangeFormat(text) && hashSections(thenText).intent !== hashSections(text).intent);
// When a plan review is due, from the ledger and the Intent at the commit it read: 'first' | 'intent' | 'check' | 'owner' | null.
export function planReviewDue({ledger = [], text = '', thenText = null} = {}) {
  const raw = typeof ledger === 'string' ? ledger : serializeLedger({title: '', entries: ledger});
  const es = typeof ledger === 'string' ? parseLedger(ledger).entries : ledger;
  const idx = es.findLastIndex(e => hv(e, 'kind') === 'plan-review' && /^independent\b/.test(hv(e, 'reviewer')));
  if (idx < 0) return 'first';
  const last = es[idx], after = es.slice(idx + 1);
  if (after.some((e, i) => hv(e, 'kind') === 'approval' && !isIntentYes(e) && (!text || !isChangeFormat(text) || approvalStands(e, after.slice(i + 1), text)))) return null;
  if (hv(last, 'route') === 'findings') {
    let prev = null;
    for (const e of es.slice(0, idx)) if (hv(e, 'kind') === 'approval' && isRealOwner(e)) prev = intentHashIn(e) ?? prev;
    const answered = after.some(e => {
      if (!isRealOwner(e)) return false;
      if (hv(e, 'kind') === 'owner-answer') return new RegExp(`^- entry ${last.number}\\b`, 'm').test(e.body ?? '');
      if (hv(e, 'kind') !== 'approval') return false;
      if (!isIntentYes(e)) return true;
      const h = intentHashIn(e); if (h !== null && h === prev) return false; prev = h ?? prev; return true;
    });
    if (!answered) {
      if (roundNeedsOwner(parseLedger, raw, 'plan-review')) return 'owner';
      return !thenText ? 'intent' : 'check';
    }
  }
  return intentMoved(thenText, text) ? 'intent' : null;
}
const allAcceptedByOwner = e => allAcceptedInBody(e?.body);
// When a delivery review is due, from standing reviews and the Intent at the last one's base: 'first' | 'intent' | 'check' | 'accepted' | 'again'.
export function deliveryReviewDue({ledger = [], text = '', thenText = null} = {}) {
  const es = typeof ledger === 'string' ? parseLedger(ledger).entries : ledger;
  const last = standingReviews(es).at(-1);
  if (!last) return 'first';
  if (intentMoved(thenText, text)) return 'intent';
  if (hv(last, 'route') === 'passed') return 'again';
  return allAcceptedByOwner(last) ? 'accepted' : 'check';
}
export const isReviewConfirmable = ({includeDirty, due, revCovered, hasDirty}) => Boolean(includeDirty && due === 'check' && revCovered && !hasDirty);
export const isReviewCurrent = ({due, revCovered}) => Boolean(['again', 'accepted'].includes(due) && revCovered);
export const testAnswersDue = ledger => {
  const es = typeof ledger === 'string' ? (() => { try { return parseLedger(ledger).entries; } catch { return []; } })() : (ledger ?? []);
  return es.length > 0 && !es.some(e => hv(e, 'kind') === 'plan-review' || (hv(e, 'kind') === 'approval' && !isIntentYes(e)));
};
// Each `##` section of a change by its part and name: Intent and Plan share some names.
function sectionMap(text) {
  const out = new Map(); let part = '', name = null, buf = [], fence = null;
  const flush = () => { if (name) out.set(name, buf.join('\n').trim()); };
  for (const l of String(text ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    if (fence) { if (/^ {0,3}(`+|~+)[ \t]*$/.test(l) && l.trim()[0] === fence[0] && l.trim().length >= fence.length) fence = null; }
    else {
      const op = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(l);
      if (op && (op[1][0] !== '`' || !op[2].includes('`'))) fence = op[1];
      else { const h = /^ {0,3}##[ \t]+(.+?)[ \t]*$/.exec(l); if (h) { flush(); name = `${part}\n${h[1]}`; buf = []; continue; }
        const top = /^#[ \t]+(.+?)[ \t]*$/.exec(l); if (top) { flush(); part = top[1]; name = null; continue; } }
    }
    if (name) buf.push(l);
  }
  flush(); return out;
}
const findingsAfterPlanApproval = ledger => {
  const es = typeof ledger === 'string' ? parseLedger(ledger).entries : ledger;
  const prs = es.slice(es.findLastIndex(e => hv(e, 'kind') === 'approval' && !isIntentYes(e) && isRealOwner(e)) + 1).filter(e => hv(e, 'kind') === 'plan-review');
  return prs.length ? findingsOf(parseLedger, serializeLedger({title: '', entries: prs})) : [];
};
const testCasesAsked = ledger => findingsAfterPlanApproval(ledger).filter(f => f.status === 'note' && /^test:\s*/i.test(f.text));
function oneAnswerProblem(f, answers, have) {
  const id = `${f.entry}.${f.n}`, forms = `answer in ### Tests with \`- ${id}: V<n>\` or \`- ${id}: none: <why>\``;
  const hit = answers.filter(a => a.id === id);
  if (!hit.length) return `Tests: case ${id} (${f.text}) has no answer; ${forms}`;
  if (hit.length > 1) return `Tests: case ${id} (${f.text}) has ${hit.length} answers; keep one, ${forms}`;
  const a = hit[0].text, none = /^none:(.*)$/i.exec(a);
  if (none) return none[1].trim() ? null : `Tests: case ${id} (${f.text}) says \`none:\` with no reason; ${forms}`;
  const ids = [...new Set([...a.matchAll(/\bV(\d+)\b/g)].map(m => Number(m[1])))], miss = ids.filter(n => !have.has(n));
  if (!ids.length) return `Tests: case ${id} (${f.text}) names no planned test ("${a}"); ${forms}`;
  return miss.length ? `Tests: case ${id} (${f.text}) names ${miss.map(n => `V${n}`).join(', ')}, which the plan does not have; ${forms}` : null;
}
// What is wrong with the answers in ### Tests for the cases plan reviews asked after the last Plan approval.
export function testAnswerProblems({ledger = [], testsText = ''} = {}) {
  const cases = testCasesAsked(ledger);
  if (!cases.length) return [];
  const {items, answers} = plannedProofs(testsText), have = new Set(items.map(x => x.id));
  return cases.map(f => oneAnswerProblem(f, answers, have)).filter(Boolean);
}
// The "Since the plan review" lines for the Plan ask, from the ledger, the plan at the last full review, and the plan now.
export function sincePlanReview({ledger = [], reviewedText = null, text = ''} = {}) {
  const found = findingsAfterPlanApproval(ledger);
  const settled = found.filter(f => f.status === 'accepted' || f.status === 'dropped'), tests = testCasesAsked(ledger), notes = found.filter(f => f.status === 'note' && !/^test:\s*/i.test(f.text));
  const {answers} = plannedProofs(parsePlan(text).tests?.text);
  const answerFor = f => { const hit = answers.filter(a => a.id === `${f.entry}.${f.n}`); return hit.length === 1 ? ` — ${hit[0].text}` : ''; };
  const a = reviewedText && text ? sectionMap(reviewedText) : null, b = a ? sectionMap(text) : null;
  const keys = a ? [...new Set([...a.keys(), ...b.keys()])] : [], nameOf = k => k.split('\n')[1];
  const changed = keys.filter(k => (a.get(k) ?? '') !== (b.get(k) ?? '')).map(k => keys.some(o => o !== k && nameOf(o) === nameOf(k)) ? `${nameOf(k)} (${k.split('\n')[0]})` : nameOf(k));
  if (!settled.length && !tests.length && !notes.length && !changed.length) return [];
  return ['### Since the plan review',
    ...(settled.length ? ['Blocking findings made smaller or turned down:', ...settled.map(f => `- ${f.entry}.${f.n} [${f.status}] ${f.text}`)] : []),
    ...(tests.length ? ['Cases the reviewer asked to test:', ...tests.map(f => `- ${f.entry}.${f.n} ${f.text}${answerFor(f)}`)] : []),
    ...(notes.length ? ['Remarks of the plan review, which stop nothing:', ...notes.map(f => `- ${f.entry}.${f.n} ${f.text}`)] : []),
    ...(changed.length ? [`Changed since the last full review: ${changed.join(', ')}`] : [])];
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

// Pure intake ownership decision extracted from place-state.mjs ownershipFor.
export function decideOwnership({claims, origin, target, tail}) {
  if (!claims.length) return {};
  const [claim] = claims;
  if (claims.length !== 1 || origin.kind === 'ambiguous' || (origin.kind === 'active' && origin.name !== claim.name))
    throw refuse('ambiguous-origin', 'stop', 'the caller origin and its current ownership do not establish one change', tail);
  if (target === claim.name && claim.matches) return {decision: {allowed: true, mode: 'own-change', change: claim.name, origin}};
  throw refuse('active-change', 'stop', `this session owns active change ${claim.name} and cannot take unrelated intake`, tail);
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
