// What `govkit advance` does, decided from facts the shell read: refusals thrown, or {result, effects} with each effect plain data that
// the shell in milestones.mjs applies in order. A check returns no effects, so `advance --check` cannot write.
import {planShown, completionShown, FACTORS, RATINGS, assignmentOf, effectiveTaskProfile, parsePlan} from './plan.mjs';
import {planWarnings} from './plan-check-core.mjs';
import {milestoneLine, instructionTask} from './gates-core.mjs';
import {exceedsWorkerCeiling} from './models-core.mjs';
import {findingsOf, roundsSince, roundNeedsOwner, isAgain} from './finding-core.mjs';
import {parseLedger} from './records-core.mjs';
import {hv, isIntentYes, setHeader} from './target-core.mjs';
import {approvalStands, planReviewDue} from './plan-state-core.mjs';
import {shownProblems} from './follow-up-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {changeFile} from './paths.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {unprovenProofs, unchangedEntries, rewordedRefusal, rewordedList} from './deliver-core.mjs';
import {admitTaskExecution, findingLinesOf} from './hand-core.mjs';
import {removalsShown} from './shape-core.mjs';
import {refactorTestsShown} from './refactor-tests-core.mjs';

const trailers = (label, action, route, to) => `${action}: ${route} (${label})\n\nGovkit-Action: ${action}\nGovkit-Route: ${route}\nGovkit-Target: ${label}\nGovkit-To: ${to}\n`;
const askLine = name => `Ask the owner, then: govkit advance ${name} --owner "<their words>"`;
const only = result => ({result, effects: []});
const openOf = text => findingsOf(parseLedger, text).filter(f => f.status === 'open');

const queuedBlock = (head, seq) => seq?.length ? ['', head, ...seq.flatMap(q => ['', `### ${q.id}`, '', q.text.trim()])] : [];
// Milestone 1, Intent agreed, before the branch exists. f: {text, plan, bad, warnings, done, queuedYes, queuedLedger, drift, seq: [] | {refusal}}.
export function decideIntent(t, f, {check, owner, unchanged}) {
  onlyAtExecute(unchanged);
  if (!f.text) throw refuse('no-plan-draft', 'retry-safe', `no change.md draft found for ${t.name}; run govkit start planning ${t.name} first.`, NOTHING_WRITTEN);
  if (f.bad.length) throw refuse('plan-invalid', 'retry-safe', `${shownProblems(f.bad)}`, NOTHING_WRITTEN);
  const waiting = f.plan.intent.dependsOn.filter(d => d !== t.name && !f.done.includes(d));
  const waits = how => refuse('item-waiting', 'stop', `${t.name} ${how} waits on ${waiting.join(', ')}; deliver ${waiting.length > 1 ? 'them' : 'it'} first.`, NOTHING_WRITTEN);
  // A queued change the owner approved opens on that approval, once what it depends on is delivered.
  if (f.queuedYes && !owner) {
    if (waiting.length) throw waits('is queued and');
    if (f.drift.length) throw refuse('item-stale', 'owner-action', `${t.name} is queued, but what it changes moved on since its approval: ${f.drift.join('; ')}. Revise its Capability deltas and ask the owner again: govkit advance ${t.name} --check.`, NOTHING_WRITTEN);
    const gap = f.citation ? `note: ${f.citation}. It opens on the approval it already has, but this must be put right once its Intent is edited.\n` : '';
    if (check) return only({output: `${gap}${t.name} is queued with the owner's Intent approval; govkit advance ${t.name} opens it for planning.\n`, check: true, transition: 'intent'});
    return {result: {output: gap}, effects: [{kind: 'open-intent', ledger: f.queuedLedger}]};
  }
  if (f.seq.refusal) throw f.seq.refusal;
  const seq = f.seq;
  if (waiting.length) throw waits('opens first, but');
  const notes = [...f.warnings, ...f.citation ? [f.citation] : [], ...f.drift.map(d => `moved on since the earlier approval, check the Capability deltas: ${d}`)];
  const queuedText = queuedBlock(`## Queued after it, in order (only ${t.name} opens now)`, seq);
  const ask = [f.text.trim(), ...queuedText, ...(notes.length ? ['', ...notes.map(w => `note: ${w}`)] : []), '', askLine(t.name)].join('\n') + '\n';
  const shown = [`Intent: ${changeFile(t.name)} (hash-bound in Approved)`, ...queuedText, ...(notes.length ? ['', ...notes.map(w => `note: ${w}`)] : [])].join('\n');
  if (check) return only({output: ask, check: true, transition: 'intent'});
  if (!owner) throw refuse('owner-action', 'owner-action', `Intent agreed needs the owner's yes.\n\n${ask}`, NOTHING_WRITTEN);
  const ids = seq.map(q => q.id);
  return {result: {output: '', ...(seq.length ? {after: `queued: ${ids.join(', ')} on the records branch\n`, queued: ids} : {})},
    effects: [...(seq.length ? [{kind: 'record-sequence', seq, owner, checkPlace: true}] : []), {kind: 'open-intent', ledger: f.queuedLedger, owner, shown}]};
}

const idOf = x => x.id ?? `${x.entry}.${x.n}`;
const openRefusal = (name, found, hasPlan = false, hasDelivery = false) => refuse('open-findings', 'stop', `${found.length} open finding(s) must be settled before advancing: ${found.map(idOf).join(', ')}. Settle each (govkit finding settle ${name} <entry>.<n> corrected|accepted|dropped --touches meaning|tasks|delivery --why "<one line>"), or send delivery review findings back: govkit advance ${name} --disposition <entry>.<n>=<task|review>.${hasPlan ? ' Settle a blocking finding you made smaller as accepted, so that the owner sees it.' : ''}${hasDelivery ? ' For a delivery finding, corrected needs `· elsewhere: <where you looked, and what you found>` at the end of --why, and accepted needs --owner "<their words>".' : ''}`, NOTHING_WRITTEN);
// `--disposition <entry>.<n>=<task|review>`, one for each open finding of the last delivery review, as {id: task number or 'review'}.
function dispositionsOf(t, given, {ledger, plan}, openF) {
  const review = ledger.findLast(e => hv(e, 'kind') === 'delivery-review'), entry = review && hv(review, 'route') === 'findings' ? review.number : NaN;
  const other = openF.filter(x => x.entry !== entry), mine = openF.filter(x => x.entry === entry).map(idOf), tasks = (plan?.tasks ?? []).map(x => String(x.n));
  if (other.length) throw openRefusal(t.name, other);
  const pairs = [given].flat().map(x => /^([^=\s]+)=(review|\d+)$/.exec(String(x).trim()));
  if (pairs.some(m => !m || !mine.includes(m[1]) || (m[2] !== 'review' && !tasks.includes(m[2]))) || mine.some(id => !pairs.some(m => m[1] === id))) throw refuse('bad-disposition', 'retry-safe', `--disposition takes <entry>.<n>=<task> or =review, once for each open finding of the last delivery review (${mine.join(', ') || 'none is open'}), and a task of the plan (${tasks.join(', ')}).`, NOTHING_WRITTEN);
  return Object.fromEntries(pairs.map(m => [m[1], m[2] === 'review' ? 'review' : Number(m[2])]));
}

const stoppingLines = (ledgerText, entry, id = () => '') => findingsOf(parseLedger, ledgerText).filter(x => x.entry === entry && x.status !== 'note').map(x => `- ${id(x)}[${x.status}] ${x.text}`).join('\n') || '- (no finding lines)';
const againLine = (ledgerText, entry) => {
  const ids = findingsOf(parseLedger, ledgerText).filter(x => x.entry === entry && x.status !== 'note' && isAgain(x)).map(idOf);
  return ids.length ? `The same kind of fault as before: ${ids.join(', ')}. Tell the owner whether the design is at fault or a place was missed. Offer to change the design or to take the part out. Recommend keeping it only if one fix removes the cause everywhere, and say what shows that.` : 'The reviewer marked none of these as the same kind of fault as before.';
};
export function planStopOf(ledgerText, text) {
  if (planReviewDue({ledger: ledgerText, text}) !== 'owner') return null;
  const r = roundsSince(parseLedger, ledgerText, 'plan-review'), last = r.entries.at(-1);
  return {r, msg: `This review still has blocking findings:\n${stoppingLines(ledgerText, last)}\n${againLine(ledgerText, last)}\nShow the owner what keeps failing and the options, then record their answer.`};
}
// The stop after a check of a delivery whose findings are not all accepted, for `advance` and for a review handed directly; else null.
export function deliveryStopOf(t, ledgerText) {
  const r = roundNeedsOwner(parseLedger, ledgerText, 'delivery-review'); if (!r) return null;
  const last = r.entries.at(-1), shown = stoppingLines(ledgerText, last, x => `${idOf(x)} `);
  return {r, msg: `The check of the fixes still has findings that stop delivery:\n${shown}\n${againLine(ledgerText, last)}\nShow the owner what is left and the options. To fix it once more: govkit advance ${t.name} --owner "<their words>". To leave one as a known limit: govkit finding settle ${t.name} <finding id> accepted --touches delivery --why "<why it can stay>" --owner "<their words>".`};
}
// Two review rounds with findings stop `advance` before anything else; plan reviews stop on planReviewDue === 'owner'.
export function decideRounds(t, ledgerText, {check, owner, text = ''} = {}) {
  if (!ledgerText) return null;
  for (const cycle of ['plan-review', 'delivery-review']) {
    const stop = cycle === 'plan-review' ? planStopOf(ledgerText, text) : deliveryStopOf(t, ledgerText);
    if (!stop) continue;
    const {r, msg} = stop;
    if (check) return only({output: `${msg}\n\n${askLine(t.name)}\n`, check: true, transition: 'owner-answer'});
    if (!owner) throw refuse('two-rounds', 'owner-action', `${msg}\n\nAsk the owner, then: govkit advance ${t.name} --owner "<their words>"`, NOTHING_WRITTEN);
    return {result: {output: `Recorded the owner's answer for ${cycle} rounds (${r.entries.map(n => `entry ${n}`).join(', ')}).\nNext: govkit advance ${t.name}\n`, transition: 'owner-answer'},
      effects: [{kind: 'owner-answer', cycle, entries: r.entries, owner}, {kind: 'commit', message: `planning: owner answered ${cycle} rounds (${t.label})\n`, paths: [`plans/${t.name}`]}]};
  }
  return null;
}

// The open change's guards, before anything is evaluated; returns the dispositions given. f: {text, plan, ledgerText, ledger, floor}: findings, a lowered rating.
export function guardOpen(t, f, {owner, disposition}) {
  if (!f.text) throw refuse('no-plan-file', 'retry-safe', `${changeFile(t.name)} is missing in the worktree.`, NOTHING_WRITTEN);
  const openF = [...openOf(f.ledgerText), ...(f.draftOpen ?? [])];
  if (openF.length && !disposition) throw openRefusal(t.name, openF, openF.some(x => f.ledger?.some(e => e.number === x.entry && hv(e, 'kind') === 'plan-review')), openF.some(x => f.ledger?.some(e => e.number === x.entry && hv(e, 'kind') === 'delivery-review')));
  const disposed = disposition ? dispositionsOf(t, disposition, f, openF) : undefined;
  if (owner) return disposed;
  const r = f.plan?.ratings, rank = v => RATINGS.indexOf(v);
  if (f.floor && r?.present) for (const x of FACTORS) if (f.floor[x] && r[x]?.rating && rank(r[x].rating) < rank(f.floor[x])) throw refuse('rating-lowered', 'owner-action', `${x} was lowered from ${f.floor[x]} to ${r[x].rating}; only the owner may lower a rating (pass --owner "<their words>").`, NOTHING_WRITTEN);
  return disposed;
}

// Which milestone an open change is at: plan, plan-review, execute, deliver-check, delivery-review or accept. The plan stands approved
// only while the latest plan yes binds it as it is; a plan changed since asks the owner again.
function hasPendingDirection(ledger, taskNums = null) {
  const allowed = Array.isArray(taskNums) && taskNums.length ? new Set(taskNums) : null;
  const latest = new Map();
  for (const e of ledger ?? []) {
    if (hv(e, 'kind') !== 'evidence') continue;
    const n = Number(hv(e, 'task'));
    if (Number.isInteger(n) && (!allowed || allowed.has(n))) latest.set(n, e);
  }
  return [...latest.values()].some(e => hv(e, 'route') === 'pending' && !/^done\b/i.test(hv(e, 'outcome')));
}
const STEP_META = {
  intent: {milestone: 'intent', action: 'planning', next: n => `govkit advance ${n} --check`},
  integrated: {milestone: 'integrated', action: null, next: () => null},
  'owner-answer': {milestone: 'findings', action: 'planning', next: n => `govkit advance ${n} --owner "<their words>"`},
  findings: {milestone: 'findings', action: 'planning', next: n => `govkit finding list ${n}`},
  'plan-review': {milestone: 'plan', action: 'plan-review', next: n => `govkit advance ${n}`},
  plan: {milestone: 'plan', action: 'planning', next: n => `govkit advance ${n}`},
  execute: {milestone: 'execute', action: 'execute', next: n => `govkit advance ${n}`},
  verify: {milestone: 'verify', action: 'delivery-review', next: n => `govkit advance ${n}`},
  'deliver-check': {milestone: 'verify', action: 'delivery-review', next: n => `govkit advance ${n}`},
  'delivery-review': {milestone: 'verify', action: 'delivery-review', next: n => `govkit advance ${n}`},
};
const stepResult = (step, name, acceptMode) => step === 'accept'
  ? {step, milestone: 'accept', action: 'completion', next: acceptMode === 'auto-merge' ? `govkit advance ${name}` : `govkit advance ${name} --owner "<their words>"`}
  : {step, milestone: STEP_META[step].milestone, action: STEP_META[step].action, next: STEP_META[step].next(name)};
const need = key => ({need: key});
function planApprovalValid(text, ledger) {
  const planYes = ledger.findLast(e => hv(e, 'kind') === 'approval' && !isIntentYes(e));
  return Boolean(planYes && (!isChangeFormat(text) || approvalStands(planYes, ledger.slice(ledger.indexOf(planYes) + 1), text)));
}
const allReviewDisposed = d => Boolean(d && Object.values(d).every(v => v === 'review'));
const acceptStepOf = (f, name) => (!f.planReviewRequired && f.ev === undefined) ? need('ev') : stepResult('accept', name, f.ev?.verdict?.milestones?.accepted?.mode ?? f.acceptMode ?? 'owner-accept');
const verifiedStepOf = (ev, name, checkCur) => stepResult((!checkCur || ev.checkCurrent) && ev.readiness?.ready ? 'delivery-review' : 'deliver-check', name);
const evalVerifyStep = (f, name, checkAllLow) => (f.planReviewRequired && !f.ev) ? stepResult('verify', name) : f.ev === undefined ? need('ev')
  : (checkAllLow && f.ev.checkCurrent && f.ev.verdict?.milestones?.delivered?.reviewerMode === 'none') ? acceptStepOf(f, name) : verifiedStepOf(f.ev, name, checkAllLow);
const confirmStepOf = (f, name) => f.drafted === undefined ? need('drafted') : f.drafted ? stepResult('execute', name) : evalVerifyStep(f, name, false);
const verifyStepOf = (f, name) => evalVerifyStep(f, name, true);
const reviewCurrentStep = (f, name) => f.reviewCurrent === undefined ? need('reviewCurrent') : f.reviewCurrent ? acceptStepOf(f, name) : verifyStepOf(f, name);
function afterDeliveryDueStep(f, name, isFindings) {
  if (f.deliveryDue === undefined) return need('deliveryDue');
  if (f.deliveryDue === 'accepted') return reviewCurrentStep(f, name);
  if (f.deliveryDue === 'check') { if (f.confirm === undefined) return need('confirm'); if (f.confirm && !f.disposed) return confirmStepOf(f, name); }
  return !isFindings || allReviewDisposed(f.disposed) ? verifyStepOf(f, name) : stepResult('execute', name);
}
function afterDeliveryReviewStep(f, route, name) {
  if (route === 'findings') return afterDeliveryDueStep(f, name, true);
  return route !== 'passed' ? stepResult('execute', name) : reviewCurrentStep(f, name);
}
function postPlanStep(f, name) {
  if (hasPendingDirection(f.ledger, f.text ? parsePlan(f.text).tasks.map(x => x.n) : null)) return stepResult('execute', name);
  if (f.last === undefined) return need('last');
  if (f.last?.action === 'delivery-review') return afterDeliveryReviewStep(f, f.last.route, name);
  return f.last?.action === 'execute' && f.last?.route === 'delivered' ? afterDeliveryDueStep(f, name, false) : stepResult('execute', name);
}
function planApprovalStep(f, name) {
  if (f.text === undefined) return need('text');
  if (f.ledger === undefined) return need('ledger');
  return planApprovalValid(f.text, f.ledger) ? null : f.reviewPending === undefined ? need('reviewPending') : stepResult(f.reviewPending ? 'plan-review' : 'plan', name);
}
function planGateStep(f, name) {
  if (f.hasPlan === undefined) return need('hasPlan');
  if (!f.hasPlan) return stepResult('plan', name);
  if (f.planReviewRequired === undefined) return need('planReviewRequired');
  if (f.planReviewRequired) { if (f.planReviewCurrent === undefined) return need('planReviewCurrent'); if (!f.planReviewCurrent) return stepResult('plan-review', name); }
  return planApprovalStep(f, name);
}
function earlyNextStep(f, name) {
  if (f.stage === undefined) return need('stage');
  if (f.stage !== 'open') return stepResult('intent', name);
  if (f.accepted === undefined) return need('accepted');
  if (f.accepted) return stepResult('integrated', name);
  if (f.twoRoundsStop === undefined) return need('twoRoundsStop');
  if (f.twoRoundsStop) return stepResult('owner-answer', name);
  if (f.openFindings === undefined) return need('openFindings');
  return f.openFindings.length && !f.disposed ? stepResult('findings', name) : planGateStep(f, name);
}
// Demand-driven pure next-step decision: returns either a step `{step, milestone, action, next}` or `{need: '<fact>'}`.
export function nextStepOf(facts = {}) {
  const name = facts.name ?? facts.t?.name ?? '';
  return earlyNextStep(facts, name) ?? postPlanStep(facts, name);
}
// Pure review-tamper and header rewriting extracted from milestones.mjs reviewFacts.
export function reviewTamperOf({unit, inDrafts, handRev, joined}) {
  if (unit !== 'plan-review' || !inDrafts) return null;
  if (!handRev) return 'a plan review is done by an independent reviewer: remove the draft and run `govkit advance` again';
  const dL = findingLinesOf(parseLedger(joined).entries[0]), hL = handRev.findings;
  const bad = dL.find((l, i) => l !== hL[i]) ?? hL[dL.length];
  return dL.length !== hL.length || bad ? `this finding is not as the reviewer wrote it: ${bad}. Restore it and use \`govkit finding settle\`.` : null;
}
export function reviewDraftTextOf({unit, inDrafts, handRev, handMeta, joined, shortBase, reviewer}) {
  const entry = parseLedger(joined).entries[0];
  const src = inDrafts ? handRev : (handMeta ? {reviewer, base: handMeta.head || hv(entry, 'base'), level: handMeta.level || hv(entry, 'level')} : null);
  if (!src) return joined;
  const headed = setHeader(setHeader(joined, 'reviewer', src.reviewer), 'base', shortBase || src.base || hv(entry, 'base'));
  return unit === 'plan-review' ? setHeader(headed, 'level', src.level || 'review') : headed;
}
export function reviewStaleReason({unit, base, resultProblemMsg, coversCode}) {
  return resultProblemMsg || (unit === 'delivery-review' && !coversCode ? `code changed since ${base || 'unknown'}` : null);
}
// Pure sequence validation and ordering extracted from milestones.mjs sequenceOf.
const sequenceDepProblems = (who, item, {firstName, seqKeys, knownDeps}) =>
  (item.plan.intent?.dependsOn ?? []).filter(d => d !== firstName && !seqKeys.has(d) && !knownDeps.has(d)).map(d => `${who}it depends on ${d}, which is neither in the sequence, queued nor delivered`);
function sequenceItemProblems(item, {firstName, seqKeys, knownDeps}) {
  const who = `change.${item.id}.md: `, out = [];
  if (!item.validName || item.id === firstName) return [`${who}not a name for another change`];
  if (item.exists) out.push(`${who}the change ${item.id} already exists`);
  if (!isChangeFormat(item.text) || item.plan.intent?.status !== 'wanted') out.push(`${who}a queued item is a change.md whose # Intent says "Status: wanted"`);
  return [...out, ...item.intentProblems, ...sequenceDepProblems(who, item, {firstName, seqKeys, knownDeps})];
}
export function validateSequenceOrder({firstName, first, seq, items, order, knownDeps}) {
  const seqKeys = new Set(Object.keys(seq)), bad = items.flatMap(item => sequenceItemProblems(item, {firstName, seqKeys, knownDeps}));
  const all = {[firstName]: {id: firstName, plan: first}, ...seq};
  order.forEach((id, i) => { const late = (all[id].plan.intent?.dependsOn ?? []).filter(d => d in all && order.indexOf(d) > i); if (late.length) bad.push(`${id === firstName ? firstName : `change.${id}.md`}: the sequence depends on itself in a cycle (${[id, ...late].join(', ')})`); });
  const before = (first.intent?.dependsOn ?? []).filter(d => d in seq);
  if (before.length && !bad.some(b => b.startsWith(`${firstName}:`))) bad.push(`${firstName}: it opens first, so it cannot depend on ${before.join(', ')}, queued after it`);
  if (bad.length) throw refuse('intent-invalid', 'retry-safe', `${shownProblems(bad)}`, NOTHING_WRITTEN);
  return order.filter(id => id !== firstName).map(id => seq[id]);
}

// `--unchanged` answers only the execute step's question about reworded tasks.
export function onlyAtExecute(unchanged) {
  if (unchanged !== undefined) throw refuse('bad-unchanged', 'retry-safe', '--unchanged answers only for reworded delivered tasks at the execute step; leave it out here.', NOTHING_WRITTEN);
}

// Collect disposed tasks for one execute round: code tasks together, instruction-only and above-ceiling exception tasks each alone.
function disposedRound(plan, disposed, {gatesConfig, slots}) {
  const counts = new Map();
  for (const v of Object.values(disposed ?? {})) if (v !== 'review') counts.set(v, (counts.get(v) ?? 0) + 1);
  if (!counts.size) return null;
  const all = [...counts.keys()].sort((a, b) => a - b).map(n => plan.tasks.find(x => x.n === n)).filter(Boolean);
  if (!all.length) return null;
  const isInstr = task => Boolean(gatesConfig && instructionTask(assignmentOf(task, {actions: task.actions}).write, gatesConfig));
  const isAbove = task => {
    if (!slots || isInstr(task)) return false;
    const p = effectiveTaskProfile(task, {ratings: plan?.ratings, gatesConfig});
    const slot = p ? slots[p.name] : null;
    return Boolean(slot && exceedsWorkerCeiling(slot, slots));
  };
  const code = all.filter(task => !isInstr(task) && !isAbove(task));
  const round = code.length ? code : [all[0]];
  const nums = round.map(x => x.n);
  const reopenTask = [...nums].sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || a - b)[0];
  const findingTasks = Object.fromEntries(Object.entries(disposed ?? {}).filter(([, v]) => nums.includes(v)));
  const findingIds = Object.keys(findingTasks);
  return {tasks: round, nums, reopenTask, findingIds, findingTasks};
}

function decideIntentRevision(t, f, {trace, say, check, owner}) {
  if (f.intentBad?.length) throw refuse('plan-invalid', 'retry-safe', `${trace}\n${shownProblems(f.intentBad)}`, NOTHING_WRITTEN);
  const bare = f.plan.barePlanHeading;
  const why = [bare ? 'Approve the revised # Intent only; the # Plan still waits.' : '# Intent changed since its approval and no # Plan is ready yet; a yes approves the revised Intent only.', ...removalsShown(f.plan.intent), ...refactorTestsShown(f.plan.intent)].join('\n\n');
  const shown = `Intent: ${changeFile(t.name)} (hash-bound in Approved)\n\n${why}`;
  const flag = bare ? ' --intent-only' : '';
  if (check) return only(say(`\n${why}\n\n${askLine(t.name)}${flag}\n`, {check: true, transition: 'intent approved'}));
  if (!owner) throw refuse('owner-action', 'owner-action', `${trace}\nIntent approved needs the owner's yes.\n\n${why}\n\n${askLine(t.name)}${flag}.`, NOTHING_WRITTEN);
  return {result: say(`Intent approved for ${t.label}.\nNext: govkit advance ${t.name}\n`, {transition: 'intent approved'}),
    effects: [{kind: 'approve-intent', owner, shown}, {kind: 'commit', message: trailers(t.label, 'planning', 'intent approved', 'planning'), paths: [`plans/${t.name}`]}]};
}
const planAskText = (f, notes, intentChanged) => [...(f.sinceReview?.length ? [f.sinceReview.join('\n')] : []), ...(intentChanged ? [...removalsShown(f.plan.intent), ...refactorTestsShown(f.plan.intent)] : []), planShown(f.plan, {slots: f.slots, intentChanged, gatesConfig: f.gatesConfig}), ...(notes.length ? [notes.join('\n')] : []), ...(f.seq?.length ? [queuedBlock('## Queued with this plan, in order', f.seq).slice(1).join('\n')] : [])].join('\n\n');
export const planStopReasons = ({intentChanged, reviewFailed, newAllowance, hasGroups, hasSeq, hasAsk, hasActions, hasExceptions} = {}) => [intentChanged && 'the Intent changed since approval', reviewFailed && 'the last plan review still has findings', newAllowance && 'a new or higher govkit/bin/ line allowance needs approval', hasGroups && 'tests marked not worth keeping need approval', hasSeq && 'follow-on changes queued in sequence need approval', hasAsk && 'a decision question for the owner needs an answer', hasActions && 'an action that always needs a yes is not yet approved', hasExceptions && 'an execution exception needs approval'].filter(Boolean);
export const planNeedsOwner = opts => planStopReasons(opts).length > 0;
const planOwnerAuth = (o, low) => o || (low ? 'auto-approved (all-low unprotected)' : 'auto-approved (inside intent)');
const planReasonsBlock = (rs, ask) => rs.length ? `Why this plan stops for the owner:\n${rs.map(r => `- ${r}`).join('\n')}\n\n${ask}` : ask;
function decidePlanStep(t, f, {trace, say, check, owner, notes, intentChanged}) {
  if (f.seq?.refusal) throw f.seq.refusal;
  const seq = f.seq ?? [], ids = seq.map(q => q.id), reasons = planStopReasons({intentChanged, reviewFailed: f.reviewFailed, newAllowance: f.newAllowance, hasGroups: f.hasGroups, hasSeq: seq.length > 0, hasAsk: f.hasAsk, hasActions: f.hasActions, hasExceptions: f.hasExceptions});
  const shownAsk = planReasonsBlock(reasons, planAskText(f, notes, intentChanged));
  if (check) return only(say(reasons.length ? `\n${shownAsk}\n\n${askLine(t.name)}\n` : `No owner stop: the plan is inside the approved Intent and starts on its own.\nNext: govkit advance ${t.name}\n`, {check: true, transition: 'plan approved'}));
  if (reasons.length && !owner) throw refuse('owner-action', 'owner-action', `${trace}\nPlan approved needs the owner's yes.\n\n${shownAsk}\n\n${askLine(t.name)}.`, NOTHING_WRITTEN);
  return {result: say(`Plan approved for ${t.label}.\nNext: govkit advance ${t.name}\n`, {transition: 'plan approved', ...(seq.length ? {after: `queued: ${ids.join(', ')} on the records branch\n`, queued: ids} : {})}),
    effects: [...(seq.length ? [{kind: 'record-sequence', seq, owner}] : []), {kind: 'approve-plan', owner: planOwnerAuth(owner, f.verdict.allLowUnprotected), shown: shownAsk}, {kind: 'commit', message: trailers(t.label, 'planning', 'plan approved', 'execute'), paths: [`plans/${t.name}`]}]};
}
const recheckNote = rc => rc?.wouldRun?.length ? `Would re-check finished task(s): ${rc.wouldRun.join(', ')}.\n` : rc?.ran?.length ? `Re-checked task(s): ${rc.ran.join(', ')}${rc.failed.length ? ` (failed: ${rc.failed.join(', ')})` : ''}.\n` : '';
function decideReworded(t, f, {say, check, unchanged, rcNote, reworded}) {
  const ids = [...reworded.keys()].join(', ') || 'none';
  if (unchanged === undefined && !check) throw rewordedRefusal(t.name, reworded);
  const entries = unchanged === undefined ? [] : unchangedEntries(unchanged, reworded, f.stamp);
  if (!entries) throw refuse('bad-unchanged', 'retry-safe', `--unchanged takes "<n,…|none>: <why>", naming only delivered tasks since reworded that can be kept; ${rewordedList(reworded)}.`, NOTHING_WRITTEN);
  if (check) return only(say(`${rcNote}Reworded delivered task(s) ${ids}; ${rewordedList(reworded)}. --unchanged "<n,…|none>: <why>" records the answer.\n`, {check: true}));
  return {result: say(`${rcNote}Recorded the answer for reworded task(s) ${ids}.\nNext: govkit advance ${t.name}\n`, {transition: 'reworded'}),
    effects: [...entries.map(text => ({kind: 'append', text})), {kind: 'commit', message: `execute: reworded tasks answered (${t.label})\n`, paths: [`plans/${t.name}`]}]};
}
const executeMode = (f, round, pending) => !round ? f.verdict.execution.mode : (round.nums.length > 1 || admitTaskExecution(pending[0], {plan: f.plan, gatesConfig: f.gatesConfig, pendingCount: 1, reopenedTasks: round.nums, freshWarmTasks: []}).mode !== 'in-context' ? 'worker' : 'in-context');
const handEffect = (round, pending) => ({kind: 'hand', unit: 'tasks', tasks: round ? round.nums.join(',') : String(pending[0].n), ...(round && round.nums.length > 1 ? {reopenTask: round.reopenTask} : {}), ...(round?.findingIds?.length ? {findingIds: round.findingIds, findingTasks: round.findingTasks} : {})});
function decidePendingTasks(t, f, {say, check, rcNote, round, pending}) {
  const mode = executeMode(f, round, pending), useLoop = !round && (mode === 'loop' || (mode === 'worker' && pending.length >= 2 && f.loopTaskCount >= 2));
  if (check) return only(say(`${rcNote}Execution (${useLoop ? 'loop' : mode}): ${pending.length} pending task(s): ${pending.map(x => x.n).join(', ')}.\n`, {check: true}));
  if (useLoop) return {result: say(rcNote, {transition: 'loop'}), effects: [{kind: 'loop'}]};
  if (mode === 'worker') return {result: say(rcNote, {transition: 'execute'}), effects: [handEffect(round, pending)]};
  return only(say(`${rcNote}Execution (in-context): complete task ${pending[0].n} in this session, record its evidence in ${f.evidence} (and update # Delivery in ${changeFile(t.name)}), then run govkit advance ${t.name}\n`, {mode: 'in-context'}));
}
function decideDeliveryReady(t, f, {trace, say, check}) {
  const missing = unprovenProofs(f.planned, f.entries);
  if (missing.length) throw refuse('proof-missing', 'retry-safe', `${trace}\nNo evidence yet shows these planned proofs (a "- V<n>: <what was run> → <result>" line under ## Proof observed of a done evidence entry): ${missing.map(x => `V${x.id} (task ${x.task})`).join(', ')}.`, NOTHING_WRITTEN);
  if (f.deliveryProblems?.length) {
    if (!check && f.scaffoldAdded?.length) return {result: say(`${shownProblems(f.deliveryProblems)}\n\nWrote ${f.scaffoldAdded.length} line(s) to ## Loosened tests and rules in ${changeFile(t.name)}:\n${f.scaffoldAdded.join('\n')}\nFill in the placeholder(s), then run govkit advance ${t.name}\n`, {scaffolded: f.scaffoldAdded}), effects: [{kind: 'scaffold-delivery', missing: f.missingLoosened}]};
    throw refuse('delivery-reasons', 'retry-safe', `${trace}\n${shownProblems(f.deliveryProblems)}`, NOTHING_WRITTEN);
  }
  if (check) return only(say(`Ready to record delivery for ${t.label}.\n`, {check: true}));
  return {result: say(`Delivered ${t.label}.\nNext: govkit advance ${t.name}\n`, {transition: 'delivered'}), effects: [{kind: 'file-evidence', path: f.evidence}, {kind: 'commit', message: trailers(t.label, 'execute', 'delivered', 'delivery-review'), paths: ['.']}]};
}
const activeReuse = (f, say) => f.loop ? only(say(`reused active loop ${f.loop.state.run}\n`, {reused: true})) : f.out.length ? only(say(`reused active execute hand ${f.out[0].id}\n`, {handId: f.out[0].id, reused: true})) : null;
function decideExecuteStep(t, f, ctx) {
  if (ctx.unchanged !== undefined && (f.loop || f.out.length)) throw refuse('bad-unchanged', 'retry-safe', '--unchanged is not taken while a loop or worker is out; give it once that has ended.', NOTHING_WRITTEN);
  const reused = activeReuse(f, ctx.say); if (reused) return reused;
  const rcNote = recheckNote(f.recheck), reworded = f.reworded ?? new Map();
  if (reworded.size || ctx.unchanged !== undefined) return decideReworded(t, f, {...ctx, rcNote, reworded});
  const round = disposedRound(f.plan, f.disposed, {gatesConfig: f.gatesConfig, slots: f.slots}), pending = round ? round.tasks : f.pending;
  return pending.length ? decidePendingTasks(t, f, {...ctx, rcNote, round, pending}) : decideDeliveryReady(t, f, ctx);
}
function decideDeliverCheckStep(t, f, {say, check}) {
  if (!check) return {result: say('', {transition: 'deliver-check'}), effects: [{kind: 'commit', message: `deliver-check: records corrected (${t.label})\n`, paths: [`plans/${t.name}`], ifChanged: true}, {kind: 'deliver-check'}]};
  const msg = f.readiness.uncommitted ? `change.md or ledger.md of ${t.name} has uncommitted edits; run: govkit advance ${t.name}.\n`
    : ['passed', 'failed', 'timed out'].includes(f.readiness.state) ? `The last delivery check (${f.readiness.state}) was for older code or settings; run it again: govkit deliver-check ${t.name}.\n`
    : `Delivery check is ${f.readiness.state}; run govkit deliver-check ${t.name}.\n`;
  return only(say(msg, {check: true}));
}
const acceptAskOf = (t, f) => f.acceptance?.ask || [completionShown({plan: f.plan, branch: f.branch, def: f.def}) || `Accept and squash-merge ${t.label} into ${f.def}.`, f.recorded].filter(Boolean).join('\n\n');
const acceptProblemsOutput = acc => `Not ready for acceptance:\n${acc.problems.map(p => `- ${p}`).join('\n')}${acc.notes?.length ? `\n${acc.notes.map(n => `note: ${n}`).join('\n')}` : ''}\n`;
const acceptKindTrailer = plan => /^Kind:[ \t]*simplify\b/im.test(plan?.intent?.strategy ?? '') ? 'Govkit-Kind: simplify\n' : '';
function decideAcceptStep(t, f, {trace, say, check, owner}) {
  const acc = f.acceptance, ask = acceptAskOf(t, f);
  if (acc?.problems?.length) { if (check) return only(say(acceptProblemsOutput(acc), {check: true})); throw refuse('gate-failed', 'stop', `${trace}\n${acc.problems.join('\n')}`, NOTHING_WRITTEN); }
  if (check) return only(say(`\n${ask}\n\n${askLine(t.name)}\n`, {check: true, transition: 'accepted'}));
  if (f.verdict.milestones.accepted.mode !== 'auto-merge' && !owner) throw refuse('owner-action', 'owner-action', `${trace}\nAccepted needs the owner's yes.\n\n${ask}\n\n${askLine(t.name)}.`, NOTHING_WRITTEN);
  return {result: say('', {transition: 'accepted'}), effects: [{kind: 'accept', message: trailers(t.label, 'completion', 'accepted', 'integrated') + acceptKindTrailer(f.plan), owner: owner ?? ''}]};
}
const planningBad = (f, intentChanged) => [...new Set([...(intentChanged ? f.intentBad ?? [] : []), ...f.bad])];
function decidePlanningStep(t, step, f, ctx) {
  if (ctx.intentOnly || (ctx.intentChanged && !f.plan.barePlanHeading)) return decideIntentRevision(t, f, ctx);
  if (!f.plan.barePlanHeading) return only(ctx.say(`The plan is not written yet.\nNext: write # Plan in ${changeFile(t.name)}, then run govkit advance ${t.name} --check\n`, ctx.check ? {check: true} : {}));
  const notes = [...planWarnings(f.plan, f.gatesConfig), ...(f.missingProof ?? [])].map(w => `note: ${w}`);
  const bad = planningBad(f, ctx.intentChanged);
  if (bad.length) throw refuse('plan-invalid', 'retry-safe', `${ctx.trace}\n${shownProblems(bad)}`, NOTHING_WRITTEN);
  if (step === 'plan-review') return decideReview(t, step, f.review, {trace: [ctx.trace, ...notes].join('\n'), base: ctx.base, check: ctx.check, confirm: false, to: () => 'planning'});
  return decidePlanStep(t, f, {...ctx, notes});
}
// Milestones 2 to 4 for the step `nextStepOf` gave. f holds the step's facts.
export function decideOpen(t, step, f, {check, owner, unchanged, intentOnly}) {
  const {verdict, digest} = f, trace = milestoneLine(verdict, digest), base = {verdict, digest};
  const say = (output, more = {}) => ({...base, output: `${trace}\n${output}`, ...more});
  const ctx = {trace, base, say, check, owner, unchanged, intentOnly, intentChanged: Boolean(f.intentChanged)};
  if (step !== 'execute') onlyAtExecute(unchanged);
  if (step === 'plan' || step === 'plan-review') return decidePlanningStep(t, step, f, ctx);
  if (step === 'delivery-review') return decideReview(t, step, f.review, {trace, base, check, confirm: f.confirm, to: hasF => hasF ? 'planning' : 'completion'});
  if (step === 'execute') return decideExecuteStep(t, f, ctx);
  if (step === 'deliver-check') return decideDeliverCheckStep(t, f, ctx);
  return decideAcceptStep(t, f, ctx);
}

// A plan-review or delivery-review: record the returned draft, or hand the review to a fresh reviewer or, to `confirm`, the earlier one. r: {returned, draft, hand, checked, out}.
// `hand` is the hand folder whose result.md is filed directly: it is marked taken, so that result is never filed again.
function decideReview(t, unit, r, {trace, base, check, confirm, to}) {
  // A review reads the commit, so corrected records are committed first, with no Govkit- trailers: that is no step of the change.
  const save = {kind: 'commit', message: `${unit}: records corrected (${t.label})\n`, paths: [`plans/${t.name}`], ifChanged: true};
  if (r.returned) {
    if (r.tamper) throw refuse('review-tampered', 'retry-safe', `${trace}\n${r.tamper}`, NOTHING_WRITTEN);
    if (!r.checked.complete) throw refuse('record-incomplete', 'retry-safe', `${trace}\n${unit} draft is incomplete: ${r.checked.problems.join('; ')}.`, NOTHING_WRITTEN);
    const hasF = openOf(r.checked.text).length > 0, route = hasF ? 'findings' : 'passed';
    if (check) return only({...base, output: `${trace}\nReady to record ${unit} (${route}).\n`, check: true});
    return {result: {...base, output: `${trace}\nRecorded ${unit} (${route}).\nNext: govkit advance ${t.name}\n`, transition: `${unit}: ${route}`},
      effects: [{kind: 'append', text: setHeader(r.checked.text, 'route', route)}, ...(r.draft ? [{kind: 'remove', path: r.draft}] : []), ...(r.hand ? [{kind: 'take-hand', path: r.hand}] : []), {kind: 'commit', message: trailers(t.label, unit, route, to(hasF)), paths: [`plans/${t.name}`]}]};
  }
  const staleEff = r.stalePath ? [{kind: 'mark-stale', path: r.stalePath, why: r.staleWhy}] : [], isConfirm = confirm || r.confirm;
  if (r.stalePath && r.none) return {result: {...base, output: `${trace}\nnote: ${r.staleWhy}\nno plan review is due; pass --fresh-review with the owner's words if the owner asks for one\n`, check, transition: 'plan-review: stale'}, effects: check ? [] : staleEff};
  const who = isConfirm ? 'the reviewer who raised the findings, reopened to confirm the corrections (a fresh reviewer if it cannot be)' : 'a fresh reviewer';
  if (check) return only({...base, output: `${trace}\n${r.staleWhy ? `note: ${r.staleWhy}\n` : ''}${unit} will be handed to ${who}.\n`, check: true});
  if (!r.stalePath && r.out.length) return only({...base, output: `${trace}\nreused existing ${unit} hand ${r.out[0].id}\n`, handId: r.out[0].id, reused: true});
  return {result: {...base, output: `${trace}\n`, transition: unit}, effects: [...staleEff, ...(isConfirm || unit === 'plan-review' ? [save] : []), {kind: 'hand', unit}]};
}
