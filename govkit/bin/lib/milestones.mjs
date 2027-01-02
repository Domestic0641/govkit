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
import {parsePlan, deltaProblems, decisionLines} from './plan.mjs';
import {checkPlan, planWarnings} from './plan-check-core.mjs';
import {isChangeFormat, plannedProofs} from './change-artifact.mjs';
import {draftEvidenceEntries, fillDeliveryDraft, allowanceToApprove} from './deliver-core.mjs';
import {hashSections} from './section-hash.mjs';
import {section} from './complete-core.mjs';
import {loadGatesConfig, DEFAULT_KIT_ROOT} from './gates-config.mjs';
import {readChangeState, planCheckProblems} from './gate-snapshot.mjs';
import {findingsOf, draftFindings, idOf} from './finding.mjs';
import {joinFindings} from './finding-core.mjs';
import {today, sessionOf, primaryTop, defaultOrHead, shortRef, planText, resolveDraftIn, queuedItems, itemLines, firstReady, staleOf, driftOf, approvalBase, deliveredIds, standardsFor, templatePlaceholders} from './inputs.mjs';
import {heldBy, remember} from './session.mjs';
import {targetOf, stageOf, changeFolder, checkout, draftDir, readStart, updateStart, autoStart, sha256, collapse, hv, ensureExcluded, shownPath} from './target.mjs';
import {isIntentYes} from './target-core.mjs';
import {orderOf} from './inputs-core.mjs';
import {refuse, Refusal, NOTHING_WRITTEN} from './refusal.mjs';
import {hand as handRaw} from './hand.mjs';
import {fileCorrectedResearch, stopWatcherOf, afterTakeIn, reviewerLine, unfiledPlanReview, latestHandResult, stopOnMovedReview} from './hand-takein.mjs';
import {handCheck, outFor} from './hand-workers.mjs';
import {activeLoopFor, loopLines, readJson, writeJson, takeLock, changeLockPath} from './hand-store.mjs';
import {decideIntent, decideRounds, guardOpen, decideOpen, onlyAtExecute, planNeedsOwner, reviewTamperOf, reviewDraftTextOf, reviewStaleReason, validateSequenceOrder} from './advance-core.mjs';
import {pendingQueue, loopTasks, loopCommand} from './loop.mjs';
import {accepted, acceptanceReady, recordWaiver} from './complete.mjs';
import {initiateCheck, reviewCovers, rewordedTasks, proveStaleTasks, deliveryCheckData, reviewBase} from './deliver.mjs';
import {readRun} from './verification-run.mjs';
import {renameSession, sameFolder} from './launch.mjs';
import {branchRatchetFloor} from './level.mjs';
import {verifyApprovalHashes, hasAcceptedCompletion, defaultName, planReviewDue, sinceReviewLines} from './plan-state.mjs';
import {testAnswerProblems, testAnswersDue, isRealOwner} from './plan-state-core.mjs';
import {SLOT, makePlace, checkPlace, checkIntakeCaller} from './place-state.mjs';
import {resolveProfiles} from './models.mjs';
import {exceptionContextOf, resultProblem} from './hand-core.mjs';
import {didYouMean} from './suggest.mjs';
import {citedLines} from './research.mjs';
import {followUpsOf} from './follow-up.mjs';
import {citationProblem, evidenceCited, strategyProblems, designProblems, queueReminder, cleanupReminder} from './follow-up-core.mjs';
import {shapeProblems, removalProblems, removalTaskProblems, ruleProblems, lengthProblems, shapeAgreed} from './shape-core.mjs';
import {refactorTestProblems, parseTestsThatGo, approvedGroups, shownGroupLine} from './refactor-tests-core.mjs';
import {returnedReview} from './shape.mjs';
import {assessmentNotes, parsePriorities, PRIORITIES_FILE} from './priorities-core.mjs';
export {Refusal, checkIntakeCaller, handCheck};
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
      const msg = git(repo, ['log', '-1', '--format=%B', h], {soft: true}) ?? '';
      if (/^Govkit-/m.test(msg) || msg.startsWith('govkit: update the kit from ')) return [];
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
  const t = targetOf(name), st = readChangeState(ctx, t), d = st.decision, openFindings = st.openFindings ?? [];
  const state = {stage: st.stage, milestone: d.milestone, step: d.step, action: d.action, next: d.next, ...(openFindings.length ? {openFindings} : {})};
  const lines = [`target: ${t.label} (stage: ${st.stage}, milestone: ${d.milestone})`, ...directChangeWarnings(repo, ctx.kitRoot)];
  lines.push(...outFor(ctx, {target: t.label}).map(h => `hand out: ${h.id} (${h.action}, ${h.state})`), ...loopLines(ctx, {name: t.name}));
  const cs = readRun(repo, t.name);
  if (cs) lines.push(`check ${t.name}: ${cs.state} (run ${cs.id})`);
  if (openFindings.length) lines.push(`open findings: ${openFindings.length} (settle before advancing)`);
  lines.push(d.next ? `next: ${d.next}` : `next: integrated for ${t.label}`);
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
const START_DRAFT_KIND = {'plan-review': 'plan-review', execute: 'evidence', 'delivery-review': 'delivery-review'};
function seedStartDraft(ctx, t, {action, dir, head}) {
  const draftKind = START_DRAFT_KIND[action], fname = draftKind ? `plan-ledger.${draftKind}.md` : '', fpath = draftKind ? join(dir, fname) : '';
  if (!draftKind || existsSync(fpath)) return {};
  const holds = draftKind === 'delivery-review' ? {holds: {shape: shapeAgreed(planAt(ctx.repo, 'HEAD', t.name))}} : {};
  const content = newEntry(ctx.kitRoot, 'plan-ledger', draftKind, {plan: t.name, action, route: 'pending', date: today(), session: sessionOf(ctx.env ?? process.env), base: shortRef(ctx.repo, head)}, holds);
  writeFileSync(fpath, content); return {[fname]: {path: fpath, sha256: sha256(content)}};
}
function ensureStartArtifact(repo, kitRoot, t, {action, stage, artifactPath, request}) {
  if (action !== 'planning') return;
  if (stage !== 'open') { const rel = takeLock(changeLockPath(repo, `${t.name}.open`), t.label); try { readsChanged(); const q = queuedChange(repo, t.name); if (q && !existsSync(artifactPath)) writeFileSync(artifactPath, q.text); } finally { rel(); } }
  if (request && !existsSync(artifactPath)) { mkdirSync(join(artifactPath, '..'), {recursive: true}); writeFileSync(artifactPath, `${templateOf(kitRoot, 'change', 'intent').replace('- <capability and owner intent>', () => `- ${collapse(request)}`).trimEnd()}\n`); }
}
const renderStartInputs = (ctx, t, {action, stage, artifactPath, request, text}) => {
  const openF = stage === 'open' ? findingsOf(readLedger(ctx.repo, t.name)).filter(f => f.status === 'open') : [];
  return [`# Inputs for ${action}: ${t.label}`, `artifact: ${shownPath(ctx, artifactPath)}`, ...(request ? ['', '## Request', request] : []), ...(actionRules(ctx.repo, action) ? ['', actionRules(ctx.repo, action)] : []), ...(openF.length ? ['', '## Open findings', ...openF.map(f => `- ${idOf(f)}: ${f.text}`)] : []), ...(action === 'planning' && text ? citedSection(ctx.repo, text) : []), ...(text ? ['', '## Current change.md', text.trim()] : [])].join('\n') + '\n';
};
export const start = (...a) => inCommand(() => startRun(...a));
function startRun(ctx, opts = {}) {
  const {repo, kitRoot} = ctx, action = opts.action, t = targetOf(opts.name, NOTHING_WRITTEN);
  const doc = load(kitRoot), ids = doc.actions.map(a => a.id);
  if (action === 'worker') throw refuse('worker-only', 'stop', 'the worker is started by another action, never by this command.', NOTHING_WRITTEN);
  if (!ids.includes(action)) throw refuse('no-such-action', 'retry-safe', `"${action}" is not an action; the actions are ${ids.filter(i => i !== 'worker').join(', ')}${didYouMean(action, ids)}.`, NOTHING_WRITTEN);
  const stage = stageOf(repo, t);
  if (action !== 'planning' && stage !== 'open') throw refuse('not-open', 'stop', `${action} runs on an open change; start planning first: govkit start planning ${t.name}.`, NOTHING_WRITTEN);
  if (stage === 'open') checkout(repo, t, NOTHING_WRITTEN, stage);
  const dir = draftDir(repo, t, stage); mkdirSync(dir, {recursive: true}); ensureExcluded(repo);
  const head = commitOf(repo, 'HEAD'), seededDrafts = seedStartDraft(ctx, t, {action, dir, head});
  updateStart(dir, prev => ({...(prev ?? {}), action, target: t.label, stage, head, at: new Date().toISOString(), drafts: {...(prev?.drafts ?? {}), ...seededDrafts}, ...(opts.request ? {request: opts.request} : {})}));
  const artifactPath = stage === 'open' ? join(repo, changeFile(t.name)) : join(dir, 'change.md');
  ensureStartArtifact(repo, kitRoot, t, {action, stage, artifactPath, request: opts.request});
  const text = existsSync(artifactPath) ? readFileSync(artifactPath, 'utf8') : (planText(repo, t.name) ?? '');
  const card = renderCard(doc, action, kitRoot, {planning: action === 'planning' ? {view: stage === 'intent' ? 'intent' : 'expanded'} : undefined, standards: stage === 'open' && text ? standardsFor(text) : []});
  const inputs = renderStartInputs(ctx, t, {action, stage, artifactPath, request: opts.request, text});
  const body = card.includes(SLOT) ? card.replace(SLOT, () => inputs) : `${card.trimEnd()}\n\n${inputs}`;
  const named = renameLine(ctx, t, {phaseOne: action === 'planning' && stage === 'intent'});
  const remind = action === 'planning' && stage === 'intent' ? reminderOf(repo).join('\n') : '';
  return {output: `${named ? `${named}\n\n` : ''}${body.trimEnd()}${remind ? `\n\n${remind}` : ''}\n\nNext: govkit advance ${t.name}${action === 'planning' ? ' --check' : ''}\n`, dir, drafts: [artifactPath]};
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
function collectQueuedDeps(repo, firstName, seq, knownDeps, deps) {
  for (const d of deps ?? []) if (d !== firstName && !(d in seq) && !knownDeps.has(d) && queuedChange(repo, d)) knownDeps.add(d);
}
function sequenceItemFacts(repo, t, ref, seq, delivered, knownDeps, q) {
  const was = readRecord(repo, changeFile(q.id)), exists = Boolean(commitOf(repo, `refs/heads/${CHANGE_PREFIX}${q.id}`) || delivered.includes(q.id) || (was !== null && was !== q.text));
  collectQueuedDeps(repo, t.name, seq, knownDeps, q.plan.intent?.dependsOn);
  const validName = NAME.test(q.id);
  return {...q, validName, exists, intentProblems: validName && q.id !== t.name ? intentProblems(repo, q.text, ref, `change.${q.id}.md: `) : []};
}
// The rest of an ordered sequence, drafted beside the first as change.<id>.md: checked, then put in Depends on order.
function sequenceOf(repo, t, dir, ref, first) {
  let files = []; try { files = readdirSync(dir).filter(f => /^change\.[^.]+\.md$/.test(f)); } catch { /* no drafts */ }
  const seq = Object.fromEntries(files.map(f => { const id = f.slice(7, -3), text = readFileSync(join(dir, f), 'utf8'); return [id, {id, file: join(dir, f), text, plan: parsePlan(text)}]; }));
  const delivered = deliveredIds(repo, ref), knownDeps = new Set(delivered);
  const items = Object.values(seq).map(q => sequenceItemFacts(repo, t, ref, seq, delivered, knownDeps, q));
  return validateSequenceOrder({firstName: t.name, first, seq, items, order: orderOf({[t.name]: {id: t.name, plan: first}, ...seq}), knownDeps});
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
  const testsDue = testAnswersDue(ledgerText);
  return [...bad, ...staleOf(repo, plan, defRef, ledgerText ? approvalBase(ledgerText) : null).map(x => `Capability deltas, ${x}`), ...ruleProblems(plan), ...lengthProblems(plan), ...removalTaskProblems(plan), ...(testsDue ? refactorTestProblems(plan.intent) : []), ...testsThatGoAt(repo, plan, defRef)];
}

function readReviewCandidate(repo, t, unit, ledger) {
  const draft = join(draftDir(repo, t, 'open'), `plan-ledger.${unit}.md`), raw = existsSync(draft) ? readFileSync(draft, 'utf8') : null;
  const inDrafts = raw !== null && hv(parseLedger(raw).entries[0] ?? {header: []}, 'summary') !== '';
  const res = inDrafts ? {text: raw} : latestHandResult(repo, `${unit}-`, ledger);
  const handMeta = res && !inDrafts ? readJson(join(dirname(res.path), 'hand.json')) : null;
  return {draft, inDrafts, res, handMeta, joined: res ? joinFindings(res.text) : null};
}
function checkStaleReview(repo, t, unit, {res, handMeta, joined}) {
  const base = handMeta?.head || hv(parseLedger(joined).entries[0], 'base');
  const resultProblemMsg = resultProblem({...handMeta, unit, action: handMeta?.action || unit, plan: handMeta?.plan || t.name}, joined);
  const coversCode = Boolean(base && commitOf(repo, base) && reviewCovers(repo, t.name, base));
  const reason = reviewStaleReason({unit, base, resultProblemMsg, coversCode});
  return reason ? {stalePath: join(dirname(res.path), 'hand.json'), staleWhy: `unfiled ${unit} ${res.id} is stale (${reason})`} : {};
}
function reviewFacts(ctx, t, unit, ledger = [], due = null, dc = null) {
  const {repo, kitRoot = DEFAULT_KIT_ROOT} = ctx;
  const {draft, inDrafts, res, handMeta, joined} = readReviewCandidate(repo, t, unit, ledger);
  const stale = res && !inDrafts ? checkStaleReview(repo, t, unit, {res, handMeta, joined}) : {};
  if (!res || stale.stalePath) return {returned: false, none: unit === 'plan-review' && due === null, confirm: due === 'check', out: outFor(ctx, {target: t.label, action: unit}), ...stale};
  const handRev = unit === 'plan-review' ? unfiledPlanReview(repo, t.name, ledger) : null;
  const rawBase = inDrafts ? handRev?.base : (handMeta?.head || hv(parseLedger(joined).entries[0], 'base'));
  const shortBase = rawBase && commitOf(repo, rawBase) ? shortRef(repo, rawBase) : '';
  const fixed = reviewDraftTextOf({unit, inDrafts, handRev, handMeta, joined, shortBase, reviewer: handMeta ? reviewerLine(handMeta) : ''});
  const filled = unit === 'delivery-review' ? fillDeliveryDraft(fixed, dc, {inDrafts}) : fixed;
  const tamper = reviewTamperOf({unit, inDrafts, handRev, joined});
  const checked = unit === 'delivery-review' ? returnedReview(ctx, {repo, name: t.name, text: filled, inDrafts}) : {checked: validateDraft(kitRoot, filled)};
  return {returned: true, draft: inDrafts ? draft : null, hand: inDrafts ? null : dirname(res.path), tamper, ...checked};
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
  'record-sequence': (ctx, t, e, at) => { if (e.checkPlace) checkPlace(ctx, t, at.dir); recordSequence(ctx, e.seq, e.owner, intentBase(ctx.repo)); },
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

const normAct = s => collapse(String(s ?? '').replace(/`/g, '')), normShown = raw => String(raw ?? '').split('\n').map(l => collapse(l.replace(/^ {2}/, '').replace(/^\*\*\d+\.\s+(.+?)\*\*$/, '$1').replace(/^\d+\.\s+/, ''))).filter(Boolean).join('\n');
const realPlansOf = entries => entries.filter(e => hv(e, 'kind') === 'approval' && hv(e, 'route') === 'plan approved' && isRealOwner(e));
const reviewFailedOf = ledger => { const i = ledger.findLastIndex(e => hv(e, 'kind') === 'plan-review'); return i >= 0 && hv(ledger[i], 'route') === 'findings' && !realPlansOf(ledger.slice(i + 1)).length; };
const hasAskOf = (plan, s) => (plan.decisions ?? []).some(d => String(d.ask ?? '').trim() && !s.includes(decisionLines(d).join('\n')));
const hasActOf = (plan, chg, s) => { const ap = new Set(s.split('\n')), it = chg ? new Set() : new Set((plan.intent?.actions ?? []).map(normAct)); return (plan.actions ?? []).some(a => { const n = normAct(a); return n && !it.has(n) && !ap.has(n); }); };
const hasExOf = (ex, text, lastEx) => Boolean(ex && !ex.none && ex.text?.trim() && (!text || !lastEx || hashSections(text).plan.exceptions !== lastEx));
const shownBody = lp => normShown(/^## Shown to the owner\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(lp?.body ?? '')?.[1] ?? ''), lastExOf = lp => /^plan\.exceptions:\s*(sha256:[0-9a-f]+)/m.exec(lp?.body ?? '')?.[1];
export const planStopFlags = ({ledger = [], plan = {}, text = '', intentChanged = false, newAllowance = false} = {}) => { const lp = realPlansOf(ledger).at(-1), s = shownBody(lp), kg = approvedGroups(ledger); return {intentChanged, reviewFailed: reviewFailedOf(ledger), newAllowance, hasGroups: parseTestsThatGo(plan).groups.some(g => kg.get(g.name) !== shownGroupLine(plan, g.name)), hasAsk: hasAskOf(plan, s), hasActions: hasActOf(plan, intentChanged, s), hasExceptions: hasExOf(plan.executionExceptions, text, lastExOf(lp))}; };
const openedOpenness = (repo, tip, name) => parsePlan(readAt(repo, (git(repo, ['log', '--reverse', '--format=%H', tip, '--', changeFile(name)], {soft: true}) ?? '').split('\n')[0], changeFile(name)) ?? '').ratings?.openness?.rating;
const planBadOf = (ctx, {st, opts, open, flags}) => [...planProblems(ctx, {plan: st.plan, text: st.text, defRef: st.defRef, gatesLoaded: st.gatesLoaded, ledgerText: st.ledgerText, asks: Boolean(opts.owner) || planNeedsOwner(flags)}), ...designProblems(st.plan.intent?.design, st.plan.ratings?.openness?.rating, {open})];
const wantsPlanCheck = (plan, out) => plan.barePlanHeading && !out.bad?.length && !out.intentBad?.length;
const planExtraFacts = (ctx, t, st, bad, flags) => {
  if (st.decision.step !== 'plan') return {};
  if (bad) bad.push(...testAnswerProblems({ledger: st.ledger, testsText: st.plan.tests?.text}));
  return {slots: resolveProfiles({kitRoot: ctx.kitRoot ?? DEFAULT_KIT_ROOT, repo: ctx.repo, env: ctx.env ?? process.env}), sinceReview: sinceReviewLines(ctx.repo, t, {ledger: st.ledger, text: st.text}), ...flags, ...(bad && !bad.length ? {seq: attempt(() => sequenceOf(ctx.repo, t, draftDir(ctx.repo, t, 'open'), st.defRef, st.plan))} : {})};
};
const newAllowanceOf = (repo, st, intentChanged) => st.decision.step === 'plan' && isKitSource(repo) && allowanceToApprove(st.plan.meaning?.['Executive summary'], st.ledger, intentChanged ? '' : `${st.plan.intent?.whatChanges ?? ''}\n${st.plan.intent?.definitionOfDone ?? ''}`);
function planStepFacts(ctx, t, {st, opts, intentChanged}) {
  const {repo} = ctx, {plan, text, defRef, tip} = st, open = {intentChanged, openedAt: openedOpenness(repo, tip, t.name)}, out = {};
  const flags = planStopFlags({ledger: st.ledger, plan, text, intentChanged, newAllowance: newAllowanceOf(repo, st, intentChanged)});
  if (intentChanged || opts.intentOnly) out.intentBad = intentProblems(repo, text, defRef, '', false, open);
  if (!opts.intentOnly && !(intentChanged && !plan.barePlanHeading)) out.bad = planBadOf(ctx, {st, opts, intentChanged, open, flags});
  if (wantsPlanCheck(plan, out)) out.bad = planCheckProblems(repo, t.name);
  return {...out, missingProof: plan.barePlanHeading ? missingProofFiles(plan, p => existsSync(join(repo, p))) : [], ...planExtraFacts(ctx, t, st, out.bad, flags)};
}
const readCheckCmd = repo => { try { return readConfig(repo, defaultOrHead(repo)).check?.command ?? []; } catch { return []; } };
const recordEvidenceDraft = (repo, t, evidence, text) => { const unlock = takeLock(join(dirname(evidence), '.start.drafts.lock'), `the drafts of ${t.label}`); try { recordDraftTests(repo, {name: t.name, draftPath: evidence, planText: text}); } finally { unlock(); } };
const draftTextOf = p => existsSync(p) ? readFileSync(p, 'utf8') : '';
const deliveryDataFor = (ctx, t, pending) => !pending.length ? deliveryCheckData(ctx.repo, {name: t.name, base: reviewBase(ctx.repo, t), command: readCheckCmd(ctx.repo), kitRoot: ctx.kitRoot ?? DEFAULT_KIT_ROOT, clock: ctx.clock, worktree: true}) : {reasons: [], missingLoosened: []};
const loopTaskCountOf = (ctx, t, mode, pending) => mode === 'worker' && pending.length >= 2 ? loopTasks(ctx.repo, t.name, {kitRoot: ctx.kitRoot ?? DEFAULT_KIT_ROOT}).length : 0;
const scaffoldAddedOf = (text, missing) => missing.length ? scaffoldDeliveryReasons(text, missing).added : [];
const disposedSlotsOf = (ctx, disposed) => disposed ? {slots: resolveProfiles({kitRoot: ctx.kitRoot ?? DEFAULT_KIT_ROOT, repo: ctx.repo, env: ctx.env ?? process.env})} : {};
function executeStepFacts(ctx, t, {st, opts, disposed}) {
  const {repo, env = process.env} = ctx, {plan, text, ledger, ev} = st;
  const stamp = {date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD')}, recheck = proveStaleTasks(repo, t.name, {dryRun: Boolean(opts.check), stamp, clock: ctx.clock});
  const pending = pendingQueue(repo, t.name), evidence = join(draftDir(repo, t, 'open'), 'plan-ledger.evidence.md');
  const loop = activeLoopFor(repo, {target: t.label, action: 'execute'}), out = outFor(ctx, {target: t.label, action: 'execute'});
  if (!opts.check && !loop && !out.length) recordEvidenceDraft(repo, t, evidence, text);
  const ddata = deliveryDataFor(ctx, t, pending), missingLoosened = ddata.missingLoosened ?? [];
  return {reworded: rewordedTasks(repo, t.name), stamp, recheck, loop, out, pending, loopTaskCount: loopTaskCountOf(ctx, t, ev.verdict.execution.mode, pending), evidence, disposed, ...disposedSlotsOf(ctx, disposed), planned: plannedProofs(plan.tests?.text).items, entries: [...ledger, ...draftEvidenceEntries(draftTextOf(evidence))], deliveryProblems: ddata.reasons, missingLoosened, scaffoldAdded: scaffoldAddedOf(text, missingLoosened)};
}
const reviewDueFor = (repo, t, st, step) => step === 'plan-review' ? (st.text ? planReviewDue(repo, t, {ledger: st.ledger, text: st.text}) : null) : st.ev.deliveryDue;
const baseOpenFacts = (t, st, disposed, intentChanged) => ({verdict: st.ev.verdict, digest: st.gatesLoaded.digest, gatesConfig: st.gatesLoaded.config, plan: st.plan, def: st.def, branch: `${CHANGE_PREFIX}${t.name}`, readiness: st.ev.readiness, confirm: st.ev.confirm && !disposed, intentChanged});
function openStepFacts(ctx, t, {st, opts, disposed, prior}) {
  const step = st.decision.step, intentChanged = Boolean(prior && verifyApprovalHashes(prior, st.text).changed.includes('intent')), f = baseOpenFacts(t, st, disposed, intentChanged);
  if (step === 'plan' || step === 'plan-review') Object.assign(f, planStepFacts(ctx, t, {st, opts, intentChanged}));
  if (step === 'accept') f.acceptance = acceptanceReady(ctx, {t, started: readStart(draftDir(ctx.repo, t, 'open')) ?? {}, owner: opts.owner, preview: Boolean(opts.check)});
  if (step.endsWith('review')) f.review = reviewFacts(ctx, t, step, st.ledger, reviewDueFor(ctx.repo, t, st, step), st.ev.readiness?.dc ?? null);
  if (step === 'execute') Object.assign(f, executeStepFacts(ctx, t, {st, opts, disposed}));
  return {step, f};
}
// Advance: read what the milestone needs, let advance-core.mjs decide, apply its effects unless checking.
export const advance = (ctx, name, opts = {}) => inCommand(() => dedupOutput(ctx, `advance ${name}${opts.check ? ' --check' : ''}`, advanceRun(ctx, name, opts)));
function advanceRun(ctx, name, opts = {}) {
  const {repo, kitRoot = DEFAULT_KIT_ROOT} = ctx, t = targetOf(name, NOTHING_WRITTEN), stage = stageOf(repo, t);
  const def = defaultName(repo), defRef = commitOf(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo), gatesLoaded = loadGatesConfig(repo, {kitRoot});
  const fileNow = () => opts.check ? [] : fileCorrectedResearch(ctx, {repo, plan: t.name}), said = (filed, r) => filed.length ? {...r, output: `filed research: ${filed.map(n => `#${n}`).join(', ')}\n${r.output}`} : r;
  if (stage !== 'open') {
    const rel = opts.check ? null : takeLock(changeLockPath(repo, `${t.name}.open`), t.label);
    try { if (rel) readsChanged(); const filed = fileNow(), text = readChangeText(repo, t, stage), dir = draftDir(repo, t, stage); return said(filed, applied(ctx, t, decideIntent(t, text ? intentFacts(ctx, t, {stage, text, dir, defRef, gatesLoaded}) : {text}, opts), opts, {text, dir})); }
    finally { rel?.(); }
  }
  if (!opts.owner && hasAcceptedCompletion(repo, t)) { onlyAtExecute(opts.unchanged); return {output: `${t.label} is finished: its accepted work is in ${def}.\nnext: integrated for ${t.label}\n`, milestone: 'integrated'}; }
  checkout(repo, t, NOTHING_WRITTEN, 'open'); stopOnMovedReview(repo, t, ctx);
  if (opts.waive !== undefined) return recordWaiver(ctx, {t, name: opts.waive, owner: opts.owner, check: Boolean(opts.check)});
  const filed = fileNow(), text = readChangeText(repo, t, 'open'), plan = parsePlan(text), ledgerText = text ? readLedger(repo, t.name) : '';
  const ledger = (() => { try { return parseLedger(ledgerText).entries; } catch { return []; } })();
  const rounds = text ? decideRounds(t, ledgerText, {...opts, text}) : null;
  if (rounds) return said(filed, applied(ctx, t, rounds, opts, {text}));
  const disposed = guardOpen(t, {text, plan, ledgerText, ledger, draftOpen: text ? draftFindings(draftDir(repo, t, 'open'), /^plan-ledger\.evidence\.md$/).filter(x => x.status === 'open') : [], floor: text && !opts.owner ? branchRatchetFloor(repo, t, changeFile(t.name)) : null}, opts);
  const prior = isChangeFormat(text) ? ledger.findLast(e => hv(e, 'kind') === 'approval') : null;
  const st = readChangeState(ctx, t, {stage: 'open', full: true, disposed, owner: opts.owner ?? '', text, ledgerText, ledger, gatesLoaded, def, defRef, ...(opts.owner ? {} : {accepted: false})});
  const {step, f} = openStepFacts(ctx, t, {st, opts, disposed, prior});
  return said(filed, applied(ctx, t, decideOpen(t, step, f, opts), opts, {text, prior}));
}
