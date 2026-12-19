// The action command's logic: `next`, `start`, `route` and `open`. Everything specific to an action comes from its card, so a new
// or changed card needs no code here. Each function takes {repo, cwd, env, kitRoot, ...} and returns {output, ...} or throws
// Refusal. Every call names one plan; before `open` it is at the intent stage (target.mjs).
import {randomUUID} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync, rmSync, readdirSync, statSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';
import {load, BLOCKED_TARGET, FINDINGS_TARGET} from './framework.mjs';
import {renderCard, templateOf, projectPlanning} from './render.mjs';
import {remapAnswers, remapCitations, openQuestionIds} from './records-core.mjs';
import {newEntry, entryDef, dueText, dueOf, dueBlocksOf, sharedGuidance, validateEntry, parseLedger, appendEntry, listEntries, answerOf, withoutInstructions, SEP} from './records.mjs';
import {startScope} from './follow-up-core.mjs';
import {readRecord, commitRecords} from './store.mjs';
import {git, inCommand, readsChanged, ConflictError, branchTip, readAt, listAt, defaultRef, commitOf, revParse, codeId, inspectCallerOrigin, decideIntakeCaller} from './git-store.mjs';
import {HAND, NAME, ACTIONS, draftsDir, CHANGE_PREFIX, RECORDS_BRANCH, GOVERNANCE_LEDGER, RESEARCH_FILE, itemFile, purposeFile, planLedger, changeFile, worktreeDir, requirementsFile} from './paths.mjs';
import {standing, standingLine, standingText, readingLimitLine, choiceCovers, kitRoles, ratingsOf, UNIT_WORKFLOW, ratingWords, resolveProfiles} from './models.mjs';
import {follows, holdsOf, isDue, RATINGS, FACTORS, phaseOneRatingsOf, inPlaceEligible, realizableNames, planLevel, approvedOf, withoutLevel, lineDiff, parsePlan, checkPlan, checkPlanRefs, itemCoverageProblems, planNotes, planWarnings, protectedChanges, planShown, askShown, reviewedShown, intentParts, ratingLinesOf, intentShown, orderOf, meaningDraft, scenariosOf, tasksPartProblem, placeholderIn, taskSummary, PLAN_FORMAT, assignmentOf, revisedShown, pathsIn} from './plan.mjs';
import {findingsOf, openLine, draftFindings, idOf, unexplained, touchesOf} from './finding.mjs';
import {readLedger} from './ledger-state.mjs';
import {exceptionContextOf} from './hand-core.mjs';
import {roundsSince as coreRoundsSince} from './finding-core.mjs';
const roundsSince = (text, cycle = 'latest') => coreRoundsSince(parseLedger, text, cycle);
import {set as setFollowUp, openFor, followUpsOf, followUpIds} from './follow-up.mjs';
import {isKitText, isKitTextFolder, proofSizes, wordsOf, changesBetween, changed as limitsChanged} from './text-size.mjs';
import {splitInputs, resolveWorktreePath, changedInputs, NAMED_INPUTS, levelText, holdsFor, itemsHoldText, kitTextOf, today, sessionOf, primaryTop, worktreeOf, defaultOrHead, shortRef, fullRef, openPlans, planText, resolveDraftIn, standardsFor, inputsBlock, templatePlaceholders, projectItems, capabilityNames, requirementsAt, itemLines, capsOfItems, staleOf, itemBlobs, readItem, itemsTrailer, parseItemsTrailer, defaultDiverged, defaultPair, baselineOfItems, deliveryCriteriaBlock} from './inputs.mjs';
import {capabilitiesFromRequest} from './start-inputs.mjs';
import {didYouMean} from './suggest.mjs';
import {ensureWorkspace, renameSession, usageOf, archiveWorkspaces, archiveNotes, ownSession, resolveRole, operationsOf} from './launch.mjs';
import {hand as handRaw, handStop, handCheck as handCheckRaw, outFor, handedAtHead, endHands, startPlanner, plannerNotStarted, loopLines, loopActive, closeWorker} from './hand.mjs';
import {canStartPlanner} from './launch-core.mjs';
import {engine, runLoop, recover, readLoopHands, startLoopHost, executionPolicy, executionHost, markStarted, authorizedPaths, acceptedExtraFilesOf, LOOP_MARKER, pendingQueue, loopTasks, loopQueue} from './loop.mjs';
import {fileStore, stopLoopHost, cleanupPriorLoopTerminal, loopHostState, loopLogPath} from './loop-host.mjs';
import {completionBlocks, costBlock, finishedCompletion, accepted, publishAlways, completionEntry, requirementChanges, removeChange, retryCleanup, endLines, within, doneInPlace, preflight} from './complete.mjs';
import {usageLine, resultLine} from './usage.mjs';
import {checkFor, checkCurrent, fillDelivery, initiateCheck, reviewBase, needsFresh, whoReviews, deliveredTasks, worktreeTree, filesSince, clearCheckWakeup, deliveryCorrections, currentDeliveryReview, activeDisposition, outstandingRepairs, repairFreshness, repairTasks, pendingTaskList, draftEvidence, recordedCheck, projectCoverage, reviewReadiness, refreshStaleProofs} from './deliver.mjs';
import {projectInputs} from './verification-inputs.mjs';
import {readRun} from './verification-run.mjs';
import {heldBy, remember} from './session.mjs';
import {unsettled, slowLine, named as namesFile, timesText, timesPath} from './test-times.mjs';
import {readConfig, ConfigError} from './config.mjs';
import {Refusal, refuse, NOTHING_WRITTEN, NOTHING_COMMITTED} from './refusal.mjs';
import {loadGatesConfig} from './gates-config.mjs';
import {evaluateGates, workspaceDecision, isAllLowUnprotected} from './gates-core.mjs';
import {sha1, firstLine, collapse, shortOf, hv, setHeader, targetOf, branchOf, hasBranch, stageOf, changeFolder, ownCommitsOf, checkout, draftDir, readStart, updateStart, pendingCommit, ensureExcluded, shownPath} from './target.mjs';
import {gate, gateRefusal, kindOfFile, submitLine, prefill, startRecords, recheckText, validateLedgerEntry, effectiveItems, effectiveItemRecords} from './record-cmd.mjs';
import {heldLine, branchRatchetFloor, appendPhaseOneSeedEntries} from './level.mjs';
import {takeUpLinks, wantedLinks, freshPlanDecision, checkDiverged, configOf, trailersWhere, trailersOf, reviewedPlan, writtenPlan, planFormatOf, itemsMoved, itemsDropped, checkReviewedPlan, nextOf, holdOf, onlyItemYes, planUnapproved, recheckDue, standingPlan, refOf, writtenFirst, approvalsAt, noPlanApproval, unchangedReasons, holdsOfDraft, kitProofOf, fillApproval, inPlaceApproval, intentSpec, hasApproval, approvedMeaning, reviewedSinceWritten, correctable, approvalCommit, approvedPlan, artifactAt, planAtRef, planItems, defaultName} from './plan-state.mjs';
import {confirmRows} from './complete-core.mjs';
import {hashSections} from './section-hash.mjs';
import {isChangeFormat, assembleChange, draftFileFor, artifactPathFor, isPlanDraftFile, meaningKeyFor, ratingsKeyFor, legacyWholeKeyFor} from './change-artifact.mjs';
import {SLOT, phaseCard, makePlace, removePlace, readyToPlan, folderTaken, checkApplicable, checkIntakeCaller, currentPlannerHands, bindContinuation, releaseContinuation, ensurePlaceToken, placeToken, plannerProof} from './place-state.mjs';
export {draftPlan, checkIntakeCaller} from './place-state.mjs';
import {purposeField, draftText, checkIntentDrafts, commitText, changedSince} from './items.mjs';
import {DRAFT_FILE} from './record-core.mjs';

// The trusted pre-change requirements of each drafted item's capabilities, at the base commit the command recorded in its foot.
const baselineOf = (repo, intent) => baselineOfItems(repo, Object.fromEntries((intent?.items ?? []).map(x => [x.id, x.item])));
// An intent spec whose items carry their own baseline for the simple ask's scenario delta.
const intentSpecWithBaseline = (repo, intent, raw, look, planner, more = {}) => {
  const spec = intentSpec(repo, intent, raw, look, planner, more), baseline = baselineOf(repo, intent);
  return {...spec, baseline, items: spec.items.map(it => baseline[it.id] ? {...it, before: baseline[it.id]} : it)};
};

export {Refusal, refuse, NOTHING_WRITTEN, NOTHING_COMMITTED, sha1, hv, setHeader, targetOf, branchOf, stageOf, checkout, draftDir, readStart, updateStart, ensureExcluded};

// The hand entry points wired with this module's auto-start and timed review recovery hooks.
export const hand = (ctx, opts = {}) => handRaw(ctx, {autoStart, ...opts});
export const handCheck = (ctx, opts = {}) => handCheckRaw(ctx, {timedReviewRecovery, ...opts});


import {isHere, nextUnit, AFTER_SHOWN, CHECKED_ROUTES, DONE_IN_PLACE, ITEM_YES, LEDGERS, LEDGER_DRAFT, LISTING_KEY, LONG_START, PLAN_APPROVED, REVIEWED_ACTIONS, STOP_AT, YES_RECORDED, appendOnlyDiff, changedDraftKeys, changedParts, cheaperPlannerPrompt, checkAction, checkGroup, checkedSectionsFor, comesNextOf, correctedTo, dispositionsOf, draftHolds, draftNotDue, draftPlanRefusal, draftsOf, droppedRefusal, fillIntentApproval, followsOf, freshPlanDecision as freshPlanDecisionCore, holdsToDraft, inPlaceLocation, inPlaceNext, inPlaceOf, inPlaceOpen, inPlaceYes, isReview, isReviewEntry, itemsOf, knownOf, ledgerCount, lookFollows, lookOfPlan, needOf, nextDecision, openCheckGate, openPlanDraft, ownerRoutes, pathOf, planWrittenBasics as planWrittenBasicsCore, planWrittenVerdict, planYesLine, rated, ratedPlan, readyItemChecks, recheckSaid, reviewedPlanRefusal, routeCheckGate, routeDue, routeNamed, routeWorkerOutRefusal, routesOf, routesOfAction, runLine, shownBlock, shownOf, sizesLine, specItem, staleItemMessage, startAdmission, taskTermsChanged, weakerRefusal, withdrawing0, withoutRouteLines} from './action-core.mjs';
export {isHere, nextUnit, withoutRouteLines, ITEM_YES, droppedRefusal, PLAN_APPROVED, DONE_IN_PLACE, reviewedPlanRefusal, STOP_AT, nextDecision, draftHolds, routeDue, startAdmission, cheaperPlannerPrompt, followsOf, routesOfAction, routeNamed, routeWorkerOutRefusal, dispositionsOf, correctedTo, changedDraftKeys, routeCheckGate, snapshotCheckKind, planWrittenVerdict, itemsOf, readyItemChecks, openPlanDraft, openCheckGate, draftPlanRefusal} from './action-core.mjs';
export const planWrittenBasics = ({rel, ...rest}) => planWrittenBasicsCore({rel: rel ?? artifactPathFor(rest.t.name, {isChange: false}), ...rest});

const OPEN = /^- \[open\]/;
const draftPlanFile = dir => resolveDraftIn(dir)?.rel ?? 'change.md';
const draftPlanPath = dir => resolveDraftIn(dir)?.path ?? join(dir, 'change.md');
const cleanOwnerWords = words => collapse(words).replace(/\s*\[to:[^\]]*\]/gi, '').trim();
// The owner's routes whose drafts are fingerprinted by `--check` and compared by the real route (docs/action-command.md).
// What a check fingerprints of a draft: its text; an approval without its route lines, a plan's with what the owner is shown of the plan (`shown()`).
export const printOf = (file, text, shown) => sha1(/\.approval\.md$/.test(file) ? withoutRouteLines(text) + (file.startsWith('plan-ledger.') ? `\n${shown()}` : '') : text);


function gateDispatchCtx(ctx, t, text = null) {
  const {repo, kitRoot} = ctx;
  const src = text ?? planText(repo, t.name) ?? '';
  const parsed = parsePlan(src);
  const r = parsed.ratings ?? {};
  const gatesConfig = r.present ? loadGatesConfig(repo, {kitRoot}).config : null;
  const ratings = r.present
    ? {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'}
    : {risk: 'high', openness: 'high', reach: 'high'};
  const hasDelta = Boolean(
    (parsed.intent?.capabilityDeltas && !/^none\b/i.test(parsed.intent.capabilityDeltas.trim()))
    || (parsed.items?.length && itemsHoldText(repo, parsed))
  );
  const capabilityDeltas = hasDelta ? ['capability-delta'] : [];
  const reopened = stageOf(repo, t) === 'open' ? repairTasks(repo, t.name, null, {detailed: true}) : [];
  return {
    gatesConfig,
    ratings,
    capabilityDeltas,
    reopenedTasks: reopened.map(d => d.n),
    freshWarmTasks: reopened.filter(d => d.warmAnchorFresh).map(d => d.n),
  };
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
  const view = n.action === 'planning' ? (stageOf(ctx.repo, t) === 'intent' && !readStart(draftDir(ctx.repo, t, 'intent'))?.items?.length ? 'intent' : 'expanded') : undefined;
  if (view) lines.push(`view: ${view}`);
  // The loop's own state comes next: work it holds is not repeated here, and a stopped loop is settled before the next command.
  const loops = loopLines(ctx, {name: t.name});
  lines.push(...loops);
  if (!loops.length && n.action === 'execute') {
    const unit = nextUnit(pendingQueue(ctx.repo, t.name), gateDispatchCtx(ctx, t)), tasks = loopQueue(ctx.repo, t.name);
    if (unit.kind === 'worker' && tasks.length) lines.push(`The remaining ${tasks.length === 1 ? `task ${tasks[0].n} runs` : `tasks ${tasks.map(x => x.n).join(', ')} run`} in the mechanical loop: govkit loop start ${t.name}`,
      'It runs in a visible background task, checks each task in code and wakes this session once when it finishes or stops.');
  }
  return {output: lines.join('\n') + '\n', action: n.action, last: n.last, ...(view ? {view} : {})};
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

export function loopCommand(ctx, {sub, name, host = null, policy = null, startHost = startLoopHost, stopHost = stopLoopHost, resumeScopeMiss = null}) {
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
      const blockingWorker = (current?.run ? readLoopHands(repo, current.run) : []).find(h => h && (h.state === 'out' || h.state === 'launching' || h.unresolved));
      if (blockingWorker)
        throw refuse('worker-unresolved', 'stop', `cannot start loop for ${t.label}: worker ${blockingWorker.id} (${blockingWorker.ref ?? 'no ref'}) is ${blockingWorker.unresolved ? 'unresolved' : blockingWorker.state}; settle or stop it before starting a new loop.`, NOTHING_WRITTEN);
      const pending = pendingQueue(repo, t.name), unit = nextUnit(pending, gateDispatchCtx(ctx, t)), tasks = loopTasks(repo, t.name);
      if (!tasks.length)
        throw refuse('no-loop-tasks', 'retry-safe', `the loop runs the plan's pending Where: a worker tasks, and ${t.label} has ${unit.kind === 'planner' ? `task ${unit.task.n} done Where: here first, so the planner does it in this session` : 'no pending worker tasks left'}`, NOTHING_WRITTEN);
      const base = policy ?? executionPolicy({repo, name: t.name, ctx}), h = host ?? executionHost({repo, ctx});
      // The edits the worktree already holds from a task the draft evidence says is done are the plan's own work, so they are seeded as authorized and
      // the first looped task is not stopped by them. A dirty path no completed task names stays unauthorized and still blocks the run (dirty-workspace).
      const completed = (() => { try { return parsePlan(artifactAt(repo, 'HEAD', t.name)?.text ?? '').tasks; } catch { return []; } })();
      const seeded = (() => { try { return authorizedPaths({dirty: h.dirty?.() ?? [], entries: draftEvidence(repo, t.name), tasks: completed}); } catch { return []; } })();
      // The engine is seeded with the queue this admission computed, not with a full-plan prefix: the pending work, its eligible prefix and each
      // task's pinned plan and terms. The record is saved by the engine and adopted by `run` as it stands.
      const p = {...base, tasks: () => tasks.map(x => ({...x})), authorized: () => seeded};
      // The record says `launching` before anything is made, and a run from an earlier, ended record is replaced by one of its own name.
      if (current?.host?.kind === 'terminal') {
        cleanupPriorLoopTerminal({repo, plan: t.name, launcher: ctx.launcher, host: current.host, state: current, env});
      }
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
        ...(where ? [`watch live progress: govkit loop status ${t.name}`, `stop it: govkit loop stop ${t.name}`,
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
    const logFile = loopLogPath(repo, t.name, loop.run);
    const log = line => {
      try { mkdirSync(dirname(logFile), {recursive: true}); appendFileSync(logFile, `${line}\n`); }
      catch { /* progress logging must not stop execution */ }
    };
    const r = runLoop(loop, {log, ...(resumeScopeMiss ? {resumeScopeMiss} : {})});
    return {output: [marker ?? LOOP_MARKER, ...(r.lines ?? [])].join('\n') + '\n', state: r.state, recovered: rec?.action ?? null, ...(r.resumed ? {resumed: r.resumed} : {})};
  }
  if (sub === 'stop') {
    // The record is read, ended and written inside the lock, so a stop beside a start or another stop decides on the record as it stands.
    return store.exclusive(() => {
      const current = store.load();
      if (!current) return {output: `no loop is recorded for ${t.label}; nothing was stopped.\n`};
      if (!loopActive(current)) return {output: `the loop of ${t.label} is ${current.state} already (run ${current.run}); nothing was stopped.\n`};
      const workers = readLoopHands(repo, current.run).filter(h => h && (h.state === 'out' || h.state === 'launching' || h.unresolved));
      const stopped = stopHost({launcher: ctx.launcher, host: current.host, workers, env});
      const at = new Date().toISOString();
      let unresolved = stopped.unresolved ?? [];
      if (unresolved.length) {
        const hostDead = stopped.hostStopped === true || loopHostState({launcher: ctx.launcher, host: current.host, state: current, env}).state === 'gone';
        if (hostDead) {
          const remaining = [];
          for (const u of unresolved) {
            const w = workers.find(x => x.id === u.id);
            const handFile = w?.id ? join(repo, HAND, w.id, 'hand.json') : null;
            if (u.state === 'idle' && u.ref && w && handFile && existsSync(handFile)) {
              const closed = closeWorker({style: 'worker', launcher: ctx.launcher, file: handFile, h: w});
              if (closed.closed === true) {
                try { writeFileSync(handFile, JSON.stringify({...w, state: 'failed', closed: true, unresolved: false, stopped: true, ended: at, why: 'stopped: dead loop host'}, null, 2) + '\n'); } catch { /* ignore */ }
                continue;
              }
            }
            remaining.push(u);
          }
          unresolved = remaining;
        }
      }
      store.save({...current, state: 'blocked', notified: true, updatedAt: at,
        blocker: {...(current.blocker ?? {}), kind: unresolved.length ? 'unresolved' : (current.blocker?.kind ?? 'stopped'), why: unresolved.length ? stopped.why : 'stopped by a govkit command', ...(unresolved.length ? {unresolved} : {}), at}});
      if (unresolved.length) {
        return {output: [`loop ${current.run} of ${t.label}: not stopped — unresolved worker(s): ${unresolved.map(u => `${u.id} (${u.ref ?? 'no ref'}: ${u.state})`).join(', ')}`,
          `recorded: ${current.state} → blocked, so nothing goes on from it`, `settle or stop the unresolved worker(s), then: govkit next ${t.name}`].join('\n') + '\n', state: 'unresolved', unresolved};
      }
      return {output: [`loop ${current.run} of ${t.label}: ${stopped.ok === true ? (stopped.did === false ? 'its host was already gone' : 'stopped') : `its host could not be stopped (${stopped.why})`}`,
        `recorded: ${current.state} → blocked, so nothing goes on from it`, `look at what it left, then settle it: govkit next ${t.name}`].join('\n') + '\n', state: 'blocked'};
    });
  }

  throw refuse('no-such-loop-command', 'retry-safe', `the loop takes start, run, status or stop, not "${sub}".`, NOTHING_WRITTEN);
}

// Where each record of the card is written, for its line on the card: the draft file the command made (in the folder `start` prints once), or the command that makes it.
const whereOf = (ctx, a, t, stage, drafts) => Object.fromEntries(a.records.map(r => {
  const file = `${r.id}.${r.entry}.md`, made = drafts[file], k = kindOfFile(file);
  if (made) return [`${r.id} › ${r.entry}`, `${file}, printed under Drafts below (record kind \`${k?.kind ?? r.entry}\`)`];
  const planDraft = Object.keys(drafts).find(isPlanDraftFile);
  return [`${r.id} › ${r.entry}`, r.entry === 'purpose' ? `govkit record new ${t.name} purpose --id <capability>` : r.entry === 'item' ? `govkit record new ${t.name} item --id <id>`
    : r.id === 'plan' ? (planDraft ? `${planDraft} (${submitLine(t.name, planDraft)})` : stage === 'open' ? shownPath(ctx, join(ctx.repo, artifactAt(ctx.repo, 'HEAD', t.name)?.path ?? changeFile(t.name))) : `govkit record new ${t.name} plan --items <id>`) : null];
}).filter(([, w]) => w));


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


function handedWork(repo, t, action, stage, dc, done = new Map(), kitRoot = null) {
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
    const all = parsePlan(planText(repo, t.name) ?? '').tasks.filter(x => x.n !== null), pending = done ? all.filter(x => !done.has(x.n)) : pendingQueue(repo, t.name), unit = nextUnit(pending, gateDispatchCtx({repo, kitRoot}, t));
    if (all.length && !pending.length) return {what: 'nothing: every task is already delivered', none: true};
    // Mixed work (a task the planner does here is still to come) keeps the full card: only all-worker execution is a short start.
    return unit.kind === 'worker' ? {what: `task ${unit.task.n}, handed to its own worker by the mechanical loop`, cmd: `govkit loop start ${t.name}`, loop: true, short: !pending.some(isHere)} : null;
  }
  return null;
}
// The evidence entries already filed in a draft this session keeps: a start reads them as the intended additions of the round in hand, so a task whose
// evidence is already answered is not handed again. An entry with no summary is the fresh skeleton, not filed evidence.
function answeredDraftEntries(file) {
  try { return parseLedger(readFileSync(file, 'utf8')).entries.filter(e => hv(e, 'summary') !== ''); } catch { return []; }
}
// The key a check stores the fingerprint of the plan's rating lines under (the Meaning's fingerprint leaves them out).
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
function planningViewOf(repo, t, stage, started) {
  const view = stage === 'intent' && !started?.items?.length ? 'intent' : 'expanded';
  const hasOpenFindings = [...findingsOf(readLedger(repo, t.name)), ...draftFindings(draftDir(repo, t, stage))].some(f => f.status === 'open');
  const reviewPassed = stage === 'open' && Boolean(reviewedPlan(repo, t));
  const approved = stage === 'open' && (Boolean(started?.approved) || hasApproval(repo, t));
  const correctionDue = stage === 'open' && (hasOpenFindings || Boolean(correctable(repo, t)) || reviewedSinceWritten(repo, t) || (reviewPassed && (approved || Boolean(recheckDue(repo, t)))));
  return {view, hasOpenFindings, correctionDue, reviewPassed, approved};
}
function projectedGateLine(ctx, {text, look, stage}) {
  try {
    const {config, digest} = loadGatesConfig(ctx.repo, {kitRoot: ctx.kitRoot}), parsed = text ? parsePlan(text) : null;
    const ratings = parsed?.ratings?.rated ? {risk: parsed.ratings.risk, openness: parsed.ratings.openness, reach: parsed.ratings.reach}
      : look ? {risk: look.risk.rating, openness: look.openness.rating, reach: look.reach.rating} : {};
    const v = evaluateGates({ratings, taskCount: parsed ? parsed.tasks.filter(x => x.n !== null).length : 0, sections: stage === 'open' ? ['intent', 'plan.meaning', 'plan.tasks'] : [], policyDigest: digest}, config);
    return `Gates [${String(digest).slice(0, 19)}]: ${v.gates.map(g => `G${g.gate}=${g.status}${g.mode ? `(${g.mode})` : ''}`).join(' ')}`;
  } catch { return ''; }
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
  const df = draftPlanFile(dir), planPath = join(dir, df), planDrafted = stage !== 'open' && keep && !!prior.drafts?.[df] && existsSync(planPath);
  // At the meaning stage the items are those the place was made for (its start record), whether or not the plan is drafted.
  const headItems = parsePlan(planAtRef(repo, 'HEAD', t.name) ?? '').items;
  const items = stage === 'open' ? (headItems.length ? headItems : (same ? prior.items ?? [] : [])) : same ? prior.items ?? [] : [];
  const standards = ['plan-review', 'execute', 'delivery-review'].includes(action) ? standardsFor(planText(repo, t.name)) : [];
  const look = action === 'planning' && (keep || stage !== 'intent') ? phaseOneRatingsOf(prior) : undefined;
  const planningView = action === 'planning' ? planningViewOf(repo, t, stage, same ? prior : null) : undefined;
  const effectiveStage = stage === 'open' ? 'open' : stage === 'meaning' || planningView?.view === 'expanded' || planDrafted ? 'meaning' : 'intent';
  const view = action === 'planning' && effectiveStage === 'intent' ? projectItems(repo, ref, {except: t.name}) : null;
  const scope = view ? startScope(request, followUpIds(repo), view.wanted, keep ? prior.scope : undefined) : undefined;
  const links = scope?.item !== undefined ? wantedLinks(view, scope.item) : scope;
  if (links?.error) throw refuse('bad-scope', 'retry-safe', links.error, NOTHING_WRITTEN);
  const selected = scope?.item ? [scope.item] : items;
  const capabilities = selected.length ? capsOfItems(repo, t.name, selected)
    : String(opts.capability ?? '').split(',').map(c => c.trim()).filter(Boolean);
  if (!selected.length && request && (view || opts.capability == null)) {
    for (const cap of capabilitiesFromRequest(request, capabilityNames(repo))) if (!capabilities.includes(cap)) capabilities.push(cap);
  }
  let inputs = inputsBlock(ctx, t, action, n, request, {stage: effectiveStage, view, links, capabilities, full: !!opts.full, items, config, plan: planDrafted ? {path: planPath, text: readFileSync(planPath, 'utf8')} : null});
  // The start of planning says which profile this session is measured against and where it stands: the profile the project takes requests in on for a session that
  // takes in a request, the planner's profile the ratings give for the change's planner (profileText); it stops nothing.
  if (action === 'planning') {
    let line; try { line = profileText(ctx, t, planningView.view === 'expanded' && stage === 'intent' ? 'meaning' : stage); } catch (e) { line = `The planner's slot could not be worked out: ${firstLine(e)}.\n${readingLimitLine(ctx.repo)}`; }
    const gLine = projectedGateLine(ctx, {text: stage === 'open' ? planText(repo, t.name) : planDrafted ? readFileSync(planPath, 'utf8') : null, look, stage});
    inputs = inputs.replace(/\n+$/, '\n\n') + `## Profile\n\n${line}\n` + (gLine ? `\n## Projected gates\n\n${gLine}\n` : '');
  }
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
  if (action === 'delivery-review' && stage === 'open') {
    const criteria = deliveryCriteriaBlock(repo, t.name, items);
    if (criteria) inputs = inputs.replace(/\n+$/, '\n\n') + `${criteria}\n`;
  }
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
    need = needsFresh(repo, {name: t.name, es, dc, base: reviewBase(repo, t), kitRoot});
    inputs = inputs.replace(/\n+$/, '\n\n') + `## Mechanical check\n\n${started.reuse ? `${started.reuse}\n\n` : ''}${dc.text.replace(/^# .*\n\n/, '')}\n${whoReviews(repo, t.name, need)}\n`;
    // A short re-check: the files changed since the commit the fresh review read, not the diff.
    if (need.recheck) inputs += `\n## Changed since the fresh review (${need.recheck.since.slice(0, 9)})\n\n${filesSince(repo, t.name, need.recheck.since).join('\n') || 'no file'}\n`;
  }
  const gatesConfig = loadGatesConfig(repo, {kitRoot}).config;
  const folNow = stage === 'open' ? followsOf(planText(repo, t.name), false, kitTextOf(repo), gatesConfig) : null, a1 = doc.actions.find(x => x.id === action);
  const drafts = draftsOf(doc, action, stage === 'open' || planDrafted, stage === 'open' && !!opts.auto).filter(d => !draftNotDue(a1, d, folNow));
  const tip = branchTip(repo, RECORDS_BRANCH).tip, base = git(repo, ['rev-parse', '--short', 'HEAD'], {soft: true})?.trim() || 'none';
  const header = {action, route: 'pending', date: today(), session: sessionOf(env), base};
  // Nothing has been written so far. Build the drafts to write.
  const record = {action, target: t.label, stage, date: today(), head: commitOf(repo, 'HEAD'), recordsTip: tip,
    ...(stage === 'open' || planDrafted || items.length ? {items} : {}), ...(dc ? {deliverCheck: dc} : {}), drafts: {}};
  if (scope) record.scope = scope;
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
      if (d.entry === 'delivery-review') {
        try {
          const loopRec = JSON.parse(readFileSync(join(repo, '.govkit', 'hand', `loop-${t.name}.json`), 'utf8'));
          const extras = acceptedExtraFilesOf(loopRec).map(x => `- Task ${x.task}: \`${x.path}\` — ${x.reason}`);
          if (extras.length && !/^## Accepted extra files$/m.test(text)) {
            text = `${text.replace(/\s+$/, '')}\n\n## Accepted extra files\n\n${extras.join('\n')}\n`;
          }
        } catch { /* no loop record or unreadable */ }
      }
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
  if (planDrafted) record.drafts[df] = {...prior.drafts[df], path: planPath};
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
    else if (!(stage === 'open' && planAtRef(repo, 'HEAD', t.name) !== null)) record.planFormat = PLAN_FORMAT;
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
  let handed = opts.auto || opts.full ? null : handedWork(repo, t, action, stage, dc, done, kitRoot);
  // A reviewer a route (or an earlier hand) already started for this commit is not handed again: the text says so and names no command.
  const reviewUnit = handed && handed.cmd ? (action === 'plan-review' ? 'plan-review' : action === 'delivery-review' ? 'delivery-review' : null) : null, was = reviewUnit ? handedAtHead(ctx, {target: t.label, unit: reviewUnit}) : null;
  if (was) handed = {what: `${handed.what} was already handed for this commit (${was.id}, ${was.state}); it returns by itself, and no hand command is run`, started: true, short: handed.short};
  // A short start prints no input section. A handed action whose card is printed whole (mixed work) shows its inputs as usual, so they are recorded as given.
  const shortStart = Boolean(opts.auto) || Boolean(handed && handed.short !== false);
  remember(ctx, 'starts', startKey, {head: record.head, date: today(), sections: shortStart ? before?.sections : hashes});   // an auto start prints nothing, and a short one prints no section, so they add nothing to what the session was given
  if (planningView) planningView.hasRevisionDraft = Boolean(record.drafts['governance-ledger.approval.md']);
  if (opts.auto) return {output: '', drafts: paths, dir, records: startRecords(ctx, t, dir, record, planningView)};
  // The card: whole the first time this session is given it, a line after that (unless `--full`). It is held by the kit's own text of the stage.
  // At the intent stage, with no plan drafted yet, the first look's ratings say which steps are due (a step of research beyond the repository is not, for simple work).
  const folText = stage === 'open' ? planText(repo, t.name) : planDrafted ? readFileSync(planPath, 'utf8') : null;
  const fol = followsOf(folText, action === 'delivery-review' && itemsHoldText(repo, parsePlan(folText ?? '')), kitTextOf(repo), gatesConfig) ?? lookFollows(look, kitTextOf(repo));
  const lvl = action === 'plan-review' ? planLevel(planText(repo, t.name) ?? '') : undefined;
  if (planningView) planningView.delta = planningView.view === 'expanded' && !opts.full && Boolean(heldBy(ctx).procedures?.['planning:intent']);
  const cardStage = planningView ? undefined : stage, cardOptions = {stage: cardStage, level: lvl, follows: fol, planning: planningView};
  const key = `${action}:${planningView ? planningView.view : cardStage}${lvl ? ':' + lvl : ''}`;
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
  const preYesFindings = action === 'planning' && stage === 'open' && planUnapproved(repo, t) && reviewedSinceWritten(repo, t) && n.last?.action === 'plan-review' && n.last?.route === 'findings';
  // The newest delivery review round leaves corrected or accepted delivery lines: the start names the destination that answers them, not a fixed one.
  const deliveryRound = (() => { try { const round = currentDeliveryReview(readLedger(repo, t.name)); return round && deliveryCorrections(round).length ? round : null; } catch { return null; } })();
  let hint = '';
  let rounds = null; if ((free || preYesFindings) && stage === 'open') { try { rounds = roundsSince(readLedger(repo, t.name)); } catch { /* the route refuses it */ } }
  if (owned && (free || preYesFindings) && rounds?.count >= STOP_AT) hint = `\nThe owner's answer is needed first: ${rounds.count} rounds of findings or blocks (entries ${rounds.entries.join(', ')}) have passed since the owner last answered. Show them what keeps failing and why, then pass their words: govkit route ${action} ${t.name} "corrected" --owner "<their words>"\n`;
  else if (owned && preYesFindings) hint = `\nThe plan was reviewed before the owner's yes. Settle the findings, correct the plan, and take govkit route ${action} ${t.name} "corrected" (no second fresh review unless more than half of the Meaning is replaced; then put the reviewed plan to the owner with govkit route ${action} ${t.name} "${PLAN_APPROVED}" --check).\n`;
  else if (owned && free) hint = `\nThe Meaning is unchanged since its approval (${shortOf(repo, free)}). A correction of the tasks needs no owner and no new review: govkit route ${action} ${t.name} "corrected"; it goes to execute, or to the delivery review when every task is delivered.${deliveryRound ? ` A corrected or accepted delivery line is answered by govkit route ${action} ${t.name} "delivery corrected": =review returns to the delivery review, and =<appended task> maps corrected findings to the newly appended grouped remediation task and goes to execute (an accepted line takes =review only; completed original tasks cannot be reopened).` : ''}\nIf you change the Meaning, check the drafts before you ask the owner: govkit route ${action} ${t.name} "${owned}" --check\n`;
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
// yes when the Meaning at HEAD equals the Meaning at the newest `plan written` commit of this plan on its branch.
export function meaningUnchanged(repo, t) {
  const written = writtenPlan(repo, t);
  if (!written) return false;
  const at = ref => { const o = planAtRef(repo, ref, t.name); return o === null ? null : approvedOf(o); };
  const now = at('HEAD'), then = at(written.commit);
  return now !== null && now === then;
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
// The profile line a start of planning prints. At intent/unrated start, only the reading limit is printed (no intake profile warning or comparison).
// Once the change has its place and ratings, the session that starts planning there is its planner, measured against the tier's planner slot the work's ratings give. It stops nothing.
function profileText(ctx, t, stage) {
  if (stage === 'intent') return readingLimitLine(ctx.repo);
  let planning = null, ratings = null, first;
  try { ratings = ratingsOf(ctx.repo, t.name); planning = ratings ? plannerStanding(ctx, t) : null; first = planning ? standingText(ctx, t.name, ratings) : null; } catch { planning = null; }
  if (!planning || !first) return readingLimitLine(ctx.repo);
  const {st, covered} = planning, started = readStart(draftDir(ctx.repo, t, stage));
  // The slot the kit started this change's planner on, from the record of that hand-over.
  let kit = null; try { const h = started?.planner?.hand; if (h) kit = JSON.parse(readFileSync(join(changeFolder(ctx.repo, t.name), HAND, h, 'hand.json'), 'utf8')).profile ?? null; } catch { /* no record: not said */ }
  // Work done in place after its yes: no ask follows, so nothing about the model is put to the owner.
  if (started?.target === t.label && inPlaceOf(started) && started.itemYes?.words)
    return `${standingLine(st)}\nThis session does the work of ${t.name} in place, with no planner, and the owner's yes is recorded: nothing more is asked for this work, its model included.\n${readingLimitLine(ctx.repo)}`;
  const who = `This session is the planner of ${t.name}`, tier = st.called.split('.')[0];
  const tail = st.state === 'enough' ? ' It is on the right slot: ask the owner nothing about its model.'
    : covered ? ' Ask the owner nothing more about its model.'
    : st.state === 'weaker' ? ' The route plan written is refused from it until the owner\'s answer is recorded.' : '';
  return `${first}\n${who}, so it is measured against the ${tier} tier's planner slot (${st.called}) the work's ratings give${kit && kit === st.called ? ', which is the slot the kit started it on' : ''}.${tail}\n${readingLimitLine(ctx.repo)}`;
}
// Whether the planner can be started at the yes that makes the place: the branch and folder are free (the refusals makePlace makes), the host can start a session, and the planner's profile resolves (the first steps of startPlanner). Checked before the route writes, so that when it cannot, this session is compared with the planner's profile as before.
// The line of the item ask that names the planner: its tier, planner slot, model and effort and the ratings that picked it, from the first look. Simple work has it too, since it goes to a planner.
// Empty for work done in place (`inPlace`: its mark), which has no planner, and where the host cannot start a planner.
function plannerLine(ctx, t, look, inPlace = false) {
  if (!look || !canStartPlanner(ctx.launcher) || (inPlace && FACTORS.every(f => look[f]?.rating === 'low'))) return '';
  try {
    const r = resolveRole(ctx.kitRoot, UNIT_WORKFLOW.planning, {repo: ctx.repo, env: ctx.env, plan: t.name, ratings: ratingWords(look), choice: null});
    return r.profile ? `Planner: when you say yes, it starts on the ${r.profile.split('.')[0]} tier's ${r.profile} (${r.provider} · ${r.model}${r.thinking ? ` · ${r.thinking}` : ''}), picked by ${r.profileWhy}.` : '';
  } catch { return ''; }
}
export function checkRatingsHeld(repo, t, tail) {
  // A plan reviewed before the owner's yes has no approval yet: its ratings are held from its first `plan written` on the branch.
  const unapproved = noPlanApproval(repo, t), approval = approvalCommit(repo, t) ?? (unapproved ? writtenFirst(repo, t)?.commit : null); if (!approval) return;
  const thenPlan = parsePlan(planAtRef(repo, approval, t.name) ?? ''), then = thenPlan.ratings, thenModels = thenPlan.intent?.models ?? '';
  if (!then.present && !thenModels) return;
  const trackedRel = artifactAt(repo, approval, t.name)?.path ?? changeFile(t.name);
  // The yes to what is wanted is no approval of the plan's ratings, and a plan not yet approved has none: each rating is held at the highest it has been since, so a raise is not undone without the owner.
  if (unapproved && then.present) for (const c of (git(repo, ['log', '--format=%H', `${approval}..HEAD`, '--', trackedRel], {soft: true}) ?? '').split('\n').filter(Boolean)) {
    const r = parsePlan(planAtRef(repo, c, t.name) ?? '').ratings;
    for (const f of FACTORS) if (RATINGS.indexOf(r[f]?.rating) > RATINGS.indexOf(then[f].rating)) then[f] = r[f];
  }
  const owned = new Set(), log = git(repo, ['log', '--format=%B%x1e', `${approval}..HEAD`, '--grep=^Govkit-Level: '], {soft: true}) ?? '';
  for (const piece of log.split('\x1e')) for (const l of piece.split('\n')) {
    const m = /^Govkit-Level: (.*?) · set by the owner: \S/.exec(l);
    if (m) for (const w of m[1].toLowerCase().split(/[\s,]+/)) owned.add(w);
  }
  const seededFloor = branchRatchetFloor(repo, t, trackedRel);
  if (then.present) for (const f of FACTORS) if (RATINGS.indexOf(seededFloor[f]) > RATINGS.indexOf(then[f].rating)) then[f] = {rating: seededFloor[f], reason: ''};
  const bad = [], badModels = [];
  for (const [where, text] of [['the plan', planAtRef(repo, 'HEAD', t.name)], ['the plan in the worktree', planText(repo, t.name)]]) {
    if (text === null || text === undefined) continue;
    const parsedNow = parsePlan(text), now = parsedNow.ratings, low = rating => RATINGS.indexOf(rating);
    if (then.present) {
      for (const f of FACTORS) if (low(now[f].rating) < low(then[f].rating) && !owned.has(f)) bad.push(`${f} is ${now[f].rating || 'missing'} in ${where}, lower than ${then[f].rating} ${onlyItemYes(repo, t) ? 'since the yes to what is wanted' : unapproved ? 'since the plan was written' : 'at the approval'}`);
      if (now.path.line && !then.path.line && !owned.has('simple')) bad.push(`${where} has a Path line that the approved plan did not`);
    }
    if (thenModels && (parsedNow.intent?.models ?? '') !== thenModels) {
      badModels.push(`Models line in ${where} ("${parsedNow.intent?.models || 'missing'}") differs from the approved/written plan ("${thenModels}")`);
    }
  }
  if (bad.length) throw refuse('rating-lowered', 'stop', `${[...new Set(bad)].join('; ')}, and no \`govkit level\` commit holds the owner's words for it. Put the lines back, or ask the owner and give their words: govkit level ${t.name} <risk|openness|reach> <rating> --owner "<their words>" (or simple).`, tail);
  if (badModels.length) throw refuse('model-tampered', 'stop', `${[...new Set(badModels)].join('; ')} without \`govkit models set\`. Put the Models line back, or record the owner's model choice with \`govkit models set ${t.name} <role> ... --owner "<their words>"\`.`, tail);
}
const pathsOf = (repo, commit) => git(repo, ['show', '--name-only', '--format=', commit]).split('\n').filter(Boolean).join(', ');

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
  const headPlanText = planAtRef(repo, 'HEAD', t.name) ?? '';
  const level = planLevel(headPlanText), delivery = action === 'delivery-review';
  const need = delivery ? needsFresh(repo, {name: t.name, es, dc: started.deliverCheck, base: reviewBase(repo, t)}) : null, yes = delivery ? !!need.fresh : ratedPlan(headPlanText) || level !== 'check';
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
      : decision.why === 'first' ? (ratedPlan(headPlanText) ? `the plan has ratings, so its first review is by a fresh reviewer (level ${level}); run: govkit hand ${t.name} --unit ${action}.` : `the plan's Review line gives this review the level ${level}, which needs an independent review; run: govkit hand ${t.name} --unit ${action}.`)
        : decision.why === 'level' || decision.why === 'post-review-approval' ? `${decision.reason}; the review needs a fresh reviewer: run: govkit hand ${t.name} --unit ${action}.`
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
// What can be planned now: the ready items.
const readyLines = repo => { const l = itemLines(projectItems(repo, defaultOrHead(repo)), {ready: true}); return l.length ? l : ['none']; };

// The commits on the change's branch beyond its base (the default branch); null when that cannot be read.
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
  const tasks = parsePlan(planAtRef(repo, 'HEAD', t.name) ?? '').tasks.filter(x => x.n !== null), ev = es.filter(e => hv(e, 'kind') === 'evidence');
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
    const termsAt = added ? (() => { try { return parsePlan(planAtRef(repo, added, t.name) ?? '').tasks.find(x => x.n === task.n); } catch { return null; } })() : null;
    const termsOfTask = x => x.fresh
      ? JSON.stringify({...assignmentOf(x, {actions: x.actions}), proofText: x.proof, realizes: x.realizes, steps: x.stepsText, where: x.where, profile: x.profile})
      : [x.title, x.realizes, x.stepsText, x.proof, x.read, x.where].join('\n');
    const isTestPath = p => /(^|\/)(tests?|__tests__)\//.test(p) || /\.(test|spec)\.[cm]?[jt]sx?$/i.test(p);
    const redProof = /\b(deliberate(?:ly)?\s+red|red\s+baseline|failed\s+as\s+expected|expected\s+to\s+fail)\b/i.test(proof);
    const scope = genuine && at && added ? (git(repo, ['diff', '--name-only', '-z', '--no-renames', at, added], {soft: true}) ?? '').split('\0').filter(Boolean).filter(p => p !== `plans/${t.name}` && !p.startsWith(`plans/${t.name}/`)) : [];
    const testOnly = scope.length > 0 && scope.every(isTestPath);
    const historicalRed = genuine && redProof && testOnly && !!termsAt && termsOfTask(termsAt) === termsOfTask(task);
    const unchangedTask = genuine && done.has(task.n) && !!termsAt && termsOfTask(termsAt) === termsOfTask(task) && (codeId(repo, t.name, at) === codeId(repo, t.name, added) || codeId(repo, t.name, at) === codeId(repo, t.name, `${added}^`));
    const refreshedAccepted = genuine && done.has(task.n) && !!termsAt && termsOfTask(termsAt) === termsOfTask(task) && run?.state === 'passed';
    if (!afterReview && !settled && !historicalRed && !unchangedTask && !refreshedAccepted)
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
  const {repo, kitRoot} = ctx, l = ctx.launcher, by = `govkit hand ${t.name} --unit ${unit}`;
  const what = unit === 'plan-review' ? 'the plan review, by a fresh reviewer' : 'the delivery review, by a fresh reviewer';
  try {
    let cmd = by;
    if (unit === 'plan-review') {
      const due = handedWork(repo, t, 'plan-review', 'open', null, new Map(), ctx.kitRoot);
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
      const need = needsFresh(repo, {name: t.name, es, dc: auto[0].deliverCheck, base: reviewBase(repo, t), kitRoot: ctx.kitRoot});
      if (!need.fresh) return null;
    }
    const made = hand(ctx, {name: t.name, unit});
    const lines = made.output.split('\n').filter(x => x && !/^started \S+ for .* again: this session started it before/.test(x));
    const a = doc.actions.find(x => x.id === unit);
    return [`${what} was handed:`, ...lines,
      `When the review is back (the host tells this session, or a timed check does): run govkit next ${t.name}, judge the review by its entry, then take one of its routes: ${routesOf(a, followsOf(planText(repo, t.name), false, kitTextOf(repo), loadGatesConfig(repo, {kitRoot}).config))}.`,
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
  let {r, routes} = routeNamed({a, action, name});
  // A step cannot be recorded as done while a worker handed for it is out; the three routes that give a step up stop that worker instead (below, before they commit).
  const givingUp = ['blocked', 'findings', 'withdrawn'].includes(name), outNow = outFor(ctx, {target: t.label, action});
  routeWorkerOutRefusal({action, name, t, outNow});
  if (action === 'planning' && name === PLAN_APPROVED) return planApprovedRun(ctx, opts, {t, stage, branch, doc});
  if (action === 'planning' && name === DONE_IN_PLACE) return doneInPlace(ctx, opts, {t, stage});
  // The plan is drafted in the drafts folder and checked there; the change is opened only on the owner's yes (`govkit open --approved`).
  // At the intent and meaning stages the plan is a draft in the drafts folder (`meaning` here: plan written on that draft, which only checks).
  const gatesLoaded = loadGatesConfig(repo, {kitRoot}), gatesConfig = gatesLoaded.config;
  const meaning = action === 'planning' && stage !== 'open' && name === 'plan written';
  if (meaning && !existsSync(draftPlanPath(draftDir(repo, t, stage))))
    throw refuse('no-plan-draft', 'retry-safe', `the plan is not drafted: govkit draft ${t.name} plan --items <id>[,<id>]; the change is opened only on the owner's yes.`);
  // Simple work whose place was made at the owner's yes to what is wanted: that yes covers the plan. plan written opens the change on it (or on the
  // owner's words, for a plan put to them) and records the plan with no second ask. A plan whose ratings no longer fit the simple path is not covered:
  // with openness low (no design choice) it is recorded and reviewed under that yes, with no owner's words, and then asked on the reviewed plan (reviewFirst below);
  // with openness middle or high it is put to the owner before its review.
  if (meaning && !opts.check && stage === 'meaning' && !revised(draftDir(repo, t, stage), readStart(draftDir(repo, t, stage)))) {
    // Nothing is recorded from a session weaker than the planner's profile the plan's ratings call for, unless a recorded choice of planner covers it: checked before the change is opened.
    const standingNow = plannerStanding(ctx, t);
    if (standingNow?.st.state === 'weaker' && !standingNow.covered) throw weakerRefusal(standingNow, t, name);
    const st = readStart(draftDir(repo, t, stage)), draftText = readFileSync(draftPlanPath(draftDir(repo, t, stage)), 'utf8'), fol = followsOf(draftText, false, kitTextOf(repo), gatesConfig);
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
    && followsOf(readFileSync(draftPlanPath(draftDir(repo, t, stage)), 'utf8'), false, false, gatesConfig)?.way === 'review-first'
    && (stage === 'meaning' || !canStartPlanner(ctx.launcher));
  if (reviewFirst && !opts.check) {
    routeRun(ctx, {...opts, check: true});   // the whole plan, its tasks too, as the route on the branch will check it; nothing is written yet
    const st = readStart(draftDir(repo, t, stage)), draftPath = draftPlanPath(draftDir(repo, t, stage)), planDraft = readFileSync(draftPath, 'utf8');
    const opened = openRun(ctx, {name: t.name, items: (st.items ?? []).join(',')}, {reviewFirst: true});
    let rest;
    try { rest = routeRun(ctx, opts); }
    catch (e) {
      // Nothing was committed on the branch: the plan goes back to the drafts, and the place is as it was before.
      const now = draftDir(repo, t, 'open'), draftName = draftFileFor(planDraft);
      try { rmSync(join(opened.worktree, 'plans', t.name), {recursive: true, force: true}); writeFileSync(join(now, draftName), planDraft); updateStart(now, () => st); } catch { /* the refusal below says what failed */ }
      throw e;
    }
    return {...rest, output: `${opened.output.split('\n').filter(l => /^(opened|worktree): /.test(l)).join('\n')}\nno ask: the plan has no design choice, so it is reviewed before the owner is asked once, on the reviewed plan\n${rest.output}`};
  }
  if (meaning && !opts.check)
    throw refuse('not-open', 'retry-safe', `${stage === 'meaning' ? `the plan of ${t.label} is not approved` : 'no change is open'}, and the owner's yes opens it: check the plan draft (govkit route planning ${t.name} "plan written" --check), ask the owner, then govkit open ${t.name} --items <id>[,<id>] --approved "<their words>"; write the tasks in the worktree and take plan written there.`);
  if (action === 'planning' && stage !== 'intent' && name.startsWith('intent approved'))
    throw refuse('not-at-intent', 'retry-safe', `the change ${CHANGE_PREFIX}${t.name} ${stage === 'open' ? 'is open' : 'has its place, and its item was approved at the yes that made it'}, so the intent is committed with the plan: take plan written; the routes here are plan written, withdrawn, findings, blocked.`);
  // The start record.
  const dir = draftDir(repo, t, stage), planNow = () => meaning ? readFileSync(draftPlanPath(dir), 'utf8') : planText(repo, t.name) ?? '';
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
  if (stage === 'open') {
    checkRatingsHeld(repo, t, NOTHING_COMMITTED);
    if (action === 'plan-review' && name === 'passed') {
      const open = findingsOf(readLedger(repo, t.name)).find(f => f.status === 'open');
      if (open) throw refuse('open-findings', 'stop', `${openLine(open, t.name)}.`, NOTHING_COMMITTED);
    }
  }
  {
    const fol = followsOf(planNow(), action === 'delivery-review' && itemsHoldText(repo, parsePlan(planNow())), kitTextOf(repo), gatesConfig);
    const projected = action === 'planning' ? projectPlanning(doc, planningViewOf(repo, t, stage, readStart(dir))) : a;
    if (action === 'planning' && !['blocked', 'findings', 'withdrawn'].includes(name) && !projected.routes.some(x => x.name === name))
      throw refuse('route-not-due', 'retry-safe', `"${name}" is not due; the routes are: ${routesOf(projected, null)}.`);
    if (action !== 'planning' && !routeDue(a, r, fol, gatesConfig)) throw refuse('route-not-due', 'retry-safe', `"${name}" is decided only by steps that are not due for this work (the plan's ratings put it on the ${fol.path} path); the routes offered are: ${routes.filter(x => routeDue(a, x, fol, gatesConfig)).map(x => x.name).join(', ')}.`);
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
  if (REVIEWED_ACTIONS.includes(action)) checkReviewedPlan(repo, t, NOTHING_COMMITTED);
  else if (action === 'planning' && name === 'delivery corrected') checkReviewedPlan(repo, t, NOTHING_COMMITTED, {forDeliveryCorrected: true});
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
  const askFirstNow = action === 'planning' && stage === 'open' && followsOf(planNow(), false, false, gatesConfig)?.way === 'ask-first';
  const preYes = action === 'planning' && stage === 'open' && !askFirstNow && (planUnapproved(repo, t) || (onWritten && !!started.reviewFirst && !hasApproval(repo, t) && !writtenPlan(repo, t)));
  // `plan written` is for a Meaning that changed and for the first writing of the tasks: once the plan was reviewed, a Meaning as approved goes by `corrected`.
  const approvedBase = onWritten && !drafted ? approvedMeaning(repo, t) : null;
  const simpleOnlyItem = onWritten && !drafted && onlyItemYes(repo, t);
  const free = approvedBase && !(simpleOnlyItem && (followsOf(planNow(), false, false, gatesConfig)?.path !== 'simple' || protectedChanges(approvedPlan(repo, t), planNow()).length)) ? approvedBase : null;
  const preYesMeaningDiff = () => {
    const last = trailersWhere(repo, refOf(t), '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.target === t.label);
    if (!last) return null;
    const was = approvedOf(planAtRef(repo, last.commit, t.name) ?? ''), now = approvedOf(planNow());
    return {last, was, now, diff: was !== null && now !== null ? lineDiff(was, now) : null};
  };
  if (free && !preYes && reviewedSinceWritten(repo, t))
    throw refuse('use-corrected', 'retry-safe', `the Meaning is unchanged since its approval and the plan was reviewed, so a correction of the tasks needs no owner and no new review: take the route corrected (govkit route planning ${t.name} corrected).`);
  if (onWritten && preYes && reviewedSinceWritten(repo, t)) {
    const m = preYesMeaningDiff();
    if (!m?.diff || m.diff.changed * 2 <= m.diff.length)
      throw refuse('use-corrected', 'retry-safe', `the plan was reviewed before the owner's yes and at most half of the Meaning changed since that review (${m?.last ? shortOf(repo, m.last.commit) : 'last review'}), so no second fresh review is needed: take the route corrected (govkit route planning ${t.name} corrected), then put the reviewed plan to the owner.`);
  }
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
    let rs; try { rs = roundsSince(readLedger(repo, t.name), name === 'delivery corrected' ? 'delivery-review' : 'latest'); } catch (e) { throw refuse('ledger-unreadable', 'stop', firstLine(e), NOTHING_WRITTEN); }
    if (rs.count < STOP_AT) return;
    if (!collapse(opts.owner)) throw refuse('owner-action', 'owner-action', `${name} is refused: ${rs.count} rounds of findings or blocks (ledger entries ${rs.entries.join(', ')}) have passed since the owner last answered. Show the owner what keeps failing and why, and ask how to go on; then take the route again with --owner "<their words>", which records their answer and starts the count again.`, NOTHING_WRITTEN);
    answered = rs;
  };
  if (action === 'planning' && stage === 'open' && (corrects || name === 'delivery corrected')) thirdRound();
  const unansweredRound = () => {
    if (collapse(opts.owner)) return false;
    try { return roundsSince(readLedger(repo, t.name), name === 'delivery corrected' ? 'delivery-review' : 'latest').count >= STOP_AT; } catch { return false; }
  };
  const declareDispositions = (lines, tasks, reviewEntry, extra = {}) => dispositionsOf({declared, lines, tasks, reviewEntry, ...extra});
  const roundLine = () => { const round = currentDeliveryReview(readLedger(repo, t.name)); return {round, lines: deliveryCorrections(round)}; };
  if (corrects && opts.unchanged !== undefined) throw refuse('unchanged-refused', 'retry-safe', '--unchanged belongs to the route plan written.');
  // `corrected`: tasks corrected with the Meaning as approved, after a plan review; it goes on from the step that raised the finding, to execute or, when every task is delivered, to the delivery review.
  let corrected = null;
  if (corrects && preYes) {
    // A correction before the owner's yes: the Meaning may change too. A fresh reviewer reads it again only when more than half of the Meaning was replaced since
    // the last review; then it goes by plan written. No delivery mapping belongs here: the delivery review has not happened.
    if (declared !== null) throw refuse('bad-disposition', 'retry-safe', `--disposition answers a corrected or accepted delivery line of a delivery review, and this correction comes before the owner's yes, so there is none. Nothing was written.`, NOTHING_WRITTEN);
    if (!reviewedSinceWritten(repo, t)) throw refuse('meaning-changed', 'retry-safe', `no plan review was routed since the plan was written: the plan is reviewed before it is corrected.`);
    const {last, was, now, diff: d} = preYesMeaningDiff() ?? {};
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
      const stands = standingPlan(repo, t), then = stands ? planAtRef(repo, stands.commit, t.name) : null;
      const doneNow = doneTasksNow();
      const diff = then ? appendOnlyDiff(then, planNow()) : null;
      const completedTasks = new Set(doneNow.keys());
      disposition = declareDispositions(lines, all, round.number, {
        completedTasks,
        appendedTasks: diff?.ok ? diff.appended : null,
      });
      if (then === null || (!taskTermsChanged(then, planNow()) && !(diff?.ok && diff.appended.length > 0)))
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
    const all = parsePlan(planNow()).tasks.filter(x => x.n !== null), done = doneTasksNow();
    const stands = standingPlan(repo, t), then = stands ? planAtRef(repo, stands.commit, t.name) : null;
    const diff = appendOnlyDiff(then, planNow());
    if (!diff.ok)
      throw refuse('bad-disposition', 'retry-safe', `delivery corrected only allows appending a single grouped remediation task with all prior terms unchanged (${diff.reason}). Nothing was written.`, NOTHING_WRITTEN);
    if (round && (lines.length || declared !== null) && !(unansweredRound() && declared === null)) {
      if (!lines.length) throw refuse('bad-disposition', 'retry-safe', `the newest delivery review (entry ${round.number}) left no corrected or accepted delivery line, so --disposition has nothing to answer; a plan or task point goes by corrected. Nothing was written.`, NOTHING_WRITTEN);
      disposition = declareDispositions(lines, all, round.number, {
        completedTasks: new Set(done.keys()),
        appendedTasks: diff.appended,
      });
    } else if (declared !== null) throw refuse('bad-disposition', 'retry-safe', 'there is no delivery review entry whose corrected or accepted delivery lines this disposition could answer. Nothing was written.', NOTHING_WRITTEN);
    // A settlement that touches the tasks or the Meaning was refused above; separated accepted, dropped and note lines are never work.
    const {to} = correctedTo({tasks: all, delivered: [...done.keys()], reopened: disposition?.tasks.size ?? 0});
    r = {...r, to};
  }
  // On the simple path nothing is reviewed: the plan written goes to execute.
  if (onWritten && followsOf(planNow(), false, false, gatesConfig)?.path === 'simple') r = {...r, to: 'execute'};
  // A plan review that passes a plan the owner has not approved goes to planning, which puts the reviewed plan to them; nothing is built before.
  const toAsk = action === 'plan-review' && name === 'passed' && stage === 'open' && planUnapproved(repo, t);
  if (toAsk) r = {...r, to: 'planning'};
  // `plan written --unchanged "<why>"`: a Meaning changed only in wording or an implementation detail, on a plan that holds an approval, goes back without the owner;
  // the reason is recorded in the commit's trailer and judged by the next plan review.
  const reason = opts.unchanged;
  if (reason !== undefined) {
    if (!onWritten) throw refuse('unchanged-refused', 'retry-safe', '--unchanged belongs to the route plan written.');
    if (opts.owner !== undefined) {
      let n = 0; try { n = roundsSince(readLedger(repo, t.name), 'plan-review').count; } catch { /* not counted here */ }
      throw refuse('unchanged-refused', 'retry-safe', `give --owner or --unchanged, not both: --unchanged is for a Meaning that needs no owner.${n >= STOP_AT ? ' After two rounds a change of wording goes as a revised Meaning, put to the owner: take plan written with --owner and no --unchanged.' : ''}`);
    }
    if (typeof reason !== 'string' || reason.trim() === '' || /[\r\n<>]/.test(reason))
      throw refuse('bad-reason', 'retry-safe', '--unchanged needs a reason in one line, with no "<" or ">": say what in the Meaning changed and why it is not a change of meaning.');
  }
  if (reason !== undefined && preYes) throw refuse('unchanged-refused', 'retry-safe', `the plan is not approved yet, so a changed Meaning needs no owner and no --unchanged: take plan written without it.`);
  const wording = reason !== undefined && !free ? (drafted || followsOf(planNow(), false, false, gatesConfig)?.path === 'simple' ? null : hasApproval(repo, t) ? reason.trim() : null) : null;
  if (reason !== undefined && !free && wording === null)
    throw refuse('unchanged-refused', 'retry-safe', drafted ? 'an item or a purpose is drafted: that needs the owner, so take plan written with --owner.' : followsOf(planNow(), false, false, gatesConfig)?.path === 'simple' ? 'the work is on the simple path, whose yes was to what is wanted: a plan that goes outside its item needs the owner, so put it to them and take plan written with --owner.' : 'the plan ledger holds no approval of the Meaning: it needs the owner, so take plan written with --owner.');
  if (wording !== null) {
    const was = approvedPlan(repo, t), differs = was === null ? [] : protectedChanges(was, planText(repo, t.name) ?? '');
    if (differs.length) throw refuse('unchanged-refused', 'retry-safe', `${differs.length > 1 ? 'the lines' : 'the line'} ${differs.map(l => `"${l}"`).join(', ')} differ${differs.length > 1 ? '' : 's'} from the approved Meaning; that is not a change in wording (a wording change is possible only in Decisions and Research relied on), so take plan written with --owner.`);
  }
  const deferredItems = !askFirstNow && (reviewFirst || preYes && (onWritten || corrects));
  const ownerless = !!free || wording !== null || corrects || (!askFirstNow && preYes && onWritten);
  const folHere = followsOf(planNow(), false, false, gatesConfig);
  const hasGate7Veto = action === 'completion' && name === 'accepted' && (() => {
    try {
      const text = planNow(), parsed = parsePlan(text);
      if ((parsed.shown?.rows ?? []).some(row => row.confirmedBy === 'owner')) return true;
      let ledgerEntries = [];
      try { ledgerEntries = parseLedger(readLedger(repo, t.name)).entries; } catch { /* none */ }
      if (ledgerEntries.some(e => hv(e, 'kind') === 'waiver' || /^waived:\s*(?!none\b)\S/im.test(e.raw ?? ''))) return true;
      if (findingsOf(readLedger(repo, t.name)).some(f => f.status === 'open')) return true;
      const rev = [...ledgerEntries].reverse().find(e => hv(e, 'kind') === 'delivery-review');
      const revCheck = rev ? recordedCheck(rev) : null;
      const reviewed = reviewedPlan(repo, t), written = writtenPlan(repo, t);
      const checkBase = (reviewed || written) ? reviewBase(repo, t) : defaultOrHead(repo);
      const tip = commitOf(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`) ?? commitOf(repo, 'HEAD');
      const readiness = tip && checkBase ? reviewReadiness(repo, t, {base: checkBase, held: started?.deliverCheck ?? null, kitRoot}) : {ready: false};
      const recRun = readRun(repo, t.name);
      if (!readiness.ready && recRun && !['starting', 'running', 'waiting', 'queued'].includes(recRun.state)) return true;
      if (revCheck && !readiness.ready) {
        const expected = projectInputs(repo, {name: t.name, base: checkBase, snapshot: codeId(repo, t.name, tip)});
        if (!projectCoverage({...revCheck, code: undefined, onto: undefined}, {...expected, policyDigest: gatesLoaded.digest}, {allowNone: true})) return true;
      }
      const baseTip = defaultOrHead(repo);
      const preLimits = (() => { try { return changesBetween((ref, p) => readAt(repo, ref, p), baseTip, tip); } catch { return null; } })();
      if (preLimits && limitsChanged(preLimits)) return true;
    } catch { return true; }
    return false;
  })();
  const onlyLimitSimple = action === 'completion' && name === 'accepted' && folHere?.path === 'simple' && Boolean(opts.owner) && !opts.check && (() => {
    try {
      const tip = commitOf(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`) ?? commitOf(repo, 'HEAD');
      const pre = changesBetween((ref, p) => readAt(repo, ref, p), defaultOrHead(repo), tip);
      return Boolean(pre && limitsChanged(pre));
    } catch { return false; }
  })();
  const simpleEnd = action === 'completion' && name === 'accepted' && folHere?.path === 'simple' && (!hasGate7Veto || onlyLimitSimple);
  const deferGate7ToComplete = action === 'completion' && name === 'accepted' && folHere?.path === 'simple' && !opts.owner && !opts.check;
  const stopped = ownerRoutes(a, folHere).includes(name) && !ownerless && !simpleEnd, kept = corrected ?? (free ? `the Meaning is unchanged since its approval (${shortOf(repo, free)}): no approval is needed to send the corrected tasks back` : wording !== null ? `the Meaning was changed in wording only, as you say: ${wording}; the plan review judges it` : null);
  // A route decided by a step that stops for the owner needs the owner's words, whatever drafts there are.
  // The owner's yes given at `open` stands for the first `plan written`, while the Meaning is as it was when they said it (the rest is held by the check's fingerprints).
  // Simple work opened on the owner's yes to what is wanted (`yesItem`): that yes covers its plan while the plan is on the simple path; no check of it is asked for.
  // The check of such a plan at the meaning stage: nothing is put to the owner; the route opens the change and records it.
  const itemCovered = !drafted && meaning && stage === 'meaning' && opts.owner === undefined && !!started.itemYes?.words && folHere?.path === 'simple';
  const byItem = !drafted && onWritten && stopped && opts.owner === undefined && !!started.yesItem?.words && !hasApproval(repo, t) && folHere?.path === 'simple';
  const yes = byItem ? collapse(started.yesItem.words) : onWritten && stopped && opts.owner === undefined && started.approved && !hasApproval(repo, t)
    && (started.yesFor === sha1(approvedOf(planNow()) ?? '') || (isChangeFormat(planNow()) && (started.yesFor === hashSections(planNow()).plan.meaning || started.yesFor === hashSections(withoutLevel(planNow())).plan.meaning))) ? collapse(started.approved) : '';
  const owner = cleanOwnerWords(opts.owner) || yes;
  if (stopped && !owner && !opts.check && !deferGate7ToComplete) {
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
  for (const d of draftsOf(doc, action, stage === 'open' || meaning).filter(x => !draftNotDue(a, x, folHere) && !(action === 'completion' && name === 'accepted' && folHere?.path === 'simple' && x.entry === 'completion'))) {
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
      if (route !== 'pending' && route !== name && !(action === 'execute' && name === 'blocked' && d.entry === 'evidence' && route === 'delivered' && /^done$/i.test(String(hv(e, 'outcome') ?? '').trim()))) throw refuse('entry-elsewhere', 'retry-safe', `${d.file}: its "route" is "${route}" but this call takes "${name}".`);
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
    if (d.id === 'governance-ledger' && d.entry === 'approval' && wants) raw = fillIntentApproval(raw, intent);
    if (d.id === 'governance-ledger' && d.entry === 'approval' && wants) { const shown = intentShown(intentSpecWithBaseline(repo, intent, raw, look, plannerLine(ctx, t, look, Boolean(started.inPlace)), {start: phaseOneApproval ? selected : undefined, inPlace: Boolean(started.inPlace), actions: knownActions(raw)})); raw = raw.replace(/(^## Shown to the owner\n)([\s\S]*?)(?=\n?^## |(?![\s\S]))/m, (all, head) => `${head}${shown}`); }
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
    const planTasks = parsePlan(planNow()).tasks.filter(x => x.n !== null);
    const hereTasks = new Set(planTasks.filter(x => x.where === 'here').map(x => x.n));
    if (hereTasks.size) {
      const earlierExtra = extra.filter(e => !hereTasks.has(Number(hv(e, 'task'))));
      const refreshed = refreshStaleProofs(repo, t.name, {plan: planNow(), tree: worktreeTree(repo), extra: earlierExtra, env});
      if (!refreshed.ok) throw refuse('evidence-stale', 'retry-safe', `${refreshed.finding}; nothing was committed.`);
    }
  }
  // No route past an open finding of the plan's ledger (settled with `govkit finding settle`) or of a draft being committed.
  if (['plan written', 'corrected', 'delivery corrected', 'delivered', 'accepted'].includes(name) && stage === 'open') {
    const open = [...findingsOf(readLedger(repo, t.name)), ...entries.filter(x => x.d.id === 'plan-ledger').flatMap(x => findingsOf(x.raw, x.d.file))].find(f => f.status === 'open');
    if (open) throw refuse('open-findings', 'retry-safe', `${openLine(open, t.name)}.${(simpleEnd || deferGate7ToComplete) ? ' Nothing was merged: the work is simple, which merges on the owner\'s yes given at the plan, and it cannot with a finding open; the owner is to be asked what to do with it (a finding that cannot be settled within what they approved stops the work for them).' : ''}`);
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
  const wrote = action === 'planning' && (name === 'plan written' || corrects) ? checkPlanWritten(ctx, {t, started, intent, entries, text: planNow(), forAsk: meaning && !reviewFirst, partly: !!opts.check && stopped && !reviewFirst && followsOf(planNow(), false, false, gatesConfig)?.path !== 'simple'}) : null;
  const putToOwner0 = list => {
    const approvals = list.filter(x => x.d.entry === 'approval'), gov = approvals.find(x => x.d.id === 'governance-ledger'), pl = approvals.find(x => x.d.id === 'plan-ledger');
    // A plan of simple work is put to the owner only when it goes outside its item or on their word (its one ask was the ask about what is wanted):
    // it is then asked as the ask on a plan of any other work, composed below.
    // An intent approval and a plan approval put together are one text: the items, how it will be built, one "If you say yes".
    if (gov && pl && wants) {
      const rc = hv(parseLedger(pl.raw).entries[0], 're-check'), plan = parsePlan(planNow()), sizes = kitProofOf(repo, plan)?.sizes, slots = resolveProfiles({kitRoot, repo, env});
      const spec = intentSpecWithBaseline(repo, intent, gov.raw, look, plannerLine(ctx, t, look, Boolean(started.inPlace)));
      const body = hv(parseLedger(pl.raw).entries[0], 'approved') === 'revised meaning'
        ? [...intentParts(spec).blocks, revisedShown(approvedPlan(repo, t) ?? '', planNow(), {sizes, slots})].filter(Boolean).join('\n\n')
        : askShown(spec, plan, {sizes, slots});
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
  // The section digests and checked inputs of what the owner is shown (docs/action-command.md, "What `route` checks", item 5).
  const checkInputs = () => {
    if (!CHECKED_ROUTES.includes(name) || !stopped) return null;
    const textNow = planNow(), isChange = Boolean(textNow && isChangeFormat(textNow));
    const secKeys = name.startsWith('intent approved') ? ['intent']
      : name === 'plan written' ? ['intent', 'plan.meaning', 'plan.exceptions']
      : name === 'accepted' ? ['delivery'] : [];
    const sections = isChange && secKeys.length ? checkedSectionsFor(hashSections(textNow), secKeys) : null;
    const drafts = {};
    for (const x of [...intent.purposes, ...intent.items]) drafts[x.file] = sha1(x.text);
    for (const c of collected) if (c.entry !== 'completion') drafts[c.file] = printOf(c.file, c.text, () => {
      const pl = parsePlan(textNow), sizes = kitProofOf(repo, pl)?.sizes, slots = resolveProfiles({kitRoot, repo, env});
      if (c.id === 'plan-ledger' && c.entry === 'approval' && hasApproval(repo, t)) return revisedShown(approvedPlan(repo, t) ?? '', textNow, {sizes, slots});
      return planShown(pl, {sizes, slots});
    });
    if (phaseOneApproval) {
      drafts['what starts now and its ratings'] = sha1(JSON.stringify({selected, look, inPlace: started.inPlace ?? null}));
      const spec = intentSpecWithBaseline(repo, intent, '', look, plannerLine(ctx, t, look, Boolean(started.inPlace)), {start: selected, inPlace: Boolean(started.inPlace)});
      drafts['ordering recommendation'] = sha1(JSON.stringify({selected, order: spec.items.map(x => x.id)}));
      drafts['ratings'] = sha1(JSON.stringify({look, inPlace: started.inPlace ?? null}));
      drafts['approval metadata'] = sha1(JSON.stringify({items: intent.items.map(x => x.id), purposes: intent.purposes.map(p => p.capability)}));
    }
    if (name === 'plan written') {
      if (!isChange) drafts[meaningKeyFor(t.name, {isChange: false})] = sha1(approvedOf(textNow) ?? '');
      if (ratingLinesOf(textNow)) drafts[ratingsKeyFor(t.name)] = sha1(ratingLinesOf(textNow));
      const pl = parsePlan(textNow);
      drafts['approval metadata'] = sha1(JSON.stringify({items: pl.items, hasApproval: hasApproval(repo, t)}));
      for (const id of pl.items) {
        const itemText = NAME.test(id) ? readRecord(repo, itemFile(id)) : null;
        if (itemText !== null) drafts[`item:${id}`] = sha1(itemText);
      }
    }
    if (name === 'accepted') {
      if (ratingLinesOf(textNow)) drafts[ratingsKeyFor(t.name)] = sha1(ratingLinesOf(textNow));
      const pl = parsePlan(textNow);
      drafts['the commit reviewed'] = reviewedPlan(repo, t)?.commit ?? commitOf(repo, 'HEAD') ?? '';
      drafts['approval metadata'] = sha1(JSON.stringify({items: pl.items, route: name}));
      for (const id of pl.items) {
        const itemText = NAME.test(id) ? readRecord(repo, itemFile(id)) : null;
        if (itemText !== null) drafts[`item:${id}`] = sha1(itemText);
      }
    }
    return {sections, drafts};
  };
  const storeCheck = () => { const got = checkInputs(); if (got) updateStart(dir, cur => ({...(cur ?? started), check: {group: checkGroup(name), at: checkedAt, policyDigest: gatesLoaded.digest, ...(got.sections ? {sections: got.sections} : {}), drafts: got.drafts}})); };
  if (!opts.check && !earlier && CHECKED_ROUTES.includes(name) && stopped && !byItem && !deferGate7ToComplete) {
    const got = checkInputs();
    routeCheckGate({action, name, t, stopped, byItem, sections: got?.sections, drafts: got?.drafts, policyDigest: gatesLoaded.digest, was: started.check});
  }
  if (wrote?.pending.length) {
    storeCheck();
    const said = `meaning checked; tasks not yet written: ${wrote.pending.slice(0, 8).join('; ')}${wrote.pending.length > 8 ? ` (+${wrote.pending.length - 8} more)` : ''}. The Meaning's fingerprint was stored. The command wrote the approval entry from the plan; show the owner the text below unchanged (${askFile(entries)}); ${meaning ? `on their yes open the change (govkit open ${t.name} --items ${(started.items ?? []).join(',')} --approved "<their words>"), write the tasks in the worktree, then take the route there (the owner's yes given at open is used while the Meaning is unchanged).` : 'after their answer write the tasks, then take the route with --owner.'}\n\n${putToOwner(entries)}\n\n${stepText(doc, kitRoot, 'develop-plan')}`;
    if (opts.check) return {output: `check passed for the Meaning: ${said}\n`, check: true};   // the owner's ask comes from this command, which succeeds
    throw refuse('plan-invalid', 'retry-safe', said);
  }
  // ---- Commit.
  // A review that passes records the version of each of the plan's items it saw.
  const simpleWritten = onWritten && followsOf(planNow(), false, false, gatesConfig)?.path === 'simple';
  const reviewedItems = (action === 'plan-review' && name === 'passed') || corrects ? `Govkit-Items: ${itemsTrailer(itemBlobs(repo, parsePlan(planAtRef(repo, 'HEAD', t.name) ?? '').items))}\n`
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
    let done = null, lastAllocated = [];
    const projected = ledgerCount(readRecord(repo, RESEARCH_FILE));
    for (let attempt = 1; attempt <= 3 && !done; attempt++) {
      const texts = new Map(), allocated = [], positions = [];
      // The research entries of this route take the next ledger numbers; a report's draft positions in `answers:` and a plan's projected
      // citations follow the numbers this attempt gets from the latest ledger, so a competing append cannot leave either pointing elsewhere.
      for (const x of onRecords) {
        const p = pathOf(x.d, t), at = texts.has(p) ? texts.get(p) : readRecord(repo, p) ?? '';
        let raw = x.raw;
        if (x.d.id === 'research') {
          const n = Math.max(0, ...parseLedger(at).entries.map(e => e.number ?? 0)) + 1;
          if (x.d.entry === 'report') raw = remapAnswers(raw, positions);
          if (x.d.entry === 'question') positions.push(n);
          allocated.push(n);
        }
        texts.set(p, appendEntry(at, raw));
      }
      lastAllocated = allocated;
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
    // A plan drafted before the append cited the numbers it would get then; where a competing append moved them, the citations follow.
    const moved = new Map(lastAllocated.map((n, i) => [projected + i + 1, n]).filter(([a, b]) => a !== b));
    if (moved.size) for (const pf of [draftPlanPath(dir), ...(stage === 'open' ? [(rel => rel ? join(repo, rel) : null)(resolveWorktreePath(repo, t.name))] : [])]) {
      let cur = null; try { cur = pf && readFileSync(pf, 'utf8'); } catch { /* none */ }
      const next = cur ? remapCitations(cur, moved) : cur;
      if (next && next !== cur) writeFileSync(pf, next);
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
      if (original === null) text = appendPhaseOneSeedEntries(ctx, t, text, started);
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
    const changeRel = action === 'delivery-review' && name === 'passed' && mine.length && isChangeFormat(planNow()) ? changeFile(t.name) : null;
    let changeWas = null;
    if (changeRel) {
      try { changeWas = readFileSync(join(repo, changeRel), 'utf8'); } catch { changeWas = null; }
      if (changeWas !== null) {
        const pl = parsePlan(changeWas), rb = reviewBase(repo, t), chg = rb ? filesSince(repo, rb) : [];
        let evs = []; try { evs = parseLedger(readLedger(repo, t.name)).entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { /* none */ }
        const gotItems = planItems(repo, pl.items, defaultOrHead(repo)).items;
        const rows = confirmRows(gotItems, pl, baselineOfItems(repo, gotItems));
        const raised = followUpsOf(repo).filter(f => f.seenIn === t.name);
        const delBody = [
          '## Diff summary', ...(chg.length ? chg.map(f => `- \`${f}\``) : ['- none']), '',
          '## What the agent proved', ...(evs.length ? evs.map(e => `- task ${hv(e, 'task')}: ${hv(e, 'outcome') || 'done'}${hv(e, 'summary') ? ` — ${hv(e, 'summary')}` : ''}`) : ['- none']), ...(dc?.state ? [`- delivery check: ${dc.state}`] : []), '',
          '## Human acceptance', ...(rows.length ? rows.map((row, i) => `${i + 1}. ${row.key} (${row.by}): ${row.text}`) : ['1. none']), '',
          '## Follow-ups raised', ...(raised.length ? raised.map(f => `- ${f.id} (${f.status}): ${f.summary}`) : ['- none']), '',
          '## What acceptance does', `- Merge ${CHANGE_PREFIX}${t.name} into ${defaultName(repo)}, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.`,
        ].join('\n');
        const delBlock = `# Delivery\n\n${delBody}\n`;
        const nextText = /^ {0,3}# Delivery(?:[ \t]+#*[ \t]*)?$/m.test(changeWas)
          ? changeWas.replace(/^ {0,3}# Delivery(?:[ \t]+#*[ \t]*)?[\s\S]*/m, delBlock)
          : `${changeWas.trimEnd()}\n\n${delBlock}`;
        writeFileSync(join(repo, changeRel), nextText);
      }
    }
    const review = isReview(a), spec = review && mine.length ? ['--', rel, ...(timesRel ? [timesRel] : []), ...(changeRel ? [changeRel] : [])] : [];
    const saved = git(repo, ['write-tree'], {soft: true})?.trim() || null;   // the index as the user left it
    try {
      if (review) { if (mine.length) git(repo, ['add', '--', rel, ...(timesRel ? [timesRel] : []), ...(changeRel ? [changeRel] : [])]); } else git(repo, ['add', '-A']);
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
      if (changeRel && changeWas !== null) writeFileSync(join(repo, changeRel), changeWas);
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
      spaces.push(`made: ${CHANGE_PREFIX}${t.name} (nothing committed on it until the route done in place records the edit, under the owner's yes to what is wanted)`, `made: ${place.wt}`, ...(place.ws ? [place.ws] : []), phaseCard(doc, kitRoot, {view: 'expanded', delta: true}), inPlaceLocation(place.wt));
    } catch (e) { spaces.push(`place: not made (${firstLine(e.message ?? e)}); the drafts stay in ${dir}`); }
    if (place) bindContinuation(ctx, t, place.wt);
  }
  if (heldInPlace) spaces.push(`The owner's yes is recorded and ${t.label} stays marked as done in place. This route holds the work: it opened nothing.`,
    `Unless the owner said to hold it, open the change for the edit now, with no new ask and no plan (when they said to hold it, do this once they say to go on): ${inPlaceOpen(t, selected)}`,
    `Then make the edit in the folder that names and close it: govkit route planning ${t.name} "${DONE_IN_PLACE}"`);
  if (carryOn && stage === 'intent' && !inPlaceOf(started)) {
    const ids = selected, gov = entries.find(x => x.d.id === 'governance-ledger' && x.d.entry === 'approval');
    const itemYes = simpleYes && owner ? {words: owner, shown: gov ? shownBlock(gov.raw) : ''} : null;
    const itemRecords = ids.map(id => intent.overlay[id]?.parsed ?? intent.view?.all?.[id]?.parsed).filter(Boolean);
    const capabilityDeltas = itemRecords.flatMap(it => (it.capabilities ?? []).filter(c => !c.noChange).map(c => c.name));
    let planDraftFiles = [];
    try {
      const pt = planNow();
      if (pt) {
        const pp = parsePlan(pt);
        planDraftFiles = [...new Set([...(pp.tasks ?? []).flatMap(tk => (tk.write ?? []).map(x => typeof x === 'string' ? x : x.path)), ...(pp.affected?.parts ?? []).map(p => p.path)].filter(Boolean))];
      }
    } catch { /* none */ }
    const itemFiles = itemRecords.flatMap(it => pathsIn(it.whatChanges ?? '', false).map(p => p.path));
    const wsFiles = planDraftFiles.length ? planDraftFiles : [...new Set(itemFiles)];
    const wsRatings = look ? {risk: look.risk?.rating, openness: look.openness?.rating, reach: look.reach?.rating} : {};
    const wsDecision = workspaceDecision({files: wsFiles, ratings: wsRatings, capabilityDeltas}, gatesConfig);
    const inSession = !wsDecision.isolated;
    try {
      place = makePlace(ctx, t, {dir, started: readStart(dir), items: ids, inSession, ...(itemYes ? {record: {itemYes}} : {})});
      spaces.push(`made: ${CHANGE_PREFIX}${t.name} (nothing committed on it until ${simpleYes ? "its plan is recorded, under the owner's yes to what is wanted" : "the owner's yes to the plan"})`, `made: ${place.wt}`, ...(place.ws ? [place.ws] : []));
    } catch (e) { spaces.push(`place: not made (${firstLine(e.message ?? e)}); the drafts stay in ${dir}, and govkit open makes it at the plan's yes`); }
    if (place) {
      if (inSession) {
        spaces.push(`workspace: in-session (isolated worktree ${place.wt}; no second planner)`, `Go on in the change's folder: cd ${place.wt}`);
      } else {
        planner = startPlanner(ctx, {t, wt: place.wt, items: ids, firstLook: look, owner, simple: simpleYes});
        if (!planner.ok) bindContinuation(ctx, t, place.wt);
        if (planner.ok) spaces.push(...planner.lines, `This session writes nothing more for ${t.name}: its planner owns it from here, and the owner talks to it in the workspace ${t.name}.`);
        else if (planner.state === 'cannot') spaces.push(`planner: not started (${planner.why}); this session carries on as the planner`, `Go on in the change's folder: cd ${place.wt}`);
        else spaces.push(...plannerNotStarted(t, place.wt, ids, planner));
      }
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
  if (carryOn && !handedOn && !inPlaceMade) out.push(phaseCard(doc, kitRoot, {view: 'expanded', delta: true}), '', `Then: govkit draft ${t.name} plan --items ${selected.join(',') || '<id>'}`);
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
  if (!planUnapproved(repo, t)) throw refuse('not-due', 'retry-safe', `${name} is for a plan reviewed before the owner was asked, and ${noPlanApproval(repo, t) ? `the plan of ${t.label} needs no separate plan approval` : `the plan of ${t.label} is already approved`}; there is no ask on a reviewed plan to record.`, NOTHING_COMMITTED);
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
  let recheck = '';
  try { recheck = hv(parseLedger(readFileSync(join(dir, 'plan-ledger.approval.md'), 'utf8')).entries[0], 're-check') ?? ''; } catch { /* no approval draft */ }
  if (!/^in context: \S.*$/.test(recheck) || !freshPlanDecision({repo, t, nowText: text}).meaningChanged) recheck = '';
  const reviewedText = reviewedShown(plan, reviewOf(repo, t), {sizes: kitProofOf(repo, plan)?.sizes, delivered, slots: resolveProfiles({kitRoot, repo, env}), recheck});
  const shown = intent.items.length ? [...intentParts(intentSpecWithBaseline(repo, intent)).blocks, reviewedText].join('\n\n') : reviewedText;
  const isChange = isChangeFormat(text);
  const sections = isChange ? checkedSectionsFor(hashSections(text), ['intent', 'plan.meaning', 'plan.exceptions']) : null;
  const prints = {
    ...(!isChange ? {[meaningKeyFor(t.name, {isChange: false})]: sha1(approvedOf(text) ?? '')} : {}),
    [ratingsKeyFor(t.name)]: sha1(ratingLinesOf(text) ?? ''),
    [askKey]: sha1(shown),
    'the commit reviewed': head,
    'approval metadata': sha1(JSON.stringify({items: plan.items, head})),
    ...Object.fromEntries(plan.items.map(id => { const r = NAME.test(id) ? readRecord(repo, itemFile(id)) : null; return r !== null ? [[`item:${id}`, sha1(r)]] : []; }).flat()),
    ...Object.fromEntries(intent.items.map(x => [x.file, sha1(x.text)])),
  };
  const cmd = `govkit route planning ${t.name} "${name}"`;
  if (opts.check) {
    const at = new Date().toISOString(), ask = join(dir, 'owner-text.md');
    mkdirSync(dir, {recursive: true}); writeFileSync(ask, `Put this to the owner:\n\n${shown}\n`);
    updateStart(dir, cur => ({...(cur ?? started), check: {group: name, at, ...(sections ? {sections} : {}), drafts: prints}}));
    return {output: [`check passed: planning for ${t.label}: ${name} can be taken.`, `would commit on ${branch}: ${planLedger(t.name)} (the plan's approval entry, with the owner's words)`,
      `the text to show: ${shownPath(ctx, ask)}`, '', 'Put this to the owner:', '', shown, '',
      `Ask the owner, then: ${cmd} --owner "<their words>"`, `If they choose to approve and hold, take the route with their words, then hold it ${holdWhen}: govkit hold ${t.name} --owner "<their words>".`].join('\n') + '\n', check: true};
  }
  const owner = cleanOwnerWords(opts.owner);
  if (!owner) throw refuse('needs-owner', 'owner-action', `${name} is decided by the owner; check it (${cmd} --check), put the reviewed plan to them, then pass their words: --owner "<their words>".`, NOTHING_COMMITTED);
  const was = started.check;
  routeCheckGate({action: 'planning', name, t, stopped: true, byItem: false, sections, drafts: prints, was});
  let raw = newEntry(kitRoot, 'plan-ledger', 'approval', {plan: t.name, action: 'planning', route: name, date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD')});
  raw = setHeader(raw, 'authority', owner);
  if (recheck) raw = setHeader(raw, 're-check', recheck);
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


// The follow-ups each approved item lists under "Follow-ups taken up" are set taken with the item's id, with the owner's words. One
// annotated "(answered …)" was answered some other way: it is left, and listed. An offered one is covered by the owner's words on the route.
function takeFollowUps(ctx, items, owner) {
  const out = [];
  for (const x of items) {
    for (const {id, rest, answered} of takeUpLinks(x.text)) {
      if (!NAME.test(id)) continue;
      if (answered) { out.push(`not marked: ${id} ${rest}`); continue; }
      try {
        const cur = followUpsOf(ctx.repo).find(f => f.id === id);
        if (cur?.status === 'taken' && new RegExp(`^taken: ${x.id}(?:$|\\s|\\()`).test(cur.note ?? '')) continue;
        // The owner's yes to the item is their yes to an offered follow-up it takes up: it is opened with their words, then taken.
        if (owner && cur?.status === 'offered') setFollowUp(ctx, {id, status: 'open', owner});
        out.push(setFollowUp(ctx, {id, status: 'taken', item: x.id, owner}).output.split('\n')[0]);
      }
      catch (e) { if (!(e instanceof Refusal)) throw e; out.push(`not marked: ${id} (${firstLine(e.message.replace(/^[a-z-]+ \([a-z-]+\): /, '')).replace(/ Nothing was (written|committed)\.$/, '')})`); }
    }
  }
  return out;
}

function checkPlanWritten(ctx, {t, started, intent, entries, text, partly = false, forAsk = false}) {
  const {repo, kitRoot} = ctx, ref = defaultOrHead(repo);
  const placeholders = templatePlaceholders(kitRoot, 'plan'), atHead = parsePlan(planAtRef(repo, 'HEAD', t.name) ?? '').items, expected = atHead.length ? atHead : started.items ?? [];
  let {plan} = planWrittenBasics({t, text, plan: parsePlan(text), placeholders, partly, expected});
  const view = intent.view ?? projectItems(repo, ref, {except: t.name});
  const records = effectiveItemRecords(repo, t, stageOf(repo, t), draftDir(repo, t), plan.items), items = Object.fromEntries(Object.entries(records).map(([id, it]) => [id, it.parsed])), baseline = baselineOfItems(repo, records);
  const researchText = readRecord(repo, RESEARCH_FILE), {kinds: researchKinds, open: researchOpen} = openQuestionIds(researchText);
  const research = [...researchKinds].map(([entry, kind]) => ({entry, kind, answered: kind === 'question' && !researchOpen.has(entry)}));
  for (const x of entries.filter(x => x.d.id === 'research')) research.push({entry: research.length + 1, kind: x.d.entry, answered: false});
  const researchCount = ledgerCount(researchText) + entries.filter(x => x.d.id === 'research').length;
  const gatesConfig = loadGatesConfig(repo, {kitRoot}).config;
  const planWithName = plan.format === 'change' && !plan.name ? {...plan, name: t.name} : plan;
  const r = plan.ratings ?? {};
  const ratings = r.present ? {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'} : null;
  const capabilityDeltas = Object.values(items).flatMap(it => (it?.capabilities ?? []).filter(c => !c.noChange).map(c => c.name));
  const reopened = stageOf(repo, t) === 'open' ? repairTasks(repo, t.name, null, {detailed: true}) : [];
  const reopenedTasks = reopened.map(d => d.n), freshWarmTasks = reopened.filter(d => d.warmAnchorFresh).map(d => d.n);
  const taskFiles = (plan.tasks ?? []).flatMap(tk => (tk.write ?? []).map(x => typeof x === 'string' ? x : x.path)).filter(Boolean);
  const partFiles = (plan.affected?.parts ?? []).map(p => p.path).filter(Boolean);
  const passGatesToCheck = Boolean(r.present && ((plan.intentHash && Boolean(plan.intent?.capabilityDeltas)) || taskFiles.some(f => gatesConfig.protectedSurfaces.prefixes.some(p => f.startsWith(p))) || partFiles.some(f => gatesConfig.protectedSurfaces.prefixes.some(p => f.startsWith(p)))));
  const allLowUnprot = isAllLowUnprotected({files: [...taskFiles, ...partFiles], ratings: ratings ?? {}, capabilityDeltas}, gatesConfig);
  const dueArg = (passGatesToCheck && !allLowUnprot) ? null : dueOf(kitRoot, planWithName, kitTextOf(repo));
  const kit = kitProofOf(repo, plan), bad = checkPlan(planWithName, {items, baseline, researchCount, research, placeholders, forAsk, raised: false, due: dueArg, blocks: dueBlocksOf(kitRoot, planWithName, kitTextOf(repo)), kit, format: started?.planFormat, gatesConfig: passGatesToCheck ? gatesConfig : null, ratings, capabilityDeltas, reopenedTasks, freshWarmTasks, ceiling: exceptionContextOf({ledgerText: readAt(repo, 'HEAD', planLedger(t.name)) ?? '', planText: text, slots: resolveProfiles({kitRoot, repo, env: ctx.env})})});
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
  const coverage = !partly && plan.ratings?.present && followsOf(text, false, kitTextOf(repo), gatesConfig)?.path === 'simple' ? itemCoverageProblems({startedItems: expected, plan, items}) : [];
  const mechanical = [...new Set([...refs, ...coverage])];
  const taken = plan.items.filter(id => view.inProgress[id]).map(id => ({id, plan: view.inProgress[id]})), stale = [];
  for (const id of plan.items) {
    if (id in intent.overlay) continue;   // drafted in this action: approved now, against the requirements as they are now
    const why = staleOf(repo, view.all[id], ref);
    if (why.length) { stale.push({id, why, stage: stageOf(repo, t)}); break; }
  }
  const verdict = planWrittenVerdict({t, bad, mechanical, partly, taken, stale, notes: [...planNotes(plan), ...planWarnings(planWithName), ...[sizesLine(kit)].filter(Boolean)]});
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
  const card = phaseCard(doc, kitRoot, {view: 'expanded'}), from = card.indexOf('# Procedure'), to = card.indexOf('# Records');
  return card.slice(from, to).split(/\n(?=\d+\. )/).find(b => b.includes(`\`${label}\``))?.trimEnd() ?? label;
}
// ---- draft <name> plan --items <id>[,<id>] and open <name> --items <id>[,<id>] --approved "<words>"
// Before the owner's yes to the Meaning only the drafts folder exists: `draft plan` writes the plan and its approval entry there, the route
// `plan written --check` checks them, and `open` (the yes) makes the change's branch and worktree and moves the plan and the drafts into it.
// What both calls need before they write: the change is not open, planning was started, the items are ready. Returns what they use.
// At the intent stage the drafts are in the primary checkout and the change's folder must not exist; at the meaning stage they are in the
// change's folder, which `open` then uses.
// An empty folder (the one the end of a change leaves for its planner) is not taken: the worktree is made in it.

export const open = (...a) => inCommand(() => openRun(...a));
// `itemYes` (from plan written only): simple work opened on the owner's yes to what is wanted, kept with its place; no check of the plan is asked for,
// since the owner was not shown it.
// `reviewFirst` (from plan written only): a plan with no design choice, opened with no owner's words so that it is reviewed before they are asked; the route checked it whole.
function openRun(ctx, opts, {itemYes = null, reviewFirst = false} = {}) {
  const {repo, kitRoot, env} = ctx;
  load(kitRoot);
  const t = targetOf(opts.name, NOTHING_WRITTEN), wanted = itemsOf(opts), words = cleanOwnerWords(opts.approved);
  if (!itemYes && !reviewFirst && markedNoPlan(repo, t)) return openInPlace(ctx, t, wanted, words);
  if (!words && !reviewFirst) throw refuse('needs-owner', 'owner-action', `the change is opened on the owner's yes to the Meaning; check the plan draft, ask them, then pass their words: --approved "<their words>".`, NOTHING_WRITTEN);
  const {branch, wt, dir, started, stage} = readyToPlan(ctx, t, wanted);
  // The plan draft, as the owner was shown it: checked, and not changed since.
  const draftFile = draftPlanFile(dir);
  let plan = null; try { plan = readFileSync(join(dir, draftFile), 'utf8'); } catch { /* absent */ }
  const parsedPlan = openPlanDraft({t, plan: plan ?? '', wanted, planExists: plan !== null});
  const was = itemYes || reviewFirst ? null : started.check;
  openCheckGate({t, itemYes, reviewFirst, startedCheck: was});
  const isChange = Boolean(plan && isChangeFormat(plan));
  const openSections = !itemYes && !reviewFirst && isChange ? checkedSectionsFor(hashSections(plan), ['intent', 'plan.meaning', 'plan.exceptions']) : null;
  const changed = itemYes || reviewFirst ? [] : [
    ...(was?.sections && openSections ? Object.keys(was.sections).filter(k => openSections[k] !== was.sections[k]) : []),
    ...Object.entries(was?.drafts ?? {}).filter(([k, sum]) => {
      if (k === meaningKeyFor(t.name, {isChange: false}) || k === meaningKeyFor(t.name, {isChange: true})) return sha1(approvedOf(plan) ?? '') !== sum;
      if (k === legacyWholeKeyFor(t.name)) return false;   // a check made before the fingerprint of the whole simple plan was dropped
      if (k === ratingsKeyFor(t.name)) return sha1(ratingLinesOf(plan)) !== sum;
      if (k === 'approval metadata') return sha1(JSON.stringify({items: parsedPlan.items, hasApproval: false})) !== sum;
      if (k.startsWith('item:')) {
        const id = k.slice(5), r = NAME.test(id) ? readRecord(repo, itemFile(id)) : null;
        return r === null || sha1(r) !== sum;
      }
      try { return printOf(k, readFileSync(join(dir, k), 'utf8'), () => planShown(parsedPlan, {sizes: kitProofOf(repo, parsedPlan)?.sizes, slots: resolveProfiles({kitRoot, repo, env})})) !== sum; } catch { return true; }
    }).map(([k]) => k),
  ];
  openCheckGate({t, itemYes, reviewFirst, startedCheck: was, changed});
  // At the meaning stage the place exists: its branch has no commits of its own, so it is brought up to the default branch and the plan is written there.
  // At the intent stage the place is made now, as at a yes that comes before the plan.
  const gatesConfig = loadGatesConfig(repo, {kitRoot}).config;
  const look = phaseOneRatingsOf(started);
  const r = parsedPlan.ratings ?? {};
  const wsRatings = r.present
    ? {risk: r.risk?.rating, openness: r.openness?.rating, reach: r.reach?.rating}
    : (look ? {risk: look.risk?.rating, openness: look.openness?.rating, reach: look.reach?.rating} : {});
  const taskFiles = (parsedPlan.tasks ?? []).flatMap(tk => (tk.write ?? []).map(x => typeof x === 'string' ? x : x.path)).filter(Boolean);
  const partFiles = (parsedPlan.affected?.parts ?? []).map(p => p.path).filter(Boolean);
  const wsFiles = [...new Set([...taskFiles, ...partFiles])];
  const itemRecs = effectiveItemRecords(repo, t, stage, dir, wanted);
  const capabilityDeltas = Object.values(itemRecs).flatMap(it => (it?.parsed?.capabilities ?? []).filter(c => !c.noChange).map(c => c.name));
  const wsDecision = workspaceDecision({files: wsFiles, ratings: wsRatings, capabilityDeltas}, gatesConfig);
  const inSession = !wsDecision.isolated;
  const made = stage === 'meaning' ? null : makePlace(ctx, t, {dir, started, items: wanted, inSession, record: {check: was}});
  const where = made ?? {wt, newDir: dir, record: readStart(dir)};
  try {
    if (!made) {
      const own = ownCommitsOf(repo, t.name);
      if (own !== 0) throw refuse('plan-exists', 'stop', `${branch} has commits of its own (${own ?? 'unreadable'}), so it is not at the meaning stage.`, NOTHING_WRITTEN);
      git(where.wt, ['merge', '-q', '--ff-only', defaultOrHead(repo)]);
      readsChanged();
    }
    const destRel = artifactPathFor(t.name, {isChange});
    const planPath = join(where.wt, destRel);
    mkdirSync(join(planPath, '..'), {recursive: true});
    writeFileSync(planPath, plan);
    rmSync(join(where.newDir, draftFile), {force: true});
    const drafts = Object.fromEntries(Object.entries(where.record.drafts ?? {}).filter(([f]) => f !== draftFile));
    const yesFor = itemYes
      ? (isChange ? hashSections(withoutLevel(plan)).plan.meaning : sha1(approvedOf(plan) ?? ''))
      : (was?.sections?.['plan.meaning'] ?? was?.drafts?.[meaningKeyFor(t.name, {isChange: false})] ?? was?.drafts?.[meaningKeyFor(t.name, {isChange: true})]);
    const record = reviewFirst ? {...where.record, reviewFirst: true, stage: 'open', head: commitOf(where.wt, 'HEAD'), items: wanted, drafts}
      : {...where.record, ...(was ? {check: was} : {}), approved: words, yesFor, stage: 'open', head: commitOf(where.wt, 'HEAD'), items: wanted, drafts};
    if (reviewFirst) { delete record.approved; delete record.yesFor; delete record.check; }
    if (itemYes) record.yesItem = itemYes; else delete record.yesItem;
    if (!inSession) delete record.inSession;
    delete record.itemYes;
    updateStart(where.newDir, () => record);
  } catch (e) {
    if (made) removePlace(repo, t, made.wt);
    if (e instanceof Refusal) throw e;
    throw refuse('open-failed', 'stop', `${firstLine(e)}; ${made ? 'the branch and the worktree were removed' : 'the place is as it was'}.`);
  }
  if (made && !inSession && !canStartPlanner(ctx.launcher)) bindContinuation(ctx, t, where.wt);
  const destRel = artifactPathFor(t.name, {isChange: draftFile === 'change.md' || isChange});
  const planPath = join(where.wt, destRel), paths = Object.values(readStart(where.newDir).drafts).map(d => d.path);
  const ws = made ? made.ws : (!inSession && where.record?.inSession ? workspaceLine(ctx, {path: where.wt, title: t.name}) : null), named = renameLine(ctx, t);
  return {output: [`opened: ${branch}`, `items: ${wanted.join(', ')}`, `worktree: ${where.wt}`, `plan file: ${planPath}`, 'drafts:', ...paths.map(p => `- ${p}`), ...(ws ? [ws] : []),
    ...(made && !inSession && ownSession(ctx.launcher, ctx.env) ? [`The change's workspace is ${t.name}; this session cannot be moved into it and stays where it is${named ? `: ${named.replace(/^session: /, '')}` : ', named ' + plannerTitle(ctx, t)}.`] : []),
    `Go on in the worktree: cd ${where.wt}`, `Then: write the tasks (the step write-tasks), then govkit route planning ${t.name} "plan written"`, YES_RECORDED].join('\n') + '\n', worktree: where.wt, branch, drafts: paths};
}

// Work marked as done in place, before its place is made, with no plan drafted: `open` makes the place for the edit and keeps the mark.
function markedNoPlan(repo, t) {
  try {
    if (stageOf(repo, t) !== 'intent') return false;
    const dir = draftDir(repo, t, 'intent'), st = readStart(dir);
    return st?.action === 'planning' && st.target === t.label && inPlaceOf(st) && !resolveDraftIn(dir, t.name);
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
    phaseCard(load(ctx.kitRoot), ctx.kitRoot, {view: 'expanded', delta: true}), inPlaceLocation(place.wt), `Close: govkit route planning ${t.name} "${DONE_IN_PLACE}"`, inPlaceNext(t)].join('\n') + '\n', worktree: place.wt, branch: CHANGE_PREFIX + t.name, drafts: []};
}

