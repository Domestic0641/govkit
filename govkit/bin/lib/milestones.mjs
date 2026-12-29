// Four-milestone workflow engine: `next`, `start`, and `advance` directly over `change.md` + `ledger.md` + `gates.yaml`.
import {existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {load} from './framework.mjs';
import {renderCard, templateOf} from './render.mjs';
import {parseLedger, appendEntry, newEntry, validateDraft, withoutInstructions, readLedger} from './records.mjs';
import {git, inCommand, commitOf, readsChanged, readAt, planAt} from './git-store.mjs';
import {readConfig, CONFIG_FILE} from './config.mjs';
import {codeGrowth, recordDraftTests, testsThatGoAt} from './change-report.mjs';
import {projectRulesSection, missingProofFiles, scaffoldDeliveryReasons} from './reasons-core.mjs';
import {isKitSource} from './install.mjs';
import {RECORD, isKitBlockUpdate} from './install-core.mjs';
import {hotspotRanking} from './hotspots.mjs';
import {NAME, CHANGE_PREFIX, changeFile, planLedger} from './paths.mjs';
import {readRecord, commitRecords, readResearch, researchIndex} from './store.mjs';
import {parsePlan, checkPlan, deltaProblems, planWarnings} from './plan.mjs';
import {isChangeFormat, plannedProofs} from './change-artifact.mjs';
import {draftEvidenceEntries, standingReviews, fillDeliveryDraft, allowanceToApprove} from './deliver-core.mjs';
import {hashSections} from './section-hash.mjs';
import {section} from './complete-core.mjs';
import {loadGatesConfig, DEFAULT_KIT_ROOT} from './gates-config.mjs';
import {evaluateChange, minimumProblems, planCheckProblems} from './gate-snapshot.mjs';
import {findingsOf, draftFindings, idOf} from './finding.mjs';
import {joinFindings} from './finding-core.mjs';
import {today, sessionOf, primaryTop, defaultOrHead, shortRef, planText, resolveDraftIn, queuedItems, itemLines, firstReady, staleOf, driftOf, approvalBase, deliveredIds, standardsFor, templatePlaceholders} from './inputs.mjs';
import {heldBy, remember} from './session.mjs';
import {targetOf, stageOf, changeFolder, checkout, draftDir, readStart, updateStart, autoStart, sha256, collapse, hv, ensureExcluded, shownPath} from './target.mjs';
import {isIntentYes, setHeader} from './target-core.mjs';
import {orderOf} from './inputs-core.mjs';
import {refuse, Refusal, NOTHING_WRITTEN} from './refusal.mjs';
import {hand as handRaw} from './hand.mjs';
import {fileCorrectedResearch, stopWatcherOf, afterTakeIn, reviewerLine, unfiledPlanReview, latestHandResult, stopOnMovedReview} from './hand-takein.mjs';
import {handCheck, outFor} from './hand-workers.mjs';
import {activeLoopFor, loopLines, readJson, writeJson, takeLock, changeLockPath} from './hand-store.mjs';
import {decideIntent, decideRounds, guardOpen, stepOf, decideOpen, onlyAtExecute, canAcceptAt, hasPendingDirection} from './advance-core.mjs';
import {pendingQueue, loopTasks, loopCommand} from './loop.mjs';
import {accepted, acceptanceReady, recordWaiver} from './complete.mjs';
import {initiateCheck, reviewCovers, rewordedTasks, proveStaleTasks, draftEvidence, deliveryCheckData, reviewBase} from './deliver.mjs';
import {readRun} from './verification-run.mjs';
import {renameSession, sameFolder} from './launch.mjs';
import {branchRatchetFloor} from './level.mjs';
import {trailersOf, verifyApprovalHashes, hasAcceptedCompletion, defaultName, planReviewDue, deliveryReviewDue, sinceReviewLines, reviewedPlan} from './plan-state.mjs';
import {testAnswerProblems} from './plan-state-core.mjs';
import {SLOT, makePlace, checkPlace, checkIntakeCaller} from './place-state.mjs';
import {resolveProfiles} from './models.mjs';
import {exceptionContextOf, findingLinesOf, resultProblem} from './hand-core.mjs';
import {didYouMean} from './suggest.mjs';
import {citedLines} from './research.mjs';
import {followUpsOf} from './follow-up.mjs';
import {citationProblem, evidenceCited, strategyProblems, designProblems,queueReminder, cleanupReminder, shownProblems} from './follow-up-core.mjs';
import {shapeProblems, removalProblems, removalTaskProblems, ruleProblems, lengthProblems, shapeAgreed} from './shape-core.mjs';
import {refactorTestProblems} from './refactor-tests-core.mjs';
import {returnedReview} from './shape.mjs';
import {assessmentNotes, parsePriorities, PRIORITIES_FILE} from './priorities-core.mjs';
export {Refusal, checkIntakeCaller, handCheck, autoStart};
// Counted on the default branch from the last `simplify` merge, else from the commit that added `cleanup`; growth leaves out plans and the kit's files.
function cleanupOf(repo) {
  try {
    const def = defaultOrHead(repo), set = readConfig(repo, def).cleanup; if (!set) return '';
    const log = (...a) => git(repo, ['log', '--first-parent', '--format=%H', ...a]).split('\n').filter(Boolean), has = c => { try { return Boolean(readConfig(repo, c).cleanup); } catch { return false; } };
    let since = log('-1', '--grep=^Govkit-Kind: simplify$', def)[0]; if (!since) for (const c of log(def, '--', CONFIG_FILE)) { if (!has(c)) break; since = c; }
    const changes = log('--grep=^Govkit-Route: accepted$', `${since}..${def}`).length, growth = set.growth && !(changes >= set.changes) ? codeGrowth(repo, {from: since, head: def}) : 0;
    return cleanupReminder(set, {changes, growth}, () => hotspotRanking({repo, skip: Object.keys(JSON.parse(readAt(repo, def, 'govkit/install.json') ?? '{}').files ?? {})}).code.slice(0, 3).map(x => x.path));
  } catch { return ''; }   // a reminder never stops the command that carries it
}
const reminderOf = repo => [queueReminder(followUpsOf(repo), today()), cleanupOf(repo)].filter(Boolean), actionRules = (repo, action) => { try { return projectRulesSection(readConfig(repo, defaultOrHead(repo)).actions?.[action]); } catch { return ''; } };
function directChangeWarnings(repo, kitRoot = DEFAULT_KIT_ROOT) {
  try {
    const def = defaultOrHead(repo), prefixes = [...(loadGatesConfig(repo, {kitRoot}).config.protectedSurfaces?.prefixes ?? []), ...(isKitSource(repo) ? ['govkit/docs/placement.md'] : [])];
    const last = git(repo, ['log', '--first-parent', '-1', '--format=%H', '--grep=^Govkit-Route: accepted$', def], {soft: true})?.trim();
    return (git(repo, ['log', '--first-parent', '--no-merges', '--format=%H', last ? `${last}..${def}` : def], {soft: true}) ?? '').split('\n').filter(Boolean).flatMap(h => {
      if (/^Govkit-/m.test(git(repo, ['log', '-1', '--format=%B', h], {soft: true}) ?? '')) return [];
      const removed = (git(repo, ['diff-tree', '--no-commit-id', '--numstat', '-r', h], {soft: true}) ?? '').split('\n').map(l => l.split('\t')).filter(([, d, f]) => f && Number(d) > 0 && prefixes.some(p => p.endsWith('/') ? f.startsWith(p) : f === p || f.startsWith(`${p}/`))).map(x => x[2]);
      const at = r => ({agents: readAt(repo, r, 'AGENTS.md'), record: readAt(repo, r, RECORD)});
      const kept = removed.filter(f => f !== 'AGENTS.md' || !isKitBlockUpdate(at(`${h}^`), at(h)));
      return kept.length ? [`warning: direct change ${h.slice(0, 9)} removed text from ${kept.join(', ')}; tell the owner. Nothing is blocked.`] : [];
    });
  } catch { return []; }
}
export const hand = (ctx, opts = {}) => handRaw(ctx, {autoStart, ...opts}), plannerTitle = (ctx, t) => (ctx?.repo && sameFolder(ctx.cwd ?? ctx.repo, changeFolder(ctx.repo, t.name)) ? `planning · ${t.name}` : `main · ${t.name}`);
export const renameLine = (ctx, t, {phaseOne = false} = {}) => {
  const title = phaseOne ? `main · ${t.name}` : plannerTitle(ctx, t), ref = ctx?.env?.PASEO_AGENT_ID, retired = phaseOne && ctx.intake?.mode === 'retired' ? ctx.intake.retiredChange : null;
  if (!ctx?.launcher || !ref || (retired && t.name === retired)) return null;
  try { const r = renameSession(ctx.launcher, ref, title, {retiredChange: retired}); return r?.ok && !r.same ? `session: renamed to ${title}` : null; } catch { return null; }
};

export function nameCommand(ctx, {keyword}) {
  const k = collapse(keyword);
  if (!k || !NAME.test(k)) throw refuse('bad-name', 'retry-safe', `"${k}" is not a valid name (lower-case letters, digits and hyphens).`, NOTHING_WRITTEN);
  const title = `main · ${k}`;
  if (!ctx.launcher || ctx.launcher.kind !== 'paseo') return {output: `this host cannot name sessions; would name it ${title}\n`, title};
  const ref = ctx.env?.PASEO_AGENT_ID;
  if (!ref) return {output: `not run inside a session; would name it ${title}\n`, title};
  const retiredChange = ctx.intake?.mode === 'retired' ? ctx.intake.retiredChange : null;
  const r = renameSession(ctx.launcher, ref, title, {retiredChange});
  return {output: r?.ok ? `session: renamed to ${title}\n` : `could not name session (${r?.why ?? 'unknown'})\n`, title};
}
// ---- milestone detection
function currentMilestone(repo, t, stage) {
  if (stage !== 'open') return {stage, milestone: 'intent', next: `govkit advance ${t.name} --check`};
  const last = trailersOf(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, t.label);
  if (hasAcceptedCompletion(repo, t)) return {stage, milestone: 'integrated', next: null};
  const ledger = (() => { try { return parseLedger(readLedger(repo, t.name)).entries; } catch { return []; } })();
  const openF = findingsOf(readLedger(repo, t.name)).filter(f => f.status === 'open');
  if (openF.length) return {stage, milestone: 'findings', openFindings: openF, next: `govkit finding list ${t.name}`};
  const planApproved = ledger.some(e => hv(e, 'kind') === 'approval' && !isIntentYes(e));
  if (!planApproved || !reviewedPlan(repo, t)) return {stage, milestone: 'plan', next: `govkit advance ${t.name}`};
  if (hasPendingDirection(ledger, parsePlan(planText(repo, t.name) ?? '').tasks.map(x => x.n))) return {stage, milestone: 'execute', next: `govkit advance ${t.name}`};
  const dDue = deliveryReviewDue(repo, t, {ledger}), dBase = ['again', 'accepted'].includes(dDue) ? hv(standingReviews(ledger).at(-1) ?? {header: []}, 'base') : '';
  if (canAcceptAt(last, {reviewCurrent: Boolean(dBase && reviewCovers(repo, t.name, dBase)), deliveryDue: dDue})) return {stage, milestone: 'accept', next: `govkit advance ${t.name} --owner "<their words>"`};
  if (['again', 'accepted'].includes(dDue) && last?.action === 'delivery-review' || last?.action === 'execute' && last?.route === 'delivered') return {stage, milestone: 'verify', next: `govkit advance ${t.name}`};
  return {stage, milestone: 'execute', next: `govkit advance ${t.name}`};
}
// Avoid repeating identical non-ask `next`/`advance` output within a session; owner asks always print whole.
const OWNER_ASK_RE = /\b(?:Ask the owner, then:|Say yes to\b|Show the owner\b)|^### (?:Your choice|Decisions for you|Actions that need your yes|If you say yes)\b/m;
const isOwnerAsk = r => OWNER_ASK_RE.test(r?.output ?? '') || (Boolean(r?.check) && ['intent', 'plan approved', 'accepted', 'owner-answer'].includes(r?.transition));
const skipDedup = (ctx, r) => !r?.output || !ctx?.repo || sessionOf(ctx.env ?? {}) === 'unknown' || isOwnerAsk(r);
function dedupOutput(ctx, key, result) {
  if (skipDedup(ctx, result) || (result?.transition && !result?.check)) return result;
  const out = result.output, hash = sha256(out);
  if (heldBy(ctx).outputs?.[key] !== hash) { remember(ctx, 'outputs', key, hash); return result; }
  const dir = join(primaryTop(ctx.repo), '.govkit', 'sessions', 'outputs'), file = join(dir, `${hash.slice(0, 16)}.txt`), tail = out.trimEnd().split('\n').at(-1) ?? '';
  mkdirSync(dir, {recursive: true}); writeFileSync(file, out);
  return {...result, output: `unchanged since last ${key} in this session (${tail}; full output: ${shownPath(ctx, file)})\n`};
}
export const next = (ctx, opts = {}) => inCommand(() => dedupOutput(ctx, opts.name ? `next ${opts.name}` : 'next', nextRun(ctx, opts)));
function nextRun(ctx, {name} = {}) {
  const {repo} = ctx;
  if (name === undefined || name === null) {
    const view = queuedItems(repo, defaultOrHead(repo)), lines = itemLines(view), first = firstReady(view);
    const out = [...(lines.length ? lines : ['no items queued']), ...directChangeWarnings(repo, ctx.kitRoot), ...reminderOf(repo), ...(first ? [`first ready: ${first} (govkit advance ${first})`] : []), 'next: planning (govkit start planning <a name> --request "<what the owner asks>")'];
    return {output: out.join('\n') + '\n'};
  }
  const t = targetOf(name), stage = stageOf(repo, t);
  const state = currentMilestone(repo, t, stage);
  const lines = [`target: ${t.label} (stage: ${stage}, milestone: ${state.milestone})`, ...directChangeWarnings(repo, ctx.kitRoot)];
  const hands = outFor(ctx, {target: t.label});
  if (hands.length) lines.push(...hands.map(h => `hand out: ${h.id} (${h.action}, ${h.state})`));
  const lp = loopLines(ctx, {name: t.name});
  if (lp.length) lines.push(...lp);
  const cs = readRun(repo, t.name);
  if (cs) lines.push(`check ${t.name}: ${cs.state} (run ${cs.id})`);
  if (state.openFindings?.length) lines.push(`open findings: ${state.openFindings.length} (settle before advancing)`);
  lines.push(state.next ? `next: ${state.next}` : `next: integrated for ${t.label}`);
  return {output: lines.join('\n') + '\n', ...state};
}

// ---- items: the queued changes on the records branch
export const items = (...a) => inCommand(() => itemsRun(...a));
function itemsRun(ctx, opts = {}) {
  const {repo} = ctx, capability = opts.capability === undefined ? null : collapse(opts.capability);
  if (capability !== null && !NAME.test(capability)) throw refuse('bad-name', 'retry-safe', `"${capability}" is not a valid capability name.`, NOTHING_WRITTEN);
  const view = queuedItems(repo, defaultOrHead(repo)), lines = itemLines(view, {capability, ready: !!opts.ready, all: !!opts.all});
  return {output: (lines.length ? lines : ['none']).join('\n') + '\n', view};
}

// ---- start
// What the change cites, for the planner to open, with the note when its Evidence has a gap.
function citedSection(repo, text) {
  const plan = parsePlan(text), strategy = plan.intent?.strategy, gap = citationProblem(strategy, researchIndex(repo).map(x => x.n));
  const lines = [...citedLines(repo, [...evidenceCited(strategy), ...plan.research.cited]), ...gap ? [`note: ${gap}`] : []];
  return lines.length ? ['', '## Research this change cites', ...lines] : [];
}
export const start = (...a) => inCommand(() => startRun(...a));
function startRun(ctx, opts = {}) {
  const {repo, kitRoot} = ctx, action = opts.action, t = targetOf(opts.name, NOTHING_WRITTEN);
  const doc = load(kitRoot), ids = doc.actions.map(a => a.id);
  if (action === 'worker') throw refuse('worker-only', 'stop', 'the worker is started by another action, never by this command.', NOTHING_WRITTEN);
  if (!ids.includes(action)) throw refuse('no-such-action', 'retry-safe', `"${action}" is not an action; the actions are ${ids.filter(i => i !== 'worker').join(', ')}${didYouMean(action, ids)}.`, NOTHING_WRITTEN);
  const stage = stageOf(repo, t);
  if (action !== 'planning' && stage !== 'open') throw refuse('not-open', 'stop', `${action} runs on an open change; start planning first: govkit start planning ${t.name}.`, NOTHING_WRITTEN);
  if (stage === 'open') checkout(repo, t, NOTHING_WRITTEN, stage);
  const dir = draftDir(repo, t, stage);
  mkdirSync(dir, {recursive: true});
  ensureExcluded(repo);
  const head = commitOf(repo, 'HEAD');
  const seededDrafts = {};
  const draftKind = action === 'plan-review' ? 'plan-review' : action === 'execute' ? 'evidence' : action === 'delivery-review' ? 'delivery-review' : null;
  if (draftKind) {
    const fname = `plan-ledger.${draftKind}.md`, fpath = join(dir, fname);
    if (!existsSync(fpath)) {
      const content = newEntry(kitRoot, 'plan-ledger', draftKind, {plan: t.name, action, route: 'pending', date: today(), session: sessionOf(ctx.env ?? process.env), base: shortRef(repo, head)}, draftKind === 'delivery-review' ? {holds: {shape: shapeAgreed(planAt(repo, 'HEAD', t.name))}} : {});
      writeFileSync(fpath, content);
      seededDrafts[fname] = {path: fpath, sha256: sha256(content)};
    }
  }
  updateStart(dir, prev => ({...(prev ?? {}), action, target: t.label, stage, head, at: new Date().toISOString(), drafts: {...(prev?.drafts ?? {}), ...seededDrafts}, ...(opts.request ? {request: opts.request} : {})}));
  const artifactPath = stage === 'open' ? join(repo, changeFile(t.name)) : join(dir, 'change.md');
  if (action === 'planning' && stage !== 'open') {
    const rel = takeLock(changeLockPath(repo, `${t.name}.open`), t.label);
    try { readsChanged(); const q = queuedChange(repo, t.name); if (q && !existsSync(artifactPath)) writeFileSync(artifactPath, q.text); } finally { rel(); }
  }
  if (action === 'planning' && opts.request && !existsSync(artifactPath)) {
    const seedIntent = templateOf(kitRoot, 'change', 'intent').replace('- <capability and owner intent>', () => `- ${collapse(opts.request)}`);
    mkdirSync(join(artifactPath, '..'), {recursive: true});
    writeFileSync(artifactPath, `${seedIntent.trimEnd()}\n`);
  }
  const planningView = action === 'planning' ? {view: stage === 'intent' ? 'intent' : 'expanded'} : undefined;
  const text = existsSync(artifactPath) ? readFileSync(artifactPath, 'utf8') : (planText(repo, t.name) ?? '');
  const standards = stage === 'open' && text ? standardsFor(text) : [];
  const card = renderCard(doc, action, kitRoot, {planning: planningView, standards});
  const openF = stage === 'open' ? findingsOf(readLedger(repo, t.name)).filter(f => f.status === 'open') : [];
  const inputs = [
    `# Inputs for ${action}: ${t.label}`,
    `artifact: ${shownPath(ctx, artifactPath)}`,
    ...(opts.request ? ['', '## Request', opts.request] : []),
    ...(actionRules(repo, action) ? ['', actionRules(repo, action)] : []),
    ...(openF.length ? ['', '## Open findings', ...openF.map(f => `- ${idOf(f)}: ${f.text}`)] : []),
    ...(action === 'planning' && text ? citedSection(repo, text) : []),
    ...(text ? ['', '## Current change.md', text.trim()] : []),
  ].join('\n') + '\n';
  const body = card.includes(SLOT) ? card.replace(SLOT, () => inputs) : `${card.trimEnd()}\n\n${inputs}`;
  const named = renameLine(ctx, t, {phaseOne: action === 'planning' && stage === 'intent'});
  const remind = action === 'planning' && stage === 'intent' ? reminderOf(repo).join('\n') : '', out = `${named ? `${named}\n\n` : ''}${body.trimEnd()}${remind ? `\n\n${remind}` : ''}\n\nNext: govkit advance ${t.name}${action === 'planning' ? ' --check' : ''}\n`;
  return {output: out, dir, drafts: [artifactPath]};
}

// ---- advance (single four-milestone transition engine)
function readChangeText(repo, t, stage) {
  if (stage === 'open') return planText(repo, t.name) ?? '';
  const dir = draftDir(repo, t, stage);
  const found = resolveDraftIn(dir);
  if (found) return readFileSync(found.path, 'utf8');
  const p = join(repo, changeFile(t.name));
  return existsSync(p) ? readFileSync(p, 'utf8') : queuedChange(repo, t.name)?.text ?? '';
}

// ---- queued changes (records R1): plans/<id>/change.md and ledger.md on the records branch, Status: wanted
function queuedChange(repo, name) {
  const text = readRecord(repo, changeFile(name));
  return text !== null && parsePlan(text).intent?.status === 'wanted' ? {text, ledger: readRecord(repo, planLedger(name)) ?? ''} : null;
}
// The owner's Intent approval a queued change carries, when it still binds the text (hash-bound, owner's words).
export function queuedYes(queued, text) {
  const last = (() => { try { return parseLedger(queued.ledger).entries; } catch { return []; } })().findLast(e => hv(e, 'kind') === 'approval');
  return !!last && isIntentYes(last) && !!hv(last, 'authority') && verifyApprovalHashes(last, text).ok;
}
// What is wrong with an Intent: its change.md shape and its capability deltas against the requirements at ref.
function intentProblems(repo, text, ref, who = '', skipStrategy = false, open = null) {
  try { hashSections(text); } catch (e) { return [`${who}${e.message}`]; }
  const plan = parsePlan(text);
  return [...deltaProblems(plan.capabilities), ...staleOf(repo, plan, ref).map(x => `Capability deltas, ${x}`), ...(plan.intent?.dependsLoose ?? []).map(d => `Depends on ${d}: give a reason, \`- ${d}: <why it must come first>\`, or remove it`), ...skipStrategy ? [] : strategyProblems(plan.intent?.strategy, plan.ratings?.openness?.rating, researchIndex(repo).map(x => x.n)), ...designProblems(plan.intent?.design, plan.ratings?.openness?.rating, {bound: skipStrategy, open}), ...removalProblems(plan.intent, {bound: skipStrategy, open}), ...refactorTestProblems(plan.intent, {bound: skipStrategy, open}), ...shapeProblems(plan.intent, {open})].map(x => `${who}${x}`);
}
// The rest of an ordered sequence, drafted beside the first as change.<id>.md: checked, then put in Depends on order.
function sequenceOf(repo, t, dir, ref, first) {
  let files = []; try { files = readdirSync(dir).filter(f => /^change\.[^.]+\.md$/.test(f)); } catch { /* no drafts */ }
  const seq = Object.fromEntries(files.map(f => { const id = f.slice(7, -3), text = readFileSync(join(dir, f), 'utf8'); return [id, {id, file: join(dir, f), text, plan: parsePlan(text)}]; }));
  const delivered = deliveredIds(repo, ref), bad = [];
  for (const q of Object.values(seq)) {
    const who = `change.${q.id}.md: `, was = readRecord(repo, changeFile(q.id));
    if (!NAME.test(q.id) || q.id === t.name) { bad.push(`${who}not a name for another change`); continue; }
    if (commitOf(repo, `refs/heads/${CHANGE_PREFIX}${q.id}`) || delivered.includes(q.id) || (was !== null && was !== q.text)) bad.push(`${who}the change ${q.id} already exists`);
    if (!isChangeFormat(q.text) || q.plan.intent?.status !== 'wanted') bad.push(`${who}a queued item is a change.md whose # Intent says "Status: wanted"`);
    bad.push(...intentProblems(repo, q.text, ref, who));
    for (const d of q.plan.intent?.dependsOn ?? []) if (d !== t.name && !(d in seq) && !delivered.includes(d) && !queuedChange(repo, d)) bad.push(`${who}it depends on ${d}, which is neither in the sequence, queued nor delivered`);
  }
  // The first item opens now, so it is ordered with the rest: it cannot wait on an item queued after it.
  const all = {[t.name]: {id: t.name, plan: first}, ...seq}, order = orderOf(all);
  order.forEach((id, i) => { const late = (all[id].plan.intent?.dependsOn ?? []).filter(d => d in all && order.indexOf(d) > i); if (late.length) bad.push(`${id === t.name ? t.name : `change.${id}.md`}: the sequence depends on itself in a cycle (${[id, ...late].join(', ')})`); });
  const before = (first.intent?.dependsOn ?? []).filter(d => d in seq);
  if (before.length && !bad.some(b => b.startsWith(`${t.name}:`))) bad.push(`${t.name}: it opens first, so it cannot depend on ${before.join(', ')}, queued after it`);
  if (bad.length) throw refuse('intent-invalid', 'retry-safe', `${shownProblems(bad)}`, NOTHING_WRITTEN);
  return order.filter(id => id !== t.name).map(id => seq[id]);
}
// One hash-bound approval entry, with the same owner words, in each queued item's ledger: one commit on the records branch.
function recordSequence(ctx, seq, owner, base) {
  const files = seq.flatMap(q => [{path: changeFile(q.id), content: q.text},
    {path: planLedger(q.id), content: appendEntry(`# Plan ledger: ${q.id}\n`, approvalEntry(ctx, targetOf(q.id), {text: q.text, base, owner, route: 'intent approved', approved: 'intent', summary: `intent agreed: ${q.id} (queued)`, sections: INTENT_SECTIONS}))}]);
  const fresh = files.filter(f => readRecord(ctx.repo, f.path) === null);
  if (fresh.length) commitRecords({repo: ctx.repo, files: fresh, message: `intent approved: ${seq.map(q => q.id).join(', ')} queued`});
  for (const q of seq) rmSync(q.file, {force: true});
}
export const INTENT_SECTIONS = h => [`intent: ${h.intent}`, `ratings: ${h.ratings}`];

function appendLedger(repo, t, entryText) {
  const lpath = join(repo, planLedger(t.name));
  mkdirSync(join(lpath, '..'), {recursive: true});
  const prev = existsSync(lpath) ? readFileSync(lpath, 'utf8') : `# Plan ledger: ${t.name}\n`;
  writeFileSync(lpath, appendEntry(prev, entryText));
}

function commitChange(repo, message, paths = ['.']) {
  git(repo, ['add', '-A', '--', ...paths]);
  git(repo, ['commit', '-q', '--allow-empty', '-F', '-'], {input: message});
  readsChanged();
  return commitOf(repo, 'HEAD');
}

// What is wrong with the plan, its capability deltas checked against the default branch, and the profiles' ceiling. A plan the owner is asked about (`asks`) may propose a new execution exception.
function planProblems(ctx, {plan, text, defRef, gatesLoaded, ledgerText, asks}) {
  const {repo, kitRoot = DEFAULT_KIT_ROOT, env = process.env} = ctx;
  const research = readResearch(repo, plan.research.cited).map(x => { let e; try { e = parseLedger(x.text).entries[0]; } catch { /* unreadable */ } return e ? {entry: x.n, kind: hv(e, 'kind')} : null; }).filter(Boolean);
  const bad = checkPlan(plan, {research, placeholders: templatePlaceholders(kitRoot), forAsk: Boolean(asks), format: 'unified-1', gatesConfig: gatesLoaded.config, kitSource: isKitSource(repo), ceiling: exceptionContextOf({ledgerText: asks ? '' : ledgerText, planText: text, slots: resolveProfiles({kitRoot, repo, env})})});
  const ledger = ledgerText ? (() => { try { return parseLedger(ledgerText).entries; } catch { return []; } })() : [], testsDue = ledger.length && !ledger.some(e => hv(e, 'kind') === 'plan-review' || (hv(e, 'kind') === 'approval' && !isIntentYes(e)));
  return [...bad, ...staleOf(repo, plan, defRef, ledgerText ? approvalBase(ledgerText) : null).map(x => `Capability deltas, ${x}`), ...ruleProblems(plan), ...lengthProblems(plan), ...removalTaskProblems(plan), ...(testsDue ? refactorTestProblems(plan.intent) : []), ...testsThatGoAt(repo, plan, defRef)];
}

function reviewFacts(ctx, t, unit, ledger = [], text = '', due = null, dc = null) {
  const {repo, kitRoot = DEFAULT_KIT_ROOT} = ctx, draft = join(draftDir(repo, t, 'open'), `plan-ledger.${unit}.md`), raw = existsSync(draft) ? readFileSync(draft, 'utf8') : null;
  const inDrafts = raw !== null && hv(parseLedger(raw).entries[0] ?? {header: []}, 'summary') !== '';
  const res = inDrafts ? {text: raw} : latestHandResult(repo, `${unit}-`, ledger), h = res && !inDrafts ? readJson(join(dirname(res.path), 'hand.json')) : null;
  const handRev = unit === 'plan-review' ? unfiledPlanReview(repo, t.name, ledger) : null, joined = res ? joinFindings(res.text) : res?.text;
  let stale = {};
  if (res && !inDrafts) {
    const base = h?.head || hv(parseLedger(joined).entries[0], 'base');
    const bad = resultProblem({...h, unit, action: h?.action || unit, plan: h?.plan || t.name}, joined) || (unit === 'delivery-review' && !(base && commitOf(repo, base) && reviewCovers(repo, t.name, base)) ? `code changed since ${base || 'unknown'}` : null);
    if (bad) stale = {stalePath: join(dirname(res.path), 'hand.json'), staleWhy: `unfiled ${unit} ${res.id} is stale (${bad})`};
  }
  if (res && !stale.stalePath) {
    const src = inDrafts ? handRev : (h ? {reviewer: reviewerLine(h), base: h.head || hv(parseLedger(joined).entries[0], 'base'), level: h.level || hv(parseLedger(joined).entries[0], 'level')} : null);
    let tamper = null;
    if (unit === 'plan-review' && inDrafts) {
      if (!handRev) tamper = 'a plan review is done by an independent reviewer: remove the draft and run `govkit advance` again';
      else { const dL = findingLinesOf(parseLedger(joined).entries[0]), hL = handRev.findings, b = dL.find((l, i) => l !== hL[i]) ?? hL[dL.length]; if (dL.length !== hL.length || b) tamper = `this finding is not as the reviewer wrote it: ${b}. Restore it and use \`govkit finding settle\`.`; }
    }
    const headed = src ? setHeader(setHeader(joined, 'reviewer', src.reviewer), 'base', src.base && commitOf(repo, src.base) ? shortRef(repo, src.base) : (src.base || hv(parseLedger(joined).entries[0], 'base'))) : joined;
    const fixed = src && unit === 'plan-review' ? setHeader(headed, 'level', src.level || 'review') : headed;
    const filled = unit === 'delivery-review' ? fillDeliveryDraft(fixed, dc, {inDrafts}) : fixed;
    return {returned: true, draft: inDrafts ? draft : null, hand: inDrafts ? null : dirname(res.path), tamper, ...(unit === 'delivery-review' ? returnedReview(ctx, {repo, name: t.name, text: filled, inDrafts}) : {checked: validateDraft(kitRoot, filled)})};
  }
  return {returned: false, none: unit === 'plan-review' && due === null, confirm: due === 'check', out: outFor(ctx, {target: t.label, action: unit}), ...stale};
}

const indentLines = s => String(s ?? '').trim().split('\n').map(l => l ? `  ${l}` : '').join('\n');
// The owner's (or the all-low auto) approval entry, bound to the hashes of the sections it approves.
export function approvalEntry(ctx, t, {text, base, owner, route, approved, summary, sections, shown, prior}) {
  const {kitRoot = DEFAULT_KIT_ROOT, env = process.env} = ctx, nowIso = new Date().toISOString(), hashes = isChangeFormat(text) ? hashSections(text) : null;
  const entry = newEntry(kitRoot, 'plan-ledger', 'approval', {plan: t.name, action: 'planning', route, date: today(), session: sessionOf(env), base, authority: collapse(owner), approved, checked: nowIso, recorded: nowIso, summary});
  const lines = [`artifact: ${changeFile(t.name)}`, ...(hashes ? sections(hashes) : [])].join('\n'), changed = prior &&isChangeFormat(text) ? (verifyApprovalHashes(prior, text).changed.join(', ') || 'first approval') : 'first approval';
  return section(section(section(withoutInstructions(entry), 'Approved', lines), 'Shown to the owner', indentLines(shown || `Intent: ${changeFile(t.name)} (hash-bound in Approved)`)), 'What changed', changed);
}

// Opens the change's place at Intent agreed: its branch and worktree, holding change.md and its ledger with the approval.
function openIntent(ctx, t, {dir, started, text, ledger}) {
  mkdirSync(dir, {recursive: true});
  const wt = makePlace(ctx, t, {dir, started}).wt, cpath = join(wt, changeFile(t.name));
  mkdirSync(join(cpath, '..'), {recursive: true});
  writeFileSync(cpath, text);
  writeFileSync(join(wt, planLedger(t.name)), ledger);
  commitChange(wt, `planning: intent approved (${t.label})\n\nGovkit-Action: planning\nGovkit-Route: intent approved\nGovkit-Target: ${t.label}\nGovkit-To: planning\n`, [`plans/${t.name}`]);
  return {output: `Intent agreed for ${t.label}.\nworktree: ${wt}\nNext: write # Plan in ${cpath}, then run govkit advance ${t.name} --check\n`, transition: 'intent approved', worktree: wt};
}

// What advance applies, by effect kind (advance-core.mjs decides them); `at` holds the change text and, at Intent, its drafts folder.
const PLAN_SECTIONS = h => [`intent: ${h.intent}`, `ratings: ${h.ratings}`, `plan.meaning: ${h.plan.meaning}`, `plan.exceptions: ${h.plan.exceptions}`, `plan.tasks: ${h.plan.tasks}`];
const intentBase = repo => shortRef(repo, defaultOrHead(repo));
const EFFECT = {
  append: (ctx, t, e) => appendLedger(ctx.repo, t, e.text),
  remove: (ctx, t, e) => rmSync(e.path, {force: true}),
  commit: (ctx, t, e) => { if (!e.ifChanged || git(ctx.repo, ['status', '--porcelain', '--', ...e.paths]).trim()) commitChange(ctx.repo, e.message, e.paths); },
  'take-hand': (ctx, t, e) => {
    const file = join(e.path, 'hand.json'), h = existsSync(file) ? readJson(file) : null;
    if (!h) return {};
    stopWatcherOf(h);
    writeJson(file, {...h, state: 'returned', taken: true, ended: new Date().toISOString()});
    return {output: afterTakeIn(ctx, {file, filed: true})};
  },
  'file-evidence': (ctx, t, e) => {
    if (!existsSync(e.path)) return;
    const evText = withoutInstructions(readFileSync(e.path, 'utf8')).trim();
    if (evText) for (const x of parseLedger(evText).entries) appendLedger(ctx.repo, t, x.raw);
    rmSync(e.path, {force: true});
  },
  'approve-intent': (ctx, t, e, at) => appendLedger(ctx.repo, t, approvalEntry(ctx, t, {text: at.text, base: shortRef(ctx.repo, 'HEAD'), owner: e.owner, route: 'intent approved', approved: 'intent', summary: `intent agreed: ${t.name}`, sections: INTENT_SECTIONS, shown: e.shown, prior: at.prior})),
  'approve-plan': (ctx, t, e, at) => appendLedger(ctx.repo, t, approvalEntry(ctx, t, {text: at.text, base: shortRef(ctx.repo, 'HEAD'), owner: e.owner, route: 'plan approved', approved: 'meaning', summary: `plan approved: ${t.name}`, sections: PLAN_SECTIONS, shown: e.shown, prior: at.prior})),
  'owner-answer': (ctx, t, e) => { const raw = newEntry(ctx.kitRoot ?? DEFAULT_KIT_ROOT, 'plan-ledger', 'owner-answer', {plan: t.name, action: 'planning', route: 'answered', date: today(), session: sessionOf(ctx.env ?? process.env), base: shortRef(ctx.repo, 'HEAD'), authority: collapse(e.owner), summary: `owner answered ${e.cycle} rounds: ${e.entries.join(', ')}`}); appendLedger(ctx.repo, t, withoutInstructions(raw).replace(/(## Rounds answered\n)[\s\S]*?(?=\n## |$)/, `$1${e.entries.map(n => `- entry ${n}`).join('\n')}\n`)); },
  'mark-stale': (_ctx, _t, e) => { const h = readJson(e.path); if (h) writeJson(e.path, {...h, state: 'stale', taken: true, why: e.why}); },
  hand: (ctx, t, e) => { const h = hand(ctx, {name: t.name, unit: e.unit, ...(e.tasks ? {tasks: e.tasks} : {}), ...(e.reopenTask ? {reopenTask: e.reopenTask} : {}), ...(e.findingIds ? {findingIds: e.findingIds} : {}), ...(e.findingTasks ? {findingTasks: e.findingTasks} : {})}); return {output: h.output, handId: h.id}; },
  loop: (ctx, t) => ({output: loopCommand(ctx, {sub: 'start', name: t.name}).output}),
  'scaffold-delivery': (ctx, t, e) => { const file = join(ctx.repo, changeFile(t.name)), next = scaffoldDeliveryReasons(existsSync(file) ? readFileSync(file, 'utf8') : '', e.missing); if (next.added.length) writeFileSync(file, next.text); },
  'deliver-check': (ctx, t) => ({output: initiateCheck(ctx.repo, t, {ctx}).output}),
  accept: (ctx, t, e) => { const dir = draftDir(ctx.repo, t, 'open'), r = accepted(ctx, {t, entries: [], dir, started: readStart(dir) ?? {}, message: e.message, owner: e.owner}); return {output: r.output, merge: r.merge}; },
  // Everything that can refuse opening the place runs before the sequence is written, so a refusal writes nothing.
  'record-sequence': (ctx, t, e, at) => { checkPlace(ctx, t, at.dir); recordSequence(ctx, e.seq, e.owner, intentBase(ctx.repo)); },
  'open-intent': (ctx, t, e, at) => openIntent(ctx, t, {dir: at.dir, started: readStart(at.dir) ?? {}, text: at.text, ledger: !e.owner ? e.ledger
    : appendEntry(e.ledger || `# Plan ledger: ${t.name}\n`, approvalEntry(ctx, t, {text: at.text, base: intentBase(ctx.repo), owner: e.owner, route: 'intent approved', approved: 'intent', summary: `intent agreed: ${t.name}`, sections: INTENT_SECTIONS, shown: e.shown}))}),
};
// A check returns the decision as it is: it has no effects, and none is applied. Otherwise each effect's printed output follows the decision's.
function applied(ctx, t, {result, effects}, opts, at) {
  const {after = '', ...r} = result;
  if (opts.check) return r;
  let output = r.output;
  for (const e of effects) { const x = EFFECT[e.kind](ctx, t, e, at) ?? {}; Object.assign(r, x); output += x.output ?? ''; }
  return {...r, output: output + after};
}
const attempt = fn => { try { return fn(); } catch (e) { if (e instanceof Refusal) return {refusal: e}; throw e; } };

// Milestone 1's facts, read only once the Intent is valid. A sequence that refuses is kept as its refusal, for the decision to throw in order.
function intentFacts(ctx, t, {stage, text, dir, defRef, gatesLoaded}) {
  const {repo} = ctx, plan = parsePlan(text), withPlan = stage === 'meaning' || plan.barePlanHeading || plan.tasks?.length, queued = queuedChange(repo, t.name), binding = !!queued && queuedYes(queued, text), bad = intentProblems(repo, text, defRef, '', binding);
  if (withPlan) bad.push(...planProblems(ctx, {plan, text, defRef, gatesLoaded, ledgerText: ''}).filter(x => !bad.includes(x)));
  if (bad.length) return {text, bad};
  const seq = attempt(() => sequenceOf(repo, t, dir, defRef, plan)), names = parsePriorities(readRecord(repo, PRIORITIES_FILE) ?? '');
  const aNotes = [...assessmentNotes(plan.intent?.strategy, names), ...(Array.isArray(seq) ? seq.flatMap(q => assessmentNotes(q.plan.intent?.strategy, names, `change.${q.id}.md: `)) : [])];
  return {text, plan, bad, warnings: [...(withPlan ? planWarnings(plan, gatesLoaded.config) : []), ...aNotes], done: deliveredIds(repo, defRef), queuedYes: binding, citation: binding ? citationProblem(plan.intent?.strategy, researchIndex(repo).map(x => x.n)) : '', queuedLedger: queued?.ledger,
    drift: queued ? driftOf(repo, plan, approvalBase(queued.ledger), defRef) : [], seq};
}

// Advance: read what the milestone needs, let advance-core.mjs decide, apply its effects unless checking.
export const advance = (ctx, name, opts = {}) => inCommand(() => dedupOutput(ctx, `advance ${name}${opts.check ? ' --check' : ''}`, advanceRun(ctx, name, opts)));
function advanceRun(ctx, name, opts = {}) {
  const {repo, kitRoot = DEFAULT_KIT_ROOT, env = process.env} = ctx, t = targetOf(name, NOTHING_WRITTEN), stage = stageOf(repo, t);
  const def = defaultName(repo), defRef = commitOf(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo), gatesLoaded = loadGatesConfig(repo, {kitRoot});
  // Hand-corrected change research is filed before any check reads the plan (Research relied on); the line goes first in the output.
  const fileNow = () => opts.check ? [] : fileCorrectedResearch(ctx, {repo, plan: t.name}), said = (filed, r) => filed.length ? {...r, output: `filed research: ${filed.map(n => `#${n}`).join(', ')}\n${r.output}`} : r;
  if (stage !== 'open') {
    const rel = opts.check ? null : takeLock(changeLockPath(repo, `${t.name}.open`), t.label);
    try { if (rel) readsChanged(); const filed = fileNow(), text = readChangeText(repo, t, stage), dir = draftDir(repo, t, stage); return said(filed, applied(ctx, t, decideIntent(t, text ? intentFacts(ctx, t, {stage, text, dir, defRef, gatesLoaded}) : {text}, opts), opts, {text, dir})); }
    finally { rel?.(); }
  }
  // A merged change's old branch often has no worktree; with --owner an interrupted clean-up is still completed.
  if (!opts.owner && hasAcceptedCompletion(repo, t)) { onlyAtExecute(opts.unchanged); return {output: `${t.label} is finished: its accepted work is in ${def}.\nnext: integrated for ${t.label}\n`, milestone: 'integrated'}; }
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  stopOnMovedReview(repo, t, ctx);
  if (opts.waive !== undefined) return recordWaiver(ctx, {t, name: opts.waive, owner: opts.owner, check: Boolean(opts.check)});
  const filed = fileNow();
  const branch = `${CHANGE_PREFIX}${t.name}`, tip = commitOf(repo, `refs/heads/${branch}`) ?? commitOf(repo, 'HEAD'), text = readChangeText(repo, t, 'open');
  const plan = parsePlan(text), ledgerText = text ? readLedger(repo, t.name) : '', ledger = (() => { try { return parseLedger(ledgerText).entries; } catch { return []; } })();
  const rounds = text ? decideRounds(t, ledgerText, {...opts, text}) : null;
  if (rounds) return said(filed, applied(ctx, t, rounds, opts, {text}));
  const disposed = guardOpen(t, {text, plan, ledgerText, ledger, draftOpen: text ? draftFindings(draftDir(repo, t, 'open'), /^plan-ledger\.evidence\.md$/).filter(x => x.status === 'open') : [], floor: text && !opts.owner ? branchRatchetFloor(repo, t, changeFile(t.name)) : null}, opts);
  const prior = isChangeFormat(text) ? ledger.findLast(e => hv(e, 'kind') === 'approval') : null, intentChanged = Boolean(prior && verifyApprovalHashes(prior, text).changed.includes('intent'));
  const ev = evaluateChange(ctx, {t, plan, tip, defRef, ledger, owner: opts.owner, includeDirty: true}), last = trailersOf(repo, `refs/heads/${branch}`, t.label);
  const draftPath = join(draftDir(repo, t, 'open'), 'plan-ledger.plan-review.md');
  const prOut = outFor(ctx, {target: t.label, action: 'plan-review'}).length > 0 || Boolean(latestHandResult(repo, 'plan-review-', ledger)) || (existsSync(draftPath) && hv(parseLedger(readFileSync(draftPath, 'utf8')).entries[0] ?? {header: []}, 'summary') !== '');
  const due = text ? planReviewDue(repo, t, {ledger, text}) : null;
  const step = stepOf({text, ledger, last, disposed, ...ev, drafted: draftEvidence(repo, t.name).length > 0, reviewPending: prOut}), f = {verdict: ev.verdict, digest: gatesLoaded.digest, gatesConfig: gatesLoaded.config, plan, def, branch, readiness: ev.readiness, confirm: ev.confirm && !disposed, intentChanged};
  const tooLow = () => minimumProblems(repo, {name: t.name, plan});
  if (step === 'plan' || step === 'plan-review') {
    const open = {intentChanged, openedAt: parsePlan(readAt(repo, (git(repo, ['log', '--reverse', '--format=%H', tip, '--', changeFile(t.name)], {soft: true}) ?? '').split('\n')[0], changeFile(t.name)) ?? '').ratings?.openness?.rating};
    if (intentChanged || opts.intentOnly) f.intentBad = intentProblems(repo, text, defRef, '', false, open);
    if (!opts.intentOnly && !(intentChanged && !plan.barePlanHeading)) f.bad = [...planProblems(ctx, {plan, text, defRef, gatesLoaded, ledgerText, asks: Boolean(opts.owner) || !ev.verdict.allLowUnprotected || intentChanged}), ...designProblems(plan.intent?.design, plan.ratings?.openness?.rating, {open}), ...tooLow()];
    if (plan.barePlanHeading && !f.bad?.length && !f.intentBad?.length) f.bad = planCheckProblems(repo, t.name);
    f.missingProof = plan.barePlanHeading ? missingProofFiles(plan, p => existsSync(join(repo, p))) : [];
  }
  if (step === 'delivery-review') f.ratingProblems = tooLow();
  if (step === 'plan') { if (f.bad) f.bad.push(...testAnswerProblems({ledger, testsText: plan.tests?.text})); f.slots = resolveProfiles({kitRoot, repo, env}); f.sinceReview = sinceReviewLines(repo, t, {ledger, text}); f.newAllowance = isKitSource(repo) && allowanceToApprove(plan.meaning?.['Executive summary'], ledger); }
  if (step === 'accept') f.acceptance = acceptanceReady(ctx, {t, started: readStart(draftDir(repo, t, 'open')) ?? {}, owner: opts.owner, preview: Boolean(opts.check)});
  if (step.endsWith('review')) f.review = reviewFacts(ctx, t, step, ledger, text, step === 'plan-review' ? due : ev.deliveryDue, ev.readiness?.dc ?? null);
  if (step === 'execute') {
    const stamp = {date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD')}, recheck = proveStaleTasks(repo, t.name, {dryRun: Boolean(opts.check), stamp, clock: ctx.clock});
    const pending = pendingQueue(repo, t.name), many = ev.verdict.execution.mode === 'worker' && pending.length >= 2, evidence = join(draftDir(repo, t, 'open'), 'plan-ledger.evidence.md');
    const loop = activeLoopFor(repo, {target: t.label, action: 'execute'}), out = outFor(ctx, {target: t.label, action: 'execute'});
    if (!opts.check && !loop && !out.length) { const unlock = takeLock(join(dirname(evidence), '.start.drafts.lock'), `the drafts of ${t.label}`); try { recordDraftTests(repo, {name: t.name, draftPath: evidence, planText: text}); } finally { unlock(); } }
    let cmd = []; try { cmd = readConfig(repo, defaultOrHead(repo)).check?.command ?? []; } catch { /* none */ }
    const ddata = !pending.length ? deliveryCheckData(repo, {name: t.name, base: reviewBase(repo, t), command: cmd, kitRoot, clock: ctx.clock, worktree: true}) : {reasons: [], missingLoosened: []}, missingLoosened = ddata.missingLoosened ?? [];
    Object.assign(f, {reworded: rewordedTasks(repo, t.name), stamp, recheck, loop, out, pending, loopTaskCount: many ? loopTasks(repo, t.name, {kitRoot: ctx.kitRoot}).length : 0, evidence, disposed, ...(disposed ? {slots: resolveProfiles({kitRoot, repo, env})} : {}), planned: plannedProofs(plan.tests?.text).items, entries: [...ledger, ...draftEvidenceEntries(existsSync(evidence) ? readFileSync(evidence, 'utf8') : '')], deliveryProblems: !pending.length ? [...ddata.reasons, ...tooLow()] : [], missingLoosened, scaffoldAdded: missingLoosened.length ? scaffoldDeliveryReasons(text, missingLoosened).added : []});
  }
  return said(filed, applied(ctx, t, decideOpen(t, step, f, opts), opts, {text, prior}));
}
