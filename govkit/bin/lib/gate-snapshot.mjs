// Shared change snapshot and four-milestone verdict for `govkit advance` and completion.
import {git, codeId, commitOf, readAt, changeAt, planAt} from './git-store.mjs';
import {parseLedger} from './records-core.mjs';
import {ratingProblems, raisedSince, uncoveredFiles, mostChanged, raiseNote, raiseLine} from './level-core.mjs';
import {CHANGE_PREFIX, planLedger, changeFile} from './paths.mjs';
import {countDiffHunks, evaluateMilestones} from './gates-core.mjs';
import {loadGatesConfig, DEFAULT_KIT_ROOT} from './gates-config.mjs';
import {assignmentOf, pathIn, parsePlan} from './plan.mjs';
import {settingsInForce} from './config.mjs';
import {run} from './proof-run.mjs';
import {planReviewCurrent, deliveryReviewDue} from './plan-state.mjs';
import {recordedCheck, projectCoverage, reviewReadiness, reviewBase, reviewCovers} from './deliver.mjs';
import {readRun} from './verification-run.mjs';
import {projectInputs} from './verification-inputs.mjs';
import {findingsOf, readLedger} from './finding.mjs';
import {ownerAccepted, fixesToProve} from './finding-core.mjs';
import {readStart, draftDir} from './target.mjs';
import {planText} from './inputs.mjs';
import {plannedProofs} from './change-artifact.mjs';
import {waiversOf} from './complete-core.mjs';
import {hv} from './target-core.mjs';
import {requirementsFile, REQUIREMENTS_PATH} from './paths.mjs';
import {BLOCKING, standingReviews} from './deliver-core.mjs';

const PROJECT_OK = ['passed', 'none declared'];
const lines = text => (text ?? '').split('\n').filter(Boolean);
const sumNumstat = rows => rows.reduce((s, l) => {
  const [a, d] = l.split('\t');
  return s + (Number(a) || 0) + (Number(d) || 0);
}, 0);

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

/** The files the plan's tasks write and those the branch changed (with `includeDirty`, also uncommitted), leaving out the plan's own folder. */
export function changeFiles(repo, {name, plan, tip, defRef, includeDirty}) {
  const baseTip = (git(repo, ['merge-base', defRef, tip], {soft: true}) ?? '').trim() || defRef;
  const taskList = (plan?.tasks ?? []).filter(x => x.n !== null);
  const taskWriteFiles = [...new Set(taskList.flatMap(tk => assignmentOf(tk, {actions: tk.actions}).write ?? []).filter(Boolean))];

  const exclPlan = `:(exclude)plans/${name}`;
  const diff = (args, from, to = []) => git(repo, ['diff', ...args, '--no-renames', from, ...to, '--', '.', exclPlan], {soft: true}) ?? '';
  const diffFiles = lines(diff(['--name-only'], baseTip, [tip]));
  const dirtyFiles = includeDirty
    ? (git(repo, ['status', '--porcelain', '-z', '-uall', '--no-renames'], {soft: true}) ?? '').split('\0').filter(Boolean)
      .filter(x => !/^\?\? \.govkit\//.test(x)).map(x => x.slice(3))
      .filter(p => !p.startsWith(`plans/${name}/`) && !p.startsWith('.govkit/'))
    : [];
  const changedFiles = [...new Set([...diffFiles, ...dirtyFiles])];
  const files = [...new Set([...changedFiles, ...taskWriteFiles])];
  return {baseTip, taskList, taskWriteFiles, diff, dirtyFiles, changedFiles, files};
}

// Why the reach or risk of `plan` is too low for the files it writes, one text for each; none when the default branch names no minimums.
// The ledger is read as committed at HEAD. `asked` holds the ratings an agent asks for, which no earlier yes of the owner lets through.
export function minimumProblems(repo, {name, plan, asked}) {
  const {defRef, config} = settingsInForce(repo), minimums = config.ratingMinimums;
  if (!minimums) return [];
  const tip = commitOf(repo, `refs/heads/${CHANGE_PREFIX}${name}`) ?? commitOf(repo, 'HEAD');
  let entries = [];
  if (!asked) try { entries = parseLedger(readAt(repo, 'HEAD', planLedger(name)) ?? '').entries; } catch { /* none */ }
  const {files} = changeFiles(repo, {name, plan, tip, defRef, includeDirty: true});
  const ratings = asked ? Object.fromEntries(Object.entries(asked).map(([factor, rating]) => [factor, {rating}])) : plan?.ratings;
  return ratingProblems({name, ratings, files, entries, minimums});
}

// What was raised on the change's branch since it left the default branch, each with the changed files no entry covers.
// Nothing here is a gate, so any fault gives an empty list.
function raisesOf(repo, {name, tip, kitRoot = DEFAULT_KIT_ROOT}) {
  try {
    const {defRef, config} = settingsInForce(repo), base = git(repo, ['merge-base', defRef, tip]).trim();
    const shas = lines(git(repo, ['log', '--topo-order', '--reverse', '--format=%H', `${base}..${tip}`, '--', `plans/${name}`]));
    const raises = raisedSince([...shas, tip].map(c => parsePlan(changeAt(repo, c, name)?.text ?? '')));
    if (!raises.length) return [];
    const files = mostChanged(git(repo, ['diff', '--numstat', '-z', '--no-renames', base, tip, '--', '.', `:(exclude)plans/${name}`]));
    const prefixes = loadGatesConfig(repo, {kitRoot}).config.protectedSurfaces.prefixes;
    return raises.map(raise => ({raise, files: uncoveredFiles(files, prefixes, config.ratingMinimums, raise)}));
  } catch { return []; }
}
export const raiseNotes = (repo, change) => raisesOf(repo, change).map(r => raiseNote(r.raise, r.files));
export const raiseLines = (repo, change) => raisesOf(repo, change).map(r => raiseLine(r.raise));

/** Collect git diff stats, hunks, changed/unplanned files, authorship, and warm-anchor usage. */
function collectGateSnapshot(repo, {name, plan, tip, defRef, ledger, includeDirty, loopMinTasks = 3}) {
  const {baseTip, taskList, taskWriteFiles, diff, dirtyFiles, changedFiles, files} = changeFiles(repo, {name, plan, tip, defRef, includeDirty});
  const unplannedEdits = taskWriteFiles.length ? changedFiles.filter(f => !pathIn(f, taskWriteFiles)) : [];

  const diffLines = sumNumstat(lines(diff(['--numstat'], baseTip, [tip]))) + (includeDirty ? sumNumstat(lines(diff(['--numstat'], tip))) : 0);
  const diffHunks = countDiffHunks(diff(['--no-color'], baseTip, [tip])) + (includeDirty ? countDiffHunks(diff(['--no-color'], tip)) : 0);

  const evidence = ledger.filter(e => hv(e, 'kind') === 'evidence');
  const workers = [...new Set(evidence.map(e => Number(hv(e, 'task'))))]
    .map(n => hv(evidence.findLast(e => Number(hv(e, 'task')) === n), 'worker'))
    .filter(Boolean);
  const inSession = w => /^this session\b|^in-context\b/i.test(w);
  const hasWorker = workers.some(w => !inSession(w));

  const warmAnchors = taskList.map(tk => assignmentOf(tk, {actions: tk.actions}).warmAnchor).filter(Boolean);
  const where = (taskList.length === 1 || (taskList.length > 0 && taskList.length < loopMinTasks && warmAnchors.length === taskList.length))
    ? (taskList[0].where ?? '')
    : '';
  const r = plan?.ratings ?? {};
  const risk = r.present ? (r.risk?.rating || 'high') : 'high';

  return {
    baseTip, taskList, changedFiles, dirtyFiles, files, fileCount: files.length, diffLines, diffHunks, unplannedEdits, where,
    hasWorker, mixedAuthorship: workers.some(inSession) && hasWorker,
    usedWarmAnchor: warmAnchors.length > 0, warmAnchor: warmAnchors.length ? risk : null,
    // The requirements files the branch edits and those the change's Capability blocks change at acceptance (both protected).
    capabilityDeltas: [...new Set([...lines(git(repo, ['diff', '--name-only', `${baseTip}...${tip}`], {soft: true})).filter(p => REQUIREMENTS_PATH.test(p)),
      ...(plan?.capabilities ?? []).filter(c => c.ops.length).map(c => requirementsFile(c.name))])],
  };
}

/** The change's snapshot and its four-milestone verdict, from the branch tip, the ledger and the recorded delivery check. */
export function evaluateChange(ctx, {t, plan, tip, defRef, ledger, owner = '', includeDirty = false}) {
  const {repo} = ctx, kitRoot = ctx.kitRoot ?? DEFAULT_KIT_ROOT, gatesLoaded = loadGatesConfig(repo, {kitRoot});
  const snap = collectGateSnapshot(repo, {name: t.name, plan, tip, defRef, ledger, includeDirty, loopMinTasks: gatesLoaded.config?.thresholds?.execution?.loopMinTasks ?? 4});
  const r = plan.ratings ?? {};
  const ratings = r.present ? {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'} : {risk: 'high', openness: 'high', reach: 'high'};

  // The delivery check: the one the delivery review recorded if it still covers this code, else the current held or recorded run.
  const rev = [...ledger].reverse().find(e => hv(e, 'kind') === 'delivery-review'), revCheck = rev ? recordedCheck(rev) : null;
  const checkBase = reviewBase(repo, t) ?? snap.baseTip;
  const held = readStart(draftDir(repo, t, 'open'))?.deliverCheck ?? null;
  const dirtyFix = Boolean(includeDirty && fixesToProve(standingReviews(ledger).at(-1)).length && git(repo, ['status', '--porcelain', '--', changeFile(t.name), planLedger(t.name)], {soft: true})?.trim());
  const readiness = dirtyFix ? {ready: false, state: 'stale', why: `change.md or ledger.md of ${t.name} has uncommitted edits`} : (tip && checkBase ? reviewReadiness(repo, t, {base: checkBase, held, kitRoot}) : {ready: false, state: 'none'});
  const recRun = readRun(repo, t.name), expected = tip ? projectInputs(repo, {name: t.name, base: checkBase, snapshot: codeId(repo, t.name, tip)}) : null;
  const revCurrent = Boolean(revCheck && expected && projectCoverage({...revCheck, code: undefined, onto: undefined}, {...expected, policyDigest: gatesLoaded.digest}, {allowNone: true}));
  const recCheck = revCurrent ? revCheck : (readiness.ready && readiness.dc) ? readiness.dc : revCheck;
  // Only the default branch moved on since the reviewed check: the merge runs the project's check on the merged code, so it stops nothing.
  const mainMoved = Boolean(revCheck && !revCurrent && expected?.code && revCheck.code === expected.code && revCheck.onto && expected.onto && !expected.onto.startsWith(revCheck.onto)
    && (!revCheck.inputs?.policyDigest || revCheck.inputs.policyDigest === gatesLoaded.digest) && PROJECT_OK.includes(revCheck.verdicts?.project) && revCheck.state === revCheck.verdicts?.project);
  const checkCurrent = !dirtyFix && (revCurrent || Boolean(readiness.ready && readiness.dc) || mainMoved);
  const staleRun = Boolean(!readiness.ready && !revCurrent && recRun && !BLOCKING.has(recRun.state)) && !mainMoved;
  const proofState = (check, verdict) => !check ? (staleRun ? 'stale' : 'missing') : !checkCurrent ? 'stale' : verdict;
  const projVerdict = recCheck?.verdicts?.project;
  const taskSource = revCheck?.verdicts ? revCheck : recCheck;
  // A review of a correction records only the corrected tasks' proofs; the others are read from the ready check of this very code.
  const taskVerdict = n => taskSource?.verdicts?.tasks?.[n] ?? (readiness.ready ? readiness.dc?.verdicts?.tasks?.[n] : null) ?? 'missing';

  const approvals = ledger.filter(e => hv(e, 'kind') === 'approval'), text = includeDirty ? planText(repo, t.name) : planAt(repo, tip, t.name) ?? '';
  const deliveryDue = deliveryReviewDue(repo, t, {ledger, text}), lastRev = standingReviews(ledger).at(-1), revBase = lastRev ? hv(lastRev, 'base') : '';
  const revCovered = Boolean(revBase && commitOf(repo, revBase) && reviewCovers(repo, t.name, revBase));
  const reviewCurrent = ['again', 'accepted'].includes(deliveryDue) && revCovered;
  const findings = findingsOf(readLedger(repo, t.name)), confirm = includeDirty && deliveryDue === 'check' && !snap.dirtyFiles.length && revCovered;
  const acceptedLimit = findings.some(f => ownerAccepted(f) && standingReviews(ledger).some(e => e.number === f.entry));
  const snapshot = {
    ...snap, ratings, taskCount: snap.taskList.length,
    verify: snap.taskList.length === 1 ? (assignmentOf(snap.taskList[0], {actions: snap.taskList[0].actions}).verify || 'command') : 'command',
    sections: [...(plan.intent ? ['intent'] : []), ...(Object.keys(plan.meaning ?? {}).length ? ['plan.meaning'] : []), ...(snap.taskList.length ? ['plan.tasks'] : [])],
    records: {
      intentApproval: approvals.length > 0,
      planReview: planReviewCurrent(repo, t, {ledger, text}),
      planApproval: approvals.some(e => hv(e, 'approved') !== 'intent'),
      ownerApprovalForProtected: Boolean(owner || approvals.some(e => hv(e, 'authority'))),
      deliveryReview: reviewCurrent,
      ownerAccepted: Boolean(owner),
      waiverRequested: waiversOf(ledger).length > 0 || acceptedLimit,
    },
    projectCheck: {status: proofState(recCheck, PROJECT_OK.includes(projVerdict) ? 'passed' : (projVerdict || 'failed'))},
    taskProofs: snap.taskList.map(tk => ({task: tk.n, status: proofState(taskSource, taskVerdict(tk.n))})),
    ownerShown: plannedProofs(plan.tests?.text).items.some(x => x.kind === 'owner'),
    openFindings: findings.filter(f => f.status === 'open'),
    staleProof: Boolean(staleRun || (recCheck && !checkCurrent)), mechanicalFlagged: Boolean(recCheck?.flags?.length),
    policyDigest: gatesLoaded.digest, priorPolicyDigest: recCheck?.inputs?.policyDigest ?? null,
  };
  return {verdict: evaluateMilestones(snapshot, gatesLoaded.config), snapshot, digest: gatesLoaded.digest, readiness, checkCurrent, reviewCurrent, deliveryDue, confirm, mainMoved};
}
