// Shared change snapshot, state read, and four-milestone verdict for `next`, `status`, `advance` and completion.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {git, asCommand, codeId, commitOf, changeAt, planAt, readAt} from './git-store.mjs';
import {raisedSince} from './level-core.mjs';
import {changeFile, planLedger, CHANGE_PREFIX, requirementsFile, REQUIREMENTS_PATH} from './paths.mjs';
import {countDiffHunks, evaluateMilestones, evaluateCheckFreshness, buildProofStates, isAllLowUnprotected} from './gates-core.mjs';
import {loadGatesConfig, DEFAULT_KIT_ROOT} from './gates-config.mjs';
import {assignmentOf, pathIn, parsePlan} from './plan.mjs';
import {settingsInForce} from './config.mjs';
import {run} from './proof-run.mjs';
import {planReviewCurrent, planReviewDue, deliveryReviewDue, hasAcceptedCompletion, trailersOf, defaultName} from './plan-state.mjs';
import {isReviewConfirmable, isReviewCurrent} from './plan-state-core.mjs';
import {recordedCheck, projectCoverage, reviewReadiness, reviewBase, reviewCovers, uncommittedFixProofs, draftEvidence} from './deliver.mjs';
import {readRun} from './verification-run.mjs';
import {projectInputs} from './verification-inputs.mjs';
import {findingsOf, readLedger, draftFindings} from './finding.mjs';
import {ownerAccepted} from './finding-core.mjs';
import {readStart, draftDir, stageOf} from './target.mjs';
import {planText, worktreeOf, defaultOrHead} from './inputs.mjs';
import {plannedProofs} from './change-artifact.mjs';
import {waiversOf} from './complete-core.mjs';
import {hv} from './target-core.mjs';
import {BLOCKING, standingReviews} from './deliver-core.mjs';
import {parseLedger} from './records-core.mjs';
import {nextStepOf, planStopOf, deliveryStopOf} from './advance-core.mjs';
import {hands, checkouts, isOut} from './hand-store.mjs';
import {latestHandResult} from './hand-takein.mjs';

const lines = text => (text ?? '').split('\n').filter(Boolean);
const sumNumstat = rows => rows.reduce((s, l) => { const [a, d] = l.split('\t'); return s + (Number(a) || 0) + (Number(d) || 0); }, 0);

export function planCheckProblem(label, r) {
  if (!r.timedOut && r.code === 0 && !r.signal) return null;
  const shown = String(r.text ?? '').trim().slice(-4000), next = shown ? `\n${shown}` : '';
  if (r.timedOut) return `the project's plan check (${label}) took over 60 seconds and was stopped:${next}`;
  if (r.signal) return `the project's plan check (${label}) failed with ${r.signal}:${next}`;
  if (r.code === null) return `the project's plan check (${label}) could not start: ${shown}`;
  return `the project's plan check (${label}) failed with exit ${r.code}:${next}`;
}
export function planCheckProblems(repo, name) {
  const cmd = settingsInForce(repo).config.check?.plan;
  if (!cmd?.length) return [];
  const msg = planCheckProblem(cmd.join(' '), run(cmd[0], [...cmd.slice(1), changeFile(name)], repo, 60, 60));
  return msg ? [msg] : [];
}
const dirtyNonPlanFiles = (repo, name) => (git(repo, ['status', '--porcelain', '-z', '-uall', '--no-renames'], {soft: true}) ?? '')
  .split('\0').filter(Boolean).filter(x => !/^\?\? \.govkit\//.test(x)).map(x => x.slice(3))
  .filter(p => !p.startsWith(`plans/${name}/`) && !p.startsWith('.govkit/'));

/** The files the plan's tasks write and those the branch changed (with `includeDirty`, also uncommitted), leaving out the plan's own folder. */
function changeFiles(repo, {name, plan, tip, defRef, includeDirty}) {
  const baseTip = (git(repo, ['merge-base', defRef, tip], {soft: true}) ?? '').trim() || defRef;
  const taskList = (plan?.tasks ?? []).filter(x => x.n !== null);
  const taskWriteFiles = [...new Set(taskList.flatMap(tk => assignmentOf(tk, {actions: tk.actions}).write ?? []).filter(Boolean))];
  const exclPlan = `:(exclude)plans/${name}`;
  const diff = (args, from, to = []) => git(repo, ['diff', ...args, '--no-renames', from, ...to, '--', '.', exclPlan], {soft: true}) ?? '';
  const diffFiles = lines(diff(['--name-only'], baseTip, [tip])), dirtyFiles = includeDirty ? dirtyNonPlanFiles(repo, name) : [];
  const changedFiles = [...new Set([...diffFiles, ...dirtyFiles])];
  return {baseTip, taskList, taskWriteFiles, diff, dirtyFiles, changedFiles, files: [...new Set([...changedFiles, ...taskWriteFiles])]};
}
export function raisesOf(repo, {name, tip}) {
  try {
    const {defRef} = settingsInForce(repo), base = git(repo, ['merge-base', defRef, tip]).trim();
    const shas = lines(git(repo, ['log', '--topo-order', '--reverse', '--format=%H', `${base}..${tip}`, '--', `plans/${name}`]));
    return raisedSince([...shas, tip].map(c => parsePlan(changeAt(repo, c, name)?.text ?? '')));
  } catch { return []; }
}
const capabilityDeltasOf = (repo, {baseTip, tip, plan}) => [...new Set([
  ...lines(git(repo, ['diff', '--name-only', `${baseTip}...${tip}`], {soft: true})).filter(p => REQUIREMENTS_PATH.test(p)),
  ...(plan?.capabilities ?? []).filter(c => c.ops.length).map(c => requirementsFile(c.name)),
])];
function collectGateSnapshot(repo, {name, plan, tip, defRef, ledger, includeDirty, loopMinTasks = 3}) {
  const {baseTip, taskList, taskWriteFiles, diff, dirtyFiles, changedFiles, files} = changeFiles(repo, {name, plan, tip, defRef, includeDirty});
  const unplannedEdits = taskWriteFiles.length ? changedFiles.filter(f => !pathIn(f, taskWriteFiles)) : [];
  const diffLines = sumNumstat(lines(diff(['--numstat'], baseTip, [tip]))) + (includeDirty ? sumNumstat(lines(diff(['--numstat'], tip))) : 0);
  const diffHunks = countDiffHunks(diff(['--no-color'], baseTip, [tip])) + (includeDirty ? countDiffHunks(diff(['--no-color'], tip)) : 0);
  const evidence = ledger.filter(e => hv(e, 'kind') === 'evidence');
  const workers = [...new Set(evidence.map(e => Number(hv(e, 'task'))))].map(n => hv(evidence.findLast(e => Number(hv(e, 'task')) === n), 'worker')).filter(Boolean);
  const inSession = w => /^this session\b|^in-context\b/i.test(w), hasWorker = workers.some(w => !inSession(w));
  const warmAnchors = taskList.map(tk => assignmentOf(tk, {actions: tk.actions}).warmAnchor).filter(Boolean);
  const where = (taskList.length === 1 || (taskList.length > 0 && taskList.length < loopMinTasks && warmAnchors.length === taskList.length)) ? (taskList[0].where ?? '') : '';
  const r = plan?.ratings ?? {}, risk = r.present ? (r.risk?.rating || 'high') : 'high';
  return {baseTip, taskList, changedFiles, dirtyFiles, files, fileCount: files.length, diffLines, diffHunks, unplannedEdits, where, hasWorker, mixedAuthorship: workers.some(inSession) && hasWorker, usedWarmAnchor: warmAnchors.length > 0, warmAnchor: warmAnchors.length ? risk : null, capabilityDeltas: capabilityDeltasOf(repo, {baseTip, tip, plan})};
}
function planRatings(plan) {
  const r = plan.ratings ?? {};
  return r.present ? {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'} : {risk: 'high', openness: 'high', reach: 'high'};
}
function checkReadiness(repo, t, {tip, checkBase, includeDirty, kitRoot}) {
  const dirtyFix = Boolean(includeDirty && uncommittedFixProofs(repo, t.name));
  if (dirtyFix) return {dirtyFix, readiness: {ready: false, state: 'stale', uncommitted: true, why: `change.md or ledger.md of ${t.name} has uncommitted edits`}};
  const held = readStart(draftDir(repo, t, 'open'))?.deliverCheck ?? null;
  return {dirtyFix, readiness: tip && checkBase ? reviewReadiness(repo, t, {base: checkBase, held, kitRoot}) : {ready: false, state: 'none'}};
}
function readDeliveryCheck(repo, t, {ledger, tip, checkBase, includeDirty, kitRoot, policyDigest}) {
  const rev = [...ledger].reverse().find(e => hv(e, 'kind') === 'delivery-review'), revCheck = rev ? recordedCheck(rev) : null;
  const {dirtyFix, readiness} = checkReadiness(repo, t, {tip, checkBase, includeDirty, kitRoot}), recRun = readRun(repo, t.name);
  const expected = revCheck && tip ? projectInputs(repo, {name: t.name, base: checkBase, snapshot: codeId(repo, t.name, tip)}) : null;
  const revCurrent = Boolean(revCheck && expected && projectCoverage({...revCheck, code: undefined, onto: undefined}, {...expected, policyDigest}, {allowNone: true}));
  return {readiness, ...evaluateCheckFreshness({revCheck, revCurrent, readiness, recRun, expected, policyDigest, dirtyFix, isBlocking: Boolean(recRun && BLOCKING.has(recRun.state))})};
}
const standingBaseOf = ledger => hv(standingReviews(ledger).at(-1) ?? {header: []}, 'base');
function readReviewContext(repo, t, {ledger, includeDirty, dirtyFiles, text, deliveryDue, reviewCurrent}) {
  const due = deliveryDue ?? deliveryReviewDue(repo, t, {ledger, text});
  const revBase = standingBaseOf(ledger), revCovered = Boolean(revBase && commitOf(repo, revBase) && reviewCovers(repo, t.name, revBase));
  const confirm = isReviewConfirmable({includeDirty, due, revCovered, hasDirty: false})
    && isReviewConfirmable({includeDirty, due, revCovered, hasDirty: (dirtyFiles ?? dirtyNonPlanFiles(repo, t.name)).length > 0});
  return {deliveryDue: due, reviewCurrent: reviewCurrent ?? isReviewCurrent({due, revCovered}), confirm};
}
function milestoneRecords(repo, t, {ledger, owner, text, reviewCurrent, findings}) {
  const approvals = ledger.filter(e => hv(e, 'kind') === 'approval');
  const acceptedLimit = findings.some(f => ownerAccepted(f) && standingReviews(ledger).some(e => e.number === f.entry));
  return {intentApproval: approvals.length > 0, planReview: planReviewCurrent(repo, t, {ledger, text}), planApproval: approvals.some(e => hv(e, 'approved') !== 'intent'),
    ownerApprovalForProtected: Boolean(owner || approvals.some(e => hv(e, 'authority'))), deliveryReview: reviewCurrent, ownerAccepted: Boolean(owner), waiverRequested: waiversOf(ledger).length > 0 || acceptedLimit};
}
const planSections = (plan, taskList) => [plan.intent && 'intent', Object.keys(plan.meaning ?? {}).length && 'plan.meaning', taskList.length && 'plan.tasks'].filter(Boolean);
const singleTaskVerify = taskList => taskList.length === 1 ? (assignmentOf(taskList[0], {actions: taskList[0].actions}).verify || 'command') : 'command';
function buildMilestoneSnapshot(repo, t, {snap, plan, ledger, owner, text, check, rev, gatesLoaded, findings}) {
  const proofs = buildProofStates({taskList: snap.taskList, ...check}), {staleRun, recCheck, checkCurrent} = check;
  return {...snap, ratings: planRatings(plan), taskCount: snap.taskList.length, verify: singleTaskVerify(snap.taskList), sections: planSections(plan, snap.taskList),
    records: milestoneRecords(repo, t, {ledger, owner, text, reviewCurrent: rev.reviewCurrent, findings}), ...proofs, ownerShown: plannedProofs(plan.tests?.text).items.some(x => x.kind === 'owner'),
    openFindings: findings.filter(f => f.status === 'open'), staleProof: Boolean(staleRun || (recCheck && !checkCurrent)), mechanicalFlagged: Boolean(recCheck?.flags?.length), policyDigest: gatesLoaded.digest, priorPolicyDigest: recCheck?.inputs?.policyDigest ?? null};
}
const currentPlanText = (repo, t, {tip, includeDirty, text}) => text ?? (includeDirty ? planText(repo, t.name) : planAt(repo, tip, t.name) ?? '');

/** The change's snapshot and its four-milestone verdict, from the branch tip, the ledger and the recorded delivery check. */
const evaluateChangeInCommand = asCommand(evaluateChange); export {evaluateChangeInCommand as evaluateChange};
function evaluateChange(ctx, opts) {
  const {repo} = ctx, kitRoot = ctx.kitRoot ?? DEFAULT_KIT_ROOT, {t, plan, tip, defRef, ledger, owner = '', includeDirty = false} = opts;
  const gatesLoaded = opts.gatesLoaded ?? loadGatesConfig(repo, {kitRoot}), loopMinTasks = gatesLoaded.config?.thresholds?.execution?.loopMinTasks ?? 4;
  const snap = collectGateSnapshot(repo, {name: t.name, plan, tip, defRef, ledger, includeDirty, loopMinTasks}), checkBase = reviewBase(repo, t) ?? snap.baseTip;
  const check = readDeliveryCheck(repo, t, {ledger, tip, checkBase, includeDirty, kitRoot, policyDigest: gatesLoaded.digest}), text = currentPlanText(repo, t, {tip, includeDirty, text: opts.text});
  const rev = readReviewContext(repo, t, {ledger, includeDirty, dirtyFiles: snap.dirtyFiles, text, deliveryDue: opts.deliveryDue, reviewCurrent: opts.reviewCurrent});
  const snapshot = buildMilestoneSnapshot(repo, t, {snap, plan, ledger, owner, text, check, rev, gatesLoaded, findings: findingsOf(readLedger(repo, t.name))});
  return {verdict: evaluateMilestones(snapshot, gatesLoaded.config), snapshot, digest: gatesLoaded.digest, readiness: check.readiness, checkCurrent: check.checkCurrent, reviewCurrent: rev.reviewCurrent, deliveryDue: rev.deliveryDue, confirm: rev.confirm, mainMoved: check.mainMoved};
}

const safeLedgerEntries = text => { try { return parseLedger(text).entries; } catch { return []; } };
const hasActivePlanReviewDraft = p => Boolean(p && existsSync(p) && hv(safeLedgerEntries(readFileSync(p, 'utf8'))[0] ?? {header: []}, 'summary') !== '');
function planReviewPending(repo, t, ledger, hasWt) {
  const p = hasWt ? join(draftDir(repo, t, 'open'), 'plan-ledger.plan-review.md') : null;
  return hasActivePlanReviewDraft(p) || Boolean(latestHandResult(repo, 'plan-review-', ledger)) || hands(checkouts(repo)).some(({h}) => h && isOut(h) && h.target === t.label && h.action === 'plan-review');
}
const readBranchText = (ctx, wt, t, tip, {hasWt, opts}) => opts.text ?? (hasWt ? planText(wt, t.name) : planAt(ctx.repo, tip, t.name)) ?? '';
const readBranchLedger = (ctx, wt, t, tip, {hasWt, opts, text}) => opts.ledgerText ?? (hasWt ? (text ? readLedger(wt, t.name) : '') : (readAt(ctx.repo, tip, planLedger(t.name)) ?? ''));
const openFindingsFor = (wt, t, ledgerText, {hasWt, text}) => [...findingsOf(ledgerText).filter(f => f.status === 'open'), ...(hasWt && text ? draftFindings(draftDir(wt, t, 'open'), /^plan-ledger\.evidence\.md$/).filter(x => x.status === 'open') : [])];
const resolveDefRef = (repo, def, opts) => opts.defRef ?? (commitOf(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo));
function isAllLowOpen(wt, t, {plan, tip, defRef, dirty, config}) {
  const ratings = planRatings(plan);
  if (!isAllLowUnprotected({ratings})) return {allLow: false, dirtyFiles: undefined};
  const info = changeFiles(wt, {name: t.name, plan, tip: tip(), defRef: defRef(), includeDirty: dirty});
  return {allLow: isAllLowUnprotected({ratings, files: info.files, capabilityDeltas: capabilityDeltasOf(wt, {baseTip: info.baseTip, tip: tip(), plan})}, config()), dirtyFiles: info.dirtyFiles};
}
function makeStateReaders(ctx, wt, t, opts, state, {branch, hasWt, dirty}) {
  const memo = new Map(), once = (k, fn) => (memo.has(k) ? memo.get(k) : memo.set(k, fn()).get(k)), set = (k, fn) => once(k, () => (state[k] = fn()));
  const tip = () => set('tip', () => commitOf(ctx.repo, `refs/heads/${branch}`) ?? commitOf(wt, 'HEAD'));
  const text = () => set('text', () => readBranchText(ctx, wt, t, tip(), {hasWt, opts}));
  const ledgerText = () => set('ledgerText', () => readBranchLedger(ctx, wt, t, tip(), {hasWt, opts, text: text()}));
  const ledger = () => set('ledger', () => opts.ledger ?? safeLedgerEntries(ledgerText()));
  const plan = () => set('plan', () => parsePlan(text()));
  const defRef = () => set('defRef', () => opts.defRef ?? resolveDefRef(ctx.repo, set('def', () => defaultName(ctx.repo)), opts));
  const gates = () => set('gatesLoaded', () => opts.gatesLoaded ?? loadGatesConfig(wt, {kitRoot: ctx.kitRoot ?? DEFAULT_KIT_ROOT}));
  const low = () => once('low', () => isAllLowOpen(wt, t, {plan: plan(), tip, defRef, dirty, config: () => gates().config}));
  const due = () => set('deliveryDue', () => deliveryReviewDue(wt, t, {ledger: ledger(), text: text()}));
  const rev = () => once('rev', () => Object.assign(state, readReviewContext(wt, t, {ledger: ledger(), includeDirty: dirty, dirtyFiles: low().dirtyFiles, text: text(), deliveryDue: due()})));
  const ev = () => once('ev', () => {
    const e = evaluateChange({repo: wt, kitRoot: ctx.kitRoot}, {t, plan: plan(), tip: tip(), defRef: defRef(), ledger: ledger(), owner: opts.owner ?? '', includeDirty: dirty, text: text(), gatesLoaded: gates(), deliveryDue: state.deliveryDue, reviewCurrent: state.reviewCurrent});
    return Object.assign(state, {ev: e, planReviewRequired: e.verdict.milestones.plan_approved.review === 'required', planReviewCurrent: Boolean(e.snapshot.records.planReview), deliveryDue: e.deliveryDue, reviewCurrent: e.reviewCurrent, confirm: e.confirm, acceptMode: e.verdict.milestones.accepted.mode});
  });
  return {text, ledgerText, ledger, plan, low, due, rev, ev};
}
function driveNextStep(state, READ) {
  const asked = new Set();
  for (;;) {
    const decision = nextStepOf(state);
    if (!decision.need) return {...state, decision};
    if (asked.has(decision.need) || !READ[decision.need]) throw new Error(`readChangeState: cannot load fact "${decision.need}"`);
    asked.add(decision.need); READ[decision.need]();
  }
}
const SEED_KEYS = ['accepted', 'text', 'ledgerText', 'ledger', 'def', 'defRef', 'gatesLoaded', 'ev'];
const seedState = (t, wt, hasWt, dirty, opts) => ({t, name: t.name, stage: 'open', hasWt, wt, includeDirty: dirty, disposed: opts.disposed ?? null, ...Object.fromEntries(SEED_KEYS.filter(k => opts[k] !== undefined).map(k => [k, opts[k]]))});
/** Demand-driven change state read: resolves the change worktree (or committed branch), fetches only facts `nextStepOf` asks for, and loads `ev` once upfront when `full: true`. */
export function readChangeState(ctx, t, opts = {}) {
  const stage = opts.stage ?? stageOf(ctx.repo, t);
  if (stage !== 'open') { const s = {t, name: t.name, stage, wt: ctx.repo, hasWt: false, includeDirty: false, disposed: opts.disposed ?? null, openFindings: [], ev: null}; return {...s, decision: nextStepOf(s)}; }
  const branch = `${CHANGE_PREFIX}${t.name}`, wtPath = worktreeOf(ctx.repo, branch), hasWt = Boolean(wtPath), wt = wtPath ?? ctx.repo, dirty = hasWt && (opts.includeDirty ?? true);
  const state = seedState(t, wt, hasWt, dirty, opts), r = makeStateReaders(ctx, wt, t, opts, state, {branch, hasWt, dirty});
  if (opts.full) r.ev();
  const READ = {
    accepted: () => (state.accepted = hasAcceptedCompletion(ctx.repo, t, opts.defRef ?? null)),
    text: r.text, ledger: r.ledger, deliveryDue: r.due, reviewCurrent: r.rev, confirm: r.rev, ev: r.ev,
    twoRoundsStop: () => (state.twoRoundsStop = Boolean(r.text() && (planStopOf(r.ledgerText(), r.text()) || deliveryStopOf(t, r.ledgerText())))),
    openFindings: () => (state.openFindings = openFindingsFor(wt, t, r.ledgerText(), {hasWt, text: r.text()})),
    hasPlan: () => (state.hasPlan = Boolean(r.plan().barePlanHeading || r.plan().tasks?.length)),
    planReviewRequired: () => (state.planReviewRequired = !r.low().allLow),
    planReviewCurrent: () => (state.planReviewCurrent = Boolean(state.hasPlan && planReviewDue(ctx.repo, t, {ledger: r.ledger(), text: r.text()}) === null)),
    reviewPending: () => (state.reviewPending = planReviewPending(wt, t, r.ledger(), hasWt)),
    last: () => (state.last = trailersOf(ctx.repo, `refs/heads/${branch}`, t.label)),
    drafted: () => (state.drafted = hasWt && draftEvidence(wt, t.name).length > 0),
  };
  return driveNextStep(state, READ);
}
export const nextOf = (ctx, t, opts = {}) => readChangeState(ctx, t, opts).decision;
