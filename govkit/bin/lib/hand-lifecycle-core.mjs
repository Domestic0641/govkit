// Pure zero-I/O hand-over dispatch, review-packet, record, output, take-in, worker-check and status decisions.
import {join} from 'node:path';
import {FACTORS, effectiveTaskProfile} from './plan.mjs';
import {DEFAULT_TASK_WORKER} from './profiles.mjs';
import {planLedger} from './paths.mjs';
import {exceedsWorkerCeiling, modelAt} from './models-core.mjs';
import {isPlannerSlot} from './gates-core.mjs';
import {accessLine} from './launch-core.mjs';
import {oneLine} from './level-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv} from './target-core.mjs';
import {REVIEWS, LOOP_OWNER, STARTING_MINUTES, isLoopHand, resultSummary, fence, loopIdentity, validateResearchProfile, settledFindings, packetDiffSection, CHECK_INTRO} from './hand-core.mjs';

export const UNITS = {planning: ['planning'], research: ['planning'], tasks: ['execute'], 'plan-review': ['plan-review'], 'delivery-review': ['delivery-review']};
const REVIEW_WHY = {first: 'this is the first independent plan review due', intent: 'the Intent changed since the last review'};
const no = (code, why, cls = 'retry-safe') => refuse(code, cls, why, NOTHING_WRITTEN);
export const isOut = h => !!h && h.unit !== 'planning' && h.state === 'running';
const sameUnitNumbers = (h, unit, myNumbers) => unit === 'research' && h.unit === 'research' && h.numbers?.length && myNumbers && !myNumbers.some(n => h.numbers.includes(n));

export function validateHandUnit({unit, direction, fresh, loop}) {
  if (!UNITS[unit]) throw no('no-such-unit', `"${unit}" is not a unit; the units are ${Object.keys(UNITS).join(', ')}.`);
  if ((direction !== undefined || fresh) && unit !== 'tasks') throw no('no-direction-here', '--direction and --fresh go with --unit tasks.');
  const looped = loop == null ? null : loopIdentity(loop);
  if (looped && unit !== 'tasks') throw no('bad-loop-hand', 'the loop dispatches a task and nothing else.');
  return {looped};
}
export function validateFreshReview({unit, freshReview}) {
  if (freshReview === undefined) return;
  if (unit !== 'plan-review') throw no('no-fresh-review-here', '--fresh-review goes with --unit plan-review.');
  oneLine(freshReview, '--fresh-review');
}
export function validateDispatchFlags({unit, minutes, brief, profile, why}) {
  if (minutes !== undefined && !(Number(minutes) > 0)) throw no('bad-minutes', `--minutes takes a number of minutes above zero, not "${minutes}".`);
  if (brief !== undefined) throw no('no-brief-here', '--brief goes with --unit planning: it is the first message of the session the planning is handed on to.');
  if (profile !== undefined && unit !== 'research') throw no('no-profile-here', '--profile goes with --unit research.');
  return unit === 'research' ? validateResearchProfile({profile, why}) : null;
}

const openFindingsText = (name, openF) => `${openF.length} open finding(s) must be settled before advancing: ${openF.map(f => `${f.entry}.${f.n}`).join(', ')}. Settle each (govkit finding settle ${name} <entry>.<n> corrected|accepted|dropped --touches meaning|tasks|delivery --why "<one line>"), or send delivery review findings back: govkit advance ${name} --disposition <entry>.<n>=<task|review>. Settle a blocking finding you made smaller as accepted, so that the owner sees it.`;
export function planReviewGuard({due, freshReview, planStop, waiting, openFindings = [], planName}) {
  if (due === 'owner') throw no('two-rounds', `${planStop?.msg ?? 'This review still has blocking findings.'}\n\ngovkit advance ${planName} --owner "<their words>"`, 'owner-action');
  if (waiting) throw no('review-unfiled', `the plan review ${waiting.id} is back and not filed; run govkit advance ${planName}`, 'stop');
  if (freshReview !== undefined) return;
  if (openFindings.length) throw no('open-findings', openFindingsText(planName, openFindings), 'stop');
  if (due === null) throw no('review-in-context', "no plan review is due; pass --fresh-review with the owner's words if the owner asks for one");
}
export function deliveryReviewGuard({deliveryStop, revCovers, planName}) {
  if (deliveryStop) throw no('two-rounds', `${deliveryStop.msg}\n\nAsk the owner, then: govkit advance ${planName} --owner "<their words>"`, 'owner-action');
  if (revCovers) throw no('review-current', "all stopping delivery findings were accepted with the owner's words on this code; no delivery review is due.", 'stop');
}
export function checkPlanningConflict(activeHands, targetLabel, planName) {
  for (const h of activeHands) if (isOut(h) && h.target === targetLabel) throw no('worker-out', `the worker ${h.id} (${h.unit}) is out for ${targetLabel}; planning is not handed on while it is. Check it: govkit next ${planName}; or stop it: govkit hand stop ${h.id} --why "<reason>".`, 'stop');
}
const activeUnitWords = h => h.unit === 'research' && h.numbers?.length ? `research, question${h.numbers.length > 1 ? 's' : ''} ${h.numbers.join(',')}` : h.unit;
export function classifyActiveHand({h, unit, targetLabel, myNumbers, state, detail, hasResult, hasWakeup}) {
  if (!isOut(h) || h.target !== targetLabel || sameUnitNumbers(h, unit, myNumbers)) return {kind: 'ignore'};
  const settle = hasWakeup ? `govkit next ${h.plan}` : `govkit hand wait ${h.id}`, unitWords = activeUnitWords(h);
  if (state === 'running' || state === 'unknown') {
    const why = state === 'running' ? 'is still out' : `may still be out (${detail})`;
    return {kind: 'conflict', code: 'worker-out', cls: 'stop', why: `the worker ${h.id} (${unitWords}) ${why} for ${targetLabel}; ${hasWakeup ? 'check it' : 'wait for it'}: ${settle}.`};
  }
  if (hasResult) return {kind: 'conflict', code: 'worker-out', cls: 'stop', why: `the worker ${h.id} (${unitWords}) for ${targetLabel} has ended; its result is waiting: run ${settle} first.`};
  return {kind: 'stale'};
}

const pickTaskProfile = ({unit, looped, requestedProfile, got, ratings, gatesConfig, instructions}) => {
  if (unit === 'research') return requestedProfile ?? got.taskProfile ?? null;
  if (looped) return {name: looped.profile, reason: `the loop's attempt ${looped.attempt} of run ${looped.run}`};
  return got.taskProfile ?? (instructions ? effectiveTaskProfile({profile: null, write: got.assignment.write, where: ''}, {ratings, gatesConfig}) : null);
};
export function selectTaskProfile({unit, looped, requestedProfile, got, ratings, gatesConfig}) {
  const instructions = unit === 'tasks' && Boolean(got.instructions);
  const taskProfile = pickTaskProfile({unit, looped, requestedProfile, got, ratings, gatesConfig, instructions});
  if (instructions && !isPlannerSlot(taskProfile?.name)) {
    throw no('planner-tier-only', `task ${got.numbers.join(',')} writes only agent instructions: its Profile line must name a planner tier ("Profile: <low|medium|high>.planner: <reason>"), not ${taskProfile?.name ?? `the default ${DEFAULT_TASK_WORKER}`}.`, 'stop');
  }
  return {instructions, taskProfile};
}
export function checkLaunchCeiling({unit, instructions, role, slots, owner, approvalCovers, planName}) {
  if ((unit !== 'tasks' && unit !== 'research') || instructions) return null;
  if (!exceedsWorkerCeiling(role, slots, {unit})) return null;
  if (typeof owner === 'string' && owner.trim()) return owner.trim();
  if (approvalCovers) return null;
  throw no('ceiling-exceeded', `${modelAt(role.model, role.thinking, role.provider)} exceeds the worker ceiling (strong-executor): pass --owner "<their words>" for a single-hand exception or record an approval entry in ${planLedger(planName)} for this exact task and model.`, 'stop');
}

export function dirtyReviewFiles(statusText, unit, planName) {
  return String(statusText ?? '').split('\n').filter(l => l && !/^\?\? "?\.govkit\//.test(l)).map(l => l.slice(3)).filter(p => unit !== 'plan-review' || p.startsWith(`plans/${planName}/`));
}
const ratingsNote = (unit, plan) => unit === 'plan-review' && plan.ratings?.present
  ? `\n\nThe plan's ratings, each with its reason:\n\n${FACTORS.map(f => `- ${f[0].toUpperCase()}${f.slice(1)}: ${plan.ratings[f].rating || 'missing'}: ${plan.ratings[f].reason || 'no reason given'}`).join('\n')}` : '';
const approvalInput = ({planName, unapproved, approval, approvalCommit}) => {
  if (unapproved) return {front: true, heading: 'Approval', body: 'Not yet approved: this plan is reviewed before the owner is asked. Read nothing in it as approved by the owner.'};
  if (!approval) return {front: false, heading: 'Approval', body: 'No plan approval is recorded for this plan: read nothing in it as approved by the owner.'};
  const at = approvalCommit || 'unknown';
  return {front: false, heading: 'Approval', body: `The owner approved this plan in entry ${approval.number}, recorded by commit ${at}: read it at \`git show ${approvalCommit || 'HEAD'}:${planLedger(planName)}\`. This packet is a locator, not the approval.`};
};
function deliveryInputs({planName, criteria, dc, files, again, range, diffStat, evidence}) {
  const out = [];
  if (criteria) out.push({heading: 'Complete review criteria', body: criteria.replace(/^## Complete review criteria\n\n/, '')});
  out.push({heading: 'Mechanical check', body: dc ? fence(dc.text.replace(/^# .*\n\n/, ''), 'text').join('\n') : `No mechanical check is current for this code. Run \`govkit deliver-check ${planName}\` first.`});
  out.push({heading: 'Changed files', body: files.length ? files.join('\n') : 'none'});
  if (again) return out;
  out.push({heading: 'Range', body: range ?? 'none (no review of this plan has passed)'}, {heading: 'Diff stat', body: range ? fence(diffStat || 'no changes').join('\n') : 'none'});
  out.push(...(evidence.length ? evidence.map(e => ({heading: `Evidence entry ${e.number}`, body: fence(e.raw).join('\n')})) : [{heading: 'Evidence', body: 'none'}]));
  return out;
}
const freshIntroText = ({unit, due, forcedFresh}) => {
  if (forcedFresh) return 'The owner requested a fresh review. Review everything.';
  if (unit === 'delivery-review') return due === 'intent' ? 'A fresh reviewer reviews this change whole: the Intent or its agreed design changed since the last review. Review everything.' : 'A fresh reviewer reviews this change whole. Review everything.';
  return `A fresh reviewer reviews this plan whole: ${REVIEW_WHY[due] ?? 'a full review is due'}. Review everything.`;
};
function reReviewLead({unit, rel, last, fromRef, headRef, earlierCommitRef, earlier, sinceDiff, recordsDiff, evidence}) {
  const lead = [
    {heading: 'Earlier review, by commit and entry', body: `The earlier review is review entry ${last.number} (${hv(last, 'route')}), recorded by commit ${earlierCommitRef || 'unknown'}; it read the change at ${fromRef}.`},
    {heading: 'Earlier findings, with their settlements', body: settledFindings(earlier, last).join('\n')},
    packetDiffSection({from: fromRef, to: headRef, diff: sinceDiff}),
  ];
  if (unit !== 'delivery-review') return lead;
  lead.push({heading: `Diff of ${rel} since the earlier review`, body: recordsDiff ? fence(recordsDiff, 'diff').join('\n') : 'no changes'});
  const added = evidence.filter(e => e.number > last.number);
  lead.push(...(added.length ? added.map(e => ({heading: `Evidence entry ${e.number} (added since)`, body: fence(e.raw).join('\n')})) : [{heading: 'Evidence added since', body: 'none'}]));
  return lead;
}
const reviewGuidance = (p, isCheck) => isCheck ? '' : p.unit === 'delivery-review' ? p.cardText : `${p.cardText}\n\n${p.levelTextStr}`;
const reviewResearchInputs = (p, again) => p.unit !== 'plan-review' || again ? [] : (p.citedResearch ?? []).map(({n, entry}) => ({heading: `Research #${n}`, body: entry ? fence(entry.raw).join('\n') : 'missing'}));
function reviewBaseInputs(p, {isCheck, again}) {
  const inputs = [{heading: 'What blocks', body: p.whatBlocks}], told = reviewGuidance(p, isCheck);
  if (told) inputs.push({heading: p.unit === 'plan-review' ? 'Review level' : 'Steps to do', body: told + ratingsNote(p.unit, p.plan)});
  inputs.push(...reviewResearchInputs(p, again), {heading: 'The plan', body: again ? `${join(p.repo, p.rel)} (read it at HEAD)` : fence(p.text).join('\n')});
  if (p.unapproved || p.unit === 'plan-review') {
    const ap = approvalInput(p);
    if (ap.front) inputs.unshift({heading: ap.heading, body: ap.body}); else inputs.push({heading: ap.heading, body: ap.body});
  }
  return p.unit === 'delivery-review' ? [...inputs, ...deliveryInputs({...p, again})] : inputs;
}
export const reviewMode = ({unit, due, forcedFresh, known}) => {
  const inRev = REVIEWS.includes(unit), isCheck = inRev && due === 'check' && !forcedFresh;
  const fresh = inRev && (forcedFresh || ['first', 'intent'].includes(due));
  return {isCheck, fresh, again: known && !fresh};
};
const actionFor = (s, allowed) => (allowed.includes(s.action) ? s.action : allowed[0]);
export function decideStart({raw, targetLabel, allowed, autoResult = null}) {
  if (raw?.target === targetLabel) return {started: raw, autoNotice: null, deferred: !allowed.includes(raw.action), action: actionFor(raw, allowed), missing: false};
  const started = autoResult?.[0] ?? null;
  if (started?.target !== targetLabel) return {missing: true};
  return {started, autoNotice: autoResult?.[1] ?? null, deferred: false, action: actionFor(started, allowed), missing: false};
}
export function reviewPacket(p) {
  const mode = reviewMode(p), inputs = reviewBaseInputs(p, mode), dc = p.dc ?? null;
  if (mode.fresh && p.known) return {numbers: null, inputs, dc, intro: freshIntroText(p)};
  if (!mode.again) return {numbers: null, inputs, dc};
  const intro = mode.isCheck ? CHECK_INTRO[p.unit] : `This is a re-review. An earlier review read everything at ${p.fromRef}. Check the corrections made since, and what depends on them; do not review again what is unchanged.`;
  return {numbers: null, inputs: [...reReviewLead(p), ...inputs], dc, bounded: p.last.number, intro};
}

export const roleFields = (role, launcherKind) => ({role: role.role, profile: role.profile ?? null, profileWhy: role.profileWhy ?? null, provider: role.provider, providerLevel: role.providerLevel, model: role.model, modelLevel: role.modelLevel, thinking: role.thinking, thinkingLevel: role.thinkingLevel, launcher: launcherKind});
export const modelLine = role => `model: ${role.model} · ${role.thinking}${role.profile ? ` (profile ${role.profile}: ${role.profileWhy})` : ''}`;
export const workerTitleFor = (unit, got, name) => `${unit === 'tasks' ? `execution · tasks ${got.numbers.join(',')}` : unit === 'research' && got.numbers?.length ? `research ${got.numbers.join(',')}` : unit.replace('-', ' ')} · ${name}`;
export const pickReopenTarget = ({unit, fresh, directed, isFixRound, reopenTask, numbers}) => fresh ? null : (directed?.n ?? (unit === 'tasks' && isFixRound ? reopenTask ?? numbers[0] : null));
export const earlierReviewsOf = (unit, list) => list.filter(e => hv(e, 'kind') === unit && ['findings', 'passed'].includes(hv(e, 'route')) && (unit !== 'plan-review' || /^independent\b/.test(hv(e, 'reviewer'))));
export const dispatchNotesAndTail = ({unit, bounded, hasShape, named}) => ({
  notes: [...(unit === 'tasks' ? ['Replace the words on each `outcome:` line with one of them: done, partly done or blocked. A task done again after a finding is `done`.', ''] : []), ...(bounded ? [`For a section the corrections do not touch, write \`unchanged since entry ${bounded}\`. Answer every section.${hasShape ? ' Answer only the listed `## Shape` modules.' : ''}`, ''] : [])],
  tail: REVIEWS.includes(unit) ? ['Answer every section; each carries its instruction. Write the complete entry to the result file above and end your turn.', ''] : [],
  card: {standards: bounded ? [] : named, unit, given: unit === 'research' || (unit === 'plan-review' && !bounded) ? [] : ['research']},
});
export const dispatchHeader = ({isPlanLedger, planName, level, unit, numbers, concerns, action, date, session, base}) => ({
  ...(isPlanLedger ? {plan: planName} : {}), ...(level ? {level} : {}),
  ...(unit === 'research' && numbers?.length ? {answers: numbers.join(', '), ...(concerns ? {concerns} : {})} : {}),
  action, route: 'pending', date, session, base,
});
const findingRecordFields = (savedIds, savedMap, reviewEntry) => (savedIds?.length ? {findingIds: savedIds, ...(savedMap ? {findingTasks: savedMap} : {}), reviewEntry} : {});
const loopRecordFields = looped => (looped ? {owner: LOOP_OWNER, loop: {run: looped.run, task: looped.task, attempt: looped.attempt, profile: looped.profile}} : {});
export function buildHandRecord({id, unit, action, targetLabel, planName, got, head, level, savedIds, savedMap, review, snapshot, looped, who, launcherKind, started, logFile, expected, ref, workspace, meId, prior}) {
  return {
    id, unit, action, target: targetLabel, plan: planName, numbers: got.numbers, head,
    ...(level ? {level} : {}), assignment: got.assignment ?? null,
    ...findingRecordFields(savedIds, savedMap, got.reviewEntry), ...(review ? {snapshot} : {}), ...loopRecordFields(looped),
    ...roleFields(who, launcherKind), started, logFile, expected: {minutes: expected.minutes, source: expected.source},
    ref, workspace: workspace ?? null, state: 'running', session: meId ?? null, ...(prior ? {resumedFrom: prior.id} : {}),
  };
}
const resumedLine = (unit, reopened, prior) => !reopened ? [] : reopened.ok ? [`resumed: the session of ${prior.id}`] : [`not reopened: ${prior.ref}: ${reopened.why}; a fresh ${unit === 'tasks' ? 'worker' : 'reviewer'} was started`];
const handCommonLines = ({id, unit, title, autoNotice, ref, ws, wsTitle, detachFailed, who, review, reopened, prior, shownPacket, looped}) => [
  ...(autoNotice ? [autoNotice] : []), `handed: ${id}`, `worker: ${title}`, `session: ${ref}`,
  `workspace: ${ws.id ? `${wsTitle} (${ws.id})` : `none (${ws.why ?? 'not made'})`}`,
  ...(detachFailed ? [`not detached: the session is a subagent of this one (${detachFailed})`] : []),
  modelLine(who), accessLine(who.provider, review ? 'review' : 'work'), ...resumedLine(unit, reopened, prior), `packet: ${shownPacket}`,
  ...(looped ? [`loop: run ${looped.run}, task ${looped.task}, attempt ${looped.attempt} (${looped.profile}); the result returns to the loop, not to a planner`] : []),
];
const handWaitReason = ({wait, hasMe, record, launcherKind, wakeupCannot}) => {
  if (wait) return null;
  if (hasMe) return `no watcher or wake-up could be set (${[record.watcher?.why, record.wakeupWhy].filter(Boolean).join('; ') || 'this host cannot'})`;
  return launcherKind !== 'paseo' ? `${wakeupCannot}, so the wait is done in this command` : 'this call is not inside a session, so there is no session to tell or wake';
};
const handWatchLines = p => [
  `expected: ${p.expected.minutes} minutes (${p.expectedWordsText})`,
  p.noticeSet ? 'watcher: started' : `watcher: not started (${p.record.watcher?.why ?? 'not asked for'})`,
  p.timerSet ? `first check: ${p.firstAtClock} UTC (twice the expected time), then every 10 minutes; the one timer: ${p.timerLabel} (${p.timerId})` : `no wake-up set (${p.record.wakeupWhy ?? p.wakeupCannot ?? 'not asked for'})`,
  `The worker is out: tell the owner its name and the expected time above, and end this turn now. Do not run govkit hand wait: ${p.noticeSet ? 'the host tells this session when the worker ends' : 'this session is woken at the first check'} (see govkit rule workers).`,
];
export function buildHandOutput(p) {
  const common = handCommonLines(p);
  if (!p.wait && (p.noticeSet || p.timerSet)) return [...common, ...handWatchLines(p)].join('\n') + '\n';
  const waitReason = handWaitReason(p);
  return [...common, ...(waitReason ? [`waiting: ${waitReason}`] : []), `Then: govkit hand wait ${p.id}`].join('\n') + '\n';
}

// Take-in metadata, routing/verdict and output decisions.
const MINUTE_MS = 60000, DAY_MS = 86400000;
export const RECENT_DAYS = 7;
export const takeInMeta = ({h, s, usage, times, left, came, ended}) => {
  const base = {...h}; delete base.why;
  const began = times && (h.resumedFrom ? Date.parse(h.started) : times.created);
  return {base, after: {...left, workerState: s.state, cost: s.cost, ...(usage ? {usage} : {}), ...(times ? {minutes: Math.max(0, Math.round((times.updated - began) / 6000) / 10)} : {}), came: came ?? 'later', ended}};
};
const takeInTaskIssue = ({h, seenWhy, stopWhy}) => {
  if (!h.assignment?.snapshot) return `the hand holds no baseline for task ${h.numbers?.[0] ?? '?'}, so its return cannot be checked`;
  if (seenWhy) return seenWhy;
  return stopWhy ? `${stopWhy}; the edits are left as they are for the planner` : null;
};
const takeInFail = (why, extra = {}) => ({route: 'fail', why, extra});
// A review that never came may still be taken in later, so invalid returns record `taken: true` when raw text exists.
const decideTakeInPre = ({h, raw, resultWhy, standaloneInvalid, hasQuestion}) => {
  const invalid = resultWhy || standaloneInvalid;
  if (invalid) return takeInFail(invalid, {includeLeft: true, ...(raw && REVIEWS.includes(h.unit) ? {taken: true} : {})});
  if (h.standalone) return hasQuestion ? {route: 'standalone'} : takeInFail('question.md is missing from the hand folder');
  return null;
};
export function decideTakeIn(p) {
  const pre = decideTakeInPre(p);
  if (pre) return pre;
  if (!p.live) return {route: 'not-started'};
  if (p.deliveryMoved) return takeInFail("the plan's branch moved since the review was handed; hand it again");
  if (isLoopHand(p.h)) return {route: 'loop'};
  const taskWhy = p.h.unit === 'tasks' ? takeInTaskIssue(p) : null;
  return taskWhy ? takeInFail(taskWhy) : {route: 'draft'};
}
export const standaloneReturnOutput = ({id, questionNum, reportNum, text}) => [`${id}: returned`, `committed: #${questionNum}, #${reportNum}`, ...resultSummary(text)].join('\n') + '\n';
export const loopReturnOutput = ({id, h, passed, text}) => [`${id}: returned to the loop`, `task: ${h.assignment?.task ?? h.numbers?.[0]} · attempt ${h.loop?.attempt} · ${passed ? 'the result says done' : 'the result does not say done'}`, 'Not filed: the loop runs the proof and files the one settled entry.', ...resultSummary(text)].join('\n') + '\n';
export const receiptLines = (receipt, name) => receipt.complete ? ['receipt: complete'] : [`receipt: incomplete: ${receipt.problems.join('; ')}`, `answer them in the draft, then run govkit advance ${name}`];
export function draftReturnOutput({id, h, shownDraftPath, extra, committed, text, filed, cost, receipt, planName}) {
  return [
    `${id}: returned`, `taken into: ${shownDraftPath}`,
    ...(extra.length ? [`extra files (outside Write, kept for delivery review): ${extra.join(', ')}`] : []),
    ...(committed ? [`committed: ${committed.map(n => `#${n}`).join(', ')} (cite the report in Research relied on)`] : []),
    ...resultSummary(text), ...filed,
    h.resumedFrom ? `${cost} (covers the whole session, the hand ${h.resumedFrom} included)` : cost,
    ...receiptLines(receipt, planName), `Read the draft; then go on with ${h.action}.`,
  ].join('\n') + '\n';
}

// Worker-check ownership, takeover, horizon and status-line formatting.
export function workerOwnership({h, canName, own, ownerSessionState}) {
  if (!canName) return {mayAct: true, takeover: false, why: null};
  if (!own) return {mayAct: false, takeover: false, why: 'this command is not run inside a session'};
  if (own.id === h.ref) return {mayAct: false, takeover: false, why: 'this session is the worker of this hand-over'};
  if (own.id === h.session) return {mayAct: true, takeover: false, why: null};
  if (!h.session || ['closed', 'gone'].includes(ownerSessionState)) return {mayAct: true, takeover: true, why: null};
  return {mayAct: false, takeover: false, why: `the session ${h.session} that made it is still open`};
}
const workerRunningAction = ({h, ownership, now, firstCheckAt, timed, canWakeup, nextWakeAt}) => {
  const ran = Math.round((now - Date.parse(h.started)) / 6000) / 10;
  const expected = h.expected?.minutes ?? STARTING_MINUTES[h.unit] ?? 20;
  const pastFirst = (now - Date.parse(firstCheckAt)) / MINUTE_MS;
  if (pastFirst >= 60) return {action: 'overdue', ran, expected, line: `${h.id}: ${h.unit} still running after ${ran} minutes (${expected} expected), ${Math.round(pastFirst)} minutes past its first check. Two choices: stop it: govkit hand stop ${h.id} --why "<reason>"; or tell the owner that it is still running.`};
  const shouldRewake = ownership.mayAct && canWakeup && ((timed && pastFirst >= 0) || ownership.takeover || !nextWakeAt);
  return {action: 'running', ran, expected, shouldRewake};
};
export function decideWorkerAction(p) {
  const {h, s, ownership, timed, notified} = p;
  if (s.state === 'unknown') return {action: 'unknown', line: `${h.id}: ${h.unit} state unknown (${s.detail}); nothing was written`};
  if (s.state === 'running') return workerRunningAction(p);
  if (!ownership.mayAct) return {action: 'ended-shown', line: `${h.id}: ${h.unit} ended (${s.state}); its result is not filed yet`};
  return {action: 'take-in', came: timed ? 'check' : notified && !ownership.takeover ? 'notice' : 'later'};
}
const runningWorkerState = (h, ws, now) => {
  if (ws?.state === 'unknown') return `unknown: ${ws.detail}`;
  if (ws && ws.state !== 'running') return `ended (${ws.state}), not filed; run: ${h.plan == null ? 'govkit next --timed' : `govkit next ${h.plan}`}`;
  return `out for ${Math.round((now - Date.parse(h.started)) / MINUTE_MS)} minutes`;
};
const workerStateText = (h, ws, now) => h.state === 'running' ? runningWorkerState(h, ws, now) : h.state === 'returned' ? 'filed' : h.state === 'failed' ? `failed${h.why ? `: ${h.why}` : ''}${h.closed ? ' (session closed)' : ''}` : h.state;
export const isRecentWorker = (h, now = Date.now(), days = RECENT_DAYS) => h.state === 'running' || !(Date.parse(h.ended ?? h.started) < now - days * DAY_MS);
export const formatWorkerLine = (h, {workerState: ws = null, now = Date.now()} = {}) => `- ${h.id}: ${h.unit} for ${h.plan == null ? 'standalone' : h.target} · ${workerStateText(h, ws, now)} · session ${h.ref ?? 'none'} · ${h.model}`;
