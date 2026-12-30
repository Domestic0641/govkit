// Worker dispatch: hand a unit to a worker (planning, research, tasks and reviews) and hand a change on to a planner.
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, rmdirSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {renderCard} from './render.mjs';
import {newEntry, parseLedger, serializeLedger, appendEntry, validateEntry, SEP} from './records.mjs';
import {readResearch} from './store.mjs';
import {git, inCommand, readAt, commitOf, changeAt, planAt} from './git-store.mjs';
import {HAND, NAME, CHANGE_PREFIX, changeFile, planLedger, worktreeDir} from './paths.mjs';
import {parsePlan, planLevel} from './plan.mjs';
import {levelText, deliveryCriteriaBlock, today, sessionOf, primaryTop, planText, standardsFor, defaultOrHead, shortRef, worktreeOf, changedFilesLines} from './inputs.mjs';
import {UNIT_WORKFLOW, ratingsOf, ratingWords, resolveProfiles} from './models.mjs';
import {modelAt} from './models-core.mjs';
import {resolveRole, hasModel, ensureWorkspace, startWorker, workerState, ownSession, operationsOf, setWakeup, sessionThere, writePushOff} from './launch.mjs';
import {accessLine, REVIEW_ACCESS_RULE} from './launch-core.mjs';
import {reopenSession} from './turns.mjs';
import {fillDelivery, snapshotOf, reviewReadiness, checkCurrent, reviewCovers, reviewBase, pendingTaskList, draftEvidence} from './deliver.mjs';
import {deliveryStopOf, planStopOf} from './advance-core.mjs';
import {standingReviews} from './deliver-core.mjs';
import {loadGatesConfig} from './gates-config.mjs';
import {planCheckProblems} from './gate-snapshot.mjs';
import {readConfig} from './config.mjs';
import {projectRulesLines} from './reasons-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {sha256, targetOf, checkout, draftDir, readStart, stageOf, ensureExcluded, shownPath, autoStart as targetAutoStart} from './target.mjs';
import {hv, isIntentYes, firstLine, setHeader} from './target-core.mjs';
import {checkReviewedPlan, planUnapproved, planReviewDue, deliveryReviewDue, holdsOfDraft, ledgerAt} from './plan-state.mjs';
import {nextOf} from './gate-snapshot.mjs';
import {shapeAgreed} from './shape-core.mjs';
import {findingsOf} from './finding.mjs';
import {reviewForm} from './shape.mjs';
import {ensureChangeFolder, ensurePlaceToken, releaseContinuation} from './place-state.mjs';
import {placeGate} from './isolation.mjs';
import {startWatcher} from './watch.mjs';
import {TEMPLATE, DRAFT, REVIEWS, fence, normalResult, sizeOf, numbersOf, researchPacket, tasksPacket, isLoopHand, STARTING_MINUTES, expectedFrom, expectedWords, taskBlockOf, validateExceptionLaunch, writeResearchProfile, researchProfileOf, handToReopen, savedFindingIds, RESUMED, directedEntry, findingLinesOf} from './hand-core.mjs';
import {MINUTE, writeJson, readText, stamp, hands, checkouts, noLauncher, takeLock, changeLockPath, timerName, timerRecord, wakePrompt, clockOf} from './hand-store.mjs';
import {pollWorker, takeIn, closeWorker, stopWatcherOf, clearWakeups, unfiledPlanReview, latestHandResult} from './hand-takein.mjs';
import {UNITS, validateHandUnit, validateFreshReview, validateDispatchFlags, planReviewGuard, deliveryReviewGuard, checkPlanningConflict, classifyActiveHand, selectTaskProfile, checkLaunchCeiling, dirtyReviewFiles, reviewMode, decideStart, reviewPacket, roleFields, modelLine, buildHandRecord, buildHandOutput, workerTitleFor, pickReopenTarget, earlierReviewsOf, dispatchNotesAndTail, dispatchHeader} from './hand-lifecycle-core.mjs';
export {normalResult, isLoopHand};
const headOf = repo => commitOf(repo, 'HEAD');
const shortRefOf = (repo, at) => git(repo, ['rev-parse', '--short', at], {soft: true})?.trim() || String(at).slice(0, 9);
const changeFolderOf = (repo, t) => worktreeOf(repo, CHANGE_PREFIX + t.name) ?? join(primaryTop(repo), worktreeDir(t.name));
const noSuchModelWhy = role => {
  const mf = role.modelSource ?? role.modelLevel ?? 'unknown source', pf = role.providerSource ?? role.providerLevel ?? null;
  return `the host does not offer the model ${role.model} on provider ${role.provider} (role ${role.role}${role.profile ? `, profile ${role.profile}` : ''}), from ${mf}${pf && pf !== mf ? ` (provider from ${pf})` : ''}`;
};
const trustedProjectConfig = repo => { try { return readConfig(repo, defaultOrHead(repo)); } catch (e) { throw refuse('bad-project-config', 'stop', `${firstLine(e)}.`, NOTHING_WRITTEN); } };
// The role a hand picked, refused when the model choice cannot be used or the host does not offer the model.
function roleOf(ctx, workflow, opts) {
  let role; try { role = resolveRole(ctx.kitRoot, workflow, {env: ctx.env, ...opts}); } catch (e) { throw refuse('bad-model-choice', 'stop', `a model choice cannot be used: ${firstLine(e)}.`, NOTHING_WRITTEN); }
  if (hasModel(ctx.launcher, role) === false) throw refuse('no-such-model', 'stop', `${noSuchModelWhy(role)}.`, NOTHING_WRITTEN);
  return role;
}
function makeHandDir(repo, prefix) {
  ensureExcluded(repo); mkdirSync(join(repo, HAND), {recursive: true});
  let id = `${prefix}-${stamp()}`, folder = join(repo, HAND, id);
  for (let k = 2; ; k++) { try { mkdirSync(folder); return {id, folder}; } catch (e) { if (e.code !== 'EEXIST') throw e; } id = `${prefix}-${stamp()}-${k}`; folder = join(repo, HAND, id); }
}
export {tasksPacket};
const researchInputs = (dir, questions) => researchPacket({dir, text: readText(join(dir, 'research.question.md')), questions, file: 'research.question.md'});
function taskInputs(repo, t, tasks, kitRoot, directed = null, findingIds = null, projectConfig = {}) {
  const text = planAt(repo, 'HEAD', t.name) ?? '', plan = parsePlan(text), ledgerText = readAt(repo, 'HEAD', planLedger(t.name)) ?? '';
  const drafted = [...draftEvidence(repo, t.name), ...(directed ? parseLedger(directed.entry).entries : [])], pending = pendingTaskList(repo, t.name, ledgerText, {extra: drafted, plan: text});
  return tasksPacket({text, plan, tasks, drafted, commit: git(repo, ['rev-parse', 'HEAD']).trim(), ledgerText, gatesConfig: loadGatesConfig(repo, {kitRoot}).config, pendingCount: pending.length, reopenedTasks: (tasks ?? []).filter(n => !pending.some(x => x.n === n)), freshWarmTasks: [], quickCheck: projectConfig.check?.quick ?? null, findingIds});
}
function entryCommit(repo, name, number) {
  const path = planLedger(name);
  for (const h of (git(repo, ['log', '--reverse', '--format=%H', 'HEAD', '--', path]) ?? '').split('\n').filter(Boolean)) try { if (parseLedger(readAt(repo, h, path) ?? '').entries.some(e => e.number === number)) return h; } catch { /* skip */ }
  return null;
}
const planApproval = ledger => [...ledger].reverse().find(e => hv(e, 'kind') === 'approval' && !isIntentYes(e));
function citedResearchFor(repo, plan) {
  const cited = [...new Set(plan.research.cited)], found = new Map(readResearch(repo, cited).map(x => [x.n, x.text]));
  return cited.map(n => { let entry = null; try { entry = parseLedger(found.get(n) ?? '').entries[0] ?? null; } catch { /* missing */ } return {n, entry}; });
}
function deliveryReviewData(repo, t, plan, text, started, again) {
  const held = started?.deliverCheck, dc = held && checkCurrent(repo, {name: t.name, base: reviewBase(repo, t), dc: held}) ? held : null;
  const files = changedFilesLines(repo, t.name, text);
  if (again) return {criteria: deliveryCriteriaBlock(plan, t.name), dc, files, range: null, diffStat: ''};
  const base = reviewBase(repo, t), range = base ? `${shortRefOf(repo, base)}..${shortRefOf(repo, 'HEAD')}` : null;
  return {criteria: deliveryCriteriaBlock(plan, t.name), dc, files, range, diffStat: range ? git(repo, ['diff', '--stat', range]).trimEnd() : ''};
}
const readCard = (kitRoot, name) => readFileSync(join(kitRoot, 'cards', `${name}.md`), 'utf8').replace(/^[\s\S]*?(?=\*\*Goal:\*\*)/, '').trimEnd();
const readWhatBlocks = kitRoot => readFileSync(join(kitRoot, 'rules', 'findings.md'), 'utf8').split(/^## What blocks\s*$/m)[1]?.split(/^## /m)[0]?.trim() ?? '';
const reviewDiffs = (repo, unit, rel, from, again) => !again ? {sinceDiff: '', recordsDiff: ''} : {sinceDiff: git(repo, unit === 'plan-review' ? ['diff', from, 'HEAD', '--', rel] : ['diff', from, 'HEAD', '--', '.', `:(exclude)plans/${rel.split('/')[1]}`]).trimEnd(), recordsDiff: unit === 'delivery-review' ? git(repo, ['diff', from, 'HEAD', '--', rel]).trimEnd() : ''};
function reviewInputs(repo, t, unit, started, forcedFresh = false, due = null, kitRoot) {
  const dirty = dirtyReviewFiles(git(repo, ['status', '--porcelain']), unit, t.name);
  if (dirty.length) throw refuse('dirty-worktree', 'stop', `a review reads the commit, and the worktree has changes: ${dirty.slice(0, 5).join(', ')}${dirty.length > 5 ? ', …' : ''}; put them back or commit them first.`, NOTHING_WRITTEN);
  const art = changeAt(repo, 'HEAD', t.name), text = art?.text ?? '', plan = parsePlan(text), rel = art?.path ?? changeFile(t.name), ledger = ledgerAt(repo, t.name);
  const earlier = earlierReviewsOf(unit, unit === 'delivery-review' ? standingReviews(ledger) : ledger);
  const last = earlier.at(-1), from = last ? hv(last, 'base') : '', known = !!last && commitOf(repo, from) !== null;
  const {again} = reviewMode({unit, due, forcedFresh, known}), isPR = unit === 'plan-review';
  const refAt = h => (h ? shortRefOf(repo, h) : null), ap = isPR ? planApproval(ledger) : null;
  const dd = unit === 'delivery-review' ? deliveryReviewData(repo, t, plan, text, started, again) : {};
  return reviewPacket({unit, repo, rel, planName: t.name, text, plan, earlier, last, fromRef: again ? shortRefOf(repo, from) : '', headRef: shortRefOf(repo, 'HEAD'), earlierCommitRef: refAt(again ? entryCommit(repo, t.name, last.number) : null), known, due, forcedFresh, unapproved: isPR && planUnapproved(repo, t), approval: ap, approvalCommit: refAt(ap ? entryCommit(repo, t.name, ap.number) : null), cardText: readCard(kitRoot, unit), whatBlocks: readWhatBlocks(kitRoot), levelTextStr: isPR ? levelText(plan, unit) : '', citedResearch: isPR && !again ? citedResearchFor(repo, plan) : [], evidence: ledger.filter(e => hv(e, 'kind') === 'evidence'), ...reviewDiffs(repo, unit, rel, from, again), ...dd});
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
  git(repo, ['add', '-f', planLedger(t.name)]); git(repo, ['commit', '-m', `plan-ledger: single-hand exception for ${id}`, '--', planLedger(t.name)]);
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
  git(repo, ['add', '-f', path]); git(repo, ['commit', '-m', `plan-ledger: direction for task ${n} (plan ${t.name})`, '--', path]);
  const draft = join(dir, DRAFT.tasks), text = readText(draft);
  if (text === null) return;
  const l = parseLedger(text), rest = l.entries.filter(e => Number(hv(e, 'task')) !== n);
  if (!rest.length) rmSync(draft); else if (rest.length < l.entries.length) writeFileSync(draft, serializeLedger({...l, entries: rest}).replace(/\n*$/, '\n'));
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
  const head = ['# Inputs', '', ...(intro ? [intro, ''] : []), `- Target: ${target}`, `- Unit: ${unit}`, `- Work in: ${workIn}`, '- Commit nothing in the change worktree.', ...(REVIEWS.includes(unit) ? [REVIEW_ACCESS_RULE] : []), `- Write your result to: ${resultPath}`, '- The entry to fill is the last section of this packet, "Result to fill".', '', 'The result is the entry (or entries) in that section, filled in. Keep every header line as given; fill `summary` and the lines after `base`. The command writes `authority`.', '', '## The unit', '', ...inputs.flatMap(x => [`### ${x.heading}`, '', x.body, '']), ''].join('\n');
  const result = ['## Result to fill', '', 'The result file is plain text that begins with the line "entry:"; do not put it in a code fence.', '', ...notes, ...fence(skeleton), '', ...tail].join('\n');
  const packetPath = join(folder, 'packet.md'), packet = renderCard(doc, 'worker', ctx.kitRoot, {whole: true, only: [], standards: [], given: [], ...card}).replace('<!-- slot: inputs -->', () => head.replace(/\n+$/, '\n')).replace(/\n*$/, '\n\n') + result;
  writeFileSync(packetPath, packet);
  return {packetPath, prompt: `Read the file ${packetPath} in full and do exactly what it says. Commit nothing in the change worktree. ${sizeOf(packet)} When you are done, write the result file it names and reply with one line.`};
}
function launchWorker(id, folder, start) {
  try { return start(); } catch (e) {
    rmSync(folder, {recursive: true, force: true});
    if (e?.uncertain) throw refuse('launch-uncertain', 'stop', `the host may have started the worker: ${firstLine(e)}; look in Paseo for a session labelled govkit-hand=${id} before handing again.`, NOTHING_WRITTEN);
    throw refuse('launch-failed', 'stop', `the worker could not be started: ${firstLine(e)}.`, NOTHING_WRITTEN);
  }
}
const workspaceFor = (l, repo, path, title) => { const ws = ensureWorkspace(l, {repo: primaryTop(repo), path, title}); if (l.kind === 'paseo' && !ws.id) throw new Error(`no workspace ${title} on ${path}: ${ws.why ?? 'no id'}`); return ws; };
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
function checkPlanReview(repo, t, due, freshReview) {
  const ledger = ledgerAt(repo, t.name), text = readAt(repo, 'HEAD', planLedger(t.name)) ?? '';
  planReviewGuard({due, freshReview, planStop: planStopOf(text, planText(repo, t.name) ?? ''), waiting: latestHandResult(repo, 'plan-review-', ledger) ?? unfiledPlanReview(repo, t.name, ledger), openFindings: findingsOf(text).filter(f => f.status === 'open'), planName: t.name});
  const p = planCheckProblems(repo, t.name); if (p.length) throw refuse('plan-invalid', 'retry-safe', p.join('\n'), NOTHING_WRITTEN);
}
function checkDeliveryReview(repo, t, due) {
  const revBase = due === 'accepted' ? hv(standingReviews(ledgerAt(repo, t.name)).at(-1) ?? {header: []}, 'base') : '';
  deliveryReviewGuard({deliveryStop: deliveryStopOf(t, readAt(repo, 'HEAD', planLedger(t.name)) ?? ''), revCovers: Boolean(revBase && commitOf(repo, revBase) && reviewCovers(repo, t.name, revBase)), planName: t.name});
}
const checkReviewGuards = (repo, t, unit, due, freshReview) => unit === 'plan-review' ? checkPlanReview(repo, t, due, freshReview) : unit === 'delivery-review' ? checkDeliveryReview(repo, t, due) : undefined;
function scanActiveHands(repo, l, t, unit, picked, dir) {
  let mine = null;
  const myNumbers = () => { if (mine === null) { try { mine = researchInputs(dir, picked).numbers; } catch { mine = false; } } return mine; };
  const stale = [], hasWakeup = operationsOf(l).wakeup === true;
  for (const {d, h} of hands(checkouts(repo))) {
    const nums = h?.unit === 'research' ? myNumbers() : null;
    if (classifyActiveHand({h, unit, targetLabel: t.label, myNumbers: nums, state: null, hasWakeup}).kind === 'ignore') continue;
    const s = workerState(l, h.ref);
    const hit = classifyActiveHand({h, unit, targetLabel: t.label, myNumbers: nums, state: s.state, detail: s.detail, hasResult: existsSync(join(d, 'result.md')), hasWakeup});
    if (hit.kind === 'conflict') throw refuse(hit.code, hit.cls, hit.why, NOTHING_WRITTEN);
    if (hit.kind === 'stale') stale.push({d, h, s});
  }
  return stale;
}
function buildTaskSkeleton(ctx, t, unit, action, got, isCheck, holds) {
  const tpl = TEMPLATE[unit], {repo, kitRoot, env} = ctx;
  const level = unit === 'plan-review' ? (isCheck ? 'check' : planLevel(planAt(repo, 'HEAD', t.name) ?? '')) : '';
  const header = dispatchHeader({isPlanLedger: tpl.id === 'plan-ledger', planName: t.name, level, unit, numbers: got.numbers, concerns: got.concerns, action, date: today(), session: sessionOf(env), base: shortRefOf(repo, 'HEAD')});
  const list = unit === 'tasks' ? got.numbers.map(n => newEntry(kitRoot, tpl.id, tpl.entry, {...header, task: n}, {holds})) : [newEntry(kitRoot, tpl.id, tpl.entry, header, {holds})];
  return {level, skeleton: list.map(e => (got.dc ? fillDelivery(e, got.dc) : e)).map(e => (unit === 'delivery-review' ? reviewForm(repo, t.name, e, {bounded: Boolean(got.bounded)}) : e).replace(/\n+$/, '')).join(SEP) + '\n'};
}
const readBaseline = repo => { ensureExcluded(repo); try { return snapshotOf(repo); } catch (e) { throw refuse('no-baseline', 'stop', `the state before the hand cannot be read, so the return could not be checked: ${firstLine(e)}.`, NOTHING_WRITTEN); } };
const cleanupStale = (l, stale) => { for (const {d, h, s} of stale) { stopWatcherOf(h); writeJson(join(d, 'hand.json'), {...h, state: 'failed', why: `the worker ended (${s.state}) and was not waited for`, wakeups: clearWakeups(l, h).wakeups}); closeWorker({launcher: l, file: join(d, 'hand.json')}); } };
function notStartedWhy(ctx, doc, t) {
  let next = null; try { next = nextOf(ctx, t).action; } catch { /* none */ }
  return `no action was started for ${t.label}; a unit is handed from inside a started action${next ? `; the next action is ${next}: run govkit start ${next} ${t.name}` : ` (govkit start <action> ${t.name})`}.`;
}
// A stale start is replaced only once no refusal is left, so a refused hand writes nothing.
function resolveStarted(ctx, doc, t, unit, dir, autoStart) {
  const raw = readStart(dir), allowed = UNITS[unit], autoResult = raw?.target !== t.label && autoStart ? autoStart(ctx, t, allowed) : null;
  const d = decideStart({raw, targetLabel: t.label, allowed, autoResult});
  if (d.missing) throw refuse('not-started', 'retry-safe', notStartedWhy(ctx, doc, t), NOTHING_WRITTEN);
  return {started: d.started, autoNotice: d.autoNotice, deferred: d.deferred ? autoStart ?? targetAutoStart : null, action: d.action};
}
function dispatchPacket(ctx, doc, t, folder, {unit, action, got, isCheck, projectConfig, named}) {
  const {repo} = ctx, holds = unit === 'delivery-review' ? {...holdsOfDraft(repo, t), shape: shapeAgreed(planAt(repo, 'HEAD', t.name))} : holdsOfDraft(repo, t, DRAFT[unit]);
  const {level, skeleton} = buildTaskSkeleton(ctx, t, unit, action, got, isCheck, holds), ownRules = projectRulesLines(projectConfig.actions?.[action]);
  if (ownRules.length) got.inputs.push({heading: "This project's own rules", body: ownRules.map(l => `- ${l}`).join('\n')});
  return {level, ...writePacket(ctx, doc, folder, {target: t.label, unit: `${unit}${got.numbers ? ` ${got.numbers.join(',')}` : ''}`, workIn: repo, inputs: got.inputs, skeleton, intro: got.intro, ...dispatchNotesAndTail({unit, bounded: got.bounded, hasShape: Boolean(holds?.shape), named})})};
}
const startFreshWorker = (l, repo, t, a, onWs) => launchWorker(a.id, a.folder, () => {
  const ws = a.primaryResearch ? {id: null} : workspaceFor(l, repo, repo, a.wsTitle); onWs(ws);
  return startWorker(l, {child: !!a.me, workspace: ws.id, cwd: a.primaryResearch ? primaryTop(repo) : repo, primaryResearch: a.primaryResearch, title: workerTitleFor(a.unit, a.got, t.name), provider: a.role.provider, model: a.role.model, thinking: a.role.thinking, labels: {'govkit-plan': t.name, 'govkit-unit': a.unit, 'govkit-hand': a.id}, prompt: a.prompt, logFile: a.logFile, job: a.review ? 'review' : 'work', pushOff: writePushOff(repo, a.folder), env: a.env});
});
const findPriorHand = (repo, t, a) => {
  const base = a.unit === 'delivery-review' && a.isCheck ? hv(standingReviews(ledgerAt(repo, t.name)).at(-1) ?? {header: []}, 'base') : undefined;
  const target = pickReopenTarget({...a, isFixRound: Boolean(a.got.isFixRound), numbers: a.got.numbers});
  return target != null || a.isCheck ? handToReopen([...hands(checkouts(repo))].map(x => x.h), {plan: t.name, unit: a.unit, task: target ?? undefined, role: a.role, base}) : null;
};
const askedTasksOf = (looped, tasks) => (looped ? [looped.task] : tasks === undefined ? undefined : numbersOf(tasks));
function launchOrReopen(ctx, t, a) {
  const {repo, env} = ctx, l = ctx.launcher, prior = findPriorHand(repo, t, a);
  const reopened = prior ? reopenSession(l, prior.ref, `${RESUMED[a.unit]} ${a.prompt}`, {env, ...ctx.reopen}) : null, ok = Boolean(reopened?.ok);
  let ws = {id: ok ? prior.workspace ?? null : null};
  const s0 = ok ? {ref: prior.ref} : startFreshWorker(l, repo, t, {...a, env}, w => { ws = w; });
  return {prior, reopened, ws: a.primaryResearch ? {id: s0.workspace ?? null} : ws, s0, who: ok ? prior : a.role};
}
function ensureDeliveryReady(repo, t, started, kitRoot) {
  const admitted = reviewReadiness(repo, t, {base: reviewBase(repo, t), held: started?.deliverCheck ?? null, kitRoot});
  if (!admitted.ready) throw refuse('check-not-ready', 'stop', `no delivery reviewer can be handed yet: ${admitted.why}. Run ${admitted.state === 'none' ? `govkit deliver-check ${t.name}` : `govkit next ${t.name} --timed`}.`, NOTHING_WRITTEN);
  return {...started, deliverCheck: admitted.dc};
}
function gatherHandInputs(repo, t, unit, dir, picked, asked, directed, findingIds, findingTasks, projectConfig, started, freshReview, due, kitRoot) {
  const savedMap = unit === 'tasks' ? (findingTasks ?? savedFindingIds([...hands(checkouts(repo))].map(x => x.h), {plan: t.name, tasks: asked, reviewEntry: standingReviews(ledgerAt(repo, t.name)).at(-1)?.number ?? null})) : null;
  const savedIds = findingIds?.length ? findingIds : (savedMap ? Object.keys(savedMap) : null);
  const got = unit === 'research' ? researchInputs(dir, picked) : unit === 'tasks' ? taskInputs(repo, t, asked, kitRoot, directed, savedIds, projectConfig) : reviewInputs(repo, t, unit, started, freshReview !== undefined, due, kitRoot);
  return {savedMap, savedIds, got};
}
// The baseline follows the ledger commits, so they are not taken for the worker's edit.
function commitAndSnapshot(ctx, t, {id, unit, action, got, role, exception, directed, dir, open}) {
  if (exception && open) recordException(ctx, t, {id, unit, action, numbers: got.numbers, role, owner: exception});
  if (directed) recordDirection(ctx.repo, t, directed, dir);
  if (got.assignment && (directed || (exception && open))) got.assignment.snapshot = snapshotOf(ctx.repo);
  const head = headOf(ctx.repo); if (got.assignment) got.assignment.commit = head; return head;
}
function formatDispatchOutput(ctx, l, s, {packetPath, ws, wsTitle, s0, who, reopened, prior, record, timer, firstAt, expected}) {
  const {timerLabel, title} = s;
  return {output: buildHandOutput({id: s.id, unit: s.unit, title, autoNotice: s.autoNotice, ref: s0.ref, ws, wsTitle, detachFailed: s0.detachFailed, who, review: s.review, reopened, prior, shownPacket: shownPath(ctx, packetPath), looped: s.looped, expected, expectedWordsText: expectedWords(s.unit, expected), wait: s.wait, noticeSet: typeof record.watcher?.ref === 'string', timerSet: timer?.ok === true, record, timerLabel, timerId: timer?.ids?.[0], firstAtClock: firstAt ? clockOf(firstAt, 'UTC') : '', wakeupCannot: operationsOf(l).wakeup?.cannot, hasMe: Boolean(s.me), launcherKind: l.kind}), id: s.id};
}
function launchAndRecord(ctx, doc, t, s) {
  const {repo, env} = ctx, l = ctx.launcher, {id, folder, unit, action, got, isCheck, projectConfig, named, primaryResearch, review, role, head, savedIds, savedMap, snapshot, looped, fresh, directed, reopenTask, minutes, wait} = s;
  const {level, packetPath, prompt} = dispatchPacket(ctx, doc, t, folder, {unit, action, got, isCheck, projectConfig, named});
  const wsTitle = primaryResearch ? 'primary checkout' : t.name, logFile = join(folder, 'worker.log'), title = workerTitleFor(unit, got, t.name);
  const me = ownSession(l, env), expected = expectedFrom({unit, given: minutes === undefined ? undefined : Number(minutes)});
  const {prior, reopened, ws, s0, who} = launchOrReopen(ctx, t, {unit, id, folder, got, fresh, directed, isCheck, role, prompt, primaryResearch, wsTitle, logFile, review, reopenTask, me});
  const record = buildHandRecord({id, unit, action, targetLabel: t.label, planName: t.name, got, head, level, savedIds, savedMap, review, snapshot, looped, who, launcherKind: l.kind, started: new Date().toISOString(), logFile, expected, ref: s0.ref, workspace: ws.id, meId: me?.id, prior: reopened?.ok ? prior : null});
  const timerLabel = timerName(record), {timer, firstAt} = attachWakeupAndWatcher(ctx, {repo, folder, record, expected, wait, looped, me, id, timerLabel});
  return formatDispatchOutput(ctx, l, {...s, title, me, timerLabel}, {packetPath, ws, wsTitle, s0, who, reopened, prior, record, timer, firstAt, expected});
}
function selectRoleAndCeiling(ctx, t, {unit, looped, requestedProfile, got, owner}) {
  const {repo, kitRoot, env} = ctx, ratings = ratingWords(parsePlan(planAt(repo, 'HEAD', t.name) ?? '').ratings) ?? ratingsOf(repo, t.name);
  const {instructions, taskProfile} = selectTaskProfile({unit, looped, requestedProfile, got, ratings, gatesConfig: unit === 'tasks' ? loadGatesConfig(repo, {kitRoot}).config : null});
  const role = roleOf(ctx, UNIT_WORKFLOW[unit], {repo, plan: t.name, ratings, unit, taskProfile});
  return {role, exception: checkLaunchCeiling({unit, instructions, role, slots: resolveProfiles({kitRoot, repo, env}), owner, approvalCovers: approvalCoversLaunch(repo, t, unit, got.numbers, role), planName: t.name})};
}
function prepareForLaunch(ctx, t, {unit, action, dir, requestedProfile, got, stale, deferred, autoNotice}) {
  placeGate(ctx, ctx.repo);
  if (unit === 'research' && requestedProfile) got.inputs = writeProfileToQuestions(dir, got.numbers, requestedProfile);
  cleanupStale(ctx.launcher, stale);
  const named = ['plan-review', 'execute', 'delivery-review'].includes(action) ? standardsFor(planText(ctx.repo, t.name), unit === 'tasks' ? {tasks: got.numbers} : {}) : [];
  if (got.bounded && named.length) got.inputs.push({heading: 'Standards (not included)', body: named.map(n => `- \`govkit standard ${n}\``).join('\n')});
  return {named, autoNotice: deferred ? (deferred(ctx, t, UNITS[unit])?.[1] ?? null) : autoNotice};
}
function dispatchLocked(ctx, doc, t, a) {
  const {repo, kitRoot} = ctx, l = ctx.launcher, {unit, action, dir, picked, due, freshReview, requestedProfile, looped, tasks, direction, findingIds, findingTasks, owner} = a;
  const stale = scanActiveHands(repo, l, t, unit, picked, dir);
  if (['tasks', 'delivery-review'].includes(unit)) checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  const started = unit === 'delivery-review' ? ensureDeliveryReady(repo, t, a.started, kitRoot) : a.started;
  const asked = askedTasksOf(looped, tasks), directed = direction === undefined ? null : directionOf(repo, t, asked, direction), projectConfig = trustedProjectConfig(repo);
  const {savedMap, savedIds, got} = gatherHandInputs(repo, t, unit, dir, picked, asked, directed, findingIds, findingTasks, projectConfig, started, freshReview, due, kitRoot);
  const review = REVIEWS.includes(unit), snapshot = review ? readBaseline(repo) : null;
  if (got.assignment) got.assignment.snapshot = readBaseline(repo);
  const {role, exception} = selectRoleAndCeiling(ctx, t, {unit, looped, requestedProfile, got, owner});
  const {named, autoNotice} = prepareForLaunch(ctx, t, {unit, action, dir, requestedProfile, got, stale, deferred: a.deferred, autoNotice: a.autoNotice});
  const {id, folder} = makeHandDir(repo, unit), stage = stageOf(repo, t), head = commitAndSnapshot(ctx, t, {id, unit, action, got, role, exception, directed, dir, open: stage === 'open'});
  return launchAndRecord(ctx, doc, t, {...a, id, folder, got, isCheck: reviewMode({unit, due, forcedFresh: freshReview !== undefined, known: false}).isCheck, projectConfig, named, primaryResearch: unit === 'research' && stage === 'intent', review, role, head, savedIds, savedMap, snapshot, directed, autoNotice});
}
const reviewDueFor = (repo, t, unit) => unit === 'plan-review' ? planReviewDue(repo, t) : unit === 'delivery-review' ? deliveryReviewDue(repo, t) : null;
export const hand = (...a) => inCommand(() => handRun(...a));
function handRun(ctx, opts) {
  const {name, unit, questions, freshReview, brief, profile, why: whyArg, minutes, loop, direction, fresh = false, autoStart = null} = opts;
  const {repo, kitRoot} = ctx, doc = load(kitRoot), l = ctx.launcher, t = targetOf(name, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN);
  const {looped} = validateHandUnit({unit, direction, fresh, loop}), dir = draftDir(repo, t);
  if (unit === 'planning') {
    if (!l) throw noLauncher('no worker can be started');
    checkPlanningConflict([...hands(checkouts(repo))].map(x => x.h), t.label, t.name);
    return handPlanningOn(ctx, {t, action: readStart(dir)?.target === t.label ? readStart(dir).action : null, brief});
  }
  const rs = resolveStarted(ctx, doc, t, unit, dir, autoStart), due = reviewDueFor(repo, t, unit);
  validateFreshReview({unit, freshReview}); checkReviewGuards(repo, t, unit, due, freshReview);
  if (!l) throw noLauncher('no worker can be started');
  const requestedProfile = validateDispatchFlags({unit, minutes, brief, profile, why: whyArg}), picked = questions === undefined ? undefined : numbersOf(questions);
  const release = takeLock(changeLockPath(repo, t.name), `the hand-overs of ${t.label}`);
  try { return dispatchLocked(ctx, doc, t, {...opts, ...rs, dir, picked, due, requestedProfile, looped}); } finally { release(); }
}
export function handStandaloneResearch(ctx, {questionRaw, summary, wait = false, timeout = 540, concerns = 'research'} = {}) {
  const {repo, kitRoot, env} = ctx, l = ctx.launcher;
  if (!l) throw noLauncher('no worker can be started');
  const doc = load(kitRoot), top = primaryTop(repo);
  trustedProjectConfig(top);
  let taskProfile; try { taskProfile = researchProfileOf(questionRaw); } catch (e) { throw refuse('bad-profile', 'retry-safe', firstLine(e), NOTHING_WRITTEN); }
  const role = roleOf(ctx, UNIT_WORKFLOW.research, {repo: top, unit: 'research', taskProfile});
  placeGate(ctx, top);
  const {id, folder} = makeHandDir(top, 'research'), logFile = join(folder, 'worker.log');
  writeFileSync(join(folder, 'question.md'), questionRaw);
  const skeleton = newEntry(kitRoot, 'research', 'report', {answers: '1', action: 'standalone', route: 'pending', date: today(), session: sessionOf(env), base: shortRef(top, defaultOrHead(top)), concerns}).replace(/\n+$/, '') + '\n';
  const {packetPath, prompt} = writePacket(ctx, doc, folder, {target: 'standalone research', unit: 'research', workIn: top, inputs: [{heading: 'Question 1', body: fence(questionRaw).join('\n')}], skeleton});
  const title = `research · standalone${summary ? ` · ${summary}` : ''}`, me = ownSession(l, env), expected = {minutes: STARTING_MINUTES.research, source: 'starting figure'};
  const s0 = launchWorker(id, folder, () => startWorker(l, {child: !!me, workspace: null, cwd: top, primaryResearch: true, title, provider: role.provider, model: role.model, thinking: role.thinking, labels: {'govkit-plan': 'standalone', 'govkit-unit': 'research', 'govkit-hand': id}, prompt, logFile, job: 'work', pushOff: writePushOff(top, folder), env}));
  const record = {id, standalone: true, unit: 'research', action: 'standalone', target: 'standalone research', plan: null, numbers: [1], head: headOf(top), assignment: null, concerns, ...roleFields(role, l.kind), started: new Date().toISOString(), logFile, expected, ref: s0.ref, workspace: s0.workspace ?? null, state: 'running', session: me?.id ?? null};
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
  trustedProjectConfig(repo);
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
  writeJson(join(folder, 'hand.json'), {id, unit: 'planning', place, action, target: t.label, plan: t.name, head: headOf(repo), ...roleFields(role, l.kind), ref: s0.ref, workspace: ws.id ?? null, folder: cwd, state: 'handed-on', started: new Date().toISOString(), logFile: join(folder, 'worker.log'), handedBy});
  releaseContinuation(ctx, t.name);
  return {output: [`handed planning on: ${id}`, `session: ${s0.ref}`, `workspace: ${ws.id ? `${t.name} (${ws.id})` : `none (${ws.why ?? 'not made'})`}`, ...(s0.detachFailed ? [`not detached: the session is a subagent of this one (${s0.detachFailed})`] : []), modelLine(role), `Not waited for: the new session owns this change from here, and runs govkit next ${t.name} itself.`].join('\n') + '\n', id};
}
// The planner this session handed the change to, while it is there: {id, title, ref, workspace, folder}, or null.
function plannerHolds(ctx, name) {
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
