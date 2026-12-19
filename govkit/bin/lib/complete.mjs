// Completion on a plan (docs/completion.md): what `start completion` adds to the inputs, the route `accepted` (build the merge
// apart with the requirement changes of the plan's items, move the default branch, then publication and cleanup), and the cost
// lines that start and status show. An item's delivery is derived from the completion entry the merge carries: nothing is
// written to the records branch.
// Every check comes before the first write; after the default branch moves nothing is refused, and the route can be taken
// again to finish.
import {execFileSync, spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {git, inCommand, readsChanged, readAt, branchTip, commitOf, codeId} from './git-store.mjs';
import {parseLedger, appendEntry, newEntry, validateEntry, withoutInstructions} from './records.mjs';
import {NAME, CHANGE_PREFIX, RECORDS_BRANCH, changeFile, planLedger, worktreeDir, itemFile, requirementsFile} from './paths.mjs';
import {resolveArtifactAt, isChangeFormat} from './change-artifact.mjs';
import {hashSections} from './section-hash.mjs';
import {completionShown} from './ask-composer.mjs';
import {parsePlan, scenariosOf, shownFor, follows, FACTORS, phaseOneRatingsOf, pathsIn, pathIn, assignmentOf} from './plan.mjs';
import {evaluateGates, formatGateTrailer, isAllLowUnprotected} from './gates-core.mjs';
import {loadGatesConfig} from './gates-config.mjs';
import {collectGateSnapshot} from './gate-snapshot.mjs';
import {primaryTop, defaultOrHead, worktreeOf, projectItems, itemLines, readItem, deliveredIds, staleOf, itemBlobs, today, sessionOf, shortRef, itemsHoldText, baselineOfItems} from './inputs.mjs';
import {policyOf, noCheckLine, buildMerge, previewMerge, advance, publish, cleanup} from './integrate.mjs';
import {readConfig} from './config.mjs';
import {archiveWorkspaces, archiveNotes, renameSession, ownSession} from './launch.mjs';
import {endHands} from './hand.mjs';
import {forget, retryForget, retained, readRun, wakeupIds} from './verification-run.mjs';
const WAITING = ['starting', 'running', 'uncertain'];
import {planCostLine} from './usage.mjs';
import {refuse} from './refusal.mjs';
import {hv} from './target-core.mjs';
import {droppedRefusal, followsOf, ITEM_YES, DONE_IN_PLACE} from './action-core.mjs';
import {trailersWhere, trailersOf, reviewedPlan, writtenPlan, checkDiverged, itemsMoved, itemsDropped, inPlaceApproval, kitProofOf, limitCoverage, limitsOf, planItems, scenarioRows, acceptedCompletionOf, hasAcceptedCompletion, defaultName} from './plan-state.mjs';
import {checkIntakeCaller} from './place-state.mjs';
import {changesBetween, changed as limitsChanged, changesText, changeLines as limitLines, LIST_PATH} from './text-size.mjs';
import {followUpsOf, countsLine} from './follow-up.mjs';
import {passOfEntries, recordedCheck, inPlaceFiles, changeKinds, timesHistory, clearCheckWakeup, projectCoverage, reviewReadiness, reviewBase} from './deliver.mjs';
import {projectInputs} from './verification-inputs.mjs';
import {readTimes, timesPath, sumTests, totalsLine, pickBaseline, costAgainst, costLines, levelOf, figureOf, recommendMove, moveLine, perFileApplies, permissionOf, named as namesFile} from './test-times.mjs';
import {findingsOf, readLedger} from './finding.mjs';
import {Refusal} from './refusal.mjs';
import {updateStart, readStart, draftDir, changeFolder, collapse} from './target.mjs';
import {collapseWords, stripOwnerAnnotation, firstLine, within, planCostLineFrom, costBlockText, testsLinesFrom, requirementChanges, preflightBlockers, changeLines, deliveredText, deliveredLines, confirmRows, confirmLines, ratingLinesFrom, LABEL, yesOf, yesWhere, section, setHeaderLine, followUpsRaisedBody, deliverySpec, simpleReport, appliedText, completionScenarios, completionReviewLines, testsBlockLines, setIntegrated, completionEntry, reportHeading, endLines, pushLines, simpleReportLines, inPlaceReportLines} from './complete-core.mjs';
export {within, requirementChanges, preflightBlockers, changeLines, deliveredText, deliveredLines, confirmLines, simpleReport, appliedText, completionEntry, reportHeading, endLines} from './complete-core.mjs';

const sha = commitOf;
const DEFAULT_KIT_ROOT = fileURLToPath(new URL('../..', import.meta.url));
const planAt = (repo, ref, name) => resolveArtifactAt((r, path) => readAt(repo, r, path), ref, name);
const short = (repo, c) => git(repo, ['rev-parse', '--short', c], {soft: true})?.trim() || String(c).slice(0, 7);
// The completion record's limit lines: covered changes on the owner's words given at the plan's approval, the rest on the words passed on the route.
// What is left to put to the owner of the limit changes: the lines of `changesText` and, for each the approval names but does not cover, why.
const limitsDue = cover => [changesText({...limitsOf(cover.uncovered), removed: cover.removed}), ...cover.uncovered.filter(x => x.reason !== 'not approved').map(x => `- not covered: ${x.name}: ${x.reason}${x.approvedTo === undefined ? '' : ` (approved to ${x.approvedTo})`}`)].join('\n');
const limitRecord = (cover, words) => cover ? [...limitLines(limitsOf(cover.covered), cover.ownerWords), ...limitLines({...limitsOf(cover.uncovered), removed: cover.removed}, words)] : [];
const BACK = 'Nothing was changed. Merge the default branch into the change and correct it, or take the route blocked.';

function evaluateCompletionGates(ctx, {t, planText, plan, simple, tip, defRef, got, ledger, owner, entries = []}) {
  const {repo} = ctx;
  const gatesLoaded = loadGatesConfig(repo, {kitRoot: ctx.kitRoot ?? DEFAULT_KIT_ROOT});
  const projectConfig = readConfig(repo, defRef);
  const snap = collectGateSnapshot(repo, {name: t.name, plan, tip, defRef, ledgerEntries: ledger, includeDirty: false, extra: ctx.gateSnapshot});
  const {baseTip, changedFiles, files, taskList, diffLines, diffHunks, hasWorker, mixedAuthorship, warmAnchor, usedWarmAnchor, where, capabilityDeltas, allowedEdits} = snap;
  const rev = [...ledger].reverse().find(e => hv(e, 'kind') === 'delivery-review');
  const revCheck = rev ? recordedCheck(rev) : null;
  const reviewed = reviewedPlan(repo, t);
  const written = writtenPlan(repo, t);
  const checkBase = (reviewed || written) ? reviewBase(repo, t) : baseTip;
  const held = readStart(draftDir(repo, t, 'open'))?.deliverCheck ?? null;
  const readiness = tip && checkBase
    ? reviewReadiness(repo, t, {base: checkBase, held, kitRoot: ctx.kitRoot ?? DEFAULT_KIT_ROOT})
    : {ready: false, state: 'none'};
  const recRun = readRun(repo, t.name);
  const expected = tip ? projectInputs(repo, {name: t.name, base: checkBase, snapshot: codeId(repo, t.name, tip)}) : null;
  const revCurrent = Boolean(revCheck && expected && projectCoverage({...revCheck, code: undefined, onto: undefined}, {...expected, policyDigest: gatesLoaded.digest}, {allowNone: true}));
  const recCheck = revCurrent ? revCheck : (readiness.ready && readiness.dc) ? readiness.dc : revCheck;
  const hasStaleRun = Boolean(!readiness.ready && recRun && !WAITING.includes(recRun.state));
  const mainMovedOwnerAccept = Boolean(
    owner
    && revCheck
    && !revCurrent
    && expected?.code
    && revCheck.code === expected.code
    && revCheck.onto
    && expected.onto
    && !expected.onto.startsWith(revCheck.onto)
    && (!revCheck.inputs?.policyDigest || revCheck.inputs.policyDigest === gatesLoaded.digest)
    && ['passed', 'none declared'].includes(revCheck.verdicts?.project)
    && revCheck.state === revCheck.verdicts?.project
  );
  const checkCurrent = revCurrent || Boolean(readiness.ready && readiness.dc) || mainMovedOwnerAccept;
  const isStaleRun = hasStaleRun && !mainMovedOwnerAccept;
  const projVerdict = recCheck?.verdicts?.project;
  const projectStatus = !recCheck ? (isStaleRun ? 'stale' : 'missing') : !checkCurrent ? 'stale' : ['passed', 'none declared'].includes(projVerdict) ? 'passed' : (projVerdict || 'failed');
  const taskSource = revCheck?.verdicts ? revCheck : recCheck;
  const taskProofs = taskList.map(tk => ({
    task: tk.n,
    status: !taskSource ? (isStaleRun ? 'stale' : 'missing') : !checkCurrent ? 'stale' : (taskSource.verdicts?.tasks?.[tk.n] ?? 'missing'),
  }));
  const allTasksPassed = taskProofs.length > 0 && taskProofs.every(tp => tp.status === 'passed');
  const rows = confirmRows(got.items, plan, baselineOfItems(repo, got.items));
  const scenarios = rows.map(r => {
    if (r.by === 'owner') return {id: r.key, proofStatus: 'human-only', task: 1};
    if (r.by !== 'proof' || !recCheck) return {id: r.key, proofStatus: isStaleRun ? 'stale' : 'missing', task: 1};
    if (!checkCurrent) return {id: r.key, proofStatus: 'stale', task: 1};
    return {id: r.key, proofStatus: allTasksPassed ? 'passed' : (taskProofs.some(tp => tp.status === 'stale') ? 'stale' : 'failed'), task: 1};
  });
  const r = plan.ratings ?? {};
  const ratings = r.present
    ? {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'}
    : {risk: 'high', openness: 'high', reach: 'high'};
  const isChange = isChangeFormat(planText);
  const sections = [
    ...(plan.items.length || plan.intent ? ['intent'] : []),
    ...(Object.keys(plan.meaning ?? {}).length ? ['plan.meaning'] : []),
    ...(taskList.length ? ['plan.tasks'] : []),
    ...(plan.delivery || !isChange || Boolean(recCheck) || hasStaleRun ? ['delivery'] : []),
  ];
  const preLimits = (() => { try { return changesBetween((ref, p) => readAt(repo, ref, p), baseTip, tip); } catch { return null; } })();
  // A raise the owner's approval of the plan names exactly (and the merge goes no higher than) is not a request for a second yes.
  const preCover = preLimits && limitsChanged(preLimits) ? limitCoverage(repo, planText, ledger, preLimits) : null;
  const textLimitRaiseRequested = Boolean(ctx.gateSnapshot?.records?.limitRaiseRequested || ctx.gateSnapshot?.records?.textLimitRaiseRequested || ctx.gateSnapshot?.textLimitRaiseRequested || preCover?.needsWords);
  const waiverRequested = Boolean(ctx.gateSnapshot?.records?.waiverRequested || ctx.gateSnapshot?.waiverRequested || ledger.some(e => hv(e, 'kind') === 'waiver' || /^waived:\s*(?!none\b)\S/im.test(e.raw ?? '')));
  const openFindings = [...findingsOf(readLedger(repo, t.name)), ...entries.filter(x => x.d.id === 'plan-ledger').flatMap(x => findingsOf(x.raw, x.d.file))].filter(f => f.status === 'open');
  const staleProof = Boolean(ctx.gateSnapshot?.staleProof || isStaleRun || (recCheck && !checkCurrent));
  const expectedHead = ctx.gateSnapshot?.expectedHead ?? ctx.expectedHead ?? null;
  const actualHead = ctx.gateSnapshot?.actualHead ?? tip;
  const headDrift = Boolean(ctx.gateSnapshot?.headDrift || (expectedHead && actualHead && expectedHead !== actualHead));
  const allLowUnprotected = isAllLowUnprotected({ratings, files, capabilityDeltas}, gatesLoaded.config);
  const records = {
    changeArtifact: true,
    planReview: Boolean(reviewed),
    planApproval: ledger.some(e => hv(e, 'kind') === 'approval'),
    ownerApprovalForProtected: Boolean(owner || ledger.some(e => hv(e, 'kind') === 'approval' && hv(e, 'authority'))),
    ownerAccepted: Boolean(owner),
    waiverRequested,
    limitRaiseRequested: textLimitRaiseRequested,
    textLimitRaiseRequested,
  };
  const verdict = evaluateGates({
    projectConfig,
    files,
    fileCount: files.length,
    taskCount: taskList.length,
    diffLines,
    diffHunks,
    hasWorker,
    mixedAuthorship,
    warmAnchor,
    usedWarmAnchor,
    where,
    mechanicalFlagged: Boolean(recCheck?.flags?.length),
    staleProof,
    expectedHead,
    actualHead,
    headDrift,
    openFindings,
    textLimitRaiseRequested,
    waiverRequested,
    ratings,
    verify: taskList.length === 1 ? (assignmentOf(taskList[0], {actions: taskList[0].actions}).verify || 'command') : 'command',
    capabilityDeltas,
    sections,
    records,
    policyDigest: gatesLoaded.digest,
    priorPolicyDigest: recCheck?.inputs?.policyDigest ?? null,
    reusedProofs: Boolean(recCheck),
    allowedEdits,
    projectCheck: {status: projectStatus},
    taskProofs,
    scenarios,
    ...(ctx.gateSnapshot ?? {}),
  }, gatesLoaded.config);
  return {verdict, digest: gatesLoaded.digest, changedFiles, baseTip, preLimits, preCover, allLowUnprotected, gatesConfig: gatesLoaded.config};
}



// What the tests cost (the owner's texts): the change's recorded check time against its level's figure, the tests and how many it added or removed, a move up when three runs
// in a row ran over, the test files it touched before and now with the net seconds, and the accepted findings the owner's yes allows. `tip`: the change's last commit.
// With no times file recorded for the change (a project that has not opted in) it is no lines at all; with no earlier change's times it says there is no baseline.
export function testsLines(repo, t, tip) {
  const mine = readTimes(tip ? readAt(repo, tip, timesPath(t.name)) : null, '/');
  if (!mine) return [];
  let cfg = null; try { cfg = readConfig(repo, tip ?? 'HEAD'); } catch { /* none */ }
  const level = levelOf(cfg?.times?.level), figure = cfg?.check && cfg.times ? figureOf(level, {target: cfg.check.timeout, startLimit: cfg.times.startLimit}) : null;
  const history = timesHistory(repo, t.name);
  const kinds = tip ? changeKinds(repo, tip, tip) : {added: [], changed: [], removed: []};
  let ledger = ''; try { ledger = readLedger(repo, t.name); } catch { /* none */ }
  return testsLinesFrom({mine, level, figure, history, kinds, ledgerText: ledger, name: t.name, today: today()});
}
export const costBlock = (ctx, t) => costBlockText(planCostLine(ctx, t));


// ---- read-only readiness: what the delivery gate and completion both check, evaluated without writing anything
export function preflight(ctx, {name, check = null}) {
  const {repo} = ctx;
  const def = defaultName(repo), defRef = sha(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo);
  const tip = sha(repo, `refs/heads/${CHANGE_PREFIX}${name}`) ?? commitOf(repo, 'HEAD');
  const plan = parsePlan(tip ? planAt(repo, tip, name)?.text ?? '' : '');
  let es = []; try { es = parseLedger(tip ? readAt(repo, tip, planLedger(name)) ?? '' : '').entries; } catch { /* none */ }
  const reviewed = reviewedPlan(repo, {name, label: `plan ${name}`});
  const expected = tip ? projectInputs(repo, {name, base: reviewed?.commit ?? null, snapshot: codeId(repo, name, tip)}) : null;
  const now = sha(repo, `refs/heads/${def}`);
  const got = planItems(repo, plan.items, defRef);
  const changes = plan.items.length
    ? requirementChanges(got.items, plan.items, c => { try { return readAt(repo, defRef, requirementsFile(c)); } catch { return null; } }, name)
    : [];
  const preview = previewMerge({repo, plan: name});
  return preflightBlockers({name, plan, es, expected, check, now, short: c => short(repo, c), got, changes, preview, def, tip});
}

// A branch that edits a requirements file directly: requirements change only through the items' blocks.
const REQ_FILE = /^capabilities\/[^/]+\.md$/;
const editsRequirements = (repo, base, tip) => (git(repo, ['diff', '--name-only', `${base}...${tip}`], {soft: true}) ?? '').split('\n').filter(p => REQ_FILE.test(p));


// ---- the ratings and any raise since the approval (the plan's rating lines as they are at `ref`, against the plan as it was written)
export function ratingLines(repo, t, ref) {
  const now = parsePlan(planAt(repo, ref, t.name)?.text ?? '').ratings;
  if (!now?.present) return [];
  const w = writtenPlan(repo, t), then = w ? parsePlan(planAt(repo, w.commit, t.name)?.text ?? '').ratings : null;
  return ratingLinesFrom(now, then);
}

// ---- simple work (docs/completion.md): merged on the owner's yes, with a report in place of an ask
// The completion entry of simple work, written by the command from the plan and the ledger (nobody answered here: the yes is the approval's).
function simpleEntry(ctx, t, {yes, where, rows, raised, planText = '', checkedAt = null}) {
  const {repo, kitRoot, env} = ctx;
  const nowIso = new Date().toISOString(), parsed = parsePlan(planText);
  const approvedBody = isChangeFormat(planText)
    ? [`items: ${parsed.items.join(', ')}`, `intent: ${hashSections(planText).intent}`].join('\n')
    : `items: ${parsed.items.join(', ')}`;
  let raw = newEntry(kitRoot, 'plan-ledger', 'completion', {action: 'completion', route: 'accepted', date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD'), plan: t.name, authority: stripOwnerAnnotation(yes),
    checked: checkedAt ?? nowIso, recorded: nowIso,
    summary: `accepted on the owner's yes ${where}: ${t.name}`, outcome: 'accepted'});
  raw = section(raw, 'Approved', approvedBody);
  raw = section(raw, 'Shown to the owner', 'none: simple work merged on the owner\'s earlier yes; nobody was asked at completion.');
  raw = section(raw, 'Scenarios', rows.length ? rows.map(r => `- ${r.key}: accepted on the delivery review: its check judged the scenario shown by evidence`).join('\n') : 'none: the item changes no requirement.');
  raw = section(raw, 'Waived', 'none');
  raw = section(raw, 'Follow-ups raised', followUpsRaisedBody(raised));
  raw = section(raw, 'Not accepted', 'none');
  raw = section(raw, 'Integrated', 'Written by the command when the merge is built.');
  raw = withoutInstructions(raw);
  const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]);
  if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the completion entry of simple work: ${bad[0]}.`, 'Nothing was changed.');
  return raw;
}
// ---- what start completion shows (docs/completion.md)
export function completionBlocks(ctx, t) {
  const {repo} = ctx, L = [], text = planAt(repo, 'HEAD', t.name)?.text ?? '', plan = parsePlan(text), ref = defaultOrHead(repo);
  const got = planItems(repo, plan.items, ref);
  L.push(...completionScenarios(plan, got.items, baselineOfItems(repo, got.items)));
  let entries = [];
  try { entries = parseLedger(readFileSync(join(repo, planLedger(t.name)), 'utf8')).entries; } catch { /* none yet */ }
  L.push('', '## Evidence', '');
  const ev = entries.filter(e => hv(e, 'kind') === 'evidence');
  for (const e of ev) L.push(e.raw.replace(/\n+$/, ''), '');
  if (!ev.length) L.push('none', '');
  L.push(...completionReviewLines(entries));
  const rated = ratingLines(repo, t, 'HEAD');
  if (rated.length) L.push('', '## Ratings and any raise since the approval', '', ...rated.map(l => `- ${l}`));
  L.push('', '## Requirement changes', '');
  const refuses = [...got.notWanted, ...got.stale], tip = sha(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`), base = sha(repo, ref);
  const edits = tip && base ? editsRequirements(repo, base, tip) : [];
  if (edits.length) refuses.push(`the branch edits ${edits.join(', ')} directly`);
  for (const r of requirementChanges(got.items, plan.items, c => readAt(repo, ref, requirementsFile(c)), t.name)) {
    L.push(`### ${r.capability}`, '');
    if (r.problems.length) L.push(...r.problems.map(p => `- cannot be applied: ${p}`));
    else { const l = changeLines(r); L.push(...(l.length ? l.map(x => `- ${x}`) : ['- no change'])); }
    L.push('');
    if (r.problems.length) refuses.push(`the changes to ${r.capability} cannot be applied`);
  }
  L.push(`Items delivered by a yes: ${plan.items.join(', ') || 'none'}`);
  // The kit text limits this change raises, adds or removes (the branch against the commit it was cut from): put to the owner with the acceptance.
  try {
    const cut = tip && base ? git(repo, ['merge-base', base, tip], {soft: true})?.trim() : null, lim = cut ? changesBetween((r, p) => readAt(repo, r, p), cut, tip) : null;
    if (lim && limitsChanged(lim)) {
      const cover = limitCoverage(repo, text, entries, lim);
      L.push('', '## Kit text limits', '', ...(cover.covered.length ? [`Covered by the owner's approval of the plan (their words: "${cover.ownerWords}"), so no second yes is asked for them:`, ...cover.covered.map(x => `- ${x.from === null ? 'added' : 'raised'}: ${x.name}, ${x.from === null ? `a new limit of ${x.to}` : `from ${x.from} to ${x.to}`} bytes (approved to ${x.approvedTo})`), ''] : []));
      if (cover.needsWords) L.push(limitsDue(cover), '', 'Put these to the owner with the acceptance: the route accepted merges them only on the owner\'s words.');
      else L.push('Nothing is left to put to the owner for the limits.');
    }
  } catch (e) { L.push('', '## Kit text limits', '', `${LIST_PATH} cannot be read: ${firstLine(e)}`); }
  if (refuses.length) L.push('', 'The route accepted will refuse:', ...refuses.map(x => `- ${x}`));
  // The policy as it is where the merge will be built: the local default branch, before the merge (what accepted reads).
  const def = defaultName(repo), policy = policyOf(repo, sha(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : ref), remote = git(repo, ['remote', 'get-url', 'origin'], {soft: true}) !== null;
  let check;
  try { const k = readConfig(repo, 'HEAD'), c = k.check; check = c ? `${c.command.join(' ')} (limit ${c.timeout} s)` : noCheckLine(k); } catch (e) { check = `${firstLine(e)}: the route accepted will refuse`; }
  const wt = worktreeOf(repo, `${CHANGE_PREFIX}${t.name}`);
  L.push('', '## Follow-ups this change raised', '');
  const raised = followUpsOf(repo).filter(f => f.seenIn === t.name);
  if (raised.length) L.push(`Follow-ups this change raised: ${countsLine(raised)}`, '');
  for (const f of raised) L.push(`- ${f.id} · ${f.status} · for ${f.for} · ${f.summary}`);
  if (!raised.length) L.push('none');
  L.push('', '## What a yes sets going', '', `- merge ${CHANGE_PREFIX}${t.name} into ${def}, with the requirement changes above and the completion entry`, `- check: ${check}`,
    `- publication: policy ${policy}: ${policy === 'manual' || !remote ? `nothing is pushed${remote ? '' : ' (no remote origin)'}` : `pushes ${def} and ${RECORDS_BRANCH} to origin, and deletes origin's ${CHANGE_PREFIX}${t.name}`}`,
    `- cleanup: the worktree ${wt ?? '(none)'}, the branch ${CHANGE_PREFIX}${t.name}${ctx.launcher ? `, the workspace ${t.name}` : ''}`,
    '', ...testsBlock(repo, t, tip), costBlock(ctx, t));
  return L.join('\n');
}

const testsBlock = (repo, t, tip) => testsBlockLines(testsLines(repo, t, tip));
// Under balanced or always, the merge is published, so it must not be built on a default that origin has moved past.
function upToDate(repo, def, policy) {
  if (!['balanced', 'always'].includes(policy) || git(repo, ['remote', 'get-url', 'origin'], {soft: true}) === null) return;
  try {
    readsChanged();
    execFileSync('git', ['-C', repo, 'fetch', '-q', 'origin', def], {timeout: 60000, env: {...process.env, GIT_TERMINAL_PROMPT: '0'}, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']});
  } catch {
    throw refuse('remote-unreachable', 'owner-action', 'the policy publishes at completion and origin cannot be reached;', 'nothing was changed.');
  }
  const theirs = sha(repo, 'FETCH_HEAD'), mine = sha(repo, `refs/heads/${def}`);
  if (theirs && mine && theirs !== mine && git(repo, ['merge-base', '--is-ancestor', theirs, mine], {soft: true}) === null)
    throw refuse('default-behind', 'owner-action', `origin/${def} has commits the local ${def} does not; bring the local ${def} up to date (git pull --ff-only in ${primaryTop(repo)}), then take the route again.`, 'Nothing was changed.');
}

// ---- the route accepted, first call
export const accepted = (...a) => inCommand(() => acceptedRun(...a));
function acceptedRun(ctx, {t, entries, dir, started, message, report = null, owner = ''}) {
  const {repo} = ctx, branch = `${CHANGE_PREFIX}${t.name}`;
  const tip = sha(repo, `refs/heads/${branch}`);   // one commit for the last-route test and for the merge: the log is asked by this id
  const last = tip ? trailersOf(repo, tip, t.label) : null;
  const found = planAt(repo, tip, t.name), planText = found?.text ?? '', isChange = Boolean(found && isChangeFormat(planText));
  const plan = parsePlan(planText), simple = followsOf(planText)?.path === 'simple';
  const def = defaultName(repo), defRef = sha(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo);
  let simpleLedger = [];
  try { simpleLedger = parseLedger(readAt(repo, tip, planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  const gotPre = planItems(repo, plan.items, defRef);
  const preGate = (!last || last.action !== 'delivery-review' || last.route !== 'passed')
    ? evaluateCompletionGates(ctx, {t, planText, plan, simple, tip, defRef, got: gotPre, ledger: simpleLedger, owner, entries})
    : null;
  const noReviewAllowed = Boolean(preGate && preGate.allLowUnprotected && preGate.verdict.byGate[6].status === 'pass' && preGate.verdict.byGate[6].reviewerMode === 'none' && last?.action === 'execute' && last?.route === 'delivered');
  if ((!last || last.action !== 'delivery-review' || last.route !== 'passed') && !noReviewAllowed)
    throw refuse('not-next', 'stop', `completion follows delivery-review: passed, and the last route on ${branch} is ${last ? `${last.action}: ${last.route}` : 'none'}.`);
  // The owner decides the follow-ups this change raised before the merge (rules/follow-ups.md, "The owner decides, once").
  const offered = followUpsOf(repo).filter(f => f.seenIn === t.name && f.status === 'offered');
  // Simple work is merged on the yes given at the plan: follow-ups it offered are put to the owner at the next ask about what is wanted, and hold nothing.
  if (offered.length && !report && !simple) throw refuse('follow-ups-offered', 'owner-action', `follow-ups this change raised are still offered: ${offered.map(f => f.id).join(', ')}. Ask the owner about them once; for each, run govkit follow-up set <id> open --owner "<their words>" to take it up, or govkit follow-up set <id> dropped --owner "<their words>" to drop it; then take the route again.`, 'Nothing was changed.');
  const dirty = (git(repo, ['status', '--porcelain', '--untracked-files=no']) ?? '').split('\n').filter(Boolean).map(l => l.slice(3));
  if (dirty.length) throw refuse('dirty-worktree', 'stop', `the worktree has uncommitted changes: ${dirty.slice(0, 5).join(', ')}${dirty.length > 5 ? ', …' : ''}; commit them through a route or put them back.`);
  const raisedAll = followUpsOf(repo).filter(f => f.seenIn === t.name);
  let mine = entries.filter(x => x.d.id === 'plan-ledger');
  const openFinding = [...findingsOf(readLedger(repo, t.name)), ...entries.filter(x => x.d.id === 'plan-ledger').flatMap(x => findingsOf(x.raw, x.d.file))].find(f => f.status === 'open');
  if (openFinding) throw refuse('open-findings', 'retry-safe', `open finding: ${openFinding.text}. Nothing was changed.`);
  if (simple) {
    const yes = yesOf(simpleLedger);
    if (!yes) throw refuse('no-yes', 'owner-action', `the ledger holds no approval entry with the owner's words, so no yes is recorded for this work; the owner is to be asked.`, 'Nothing was changed.');
    const got0 = planItems(repo, plan.items, defaultOrHead(repo)).items;
    const rows0 = confirmRows(got0, plan, baselineOfItems(repo, got0));
    mine = [...mine.filter(x => x.d.entry !== 'completion'), {d: {id: 'plan-ledger', entry: 'completion', file: '(written by the command)'}, raw: simpleEntry(ctx, t, {yes, where: yesWhere(simpleLedger), rows: rows0, raised: raisedAll, planText, checkedAt: started?.check?.at ?? null})}];
  }
  checkDiverged(repo, 'Nothing was changed.');
  // The publication policy is read once, at the merge's base: a change that edits it takes effect from the next completion.
  const policy = policyOf(repo, defRef);
  upToDate(repo, def, policy);
  // The items as they are on the records branch, unless the merge is already on the default branch (then a later call finishes).
  const merged = hasAcceptedCompletion(repo, t, defRef);
  const got = gotPre;
  let gateEval = null, g7 = null;
  if (!merged) {
    const preAllLow = preGate?.allLowUnprotected ?? isAllLowUnprotected({ratings: {risk: plan.ratings?.risk?.rating || 'high', openness: plan.ratings?.openness?.rating || 'high', reach: plan.ratings?.reach?.rating || 'high'}, files: pathsIn(plan.tasks.filter(x => x.n !== null))}, loadGatesConfig(repo, {kitRoot: ctx.kitRoot ?? DEFAULT_KIT_ROOT}).config);
    const reviewed = reviewedPlan(repo, t) ?? (preAllLow ? writtenPlan(repo, t) : null);
    const approvedItems = reviewed ? trailersWhere(repo, `refs/heads/${branch}`, '^Govkit-Route: plan approved$', c => c.target === t.label && c.items) : null;
    const itemsAt = approvedItems && git(repo, ['merge-base', '--is-ancestor', reviewed.commit, approvedItems.commit], {soft: true}) !== null ? approvedItems : reviewed;
    const moved = itemsAt ? itemsMoved(repo, itemsAt, plan.items, got.blobs) : 'no review of this plan has passed on its branch';
    const dropped = itemsAt ? itemsDropped(repo, itemsAt, plan.items, got.blobs) : [];
    if (dropped.length) throw droppedRefusal(dropped, 'Take the route blocked: planning settles it with the owner.', 'Nothing was changed.');
    if (moved) throw refuse('plan-moved', 'stop', `${moved}; review the plan again: govkit start plan-review ${t.name}.`, 'Nothing was changed.');
    if (!plan.items.length) throw refuse('plan-invalid', 'stop', `the plan at ${short(repo, tip)} names no item.`, 'Nothing was changed.');
    if (got.notWanted.length) throw refuse('item-not-wanted', 'stop', `${got.notWanted.join('; ')}; a plan delivers only wanted items. Take the route blocked: planning settles it with the owner.`, 'Nothing was changed.');
    if (got.stale.length) throw refuse('item-stale', 'owner-action', `${got.stale.join('; ')}; take the route blocked: planning drafts the item again (govkit draft ${t.name} item <id>) for the owner to approve against the requirements as they are now.`, 'Nothing was changed.');
    gateEval = preGate ?? evaluateCompletionGates(ctx, {t, planText, plan, simple, tip, defRef, got, ledger: simpleLedger, owner, entries});
    g7 = gateEval.verdict.byGate[7];
    const onlyLimit = gateEval.preCover?.needsWords && !collapseWords(owner) && !report;
    if (!report && (g7.reasons.includes('stale-proof-veto') || g7.reasons.includes('head-drift-veto'))) {
      throw refuse('gate-failed', 'retry-safe', `Gate 7 blocked completion: ${g7.reasons.join(', ')}. Nothing was changed.`, 'Nothing was changed.');
    }
    if (!report && !owner && !onlyLimit && (g7.mode !== 'auto-merge' || g7.status !== 'pass')) {
      const reasons = gateEval.verdict.gates.filter(g => g.status === 'fail').flatMap(g => g.reasons);
      throw refuse('gate-failed', 'owner-action', `Gate 7 blocked auto-merge (mode: ${g7.mode}): ${reasons.join(', ') || 'owner acceptance required'}. Nothing was changed.`, 'Nothing was changed.');
    }
    if (!simple && !owner && g7.mode === 'auto-merge' && g7.status === 'pass' && !mine.some(x => x.d.entry === 'completion')) {
      const rows0 = confirmRows(got.items, plan, baselineOfItems(repo, got.items));
      mine = [...mine, {d: {id: 'plan-ledger', entry: 'completion', file: '(written by the command)'}, raw: simpleEntry(ctx, t, {yes: 'auto-merge (Gate 7)', where: 'under Gate 7 auto-merge', rows: rows0, raised: raisedAll, planText, checkedAt: started?.check?.at ?? null})}];
    }
  }
  const buildAskText = () => {
    const reviewedForAsk = reviewedPlan(repo, t);
    const evidenceForAsk = (() => { try { return parseLedger(readAt(repo, tip, planLedger(t.name)) ?? '').entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { return []; } })();
    const diffForAsk = reviewedForAsk?.commit ? (git(repo, ['diff', '--name-only', `${reviewedForAsk.commit}..${tip}`, '--', '.', `:(exclude)plans/${t.name}`], {soft: true}) ?? '').split('\n').filter(Boolean) : [];
    const rowsForAsk = confirmRows(got.items, plan, baselineOfItems(repo, got.items));
    return completionShown(deliverySpec({plan, rows: rowsForAsk, diffFiles: diffForAsk, evidence: evidenceForAsk, deliveryCheck: started?.deliverCheck ?? null, followUps: raisedAll, branch, def, sizes: kitProofOf(repo, plan)?.sizes ?? null}));
  };
  // In the merge's scratch tree: the requirement changes of the plan's items, and the plan's ledger entries with Integrated.
  let limits = null, limitCover = null;   // the kit text limits the merge raises, adds or removes, found in the merged tree, and what the plan's approval covers of them
  const change = ({dir, base}) => {
    // Staleness again, against the default tip actually merged (it may have moved since the check above).
    const stale = plan.items.flatMap(id => { const why = got.items[id] ? staleOf(repo, got.items[id], base) : []; return why.length ? [`the item ${id} is stale: ${why.join('; ')}`] : []; });
    if (stale.length) throw Object.assign(new Error(stale.join('; ')), {govkitCode: 'item-stale'});
    const edits = editsRequirements(repo, base, tip);
    if (edits.length) throw new Error(`the change's branch edits ${edits.join(', ')} directly; requirements change only through the blocks of the plan's items.`);
    const read = c => { try { return readFileSync(join(dir, requirementsFile(c)), 'utf8'); } catch { return null; } };
    const changes = requirementChanges(got.items, plan.items, read, t.name);
    const bad = changes.filter(r => r.problems.length);
    if (bad.length) throw new Error(`the requirement changes cannot be applied: ${bad.map(r => `${r.capability}: ${r.problems.join('; ')}`).join('; ')}`);
    for (const r of changes) {
      if (!changeLines(r).length) continue;
      const path = join(dir, requirementsFile(r.capability));
      mkdirSync(join(path, '..'), {recursive: true});
      writeFileSync(path, r.text);
    }
    const lines = deliveredText(changes);
    // The kit text limits: the default branch's list against the merged result's. A raise, an added line or a removed line needs the owner's words.
    const mergedList = path => { try { return readFileSync(join(dir, path), 'utf8'); } catch { return null; } };
    limits = changesBetween((r, p) => r === 'merged' ? mergedList(p) : readAt(repo, r, p), base, 'merged');
    const limitWords = collapseWords(owner);
    limitCover = limitCoverage(repo, planText, simpleLedger, limits);
    if (limitCover.needsWords && !limitWords && !report)
      throw Object.assign(new Error(`the merge changes the kit's text limits (${LIST_PATH}) and no words of the owner for it were passed on the route.\n${limitsDue(limitCover)}\nPut it to the owner, then take the route again with --owner "<their words>".`), {govkitCode: 'limit-raised'});
    const body = [`- Merged: ${short(repo, tip)} (${branch}) into ${def}`, ...(lines.length ? lines.map(l => `- ${l}`) : ['- Requirements: no change']),
      `- Items delivered: ${plan.items.join(', ')}`, ...limitRecord(limitCover, limitWords).map(l => `- Kit text limit: ${l}`)].join('\n');
    const askText = simple ? '' : buildAskText();
    const approvedText = isChange
      ? [`artifact: ${found.path}`, `delivery: ${hashSections(planText).delivery}`, `items: ${plan.items.join(', ')}`].join('\n')
      : [`artifact: ${found?.path ?? ''}`, `items: ${plan.items.join(', ')}`].filter(Boolean).join('\n');
    const fillCompletionRaw = raw => {
      let out = setIntegrated(raw, body);
      if (simple) return out;
      if (!hv(parseLedger(out).entries[0], 'checked')) out = setHeaderLine(out, 'checked', started?.check?.at ?? new Date().toISOString());
      out = setHeaderLine(out, 'recorded', new Date().toISOString());
      const authVal = hv(parseLedger(out).entries[0], 'authority');
      if (authVal) out = setHeaderLine(out, 'authority', stripOwnerAnnotation(authVal));
      out = section(out, 'Approved', approvedText);
      out = section(out, 'Shown to the owner', askText || 'none');
      out = section(out, 'Follow-ups raised', followUpsRaisedBody(raisedAll));
      return out;
    };
    const lpath = join(dir, planLedger(t.name));
    let ledger = null; try { ledger = readFileSync(lpath, 'utf8'); } catch { /* new */ }
    ledger = ledger ?? `# Plan ledger: ${t.name}\n`;
    for (const x of mine) ledger = appendEntry(ledger, x.d.entry === 'completion' ? fillCompletionRaw(x.raw) : x.raw);
    mkdirSync(join(lpath, '..'), {recursive: true});
    writeFileSync(lpath, ledger);
    return {delivered: {changes, items: plan.items}};
  };
  ctx.beforeMerge?.(); readsChanged();   // a seam for tests: the default branch may move here
  // The project's check is not run again on code a pass covers: the delivery review's (its ledger entry) or an earlier check of this route's (the start record).
  let ledger = []; try { ledger = parseLedger(readAt(repo, tip, planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  const passes = [started?.projectPass, passOfEntries(ledger)].filter(Boolean);
  let hit = null;
  const gateTrailer = g7 ? formatGateTrailer({gate: 7, status: g7.status, mode: g7.mode, digest: gateEval.digest}) : '';
  const mergeMsg = gateTrailer && !message.includes('Govkit-Gate:') ? `${message.replace(/\n*$/, '')}\n${gateTrailer}\n` : message;
  const m = buildMerge({repo, plan: t.name, message: mergeMsg, change, runCheck: true, say: ctx.say, reviewBase: reviewedPlan(repo, t)?.commit ?? null,
    covered: expected => (hit = passes.find(p => projectCoverage(p, expected)) ?? null)});
  if (m.ok && m.check === 'passed' && dir && m.inputs)
    updateStart(dir, cur => ({...cur, projectPass: {code: m.code, onto: m.base, at: "an earlier check of this route", state: 'passed', verdicts: {project: 'passed'}, inputs: {version: m.inputs.version, project: m.inputs.id}}}));
  if (m.ok && m.check === 'covered') m.check = `passed at ${hit.at} on this code; not run again`;
  if (!m.ok) {
    if (m.code === 'item-stale') throw refuse('item-stale', 'owner-action', `${m.detail}; take the route blocked: planning drafts the item again (govkit draft ${t.name} item <id>) for the owner to approve against the requirements as they are now.`, 'Nothing was changed.');
    const detail = Array.isArray(m.detail) ? `the merge conflicts in ${m.detail.join(', ') || '(unknown paths)'}.` : `${String(m.detail ?? '').replace(/\s+$/, '')}`;
    if (['merge-conflict', 'check-failed', 'change-failed'].includes(m.code)) throw refuse(m.code, 'blocked', detail, BACK);
    throw refuse(m.code, 'stop', detail, 'Nothing was changed.');
  }
  if (report) {
    const askText = isChange ? buildAskText() : '';
    const ratings = ratingLines(repo, t, tip), note = [...(simple ? [`simple work: merged on the owner's yes ${yesWhere(simpleLedger)}; nobody is asked`] : []), ...(ratings.length ? ['ratings and any raise since the approval:', ...ratings.map(l => `- ${l}`)] : []), ...(limits && limitsChanged(limits) ? [...(limitCover?.covered.length ? [`kit text limits covered by the owner's approval of the plan (recorded with their words "${limitCover.ownerWords}"):`, ...limitLines(limitsOf(limitCover.covered), limitCover.ownerWords).map(l => `- ${l}`)] : []), ...(limitCover?.needsWords ? [`kit text limits: ${owner ? 'recorded with the owner\'s words' : 'the route will refuse limit-raised until the owner\'s words are passed with --owner'}:`, ...limitsDue(limitCover).split('\n').slice(1)] : [])] : []), ...(offered.length ? [simple ? `offered follow-ups, which do not hold the merge: ${offered.map(f => f.id).join(', ')}` : `offered follow-ups, to be set open or dropped with the owner's words before the route: ${offered.map(f => f.id).join(', ')}`] : []), ...(askText ? ['', askText] : [])];
    if (m.already) return report([`merge: already on ${def}`, ...note]);
    return report([`merge: clean`, `project check: ${m.check}`, ...deliveredLines(m.delivered), ...confirmLines(confirmRows(got.items, plan, baselineOfItems(repo, got.items))), ...note], [`would commit on ${def}: the merge of ${branch}`]);
  }
  if (m.already) return finish(ctx, t, {merge: m.merge, already: true});
  if (m.tip && m.tip !== tip) throw refuse('candidate-moved', 'retry-safe', `${branch} moved from ${short(repo, tip)} to ${short(repo, m.tip)} while the merge was built; check and take the route again.`, 'Nothing was changed.');
  const autoReport = simple || (!owner && g7?.mode === 'auto-merge' && g7?.status === 'pass');
  const said = autoReport ? simpleReport(simpleLedger, {ratings: ratingLines(repo, t, tip), check: m.check, offered, yes: simple ? yesOf(simpleLedger) : 'auto-merge (Gate 7)'}) : null;
  if (said) {
    said.tests = (() => { try { return testsLines(repo, t, tip); } catch { return []; } })();
    said.limits = limits && limitsChanged(limits) ? limitRecord(limitCover ?? limitCoverage(repo, planText, simpleLedger, limits), collapseWords(owner)).map(l => `- ${l}`) : [];
    said.gate = g7 ? `Gate 7: ${g7.mode} (${gateEval.digest.slice(0, 19)})` : null;
    said.diff = gateEval?.changedFiles?.length ? diffLines(repo, gateEval.baseTip, tip, gateEval.changedFiles) : [];
  }
  if (policyOf(repo, m.base) !== policy) throw refuse('default-moved', 'retry-safe', `${def} moved and its publication policy with it; take the route again: the merge is built anew on the new tip.`, 'Nothing was changed.');
  if (sha(repo, `refs/heads/${branch}`) !== tip) throw refuse('candidate-moved', 'retry-safe', `${branch} moved while the merge was built; check and take the route again.`, 'Nothing was changed.');
  const a = advance({repo, base: m.base, merge: m.merge});
  if (!a.ok) {
    if (a.code === 'default-moved') throw refuse('default-moved', 'retry-safe', `${a.detail}; take the route again: the merge is built anew on the new tip.`, 'Nothing was changed.');
    if (a.code === 'primary-dirty') throw refuse('primary-dirty', 'owner-action', `the default branch's checkout ${primaryTop(repo)} has uncommitted changes, so it cannot be moved: ${a.detail}; commit or put them back there, then take the route again.`, 'Nothing was changed.');
    throw refuse(a.code, 'stop', a.detail, 'Nothing was changed.');
  }
  ctx.afterAdvance?.(); readsChanged();   // a seam for tests: a call cut here is finished by the next one
  return finish(ctx, t, {merge: m.merge, how: a.how, check: m.check, delivered: m.delivered, policy, said});
}


// Under the policy always, a route pushes the branches it committed to.
export function publishAlways(repo, branches) {
  if (!branches.length || policyOf(repo, defaultOrHead(repo)) !== 'always') return [];
  return pushLines(publish({repo, policy: 'always', branches}));
}

// The change's worktree, branch, drafts and workspaces removed, from the primary checkout (the caller may stand in the worktree being removed).
// With `force` a worktree holding uncommitted files goes too, and the branch is deleted though unmerged: the withdrawal of a change nothing was committed on.
// The change's folder is made again, empty, and its workspace is left: the planner that is working there can still answer the owner (docs/completion.md).
export function removeChange(ctx, t, {force = false} = {}) {
  const {repo} = ctx, primary = primaryTop(repo), branch = `${CHANGE_PREFIX}${t.name}`, removed = [], kept = [];
  let emptied = null;
  const wt = worktreeOf(repo, branch), wtPath = wt ?? join(primary, worktreeDir(t.name));
  try {
    if (wt && within(process.cwd(), wt)) process.chdir(primary);
    // The workers the change's hand-overs started are closed, and their timed wake-ups removed, while their records are still in the worktree; a failure stops nothing.
    try { const e = endHands(ctx, {name: t.name}); removed.push(...e.ended); kept.push(...e.failed); } catch (e) { kept.push(`the workers of ${t.name} (${firstLine(e)})`); }
    // The check's timed wake-up goes with the change, so that no timer remains for a change that has ended; a failure stops nothing.
    // A check that may still be live keeps its timer and record as evidence for the deferred cleanup retry.
    let liveCheck = false;
    try { const r = readRun(primary, t.name); liveCheck = !!r && ['starting', 'running', 'uncertain'].includes(r.state); } catch { /* no readable check */ }
    if (!liveCheck) try { const w = clearCheckWakeup(repo, {name: t.name, launcher: ctx.launcher, env: ctx.env}); removed.push(...w.removed.map(x => `wake-up ${x} of the check of ${t.name}`)); kept.push(...w.failed.map(f => `wake-up ${f.id} of the check of ${t.name} (${f.why})`)); } catch (e) { kept.push(`the check's wake-up of ${t.name} (${firstLine(e)})`); }
    const cl = cleanup({repo: primary, plan: t.name, force});
    removed.push(...cl.removed); kept.push(...cl.kept.map(k => `${k.what} (${k.why})`));
    // The change's verification run storage goes with it, from the primary checkout; a run still starting, running or uncertain
    // is kept, recorded for the named retry, and nothing of it is removed.
    try {
      const fg = forget(primary, {name: t.name});
      if (fg.removed) removed.push(`the verification run of ${t.name}`);
      else if (fg.why) kept.push(`the verification run of ${t.name} (${fg.why})`);
    } catch (e) { kept.push(`the verification run of ${t.name} (${firstLine(e)})`); }
    if (ctx.launcher) {
      const w = archiveNotes(archiveWorkspaces(ctx.launcher, {repo: primary, paths: [primary, wtPath], title: t.name, leave: [wtPath]}), t.name);
      removed.push(...w.removed); kept.push(...w.kept);
    }
    const drafts = join(wtPath, '.govkit', 'drafts', `plan-${t.name}`);
    if (existsSync(drafts)) { rmSync(drafts, {recursive: true, force: true}); removed.push(drafts); }
    // The folder goes with the worktree; it is made again, empty, so the session working in it still has somewhere to stand.
    if (cl.removed.includes(wtPath) && !existsSync(wtPath)) { mkdirSync(wtPath, {recursive: true}); emptied = wtPath; }
  } catch (e) { kept.push(`${branch} (${firstLine(e)})`); }
  return {removed, kept, primary, emptied};
}

// The deferred cleanup a named next or terminal recovery retries for one ended change: only a retained generation is touched,
// and only after its own stop is proved. It removes the retained timer when the record still carries it, then the run storage.
export function retryCleanup(ctx, t) {
  const {repo} = ctx, primary = primaryTop(repo), name = t.name, removed = [], kept = [];
  try {
    const mark = retained(primary, {name});
    if (!mark) return {removed, kept};
    const rec = readRun(primary, name);
    const blocked = !!rec && ['starting', 'running', 'uncertain'].includes(rec.state);
    if (!blocked && rec && rec.id === mark.id) {
      try {
        const w = clearCheckWakeup(primary, {name, id: rec.id, launcher: ctx.launcher, env: ctx.env});
        removed.push(...w.removed.map(x => `wake-up ${x} of the check of ${name}`));
        kept.push(...w.failed.map(f => `wake-up ${f.id} of the check of ${name} (${f.why})`));
        if (w.failed?.length) return {removed, kept};
        const left = wakeupIds(primary, {name});
        if (left.id === rec.id && left.ids.length) { kept.push(`the check's wake-up of ${name} (this call has no launcher)`); return {removed, kept}; }
      } catch (e) { kept.push(`the check's wake-up of ${name} (${firstLine(e)})`); return {removed, kept}; }
    }
    const fg = retryForget(primary, {name});
    if (fg.removed) removed.push(`the verification run of ${name}`);
    else if (fg.why) kept.push(`the verification run of ${name} (${fg.why})`);
  } catch (e) { kept.push(`the verification run of ${name} (${firstLine(e)})`); }
  return {removed, kept};
}

// Whether session `id` is the planner of change `t`: the command runs in the change's folder, or a planning hand-over of the change records the session.
function isPlannerOf(repo, t, id) {
  const wt = worktreeOf(repo, `${CHANGE_PREFIX}${t.name}`) ?? join(primaryTop(repo), worktreeDir(t.name));
  if (within(process.cwd(), wt)) return true;
  for (const dir of [wt, primaryTop(repo)]) {
    const base = join(dir, '.govkit', 'hand');
    let names = []; try { names = readdirSync(base); } catch { continue; }
    for (const n of names) {
      try { const h = JSON.parse(readFileSync(join(base, n, 'hand.json'), 'utf8')); if (h?.unit === 'planning' && h.plan === t.name && h.ref === id) return true; } catch { /* unreadable record */ }
    }
  }
  return false;
}

// Publication and cleanup: none refuses; each says what it did or left. The finishing call does what an earlier call left.
function finish(ctx, t, info) {
  const {repo} = ctx, primary = primaryTop(repo), def = defaultName(repo), defTip = sha(repo, `refs/heads/${def}`) ?? defaultOrHead(repo), branch = `${CHANGE_PREFIX}${t.name}`;
  const L = [info.already ? `merged: ${short(repo, info.merge)} into ${def} (by an earlier call)` : `merged: ${short(repo, info.merge)} into ${def} (${info.how})`];
  let changed = false;
  if (!info.already) L.push(`project check: ${info.check}`, ...deliveredLines(info.delivered));
  // publication
  try {
    // The policy at the merge's base: given by the call that merged, else read at the merge's first parent.
    const policy = info.policy ?? policyOf(repo, `${info.merge}^1`), branches = [def, ...(sha(repo, `refs/heads/${RECORDS_BRANCH}`) ? [RECORDS_BRANCH] : [])];
    const pub = publish({repo, policy, branches, deleteRemote: [branch]});
    if (pub.deleted.length) changed = true;
    L.push(...pushLines(pub, {def, change: branch, hasRemote: pub.skipped && /manual/.test(pub.skipped) ? git(repo, ['remote', 'get-url', 'origin'], {soft: true}) !== null : false}));
  } catch (e) { L.push(`not pushed: ${firstLine(e)}`); }
  // The cost is worked out first: the running kit (its price list) may live in the worktree that is about to be removed.
  const costed = (() => { try { return planCostLine({...ctx, repo: primary}, t); } catch (e) { return `cost so far: unknown (${firstLine(e)})`; } })();
  // The calling session is renamed `done · <change>` while its folder is still there to name it from; it is not closed.
  // Only the change's planner is renamed: the session runs in the change's folder, or the planner's hand-over names it. A main session that completed simple work keeps its name.
  // Work done in place has no planner: the session that made the edit is a main session, though it closes the work from the change's folder, and keeps its name.
  const own = (() => {
    if (info.inPlace) return null;
    try {
      const id = ownSession(ctx.launcher, ctx.env)?.id ?? null;
      return id && isPlannerOf(repo, t, id) ? id : null;
    } catch { return null; }
  })();
  const {removed, kept, emptied} = removeChange(ctx, t);
  if (removed.length) changed = true;
  L.push(`removed: ${removed.length ? removed.join(', ') : 'nothing'}`, ...kept.map(k => `kept: ${k}`));
  if (own) {
    try { const r = renameSession(ctx.launcher, own, `done · ${t.name}`); if (!r.ok) L.push(`session: not renamed (${r.why ?? 'failed'})`); else if (!r.same) L.push(`session: renamed to done · ${t.name}`); }
    catch (e) { L.push(`session: not renamed (${firstLine(e)})`); }
  }
  if (info.already && !changed) L.push('Nothing was changed: the completion was already finished.');
  // What is now ready, the cost, and the end.
  // Simple work: the report in place of an ask (the yes was given at the plan).
  if (info.said) {
    const s = info.said;
    L.push(...simpleReportLines(s, info.delivered, costed));
    if (s.gate) L.push('', s.gate);
    if (s.diff?.length) L.push('', 'The change:', ...s.diff);
  }
  // Work done in place: the report holds the change itself, what each check showed and the cost.
  if (info.inPlace) {
    const p = info.inPlace;
    L.push(...inPlaceReportLines(p, info.check, costed));
  }
  L.push('', '## Now ready', '');
  try {
    const ready = itemLines(projectItems(primary, defTip), {ready: true});
    L.push(...(ready.length ? ready : ['none']));
  } catch (e) { L.push(`unknown (${firstLine(e)})`); }
  L.push('');
  L.push(costed);
  L.push(`next: integrated for ${t.label}`);
  // Recheck the actual caller after cleanup: the accepted route's checkout and intake mode may no longer apply.
  let intake = null;
  if (own && emptied && ctx.cwd === emptied) {
    try { intake = checkIntakeCaller({...ctx, repo: primary, intake: null}); } catch { /* only give the general location */ }
  }
  L.push('', ...endLines(t, primary, emptied, intake));
  return {output: L.join('\n') + '\n', to: 'integrated', merge: info.merge};
}

// ---- the route done in place (docs/completion.md): simple work marked done in place, closed by the session that made the edit. Its refusals stand in for a
// review: the files are checked against the project's list, the item must hold no requirement text, the recorded look and the project's check
// must pass. Then the edit is recorded on the change's branch with a plan (the item, the ratings, the Path line, the files changed) and an approval of what
// is wanted, merged with a completion entry, published as the policy says, and reported. A refusal or a failing check merges nothing and leaves the edit
// in the change's folder, uncommitted, for a correction or for a planner.
const OFF = (t, wt) => `put the edit back first (in ${wt}: git restore . and remove any new file), then take the mark off, which sends the work to a planner as simple work: govkit level ${t.name} in-place off`;
const lookCommand = check => /^`([^`]+)`/.exec(String(check ?? '').trim())?.[1] ?? null;
const ratingsOfLook = look => FACTORS.map(f => `${LABEL[f]}: ${look[f].rating}: ${look[f].reason || 'the recorded Phase 1 rating'}`);
function inPlacePlan(t, {items, look, check, files}) {
  return ['# Intent', `Items: ${items.join(', ')}`, '', '## Ratings & models', ...ratingsOfLook(look), `Path: in place: ${check}`, '', '# Plan', '', '## Done in place', '',
    'Done by the session the owner talked to, on their yes to what is wanted; no planner, tasks or review. The files changed:', '', ...files.map(f => `- \`${f}\``), ''].join('\n');
}
const diffLines = (repo, a, b, files, max = 120) => {
  const L = (git(repo, ['diff', '--no-color', a, b, '--', ...files], {soft: true}) ?? '').replace(/\n+$/, '').split('\n');
  return (L.length > max ? [...L.slice(0, max), `… (${L.length - max} more lines: git show ${short(repo, b)})`] : L).map(l => `    ${l}`);
};
export const doneInPlace = (...a) => inCommand(() => doneInPlaceRun(...a));
function doneInPlaceRun(ctx, opts, {t, stage}) {
  const {repo, kitRoot, env} = ctx, branch = `${CHANGE_PREFIX}${t.name}`, NOTHING = 'Nothing was changed.';
  const dir = draftDir(repo, t, stage === 'open' ? 'open' : 'meaning'), started = stage === 'meaning' ? readStart(dir) : null, look = phaseOneRatingsOf(started);
  const marked = !!started?.inPlace?.check && !!look && FACTORS.every(f => look[f]?.rating === 'low');
  if (!marked) throw refuse('not-in-place', 'retry-safe', `${DONE_IN_PLACE} is offered only for work marked done in place whose place was made at the owner's yes, and ${t.label} ${stage === 'intent' ? `has no place yet: the owner's yes opens the change for the edit (govkit route planning ${t.name} "intent approved and planning" --owner "<their words>"), and this route closes it once the edit is made` : stage === 'open' ? 'has a plan on its branch' : 'is not marked'}; its routes are those of its card.`, NOTHING);
  const yes = collapse(started.itemYes?.words);
  if (!yes) throw refuse('no-yes', 'owner-action', `the start record of ${t.label} holds no owner's yes to what is wanted; the owner is to be asked.`, NOTHING);
  const wt = changeFolder(repo, t.name), items = started.items ?? [];
  if (!items.length) throw refuse('plan-invalid', 'stop', `${t.label} names no item.`, NOTHING);
  if (itemsHoldText(repo, {items})) throw refuse('in-place-requirement', 'stop', `the item ${items.join(', ')} adds, changes or removes a requirement, so the work is not done in place; ${OFF(t, wt)}.`, NOTHING);
  const base = (git(wt, ['merge-base', 'HEAD', defaultOrHead(repo)], {soft: true}) ?? '').trim() || sha(wt, 'HEAD');
  if (sha(wt, 'HEAD') !== base) throw refuse('not-in-place', 'stop', `${branch} has commits of its own; the edit done in place is left uncommitted in ${wt}, and the route records it.`, NOTHING);
  const cmp = inPlaceFiles(repo, {wt, base, name: t.name});
  if (!cmp.files.length) throw refuse('no-edit', 'retry-safe', `${wt} holds no edit; make it there, then take the route again.`, NOTHING);
  // An edit outside the two files or the list has outgrown the way: it is put back and goes to a planner. The owner is not asked to widen it.
  if (cmp.fails.length) throw refuse('not-in-place', 'stop', `the edit is not one that is done in place: ${cmp.fails.map(f => `${f.file}: ${f.why}`).join('; ')}. The work has outgrown the way: put the edit back first (in ${wt}: git restore . and remove any new file), then take the mark off: govkit level ${t.name} in-place off. That command starts the planner, which takes the work as simple work. Do not ask the owner to widen the edit or to allow the file: tell them the work turned out larger and goes to a planner.`, NOTHING);
  // The items as they are on the records branch.
  const def = defaultName(repo), defRef = sha(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo), got = planItems(repo, items, defRef);
  if (got.notWanted.length) throw refuse('item-not-wanted', 'stop', `${got.notWanted.join('; ')}; a change delivers only wanted items.`, NOTHING);
  checkDiverged(repo, NOTHING);
  const policy = policyOf(repo, defRef);
  upToDate(repo, def, policy);
  // The recorded look or command: a command in backticks at its start is run in the change's folder; any other look is this session's, made before the route.
  const cmd = lookCommand(started.inPlace.check);
  let lookSaid = `${started.inPlace.check}: a look by this session, which takes this route as having made it`;
  if (cmd) {
    readsChanged();
    const r = spawnSync('sh', ['-c', cmd], {cwd: wt, encoding: 'utf8', timeout: 600000, killSignal: 'SIGKILL'});
    readsChanged();
    const outText = `${r.stdout ?? ''}${r.stderr ?? ''}`.replace(/\s+$/, '').split('\n').slice(-15).join('\n');
    if (r.status !== 0) throw refuse('look-failed', 'blocked', `the recorded look, \`${cmd}\`, ${r.error?.code === 'ETIMEDOUT' ? 'did not finish in 600 s' : `ended with exit ${r.status ?? r.signal}`}${outText ? `:\n${outText}` : ''}\nNothing was merged and the edit is left in ${wt}: correct it and take the route again, or ${OFF(t, wt)}.`, NOTHING);
    lookSaid = `\`${cmd}\` passed`;
  }
  if (opts.check) return {output: [`check passed: planning for ${t.label}: ${DONE_IN_PLACE} can be taken.`, `files: ${cmp.files.join(', ')}`, `look: ${lookSaid}`, `would commit on ${branch}: the edit, ${changeFile(t.name)} and ${planLedger(t.name)}; then merge into ${def} after the project's check`].join('\n') + '\n', check: true};
  // The edit, the plan and the approval of what is wanted, committed on the change's branch.
  const plan = inPlacePlan(t, {items, look, check: started.inPlace.check, files: cmp.files}), planPath = join(wt, changeFile(t.name)), ledgerPath = join(wt, planLedger(t.name));
  const undo = () => { git(wt, ['reset', '-q', '--mixed', base], {soft: true}); rmSync(join(wt, 'plans', t.name), {recursive: true, force: true}); readsChanged(); };
  let tip;
  try {
    mkdirSync(join(planPath, '..'), {recursive: true});
    writeFileSync(planPath, plan);
    const approval = inPlaceApproval({...ctx, repo: wt}, {t, text: plan, started, words: yes});
    const bad = validateEntry(kitRoot, parseLedger(approval).entries[0]);
    if (bad.length) throw refuse('draft-invalid', 'stop', `the approval entry of work done in place: ${bad[0]}.`, NOTHING);
    writeFileSync(ledgerPath, appendEntry(`# Plan ledger: ${t.name}\n`, approval));
    git(wt, ['add', '-A', '--', ...cmp.files, `plans/${t.name}`]);
    git(wt, ['commit', '-q', '-F', '-'], {input: `planning: ${DONE_IN_PLACE} (${t.label})\n\nGovkit-Action: planning\nGovkit-Route: ${DONE_IN_PLACE}\nGovkit-Target: ${t.label}\nGovkit-To: completion\nGovkit-Session: ${sessionOf(env)}\n`});
    readsChanged();
    tip = sha(repo, `refs/heads/${branch}`);
  } catch (e) { undo(); if (e instanceof Refusal) throw e; throw refuse('commit-failed', 'stop', `the commit on ${branch} failed: ${firstLine(e)}.`, `${NOTHING} The edit is left in ${wt}.`); }
  const nowIso = new Date().toISOString();
  let raw = newEntry(kitRoot, 'plan-ledger', 'completion', {action: 'completion', route: 'accepted', date: today(), session: sessionOf(env), base: short(repo, tip), plan: t.name, authority: stripOwnerAnnotation(yes),
    checked: started.itemYes?.at ?? nowIso, recorded: nowIso,
    summary: `accepted, done in place on the owner's yes to what is wanted: ${t.name}`, outcome: 'accepted'});
  raw = section(raw, 'Approved', [`items: ${items.join(', ')}`, `artifact: ${changeFile(t.name)}`, `intent: ${hashSections(plan).intent}`].join('\n'));
  raw = section(raw, 'Shown to the owner', 'none: done in place on the owner\'s yes to what is wanted; nobody was asked at completion.');
  raw = section(raw, 'Scenarios', 'not applicable: done in place; the item changes no requirement.');
  raw = section(raw, 'Waived', 'none');
  raw = section(raw, 'Follow-ups raised', 'none');
  raw = section(raw, 'Not accepted', 'none');
  raw = section(raw, 'Integrated', 'Written by the command when the merge is built.');
  raw = withoutInstructions(raw);
  { const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]); if (bad.length) { undo(); throw refuse('draft-invalid', 'stop', `the completion entry of work done in place: ${bad[0]}.`, `${NOTHING} The edit is left in ${wt}.`); } }
  const message = `completion: accepted (${t.label})\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: ${t.label}\nGovkit-To: integrated\nGovkit-Session: ${sessionOf(env)}\n`;
  // The project's check runs on the merge after this entry is written, and a check that fails merges nothing: so a merged entry holds its pass. The settings it is read from are the default branch's, which the edit may not change.
  let projectSaid; try { const k = readConfig(repo, base); projectSaid = k.check ? `passed (${k.check.command.join(' ')}), run on the merge` : noCheckLine(k); } catch (e) { projectSaid = `unknown (${firstLine(e)})`; }
  const change = ({dir: tree}) => {
    const edits = editsRequirements(repo, base, tip);
    if (edits.length) throw new Error(`the change's branch edits ${edits.join(', ')} directly.`);
    const body = [`- Merged: ${short(repo, tip)} (${branch}) into ${def}`, `- Done in place: ${cmp.files.join(', ')}`, `- The look: ${lookSaid}`, `- The kit's check of the files against the list: passed`, `- The project's check: ${projectSaid}`, '- Requirements: no change', `- Items delivered: ${items.join(', ')}`].join('\n');
    const lpath = join(tree, planLedger(t.name));
    writeFileSync(lpath, appendEntry(readFileSync(lpath, 'utf8'), setIntegrated(raw, body)));
    return {delivered: {changes: [], items}};
  };
  ctx.beforeMerge?.(); readsChanged();
  const m = buildMerge({repo, plan: t.name, message, change, runCheck: true, say: ctx.say});
  if (!m.ok) {
    undo();
    const detail = Array.isArray(m.detail) ? `the merge conflicts in ${m.detail.join(', ') || '(unknown paths)'}.` : `${String(m.detail ?? '').replace(/\s+$/, '')}`;
    throw refuse(m.code, m.code === 'check-failed' ? 'blocked' : 'stop', detail, `Nothing was merged; the edit is left in ${wt}, uncommitted: correct it and take the route again, or ${OFF(t, wt)}.`);
  }
  const a = advance({repo, base: m.base, merge: m.merge});
  if (!a.ok) { undo(); throw refuse(a.code, a.code === 'default-moved' ? 'retry-safe' : 'stop', a.detail, `Nothing was merged; the edit is left in ${wt}: take the route again.`); }
  return finish(ctx, t, {merge: m.merge, how: a.how, check: m.check, delivered: m.delivered, policy, inPlace: {yes, files: cmp.files, look: lookSaid, diff: diffLines(repo, base, tip, cmp.files)}});
}

// ---- completion already accepted on the default branch
export function finishedCompletion(ctx, t) {
  const c = acceptedCompletionOf(ctx.repo, t);
  return c ? finish(ctx, t, {merge: c.commit, already: true}) : null;
}
