// Worker dispatch: hand a unit to a worker (planning, research, tasks and reviews) and hand a change on to a planner.
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, rmdirSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {renderCard} from './render.mjs';
import {newEntry, parseLedger, serializeLedger, appendEntry, validateEntry, SEP} from './records.mjs';
import {readResearch} from './store.mjs';
import {git, inCommand, readAt, commitOf, changeAt, planAt} from './git-store.mjs';
import {HAND, NAME, CHANGE_PREFIX, changeFile, planLedger, worktreeDir} from './paths.mjs';
import {parsePlan, planLevel, FACTORS, effectiveTaskProfile} from './plan.mjs';
import {DEFAULT_TASK_WORKER} from './profiles.mjs';
import {levelText, deliveryCriteriaBlock, today, sessionOf, primaryTop, planText, standardsFor, defaultOrHead, shortRef, worktreeOf, changedFilesLines} from './inputs.mjs';
import {UNIT_WORKFLOW, ratingsOf, ratingWords, resolveProfiles} from './models.mjs';
import {exceedsWorkerCeiling, modelAt} from './models-core.mjs';
import {resolveRole, hasModel, ensureWorkspace, startWorker, workerState, ownSession, operationsOf, setWakeup, sessionThere, writePushOff} from './launch.mjs';
import {accessLine, REVIEW_ACCESS_RULE} from './launch-core.mjs';
import {reopenSession} from './turns.mjs';
import {fillDelivery, snapshotOf, reviewReadiness, checkCurrent, reviewCovers, reviewBase, pendingTaskList, draftEvidence} from './deliver.mjs';
import {deliveryStopOf, planStopOf} from './advance-core.mjs';
import {standingReviews} from './deliver-core.mjs';
import {loadGatesConfig} from './gates-config.mjs';
import {minimumProblems, planCheckProblems} from './gate-snapshot.mjs';
import {isPlannerSlot} from './gates-core.mjs';
import {readConfig} from './config.mjs';
import {projectRulesLines} from './reasons-core.mjs';
import {oneLine} from './level-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {sha256, targetOf, checkout, draftDir, readStart, stageOf, ensureExcluded, shownPath, autoStart as targetAutoStart} from './target.mjs';
import {hv, isIntentYes, firstLine, setHeader} from './target-core.mjs';
import {nextOf, checkReviewedPlan, planUnapproved, planReviewDue, deliveryReviewDue, holdsOfDraft, ledgerAt} from './plan-state.mjs';
import {shapeAgreed} from './shape-core.mjs';
import {findingsOf} from './finding.mjs';
import {reviewForm} from './shape.mjs';
import {ensureChangeFolder, ensurePlaceToken, releaseContinuation} from './place-state.mjs';
import {placeGate} from './isolation.mjs';
import {startWatcher} from './watch.mjs';
import {TEMPLATE, DRAFT, REVIEWS, fence, normalResult, sizeOf, numbersOf, researchPacket, tasksPacket, LOOP_OWNER, isLoopHand, loopIdentity, settledFindings, packetDiffSection, STARTING_MINUTES, expectedFrom, expectedWords, taskBlockOf, validateExceptionLaunch, validateResearchProfile, writeResearchProfile, researchProfileOf, handToReopen, savedFindingIds, RESUMED, CHECK_INTRO, directedEntry, findingLinesOf} from './hand-core.mjs';
import {MINUTE, writeJson, readText, stamp, hands, checkouts, isOut, noLauncher, takeLock, changeLockPath, timerName, timerRecord, wakePrompt, clockOf} from './hand-store.mjs';
import {pollWorker, takeIn, closeWorker, stopWatcherOf, clearWakeups, unfiledPlanReview, latestHandResult} from './hand-takein.mjs';
export {normalResult, isLoopHand};
const UNITS = {planning: ['planning'], research: ['planning'], tasks: ['execute'], 'plan-review': ['plan-review'], 'delivery-review': ['delivery-review']};
const headOf = repo => commitOf(repo, 'HEAD');
const shortRefOf = (repo, at) => git(repo, ['rev-parse', '--short', at], {soft: true})?.trim() || String(at).slice(0, 9);
const changeFolderOf = (repo, t) => worktreeOf(repo, CHANGE_PREFIX + t.name) ?? join(primaryTop(repo), worktreeDir(t.name));
const noSuchModelWhy = role => {
  const mf = role.modelSource ?? role.modelLevel ?? 'unknown source', pf = role.providerSource ?? role.providerLevel ?? null;
  return `the host does not offer the model ${role.model} on provider ${role.provider} (role ${role.role}${role.profile ? `, profile ${role.profile}` : ''}), from ${mf}${pf && pf !== mf ? ` (provider from ${pf})` : ''}`;
};
// The role a hand picked, refused when the model choice cannot be used or the host does not offer the model.
function roleOf(ctx, workflow, opts) {
  let role; try { role = resolveRole(ctx.kitRoot, workflow, {env: ctx.env, ...opts}); } catch (e) { throw refuse('bad-model-choice', 'stop', `a model choice cannot be used: ${firstLine(e)}.`, NOTHING_WRITTEN); }
  if (hasModel(ctx.launcher, role) === false) throw refuse('no-such-model', 'stop', `${noSuchModelWhy(role)}.`, NOTHING_WRITTEN);
  return role;
}
const modelLine = role => `model: ${role.model} · ${role.thinking}${role.profile ? ` (profile ${role.profile}: ${role.profileWhy})` : ''}`;
function makeHandDir(repo, prefix) {
  ensureExcluded(repo);
  mkdirSync(join(repo, HAND), {recursive: true});
  let id = `${prefix}-${stamp()}`, folder = join(repo, HAND, id);
  for (let k = 2; ; k++) {
    try { mkdirSync(folder); return {id, folder}; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    id = `${prefix}-${stamp()}-${k}`; folder = join(repo, HAND, id);
  }
}
export {researchPacket, tasksPacket};
const researchInputs = (dir, questions) => researchPacket({dir, text: readText(join(dir, 'research.question.md')), questions, file: 'research.question.md'});
function taskInputs(repo, t, tasks, kitRoot, directed = null, findingIds = null) {
  const text = planAt(repo, 'HEAD', t.name) ?? '', plan = parsePlan(text), ledgerText = readAt(repo, 'HEAD', planLedger(t.name)) ?? '';
  const drafted = [...draftEvidence(repo, t.name), ...(directed ? parseLedger(directed.entry).entries : [])], pending = pendingTaskList(repo, t.name, ledgerText, {extra: drafted, plan: text});
  let quickCheck = null; try { quickCheck = readConfig(repo, defaultOrHead(repo)).check?.quick ?? null; } catch { /* none */ }
  return tasksPacket({text, plan, tasks, drafted, commit: git(repo, ['rev-parse', 'HEAD']).trim(), ledgerText, gatesConfig: loadGatesConfig(repo, {kitRoot}).config, pendingCount: pending.length, reopenedTasks: (tasks ?? []).filter(n => !pending.some(x => x.n === n)), freshWarmTasks: [], quickCheck, findingIds});
}
function entryCommit(repo, name, number) {
  const path = planLedger(name);
  for (const h of (git(repo, ['log', '--reverse', '--format=%H', 'HEAD', '--', path]) ?? '').split('\n').filter(Boolean)) {
    try { if (parseLedger(readAt(repo, h, path) ?? '').entries.some(e => e.number === number)) return h; } catch { /* skip */ }
  }
  return null;
}
const planApproval = ledger => [...ledger].reverse().find(e => hv(e, 'kind') === 'approval' && !isIntentYes(e));
// A review reads the commit: the plan, its research and approval, and for delivery the check, the changed files and the evidence. A re-review
// after findings reads the earlier review, its findings and the diff since, and is told what is unchanged instead of reading it all again.
function reviewInputs(repo, t, unit, started, forcedFresh = false, due = null, kitRoot) {
  const dirty = git(repo, ['status', '--porcelain']).split('\n').filter(l => l && !/^\?\? "?\.govkit\//.test(l)).map(l => l.slice(3)).filter(p => unit !== 'plan-review' || p.startsWith(`plans/${t.name}/`));
  if (dirty.length) throw refuse('dirty-worktree', 'stop', `a review reads the commit, and the worktree has changes: ${dirty.slice(0, 5).join(', ')}${dirty.length > 5 ? ', …' : ''}; put them back or commit them first.`, NOTHING_WRITTEN);
  const artifact = changeAt(repo, 'HEAD', t.name), text = artifact?.text ?? '', plan = parsePlan(text), rel = artifact?.path ?? changeFile(t.name), ledger = ledgerAt(repo, t.name), inputs = [];
  const earlier = (unit === 'delivery-review' ? standingReviews(ledger) : ledger).filter(e => hv(e, 'kind') === unit && ['findings', 'passed'].includes(hv(e, 'route')) && (unit !== 'plan-review' || /^independent\b/.test(hv(e, 'reviewer')))), last = earlier.at(-1), from = last ? hv(last, 'base') : '';
  const known = !!last && commitOf(repo, from) !== null;
  const isCheck = REVIEWS.includes(unit) && due === 'check' && !forcedFresh;
  const fresh = REVIEWS.includes(unit) && (forcedFresh || ['first', 'intent'].includes(due)), again = known && !fresh;
  const unapproved = unit === 'plan-review' && planUnapproved(repo, t);
  const ratingsTold = unit === 'plan-review' && plan.ratings?.present ? `\n\nThe plan's ratings, each with its reason:\n\n${FACTORS.map(f => `- ${f[0].toUpperCase()}${f.slice(1)}: ${plan.ratings[f].rating || 'missing'}: ${plan.ratings[f].reason || 'no reason given'}`).join('\n')}` : '';
  const card = name => readFileSync(join(kitRoot, 'cards', `${name}.md`), 'utf8').replace(/^[\s\S]*?(?=\*\*Goal:\*\*)/, '').trimEnd();
  inputs.push({heading: 'What blocks', body: readFileSync(join(kitRoot, 'rules', 'findings.md'), 'utf8').split(/^## What blocks\s*$/m)[1]?.split(/^## /m)[0]?.trim() ?? ''});
  const told = isCheck ? '' : unit === 'delivery-review' ? card('delivery-review') : `${card('plan-review')}\n\n${levelText(plan, unit)}`;
  if (told) inputs.push({heading: unit === 'plan-review' ? 'Review level' : 'Steps to do', body: told + ratingsTold});
  if (unit === 'plan-review' && !again) {
    const cited = [...new Set(plan.research.cited)], found = new Map(readResearch(repo, cited).map(x => [x.n, x.text]));
    for (const n of cited) { let e; try { e = parseLedger(found.get(n) ?? '').entries[0]; } catch { /* missing */ } inputs.push({heading: `Research #${n}`, body: e ? fence(e.raw).join('\n') : 'missing'}); }
  }
  inputs.push({heading: 'The plan', body: again ? `${join(repo, rel)} (read it at HEAD)` : fence(text).join('\n')});
  if (unapproved) inputs.unshift({heading: 'Approval', body: 'Not yet approved: this plan is reviewed before the owner is asked. Read nothing in it as approved by the owner.'});
  else if (unit === 'plan-review') {
    const ap = planApproval(ledger), at = ap ? entryCommit(repo, t.name, ap.number) : null;
    inputs.push({heading: 'Approval', body: ap ? `The owner approved this plan in entry ${ap.number}, recorded by commit ${at ? shortRefOf(repo, at) : 'unknown'}: read it at \`git show ${at ?? 'HEAD'}:${planLedger(t.name)}\`. This packet is a locator, not the approval.` : 'No plan approval is recorded for this plan: read nothing in it as approved by the owner.'});
  }
  let dc = null;
  const evidence = ledger.filter(e => hv(e, 'kind') === 'evidence');
  if (unit === 'delivery-review') {
    const criteria = deliveryCriteriaBlock(plan, t.name);
    if (criteria) inputs.push({heading: 'Complete review criteria', body: criteria.replace(/^## Complete review criteria\n\n/, '')});
    const held = started?.deliverCheck;
    if (held && checkCurrent(repo, {name: t.name, base: reviewBase(repo, t), dc: held})) dc = held;
    inputs.push({heading: 'Mechanical check', body: dc ? fence(dc.text.replace(/^# .*\n\n/, ''), 'text').join('\n') : `No mechanical check is current for this code. Run \`govkit deliver-check ${t.name}\` first.`});
    const files = changedFilesLines(repo, t.name, text);
    inputs.push({heading: 'Changed files', body: files.length ? files.join('\n') : 'none'});
    if (!again) {
      const base = reviewBase(repo, t), range = base ? `${shortRefOf(repo, base)}..${shortRefOf(repo, 'HEAD')}` : null;
      inputs.push({heading: 'Range', body: range ?? 'none (no review of this plan has passed)'}, {heading: 'Diff stat', body: range ? fence(git(repo, ['diff', '--stat', range]).trimEnd() || 'no changes').join('\n') : 'none'});
      inputs.push(...(evidence.length ? evidence.map(e => ({heading: `Evidence entry ${e.number}`, body: fence(e.raw).join('\n')})) : [{heading: 'Evidence', body: 'none'}]));
    }
  }
  const WHY = {first: 'this is the first independent plan review due', intent: 'the Intent changed since the last review'};
  if (fresh && known) return {numbers: null, inputs, dc, intro: forcedFresh ? 'The owner requested a fresh review. Review everything.' : unit === 'delivery-review' ? (due === 'intent' ? 'A fresh reviewer reviews this change whole: the Intent or its agreed design changed since the last review. Review everything.' : 'A fresh reviewer reviews this change whole. Review everything.') : `A fresh reviewer reviews this plan whole: ${WHY[due] ?? 'a full review is due'}. Review everything.`};
  if (!again) return {numbers: null, inputs, dc};
  const at = shortRefOf(repo, from), earlierCommit = entryCommit(repo, t.name, last.number);
  const sinceDiff = git(repo, unit === 'plan-review' ? ['diff', from, 'HEAD', '--', rel] : ['diff', from, 'HEAD', '--', '.', `:(exclude)plans/${t.name}`]).trimEnd();
  const records = unit === 'delivery-review' ? git(repo, ['diff', from, 'HEAD', '--', rel]).trimEnd() : '';
  const lead = [{heading: 'Earlier review, by commit and entry', body: `The earlier review is review entry ${last.number} (${hv(last, 'route')}), recorded by commit ${earlierCommit ? shortRefOf(repo, earlierCommit) : 'unknown'}; it read the change at ${at}.`},
    {heading: 'Earlier findings, with their settlements', body: settledFindings(earlier, last).join('\n')}, packetDiffSection({from: at, to: shortRefOf(repo, 'HEAD'), diff: sinceDiff})];
  if (unit === 'delivery-review') {
    lead.push({heading: `Diff of ${rel} since the earlier review`, body: records ? fence(records, 'diff').join('\n') : 'no changes'});
    const added = evidence.filter(e => e.number > last.number);
    lead.push(...(added.length ? added.map(e => ({heading: `Evidence entry ${e.number} (added since)`, body: fence(e.raw).join('\n')})) : [{heading: 'Evidence added since', body: 'none'}]));
  }
  return {numbers: null, inputs: [...lead, ...inputs], dc, bounded: last.number, intro: isCheck ? CHECK_INTRO[unit] : `This is a re-review. An earlier review read everything at ${at}. Check the corrections made since, and what depends on them; do not review again what is unchanged.`};
}
// Whether a committed plan approval names this exact task, provider, model and effort as an execution exception (authority).
function approvalCoversLaunch(repo, t, unit, numbers, role) {
  if (unit !== 'tasks' || !numbers?.length) return false;
  const ap = planApproval(ledgerAt(repo, t.name)), apCommit = ap ? entryCommit(repo, t.name, ap.number) : null;
  if (!apCommit) return false;
  const headPlanText = planAt(repo, 'HEAD', t.name) ?? '', apPlanText = planAt(repo, apCommit, t.name) ?? '';
  return numbers.every(n => {
    const hb = taskBlockOf(headPlanText, n), ab = taskBlockOf(apPlanText, n);
    return validateExceptionLaunch({launch: {unit, task: n, taskHash: hb ? sha256(hb.text) : null, provider: role.provider, model: role.model, effort: role.thinking}, entry: ap, approvalCommit: apCommit, apTaskHash: ab ? sha256(ab.text) : null, headPlanText}).ok;
  });
}
// The owner's single-hand exception, committed in the plan ledger before the worker starts.
function recordException(ctx, t, {id, unit, action, numbers, role, owner}) {
  const {repo, kitRoot, env} = ctx;
  let raw = newEntry(kitRoot, 'plan-ledger', 'owner-answer', {action, route: 'single-hand exception', date: today(), session: sessionOf(env), base: shortRefOf(repo, 'HEAD'), plan: t.name, authority: owner, summary: `single-hand execution exception for ${id} (${unit === 'tasks' ? `task ${numbers.join(',')}` : unit}: ${modelAt(role.model, role.thinking, role.provider)})`});
  raw = raw.replace(/(^## Rounds answered\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, h) => `${h}- none: single-hand execution exception\n- hand: ${id}\n- unit: ${unit}\n- task: ${unit === 'tasks' ? numbers.join(',') : 'none'}\n- provider: ${role.provider}\n- model: ${role.model}\n- effort: ${role.thinking}\n- owner: ${owner}\n`);
  const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]);
  if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the single-hand exception entry: ${bad[0]}.`);
  const lp = join(repo, planLedger(t.name));
  writeFileSync(lp, appendEntry(readText(lp) ?? '', raw));
  git(repo, ['add', '-f', planLedger(t.name)]);
  git(repo, ['commit', '-m', `plan-ledger: single-hand exception for ${id}`, '--', planLedger(t.name)]);
}
// The planner's direction for one unfinished task: its latest evidence (draft first, then ledger) copied with it. Refuses before any write.
function directionOf(repo, t, tasks, direction) {
  const no = why => refuse('no-direction', 'retry-safe', why, NOTHING_WRITTEN);
  if (tasks?.length !== 1) throw no('--direction goes with exactly one task: --tasks <n>.');
  if (!String(direction).trim()) throw no('--direction takes the text to send.');
  const [n] = tasks, mine = es => es.filter(e => hv(e, 'kind') === 'evidence' && Number(hv(e, 'task')) === n);
  const drafted = mine(draftEvidence(repo, t.name)), last = drafted.at(-1) ?? mine(ledgerAt(repo, t.name)).at(-1);
  if (!last) throw no(`task ${n} has no result to direct.`);
  if (findingLinesOf(last).some(x => x.startsWith('- [open]'))) throw no(`the latest result of task ${n} has an open finding; settle it first: govkit finding list ${t.name}.`);
  const raw = /^done\b/i.test(hv(last, 'outcome')) ? setHeader(setHeader(last.raw, 'outcome', 'partly done'), 'route', 'pending') : last.raw;
  return {n, earlier: drafted.slice(0, -1), entry: directedEntry(raw, direction)};
}
// Commits the directed entry to the ledger, and only then takes that task's entries out of the evidence draft.
function recordDirection(repo, t, {n, earlier, entry}, dir) {
  const path = planLedger(t.name), lp = join(repo, path);
  writeFileSync(lp, [...earlier.map(e => e.raw), entry].reduce((text, raw) => appendEntry(text, raw), readText(lp) ?? ''));
  git(repo, ['add', '-f', path]);
  git(repo, ['commit', '-m', `plan-ledger: direction for task ${n} (plan ${t.name})`, '--', path]);
  const draft = join(dir, DRAFT.tasks), text = readText(draft);
  if (text === null) return;
  const l = parseLedger(text), rest = l.entries.filter(e => Number(hv(e, 'task')) !== n);
  if (!rest.length) rmSync(draft);
  else if (rest.length < l.entries.length) writeFileSync(draft, serializeLedger({...l, entries: rest}).replace(/\n*$/, '\n'));
}
function writeProfileToQuestions(dir, numbers, taskProfile) {
  const path = join(dir, 'research.question.md'), ledger = parseLedger(normalResult(readFileSync(path, 'utf8')));
  for (const n of numbers) ledger.entries[n - 1].raw = writeResearchProfile(ledger.entries[n - 1].raw, taskProfile);
  writeFileSync(path, serializeLedger(ledger) + '\n');
  return numbers.map(n => ({heading: `Question ${n}`, body: fence(ledger.entries[n - 1].raw).join('\n')}));
}
// Writes the worker's packet (the worker card with its inputs, then the entry to fill) and returns the prompt that points to it.
function writePacket(ctx, doc, folder, {target, unit, workIn, inputs, skeleton, intro = null, notes = [], tail = [], card = {}}) {
  const resultPath = join(folder, 'result.md');
  const head = ['# Inputs', '', ...(intro ? [intro, ''] : []), `- Target: ${target}`, `- Unit: ${unit}`, `- Work in: ${workIn}`, '- Commit nothing in the change worktree.', ...(REVIEWS.includes(unit) ? [REVIEW_ACCESS_RULE] : []), `- Write your result to: ${resultPath}`, '- The entry to fill is the last section of this packet, "Result to fill".', '',
    'The result is the entry (or entries) in that section, filled in. Keep every header line as given; fill `summary` and the lines after `base`. The command writes `authority`.', '', '## The unit', '', ...inputs.flatMap(x => [`### ${x.heading}`, '', x.body, '']), ''].join('\n');
  const result = ['## Result to fill', '', 'The result file is plain text that begins with the line "entry:"; do not put it in a code fence.', '', ...notes, ...fence(skeleton), '', ...tail].join('\n');
  const body = renderCard(doc, 'worker', ctx.kitRoot, {whole: true, only: [], standards: [], given: [], ...card}).replace('<!-- slot: inputs -->', () => head.replace(/\n+$/, '\n')).replace(/\n*$/, '\n\n');
  const packetPath = join(folder, 'packet.md'), packet = body + result;
  writeFileSync(packetPath, packet);
  return {packetPath, prompt: `Read the file ${packetPath} in full and do exactly what it says. Commit nothing in the change worktree. ${sizeOf(packet)} When you are done, write the result file it names and reply with one line.`};
}
// The role a hand-over records: which role, profile, provider, model and effort were picked, and at what level.
const roleFields = (role, l) => ({role: role.role, profile: role.profile ?? null, profileWhy: role.profileWhy ?? null, provider: role.provider, providerLevel: role.providerLevel, model: role.model, modelLevel: role.modelLevel, thinking: role.thinking, thinkingLevel: role.thinkingLevel, launcher: l.kind});
// Starts a worker for the hand in `folder`. A start the host refuses, or may have made, leaves no hand-over behind and reports the host's reason (sessions R2).
function launchWorker(id, folder, start) {
  try { return start(); } catch (e) {
    rmSync(folder, {recursive: true, force: true});
    if (e?.uncertain) throw refuse('launch-uncertain', 'stop', `the host may have started the worker: ${firstLine(e)}; look in Paseo for a session labelled govkit-hand=${id} before handing again.`, NOTHING_WRITTEN);
    throw refuse('launch-failed', 'stop', `the worker could not be started: ${firstLine(e)}.`, NOTHING_WRITTEN);
  }
}
// The change's workspace on `path`. On Paseo a session without one would be untitled, so no id stops the start with the host's reason.
function workspaceFor(l, repo, path, title) {
  const ws = ensureWorkspace(l, {repo: primaryTop(repo), path, title});
  if (l.kind === 'paseo' && !ws.id) throw new Error(`no workspace ${title} on ${path}: ${ws.why ?? 'no id'}`);
  return ws;
}
// Sets the one timed check and the watcher that wakes the handing session when the worker ends (sessions R3).
function attachWakeupAndWatcher(ctx, {repo, folder, record, expected, wait, looped, me, id, timerLabel}) {
  const l = ctx.launcher, file = join(folder, 'hand.json'), ops = operationsOf(l);
  let timer = null, firstAt = null;
  if (!looped && !wait && me && ops.wakeup === true) {
    firstAt = new Date(Date.now() + 2 * expected.minutes * MINUTE);
    timer = setWakeup(l, {session: me.id, first: firstAt, every: 10, within: 60, name: timerLabel, env: ctx.env, prompt: wakePrompt(id, record.plan)});
    if (timer.ok) { record.wakeups = timerRecord(timer); firstAt = timer.times[0]; } else record.wakeupWhy = timer.why;
  }
  if (!looped && !wait && me) {
    writeJson(file, record);
    if (ops.wait === true && ops.notify === true) { try { record.watcher = {ref: (ctx.startWatcher ?? startWatcher)({repo, id, env: ctx.env})}; } catch (e) { record.watcher = {why: firstLine(e)}; } }
    else record.watcher = {why: ops.wait?.cannot ?? ops.notify?.cannot ?? 'not asked for'};
  }
  writeJson(file, record);
  return {timer, firstAt};
}
export const hand = (...a) => inCommand(() => handRun(...a));
function handRun(ctx, {name, unit, questions, tasks, owner, freshReview, brief, profile, why: whyArg, wait = false, minutes, loop, direction, fresh = false, reopenTask = null, findingIds = null, findingTasks = null, autoStart = null}) {
  const {repo, kitRoot, env} = ctx, doc = load(kitRoot), l = ctx.launcher, t = targetOf(name, NOTHING_WRITTEN);
  const no = (code, why, cls = 'retry-safe') => refuse(code, cls, why, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN);
  if (!UNITS[unit]) throw no('no-such-unit', `"${unit}" is not a unit; the units are ${Object.keys(UNITS).join(', ')}.`);
  if ((direction !== undefined || fresh) && unit !== 'tasks') throw no('no-direction-here', '--direction and --fresh go with --unit tasks.');
  const looped = loop == null ? null : loopIdentity(loop);
  if (looped && unit !== 'tasks') throw no('bad-loop-hand', 'the loop dispatches a task and nothing else.');
  const dir = draftDir(repo, t);
  let started = readStart(dir), auto = null;
  if (unit === 'planning') {
    if (!l) throw noLauncher('no worker can be started');
    for (const {h} of hands(checkouts(repo))) if (isOut(h) && h.target === t.label) throw no('worker-out', `the worker ${h.id} (${h.unit}) is out for ${t.label}; planning is not handed on while it is. Check it: govkit next ${t.name}; or stop it: govkit hand stop ${h.id} --why "<reason>".`, 'stop');
    return handPlanningOn(ctx, {t, action: started?.target === t.label ? started.action : null, brief});
  }
  // A stale start (its action cannot hand the unit) is replaced only once no refusal is left, so a refused hand writes nothing.
  const deferred = started?.target === t.label && !UNITS[unit].includes(started.action) ? autoStart ?? targetAutoStart : null;
  if (started?.target !== t.label && autoStart) { auto = autoStart(ctx, t, UNITS[unit]); started = auto ? auto[0] : null; }
  if (started?.target !== t.label) { let next = null; try { next = nextOf(ctx, doc, t).action; } catch { /* none */ }
    throw no('not-started', `no action was started for ${t.label}; a unit is handed from inside a started action${next ? `; the next action is ${next}: run govkit start ${next} ${t.name}` : ` (govkit start <action> ${t.name})`}.`); }
  const action = UNITS[unit].includes(started.action) ? started.action : UNITS[unit][0];
  if (freshReview !== undefined) { if (unit !== 'plan-review') throw no('no-fresh-review-here', '--fresh-review goes with --unit plan-review.'); oneLine(freshReview, '--fresh-review'); }
  const due = unit === 'plan-review' ? planReviewDue(repo, t) : unit === 'delivery-review' ? deliveryReviewDue(repo, t) : null;
  if (unit === 'plan-review') {
    const ledger = ledgerAt(repo, t.name);
    if (due === 'owner') throw no('two-rounds', `${planStopOf(readAt(repo, 'HEAD', planLedger(t.name)) ?? '', planText(repo, t.name) ?? '')?.msg ?? 'This review still has blocking findings.'}\n\ngovkit advance ${t.name} --owner "<their words>"`, 'owner-action');
    const waiting = latestHandResult(repo, 'plan-review-', ledger) ?? unfiledPlanReview(repo, t.name, ledger);
    if (waiting) throw no('review-unfiled', `the plan review ${waiting.id} is back and not filed; run govkit advance ${t.name}`, 'stop');
    if (freshReview === undefined) {
      const openF = findingsOf(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').filter(f => f.status === 'open');
      if (openF.length) throw no('open-findings', `${openF.length} open finding(s) must be settled before advancing: ${openF.map(f => `${f.entry}.${f.n}`).join(', ')}. Settle each (govkit finding settle ${t.name} <entry>.<n> corrected|accepted|dropped --touches meaning|tasks|delivery --why "<one line>"), or send delivery review findings back: govkit advance ${t.name} --disposition <entry>.<n>=<task|review>. Settle a blocking finding you made smaller as accepted, so that the owner sees it.`, 'stop');
      if (due === null) throw no('review-in-context', "no plan review is due; pass --fresh-review with the owner's words if the owner asks for one");
    }
  }
  if (unit === 'delivery-review') {
    const dStop = deliveryStopOf(t, readAt(repo, 'HEAD', planLedger(t.name)) ?? '');
    if (dStop) throw no('two-rounds', `${dStop.msg}\n\nAsk the owner, then: govkit advance ${t.name} --owner "<their words>"`, 'owner-action');
    const revBase = due === 'accepted' ? hv(standingReviews(ledgerAt(repo, t.name)).at(-1) ?? {header: []}, 'base') : '';
    if (revBase && commitOf(repo, revBase) && reviewCovers(repo, t.name, revBase)) throw no('review-current', 'all stopping delivery findings were accepted with the owner\'s words on this code; no delivery review is due.', 'stop');
  }
  if (unit === 'plan-review' || unit === 'delivery-review') {
    const low = minimumProblems(repo, {name: t.name, plan: parsePlan(planText(repo, t.name) ?? '')});
    if (low.length) throw no('rating-below-minimum', low.join(' '));
    if (unit === 'plan-review') { const p = planCheckProblems(repo, t.name); if (p.length) throw no('plan-invalid', p.join('\n')); }
  }
  if (!l) throw noLauncher('no worker can be started');
  if (minutes !== undefined && !(Number(minutes) > 0)) throw no('bad-minutes', `--minutes takes a number of minutes above zero, not "${minutes}".`);
  if (brief !== undefined) throw no('no-brief-here', '--brief goes with --unit planning: it is the first message of the session the planning is handed on to.');
  if (profile !== undefined && unit !== 'research') throw no('no-profile-here', '--profile goes with --unit research.');
  const requestedProfile = unit === 'research' ? validateResearchProfile({profile, why: whyArg}) : null;
  const picked = questions === undefined ? undefined : numbersOf(questions);
  const release = takeLock(changeLockPath(repo, t.name), `the hand-overs of ${t.label}`);
  try {
    // One worker per unit at a time: one still out refuses this hand; one that ended without being taken in is recorded failed and closed.
    let mine = null;
    const myNumbers = () => { if (mine === null) { try { mine = researchInputs(dir, picked).numbers; } catch { mine = false; } } return mine; };
    const stale = [];
    for (const {d, h} of hands(checkouts(repo))) {
      if (!isOut(h) || h.target !== t.label) continue;
      if (unit === 'research' && h.unit === 'research' && h.numbers?.length && myNumbers() && !myNumbers().some(n => h.numbers.includes(n))) continue;
      const settle = operationsOf(l).wakeup === true ? `govkit next ${h.plan}` : `govkit hand wait ${h.id}`;
      const unitWords = h.unit === 'research' && h.numbers?.length ? `research, question${h.numbers.length > 1 ? 's' : ''} ${h.numbers.join(',')}` : h.unit;
      const s = workerState(l, h.ref);
      if (s.state === 'running' || s.state === 'unknown') throw no('worker-out', `the worker ${h.id} (${unitWords}) ${s.state === 'running' ? 'is still out' : `may still be out (${s.detail})`} for ${t.label}; ${operationsOf(l).wakeup === true ? 'check it' : 'wait for it'}: ${settle}.`, 'stop');
      if (existsSync(join(d, 'result.md'))) throw no('worker-out', `the worker ${h.id} (${unitWords}) for ${t.label} has ended; its result is waiting: run ${settle} first.`, 'stop');
      stale.push({d, h, s});
    }
    if (['tasks', 'delivery-review'].includes(unit)) checkReviewedPlan(repo, t, NOTHING_WRITTEN);
    if (unit === 'delivery-review') {
      const admitted = reviewReadiness(repo, t, {base: reviewBase(repo, t), held: started?.deliverCheck ?? null, kitRoot});
      if (!admitted.ready) throw no('check-not-ready', `no delivery reviewer can be handed yet: ${admitted.why}. Run ${admitted.state === 'none' ? `govkit deliver-check ${t.name}` : `govkit next ${t.name} --timed`}.`, 'stop');
      started = {...started, deliverCheck: admitted.dc};
    }
    const asked = looped ? [looped.task] : tasks === undefined ? undefined : numbersOf(tasks);
    const directed = direction === undefined ? null : directionOf(repo, t, asked, direction);
    const savedMap = unit === 'tasks' ? (findingTasks ?? savedFindingIds([...hands(checkouts(repo))].map(x => x.h), {plan: t.name, tasks: asked, reviewEntry: standingReviews(ledgerAt(repo, t.name)).at(-1)?.number ?? null})) : null;
    const savedIds = findingIds?.length ? findingIds : (savedMap ? Object.keys(savedMap) : null);
    const got = unit === 'research' ? researchInputs(dir, picked)
      : unit === 'tasks' ? taskInputs(repo, t, asked, kitRoot, directed, savedIds)
      : reviewInputs(repo, t, unit, started, freshReview !== undefined, due, kitRoot);
    const review = REVIEWS.includes(unit), baseline = () => {
      ensureExcluded(repo);
      try { return snapshotOf(repo); } catch (e) { throw no('no-baseline', `the state before the hand cannot be read, so the return could not be checked: ${firstLine(e)}.`, 'stop'); }
    };
    if (got.assignment) got.assignment.snapshot = baseline();
    const snapshot = review ? baseline() : null;
    const ratings = ratingWords(parsePlan(planAt(repo, 'HEAD', t.name) ?? '').ratings) ?? ratingsOf(repo, t.name);
    const gatesConfig = unit === 'tasks' ? loadGatesConfig(repo, {kitRoot}).config : null, instructions = unit === 'tasks' && Boolean(got.instructions);
    const taskProfile = unit === 'research' ? (requestedProfile ?? got.taskProfile ?? null) : looped ? {name: looped.profile, reason: `the loop's attempt ${looped.attempt} of run ${looped.run}`} : got.taskProfile ?? (instructions ? effectiveTaskProfile({profile: null, write: got.assignment.write, where: ''}, {ratings, gatesConfig}) : null);
    if (instructions && !isPlannerSlot(taskProfile?.name)) throw no('planner-tier-only', `task ${got.numbers.join(',')} writes only agent instructions: its Profile line must name a planner tier ("Profile: <low|medium|high>.planner: <reason>"), not ${taskProfile?.name ?? `the default ${DEFAULT_TASK_WORKER}`}.`, 'stop');
    const role = roleOf(ctx, UNIT_WORKFLOW[unit], {repo, plan: t.name, ratings, unit, taskProfile});
    let exception = null;
    if ((unit === 'tasks' || unit === 'research') && !instructions && exceedsWorkerCeiling(role, resolveProfiles({kitRoot, repo, env}), {unit})) {
      if (typeof owner === 'string' && owner.trim()) exception = owner.trim();
      else if (!approvalCoversLaunch(repo, t, unit, got.numbers, role)) throw no('ceiling-exceeded', `${modelAt(role.model, role.thinking, role.provider)} exceeds the worker ceiling (strong-executor): pass --owner "<their words>" for a single-hand exception or record an approval entry in ${planLedger(t.name)} for this exact task and model.`, 'stop');
    }
    placeGate(ctx, repo);
    if (unit === 'research' && requestedProfile) got.inputs = writeProfileToQuestions(dir, got.numbers, requestedProfile);
    for (const {d, h, s} of stale) { stopWatcherOf(h); writeJson(join(d, 'hand.json'), {...h, state: 'failed', why: `the worker ended (${s.state}) and was not waited for`, wakeups: clearWakeups(l, h).wakeups}); closeWorker({launcher: l, file: join(d, 'hand.json')}); }
    const named = ['plan-review', 'execute', 'delivery-review'].includes(action) ? standardsFor(planText(repo, t.name), unit === 'tasks' ? {tasks: got.numbers} : {}) : [];
    if (got.bounded && named.length) got.inputs.push({heading: 'Standards (not included)', body: named.map(n => `- \`govkit standard ${n}\``).join('\n')});
    if (deferred) auto = deferred(ctx, t, UNITS[unit]);
    const {id, folder} = makeHandDir(repo, unit);
    const stage = stageOf(repo, t), open = stage === 'open', primaryResearch = unit === 'research' && stage === 'intent';
    if (exception && open) recordException(ctx, t, {id, unit, action, numbers: got.numbers, role, owner: exception});
    if (directed) recordDirection(repo, t, directed, dir);
    // The baseline follows the ledger commits, so that they are not taken for the worker's edit.
    if (got.assignment && (directed || (exception && open))) got.assignment.snapshot = snapshotOf(repo);
    const head = headOf(repo);
    if (got.assignment) got.assignment.commit = head;
    const isCheck = REVIEWS.includes(unit) && due === 'check' && freshReview === undefined;
    const level = unit === 'plan-review' ? (isCheck ? 'check' : planLevel(planAt(repo, 'HEAD', t.name) ?? '')) : '';
    const header = {...(TEMPLATE[unit].id === 'plan-ledger' ? {plan: t.name} : {}), ...(level ? {level} : {}), ...(unit === 'research' && got.numbers?.length ? {answers: got.numbers.join(', '), ...(got.concerns ? {concerns: got.concerns} : {})} : {}), action, route: 'pending', date: today(), session: sessionOf(env), base: shortRefOf(repo, 'HEAD')};
    const tpl = TEMPLATE[unit], holds = unit === 'delivery-review' ? {...holdsOfDraft(repo, t), shape: shapeAgreed(planAt(repo, 'HEAD', t.name))} : holdsOfDraft(repo, t, DRAFT[unit]);
    const skeleton = (unit === 'tasks' ? got.numbers.map(n => newEntry(kitRoot, tpl.id, tpl.entry, {...header, task: n}, {holds})) : [newEntry(kitRoot, tpl.id, tpl.entry, header, {holds})])
      .map(e => (got.dc ? fillDelivery(e, got.dc) : e)).map(e => (unit === 'delivery-review' ? reviewForm(repo, t.name, e, {bounded: Boolean(got.bounded)}) : e).replace(/\n+$/, '')).join(SEP) + '\n';
    const ownRules = (() => { try { return projectRulesLines(readConfig(repo, defaultOrHead(repo)).actions?.[action]); } catch { return []; } })();
    if (ownRules.length) got.inputs.push({heading: "This project's own rules", body: ownRules.map(l => `- ${l}`).join('\n')});
    const {packetPath, prompt} = writePacket(ctx, doc, folder, {target: t.label, unit: `${unit}${got.numbers ? ` ${got.numbers.join(',')}` : ''}`, workIn: repo, inputs: got.inputs, skeleton, intro: got.intro,
      notes: [...(unit === 'tasks' ? ['Replace the words on each `outcome:` line with one of them: done, partly done or blocked. A task done again after a finding is `done`.', ''] : []), ...(got.bounded ? [`For a section the corrections do not touch, write \`unchanged since entry ${got.bounded}\`. Answer every section.${holds.shape ? ' Answer only the listed `## Shape` modules.' : ''}`, ''] : [])],
      tail: REVIEWS.includes(unit) ? ['Answer every section; each carries its instruction. Write the complete entry to the result file above and end your turn.', ''] : [],
      card: {standards: got.bounded ? [] : named, unit, given: unit === 'research' || (unit === 'plan-review' && !got.bounded) ? [] : ['research']}});
    const wsTitle = primaryResearch ? 'primary checkout' : t.name, logFile = join(folder, 'worker.log');
    const title = `${unit === 'tasks' ? `execution · tasks ${got.numbers.join(',')}` : unit === 'research' && got.numbers?.length ? `research ${got.numbers.join(',')}` : unit.replace('-', ' ')} · ${t.name}`;
    const me = ownSession(l, env), expected = expectedFrom({unit, given: minutes === undefined ? undefined : Number(minutes)});
    // A direction, delivery correction round, or confirmation goes back to the session that knows the work when it can; only the start of the worker differs.
    const base = unit === 'delivery-review' && isCheck ? hv(standingReviews(ledgerAt(repo, t.name)).at(-1) ?? {header: []}, 'base') : undefined;
    const isFixRound = unit === 'tasks' && Boolean(got.isFixRound), reopenTarget = !fresh ? (directed?.n ?? (isFixRound ? reopenTask ?? got.numbers[0] : null)) : null;
    const prior = reopenTarget != null || isCheck ? handToReopen([...hands(checkouts(repo))].map(x => x.h), {plan: t.name, unit, task: reopenTarget ?? undefined, role, base}) : null;
    const reopened = prior ? reopenSession(l, prior.ref, `${RESUMED[unit]} ${prompt}`, {env, ...ctx.reopen}) : null;
    // A resumed session stays in the workspace it was started in.
    let ws = {id: reopened?.ok ? prior.workspace ?? null : null};
    const s0 = reopened?.ok ? {ref: prior.ref} : launchWorker(id, folder, () => {
      if (!primaryResearch) ws = workspaceFor(l, repo, repo, wsTitle);
      return startWorker(l, {child: !!me, workspace: ws.id, cwd: primaryResearch ? primaryTop(repo) : repo, primaryResearch, title, provider: role.provider, model: role.model, thinking: role.thinking, labels: {'govkit-plan': t.name, 'govkit-unit': unit, 'govkit-hand': id}, prompt, logFile, job: review ? 'review' : 'work', pushOff: writePushOff(repo, folder), env});
    });
    if (primaryResearch) ws.id = s0.workspace ?? null;
    const who = reopened?.ok ? prior : role;
    const record = {id, unit, action, target: t.label, plan: t.name, numbers: got.numbers, head, ...(level ? {level} : {}), assignment: got.assignment ?? null, ...(savedIds?.length ? {findingIds: savedIds, ...(savedMap ? {findingTasks: savedMap} : {}), reviewEntry: got.reviewEntry} : {}), ...(review ? {snapshot} : {}), ...(looped ? {owner: LOOP_OWNER, loop: {run: looped.run, task: looped.task, attempt: looped.attempt, profile: looped.profile}} : {}), ...roleFields(who, l), started: new Date().toISOString(), logFile, expected: {minutes: expected.minutes, source: expected.source}, ref: s0.ref, workspace: ws.id ?? null, state: 'running', session: me?.id ?? null, ...(reopened?.ok ? {resumedFrom: prior.id} : {})};
    const {timer, firstAt} = attachWakeupAndWatcher(ctx, {repo, folder, record, expected, wait, looped, me, id, timerLabel: timerName(record)});
    const noticeSet = typeof record.watcher?.ref === 'string', timerSet = timer?.ok === true;
    const common = [...(auto?.[1] ? [auto[1]] : []), `handed: ${id}`, `worker: ${title}`, `session: ${s0.ref}`, `workspace: ${ws.id ? `${wsTitle} (${ws.id})` : `none (${ws.why ?? 'not made'})`}`, ...(s0.detachFailed ? [`not detached: the session is a subagent of this one (${s0.detachFailed})`] : []), modelLine(who), accessLine(who.provider, review ? 'review' : 'work'), ...(reopened ? [reopened.ok ? `resumed: the session of ${prior.id}` : `not reopened: ${prior.ref}: ${reopened.why}; a fresh ${unit === 'tasks' ? 'worker' : 'reviewer'} was started`] : []), `packet: ${shownPath(ctx, packetPath)}`, ...(looped ? [`loop: run ${looped.run}, task ${looped.task}, attempt ${looped.attempt} (${looped.profile}); the result returns to the loop, not to a planner`] : [])];
    if (!wait && (noticeSet || timerSet)) {
      return {output: [...common, `expected: ${expected.minutes} minutes (${expectedWords(unit, expected)})`, noticeSet ? 'watcher: started' : `watcher: not started (${record.watcher?.why ?? 'not asked for'})`, timerSet ? `first check: ${clockOf(firstAt, 'UTC')} UTC (twice the expected time), then every 10 minutes; the one timer: ${timerName(record)} (${timer.ids[0]})` : `no wake-up set (${record.wakeupWhy ?? operationsOf(l).wakeup?.cannot ?? 'not asked for'})`, `The worker is out: tell the owner its name and the expected time above, and end this turn now. Do not run govkit hand wait: ${noticeSet ? 'the host tells this session when the worker ends' : 'this session is woken at the first check'} (see govkit rule workers).`].join('\n') + '\n', id};
    }
    const why = wait ? null : me ? `no watcher or wake-up could be set (${[record.watcher?.why, record.wakeupWhy].filter(Boolean).join('; ') || 'this host cannot'})` : l.kind !== 'paseo' ? `${operationsOf(l).wakeup.cannot}, so the wait is done in this command` : 'this call is not inside a session, so there is no session to tell or wake';
    return {output: [...common, ...(why ? [`waiting: ${why}`] : []), `Then: govkit hand wait ${id}`].join('\n') + '\n', id};
  } finally { release(); }
}
export function handStandaloneResearch(ctx, {questionRaw, summary, wait = false, timeout = 540, concerns = 'research'} = {}) {
  const {repo, kitRoot, env} = ctx, l = ctx.launcher;
  if (!l) throw noLauncher('no worker can be started');
  const doc = load(kitRoot), top = primaryTop(repo);
  let taskProfile; try { taskProfile = researchProfileOf(questionRaw); } catch (e) { throw refuse('bad-profile', 'retry-safe', firstLine(e), NOTHING_WRITTEN); }
  const role = roleOf(ctx, UNIT_WORKFLOW.research, {repo: top, unit: 'research', taskProfile});
  placeGate(ctx, top);
  const {id, folder} = makeHandDir(top, 'research'), logFile = join(folder, 'worker.log');
  writeFileSync(join(folder, 'question.md'), questionRaw);
  const skeleton = newEntry(kitRoot, 'research', 'report', {answers: '1', action: 'standalone', route: 'pending', date: today(), session: sessionOf(env), base: shortRef(top, defaultOrHead(top)), concerns}).replace(/\n+$/, '') + '\n';
  const {packetPath, prompt} = writePacket(ctx, doc, folder, {target: 'standalone research', unit: 'research', workIn: top, inputs: [{heading: 'Question 1', body: fence(questionRaw).join('\n')}], skeleton});
  const title = `research · standalone${summary ? ` · ${summary}` : ''}`, me = ownSession(l, env), expected = {minutes: STARTING_MINUTES.research, source: 'starting figure'};
  const s0 = launchWorker(id, folder, () => startWorker(l, {child: !!me, workspace: null, cwd: top, primaryResearch: true, title, provider: role.provider, model: role.model, thinking: role.thinking, labels: {'govkit-plan': 'standalone', 'govkit-unit': 'research', 'govkit-hand': id}, prompt, logFile, job: 'work', pushOff: writePushOff(top, folder), env}));
  const record = {id, standalone: true, unit: 'research', action: 'standalone', target: 'standalone research', plan: null, numbers: [1], head: headOf(top), assignment: null, concerns, ...roleFields(role, l), started: new Date().toISOString(), logFile, expected, ref: s0.ref, workspace: s0.workspace ?? null, state: 'running', session: me?.id ?? null};
  attachWakeupAndWatcher(ctx, {repo: top, folder, record, expected, wait, looped: false, me, id, timerLabel: 'check · research · standalone'});
  const output = [`handed: ${id}`, `worker: ${title}`, `session: ${s0.ref}`, `model: ${role.model} · ${role.thinking}`, accessLine(role.provider, 'work'), `expected: ${expected.minutes} minutes (${expectedWords('research', expected)})`, `packet: ${shownPath(ctx, packetPath)}`, ...(me && !wait ? [typeof record.watcher?.ref === 'string' ? 'watcher: started' : `watcher: not started (${record.watcher?.why ?? 'not asked for'})`] : [])].join('\n') + '\n';
  if (!wait) return {output, id, state: 'running'};
  const {s, ended} = pollWorker(ctx, s0.ref, timeout);
  if (!ended) return {output: output + `${id}: still running after ${timeout} s (session ${s0.ref})\n`, id, state: 'running'};
  const taken = takeIn(ctx, {repo: top, folder, file: join(folder, 'hand.json'), id, s});
  return {output: output + taken.output, id, state: taken.state, committedEntries: taken.committedEntries};
}
function handPlanningOn(ctx, {t, action, brief}) {
  const {repo, env} = ctx, l = ctx.launcher;
  if (brief === undefined) throw refuse('no-brief', 'retry-safe', 'planning is handed on with a brief: give --brief <file>.', NOTHING_WRITTEN);
  let text; try { text = readFileSync(brief, 'utf8'); } catch (e) { throw refuse('no-brief', 'retry-safe', `the brief ${brief} cannot be read: ${firstLine(e)}.`, NOTHING_WRITTEN); }
  if (!text.trim()) throw refuse('no-brief', 'retry-safe', `the brief ${brief} is empty.`, NOTHING_WRITTEN);
  const role = roleOf(ctx, UNIT_WORKFLOW.planning, {repo, plan: t.name, ratings: ratingWords(parsePlan(planAt(repo, 'HEAD', t.name) ?? '').ratings) ?? ratingsOf(repo, t.name)});
  placeGate(ctx, repo);
  // Paseo can move neither a session nor its workspace, so before approval the planner starts in the folder the worktree will take.
  const stage = stageOf(repo, t), seat = l.kind === 'paseo' && stage === 'intent' ? ensureChangeFolder(repo, t.name) : null, cwd = seat?.dir ?? repo;
  const top = primaryTop(repo), prompt = seat ? `This folder is empty until the Intent is approved. Until then run the kit as \`${top}/bin/govkit\` and read the project's files in \`${top}\`.\n\n${text}` : text;
  const {id, folder} = makeHandDir(repo, 'planning'), me = ownSession(l, env), handedBy = me?.id ?? sessionOf(env ?? {});
  let ws = {id: null}, place = null, s0;
  try {
    s0 = launchWorker(id, folder, () => {
      if (stage !== 'intent') place = ensurePlaceToken(repo);
      ws = workspaceFor(l, repo, cwd, t.name);
      return startWorker(l, {child: !!me, workspace: ws.id, cwd, title: `planning · ${t.name}`, provider: role.provider, model: role.model, thinking: role.thinking, labels: {'govkit-plan': t.name, 'govkit-unit': 'planning', 'govkit-hand': id}, prompt, logFile: join(folder, 'worker.log'), env});
    });
  } catch (e) {
    // A session that may have started keeps its folder.
    if (seat?.made && !e.message.startsWith('launch-uncertain ')) try { rmdirSync(seat.dir); } catch { /* not empty, or gone */ }
    throw e;
  }
  writeJson(join(folder, 'hand.json'), {id, unit: 'planning', place, action, target: t.label, plan: t.name, head: headOf(repo), ...roleFields(role, l), ref: s0.ref, workspace: ws.id ?? null, folder: cwd, state: 'handed-on', started: new Date().toISOString(), logFile: join(folder, 'worker.log'), handedBy});
  releaseContinuation(ctx, t.name);
  return {output: [`handed planning on: ${id}`, `session: ${s0.ref}`, `workspace: ${ws.id ? `${t.name} (${ws.id})` : `none (${ws.why ?? 'not made'})`}`, ...(s0.detachFailed ? [`not detached: the session is a subagent of this one (${s0.detachFailed})`] : []), modelLine(role), `Not waited for: the new session owns this change from here, and runs govkit next ${t.name} itself.`].join('\n') + '\n', id};
}
// The planner this session handed the change to, while it is there: {id, title, ref, workspace, folder}, or null.
export function plannerHolds(ctx, name) {
  try {
    if (typeof name !== 'string' || !NAME.test(name) || !ctx.repo) return null;
    const l = ctx.launcher, env = ctx.env ?? {}, me = ownSession(l, env)?.id ?? sessionOf(env);
    if (!me || me === 'unknown') return null;
    for (const {top: dir, h} of hands(new Set([changeFolderOf(ctx.repo, {name}), primaryTop(ctx.repo)]))) {
      if (h?.unit === 'planning' && h.state === 'handed-on' && h.plan === name && h.handedBy === me && h.ref !== me && sessionThere(l, h.ref))
        return {id: h.id, title: h.title ?? `planning · ${name}`, ref: h.ref, workspace: h.workspace ?? null, folder: h.folder ?? dir};
    }
  } catch { /* not there */ }
  return null;
}
export function refuseWhilePlanner(ctx, name) {
  const p = plannerHolds(ctx, name);
  if (p) throw refuse('planner-holds', 'stop', `${name} is owned by its planner ${p.title} (session ${p.ref}); this session writes nothing more for it. Talk to the planner in the workspace ${name}${p.workspace ? ` (${p.workspace})` : ''}, folder ${p.folder}.`, NOTHING_WRITTEN);
}
