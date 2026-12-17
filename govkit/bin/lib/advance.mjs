// Mechanical gate orchestrator: `govkit advance <name> [--owner "<words>"] [--check]`.
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {CHANGE_PREFIX, HAND, planLedger} from './paths.mjs';
import {git, inCommand, readAt, commitOf, codeId} from './git-store.mjs';
import {evaluateGates, formatGateTrailer, parseGateTrailers} from './gates-core.mjs';
import {loadGatesConfig} from './gates-config.mjs';
import {parsePlan, assignmentOf} from './plan.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {parseLedger} from './records-core.mjs';
import {hv} from './target-core.mjs';
import {targetOf, hasBranch} from './target.mjs';
import {planText, defaultOrHead, baselineOfItems} from './inputs.mjs';
import {readLedger} from './ledger-state.mjs';
import {findingsOf, draftFindings} from './finding.mjs';
import {defaultName, reviewedPlan, hasApproval, approvalCommit, holdOf, planAtRef, planItems, hasAcceptedCompletion} from './plan-state.mjs';
import {checkRatingsHeld, route, loopCommand, draftDir} from './action.mjs';
import {PLAN_APPROVED} from './action-core.mjs';
import {hand, outFor, activeLoopFor} from './hand.mjs';
import {pendingQueue, pathIn} from './loop.mjs';
import {accepted} from './complete.mjs';
import {confirmRows} from './complete-core.mjs';
import {recordedCheck, projectCoverage} from './deliver.mjs';
import {projectInputs} from './verification-inputs.mjs';
import {hashSections} from './section-hash.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';

const DEFAULT_KIT_ROOT = fileURLToPath(new URL('../..', import.meta.url));
const REQ_FILE = /^capabilities\/[^/]+\/requirements\.md$/;
const editsRequirements = (repo, base, tip) => (git(repo, ['diff', '--name-only', `${base}...${tip}`], {soft: true}) ?? '').split('\n').filter(p => REQ_FILE.test(p));
const advanceStatePath = (repo, name) => join(repo, HAND, `advance-${name}.json`);

function readAdvanceState(repo, name) {
  try { return JSON.parse(readFileSync(advanceStatePath(repo, name), 'utf8')); } catch { return null; }
}
function writeAdvanceState(repo, name, state) {
  const p = advanceStatePath(repo, name);
  mkdirSync(join(repo, HAND), {recursive: true});
  writeFileSync(p, JSON.stringify({...state, updatedAt: new Date().toISOString()}, null, 2) + '\n');
}

/** Format a deterministic 1-line gate trace for stdout. */
export function oneLineGateTrace(verdict, digest) {
  const d = digest ? ` [${String(digest).slice(0, 19)}]` : '';
  const parts = (verdict?.gates ?? []).map(g => {
    const tags = [];
    if (g.mode) tags.push(g.mode);
    if (g.isolated) tags.push('isolated');
    if (g.protected) tags.push('protected');
    return `G${g.gate}=${g.status}${tags.length ? `(${tags.join(',')})` : ''}`;
  });
  return `Gates${d}: ${parts.join(' ')}`;
}

function readTrailerHistory(repo, baseTip, tip) {
  const log = git(repo, ['log', '--format=%B%x1e', `${baseTip}..${tip}`], {soft: true}) ?? '';
  const history = [];
  for (const piece of log.split('\x1e')) {
    if (!piece.includes('Govkit-Gate:')) continue;
    try {
      for (const tr of parseGateTrailers(piece)) {
        if (tr.gate === 5 || tr.mode || tr.isolated !== undefined) {
          history.push({executionMode: tr.mode, isolated: tr.isolated});
        }
      }
    } catch { /* ignore non-gate lines */ }
  }
  return history;
}

function commitWithGateTrailers(repo, t, subject, verdict, digest) {
  const trailers = (verdict?.gates ?? []).map(g => formatGateTrailer({
    gate: g.gate,
    status: g.status,
    mode: g.mode,
    isolated: g.isolated,
    digest,
    reason: g.reasons?.[0] ? String(g.reasons[0]).replace(/\s+/g, '_') : undefined,
  }));
  const args = ['interpret-trailers', ...trailers.flatMap(tr => ['--trailer', tr])];
  const msg = execFileSync('git', args, {cwd: repo, input: `${subject}\n\n`, encoding: 'utf8'});
  const tmpMsg = join(repo, HAND, `commit-msg-${t.name}.txt`);
  mkdirSync(join(repo, HAND), {recursive: true});
  writeFileSync(tmpMsg, msg);
  try {
    git(repo, ['commit', '--allow-empty', '-F', tmpMsg]);
  } finally {
    rmSync(tmpMsg, {force: true});
  }
}

function buildAdvanceSnapshot(ctx, {t, plan, text, ledgerEntries, gatesLoaded, owner}) {
  const {repo} = ctx;
  const branch = `${CHANGE_PREFIX}${t.name}`;
  const tip = commitOf(repo, `refs/heads/${branch}`) || commitOf(repo, 'HEAD');
  const def = defaultName(repo);
  const defRef = commitOf(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo);
  const baseTip = (git(repo, ['merge-base', defRef, tip], {soft: true}) ?? '').trim() || defRef;
  const diffFiles = (git(repo, ['diff', '--name-only', '--no-renames', baseTip, tip, '--', '.', `:(exclude)plans/${t.name}`], {soft: true}) ?? '').split('\n').filter(Boolean);
  const dirtyFiles = (git(repo, ['status', '--porcelain', '-z', '-uall', '--no-renames'], {soft: true}) ?? '').split('\0').filter(Boolean)
    .filter(x => !/^\?\? \.govkit\//.test(x)).map(x => x.slice(3)).filter(p => !p.startsWith(`plans/${t.name}/`));
  const taskList = (plan.tasks ?? []).filter(x => x.n !== null);
  const taskWriteFiles = [...new Set(taskList.flatMap(tk => assignmentOf(tk, {actions: tk.actions}).write ?? []).filter(Boolean))];
  const changedFiles = [...new Set([...diffFiles, ...dirtyFiles])];
  const files = [...new Set([...changedFiles, ...taskWriteFiles])];
  const numstat = (git(repo, ['diff', '--numstat', '--no-renames', baseTip, tip, '--', '.', `:(exclude)plans/${t.name}`], {soft: true}) ?? '').split('\n').filter(Boolean);
  const wtNumstat = (git(repo, ['diff', '--numstat', '--no-renames', tip, '--', '.', `:(exclude)plans/${t.name}`], {soft: true}) ?? '').split('\n').filter(Boolean);
  const sumLines = rows => rows.reduce((s, l) => { const [a, d] = l.split('\t'); return s + (Number(a) || 0) + (Number(d) || 0); }, 0);
  const diffLines = sumLines(numstat) + sumLines(wtNumstat);
  const named = taskWriteFiles;
  const unplanned = named.length ? changedFiles.filter(f => !pathIn(f, named)) : [];
  const allowedEdits = [...unplanned.map(file => ({file, withinScope: false, excludedEdit: false})), ...(ctx.gateSnapshot?.allowedEdits ?? [])];
  const rev = [...ledgerEntries].reverse().find(e => hv(e, 'kind') === 'delivery-review');
  const recCheck = rev ? recordedCheck(rev) : null;
  const reviewed = reviewedPlan(repo, t);
  const expected = tip ? projectInputs(repo, {name: t.name, base: reviewed?.commit ?? null, snapshot: codeId(repo, t.name, tip)}) : null;
  const checkCurrent = Boolean(recCheck && expected && projectCoverage(recCheck, {...expected, policyDigest: gatesLoaded.digest}, {allowNone: true}));
  const projVerdict = recCheck?.verdicts?.project;
  const projectStatus = !recCheck ? 'missing' : !checkCurrent ? 'stale' : ['passed', 'none declared'].includes(projVerdict) ? 'passed' : (projVerdict || 'failed');
  const taskProofs = taskList.map(tk => ({
    task: tk.n,
    status: !recCheck ? 'missing' : !checkCurrent ? 'stale' : (recCheck.verdicts?.tasks?.[tk.n] ?? 'missing'),
  }));
  const got = planItems(repo, plan.items, defRef);
  const rows = confirmRows(got.items, plan, baselineOfItems(repo, got.items));
  const allTasksPassed = taskProofs.length > 0 && taskProofs.every(tp => tp.status === 'passed');
  const scenarios = rows.map(r => {
    if (r.by === 'owner') return {id: r.key, proofStatus: 'human-only', task: 1};
    if (r.by !== 'proof' || !recCheck) return {id: r.key, proofStatus: 'missing', task: 1};
    if (!checkCurrent) return {id: r.key, proofStatus: 'stale', task: 1};
    return {id: r.key, proofStatus: allTasksPassed ? 'passed' : (taskProofs.some(tp => tp.status === 'stale') ? 'stale' : 'failed'), task: 1};
  });
  const r = plan.ratings ?? {};
  const ratings = r.present
    ? {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'}
    : {risk: 'high', openness: 'high', reach: 'high'};
  const isChange = isChangeFormat(text);
  const simple = r.present && r.risk?.rating === 'low' && r.openness?.rating === 'low' && r.reach?.rating !== 'high';
  const sections = [
    ...(plan.items.length || plan.intent ? ['intent'] : []),
    ...(simple || Object.keys(plan.meaning ?? {}).length ? ['plan.meaning'] : []),
    ...(taskList.length ? ['plan.tasks'] : []),
    ...(simple || plan.delivery || !isChange ? ['delivery'] : []),
  ];
  const records = {
    changeArtifact: Boolean(text),
    planReview: Boolean(simple || reviewed),
    planApproval: hasApproval(repo, t),
    ownerApprovalForProtected: Boolean(owner || ledgerEntries.some(e => hv(e, 'kind') === 'approval' && hv(e, 'authority'))),
    ownerAccepted: Boolean(owner || hasAcceptedCompletion(repo, t, defRef)),
    waiverRequested: Boolean(ctx.gateSnapshot?.records?.waiverRequested),
    limitRaiseRequested: Boolean(ctx.gateSnapshot?.records?.limitRaiseRequested),
  };
  const snapshot = {
    files,
    fileCount: files.length,
    taskCount: taskList.length,
    diffLines,
    ratings,
    verify: taskList.length === 1 ? (assignmentOf(taskList[0], {actions: taskList[0].actions}).verify || 'command') : 'command',
    capabilityDeltas: [...editsRequirements(repo, baseTip, tip), ...(ctx.gateSnapshot?.capabilityDeltas ?? [])],
    sections,
    records,
    history: readTrailerHistory(repo, baseTip, tip),
    policyDigest: gatesLoaded.digest,
    priorPolicyDigest: recCheck?.inputs?.policyDigest ?? ctx.gateSnapshot?.priorPolicyDigest ?? null,
    reusedProofs: Boolean(recCheck) || Boolean(ctx.gateSnapshot?.reusedProofs),
    allowedEdits,
    projectCheck: {status: projectStatus},
    taskProofs,
    scenarios,
    simple,
    ...(ctx.gateSnapshot ?? {}),
  };
  return {snapshot, tip, defRef, baseTip, recCheck};
}

function checkIntentScope(repo, t, text, ledgerEntries) {
  if (!isChangeFormat(text)) return;
  const currentIntent = hashSections(text).intent;
  const ap = [...ledgerEntries].reverse().find(e => hv(e, 'kind') === 'approval');
  const m = ap ? /^intent:\s*(sha256:[0-9a-f]{64})/m.exec(ap.body ?? '') : null;
  let approvedIntent = m?.[1] ?? null;
  if (!approvedIntent) {
    const ac = approvalCommit(repo, t);
    const approvedText = ac ? planAtRef(repo, ac, t.name) : null;
    if (approvedText && isChangeFormat(approvedText)) approvedIntent = hashSections(approvedText).intent;
  }
  if (approvedIntent && currentIntent && currentIntent !== approvedIntent) {
    throw refuse('intent-scope-changed', 'owner-action', `# Intent changed since approval (${approvedIntent.slice(0, 14)} -> ${currentIntent.slice(0, 14)}); re-approve the revised intent scope before advancing.`, NOTHING_WRITTEN);
  }
}

export const advance = (ctx, nameOrOpts, opts = {}) => inCommand(() => {
  const o = typeof nameOrOpts === 'object' && nameOrOpts !== null ? nameOrOpts : {...opts, name: nameOrOpts};
  return advanceRun(ctx, o);
});

function advanceRun(ctx, opts) {
  const {repo} = ctx;
  const t = targetOf(opts.name, NOTHING_WRITTEN);
  const gatesLoaded = loadGatesConfig(repo, {kitRoot: ctx.kitRoot ?? DEFAULT_KIT_ROOT});
  if (!hasBranch(repo, t.name)) {
    throw refuse('not-open', 'stop', `${t.label} is not an open change (${CHANGE_PREFIX}${t.name} does not exist). Open it first.`, NOTHING_WRITTEN);
  }
  const text = planText(repo, t.name) ?? planAtRef(repo, 'HEAD', t.name) ?? '';
  if (!text) throw refuse('no-plan-file', 'retry-safe', `plans/${t.name}/change.md is missing.`, NOTHING_WRITTEN);
  const plan = parsePlan(text);
  const ledgerText = readLedger(repo, t.name);
  let ledgerEntries = [];
  try { ledgerEntries = parseLedger(ledgerText).entries; } catch { /* empty */ }

  // Non-bypass guards
  const openFinding = [...findingsOf(ledgerText), ...draftFindings(draftDir(repo, t, 'open'))].find(f => f.status === 'open');
  if (openFinding) throw refuse('open-findings', 'stop', `open finding blocks advance: ${openFinding.text}`, NOTHING_WRITTEN);
  checkRatingsHeld(repo, t, NOTHING_WRITTEN);
  const held = holdOf(repo, t);
  if (held?.state === 'held') throw refuse('held', 'stop', `${t.label} is held by the owner (${held.words}); release it with \`govkit hold ${t.name} go --owner "<their words>"\`.`, NOTHING_WRITTEN);
  checkIntentScope(repo, t, text, ledgerEntries);

  const {snapshot} = buildAdvanceSnapshot(ctx, {t, plan, text, ledgerEntries, gatesLoaded, owner: opts.owner});
  const verdict = evaluateGates(snapshot, gatesLoaded.config);
  const trace = oneLineGateTrace(verdict, gatesLoaded.digest);
  const intentHash = isChangeFormat(text) ? hashSections(text).intent : null;
  const priorState = readAdvanceState(repo, t.name);
  const policyChanged = Boolean(priorState?.policyDigest && priorState.policyDigest !== gatesLoaded.digest);
  const intentChanged = Boolean(priorState?.intentHash && intentHash && priorState.intentHash !== intentHash);
  const validPrior = priorState && !policyChanged && !intentChanged ? priorState : null;

  if (opts.check) {
    return {output: `${trace}\n`, check: true, verdict, digest: gatesLoaded.digest, policyChanged};
  }

  // Gate 0 or Gate 2 failures: missing due sections or plan defects
  for (const gNum of [0, 2]) {
    if (verdict.byGate[gNum].status === 'fail') {
      throw refuse('gate-failed', 'retry-safe', `${trace}\nGate ${gNum} (${verdict.byGate[gNum].name}) failed: ${verdict.byGate[gNum].reasons.join(', ')}.`);
    }
  }

  // Gate 3: plan review
  if (verdict.byGate[3].status === 'fail') {
    const out = outFor(ctx, {target: t.label, action: 'plan-review'});
    const existingId = out[0]?.id ?? (validPrior?.action === 'plan-review' && validPrior?.handId && existsSync(join(repo, HAND, validPrior.handId, 'hand.json')) ? validPrior.handId : null);
    if (existingId) {
      writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatched', gate: 3, action: 'plan-review', handId: existingId});
      return {output: `${trace}\nreused existing plan-review hand ${existingId}\n`, verdict, digest: gatesLoaded.digest, handId: existingId, reused: true};
    }
    writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatching', gate: 3, action: 'plan-review', handId: null});
    const h = hand(ctx, {name: t.name, unit: 'plan-review'});
    writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatched', gate: 3, action: 'plan-review', handId: h.id});
    commitWithGateTrailers(repo, t, `advance: dispatch plan-review (${t.label})`, verdict, gatesLoaded.digest);
    return {output: `${trace}\n${h.output}`, verdict, digest: gatesLoaded.digest, handId: h.id};
  }

  // Gate 4: plan approval / protected floor
  if (verdict.byGate[4].status === 'fail') {
    if (!opts.owner) {
      throw refuse('gate-failed', 'owner-action', `${trace}\nGate 4 (${verdict.byGate[4].reasons.join(', ')}) requires owner approval: pass --owner "<their words>".`);
    }
    const r = route(ctx, {action: 'planning', name: t.name, route: PLAN_APPROVED, owner: opts.owner});
    commitWithGateTrailers(repo, t, `advance: gate 4 approved (${t.label})`, verdict, gatesLoaded.digest);
    return {output: `${trace}\n${r.output}`, verdict, digest: gatesLoaded.digest};
  }

  // Gate 5: execution
  const pending = pendingQueue(repo, t.name);
  if (pending.length > 0) {
    const mode = verdict.byGate[5].mode;
    if (mode === 'loop') {
      const active = activeLoopFor(repo, {target: t.label});
      if (active) {
        writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatched', gate: 5, action: 'execute', loopRun: active.run ?? null});
        return {output: `${trace}\nreused active loop for ${t.name}\n`, verdict, digest: gatesLoaded.digest, reused: true};
      }
      writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatching', gate: 5, action: 'execute', handId: null});
      const lr = loopCommand(ctx, {sub: 'start', name: t.name});
      writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatched', gate: 5, action: 'execute', loopRun: t.name});
      commitWithGateTrailers(repo, t, `advance: dispatch loop (${t.label})`, verdict, gatesLoaded.digest);
      return {output: `${trace}\n${lr.output}`, verdict, digest: gatesLoaded.digest};
    }
    if (mode === 'worker') {
      const out = outFor(ctx, {target: t.label, action: 'execute'});
      const existingId = out[0]?.id ?? (validPrior?.action === 'execute' && validPrior?.handId && existsSync(join(repo, HAND, validPrior.handId, 'hand.json')) ? validPrior.handId : null);
      if (existingId) {
        writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatched', gate: 5, action: 'execute', handId: existingId});
        return {output: `${trace}\nreused existing execute hand ${existingId}\n`, verdict, digest: gatesLoaded.digest, handId: existingId, reused: true};
      }
      writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatching', gate: 5, action: 'execute', handId: null});
      const h = hand(ctx, {name: t.name, unit: 'tasks', tasks: String(pending[0].n)});
      writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatched', gate: 5, action: 'execute', handId: h.id});
      commitWithGateTrailers(repo, t, `advance: dispatch task ${pending[0].n} (${t.label})`, verdict, gatesLoaded.digest);
      return {output: `${trace}\n${h.output}`, verdict, digest: gatesLoaded.digest, handId: h.id};
    }
    return {output: `${trace}\nready for in-context execution (task ${pending[0].n})\n`, verdict, digest: gatesLoaded.digest};
  }

  // Gate 6: delivery verification / review
  if (verdict.byGate[6].status === 'fail') {
    const reasons = verdict.byGate[6].reasons;
    const hardVeto = reasons.some(r => r.startsWith('waiver-veto') || r.startsWith('limit-raise-veto') || r.startsWith('excluded-edit-in-allowed-file') || r.endsWith(':failed') || r.endsWith(':failed-proof'));
    if (hardVeto) throw refuse('gate-failed', 'stop', `${trace}\nGate 6 (${verdict.byGate[6].name}) failed: ${reasons.join(', ')}.`);
    const out = outFor(ctx, {target: t.label, action: 'delivery-review'});
    const existingId = out[0]?.id ?? (validPrior?.action === 'delivery-review' && validPrior?.handId && existsSync(join(repo, HAND, validPrior.handId, 'hand.json')) ? validPrior.handId : null);
    if (existingId) {
      writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'dispatched', gate: 6, action: 'delivery-review', handId: existingId});
      return {output: `${trace}\nreused existing delivery-review hand ${existingId}\n`, verdict, digest: gatesLoaded.digest, handId: existingId, reused: true};
    }
    throw refuse('gate-failed', 'retry-safe', `${trace}\nGate 6 (${verdict.byGate[6].name}) failed: ${reasons.join(', ')}.`);
  }

  // Gate 7: completion (auto-merge or owner-accept)
  if (verdict.byGate[7].mode === 'owner-accept' && !opts.owner) {
    throw refuse('gate-failed', 'owner-action', `${trace}\nGate 7 requires owner acceptance: pass --owner "<their words>".`);
  }
  commitWithGateTrailers(repo, t, `advance: gates verified (${t.label})`, verdict, gatesLoaded.digest);
  const done = accepted(ctx, {t, entries: [], dir: draftDir(repo, t, 'open'), started: null, message: `completion: accepted (${t.label})\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: ${t.label}\nGovkit-To: integrated\n`, owner: opts.owner ?? ''});
  writeAdvanceState(repo, t.name, {plan: t.name, policyDigest: gatesLoaded.digest, intentHash, phase: 'completed', gate: 7, action: 'completion', handId: null});
  return {output: `${trace}\n${done.output}`, verdict, digest: gatesLoaded.digest, completed: true};
}
