// `govkit hand`, `govkit hand wait` and `govkit status` (docs/hand-over.md). A unit of work is handed to a worker session started through
// the launcher in ctx.launcher; nothing here picks a launcher itself. Each function takes {repo, cwd, env, kitRoot, launcher, ...}
// and returns {output, ...} or throws Refusal. Every check comes before the first write.
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync, openSync, writeSync, closeSync, readSync, fstatSync} from 'node:fs';
import {basename, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from './framework.mjs';
import {renderCard} from './render.mjs';
import {newEntry, parseLedger, serializeLedger, appendEntry, validateEntry, SEP} from './records.mjs';
import {readRecord, listRecords} from './store.mjs';
import {git, inCommand, readAt, worktreesOf, commitOf, commonDir} from './git-store.mjs';
import {HAND, NAME, CHANGE_PREFIX, RECORDS_BRANCH, RESEARCH_FILE, itemFile, planLedger, purposeFile, requirementsFile, draftsDir, worktreeDir} from './paths.mjs';
import {resolveArtifactAt, artifactPathFor} from './change-artifact.mjs';
import {parsePlan, planLevel, approvedOf, lineDiff, follows, FACTORS, phaseOneRatingsOf, pathsIn} from './plan.mjs';
import {draftedItem, levelText, itemsHoldText, kitTextOf, kitTextBlock, deliveryCriteriaBlock, today, sessionOf, primaryTop, openPlans, planText, standardsFor, defaultOrHead, readItem, touches, worktreeOf, capabilityNames, requirementsAt, projectItems, itemLines, changedFilesLines, resolveDraftIn} from './inputs.mjs';
import {workerFromLog} from './measure.mjs';
import {UNIT_WORKFLOW, ratingsOf, ratingWords, resolveProfiles} from './models.mjs';
import {exceedsWorkerCeiling, modelAt} from './models-core.mjs';
import {resolveRole, hasModel, ensureWorkspace, startWorker, workerState, lastWords, usageOf, ownSession, operationsOf, setWakeup, moveWakeup, removeWakeup, workerTimes, stopSession, closeSession, sessionOpen, sessionThere, confirmWorkerStopped} from './launch.mjs';
import {workerResultsIn} from './usage.mjs';
import {planCostLine} from './usage.mjs';
import {fileImprovements} from './follow-up.mjs';
import {fillDelivery, snapshotOf, activeDisposition, reviewReadiness, checkCurrent, reviewBase, pendingTaskList, repairTasks, draftEvidence} from './deliver.mjs';
import {loadGatesConfig, planGateSnapshot} from './gates-config.mjs';
import {workspaceDecision} from './gates-core.mjs';
import {checkState} from './verification-run.mjs';
import {shownPath} from './target.mjs';
import {canStartPlanner} from './launch-core.mjs';
import {receive, kindOfFile, submitLine, countOf, rowLines} from './record-cmd.mjs';
import {heldLine, oneLine} from './level-core.mjs';
import {fileStore, loopHostState, stopLoopHost, loopLogPath} from './loop-host.mjs';
import {Refusal, refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {sha1, targetOf, checkout, draftDir, readStart, updateStart, stageOf, ensureExcluded} from './target.mjs';
import {setHeader, hv} from './target-core.mjs';
import {ITEM_YES} from './action-core.mjs';
import {nextOf, reviewedPlan, checkReviewedPlan, unchangedReasons, planUnapproved, onlyItemYes, freshPlanDecision, planFormatOf, holdsOfDraft} from './plan-state.mjs';
import {makePlace, bindContinuation, releaseContinuation, ensurePlaceToken} from './place-state.mjs';
import {TEMPLATE, DRAFT, ID, REVIEWS, fence, normalResult, PART_MAX, splitPacket, sizeOf, numbersOf, researchPacket as researchPacketCore, tasksPacket as tasksPacketCore, LOOP_OWNER, isLoopHand, LOOP_MAX, loopIdentity, loopPacket, loopInputsOf as loopInputsOfCore, retryProblemOf, findingLinesOf, settledFindings, packetDiffSection, meaningReReview, STARTING_MINUTES, ENOUGH_RECORDED, expectedFrom, expectedWords, resultProblem, resultSummary, costLine, pinProofFields, pinnedProblemOf, parseExtraFiles, closeDecision, plannerBrief, taskBlockOf, validateExceptionLaunch} from './hand-core.mjs';
import {takeInStandalone} from './hand-standalone.mjs';
export {normalResult, PART_MAX, splitPacket, sizeOf, LOOP_OWNER, isLoopHand, loopIdentity, LOOP_MAX, loopPacket, parseExtraFiles, findingLinesOf, settledFindings, packetDiffSection, meaningReReview, STARTING_MINUTES, ENOUGH_RECORDED, expectedFrom, expectedWords, costLine, closeDecision, plannerBrief} from './hand-core.mjs';

// The actions each unit may be handed from, the template of its result, and the workflow of its role.
const UNITS = {planning: ['planning'], research: ['planning'], tasks: ['execute'], 'plan-review': ['plan-review'], 'delivery-review': ['delivery-review']};
const WORKFLOW = UNIT_WORKFLOW;
const firstLine = e => String(e?.message ?? e).split('\n')[0];
const readJson = p => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };
const writeJson = (p, o) => writeFileSync(p, JSON.stringify(o, null, 2) + '\n');
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.max(0, ms));
const stamp = () => new Date().toISOString().replace(/\D/g, '').slice(0, 14);
const headOf = repo => commitOf(repo, 'HEAD');
const planArtifactAt = (repo, ref, name) => resolveArtifactAt((r, p) => readAt(repo, r, p), ref, name);
const planAt = (repo, ref, name) => planArtifactAt(repo, ref, name)?.text ?? null;

const handDirs = top => { const d = join(top, HAND); try { return readdirSync(d).map(x => join(d, x)).filter(x => existsSync(join(x, 'hand.json'))); } catch { return []; } };
const worktrees = repo => worktreesOf(repo).map(w => w.path);
// Every checkout a hand-over may be kept in: this one, the primary one and the worktrees.
const checkouts = repo => [...new Set([repo, primaryTop(repo), ...worktrees(repo)])];
// The folder, file and record of a hand-over, kept in the checkout it was handed from.
function locateHand(ctx, id) {
  if (typeof id !== 'string' || !ID.test(id)) throw refuse('no-such-hand', 'retry-safe', `"${id}" is not a hand id (like tasks-20261204120000).`, NOTHING_WRITTEN);
  const repo = checkouts(ctx.repo).find(d => existsSync(join(d, HAND, id, 'hand.json'))) ?? ctx.repo;
  const folder = join(repo, HAND, id), file = join(folder, 'hand.json'), h = readJson(file);
  if (!h) throw refuse('no-such-hand', 'retry-safe', `there is no hand ${id} in ${join(repo, HAND)}.`, NOTHING_WRITTEN);
  return {repo, folder, file, h};
}
// A saved launch whose launcher has not answered yet is out too: it may already have started a worker, so it is never read as if there were none.
const OUT_STATES = ['launching', 'running', 'unknown'];
// A hand-over whose worker is out: started (or possibly started), and neither filed nor failed. Planning handed on is not waited for.
const isOut = h => !!h && h.unit !== 'planning' && OUT_STATES.includes(h.state);
// A lock kept as one file made exclusively and holding its owner's pid: a holder whose process is gone loses it; the wait is at most half a minute.
// Returns the release, which only removes the lock if it is still this one's.
function takeLock(lock, what) {
  const mine = `${process.pid} ${new Date().toISOString()}\n`, until = Date.now() + 30_000;
  const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
  for (;;) {
    try { const fd = openSync(lock, 'wx'); writeSync(fd, mine); closeSync(fd); break; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    let held = null; try { held = readFileSync(lock, 'utf8'); } catch { continue; }
    const pid = Number(held.trim().split(' ')[0]);
    if (!pid || !alive(pid)) { try { if (readFileSync(lock, 'utf8') === held) rmSync(lock, {force: true}); } catch { /* gone */ } continue; }
    if (Date.now() > until) throw refuse('hand-busy', 'retry-safe', `another command holds ${what} (pid ${pid}); try again in a moment.`, NOTHING_WRITTEN);
    sleep(50);
  }
  let done = false;
  return () => { if (done) return; done = true; try { if (readFileSync(lock, 'utf8') === mine) rmSync(lock, {force: true}); } catch { /* gone */ } };
}
// What a hand-over does to its record is done under a lock of its own, so that two commands at the same moment have one outcome: the second finds the
// record as the first left it.
function withHandLock(folder, fn) {
  const release = takeLock(join(folder, 'hand.lock'), `the hand-over ${folder.split('/').at(-1)}`);
  try { return fn(); } finally { release(); }
}
// The lock of a change's hand-overs, from the check of what is out until a new hand-over's record is written. It is one file under the repository's
// common git folder, so that every checkout of the change finds the same one.
export function changeLockPath(repo, name) {
  const common = commonDir(repo);
  if (common) return join(common, `govkit-hand-${name}.lock`);
  const dir = join(primaryTop(repo), HAND); mkdirSync(dir, {recursive: true});
  return join(dir, `.change-${name}.lock`);
}
// The lock of the drafts folder, held while a returned result is read into a draft and written back. Its name starts `.start.`, as the files a move leaves behind do.
export const draftsLockPath = dir => join(dir, '.start.drafts.lock');
// The name of the one timer of a hand-over, as the app shows it: the check, the kind of work, the change.
// A research worker's timer says which questions it holds, so that two are told apart.
export const kindOfWork = h => h.unit === 'research' && h.numbers?.length ? `${h.unit} ${h.numbers.join(',')}` : h.unit;
export const timerName = h => `check · ${kindOfWork(h)} · ${h.plan ?? 'standalone'}`;
// What a hand-over records of its timer.
export const timerRecord = r => ({ids: r.ids, first: r.times[0].toISOString(), times: r.times.map(x => x.toISOString()), timeZone: r.timeZone, expires: r.expires.toISOString()});
// The message a timed wake-up gives the handing session.
const wakePrompt = (id, plan) => plan == null
  ? `The worker ${id} for standalone research has not come back by twice its expected time. Run govkit next --timed and do what it says.`
  : `The worker ${id} for ${plan} has not come back by twice its expected time. Run govkit next ${plan} --timed and do what it says.`;
const MINUTE = 60_000;
// When the wake-ups of a hand-over fall, as milliseconds. A record made before the times were kept has its first time and the ten-minute step.
export const wakeTimesOf = h => { const w = h?.wakeups; if (!w?.ids?.length) return []; if (Array.isArray(w.times) && w.times.length) return w.times.map(x => Date.parse(x)); const f = Date.parse(w.first); return Number.isFinite(f) ? w.ids.map((_, k) => f + k * 10 * MINUTE) : []; };
export const firstCheckOf = h => h.firstCheck ?? h.wakeups?.first ?? new Date(Date.parse(h.started) + 2 * (h.expected?.minutes ?? 20) * MINUTE).toISOString();
export const clockOf = (date, timeZone) => new Intl.DateTimeFormat('en-GB', {timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).format(date);

// Pure packet builders need the caller's sha1 digest so the core imports no crypto I/O.
export const researchPacket = (opts = {}) => researchPacketCore(opts, {sha1});
export const tasksPacket = (opts = {}) => tasksPacketCore(opts, {sha1});
export const loopInputsOf = (opts = {}) => loopInputsOfCore(opts, {sha1});
function researchInputs(dir, started, questions) {
  const file = 'research.question.md', path = join(dir, file);
  let text = null; try { text = readFileSync(path, 'utf8'); } catch { /* absent */ }
  return researchPacket({dir, text, drafts: started?.drafts, questions, file});
}

const DEFAULT_KIT_ROOT = fileURLToPath(new URL('../..', import.meta.url));
function admissionInputs(repo, name, planText, ledgerText, kitRoot = DEFAULT_KIT_ROOT) {
  const gatesConfig = loadGatesConfig(repo, {kitRoot}).config;
  const pending = pendingTaskList(repo, name, ledgerText, {extra: draftEvidence(repo, name), plan: planText});
  const reopened = repairTasks(repo, name, ledgerText, {detailed: true});
  return {
    gatesConfig,
    pendingCount: pending.length,
    reopenedTasks: reopened.map(d => d.n),
    freshWarmTasks: reopened.filter(d => d.warmAnchorFresh).map(d => d.n),
  };
}

function tasksInputs(repo, t, tasks, ctx = {}) {
  const text = planAt(repo, 'HEAD', t.name), plan = parsePlan(text ?? '');
  const itemCaps = [...new Set(plan.items.flatMap(id => touches(readItem(NAME.test(id) ? readRecord(repo, itemFile(id)) : null))))], kt = kitTextBlock(repo, plan, itemCaps, {unit: 'tasks'});
  const ledgerText = readAt(repo, 'HEAD', planLedger(t.name)) ?? '';
  return tasksPacket({text, plan, tasks, commit: git(repo, ['rev-parse', 'HEAD']).trim(), planFormat: planFormatOf(repo, t), itemCaps, kt, ledgerText, pinned: activeDisposition(repo, t.name, ledgerText), ...admissionInputs(repo, t.name, text ?? '', ledgerText, ctx?.kitRoot ?? DEFAULT_KIT_ROOT)});
}

function loopInputs(repo, t, loop, ctx = {}) {
  const text = planAt(repo, 'HEAD', t.name) ?? '', plan = parsePlan(text), ledgerText = readAt(repo, 'HEAD', planLedger(t.name)) ?? '';
  const itemCaps = [...new Set(plan.items.flatMap(id => touches(readItem(NAME.test(id) ? readRecord(repo, itemFile(id)) : null))))], kt = kitTextBlock(repo, plan, itemCaps, {unit: 'tasks'});
  return loopInputsOf({text, plan, loop, commit: git(repo, ['rev-parse', 'HEAD']).trim(), kt, ledgerText, pinned: activeDisposition(repo, t.name, ledgerText), ...admissionInputs(repo, t.name, text, ledgerText, ctx?.kitRoot ?? DEFAULT_KIT_ROOT)});
}

// The last attempted disposition of this eligible task that was not a verified pass, with the assignment and the state it pinned before it
// started: what an eligible retry is checked against, so that the edits a refused or partly done attempt left cannot be adopted as authorized
// by the next hand. A taken result that did not pass is one of those attempts, not a clean end of the chain.
function previousAttempt(repo, t, n, commit) {
  let last = null;
  for (const wt of checkouts(repo)) for (const d of handDirs(wt)) {
    const h = readJson(join(d, 'hand.json'));
    if (!h || h.target !== t.label || h.unit !== 'tasks' || !h.assignment || h.assignment.task !== n) continue;
    if (h.state === 'returned' && h.passed === true) continue;   // a verified pass ends the chain
    // A task revised and committed after a failed attempt pins different terms at a different commit: that hand-over is history, and the retry
    // starts a fresh chain rather than being compared with terms the plan no longer holds.
    if (commit && h.assignment.commit && h.assignment.commit !== commit) continue;
    if (!last || String(h.started ?? '') > String(last.started ?? '')) last = h;
  }
  return last;
}
// Why an eligible retry cannot be launched over what an earlier attempt left, or null.
export function retryProblem(repo, t, assignment, now) {
  return retryProblemOf({assignment, now, previous: () => previousAttempt(repo, t, assignment.task, assignment.commit)});
}
// The Meaning the owner last approved, and the reasons given with `--unchanged` since: the `plan written` commits oldest first. A write with
// the trailer leaves the approved Meaning where it was; one without it that moved the Meaning carried the owner's approval.
function approvedMeaning(repo, t) {
  const out = git(repo, ['log', '--reverse', '--format=%H%x1f%B%x1e', '--grep=^Govkit-Action: planning$', `refs/heads/${CHANGE_PREFIX}${t.name}`], {soft: true}) ?? '';
  let text = null, prev = null, reasons = [];
  for (const piece of out.split('\x1e')) {
    const at = piece.indexOf('\x1f'), m = {};
    if (at < 0) continue;
    for (const l of piece.slice(at + 1).split('\n')) { const x = /^Govkit-(Action|Route|Target|Meaning-Unchanged): (.*)$/.exec(l); if (x) m[x[1].toLowerCase()] = x[2]; }
    if (m.action !== 'planning' || m.route !== 'plan written' || m.target !== t.label) continue;
    const now = approvedOf(planAt(repo, piece.slice(0, at).trim(), t.name) ?? '');
    if (m['meaning-unchanged']) reasons.push(m['meaning-unchanged']);
    else if (text === null || now !== prev) { text = now; reasons = []; }
    prev = now;
  }
  return {text, reasons};
}
// The commit that first recorded an entry of the plan's ledger, so that a reviewer locates the decision itself, not an account of it.
const shortRefOf = (repo, at) => git(repo, ['rev-parse', '--short', at], {soft: true})?.trim() || String(at).slice(0, 9);
function entryCommit(repo, name, number) {
  const path = planLedger(name), commits = (git(repo, ['log', '--reverse', '--format=%H', 'HEAD', '--', path]) ?? '').split('\n').filter(Boolean);
  for (const h of commits) {
    try { if (parseLedger(readAt(repo, h, path) ?? '').entries.some(e => e.number === number)) return h; } catch { /* unreadable at that commit */ }
  }
  return null;
}
// A re-review (the plan's ledger holds a committed review of this kind) is bounded to what changed since the latest one read; when the
// Meaning changed since then, the Meaning's diff is added, and when over half of it changed it is a first review again.
function reviewInputs(repo, t, unit, doc, started, ctx, forcedFresh = false) {
  const dirty = git(repo, ['status', '--porcelain']).split('\n').filter(l => l && !/^\?\? "?\.govkit\//.test(l)).map(l => l.slice(3));
  if (dirty.length) throw refuse('dirty-worktree', 'stop', `a review reads the commit, and the worktree has changes: ${dirty.slice(0, 5).join(', ')}${dirty.length > 5 ? ', …' : ''}; put them back or commit them first.`, NOTHING_WRITTEN);
  // The packet (hand-over.md, "What a worker is given"): the purpose of each capability the items touch, each item's file, each
  // capability's requirements at the default ref, the research the plan cites, and the plan.
  const artifact = planArtifactAt(repo, 'HEAD', t.name), text = artifact?.text ?? '', plan = parsePlan(text), inputs = [], ref = defaultOrHead(repo), caps = [];
  let ledger = []; try { ledger = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  const earlier = ledger.filter(e => hv(e, 'kind') === unit && ['findings', 'passed'].includes(hv(e, 'route'))), last = earlier.at(-1), from = last ? hv(last, 'base') : '';
  const known = last && commitOf(repo, from) !== null;
  const meaningAt = c => approvedOf(planAt(repo, c, t.name) ?? ''), meaningNow = meaningAt('HEAD'), meaningMoved = known && meaningAt(from) !== meaningNow;
  const sinceMeaning = meaningMoved ? lineDiff(meaningAt(from), meaningNow) : null;
  const planReviewDecision = unit === 'plan-review' ? freshPlanDecision({repo, t, action: 'plan-review', es: ledger, yes: Boolean(parsePlan(text).ratings?.present) || planLevel(text) !== 'check', nowText: text}) : null;
  const replaced = unit === 'plan-review' ? planReviewDecision.replaced : meaningMoved && sinceMeaning.changed * 2 > sinceMeaning.length;
  const again = known && !(unit === 'plan-review' ? planReviewDecision.fresh || forcedFresh : replaced), rel = artifact?.path ?? artifactPathFor(t.name, {isChange: false});
  // A plan reviewed before the owner's yes (its ledger holds no approval of it): the packet says so, and reads nothing as approved.
  const unapproved = unit === 'plan-review' && planUnapproved(repo, t), itemOnly = unapproved && onlyItemYes(repo, t);
  const notApproved = {heading: 'Approval', body: itemOnly
    ? `Not yet approved: the work left the simple path after the plan was recorded, and the owner's yes to what is wanted is not an approval of this plan. Once this review passes, the planner puts the reviewed plan to the owner, with what the review found and how each finding was settled; nothing is built before their yes. Read nothing in it as approved by the owner.`
    : `Not yet approved: this plan is reviewed before the owner is asked. Once this review passes, the planner puts the reviewed plan to the owner, with what the review found and how each finding was settled; nothing is built before their yes. Read nothing in it as approved by the owner.`};
  // A plan with ratings: the steps are those its ratings and gate verdicts make due (for the delivery review, with the requirement text of its items read).
  const holds = plan.ratings?.present ? follows({...plan, requirementText: itemsHoldText(repo, plan), kitText: kitTextOf(repo), gateSnapshot: planGateSnapshot(plan)}, loadGatesConfig(repo, {kitRoot: ctx?.kitRoot}).config).holds : undefined;
  const ratingsTold = unit === 'plan-review' && plan.ratings?.present
    ? `\n\nThe plan's ratings, each with its reason. Judge whether the three are right, and whether Parts affected lists every part the work touches:\n\n${FACTORS.map(f => `- ${f[0].toUpperCase()}${f.slice(1)}: ${plan.ratings[f].rating || 'missing'}${plan.ratings[f].guess ? ' (first guess)' : ''}: ${plan.ratings[f].reason || 'no reason given'}`).join('\n')}${plan.ratings.path.line ? `\n- Path: ${plan.ratings.path.line}` : ''}` : '';
  const told = levelText(doc, plan, unit, true, holds);
  if (told) inputs.push({heading: unit === 'plan-review' ? 'Review level' : 'Steps to do', body: told + ratingsTold});
  const items = plan.items.map(id => ({id, raw: NAME.test(id) ? (unit === 'plan-review' ? draftedItem(repo, t.name, id) : null) ?? readRecord(repo, itemFile(id)) : null}));
  for (const it of items) for (const c of touches(readItem(it.raw))) if (!caps.includes(c)) caps.push(c);
  // By name only in a bounded re-review; the text otherwise.
  const give = (heading, body, name) => inputs.push({heading, body: again ? name : body});
  for (const c of caps) { const p = readRecord(repo, purposeFile(c)); give(`Purpose: ${c}`, p ? fence(p).join('\n') : `none (${purposeFile(c)} is not on the records branch)`, `${purposeFile(c)} on the ${RECORDS_BRANCH} branch`); }
  for (const it of items) give(`Item: ${it.id}`, it.raw ? fence(it.raw).join('\n') : 'not found on the records branch', `${itemFile(it.id)} on the ${RECORDS_BRANCH} branch`);
  if (!items.length) inputs.push({heading: 'Items', body: 'none'});
  for (const c of caps) { const r = readAt(repo, ref, requirementsFile(c)); give(`Requirements now: ${c}`, r ? fence(r).join('\n') : `none yet (${requirementsFile(c)} is not on the default branch)`, `${requirementsFile(c)} on ${ref}`); }
  const kt = kitTextBlock(repo, plan, caps); if (kt) give(kt.heading, kt.body, `${requirementsFile('kit-text')} on ${ref}`);
  let research = []; try { research = parseLedger(readRecord(repo, RESEARCH_FILE) ?? '').entries; } catch { /* listed as missing */ }
  // Fresh plan reviews receive cited research in full once; delivery reviews and bounded re-reviews receive stable locators for available research.
  const freshPlan = unit === 'plan-review' && !again;
  for (const n of new Set(plan.research.cited)) {
    const e = research.find(x => x.number === n);
    inputs.push({heading: `Research #${n}`, body: !e ? 'missing' : freshPlan ? fence(e.raw).join('\n') : `entry ${n} of ${RESEARCH_FILE} on the ${RECORDS_BRANCH} branch (\`git show ${RECORDS_BRANCH}:${RESEARCH_FILE}\`)`});
  }
  give('The plan', fence(text).join('\n'), `${join(repo, rel)} (read it at HEAD)`);
  if (unit === 'delivery-review') {
    const criteria = deliveryCriteriaBlock(repo, t.name, plan.items);
    if (criteria) inputs.push({heading: 'Complete review criteria', body: criteria.replace(/^## Complete review criteria\n\n/, '')});
  }
  // The authority a limited review traces: the recorded plan approval, by the commit that holds it and its entry, or that there is none.
  if (unit === 'plan-review' && !unapproved) {
    const ap = [...ledger].reverse().find(e => hv(e, 'kind') === 'approval' && hv(e, 'approved') !== ITEM_YES), at2 = ap ? entryCommit(repo, t.name, ap.number) : null;
    inputs.push({heading: 'Approval', body: ap
      ? `The owner approved this plan in entry ${ap.number}, recorded by commit ${at2 ? shortRefOf(repo, at2) : 'unknown'}: read it at \`git show ${at2 ?? 'HEAD'}:${planLedger(t.name)}\`. This packet is a locator, not the approval.`
      : 'No plan approval is recorded for this plan: read nothing in it as approved by the owner.'});
  }
  const evidence = ledger.filter(e => hv(e, 'kind') === 'evidence');
  if (unit === 'delivery-review' && !again) {
    for (const e of evidence) inputs.push({heading: `Evidence entry ${e.number}`, body: fence(e.raw).join('\n')});
    if (!evidence.length) inputs.push({heading: 'Evidence', body: 'none'});
  }
  const short = c => git(repo, ['rev-parse', '--short', c]).trim();
  const reasons = unit === 'plan-review' ? unchangedReasons(repo, t) : [];
  if (reasons.length && !again) inputs.push({heading: 'Written with --unchanged', body: `Written with --unchanged since the last plan review: ${reasons.join('; ')}`});
  // The mechanical check the delivery review started with, consumed as evidence: packet assembly never starts, waits for or
  // replaces a check. A recorded check of another commit is read as history; with none, the packet says the check is made outside.
  let dc = null;
  if (unit === 'delivery-review') {
    // This packet holds the current completed check and nothing else: not a pending notice, and not a check of another commit taken
    // from the ledger. Packet assembly never starts, waits for or replaces a check.
    const held = started?.deliverCheck;
    if (held && checkCurrent(repo, {name: t.name, base: reviewBase(repo, t), dc: held})) dc = held;
    inputs.push({heading: 'Mechanical check', body: dc ? fence(dc.text.replace(/^# .*\n\n/, ''), 'text').join('\n')
      : `No mechanical check is current for this code. This packet never runs one: it is made outside, by \`govkit deliver-check ${t.name}\`, and a passing verdict waits for its result.`});
  }
  if (unit === 'delivery-review') {
    const from2 = reviewedPlan(repo, t)?.commit, range = from2 ? `${short(from2)}..${short('HEAD')}` : null;
    const files = changedFilesLines(repo, t.name, text);
    inputs.push({heading: 'Changed files', body: files.length ? files.join('\n') : 'none'});
    if (!again) {
      inputs.push({heading: 'Range', body: range ?? 'none (no review of this plan has passed)'});
      inputs.push({heading: 'Diff stat', body: range ? fence(git(repo, ['diff', '--stat', range]).trimEnd() || 'no changes').join('\n') : 'none'});
    }
  }
  if (unapproved) inputs.unshift(notApproved);
  if (!known) return {numbers: null, inputs, dc};
  const at = short(from);
  if (replaced) return {numbers: null, inputs, dc, intro: `This is a first review again: more than half of the Meaning changed since the earlier review, which read everything at ${at}. Review everything.`};
  if (unit === 'plan-review' && (planReviewDecision.fresh || forcedFresh)) {
    const intro = planReviewDecision.why === 'beyond'
      ? `A fresh reviewer reviews this plan whole, because the revision goes beyond the earlier findings: ${planReviewDecision.reason}. Review everything.`
      : planReviewDecision.why === 'level' || planReviewDecision.why === 'post-review-approval' ? `A fresh reviewer reviews this plan whole: ${planReviewDecision.reason}. Review everything.`
      : forcedFresh ? `The owner requested a fresh review. Review everything.`
      : `This is the first independent review of this plan at its current level. A fresh reviewer reviews it whole. Review everything.`;
    return {numbers: null, inputs, dc, intro};
  }
  const sinceDiff = git(repo, unit === 'plan-review' ? ['diff', from, 'HEAD', '--', rel] : ['diff', from, 'HEAD', '--', '.', `:(exclude)plans/${t.name}`]).trimEnd();
  const after = [packetDiffSection({from: at, to: short('HEAD'), diff: sinceDiff})];
  const settled = settledFindings(earlier, last);
  // The Meaning: moved since the earlier review, changed in wording only after `--unchanged`, or as approved.
  const approved = approvedMeaning(repo, t);
  const M = meaningReReview({meaningMoved, sinceMeaning, approved, meaningNow, meaningAtFrom: meaningAt(from), unapproved});
  // A re-review is bounded by authoritative locators: the earlier review's entry and commit, the evidence it could read, and the
  // baselines it was made from. The old packet is not repeated; only what changed since is given in full.
  const earlierCommit = entryCommit(repo, t.name, last.number), earlierEvidence = ledger.filter(e => hv(e, 'kind') === 'evidence' && e.number < last.number).map(e => e.number);
  const fullBase = unit === 'delivery-review' ? reviewedPlan(repo, t)?.commit ?? null : [...ledger].reverse().find(e => hv(e, 'kind') === 'approval');
  const fullBaseCommit = fullBase && typeof fullBase === 'object' ? entryCommit(repo, t.name, fullBase.number) : fullBase;
  const locator = `The earlier review is review entry ${last.number} (${hv(last, 'route')}), recorded by commit ${earlierCommit ? shortRefOf(repo, earlierCommit) : 'unknown'}; it read the change at ${at}. ${earlierEvidence.length ? `Evidence entries ${earlierEvidence.join(', ')} were available to it; read each at that commit (${earlierCommit ?? 'HEAD'}).` : 'No evidence entry was available to it.'}${fullBaseCommit ? ` The full baseline is ${shortRefOf(repo, fullBaseCommit)}.` : ''}`;
  const lead = [{heading: 'Earlier review, by commit and entry', body: locator}, {heading: 'Earlier findings, with their settlements', body: settled.join('\n')}, {heading: 'Meaning', body: M.join('\n')}, ...after];
  if (unit === 'delivery-review') {
    const added = evidence.filter(e => e.number > last.number);
    lead.push(...(added.length ? added.map(e => ({heading: `Evidence entry ${e.number} (added since)`, body: fence(e.raw).join('\n')})) : [{heading: 'Evidence added since', body: 'none'}]));
  }
  const check = `Check the corrections made since, and what depends on them; do not review again what is unchanged. A correction you prescribe is checked against the command and the standards as the plan is.`;
  return {numbers: null, inputs: [...lead, ...inputs], dc, bounded: last.number,
    intro: meaningMoved ? `This is a re-review, and the Meaning changed since the earlier review, which read everything at ${at}. Review the Meaning where it changed and where the tasks depend on it. ${check}`
      : `This is a re-review. An earlier review read everything at ${at}. ${check}`};
}

// ---- the expected time of a worker
export function expectedMinutes(repo, unit, given) {
  if (given !== undefined && given !== null) return expectedFrom({unit, given});
  return expectedFrom({unit, times: workerResultsIn(repo, unit).map(r => r.minutes)});
}

// ---- hand
// A unit is handed from inside a started action, at either stage of the plan: research from planning (before or after `open`),
// the others from inside the open change's worktree. Planning itself is handed on from any action or none.
export const hand = (...a) => inCommand(() => handRun(...a));
const noSuchModelWhy = role => `the host does not offer the model ${role.model} on provider ${role.provider} (role ${role.role}${role.profile ? `, profile ${role.profile}` : ''}), chosen at the ${role.modelLevel} level${role.providerLevel && role.providerLevel !== role.modelLevel ? ` (provider at the ${role.providerLevel} level)` : ''}`;
function approvalCoversLaunch(repo, t, unit, numbers, role) {
  if (unit !== 'tasks' || !numbers?.length) return false;
  let ledger = [];
  try { ledger = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { return false; }
  const ap = [...ledger].reverse().find(e => hv(e, 'kind') === 'approval' && hv(e, 'approved') !== ITEM_YES);
  if (!ap) return false;
  const apCommit = entryCommit(repo, t.name, ap.number);
  if (!apCommit) return false;
  const headPlanText = planAt(repo, 'HEAD', t.name) ?? '';
  const apPlanText = planAt(repo, apCommit, t.name) ?? '';
  const provider = role.provider ?? 'pi', effort = role.thinking;
  for (const n of numbers) {
    const headBlock = taskBlockOf(headPlanText, n);
    const apBlock = taskBlockOf(apPlanText, n);
    const taskHash = headBlock ? sha1(headBlock.text) : null;
    const apTaskHash = apBlock ? sha1(apBlock.text) : null;
    if (!validateExceptionLaunch({launch: {unit, task: n, taskHash, provider, model: role.model, effort}, entry: ap, approvalCommit: apCommit, apTaskHash, headPlanText}).ok) return false;
  }
  return true;
}

function handRun(ctx, {name, unit, questions, tasks, items, provider, model, thinking, owner, freshReview, brief, wait = false, minutes, loop, autoStart = null}) {
  const {repo, kitRoot, env} = ctx, doc = load(kitRoot), l = ctx.launcher;
  const t = targetOf(name, NOTHING_WRITTEN);
  if (unit === 'planning') refuseUncertainPlanner(ctx, name);
  if (items !== undefined && unit !== 'planning') throw refuse('no-items-here', 'retry-safe', '--items goes with --unit planning: it starts the planner of an item already wanted.', NOTHING_WRITTEN);
  if (unit === 'planning' && items !== undefined) return handPlannerFor(ctx, {t, items, brief, provider, model, thinking});
  checkout(repo, t, NOTHING_WRITTEN);
  if (!UNITS[unit]) throw refuse('no-such-unit', 'retry-safe', `"${unit}" is not a unit; the units are ${Object.keys(UNITS).join(', ')}.`, NOTHING_WRITTEN);
  // A hand the loop dispatches carries the loop's identity: only an eligible task is handed that way, and only the loop's own profiles are used.
  const looped = loop === undefined || loop === null ? null : loopIdentity(loop);
  if (looped && unit !== 'tasks') throw refuse('bad-loop-hand', 'retry-safe', 'the loop dispatches a task and nothing else.', NOTHING_WRITTEN);
  // Work the owner holds is not built: no task is handed until they say to go ahead.
  if (unit === 'tasks') { const held = nextOf(ctx, doc, t).held; if (held) throw refuse('held', 'stop', `tasks are not handed: ${heldLine(t, held)}`, NOTHING_WRITTEN); }
  const dir = draftDir(repo, t), on = t.name;
  let started = readStart(dir), auto = null;
  // Planning is handed on at any point of the change, from inside any action or none: the offer of a cheaper planner can come at the last ask of planning, after which no planning is started.
  if (unit === 'planning') {
    if (!l) throw refuse('no-launcher', 'stop', 'this call has no launcher, so no worker can be started.', NOTHING_WRITTEN);
    // The notice and the wake-ups of a worker that is out are addressed to the session that handed it: planning is not handed on past them.
    for (const wt of checkouts(repo)) for (const d of handDirs(wt)) {
      const h = readJson(join(d, 'hand.json'));
      if (isOut(h) && h.target === t.label) throw refuse('worker-out', 'stop', `the worker ${h.id} (${h.unit}) is out for ${t.label}; planning is not handed on while it is. Check it: govkit next ${t.name}; or stop it: govkit hand stop ${h.id} --why "<reason>".`, NOTHING_WRITTEN);
    }
    return handPlanningOn(ctx, {t, action: started?.target === t.label ? started.action : null, brief, provider, model, thinking});
  }
  if ((!started || started.target !== t.label) && UNITS[unit]) { auto = autoStart ? autoStart(ctx, t, UNITS[unit], {any: true}) : null; started = auto ? auto[0] : null; }
  if (!started || started.target !== t.label) {
    let next = null; try { next = nextOf(ctx, doc, t).action; } catch { /* no next action to name */ }
    throw refuse('not-started', 'retry-safe', `no action was started for ${t.label}; a unit is handed from inside a started action${next ? `; the next action is ${next}: run govkit start ${next} ${on}` : ` (govkit start <action> ${on})`}.`, NOTHING_WRITTEN);
  }
  const action = started.action;
  if (!UNITS[unit].includes(action)) {
    const can = Object.keys(UNITS).filter(u => UNITS[u].includes(action));
    throw refuse('wrong-unit', 'retry-safe', `${action} cannot hand ${unit}; it can hand ${can.length ? can.join(', ') : 'no unit'}.`, NOTHING_WRITTEN);
  }
  if (freshReview !== undefined) {
    if (unit !== 'plan-review') throw refuse('no-fresh-review-here', 'retry-safe', '--fresh-review goes with --unit plan-review.', NOTHING_WRITTEN);
    oneLine(freshReview, '--fresh-review');
  }
  if (unit === 'plan-review' && freshReview === undefined && !freshPlanDecision({repo, t, action: 'plan-review'}).fresh) throw refuse('review-in-context', 'retry-safe', 'a fresh plan reviewer is not due; re-review in context instead, or pass --fresh-review with the owner’s words requesting a fresh review.', NOTHING_WRITTEN);
  if (!l) throw refuse('no-launcher', 'stop', 'this call has no launcher, so no worker can be started.', NOTHING_WRITTEN);
  if (unit === 'planning') return handPlanningOn(ctx, {t, action, brief, provider, model, thinking});
  if (minutes !== undefined && !(Number(minutes) > 0)) throw refuse('bad-minutes', 'retry-safe', `--minutes takes a number of minutes above zero, not "${minutes}".`, NOTHING_WRITTEN);
  if (brief !== undefined) throw refuse('no-brief-here', 'retry-safe', '--brief goes with --unit planning: it is the first message of the session the planning is handed on to.', NOTHING_WRITTEN);
  // From the check of what is out until the record of this hand-over is written, no other hand-over of the change passes the same check.
  const release = takeLock(changeLockPath(repo, t.name), `the hand-overs of ${t.label}`);
  try {
  // The positions of the questions this hand-over names; false when they cannot be read (every question is then taken as held).
  let mine = null;
  const myNumbers = () => { if (mine === null) { try { mine = researchInputs(dir, started, questions === undefined ? undefined : numbersOf(questions)).numbers; } catch { mine = false; } } return mine; };
  const stale = [];
  for (const wt of checkouts(repo)) for (const d of handDirs(wt)) {
    const h = readJson(join(d, 'hand.json'));
    if (!h || h.target !== t.label || !OUT_STATES.includes(h.state)) continue;
    // Research beside research on other questions: the other worker is not in the way. Every other pair of units is.
    if (unit === 'research' && h.unit === 'research' && Array.isArray(h.numbers) && h.numbers.length && myNumbers() && !myNumbers().some(n => h.numbers.includes(n))) continue;
    const settle = operationsOf(l).wakeup === true ? `govkit next ${h.plan}` : `govkit hand wait ${h.id}`;
    const unitWords = h.unit === 'research' && h.numbers?.length ? `research, question${h.numbers.length > 1 ? 's' : ''} ${h.numbers.join(',')}` : h.unit;
    if (h.state === 'launching') throw refuse('worker-out', 'stop', `the hand ${h.id} (${unitWords}) for ${t.label} was interrupted after its launcher was invoked, so it may have started; look in Paseo for a session labelled govkit-hand=${h.id}, then run ${settle}.`, NOTHING_WRITTEN);
    if (h.state === 'unknown') throw refuse('worker-out', 'stop', `the worker ${h.id} (${unitWords}) for ${t.label} may have started; look in Paseo for a session labelled govkit-hand=${h.id}, then run ${settle}.`, NOTHING_WRITTEN);
    const s = workerState(l, h.ref);
    if (s.state === 'running') throw refuse('worker-out', 'stop', `the worker ${h.id} (${unitWords}) is still out for ${t.label}; ${operationsOf(l).wakeup === true ? `check it: ${settle}` : `wait for it: ${settle}`}.`, NOTHING_WRITTEN);
    if (s.state === 'unknown') throw refuse('worker-out', 'stop', `the worker ${h.id} (${unitWords}) for ${t.label} may still be out: its state is unknown (${s.detail}); ${operationsOf(l).wakeup === true ? `check it: ${settle}` : `wait for it: ${settle}`}.`, NOTHING_WRITTEN);
    if (existsSync(join(d, 'result.md'))) throw refuse('worker-out', 'stop', `the worker ${h.id} (${unitWords}) for ${t.label} has ended; its result is waiting: run ${settle} first.`, NOTHING_WRITTEN);
    stale.push({d, h, s});
  }
  if (['tasks', 'delivery-review'].includes(unit)) checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  // A delivery reviewer is chosen only from the current completed check: while the check has no result, or its result is not this
  // code's, the hand waits or is refused here, before a packet is made or a worker is launched. Nothing starts a check from here.
  if (unit === 'delivery-review') {
    const admitted = reviewReadiness(repo, t, {base: reviewBase(repo, t), held: started?.deliverCheck ?? null, kitRoot: ctx?.kitRoot});
    if (!admitted.ready) throw refuse('check-not-ready', 'stop', `no delivery reviewer can be handed yet: ${admitted.why}. This hand never starts a check; it is handed once the check has a completed result: ${admitted.state === 'none' ? `govkit deliver-check ${t.name}` : `govkit next ${t.name} --timed`}.`, NOTHING_WRITTEN);
    started = {...started, deliverCheck: admitted.dc};
  }
  const got = unit === 'research' ? researchInputs(dir, started, questions === undefined ? undefined : numbersOf(questions))
    : unit === 'tasks' ? (looped ? loopInputs(repo, t, looped, ctx) : tasksInputs(repo, t, tasks === undefined ? undefined : numbersOf(tasks), ctx)) : reviewInputs(repo, t, unit, doc, started, ctx, freshReview !== undefined);
  // The state of the index and the worktree before the worker starts, pinned with an eligible task's assignment: a snapshot that cannot be taken
  // stops the hand here, before anything is written or launched, because no return could then be checked against what was there.
  if (got.assignment) {
    ensureExcluded(repo);
    try { got.assignment.snapshot = snapshotOf(repo); }
    catch (e) { throw refuse('no-baseline', 'stop', `the state before the hand cannot be read, so the return could not be checked: ${firstLine(e)}.`, NOTHING_WRITTEN); }
    // An eligible retry over an earlier attempt that did not pass: checked before anything is written or launched.
    const why = retryProblem(repo, t, got.assignment, got.assignment.snapshot);
    if (why) throw refuse('retry-boundary', 'stop', `${why}.`, NOTHING_WRITTEN);
  }
  // The role's model and effort: kit, host, project, this plan's change choice, and this hand-over's own options (models.mjs).
  let role;
  // The ratings are the plan's as committed at the commit handed (before a plan is committed, the draft's or the first look's); a task's profile is its Profile line.
  const ratings = ratingWords(parsePlan(planAt(repo, 'HEAD', t.name) ?? '').ratings) ?? ratingsOf(repo, t.name);
  try { role = resolveRole(kitRoot, WORKFLOW[unit], {repo, env, plan: t.name, ratings, unit, taskProfile: looped ? {name: looped.profile, reason: `the loop's attempt ${looped.attempt} of run ${looped.run}`} : got.taskProfile ?? null, choice: provider !== undefined || model !== undefined || thinking !== undefined ? {provider, model, thinking} : null}); }
  catch (e) { throw refuse('bad-model-choice', 'stop', `a model choice cannot be used: ${firstLine(e)}.`, NOTHING_WRITTEN); }
  let singleHandException = null;
  if ((unit === 'tasks' || unit === 'research') && exceedsWorkerCeiling(role, resolveProfiles({kitRoot, repo, env}), {unit})) {
    const hasOwnerFlag = typeof owner === 'string' && owner.trim() !== '';
    if (!hasOwnerFlag && !approvalCoversLaunch(repo, t, unit, got.numbers, role)) {
      throw refuse('ceiling-exceeded', 'stop', `${modelAt(role.model, role.thinking, role.provider)} exceeds the worker ceiling (${unit === 'research' ? 'researcher' : 'strong-executor'}): pass --owner "<their words>" for a single-hand exception or record an approval entry in ${planLedger(t.name)} for this exact task and model.`, NOTHING_WRITTEN);
    }
    if (hasOwnerFlag) singleHandException = owner.trim();
  }
  if (hasModel(l, role) === false) throw refuse('no-such-model', 'stop', `${noSuchModelWhy(role)}.`, NOTHING_WRITTEN);
  // Nothing has been written so far.
  for (const {d, h, s} of stale) writeJson(join(d, 'hand.json'), {...h, state: 'failed', why: `the worker ended (${s.state}) and was not waited for`, awaitingResult: true});
  const named = ['plan-review', 'execute', 'delivery-review'].includes(action) ? standardsFor(planText(repo, t.name), unit === 'tasks' ? {tasks: got.numbers} : {}) : [], standards = got.bounded ? [] : named;
  if (got.bounded && named.length) got.inputs.push({heading: 'Standards (not included)', body: named.map(n => `- \`govkit standard ${n}\``).join('\n')});
  ensureExcluded(repo);
  // The folder is made exclusively, so that two hand-overs in the same second cannot take one id.
  mkdirSync(join(repo, HAND), {recursive: true});
  let id = `${unit}-${stamp()}`, folder = join(repo, HAND, id);
  for (let k = 2; ; k++) {
    try { mkdirSync(folder); break; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    id = `${unit}-${stamp()}-${k}`; folder = join(repo, HAND, id);
  }
  const stage = stageOf(repo, t), open = stage === 'open', primaryResearch = unit === 'research' && stage === 'intent';
  if (singleHandException && open) {
    let exRaw = newEntry(kitRoot, 'plan-ledger', 'owner-answer', {
      action,
      route: 'single-hand exception',
      date: today(),
      session: sessionOf(env),
      base: shortRefOf(repo, 'HEAD'),
      plan: t.name,
      authority: singleHandException,
      summary: `single-hand execution exception for ${id} (${unit === 'tasks' ? `task ${got.numbers.join(',')}` : unit}: ${modelAt(role.model, role.thinking, role.provider)})`,
    });
    const exLines = [
      '- none: single-hand execution exception',
      `- hand: ${id}`,
      `- unit: ${unit}`,
      `- task: ${unit === 'tasks' ? got.numbers.join(',') : 'none'}`,
      `- provider: ${role.provider ?? 'pi'}`,
      `- model: ${role.model}`,
      `- effort: ${role.thinking}`,
      `- owner: ${singleHandException}`,
    ].join('\n');
    exRaw = exRaw.replace(/(^## Rounds answered\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, h) => `${h}${exLines}\n`);
    const bad = validateEntry(kitRoot, parseLedger(exRaw).entries[0]);
    if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the single-hand exception entry: ${bad[0]}.`);
    const lp = join(repo, planLedger(t.name)), prev = existsSync(lp) ? readFileSync(lp, 'utf8') : '';
    writeFileSync(lp, appendEntry(prev, exRaw));
    git(repo, ['add', '-f', planLedger(t.name)]);
    git(repo, ['commit', '-m', `plan-ledger: single-hand exception for ${id}`, '--', planLedger(t.name)]);
  }
  const packetPath = join(folder, 'packet.md'), resultPath = join(folder, 'result.md'), head = headOf(repo);
  if (got.assignment) got.assignment.commit = head;
  const base = git(repo, ['rev-parse', '--short', 'HEAD'], {soft: true})?.trim() || 'none';
  const level = unit === 'plan-review' ? planLevel(planAt(repo, 'HEAD', t.name) ?? '') : '';
  const header = {...(TEMPLATE[unit].id === 'plan-ledger' ? {plan: t.name} : {}), ...(level ? {level} : {}), ...(unit === 'research' && got.numbers?.length ? {answers: got.numbers.join(', ')} : {}), action, route: 'pending', date: today(), session: sessionOf(env), base};
  // The sections of the draft the packet's skeleton is made from are the ones due where the draft was made: a review asked for fewer than the template holds gets a skeleton of the same shape as its draft, so the two headings agree.
  const tpl = TEMPLATE[unit], holds = holdsOfDraft(repo, t, DRAFT[unit]), skeleton = (unit === 'tasks' ? got.numbers.map(n => newEntry(kitRoot, tpl.id, tpl.entry, {...header, task: n}, {holds})) : [newEntry(kitRoot, tpl.id, tpl.entry, header, {holds})])
    .map(e => (got.assignment ? pinProofFields(e, got.assignment) : e)).map(e => (got.dc ? fillDelivery(e, got.dc) : e).replace(/\n+$/, '')).join(SEP) + '\n';
  const inputs = ['# Inputs', '', ...(got.intro ? [got.intro, ''] : []), `- Target: ${t.label}`, `- Unit: ${unit}${got.numbers ? ` ${got.numbers.join(',')}` : ''}`, `- Work in: ${repo}`, '- Commit nothing in the change worktree.', `- Write your result to: ${resultPath}`, '- The entry to fill is the last section of this packet, "Result to fill".', '',
    'The result is the entry (or entries) in that section, filled in. Keep every header line as given; fill `summary` and the lines after `base`. The command writes `authority`.', '',
    '## The unit', '', ...got.inputs.flatMap(x => [`### ${x.heading}`, '', x.body, '']), ''].join('\n');
  // The result section ends the packet, and the last part, so that it is read last.
  const result = ['## Result to fill', '',
    'The result file is plain text that begins with the line "entry:"; do not put it in a code fence.', '',
    ...(unit === 'tasks' ? ['Replace the words on each `outcome:` line with one of them: done, partly done or blocked. A task done again after a finding is `done`.', ''] : []),
    ...(got.bounded ? [`For a section the corrections do not touch, write \`unchanged since entry ${got.bounded}\`. Answer every section.`, ''] : []), ...fence(skeleton), '',
    ...(REVIEWS.includes(unit) ? [`Answer every section; each carries its instruction. When the result is written, check it: \`govkit record submit ${t.name} ${unit} --file ${shownPath(ctx, resultPath)}\`. It lists what is missing; fix that in the result file and run it again until it says complete.`, ''] : [])].join('\n');
  // A worker gets the full text of the rules its unit uses (it cannot run a command to read one). The research rule is long: it is carried whole
  // for research and for a first plan review, and named for the rest. The result template is printed once, as the skeleton above.
  const card = renderCard(doc, 'worker', kitRoot, {whole: true, only: [], standards, unit, given: unit === 'research' || (unit === 'plan-review' && !got.bounded) ? [] : ['research']});
  const body = card.replace('<!-- slot: inputs -->', () => inputs.replace(/\n+$/, '\n')).replace(/\n*$/, '\n\n'), packet = body + result;
  const wsTitle = primaryResearch ? 'primary checkout' : t.name;
  const title = `${unit === 'tasks' ? `execution · tasks ${got.numbers.join(',')}` : unit === 'research' && got.numbers?.length ? `research ${got.numbers.join(',')}` : unit.replace('-', ' ')} · ${t.name}`;
  writeFileSync(packetPath, packet);
  const parts = splitPacket(body, result), partPaths = parts.length > 1 ? parts.map((_, k) => join(folder, `packet.${k + 1}.md`)) : [];
  partPaths.forEach((f, k) => writeFileSync(f, parts[k]));
  const logFile = join(folder, 'worker.log');
  // A hand-over made without --wait from a session the launcher can name starts its worker with the notice to that session.
  // A loop-dispatched hand tells no planner and sets no planner timer: the loop owns the attempt and waits for it itself.
  const me = ownSession(l, env), tell = !looped && !wait && me && operationsOf(l).startNotify === true ? me.id : null;
  const expected = expectedMinutes(repo, unit, minutes === undefined ? undefined : Number(minutes)), startedAt = new Date().toISOString();
  // What every later reading of this hand is built on: the pinned assignment, its fixed terms and the state before it started. It is saved before
  // the launcher is invoked, so a start that is interrupted, uncertain or answered still has its pin on disk, and no second hand is taken over it.
  const baseRecord = {id, unit, action, target: t.label, plan: t.name, numbers: got.numbers, head, assignment: got.assignment ?? null,
    ...(looped ? {owner: LOOP_OWNER, loop: {run: looped.run, task: looped.task, attempt: looped.attempt, profile: looped.profile}} : {}),
    role: role.role, profile: role.profile ?? null, profileWhy: role.profileWhy ?? null, provider: role.provider, providerLevel: role.providerLevel, model: role.model, modelLevel: role.modelLevel, thinking: role.thinking, thinkingLevel: role.thinkingLevel, launcher: l.kind, started: startedAt, logFile,
    expected: {minutes: expected.minutes, source: expected.source, n: expected.n}};
  let ws = {id: null}, ref, started0;
  try {
    if (!primaryResearch && stage !== 'intent') ws = ensureWorkspace(l, {repo: primaryTop(repo), path: repo, title: wsTitle});
    // The launch intent: complete, and written before the prompt can start a worker.
    writeJson(join(folder, 'hand.json'), {...baseRecord, workspace: ws.id ?? null, state: 'launching', why: 'the launcher was invoked and has not answered'});
    started0 = startWorker(l, {worker: true, child: !!me, notify: tell, workspace: ws.id, cwd: primaryResearch ? primaryTop(repo) : repo, primaryResearch, title, provider: role.provider, model: role.model, thinking: role.thinking,
      labels: {'govkit-plan': t.name, 'govkit-unit': unit, 'govkit-hand': id},
      prompt: `Read the file ${packetPath} in full and do exactly what it says. Commit nothing in the change worktree. ${sizeOf(packet, partPaths)} When you are done, write the result file it names and reply with one line.`, logFile, env});
    ref = started0.ref;
    if (primaryResearch) ws.id = started0.workspace ?? null;
  } catch (e) {
    if (e?.uncertain) {
      writeJson(join(folder, 'hand.json'), {...baseRecord, workspace: ws.id ?? null,
        state: 'unknown', why: `the start may have happened: ${firstLine(e)}`});
      throw refuse('launch-uncertain', 'stop', `the worker may have started; look in Paseo for a session labelled govkit-hand=${id} before handing again.`, `The hand ${id} was written in state unknown; govkit hand wait ${id} settles it.`);
    }
    rmSync(folder, {recursive: true, force: true});
    throw refuse('launch-failed', 'stop', `the worker could not be started: ${firstLine(e)}.`, NOTHING_WRITTEN);
  }
  const record = {...baseRecord, ref, workspace: ws.id ?? null, state: 'running', session: me?.id ?? null,
    ...(tell ? {notice: started0.notice === true, ...(started0.notice === true ? {} : {noticeWhy: started0.noticeWhy ?? 'not said'})} : {})};
  // The timed wake-up of the session that handed the work: first at twice the expected time, then every ten minutes (hand-over.md, "The timer").
  let timer = null, firstAt = null;
  if (!looped && !wait && me && operationsOf(l).wakeup === true) {
    firstAt = new Date(Date.now() + 2 * expected.minutes * 60_000);
    timer = setWakeup(l, {session: me.id, first: firstAt, every: 10, within: 60, name: timerName({unit, numbers: got.numbers, plan: t.name}), env,
      prompt: wakePrompt(id, t.name)});
    if (timer.ok) { record.wakeups = timerRecord(timer); firstAt = timer.times[0]; } else record.wakeupWhy = timer.why;
  }
  writeJson(join(folder, 'hand.json'), record);
  release();
  // A failed worker's session stays open to be looked at until the same work is handed again.
  const closedNow = [];
  for (const d of handDirs(repo)) {
    const p = readJson(join(d, 'hand.json'));
    if (!p || p.id === id || p.state !== 'failed' || p.closed || !p.ref || p.target !== t.label || p.unit !== unit || String(p.numbers ?? '') !== String(got.numbers ?? '')) continue;
    const c = closeWorker({style: 'rehand', id: p.id, ref: p.ref, closed: p.closed === true, launcher: l, save: () => writeJson(join(d, 'hand.json'), {...p, closed: true})});
    if (c.line) closedNow.push(c.line);
  }
  const noticeSet = record.notice === true, timerSet = timer?.ok === true;
  const common = [...(auto ? [auto[1]] : []), `handed: ${id}`, `worker: ${title}`, `session: ${ref}`, `workspace: ${ws.id ? `${wsTitle} (${ws.id})` : !primaryResearch && !open && l.kind === 'paseo' ? "the planning session's own" : `none (${ws.why ?? 'not made'})`}`,
    ...(started0.detachFailed ? [`not detached: the session is a subagent of this one (${started0.detachFailed})`] : []),
    `model: ${role.model} · ${role.thinking}${role.profile ? ` (profile ${role.profile}: ${role.profileWhy})` : ''}`, `packet: ${shownPath(ctx, packetPath)}`,
    ...(looped ? [`loop: run ${looped.run}, task ${looped.task}, attempt ${looped.attempt} (${looped.profile}); the result returns to the loop, not to a planner`] : []), ...closedNow];
  if (!wait && (noticeSet || timerSet)) {
    return {output: [...common, `expected: ${expected.minutes} minutes (${expectedWords(unit, expected)})`,
      noticeSet ? `notice: set; session ${me.id} is told within seconds when the worker finishes, errors or is stopped` : `notice: not set (${record.noticeWhy ?? operationsOf(l).startNotify?.cannot ?? 'not asked for'})`,
      timerSet ? `first check: ${clockOf(firstAt, timer.timeZone)} ${timer.timeZone} (twice the expected time), then every 10 minutes; the one timer: ${timerName({unit, numbers: got.numbers, plan: t.name})} (${timer.ids[0]})` : `no wake-up set (${record.wakeupWhy ?? operationsOf(l).wakeup?.cannot ?? 'not asked for'}); if the notice is lost, the next kit command for this change checks the worker`,
      `The worker is out: tell the owner its name and the expected time above, and end this turn now. Do not run govkit hand wait: ${noticeSet ? 'the host tells this session when the worker ends' : 'this session is woken at the first check'} (see govkit rule workers).`].join('\n') + '\n', id};
  }
  const why = wait ? null : me ? `no notice or wake-up could be set (${[record.noticeWhy, record.wakeupWhy].filter(Boolean).join('; ') || 'this host cannot'})`
    : l.kind !== 'paseo' ? `${operationsOf(l).wakeup.cannot}, so the wait is done in this command`
      : 'this call is not inside a session, so there is no session to tell or wake';
  return {output: [...common, ...(why ? [`waiting: ${why}`] : []), `Then: govkit hand wait ${id}`].join('\n') + '\n', id};
  } finally { release(); }
}

// Planning handed on: one visible session on the planner's profile, in the change's workspace, with the brief as its first message. It is recorded and not
// waited for, and the first look stays in the start record for the new session to find.
function handPlanningOn(ctx, {t, action, brief, provider, model, thinking}) {
  const {repo, kitRoot, env} = ctx, l = ctx.launcher, no = (code, why, cls = 'retry-safe') => refuse(code, cls, why, NOTHING_WRITTEN);
  if (brief === undefined) throw no('no-brief', 'planning is handed on with a brief: give --brief <file>, the text the new session starts from (what the owner asked, what was decided, what is left).');
  let text;
  try { text = readFileSync(brief, 'utf8'); } catch (e) { throw no('no-brief', `the brief ${brief} cannot be read: ${firstLine(e)}.`); }
  if (!text.trim()) throw no('no-brief', `the brief ${brief} is empty.`);
  const ratings = ratingWords(parsePlan(planAt(repo, 'HEAD', t.name) ?? '').ratings) ?? ratingsOf(repo, t.name);
  let role;
  try { role = resolveRole(kitRoot, WORKFLOW.planning, {repo, env, plan: t.name, ratings, choice: provider !== undefined || model !== undefined || thinking !== undefined ? {provider, model, thinking} : null}); }
  catch (e) { throw refuse('bad-model-choice', 'stop', `a model choice cannot be used: ${firstLine(e)}.`, NOTHING_WRITTEN); }
  if (hasModel(l, role) === false) throw no('no-such-model', `${noSuchModelWhy(role)}.`, 'stop');
  let id = `planning-${stamp()}`, folder = join(repo, HAND, id);
  for (let k = 2; existsSync(folder); k++) { id = `planning-${stamp()}-${k}`; folder = join(repo, HAND, id); }
  const open = stageOf(repo, t) === 'open', title = `planning · ${t.name}`, head = headOf(repo), logFile = join(folder, 'worker.log');
  const handedBy = ownSession(l, env)?.id ?? sessionOf(env ?? {});
  ensureExcluded(repo);
  mkdirSync(folder, {recursive: true});
  let ws = {id: null}, started0, place = null;
  try {
    if (stageOf(repo, t) !== 'intent') place = ensurePlaceToken(repo);
    if (open) ws = ensureWorkspace(l, {repo: primaryTop(repo), path: repo, title: t.name});
    started0 = startWorker(l, {child: !!ownSession(l, env), workspace: ws.id, cwd: repo, title, provider: role.provider, model: role.model, thinking: role.thinking,
      labels: {'govkit-plan': t.name, 'govkit-unit': 'planning', 'govkit-hand': id}, prompt: text, logFile});
  } catch (e) {
    const rec = {id, unit: 'planning', action, target: t.label, plan: t.name, numbers: undefined, head, role: role.role, profile: role.profile ?? null, profileWhy: role.profileWhy ?? null, provider: role.provider, providerLevel: role.providerLevel, model: role.model, modelLevel: role.modelLevel, thinking: role.thinking, thinkingLevel: role.thinkingLevel, launcher: l.kind, workspace: ws.id ?? null, logFile};
    if (e?.uncertain) {
      writeJson(join(folder, 'hand.json'), {...rec, handedBy, state: 'unknown', why: `the start may have happened: ${firstLine(e)}`, started: new Date().toISOString()});
      throw refuse('launch-uncertain', 'stop', `the session may have started; look in Paseo for a session labelled govkit-hand=${id} before handing again.`, `The hand ${id} was written in state unknown. Do not retry or continue locally while the launch is unverified.`);
    }
    rmSync(folder, {recursive: true, force: true});
    throw refuse('launch-failed', 'stop', `the session could not be started: ${firstLine(e)}.`, NOTHING_WRITTEN);
  }
  writeJson(join(folder, 'hand.json'), {id, unit: 'planning', place, action, target: t.label, plan: t.name, head, role: role.role, profile: role.profile ?? null, profileWhy: role.profileWhy ?? null, provider: role.provider, providerLevel: role.providerLevel, model: role.model, modelLevel: role.modelLevel,
    thinking: role.thinking, thinkingLevel: role.thinkingLevel, launcher: l.kind, ref: started0.ref, workspace: ws.id ?? null, state: 'handed-on', started: new Date().toISOString(), logFile, handedBy});
  releaseContinuation(ctx, t.name);
  return {output: [`handed planning on: ${id}`, `session: ${started0.ref}`, `workspace: ${ws.id ? `${t.name} (${ws.id})` : !open && l.kind === 'paseo' ? "the planning session's own" : `none (${ws.why ?? 'not made'})`}`,
    ...(started0.detachFailed ? [`not detached: the session is a subagent of this one (${started0.detachFailed})`] : []),
    `model: ${role.model} · ${role.thinking}${role.profile ? ` (profile ${role.profile}: ${role.profileWhy})` : ''}`,
    'Not waited for: the new session owns this change from here, and runs govkit next ' + t.name + ' itself to see which action is next; the first look stays.'].join('\n') + '\n', id};
}

// ---- wait
function costText(cost, fromLog) {
  if (cost) return costLine(cost, null);
  let w = null; try { w = fromLog(); } catch { /* unreadable log: not reported */ }
  return costLine(null, w);
}
// The part files of a split packet are only for the worker to read; they go when the hand is taken or has failed.
const dropParts = folder => { try { for (const f of readdirSync(folder)) if (/^packet\.\d+\.md$/.test(f)) rmSync(join(folder, f)); } catch { /* none */ } };
// What to do after a hand failed: hand the unit again, or do it here; blocked when it keeps failing.
const retryLine = h => h.plan == null
  ? `Next: hand it again with govkit research; if it fails again, take the route blocked.`
  : `Next: hand it again: govkit hand ${h.plan} --unit ${h.unit}${h.unit === 'tasks' && h.numbers?.length ? ` --tasks ${h.numbers.join(',')}` : h.unit === 'research' && h.numbers?.length ? ` --questions ${h.numbers.join(',')}` : ''}; or do the work in this session; if it fails again, take the route blocked.`;
// The drafts of the action that handed a hand-over: in the change worktree at meaning or open (including research handed at intent
// before the place was made), else in the primary checkout.
function draftsOf(repo, h) {
  const t = targetOf(h.plan, NOTHING_WRITTEN);
  const top = stageOf(repo, t) !== 'intent' ? worktreeOf(repo, `${CHANGE_PREFIX}${t.name}`) ?? repo : primaryTop(repo), dir = join(top, draftsDir(t.name)), started = readStart(dir);
  const live = !!started && started.action === h.action && started.target === h.target;
  const noteHand = () => updateStart(dir, cur => { const now = cur ?? started; return (now.hands ?? []).includes(h.id) ? now : {...now, hands: [...(now.hands ?? []), h.id]}; });
  return {t, dir, started, live, noteHand};
}
// A hand-over recorded as failed, for the reasons a stop or a check finds: the record keeps what the worker used and its state, the parts of its
// packet go, and the worker's last words are returned. The record is read again inside the lock, so `h` is what is on disk.
function markFailed(ctx, {repo, folder, file, h, why, s, extra = {}}) {
  const l = ctx.launcher, usage = h.ref && l ? usageOf(l, h.ref) : null, kept = usage ? {usage} : {};
  const words = h.ref && l ? lastWords(l, h.ref, {logFile: h.logFile}) : '';
  writeJson(file, {...h, state: 'failed', why, workerState: s?.state, cost: s?.cost ?? null, ...kept, ...extra, ended: new Date().toISOString()}); dropParts(folder);
  if (usage) { try { const d = draftsOf(repo, h); if (d.live) d.noteHand(); } catch { /* the drafts are not there: the usage stays in the record */ } }
  return words;
}
// Removes the timed wake-ups of a hand-over and records that it has none. Returns lines to say when one could not be removed.
function dropWakeups(ctx, file) {
  const h = readJson(file), ids = h?.wakeups?.ids ?? [], out = [];
  if (!ids.length || !ctx.launcher) return out;
  const r = removeWakeup(ctx.launcher, ids);
  if (r.cannot) return out;
  writeJson(file, {...h, wakeups: r.failed.length ? {...h.wakeups, ids: r.failed.map(f => f.id)} : undefined});
  for (const f of r.failed) out.push(`wake-up ${f.id} was not removed: ${f.why}`);
  return out;
}

export function handWait(ctx, {id, timeout = 540}) {
  const l = ctx.launcher;
  const found = locateHand(ctx, id), {repo, folder, file} = found;
  // A hand interrupted after its launcher was invoked is settled as an uncertain start, never started again until this has been read: the record
  // keeps the pin, so a worker that did begin can still be taken in, and one that did not is failed as an uncertain start.
  let h = found.h;
  if (h.state === 'launching') { h = {...h, state: 'unknown', why: 'the start was interrupted after its launcher was invoked'}; writeJson(file, h); }
  // Independent planners do not return result.md; its absence cannot settle their launch, and only a person who looked in Paseo can.
  if (h.unit === 'planning' && h.state === 'unknown')
    return {output: `${id}: launch still uncertain; look in Paseo for govkit-hand=${id}. If a session is there, attach it: govkit hand reconcile ${id} --ref <session>. If none started, record that: govkit hand reconcile ${id} --not-started --why "<reason>". Do not start another planner while the launch is unverified.\n`, state: 'unknown'};
  if (h.state === 'unknown' && !existsSync(join(folder, 'result.md'))) {
    // An eligible task's hand keeps a pin: a result file that is not there yet does not settle its launch, because the worker may still be
    // writing it. It stays unresolved, with its pinned assignment and the state before it started, so a late return can still be checked and
    // no second hand is taken over it; the owner settles it by stopping it when no worker is there.
    if (h.assignment) return {output: `${id}: unresolved: the start may have happened and no result has come back; the pinned assignment and the state before it are kept, and no second hand may be taken over it. Look in Paseo for a session labelled govkit-hand=${id}; if one is there, stop it: govkit hand stop ${id} --why "<reason>".\n`, state: 'unknown'};
    writeJson(file, {...h, state: 'failed', why: 'the start was uncertain and no result came back', awaitingResult: true, ended: new Date().toISOString()}); dropParts(folder);
    return {output: `${id}: failed: the start was uncertain and no result came back\n${retryLine(h)}\n`, state: 'failed'};
  }
  // A result repaired after its hand-over failed is taken in without running the worker again; one left unrepaired keeps its failed state.
  if (h.state === 'failed' && h.awaitingResult === true) {
    const r = withHandLock(folder, () => takeIn(ctx, {repo, folder, file, id, s: {state: h.workerState ?? 'failed', cost: h.cost ?? null}}));
    if (r.state === 'returned') r.output += afterTakeIn(ctx, {file, ref: h.ref, filed: r.filed}).map(x => x + '\n').join('');
    return r;
  }
  if (h.state !== 'running' && h.state !== 'unknown') return {output: `${id}: ${h.state}${h.taken ? ' (taken into the drafts)' : ''}${h.why ? `: ${h.why}` : ''}\n${h.state === 'failed' ? retryLine(h) + '\n' : ''}`, state: h.state};
  if (!l) throw refuse('no-launcher', 'stop', 'this call has no launcher, so the worker cannot be read.', NOTHING_WRITTEN);
  const until = Date.now() + Number(timeout) * 1000, pollMs = ctx.pollMs ?? 5000;
  let s = {state: 'unknown', cost: null, detail: 'the start was uncertain'};
  // A hand in state unknown has no session to read: its result file is all there is.
  if (h.ref) for (;;) {
    s = workerState(l, h.ref);
    if (s.state !== 'running' && s.state !== 'unknown') break;
    if (Date.now() >= until) return s.state === 'unknown'
      ? {output: `${id}: unknown: ${s.detail}\nThen: govkit hand wait ${id}\n`, state: 'unknown'}
      : {output: `${id}: still running after ${timeout} s (session ${h.ref}); wait again: govkit hand wait ${id}\n`, state: 'running'};
    sleep(Math.min(pollMs, until - Date.now()));
  }
  const r = withHandLock(folder, () => takeIn(ctx, {repo, folder, file, id, s}));
  if (r.state === 'returned' || r.state === 'failed') r.output += afterTakeIn(ctx, {file, ref: h.ref, filed: r.filed}).map(x => x + '\n').join('');
  return r;
}

// What follows a take-in, as the check does it and the wait now does: the timed wake-ups are removed and, for a result that was filed, the worker's session is
// closed. Returns the lines to say.
function afterTakeIn(ctx, {file, ref, filed}) {
  const l = ctx.launcher, out = [...dropWakeups(ctx, file)];
  if (filed && ref) {
    const c = closeWorker({style: 'filed', ref, launcher: l, save: () => { const cur = readJson(file); if (cur) writeJson(file, {...cur, closed: true}); }});
    if (c.line) out.push(c.line);
  }
  return out;
}

// Why any worker task's hand cannot be read the ordinary way when its pin is missing: every worker task hand must carry its pinned
// assignment, never be taken as a task from before the format, because that would drop the very check its hand was given.
function pinMissing(repo, h) {
  const text = planAt(repo, 'HEAD', h.plan) ?? '', plan = parsePlan(text), n = (h.numbers ?? [])[0];
  const task = (plan.tasks ?? []).find(x => x.n === n);
  return {why: `the hand holds no pinned assignment for task ${task?.n ?? n ?? '?'}, so its return cannot be checked`};
}
// Why a returned result cannot count as a pass for its pinned task, or null.
export function pinnedProblem(repo, h, text) {
  return pinnedProblemOf({h, text}, {
    head: () => git(repo, ['rev-parse', 'HEAD']).trim(),
    planText: () => planAt(repo, 'HEAD', h.plan) ?? '',
    snapshot: () => snapshotOf(repo),
    sha1,
  });
}
// The entries of a returned result appended to the action's draft, once: the read of the draft, the append and the receipt are made under one lock
// of the drafts folder, so that a second caller reads what the first wrote and appends nothing twice. Returns {written, receipt}.
function appendEntries(ctx, {h, t, repo, dir, started, draftFile, draftPath, entries, id}) {
  const unlock = takeLock(draftsLockPath(dir), `the drafts of ${h.target}`);
  try {
    let cur = null; try { cur = readFileSync(draftPath, 'utf8'); } catch { /* absent */ }
    // A taken evidence entry names the hand that did the task, with its model; the worker leaves the line empty.
    const taken = h.unit === 'tasks' ? entries.map(e => ({...e, raw: setHeader(e.raw, 'worker', `${id} · ${h.model}`)})) : entries;
    const added = taken.map(e => e.raw.replace(/\n+$/, '')).join(SEP);
    // A draft is untouched only when it is absent, or still exactly as the start made it and holding no answered entry: a draft that already
    // holds filed entries (an earlier cycle's evidence, kept by a later start) is concatenated to, never replaced.
    let parsed = null; try { parsed = cur === null ? null : parseLedger(cur); } catch { /* not a ledger: append */ }
    const answered = parsed ? parsed.entries.some(e => hv(e, 'summary') !== '') : false;
    const untouched = cur === null || (started.drafts?.[draftFile] && sha1(cur) === started.drafts[draftFile].sha1 && !answered);
    // A draft that holds filed entries may still end in the blank skeleton a later start put after them. It carries no result, and filing after it
    // would leave it between the filed entries, where submission reads it as an unanswered entry and refuses the draft: it is dropped first.
    let kept = cur;
    if (parsed && answered) { let last = -1; parsed.entries.forEach((e, i) => { if (hv(e, 'summary') !== '') last = i; });
      if (last >= 0 && last < parsed.entries.length - 1) kept = serializeLedger({...parsed, entries: parsed.entries.slice(0, last + 1)}); }
    let have = []; try { have = kept === null ? [] : parseLedger(kept).entries.map(e => e.raw.trim()); } catch { /* not a ledger: append */ }
    // Taken before (a wait cut short after the draft was written): not appended again.
    let written;
    if (!untouched && taken.every(e => have.includes(e.raw.trim()))) { written = kept; if (kept !== cur) writeFileSync(draftPath, kept); }
    else { written = (untouched ? added : kept.replace(/\n+$/, '') + SEP + added) + '\n'; writeFileSync(draftPath, written); }
    const k = kindOfFile(draftFile), receipt = receive(ctx, {t, stage: stageOf(repo, t), dir, file: draftFile, path: draftPath, text: written, kind: k.kind});
    return {written: receipt.text, receipt};
  } finally { unlock(); }
}
// The take-in of a result: the one place a worker's result is filed or its hand-over failed, run under the lock of the hand-over by the wait and by the
// check. A second caller finds the record as the first left it and writes nothing. `came` says how the result came back (the notice, a timed check or a
// later command); `s` is the worker's state, read from the host by the caller. Returns {output, state, filed}.
function takeIn(ctx, {repo, folder, file, id, s, came}) {
  const l = ctx.launcher, h = readJson(file);
  if (!h) throw refuse('no-such-hand', 'retry-safe', `there is no hand ${id} in ${join(repo, HAND)}.`, NOTHING_WRITTEN);
  if (h.standalone) return takeInStandalone(ctx, {repo, folder, file, id, s, came});
  // A hand-over failed because its result could not be read or could not count keeps its failed state while its result stays as it was, and a
  // result.md repaired since is taken in as it stands: the worker is not run again to produce it.
  const repairing = h.state === 'failed' && h.awaitingResult === true,
    stillFailed = () => ({output: `${id}: failed${h.taken ? ' (taken into the drafts)' : ''}${h.why ? `: ${h.why}` : ''}\n${retryLine(h)}\n`, state: 'failed', filed: false});
  if (h.state !== 'running' && h.state !== 'unknown' && !repairing) return {output: `${id}: ${h.state}${h.taken ? ' (taken into the drafts)' : ''}${h.why ? `: ${h.why}` : ''}\n${h.state === 'failed' ? retryLine(h) + '\n' : ''}`, state: h.state, filed: false};
  let text = null; try { text = normalResult(readFileSync(join(folder, 'result.md'), 'utf8')); } catch { /* absent */ }
  // What the worker used, kept whether or not its result is taken, for the route's Govkit-Worker-Usage trailer (docs/completion.md, "Cost").
  const usage = h.ref ? usageOf(l, h.ref) : null, kept = usage ? {usage} : {};
  const {t, dir, started, live, noteHand} = draftsOf(repo, h);
  const why = resultProblem(h, text);
  if (why) {
    if (repairing) return stillFailed();   // not repaired: the record and the drafts are left as the failure found them
    const words = h.ref ? lastWords(l, h.ref, {logFile: h.logFile}) : '';
    writeJson(file, {...h, state: 'failed', why, awaitingResult: true, workerState: s.state, cost: s.cost, ...kept, ended: new Date().toISOString()}); dropParts(folder);
    if (live && usage) noteHand();
    return {output: [`${id}: failed: ${why}`, `worker: ${s.state}${s.detail ? ` (${s.detail})` : ''}`, 'last words:', words.trimEnd() || '(none)', retryLine(h)].join('\n') + '\n', state: 'failed', filed: false};
  }
  // Take the result into the calling action's drafts.
  if (!live) {
    if (repairing) return {output: `${id}: failed: its result reads now, but ${h.action} is not started for ${h.target}; start it again, then wait again: govkit hand wait ${id}. No worker is run again.\n`, state: 'failed', filed: false};
    throw refuse('not-started', 'stop', `the result of ${id} is valid, but ${h.action} is no longer started for ${h.target}; start it again, then ${l && operationsOf(l).wakeup === true ? `the next kit command for this change checks the worker (govkit next ${h.plan})` : `run govkit hand wait ${id}`}.`, NOTHING_WRITTEN);
  }
  if (REVIEWS.includes(h.unit) && h.head !== headOf(repo)) {
    const moved = "the plan's branch moved since the review was handed; hand it again";
    writeJson(file, {...h, state: 'failed', why: moved, workerState: s.state, cost: s.cost, ...kept, ended: new Date().toISOString()}); dropParts(folder);
    if (usage) noteHand();
    return {output: `${id}: failed: ${moved}\n${retryLine(h)}\n`, state: 'failed', filed: false};
  }
  // An eligible task's return counts only if it keeps the pinned terms, the pinned branch and its edits inside the Write list, and returns the
  // pinned proof fields. Anything else is an open finding in the drafts: the returned material and the comparison are kept beside it, no evidence is
  // filed, the worker's edits are left as they are, and nothing is retried here.
  if (h.unit === 'tasks') {
    const bad = h.assignment ? pinnedProblem(repo, h, text) : pinMissing(repo, h);
    if (bad && isLoopHand(h) && bad.loopOutside) {
      const entries = parseLedger(text).entries;
      const passed = entries.every(e => /^done$/i.test(String(hv(e, 'outcome') ?? '').trim()));
      const {why: wasWhy, awaitingResult: wasAwaiting, ...base} = h;
      writeJson(file, {...base, state: 'returned', taken: true, passed, awaitingFiling: true, loopOutside: bad.loopOutside, workerState: s.state, cost: s.cost, ...kept, came: came ?? h.came ?? 'later', ended: new Date().toISOString()});
      dropParts(folder);
      noteHand();
      return {output: [`${id}: returned to the loop (with outside-Write files)`, `task: ${h.assignment?.task ?? h.numbers?.[0]} · attempt ${h.loop?.attempt} · ${passed ? 'the result says done' : 'the result does not say done'}`, `outside Write: ${bad.loopOutside.outside.join(', ')}`, 'Not filed: the loop checks protection, coverage, and proof before filing.', ...resultSummary(text)].join('\n') + '\n', state: 'returned', filed: false, passed, text, loopOutside: bad.loopOutside};
    }
    if (bad) {
      if (repairing) return stillFailed();   // not repaired: no second finding and no second comparison are written
      // A loop-owned return that cannot count goes back to the loop as its blocker; the loop decides what reaches the drafts.
      if (!isLoopHand(h)) {
        const draftPath = join(dir, DRAFT.tasks), line = `- [open] the return of task ${(h.assignment?.task ?? h.numbers?.[0]) || '?'} (hand ${id}) cannot count: ${bad.why} · evidence: .govkit/hand/${id}/result.md, compared in its comparison.md with the pinned assignment in its hand.json · touches: tasks`;
        let cur = null; try { cur = readFileSync(draftPath, 'utf8'); } catch { /* none */ }
        if (cur !== null && !cur.split('\n').includes(line)) writeFileSync(draftPath, cur.replace(/\n+$/, '') + SEP + line + '\n');
      }
      const {snapshot, ...pins} = h.assignment ?? {};
      writeFileSync(join(folder, 'comparison.md'), ['# The pinned terms and the returned result', '', `Refused: ${bad.why}`, '',
        '## Pinned with the hand', '', h.assignment ? '```json' : '(the hand holds no pinned assignment)', ...(h.assignment ? [JSON.stringify(pins, null, 2), '```'] : []), '',
        `The state before the hand: ${Object.keys(snapshot?.index ?? {}).length} paths in the index, ${Object.keys(snapshot?.worktree ?? {}).length} in the worktree.`, ''].join('\n'));
      writeJson(file, {...h, state: 'failed', why: `the return cannot count: ${bad.why}`, awaitingResult: true, workerState: s.state, cost: s.cost, ...kept, ended: new Date().toISOString()});
      dropParts(folder);
      if (usage) noteHand();
      return {output: [`${id}: failed: the return cannot count: ${bad.why}`, `kept: the returned result and its comparison in ${shownPath(ctx, folder)}`, 'No evidence was filed; the edits are left as they are, and no retry is made.', retryLine(h)].join('\n') + '\n', state: 'failed', filed: false};
    }
  }
  const draftFile = DRAFT[h.unit], draftPath = join(dir, draftFile), entries = parseLedger(text).entries;
  // The minutes the worker ran, from the host's own times for its session (its start to the end of its last turn), not from the time of filing: a result
  // filed hours later by a later command must not spoil the expected times. Recorded only for a result that came back.
  const times = h.ref ? workerTimes(l, h.ref) : null, ran = times ? Math.round((times.updated - times.created) / 6000) / 10 : null;
  // A loop-owned hand returns its validated result to the loop and is not filed here: the loop runs the task's proof in code and files the one
  // settled entry with `fileLoopEvidence`. Being taken by the loop does not file it, and the outside-session guards above are unchanged for others.
  if (isLoopHand(h)) {
    const passed = entries.every(e => /^done$/i.test(String(hv(e, 'outcome') ?? '').trim()));
    const {why: wasWhy, awaitingResult: wasAwaiting, ...base} = h;
    writeJson(file, {...base, state: 'returned', taken: true, passed, awaitingFiling: true, workerState: s.state, cost: s.cost, ...kept, ...(ran !== null ? {minutes: ran} : {}), came: came ?? h.came ?? 'later', ended: new Date().toISOString()});
    dropParts(folder);
    noteHand();
    return {output: [`${id}: returned to the loop`, `task: ${h.assignment?.task ?? h.numbers?.[0]} · attempt ${h.loop?.attempt} · ${passed ? 'the result says done' : 'the result does not say done'}`, 'Not filed: the loop runs the proof and files the one settled entry.', ...resultSummary(text)].join('\n') + '\n', state: 'returned', filed: false, passed, text};
  }
  let written, receipt = null;
  // The result is a submitted record: it gets its receipt as `govkit record submit` gives one.
  const receiveBody = body => { const k = kindOfFile(draftFile); receipt = receive(ctx, {t, stage: stageOf(repo, t), dir, file: draftFile, path: draftPath, text: body, kind: k.kind}); return receipt.text; };
  if (REVIEWS.includes(h.unit)) {
    written = setHeader(entries[0].raw, 'reviewer', `independent · ${h.model}`).replace(/\n*$/, '\n');
    writeFileSync(draftPath, written);
    written = receiveBody(written);
    const independent = {unit: h.unit, hand: id, head: h.head, sha1: sha1(written)};
    updateStart(dir, cur => ({...(cur ?? started), independent}));
  } else {
    ({written, receipt} = appendEntries(ctx, {h, t, repo, dir, started, draftFile, draftPath, entries, id}));
  }
  noteHand();
  // Whether a taken eligible result was a pass, kept on the record: a partly done or blocked entry is an attempt a later retry must account for.
  const passed = h.unit === 'tasks' && h.assignment ? entries.every(e => /^done$/i.test(String(hv(e, 'outcome') ?? '').trim())) : undefined;
  const {why: wasWhy, awaitingResult: wasAwaiting, ...base} = h;
  writeJson(file, {...base, state: 'returned', taken: true, ...(passed !== undefined ? {passed} : {}), ...(repairing ? {repaired: true} : {}), workerState: s.state, cost: s.cost, ...kept, ...(ran !== null ? {minutes: ran} : {}), came: came ?? h.came ?? 'later', ended: new Date().toISOString()}); dropParts(folder);
  const filed = fileImprovements(ctx, {entries, plan: h.plan});
  return {output: [`${id}: returned`, `taken into: ${shownPath(ctx, draftPath)}`, ...resultSummary(text), ...filed, costText(s.cost, () => workerFromLog(ctx, {id, dir: repo})),
    ...(receipt ? (receipt.complete ? ['receipt: complete'] : [`receipt: incomplete: ${countOf(receipt.rows)}`, ...rowLines(ctx, {name: h.plan, kind: receipt.label, rows: receipt.rows, all: false}), `answer them in the draft, then run ${submitLine(h.plan, draftFile)}`]) : []),
    `Read the draft; then go on with ${h.action}.`].join('\n') + '\n', state: 'returned', filed: true};
}

// The one settled evidence entry of a loop-owned hand, filed after the loop has run the task's proof in code. A hand that is not the loop's, or that
// has not returned, is refused; a second call finds the entry in the draft and writes nothing. Returns {output, filed}.
export function fileLoopEvidence(ctx, {id, acceptedExtraFiles = null, pauseReview = null} = {}) {
  const {repo, folder, file, h} = locateHand(ctx, id);
  if (!isLoopHand(h)) throw refuse('not-loop-hand', 'retry-safe', `the hand ${id} is not the loop's; its branch files it through its own take-in.`, NOTHING_WRITTEN);
  // A filed pass is not filed again: a repeated filing only finishes the close its earlier filing did not make.
  if (h.filed === true) {
    const closed = closeWorker({style: 'worker', launcher: ctx.launcher, file, h});
    return {output: [`${id}: already filed`, ...(closed.line ? [closed.line] : [])].join('\n') + '\n', filed: true, closed: closed.closed};
  }
  if (h.state !== 'returned') return {output: `${id}: ${h.state}; nothing is filed\n`, filed: false};
  if (pauseReview) {
    const lo = h.loopOutside;
    if (!lo) throw refuse('no-pause-review', 'retry-safe', `the hand ${id} has no paused outside-Write state to bind a review to.`, NOTHING_WRITTEN);
    if (pauseReview.head && lo.head && pauseReview.head !== lo.head) throw refuse('pause-mismatch', 'retry-safe', `the reviewed HEAD (${pauseReview.head}) does not match the paused return (${lo.head}).`, NOTHING_WRITTEN);
    if (pauseReview.diffHash && lo.diffHash && pauseReview.diffHash !== lo.diffHash) throw refuse('pause-mismatch', 'retry-safe', `the reviewed diff hash does not match the paused return.`, NOTHING_WRITTEN);
    if (pauseReview.taskSha1 && lo.terms?.taskSha1 && pauseReview.taskSha1 !== lo.terms.taskSha1) throw refuse('pause-mismatch', 'retry-safe', `the reviewed task terms do not match the paused return.`, NOTHING_WRITTEN);
  }
  let text = null; try { text = normalResult(readFileSync(join(folder, 'result.md'), 'utf8')); } catch { /* absent */ }
  if (text === null) throw refuse('no-result', 'retry-safe', `the hand ${id} has no result file to file.`, NOTHING_WRITTEN);
  const {t, dir, started, live, noteHand} = draftsOf(repo, h);
  if (!live) throw refuse('not-started', 'stop', `the result of ${id} is valid, but ${h.action} is no longer started for ${h.target}.`, NOTHING_WRITTEN);
  const draftFile = DRAFT[h.unit], draftPath = join(dir, draftFile);
  const extras = Array.isArray(acceptedExtraFiles) ? acceptedExtraFiles.filter(x => x?.path && x?.reason) : [];
  // The loop's attempts are internal: a code-verified passing entry keeps `route: delivered` so a later blocked route never overwrites it;
  // any other entry stays `pending` whatever the worker wrote there. A route the worker named (findings, say) is the planner's to take, not the loop's.
  const entries = parseLedger(text).entries.map(e => {
    let raw = setHeader(e.raw, 'route', /^done$/i.test(String(hv(e, 'outcome') ?? '').trim()) ? 'delivered' : 'pending');
    if (extras.length && !/^## Extra files\s*$/m.test(raw)) {
      raw = `${raw.trimEnd()}\n\n## Extra files\n${extras.map(x => `- ${x.path}: ${x.reason}`).join('\n')}\n`;
    }
    return {...e, raw};
  });
  const {receipt} = appendEntries(ctx, {h, t, repo, dir, started, draftFile, draftPath, entries, id});
  noteHand();
  const {awaitingFiling, why: wasWhy, awaitingResult: wasAwaiting, ...base} = h;
  writeJson(file, {...base, filed: true, ...(extras.length ? {acceptedExtraFiles: extras} : {}), ...(pauseReview ? {pauseReview} : {})});
  const out = [`${id}: filed`, `taken into: ${shownPath(ctx, draftPath)}`, ...(receipt ? (receipt.complete ? ['receipt: complete'] : [`receipt: incomplete: ${countOf(receipt.rows)}`]) : [])];
  // The loop's worker has finished its task, so its session is closed here as an ordinary filed result closes its own worker's session, through the one
  // close path the later filing and recovery of this filed pass use too.
  const closed = closeWorker({style: 'worker', launcher: ctx.launcher, file, h});
  if (closed.line) out.push(closed.line);
  return {output: out.join('\n') + '\n', filed: true, closed: closed.closed};
}

// Close only loop-owned hands whose own record proves the worker settled. Keep the
// hand and its logs in place; a refused close can be retried on recovery.
export function closeLoopTerminal(ctx, {id} = {}) {
  let found;
  try { found = locateHand(ctx, id); } catch { return {closed: false}; }
  return withHandLock(found.folder, () => {
    const h = readJson(found.file);
    if (!isLoopHand(h) || h.filed || !['returned', 'failed'].includes(h.state) ||
        !['idle', 'failed'].includes(h.workerState)) return {closed: false};
    return closeWorker({style: 'worker', launcher: ctx.launcher, file: found.file, h});
  });
}

// The one thin close adapter: it runs closeSession once when the pure decision asks, and writes `closed: true` on success through `save`. A file or
// hand record supplies its id, ref and closed flag; a file is rewritten by default. It never throws or fails a filing: {state, ok, closed, did, pid, line}.
export function closeWorker({style = 'worker', launcher = null, file = null, h = null, id = null, unit = null, closed = false, ref = null, save = null} = {}) {
  if (file || h) {
    const rec = (file && readJson(file)) ?? h;
    if (!rec) return closeDecision({style, id: id ?? 'the hand', unit, closed: false, ref: null, hasLauncher: !!launcher});
    id = rec.id ?? 'the hand';
    unit = unit ?? rec.unit ?? null;
    closed = rec.closed === true;
    ref = rec.ref ? String(rec.ref) : null;
    if (file && !save) save = () => { try { writeJson(file, {...rec, closed: true}); } catch { /* the folder is gone */ } };
  }
  const before = closeDecision({style, id, unit, closed, ref, hasLauncher: !!launcher});
  if (!before.call) return before;
  const result = closeSession(launcher, ref);
  const out = closeDecision({style, id, unit, closed: false, ref, hasLauncher: true, result});
  if (out.closed && save) save();
  return out;
}

// ---- what routes and the end of a change need to know of the hand-overs
// The hand-overs of a target whose worker is out and was handed for `action` (any action when none is given), as [{id, unit, folder, file}]. Planning handed on is not one.
export function outFor(ctx, {target, action}) {
  const out = [];
  for (const wt of checkouts(ctx.repo)) for (const d of handDirs(wt)) {
    const h = readJson(join(d, 'hand.json'));
    if (isOut(h) && h.target === target && (!action || h.action === action)) out.push({id: h.id, unit: h.unit, action: h.action, folder: d, file: join(d, 'hand.json')});
  }
  // A loop that is between its workers is out too: a route taken now would step into work the loop is still doing. The loop's own current task is named.
  const loop = activeLoopFor(ctx.repo, {target, action});
  if (loop) out.push({id: `the loop ${loop.state.run}`, unit: `mechanical loop, task ${loop.state.current?.task ?? '?'} in hand`, action: 'execute', folder: loop.file, file: loop.file, loop: loop.state});
  return out;
}
// The hand-over of `unit` for a target made at the commit now at HEAD and not failed, or null: a route taken again must not hand a second reviewer.
export function handedAtHead(ctx, {target, unit}) {
  const head = commitOf(ctx.repo, 'HEAD');
  for (const wt of checkouts(ctx.repo)) for (const d of handDirs(wt)) {
    const h = readJson(join(d, 'hand.json'));
    if (h && h.unit === unit && h.target === target && h.head === head && h.state !== 'failed') return {id: h.id, state: h.state};
  }
  return null;
}
// Ends everything the hand-overs of a change started, for the end of the change: the session of every hand-over that is not a planner's is closed through
// the launcher (a worker still running is interrupted by the close) and each timed wake-up is removed. The records are read in every checkout (the change's
// worktree and the primary one). Returns {ended: [line], failed: [line]}; it never throws, and what it could not do is a line, not a stop.
export function endHands(ctx, {name}) {
  const ended = [], failed = [], loopsStopped = [], l = ctx.launcher;
  try {
    for (const wt of checkouts(ctx.repo)) for (const d of handDirs(wt)) {
      const file = join(d, 'hand.json'), h = readJson(file);
      if (!h || h.plan !== name || h.unit === 'planning') continue;
      try {
        let rec = {...h};
        const ids = h.wakeups?.ids ?? [];
        if (ids.length) {
          if (!l) failed.push(`wake-ups of ${h.id} (${ids.join(', ')}) were not removed: this call has no launcher`);
          else {
            const r = removeWakeup(l, ids);
            if (r.cannot) failed.push(`wake-ups of ${h.id} were not removed: ${r.why}`);
            else {
              if (r.removed.length) ended.push(`wake-up${r.removed.length > 1 ? 's' : ''} ${r.removed.join(', ')} of ${h.id}`);
              for (const f of r.failed) failed.push(`wake-up ${f.id} of ${h.id} was not removed: ${f.why}`);
              rec = {...rec, wakeups: r.failed.length ? {...h.wakeups, ids: r.failed.map(f => f.id)} : undefined};
            }
          }
        }
        if (h.ref && !h.closed) {
          const c = closeWorker({style: 'end', id: h.id, unit: h.unit, ref: h.ref, launcher: l});
          const confirmed = confirmWorkerStopped(l, h.ref);
          if (confirmed.stopped) {
            if (c.line) (c.ok ? ended : failed).push(c.line);
            if (c.closed) rec = {...rec, closed: true};
          } else {
            failed.push(`${h.id} (${h.ref}) is unresolved: stop/close is not confirmed (${confirmed.state}${confirmed.detail ? `: ${confirmed.detail}` : ''})`);
            rec = {...rec, closed: false, unresolved: true};
          }
        }
        if (isOut(rec) && rec.closed) rec = {...rec, state: 'failed', why: 'the change ended', ended: new Date().toISOString()};
        if (JSON.stringify(rec) !== JSON.stringify(h)) { try { writeJson(file, rec); } catch { /* the folder is already gone */ } }
      } catch (e) { failed.push(`${h.id} was not ended: ${firstLine(e)}`); }
    }
    // The change's loop is stopped with its workers: its host is ended and the record says so, so nothing goes on from it.
    for (const {repo: at, state: s} of loopRecords(ctx.repo)) {
      if (s.plan !== name || !loopActive(s)) continue;
      try {
        const stopped = stopLoopHost({launcher: l, host: s.host, env: ctx.env});
        if (stopped.ok !== true) failed.push(`the loop ${s.run} of ${name} was not stopped: ${stopped.why}`);
        else loopsStopped.push(`stopped the loop ${s.run} of ${name}${stopped.did === false ? ' (its host was already gone)' : ''}`);
        // Under the record's lock, so a stop beside a live step decides on the record as it stands rather than on the copy read above.
        const store = fileStore(at, s.plan);
        store.exclusive(() => {
          const now = store.load() ?? s;
          store.save({...now, state: 'blocked', notified: true, updatedAt: new Date().toISOString(),
            blocker: {...(now.blocker ?? {}), kind: now.blocker?.kind ?? 'stopped', why: 'the change ended', at: new Date().toISOString()}});
        });
      } catch (e) { failed.push(`the loop ${s.run} of ${name} was not ended: ${firstLine(e)}`); }
    }
  } catch (e) { failed.push(`the workers of ${name} were not ended: ${firstLine(e)}`); }
  return {ended: [...ended.map(x => `closed: ${x}`), ...loopsStopped], failed};
}

// ---- stop, again and the check
// Who may act on a hand-over from where the command is run: the session that made it, or a command outside any session; another session is refused.
function notOwner(ctx, h) {
  // A loop-owned hand is acted on by the loop's own commands, wherever the loop runs: it has no handing session to compare with.
  if (isLoopHand(h)) return null;
  const own = ownSession(ctx.launcher, ctx.env);
  return own && h.session && own.id !== h.session ? refuse('not-owner', 'retry-safe', `the hand-over ${h.id} belongs to session ${h.session}; this is session ${own.id}. Run it there.`, NOTHING_WRITTEN) : null;
}
const notOut = (ctx, h) => refuse('not-out', 'retry-safe', `the worker ${h.id} is not out: it is ${h.state}${h.why ? ` (${h.why})` : ''}.`, NOTHING_WRITTEN);

// `govkit hand stop <id>`: interrupts the worker through the launcher and records the hand-over as failed with the reason and the worker's last words,
// removes its timed wake-ups and leaves its session open. A second stop, or a check at the same moment, finds the record as the first left it.
export function handStop(ctx, {id, why}) {
  const l = ctx.launcher, {repo, folder, file, h: h0} = locateHand(ctx, id);
  if (!isOut(h0)) throw notOut(ctx, h0);
  // A launch with no worker reference yet cannot be stopped: nobody knows what to stop, so the pin and the fence stay until a worker can be named.
  if (h0.state === 'launching' || !h0.ref)
    throw refuse('no-worker-ref', 'retry-safe', `the hand ${id} may have started, but no worker reference was recorded, so nothing can be stopped and nothing was changed. Look in Paseo for a session labelled govkit-hand=${id}: if one is there, stop it there and settle this hand with: govkit hand wait ${id}.`, NOTHING_WRITTEN);
  if (!l) throw refuse('no-launcher', 'stop', 'this call has no launcher, so the worker cannot be stopped.', NOTHING_WRITTEN);
  const bad = notOwner(ctx, h0); if (bad) throw bad;
  const reason = String(why ?? '').trim() || 'stopped by the session that handed it';
  return withHandLock(folder, () => {
    const h = readJson(file);
    if (!isOut(h)) return {output: `${id}: ${h?.state ?? 'gone'}${h?.why ? `: ${h.why}` : ''} (nothing stopped: it was no longer out)\n`, state: h?.state};
    if (h.ref) {
      const r = stopSession(l, h.ref);
      if (!r.ok) throw refuse(r.cannot ? 'cannot-stop' : 'stop-failed', 'stop', `the worker ${id} was not stopped: ${r.why}. Nothing was changed.`, NOTHING_WRITTEN);
      const confirmed = confirmWorkerStopped(l, h.ref);
      if (!confirmed.stopped) {
        if (isLoopHand(h) && confirmed.state === 'idle') {
          const loopRec = h.target ? fileStore(repo, h.target).load() : null;
          const loopHost = loopRec ? loopHostState({launcher: l, host: loopRec.host, state: loopRec, env: ctx.env}) : {state: 'unknown'};
          if (loopRec && !loopActive(loopRec) && loopHost.state === 'gone') {
            const closed = closeWorker({style: 'worker', launcher: l, file, h});
            if (closed.closed === true) {
              const s = workerState(l, h.ref);
              const words = markFailed(ctx, {repo, folder, file, h, why: `stopped: ${reason}`, s, extra: {stopped: true, closed: true, unresolved: false}});
              const left = dropWakeups(ctx, file);
              return {output: [`${id}: stopped and recorded as failed: ${reason}`, `worker: ${s.state}${s.detail ? ` (${s.detail})` : ''}; its session ${h.ref} was closed and the dead-loop fence cleared`, 'last words:', words.trimEnd() || '(none)', ...left, retryLine(h)].join('\n') + '\n', state: 'failed'};
            }
          }
        }
        writeJson(file, {...h, unresolved: true, stopRequested: true, stopWhy: reason, stopState: confirmed.state, stopDetail: confirmed.detail, stopAt: new Date().toISOString()});
        return {output: `${id}: unresolved: stop was sent to ${h.ref}, but terminal stop is not confirmed (${confirmed.state}${confirmed.detail ? `: ${confirmed.detail}` : ''}); the fence against new starts is preserved.\n`, state: 'unresolved', unresolved: true};
      }
    }
    const s = h.ref ? workerState(l, h.ref) : {state: 'unknown', cost: null, detail: ''};
    const words = markFailed(ctx, {repo, folder, file, h, why: `stopped: ${reason}`, s, extra: {stopped: true}});
    const left = dropWakeups(ctx, file);
    return {output: [`${id}: stopped and recorded as failed: ${reason}`, `worker: ${s.state}${s.detail ? ` (${s.detail})` : ''}; its session ${h.ref ?? 'none'} is left open`, 'last words:', words.trimEnd() || '(none)', ...left, retryLine(h)].join('\n') + '\n', state: 'failed'};
  });
}

// `govkit hand again <id> --minutes <n>`: the next check of a worker that is out moves to <n> minutes from now: the one timer is moved to that time and every ten minutes after it.
export function handAgain(ctx, {id, minutes}) {
  const l = ctx.launcher, {folder, file, h: h0} = locateHand(ctx, id);
  if (!(Number(minutes) > 0)) throw refuse('bad-minutes', 'retry-safe', `--minutes takes a number of minutes above zero, not "${minutes}".`, NOTHING_WRITTEN);
  if (!isOut(h0)) throw notOut(ctx, h0);
  if (!l) throw refuse('no-launcher', 'stop', 'this call has no launcher, so no wake-up can be set.', NOTHING_WRITTEN);
  if (operationsOf(l).wakeup !== true) throw refuse('cannot-wake', 'stop', `${operationsOf(l).wakeup.cannot}; wait for the worker with: govkit hand wait ${id}.`, NOTHING_WRITTEN);
  if (!h0.session) throw refuse('no-session', 'stop', `the hand-over ${id} was made outside any session, so there is no session to wake.`, NOTHING_WRITTEN);
  const bad = notOwner(ctx, h0); if (bad) throw bad;
  return withHandLock(folder, () => {
    const h = readJson(file);
    if (!isOut(h)) return {output: `${id}: ${h?.state ?? 'gone'} (nothing moved: it was no longer out)\n`, state: h?.state};
    const set = rewake(ctx, {file, h, session: h.session, at: new Date(Date.now() + Number(minutes) * MINUTE), within: 60});
    if (!set.ok) throw refuse('wakeup-failed', 'stop', `the timer could not be moved: ${set.why}. Run: govkit hand again ${id} --minutes ${minutes}.`, `The timer of ${id} was not moved.`);
    return {output: `${id}: next check at ${clockOf(set.times[0], set.timeZone)} ${set.timeZone} (in ${minutes} minutes), then every 10 minutes; the one timer: ${timerName(h)} (${set.ids[0]})\n`, state: h.state};
  });
}
// `govkit hand reconcile <id> [--ref <session> | --not-started --why "<reason>"]`: settles a planner hand whose start was uncertain, from what the
// person who looked in Paseo saw there. A session that did start is attached and the hand is handed on again; none that started is recorded, with
// the reason, and the hand is failed so that the change may be planned or handed on afresh. Nothing else is reconciled here: an ordinary worker's
// launch is settled by `hand wait`, and a hand that is not uncertain has nothing to settle.
export function handReconcile(ctx, {id, ref, notStarted = false, why}) {
  const {repo, folder, file, h: found} = locateHand(ctx, id);
  if (found.unit !== 'planning')
    throw refuse('not-a-planner-hand', 'retry-safe', `the hand ${id} is ${found.unit}, not a planner hand; only an uncertain planner hand is reconciled here${found.unit === 'tasks' ? `, and a task hand is settled by: govkit hand wait ${id}` : ''}.`, NOTHING_WRITTEN);
  const session = ref === undefined || ref === null ? '' : String(ref).trim(), reason = String(why ?? '').trim();
  if (!!session === notStarted)
    throw refuse('bad-reconcile', 'retry-safe', `hand reconcile settles ${id} one way: --ref <session> when a session did start, or --not-started --why "<reason>" when none did.`, NOTHING_WRITTEN);
  if (!session && !reason)
    throw refuse('no-why', 'retry-safe', `--not-started needs --why "<reason>": what was looked at, and why the launch is known not to have started.`, NOTHING_WRITTEN);
  const env = ctx.env ?? {}, me = ownSession(ctx.launcher, env)?.id ?? sessionOf(env);
  if (me && me !== 'unknown' && found.handedBy && me !== found.handedBy)
    throw refuse('not-owner', 'retry-safe', `the hand-over ${id} was made by session ${found.handedBy}; this is session ${me}. Reconcile it there.`, NOTHING_WRITTEN);
  return withHandLock(folder, () => {
    const h = readJson(file);
    if (!h) throw refuse('no-such-hand', 'retry-safe', `there is no hand ${id} in ${join(repo, HAND)}.`, NOTHING_WRITTEN);
    if (h.unit !== 'planning') throw refuse('not-a-planner-hand', 'retry-safe', `the hand ${id} is ${h.unit}, not a planner hand.`, NOTHING_WRITTEN);
    if (h.state !== 'unknown')
      throw refuse('not-uncertain', 'retry-safe', `the hand ${id} is ${h.state}${h.ref ? ` (session ${h.ref})` : ''}, not uncertain; there is nothing to reconcile.`, NOTHING_WRITTEN);
    const settled = {reconciledBy: me && me !== 'unknown' ? me : null, reconciledAt: new Date().toISOString()};
    const {why: uncertainWhy, ...rest} = h;
    if (session) {
      writeJson(file, {...rest, ref: session, state: 'handed-on', uncertainWhy, ...settled});
      releaseContinuation(ctx, h.plan);
      return {output: `${id}: reconciled: session ${session} is the planner, and the hand is handed on again; do not start another planner for ${h.plan}.\n`, state: 'handed-on', ref: session};
    }
    writeJson(file, {...rest, state: 'failed', why: `confirmed not started: ${reason}`, uncertainWhy, ...settled, ended: new Date().toISOString()});
    dropParts(folder);
    releaseContinuation(ctx, h.plan);
    return {output: `${id}: reconciled: no session started (${reason}), so the hand is failed; the change is planned or handed on afresh: govkit hand ${h.plan} --unit planning --brief <file>, or carry on with govkit start planning ${h.plan}.\n`, state: 'failed'};
  });
}

// Moves the one timer of a hand-over for `session` to `at` and every ten minutes after it (in place; or removed and set again, never two). Records it
// (and the first check of the hand-over, which stays the first). {ok, ids, times, timeZone} or {ok: false, why}.
function rewake(ctx, {file, h, session, at, within, was = h.session}) {
  const l = ctx.launcher, prompt = wakePrompt(h.id, h.plan), first = firstCheckOf(h), ids = h.wakeups?.ids ?? [];
  // A record from before there was one timer may hold several: they are removed, and one is set.
  let id = ids[0] ?? null;
  // A timer of another session cannot be moved by this one (a take-over): it is removed, and one is set for this session.
  if (ids.length > 1 || (id && (!h.wakeups?.expires || (was && was !== session)))) {
    // The removal is checked: where it failed, the record keeps the old ids and says so, and no new timer is set.
    const g = removeWakeup(l, ids);
    if (!g.ok) {
      const why = `the old timer could not be removed: ${g.failed.map(f => `${f.id}: ${f.why}`).join('; ')}`, now = readJson(file) ?? h;
      writeJson(file, {...now, wakeups: {...(now.wakeups ?? {}), ids: g.failed.map(f => f.id)}, firstCheck: first, wakeupWhy: why});
      return {ok: false, why, kept: true};
    }
    id = null;
  }
  const r = moveWakeup(l, {session, id, expires: h.wakeups?.expires, at, every: 10, within, name: timerName(h), env: ctx.env, prompt});
  const now = readJson(file) ?? h;
  if (!r.ok) { writeJson(file, {...now, wakeups: r.kept ? now.wakeups : undefined, firstCheck: first, wakeupWhy: r.why}); return r; }
  writeJson(file, {...now, wakeups: timerRecord(r), firstCheck: first, wakeupWhy: undefined});
  return r;
}

// The check (hand-over.md, "The check"): for each hand-over of the change whose worker is out, the one thing to do now. A worker that has stopped with a
// result in form has it filed, its session closed and its wake-ups removed, and what the take-in prints is returned; one that stopped without a result is
// recorded as failed with its last words; one still running is shown as one line, and a wake-up is set when none lies ahead. It reads the worker's state and
// its result from the host and the disk, never from a message. It files and sets wake-ups only for the session that owns the hand-over; from outside any
// session, or from another while the owner is open, it shows the state and writes nothing. `timed` says the command is the timed wake-up's own.
// Returns {output}: empty when no worker is out. Never throws: a hand-over it cannot read is a line.
export function handCheck(ctx, {name, verb = null, timed = false, timedReviewRecovery = null, standaloneOnly = false}) {
  const lines = [];
  try {
    for (const repo of checkouts(ctx.repo)) for (const d of handDirs(repo)) {
      const h = readJson(join(d, 'hand.json'));
      // A loop-owned hand belongs to the loop: the loop checks it and files it, so a routine check never takes it in or moves its work.
      if (isLoopHand(h)) continue;
      if (!isOut(h)) continue;
      if (standaloneOnly ? !h.standalone : (name !== undefined && name !== null && h.plan !== name)) continue;
      try { lines.push(...checkOne(ctx, {repo, folder: d, id: h.id, verb, timed})); }
      catch (e) { lines.push(`${h.id}: not checked: ${e instanceof Refusal ? e.message : firstLine(e)}`); }
    }
  } catch (e) { lines.push(`worker check failed: ${firstLine(e)}`); }
  // The timed wake-up takes the check that ended with it too: once the delivery check has a completed current result and the review is
  // next, the reviewer it makes due is admitted and, when a fresh one is due, handed. A check with no result admits nobody, and neither
  // path starts a check.
  if (timed && name && timedReviewRecovery) {
    try { const review = timedReviewRecovery(ctx, targetOf(name, NOTHING_WRITTEN)); if (review) lines.push(...review); }
    catch (e) { lines.push(`the delivery review's check: not taken: ${e instanceof Refusal ? e.message : firstLine(e)}`); }
  }
  return {output: lines.length ? lines.join('\n') + '\n' : ''};
}
function checkOne(ctx, {repo, folder, id, timed}) {
  const l = ctx.launcher, file = join(folder, 'hand.json'), now = Date.now();
  let h = readJson(file);
  if (!isOut(h)) return [];
  if (!l) return [`${id}: out (${h.unit}); this call has no launcher, so the worker cannot be read`];
  const canName = operationsOf(l).ownSession === true, own = canName ? ownSession(l, ctx.env) : null;
  // Who may act: the session that made the hand-over; a session whose owner is closed or gone, which then takes it over; on a host that cannot name sessions, the command itself.
  let mayAct = !canName, takeover = false, why = null;
  if (canName) {
    if (!own) why = 'this command is not run inside a session';
    else if (h.ref && own.id === h.ref) why = 'this session is the worker of this hand-over';
    else if (h.session && own.id === h.session) mayAct = true;
    else if (!h.session) { mayAct = true; takeover = true; }
    else {
      const open = sessionOpen(l, h.session);
      if (open.state === 'closed' || open.state === 'gone') { mayAct = true; takeover = true; }
      else why = `the session ${h.session} that made it is ${open.state === 'open' ? 'open' : `not known to be closed (${open.detail})`}`;
    }
  }
  const s = h.ref ? workerState(l, h.ref) : {state: 'unknown', cost: null, detail: 'the start was uncertain'};
  const ran = Math.round((now - Date.parse(h.started)) / 6000) / 10, expected = h.expected?.minutes ?? STARTING_MINUTES[h.unit] ?? 20;
  const noActing = lines => [...lines, ...(why ? [`(shown only: ${why}, so nothing is filed or set from here)`] : [])];
  // A worker that has stopped (or a hand-over whose start was uncertain): its result is filed, or it is failed.
  if (!h.ref || (s.state !== 'running' && s.state !== 'unknown')) {
    if (!mayAct) return noActing([`${id}: ${h.unit} ended${h.ref ? ` (${s.state})` : ' (no session)'}; its result is not filed yet`]);
    if (!h.ref) { const w = handWait(ctx, {id, timeout: 0}); return [w.output.trimEnd()]; }
    // After the notice: the notice was set and no wake-up had come due, judged by the first check as first set (`hand again` moves the wake-ups, not this).
    const firstSet = h.firstCheck ?? h.wakeups?.first, notified = h.notice === true && (!firstSet || now < Date.parse(firstSet));
    // A notice goes to the session that made the hand-over; a session that took it over finds the result by a later command.
    const came = timed ? 'check' : notified && !takeover ? 'notice' : 'later';
    const r = withHandLock(folder, () => {
      const taken = takeIn(ctx, {repo, folder, file, id, s, came});
      if (takeover && (taken.state === 'returned' || taken.state === 'failed')) { const c = readJson(file); if (c) writeJson(file, {...c, session: own.id, tookOver: {from: h.session ?? null, at: new Date().toISOString()}}); }
      return taken;
    });
    const out = [...(takeover ? [`${id}: the session that made it (${h.session ?? 'none'}) is closed or gone; this session (${own.id}) takes it over`] : []), r.output.trimEnd()];
    if (r.state === 'returned' || r.state === 'failed') {
      out.push(...afterTakeIn(ctx, {file, ref: h.ref, filed: r.filed}));
    }
    return out;
  }
  // The state cannot be read: nothing is said about the worker and nothing is written.
  if (s.state === 'unknown') return [`${id}: ${h.unit} state unknown (${s.detail}); nothing was written`];
  // A worker still running: one line, the timer moved to every ten minutes (from the timer's own firing, or when no time lies ahead), and after an hour past the first check, the two choices.
  const pastHour = (now - Date.parse(firstCheckOf(h))) / MINUTE, over = Math.round(pastHour);
  if (pastHour >= 60)
    return noActing([`${id}: ${h.unit} still running after ${ran} minutes (${expected} expected), ${over} minutes past its first check. Two choices: stop it: govkit hand stop ${id} --why "<reason>"; or tell the owner that it is still running.`]);
  const tail = lastWords(l, h.ref, {logFile: h.logFile, lines: 3}).split('\n').map(x => x.trim()).filter(Boolean).join(' / ');
  let next = '';
  if (mayAct && operationsOf(l).wakeup === true) {
    const ahead = !takeover && wakeTimesOf(h).some(x => x > now);
    // A timed check is every worker's, but it moves the timer of a running worker only once that worker's own first check has come: another worker's firing is not its.
    if ((timed && now >= Date.parse(firstCheckOf(h))) || !ahead) {
      const session = takeover ? own.id : h.session;
      if (session) {
        const set = withHandLock(folder, () => {
          const cur = readJson(file);
          if (!isOut(cur)) return null;
          if (takeover) writeJson(file, {...cur, session: own.id, tookOver: {from: h.session ?? null, at: new Date().toISOString()}});
          return rewake(ctx, {file, h: readJson(file), session, at: new Date(now + 10 * MINUTE), within: 60, was: cur.session});
        });
        next = set?.ok ? `; next check at ${clockOf(set.times[0], set.timeZone)} ${set.timeZone}` : set ? `; no wake-up could be set (${set.why})` : '';
      }
    }
  }
  const head = `${id}: ${h.unit} running ${ran} minutes of ${expected} expected${tail ? `; last lines: ${tail.length > 300 ? tail.slice(0, 299) + '…' : tail}` : ''}${next}`;
  return noActing([...(takeover && mayAct ? [`${id}: the session that made it (${h.session ?? 'none'}) is closed or gone; this session (${own.id}) takes it over`] : []), head, ...(mayAct ? [`Reschedule: govkit hand again ${id} --minutes <n>; stop: govkit hand stop ${id} --why "<reason>" (see govkit rule workers).`] : [])]);
}

// ---- the mechanical execution loop's record (lib/loop.mjs does the running)
// Each plan's loop keeps one state in `.govkit/hand/loop-<plan>.json`, in whichever checkout the change runs in. It is read here for `status`, for the
// routes that must not step in while the loop works (`outFor`) and for the end of a change (`endHands`); the loop itself is lib/loop.mjs.
export const LOOP_ACTIVE = ['launching', 'running', 'waiting', 'unknown'];
export const loopActive = state => !!state && LOOP_ACTIVE.includes(state.state);
const loopFiles = top => { const d = join(top, HAND); try { return readdirSync(d).filter(x => /^loop-.+\.json$/.test(x)).map(x => join(d, x)); } catch { return []; } };
export function loopRecords(repo) {
  const out = [];
  for (const at of checkouts(repo)) for (const file of loopFiles(at)) {
    const state = readJson(file);
    if (state?.plan) out.push({repo: at, file, state});
  }
  return out;
}
const planOfTarget = target => (typeof target === 'string' ? /^plan (.+)$/.exec(target)?.[1] : null) ?? target;
// The loop of a target that is between its workers: a route must not step in while the loop itself goes on. A worker that is still out is already in
// `outFor`'s own list, so the states that carry no out hand are the ones that stop a route here.
export function activeLoopFor(repo, {target, action} = {}) {
  if (action && action !== 'execute') return null;
  const plan = planOfTarget(target);
  return loopRecords(repo).find(x => x.state.plan === plan && ['launching', 'running', 'unknown'].includes(x.state.state)) ?? null;
}
// The worker's own words when a blocked loop carries them (a `worker-blocked` stop keeps its returned result), bounded so one long result never floods
// `status`: the planner reads them here to settle the stop instead of hunting the hand folder.
export const LOOP_FINDINGS_MAX = 2000;
function findingsLines(s) {
  const text = String(s?.blocker?.findings ?? '').replace(/\s+$/, '');
  if (!text.trim()) return [];
  const cut = text.length > LOOP_FINDINGS_MAX ? `${text.slice(0, LOOP_FINDINGS_MAX)} … (cut after ${LOOP_FINDINGS_MAX} characters)` : text;
  return cut.split('\n').map((l, i) => (i === 0 ? `  findings: ${l}` : `  ${l}`));
}
// The lines `status`, `next` and `govkit loop status` print for a plan's loop: its state, run, current task and attempt, how many tasks passed, its host
// and any blocker, with the blocked worker's findings under it. One line for each plan, and nothing invented: a record that cannot be read is not read
// as an empty one.
function progressLines(repo, s) {
  let fd;
  try {
    fd = openSync(loopLogPath(repo, s.plan, s.run), 'r');
    const size = fstatSync(fd).size, length = Math.min(size, 16384), buf = Buffer.alloc(length);
    const read = readSync(fd, buf, 0, length, size - length);
    const lines = buf.subarray(0, read).toString('utf8').split('\n');
    if (size > length) lines.shift();
    return lines.filter(Boolean).slice(-10).map(line => `  progress: ${line.slice(0, 500)}`);
  } catch { return []; }
  finally { if (fd !== undefined) closeSync(fd); }
}
export function loopLines(ctx, {name = null} = {}) {
  const out = [];
  for (const {repo, state: s} of loopRecords(ctx.repo)) {
    if (name !== null && s.plan !== name) continue;
    const tasks = s.tasks ?? [], passed = tasks.filter(t => t.state === 'passed').length;
    const cur = s.current ? `task ${s.current.task} · attempt ${s.current.attempt} on the ${s.current.profile} profile`
      : s.blocker?.task !== undefined ? `task ${s.blocker.task}` : 'nothing in hand';
    const host = loopHostState({launcher: ctx.launcher, host: s.host, state: s, env: ctx.env});
    const tail = s.state === 'blocked' ? ` · stopped: ${s.blocker?.why ?? 'a blocker stands'} · settle it: govkit next ${s.plan}` : ['finished', 'unknown'].includes(s.state) ? ` · settle it: govkit next ${s.plan}` : '';
    out.push(`- ${s.plan}: ${s.state} (run ${s.run}) · ${passed} of ${tasks.length} tasks passed · ${cur} · host ${host.state}${tail}`);
    if (s.pause) out.push(`  paused: task ${s.pause.task} · attempt ${s.pause.attempt} · ${s.pause.why}`);
    out.push(...progressLines(repo, s), ...findingsLines(s));
  }
  return out;
}

// ---- status
export function status(ctx) {
  const {repo, kitRoot} = ctx, doc = load(kitRoot), L = ['## Capabilities', ''], ref = defaultOrHead(repo);
  const caps = capabilityNames(repo);
  for (const c of caps) { const n = requirementsAt(repo, ref, c).filter(r => !r.removed).length; L.push(`- ${c}: ${n} requirement${n === 1 ? '' : 's'}`); }
  if (!caps.length) L.push('none');
  L.push('', '## Wanted items', '');
  let wanted;
  try { wanted = itemLines(projectItems(repo, ref)); } catch (e) { wanted = [`unknown (${firstLine(e)})`]; }
  L.push(...(wanted.length ? wanted : ['none']));
  L.push('', '## Open plans', '');
  const plans = openPlans(repo);
  for (const p of plans) {
    if (p.ended) {
      const wt = p.worktree ?? join(primaryTop(repo), worktreeDir(p.plan));
      L.push(`- ${p.plan} (items ${p.items.join(', ') || '?'}): ended with ${p.ended}; it holds no item. On the owner's release, remove it: ${p.worktree ? `git worktree remove ${wt} && ` : ''}git branch -D ${CHANGE_PREFIX}${p.plan}`);
      continue;
    }
    const pt = {kind: 'plan', name: p.plan, label: `plan ${p.plan}`};
    let n, held = null; try { const r = nextOf(ctx, doc, pt); n = r.action; held = r.held ?? null; } catch (e) { n = `unknown (${firstLine(e)})`; }
    L.push(`- ${p.plan} (items ${p.items.join(', ') || '?'}${p.stage === 'meaning' ? `; meaning, not approved, on ${CHANGE_PREFIX}${p.plan}` : ''}): ${held ? `held by the owner (\"${held.words}\"); go ahead with: govkit hold ${p.plan} go --owner "<their words>"` : `next ${n ?? 'nothing'}`}`);
    try { L.push(`  - ${planCostLine(ctx, pt)}`); } catch { /* no cost line */ }
  }
  if (!plans.length) L.push('none');
  L.push('', '## Workers', '');
  const seen = [];
  for (const wt of worktrees(repo).length ? worktrees(repo) : [repo]) for (const d of handDirs(wt)) {
    const h = readJson(join(d, 'hand.json'));
    // The loop's own hands are shown with their loop under `## Loop`, never as this change's workers.
    if (!h || isLoopHand(h)) continue;
    let state = h.state;
    const out = `out for ${Math.round((Date.now() - Date.parse(h.started)) / 60_000)} minutes`;
    const nextCmd = h.plan == null ? 'govkit next --timed' : `govkit next ${h.plan}`;
    if (state === 'launching') state = `unresolved (interrupted after its launcher was invoked, and it has not answered); look in Paseo for govkit-hand=${h.id}, then settle it: ${ctx.launcher && operationsOf(ctx.launcher).wakeup === true ? nextCmd : `govkit hand wait ${h.id}`}`;
    else if (state === 'unknown') state = `unknown (the start was uncertain); run: ${ctx.launcher && operationsOf(ctx.launcher).wakeup === true ? nextCmd : `govkit hand wait ${h.id}`}`;
    else if (state === 'running') {
      state = out;
      if (ctx.launcher) {
        const s = workerState(ctx.launcher, h.ref);
        if (s.state === 'unknown') state = `unknown: ${s.detail}`;
        else if (s.state !== 'running') state = `ended (${s.state}), not filed; run: ${nextCmd}`;
      }
    } else if (state === 'returned') state = 'filed';
    else if (state === 'failed') state = `failed${h.why ? `: ${h.why}` : ''}${h.closed ? ' (session closed)' : ''}`;
    seen.push(`- ${h.id}: ${h.unit} for ${h.plan == null ? 'standalone' : h.target} · ${state} · session ${h.ref ?? 'none'} · ${h.model}`);
  }
  L.push(...(seen.length ? seen : ['none']));
  const loops = loopLines(ctx);
  if (loops.length) L.push('', '## Loop', '', ...loops);
  // Running and finished checks, as their own record holds them: a state, never a guess.
  const checks = [];
  for (const p of plans) { if (p.ended) continue; const c = checkState(repo, p.plan); if (c) checks.push(`- ${p.plan}: ${c.state} (run ${c.id}${c.state === 'running' ? `, ${c.seconds} s in` : ''})${c.state === 'passed' ? '; its result is kept for the review' : c.state === 'running' ? '; govkit next ' + p.plan + ' --timed takes it when it ends' : ''}`); }
  if (checks.length) L.push('', '## Checks', '', ...checks);
  return {output: L.join('\n') + '\n'};
}
export {Refusal};

// ---- the planner of a change, started at the owner's yes to what is wanted (hand-over.md, "The planner")
// Whether the host can start a session the owner can talk to: only Paseo can. On any other host the session that took the yes plans the change, as before.
// Starts the planner of a change: one independent session (not a child of the caller) titled `planning · <change>`, in the change's workspace on its folder,
// on the profile the ratings call for (or the owner's choice for the plan), with `brief` or a first message composed from the records. The hand-over is
// recorded in the change's folder with the session that handed it on. Never throws: {ok: true, id, ref, lines} or {ok: false, state, why, id, lines}.
export function startPlanner(ctx, {t, wt, items = [], firstLook = null, owner = null, brief = null, provider, model, thinking, simple = false}) {
  const {repo, kitRoot, env} = ctx, l = ctx.launcher, title = `planning · ${t.name}`;
  if (!canStartPlanner(l)) return {ok: false, state: 'cannot', why: !l ? 'this call has no launcher' : 'this host cannot start a session the owner can talk to', lines: []};
  const me = ownSession(l, env), handedBy = me?.id ?? sessionOf(env ?? {});
  const ratings = ratingWords(firstLook) ?? ratingsOf(repo, t.name);
  let role;
  try { role = resolveRole(kitRoot, WORKFLOW.planning, {repo, env, plan: t.name, ratings, choice: provider !== undefined || model !== undefined || thinking !== undefined ? {provider, model, thinking} : null}); }
  catch (e) { return {ok: false, state: 'failed', why: `a model choice cannot be used: ${firstLine(e)}`, lines: []}; }
  let id = `planning-${stamp()}`, folder = join(wt, HAND, id);
  for (let k = 2; existsSync(folder); k++) { id = `planning-${stamp()}-${k}`; folder = join(wt, HAND, id); }
  const logFile = join(folder, 'worker.log'), head = headOf(wt);
  const rec = {id, unit: 'planning', action: 'planning', target: t.label, plan: t.name, items, head, role: role.role, profile: role.profile ?? null, profileWhy: role.profileWhy ?? null, provider: role.provider, providerLevel: role.providerLevel, model: role.model, modelLevel: role.modelLevel,
    thinking: role.thinking, thinkingLevel: role.thinkingLevel, launcher: l.kind, workspace: null, title, handedBy, independent: true, logFile};
  ensureExcluded(wt);
  mkdirSync(folder, {recursive: true});
  const fail = (state, why) => { writeJson(join(folder, 'hand.json'), {...rec, state, why, started: new Date().toISOString()}); return {ok: false, state, why, id, lines: []}; };
  if (hasModel(l, role) === false) return fail('failed', noSuchModelWhy(role));
  let ws = {id: null}, s;
  try {
    rec.place = ensurePlaceToken(wt);
    ws = ensureWorkspace(l, {repo: primaryTop(repo), path: wt, title: t.name});
    rec.workspace = ws.id ?? null;
    // Not a child: no notice to the caller, and a session started from inside another is detached so that it stands on its own.
    s = startWorker(l, {child: !!me, workspace: ws.id, cwd: wt, title, provider: role.provider, model: role.model, thinking: role.thinking,
      labels: {'govkit-plan': t.name, 'govkit-unit': 'planning', 'govkit-hand': id}, prompt: brief ?? plannerBrief(t, {wt, items, firstLook, owner, simple}), logFile, env});
  } catch (e) {
    return fail(e?.uncertain ? 'unknown' : 'failed', e?.uncertain ? `the start may have happened: ${firstLine(e)}; look in Paseo for a session labelled govkit-hand=${id}` : firstLine(e));
  }
  writeJson(join(folder, 'hand.json'), {...rec, ref: s.ref, state: 'handed-on', started: new Date().toISOString()});
  updateStart(join(wt, draftsDir(t.name)), cur => cur ? {...cur, planner: {hand: id, ref: s.ref, handedBy}} : cur);
  return {ok: true, id, ref: s.ref, ws: ws.id, lines: [`planner: ${title} (session ${s.ref}), started for ${t.name}`,
    `workspace: ${ws.id ? `${t.name} (${ws.id})` : `none (${ws.why ?? 'not made'})`}`, ...(s.detachFailed ? [`not detached: the planner is a subagent of this session (${s.detachFailed})`] : []),
    `model: ${role.model} · ${role.thinking}${role.profile ? ` (profile ${role.profile}: ${role.profileWhy})` : ''}`]};
}
// `hand <change> --unit planning --items <id>[,<id>]`: an item already wanted is planned as at a yes: the change's place is made (or the one made earlier
// is used) and its planner started. The ratings are the Phase 1 ratings in the start record of `govkit start planning <change>`.
function handPlannerFor(ctx, {t, items, brief, provider, model, thinking}) {
  const {repo} = ctx, l = ctx.launcher, no = (code, why, cls = 'retry-safe') => refuse(code, cls, why, NOTHING_WRITTEN);
  const wanted = String(items).split(',').map(s => s.trim()).filter(Boolean);
  if (!wanted.length || wanted.some(id => !NAME.test(id))) throw no('bad-items', `--items takes item ids like alpha,beta, not "${items}".`);
  const stage = stageOf(repo, t);
  if (stage === 'open') throw no('plan-exists', `${CHANGE_PREFIX}${t.name} is open, so its planner was started before; to hand its planning on, give a brief instead: govkit hand ${t.name} --unit planning --brief <file>.`, 'stop');
  if (stage === 'intent') checkout(repo, t, NOTHING_WRITTEN, 'intent');
  const dir = draftDir(repo, t, stage), started = readStart(dir), look = started?.action === 'planning' && started.target === t.label ? phaseOneRatingsOf(started) : null;
  if (!look || !FACTORS.every(f => look[f]?.rating && look[f]?.reason)) throw no('no-first-look', `the Phase 1 ratings and their reasons are needed to choose the planner: run govkit start planning ${t.name}, then rate the starting items with a separate --why for each factor, and hand again.`);
  const view = stage === 'intent' ? projectItems(repo, defaultOrHead(repo), {except: t.name}) : null;
  const itemRecords = wanted.map(id => {
    if (view?.wanted?.[id]) return view.wanted[id];
    const raw = readRecord(repo, itemFile(id));
    return raw ? readItem(raw) : null;
  });
  const capabilityDeltas = itemRecords.flatMap(it => (it?.parsed?.capabilities ?? it?.capabilities ?? []).filter(c => !c.noChange).map(c => c.name));
  const gatesConfig = loadGatesConfig(repo, {kitRoot: ctx.kitRoot}).config;
  const simple = follows({risk: look.risk?.rating, openness: look.openness?.rating, reach: look.reach?.rating,
    gateSnapshot: {files: [], capabilityDeltas, taskCount: Math.max(1, wanted.length), verify: 'command',
      ratings: {risk: look.risk?.rating, openness: look.openness?.rating, reach: look.reach?.rating}}}, gatesConfig).path === 'simple';
  if (stage === 'intent') {
    for (const id of wanted) {
      if (!(id in view.wanted)) throw no('no-such-item', `"${id}" is not a wanted item; the wanted items are ${Object.keys(view.wanted).sort().join(', ') || 'none'}.`);
      if (view.states?.[id] !== 'ready') throw no('item-not-ready', `the item ${id} is not ready: ${view.states?.[id] ?? 'unknown'}.`, 'stop');
    }
  } else {
    if (wanted.length !== (started.items ?? []).length || wanted.some(id => !(started.items ?? []).includes(id)))
      throw no('bad-items', 'Use only the starting items recorded for this change.');
    // At the meaning stage the place was made before: a planner already there, or one that may have started, is not started twice.
    for (const d of handDirs(changeFolderOf(repo, t))) {
      const h = readJson(join(d, 'hand.json'));
      if (!h || h.unit !== 'planning' || h.target !== t.label) continue;
      if (h.state === 'handed-on' && l && ['open', 'unknown'].includes(sessionOpen(l, h.ref).state)) throw no('planner-exists', `the planner of ${t.name} (session ${h.ref}) is there; talk to it in the workspace ${t.name}.`, 'stop');
    }
  }
  let planDraftFiles = [];
  try {
    const pf = resolveDraftIn(dir, t.name);
    if (pf) {
      const pp = parsePlan(readFileSync(pf, 'utf8'));
      planDraftFiles = [...new Set([...(pp.tasks ?? []).flatMap(tk => (tk.write ?? []).map(x => typeof x === 'string' ? x : x.path)), ...(pp.affected?.parts ?? []).map(p => p.path)].filter(Boolean))];
    }
  } catch { /* none */ }
  const itemFiles = itemRecords.filter(Boolean).flatMap(it => pathsIn(it?.parsed?.whatChanges ?? it?.whatChanges ?? '', false).map(p => p.path));
  const wsFiles = planDraftFiles.length ? planDraftFiles : [...new Set(itemFiles)];
  const wsRatings = {risk: look.risk?.rating, openness: look.openness?.rating, reach: look.reach?.rating};
  const wsDecision = workspaceDecision({files: wsFiles, ratings: wsRatings, capabilityDeltas}, gatesConfig);
  const inSession = !wsDecision.isolated;
  if (!inSession && !canStartPlanner(l)) throw no('no-launcher', `${!l ? 'this call has no launcher' : 'this host cannot start a session the owner can talk to'}, so no planner can be started; plan it in this session: govkit start planning ${t.name}.`, 'stop');
  let text = null;
  if (brief !== undefined) { try { text = readFileSync(brief, 'utf8'); } catch (e) { throw no('no-brief', `the brief ${brief} cannot be read: ${firstLine(e)}.`); } if (!text.trim()) throw no('no-brief', `the brief ${brief} is empty.`); }
  const out = [];
  let wt;
  if (stage === 'intent') {
    const place = makePlace(ctx, t, {dir, started, items: wanted, inSession});
    wt = place.wt;
    out.push(`made: ${CHANGE_PREFIX}${t.name} (nothing committed on it until the owner's yes to the plan)`, `made: ${place.wt}`, ...(place.ws ? [place.ws] : []));
  } else wt = changeFolderOf(repo, t);
  if (inSession) {
    return {output: [...out, `workspace: in-session (isolated worktree ${wt}; no second planner)`, `Go on in the change's folder: cd ${wt}`].join('\n') + '\n', id: null};
  }
  const p = startPlanner(ctx, {t, wt, items: wanted, firstLook: look, brief: text, provider, model, thinking, simple});
  if (!p.ok) {
    if (p.state === 'unknown') bindContinuation(ctx, t, wt);
    return {output: [...out, ...plannerNotStarted(t, wt, wanted, p)].join('\n') + '\n', id: p.id ?? null};
  }
  releaseContinuation(ctx, t.name);
  return {output: [...out, ...p.lines, `This session writes nothing more for ${t.name}: its planner owns it from here, in the workspace ${t.name}.`].join('\n') + '\n', id: p.id};
}
const changeFolderOf = (repo, t) => worktreeOf(repo, CHANGE_PREFIX + t.name) ?? join(primaryTop(repo), worktreeDir(t.name));
// What a route or a hand-over says when the planner was not started: the place stays, and how to go on.
export function plannerNotStarted(t, wt, items, p) {
  if (p.state === 'unknown') return [`planner: launch uncertain (${p.why}); recorded in the hand-over ${p.id}; the change's place stays`,
    `If found, use that planner. Do not retry or continue locally while the launch is unverified.`];
  return [`planner: not started (${p.why})${p.id ? `; recorded as ${p.state} in the hand-over ${p.id}` : ''}; the change's place stays`,
    `To go on: start it again (govkit hand ${t.name} --unit planning --items ${items.join(',') || '<id>'}), or carry on as its planner in the change's folder: cd ${wt}, then govkit start planning ${t.name}`];
}
function refuseUncertainPlanner(ctx, name, {callerOnly = false} = {}) {
  if (!ctx.repo || typeof name !== 'string' || !NAME.test(name)) return;
  const env = ctx.env ?? {}, me = ownSession(ctx.launcher, env)?.id ?? sessionOf(env);
  for (const wt of new Set([changeFolderOf(ctx.repo, {name}), primaryTop(ctx.repo)])) for (const dir of handDirs(wt)) {
    const h = readJson(join(dir, 'hand.json'));
    if (h?.unit === 'planning' && h.plan === name && h.state === 'unknown' && (!callerOnly || h.handedBy === me))
      throw refuse('planner-uncertain', 'stop', `the planner ${h.id} of ${name} may have started; look in Paseo for govkit-hand=${h.id}, then settle the launch: govkit hand reconcile ${h.id} --ref <session> if a session is there, or govkit hand reconcile ${h.id} --not-started --why "<reason>" if none started.`, NOTHING_WRITTEN);
  }
}

// The session that handed the change's planning on is not to write for it while the planner's session is there (hand-over.md, "The planner"). Returns the
// planner's hand-over {id, title, ref, workspace, folder} when the calling session handed the change's planning on and that session is running or idle,
// else null: a planner closed, gone, never started or failed, a caller that cannot be named, a host that cannot say, and a record that cannot be read all
// count as not there. The planner itself and any other session are never held.
export function plannerHolds(ctx, name) {
  try {
    if (typeof name !== 'string' || !NAME.test(name) || !ctx.repo) return null;
    const l = ctx.launcher, env = ctx.env ?? {}, me = ownSession(l, env)?.id ?? sessionOf(env);
    if (!me || me === 'unknown') return null;
    const folder = changeFolderOf(ctx.repo, {name});
    for (const dir of new Set([folder, primaryTop(ctx.repo)])) for (const d of handDirs(dir)) {
      const h = readJson(join(d, 'hand.json'));
      if (!h || h.unit !== 'planning' || h.state !== 'handed-on' || h.plan !== name || !h.handedBy || h.handedBy !== me || h.ref === me) continue;
      if (sessionThere(l, h.ref)) return {id: h.id, title: h.title ?? `planning · ${name}`, ref: h.ref, workspace: h.workspace ?? null, folder: dir};
    }
  } catch { /* a state that cannot be read: not there */ }
  return null;
}
// The refusal of a command that writes for a change its planner holds; nothing is written before it.
export function refuseWhilePlanner(ctx, name) {
  refuseUncertainPlanner(ctx, name, {callerOnly: true});
  const p = plannerHolds(ctx, name);
  if (!p) return;
  throw refuse('planner-holds', 'stop', `${name} is owned by its planner ${p.title} (session ${p.ref}), which this session handed it on to; this session writes nothing more for it. Talk to the planner in the workspace ${name}${p.workspace ? ` (${p.workspace})` : ''}, folder ${p.folder}. The refusal lifts when its session is closed.`, NOTHING_WRITTEN);
}
