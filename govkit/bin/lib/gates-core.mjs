// Pure zero-I/O four-milestone policy: parser, milestone predicates, execution admission and protected surfaces.
import {parseReadableYaml} from './yaml.mjs';
import {RATINGS} from './profiles.mjs';

const MILESTONE_ORDER = ['intent_agreed', 'plan_approved', 'delivered', 'accepted'];
const PROJECT_OK = ['passed', 'none declared'];

const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const isInt = (v, min = 0) => Number.isInteger(v) && v >= min;
const isStr = v => typeof v === 'string' && v.trim() !== '';
const isBool = v => typeof v === 'boolean';
const isStrList = (v, minLen = 0) => Array.isArray(v) && v.length >= minLen && v.every(isStr);
const tierIdx = t => RATINGS.indexOf(t);
const normPath = p => String(p ?? '').replace(/\\/g, '/').split('/').filter(s => s !== '.').join('/').replace(/\/{2,}/g, '/').replace(/^\/+/, '');
const matchesPrefix = (path, prefix) => (prefix.endsWith('/') ? path.startsWith(prefix) : path === prefix || path.startsWith(`${prefix}/`));
const milestone = (id, name, reasons, extra = {}) => ({id, name, status: reasons.length ? 'fail' : 'pass', reasons, ...extra});
const reasonsOf = pairs => pairs.filter(([on]) => on).map(([, reason]) => reason);

function parseRawConfig(doc, err) {
  if (typeof doc === 'string' && /:\s*\{/.test(doc)) throw err('inline YAML maps are not allowed');
  const raw = typeof doc === 'string' ? parseReadableYaml(doc) : doc;
  if (!isMap(raw)) throw err('root must be a YAML map');
  if (raw.version !== 2) throw err(`unsupported version "${raw.version}" (expected 2)`);
  return raw;
}
function parseProtectedSurfaces(ps, err) {
  if (!isMap(ps) || !isStrList(ps.prefixes, 1) || !isBool(ps.capability_deltas_always_protected)) throw err('protected_surfaces is invalid');
  return {prefixes: [...ps.prefixes], capabilityDeltasAlwaysProtected: ps.capability_deltas_always_protected};
}
function parseResearchThresholds(res, err) {
  const b = res?.inline_read_budget;
  if (!isMap(res) || !isMap(b) || !isInt(b.max_lines, 1) || !isStrList(b.tools, 1) || !RATINGS.includes(res.inline_max_min_risk_openness)) throw err('thresholds.research.inline_read_budget.max_lines or research settings invalid');
  return {inlineReadBudget: {maxLines: b.max_lines, tools: [...b.tools]}, inlineMaxMinRiskOpenness: res.inline_max_min_risk_openness};
}
function parseExecutionThresholds(ex, err) {
  if (!isMap(ex) || !isInt(ex.worker_max_tasks, 1) || !isInt(ex.loop_min_tasks, 1) || !isStr(ex.in_context_verify) || !isBool(ex.in_context_require_unprotected)) throw err('thresholds.execution is invalid');
  return {workerMaxTasks: ex.worker_max_tasks, loopMinTasks: ex.loop_min_tasks, inContextVerify: ex.in_context_verify, inContextRequireUnprotected: ex.in_context_require_unprotected};
}
function parseDiffIsolation(di, err) {
  const keys = ['in_context_max_lines', 'in_context_max_files', 'in_context_max_hunks', 'worker_max_lines', 'worker_max_files', 'worker_max_hunks'];
  if (!isMap(di) || !keys.every(k => isInt(di[k], 1))) throw err('thresholds.diff_isolation.in_context_max_hunks or diff bounds invalid');
  return {inContextMaxLines: di.in_context_max_lines, inContextMaxFiles: di.in_context_max_files, inContextMaxHunks: di.in_context_max_hunks, workerMaxLines: di.worker_max_lines, workerMaxFiles: di.worker_max_files, workerMaxHunks: di.worker_max_hunks, isolateOnMixedAuthorship: Boolean(di.isolate_on_mixed_authorship), isolateOnMiddleRisk: Boolean(di.isolate_on_middle_risk), isolateOnNonLowWarmAnchor: Boolean(di.isolate_on_non_low_warm_anchor), isolateOnProtected: Boolean(di.isolate_on_protected)};
}
function parseAutoMerge(am, err) {
  if (!isMap(am) || !RATINGS.includes(am.max_risk) || !RATINGS.includes(am.max_openness) || !RATINGS.includes(am.max_reach)) throw err('thresholds.auto_merge is invalid');
  return {maxRisk: am.max_risk, maxOpenness: am.max_openness, maxReach: am.max_reach};
}
function parseRatchet(rat, err) {
  if (!isMap(rat) || !isBool(rat.monotonic) || !isStrList(rat.tier_order, 3) || !isStrList(rat.escalation_order, 3)) throw err('ratchet is invalid');
  return {monotonic: rat.monotonic, tierOrder: [...rat.tier_order], escalationOrder: [...rat.escalation_order]};
}
function parseMilestones(raw) {
  const ms = isMap(raw.milestones) ? raw.milestones : {};
  return Object.fromEntries(MILESTONE_ORDER.map(id => { const m = isMap(ms[id]) ? ms[id] : {}; return [id, {id, name: isStr(m.name) ? m.name : id, summary: isStr(m.summary) ? m.summary : ''}]; }));
}
export function parseGatesConfig(doc) {
  const err = msg => new Error(`Invalid gates config: ${msg}`), raw = parseRawConfig(doc, err), protectedSurfaces = parseProtectedSurfaces(raw.protected_surfaces, err), th = raw.thresholds;
  if (!isMap(th)) throw err('thresholds must be a map');
  const instructions = raw.instruction_surfaces ?? [];
  if (!isStrList(instructions)) throw err('instruction_surfaces must be a list of names and paths');
  return {version: 2, milestoneOrder: [...MILESTONE_ORDER], milestones: parseMilestones(raw), instructionSurfaces: [...instructions], protectedSurfaces,
    thresholds: {research: parseResearchThresholds(th.research, err), execution: parseExecutionThresholds(th.execution, err), diffIsolation: parseDiffIsolation(th.diff_isolation, err), autoMerge: parseAutoMerge(th.auto_merge, err)},
    ratchet: parseRatchet(raw.ratchet, err)};
}

export function protectedSurfaceTouched(paths = [], capabilityDeltas = [], config) {
  const prefixes = config?.protectedSurfaces?.prefixes ?? [];
  const matchedPaths = (paths ?? []).map(normPath).filter(p => prefixes.some(pre => matchesPrefix(p, pre)));
  const hasCapabilityDeltas = Boolean(config?.protectedSurfaces?.capabilityDeltasAlwaysProtected && Array.isArray(capabilityDeltas) && capabilityDeltas.length > 0);
  const reasons = [...(matchedPaths.length ? [`protected paths: ${matchedPaths.join(', ')}`] : []), ...(hasCapabilityDeltas ? [`declared capability deltas (${capabilityDeltas.length})`] : [])];
  return {protected: matchedPaths.length > 0 || hasCapabilityDeltas, reasons, matchedPaths, hasCapabilityDeltas};
}
// The files that count as writing a named one, each once: a named file, a file in a named folder, or a written folder that holds one.
export function namedFilesIn(files = [], paths = []) {
  const named = (paths ?? []).map(normPath).filter(Boolean);
  return [...new Set((files ?? []).map(normPath))].filter(p => p && named.some(n => matchesPrefix(p, n) || matchesPrefix(n, p)));
}
export function isAllLowUnprotected(input = {}, config) {
  const r = input?.ratings ?? {};
  if (r.risk !== 'low' || r.openness !== 'low' || r.reach !== 'low') return false;
  return !protectedSurfaceTouched(Array.isArray(input.files) ? input.files : (Array.isArray(input.paths) ? input.paths : []), input.capabilityDeltas, config).protected;
}
// What a plan's tasks write, its ratings and its declared capability deltas; a heading or text that is no part of a "no change" counts as a delta.
export function planScope(plan) {
  const raw = plan?.intent?.capabilityDeltas, body = String(raw ?? '').trim().replace(/^[-*]\s+/, ''), caps = plan?.capabilities ?? [], stray = /^(?!### Capability:)[ \t]*#{1,6}\s/im.test(body);
  const none = !stray && (caps.length ? /^### /.test(body) && caps.every(c => c.noChange && c.why) : /^(?:none|no requirement changes)\b/i.test(body));
  return {files: (plan?.tasks ?? []).flatMap(t => (t.write ?? []).map(x => typeof x === 'string' ? x : x.path)),
    ratings: Object.fromEntries(['risk', 'openness', 'reach'].map(f => [f, plan?.ratings?.[f]?.rating])),
    capabilityDeltas: raw && !none ? [raw] : []};
}
// Agent instructions (`instruction_surfaces`): an entry with a slash is a path or folder, a bare name that file in any folder.
const isInstruction = (file, list) => { const p = normPath(file), parts = p.split('/'); return !parts.includes('..') && list.some(e => e.includes('/') ? matchesPrefix(p, e) : parts.at(-1) === e); };
export const instructionTask = (files = [], config) => files.length > 0 && files.every(f => isInstruction(f, config?.instructionSurfaces ?? []));
export const mixedTask = (files = [], config) => !instructionTask(files, config) && files.some(f => instructionTask([f], config));
export const isPlannerSlot = name => /^(?:low|medium|high)\.planner$/.test(name ?? '');
export function effectiveReadBudget(config) { const base = config.thresholds.research.inlineReadBudget; return {maxLines: base.maxLines, tools: [...base.tools], from: 'gates'}; }
export const countDiffHunks = diffText => (isStr(diffText) ? (diffText.match(/^@@ /gm) ?? []).length : 0);
export function parseWarmAnchor(where) {
  if (!isStr(where)) return null;
  const m = /^here\s*:\s*(.+)$/i.exec(where.trim()), b = m?.[1].trim() ?? '';
  return b && !/^<[^>]+>$/.test(b) ? b : null;
}

function executionMetrics(task) {
  const files = Array.isArray(task.files) ? task.files : [], fileCount = isInt(task.fileCount, 0) ? task.fileCount : files.length;
  const taskCount = isInt(task.taskCount, 0) ? task.taskCount : 1, effectivePending = isInt(task.pendingCount, 0) ? task.pendingCount : taskCount;
  const diffLines = isInt(task.diffLines, 0) ? task.diffLines : 0, diffHunks = isInt(task.diffHunks, 0) ? task.diffHunks : countDiffHunks(task.diffText);
  const r = task.ratings ?? {}, ratingOrHigh = v => (RATINGS.includes(v) ? v : 'high');
  return {files, fileCount, effectivePending, diffLines, diffHunks, risk: ratingOrHigh(r.risk), openness: ratingOrHigh(r.openness), reach: ratingOrHigh(r.reach)};
}
function rawExecutionMode(task, metrics, surface, exCfg) {
  if (metrics.effectivePending >= exCfg.loopMinTasks) return 'loop';
  if (task.verify !== exCfg.inContextVerify || (exCfg.inContextRequireUnprotected && surface.protected) || metrics.risk === 'high') return 'worker';
  return parseWarmAnchor(task.where) && (!task.reopened || task.freshWarmAnchor) ? 'in-context' : 'worker';
}
const executionIsolationReasons = (task, m, surface, di) => reasonsOf([
  [di.isolateOnProtected && surface.protected, 'protected-surface'],
  [di.isolateOnMiddleRisk && tierIdx(m.risk) >= tierIdx('middle'), `risk-${m.risk}`],
  [di.isolateOnMixedAuthorship && task.mixedAuthorship, 'mixed-authorship'],
  [di.isolateOnNonLowWarmAnchor && task.warmAnchor && task.warmAnchor !== 'low', 'non-low-warm-anchor'],
  [m.diffLines > di.inContextMaxLines, `diff-lines>${di.inContextMaxLines}`],
  [m.fileCount > di.inContextMaxFiles, `diff-files>${di.inContextMaxFiles}`],
  [m.diffHunks > di.inContextMaxHunks, `diff-hunks>${di.inContextMaxHunks}`],
]);
export function evaluateTaskExecution(task = {}, config) {
  const m = executionMetrics(task), {files, fileCount, diffLines, diffHunks, risk, openness, reach} = m;
  const surface = protectedSurfaceTouched(files, task.capabilityDeltas, config), di = config.thresholds.diffIsolation;
  const rawMode = rawExecutionMode(task, m, surface, config.thresholds.execution), isolationReasons = executionIsolationReasons(task, m, surface, di);
  const exceedsWorkerBounds = diffLines > di.workerMaxLines || fileCount > di.workerMaxFiles || diffHunks > di.workerMaxHunks;
  const isolated = isolationReasons.length > 0, ratchet = {risk, openness, reach, executionMode: rawMode, isolated};
  return {mode: rawMode, isolated, exceedsWorkerBounds, protected: surface.protected, diffHunks, ratchet, reasons: isolationReasons};
}

const intentMilestone = (sections, rec) => milestone('intent_agreed', 'Intent agreed', reasonsOf([[!sections.has('intent'), 'missing-section:intent'], [!rec.intentApproval, 'missing-record:intentApproval']]));
function planMilestone(s, sections, rec, surface, allLowUnprotected) {
  const review = allLowUnprotected ? 'skipped' : 'required', ratings = s.ratings ?? {};
  const hasRatings = ['risk', 'openness', 'reach'].every(k => RATINGS.includes(ratings[k]));
  const missingSec = ['intent', 'plan.meaning', 'plan.tasks'].filter(sec => !sections.has(sec)).map(sec => `missing-section:${sec}`);
  const extra = reasonsOf([[!hasRatings, 'missing-ratings'], [!isInt(s.taskCount, 1), 'missing-tasks'], [review === 'required' && !rec.planReview, 'missing-record:planReview'],
    [!allLowUnprotected && !rec.planApproval, 'missing-record:planApproval'], [surface.protected && !rec.ownerApprovalForProtected, 'protected-floor:missing-owner-approval']]);
  return milestone('plan_approved', 'Plan approved', [...missingSec, ...extra], {review});
}
function deliveredReviewerMode(s, ratchet, surface, allLowUnprotected, execution) {
  const isolateCommon = [ratchet.risk === 'high', surface.protected, s.mixedAuthorship, s.mechanicalFlagged].some(Boolean);
  if (ratchet.executionMode === 'in-context' && !s.hasWorker) return allLowUnprotected && !isolateCommon && !ratchet.isolated ? 'none' : 'isolated';
  return isolateCommon || execution.exceedsWorkerBounds ? 'isolated' : 'same-context';
}
function deliveredMilestone(s, rec, taskProofs, reviewerMode) {
  const projStatus = s.projectCheck?.status ?? 'missing', policyMismatch = Boolean(isStr(s.priorPolicyDigest) && isStr(s.policyDigest) && s.priorPolicyDigest !== s.policyDigest);
  const badProofs = taskProofs.filter(tp => !['passed', 'observation'].includes(tp?.status)).map(tp => `task-${tp?.task ?? 'unknown'}:${tp?.status ?? 'missing'}`);
  const unplanned = (Array.isArray(s.unplannedEdits) ? s.unplannedEdits : []).map(file => `unplanned-edit:${file}`);
  const reasons = [...reasonsOf([[projStatus !== 'passed', `project-check:${projStatus}`], [!taskProofs.length, 'task-proof:missing']]), ...badProofs,
    ...reasonsOf([[reviewerMode !== 'none' && !rec.deliveryReview, 'missing-record:deliveryReview'], [policyMismatch, 'policy-digest-mismatch:prior-results-invalidated']]), ...unplanned];
  return milestone('delivered', 'Delivered', reasons, {reviewerMode});
}
function acceptanceVetoes(s, rec, earlierOk, {surface, ratchet, hasOpenFindings, hasStaleProof}, am) {
  const aboveAuto = tierIdx(ratchet.risk) > tierIdx(am.maxRisk) || tierIdx(ratchet.openness) > tierIdx(am.maxOpenness) || tierIdx(ratchet.reach) > tierIdx(am.maxReach);
  return reasonsOf([[!earlierOk, 'earlier-milestone-open'], [surface.protected, 'protected-surface'], [aboveAuto, 'rating-above-auto-merge'],
    [s.ownerShown, 'owner-shown-scenario-veto'], [rec.waiverRequested, 'waiver-veto'], [hasOpenFindings, 'open-findings-veto'], [hasStaleProof, 'stale-proof-veto']]);
}
const hasAnyStaleProof = (s, taskProofs) => [s.staleProof, taskProofs.some(tp => tp?.status === 'stale'), s.projectCheck?.status === 'stale'].some(Boolean);
function acceptedMilestone(s, rec, earlier, {surface, ratchet, taskProofs}, am) {
  const earlierOk = earlier.every(m => m.status === 'pass'), hasOpenFindings = Boolean(s.openFindings && s.openFindings.length > 0), hasStaleProof = hasAnyStaleProof(s, taskProofs);
  const vetoes = acceptanceVetoes(s, rec, earlierOk, {surface, ratchet, hasOpenFindings, hasStaleProof}, am), autoMerge = !vetoes.length, ownerYes = Boolean(rec.ownerAccepted);
  const ok = earlierOk && !hasOpenFindings && !hasStaleProof && (autoMerge || ownerYes);
  return {...milestone('accepted', 'Accepted', autoMerge || ownerYes ? vetoes : [...vetoes, 'owner-accept-required']), status: ok ? 'pass' : 'fail', mode: autoMerge ? 'auto-merge' : 'owner-accept'};
}
// The four milestones of capabilities/workflow.md, each a predicate over one snapshot of the change.
export function evaluateMilestones(snapshot, config) {
  const s = snapshot ?? {}, files = Array.isArray(s.files) ? s.files : [], sections = new Set(Array.isArray(s.sections) ? s.sections : []), rec = s.records ?? {};
  const surface = protectedSurfaceTouched(files, s.capabilityDeltas, config), execution = evaluateTaskExecution({...s, files}, config), ratchet = execution.ratchet;
  const allLowUnprotected = isAllLowUnprotected({ratings: ratchet, files, capabilityDeltas: s.capabilityDeltas}, config);
  const intent = intentMilestone(sections, rec), plan = planMilestone(s, sections, rec, surface, allLowUnprotected), taskProofs = Array.isArray(s.taskProofs) ? s.taskProofs : [];
  const delivered = deliveredMilestone(s, rec, taskProofs, deliveredReviewerMode(s, ratchet, surface, allLowUnprotected, execution));
  const accepted = acceptedMilestone(s, rec, [intent, plan, delivered], {surface, ratchet, taskProofs}, config.thresholds.autoMerge);
  const milestones = {intent_agreed: intent, plan_approved: plan, delivered, accepted};
  return {passed: Object.values(milestones).every(m => m.status === 'pass'), protected: surface.protected, protectedSurface: surface, ratchet, execution, allLowUnprotected, milestones};
}

const checkOntoMoved = (revCheck, expected) => Boolean(revCheck.onto && expected.onto && !expected.onto.startsWith(revCheck.onto));
const checkProjectPassed = (revCheck, policyDigest) => {
  const prior = revCheck.inputs?.policyDigest, proj = revCheck.verdicts?.project;
  return (!prior || prior === policyDigest) && PROJECT_OK.includes(proj) && revCheck.state === proj;
};
/** Whether only the default branch moved on since the reviewed check. */
const isMainMoved = ({revCheck, revCurrent, expected, policyDigest}) =>
  Boolean(revCheck && !revCurrent && expected?.code && revCheck.code === expected.code && checkOntoMoved(revCheck, expected) && checkProjectPassed(revCheck, policyDigest));
/** Decide check freshness, main-moved state and the source check for task proofs from plain values. */
export function evaluateCheckFreshness({revCheck, revCurrent, readiness, recRun, expected, policyDigest, dirtyFix, isBlocking}) {
  const readyCheck = Boolean(readiness.ready && readiness.dc), recCheck = !revCurrent && readyCheck ? readiness.dc : revCheck;
  const mainMoved = isMainMoved({revCheck, revCurrent, expected, policyDigest});
  const checkCurrent = !dirtyFix && [revCurrent, readyCheck, mainMoved].some(Boolean);
  const staleRun = [readiness.ready, revCurrent, isBlocking, mainMoved].every(v => !v) && Boolean(recRun);
  return {recCheck, mainMoved, checkCurrent, staleRun, taskSource: revCheck?.verdicts ? revCheck : recCheck};
}
const proofStatus = (check, verdict, {checkCurrent, staleRun}) => !check ? (staleRun ? 'stale' : 'missing') : !checkCurrent ? 'stale' : verdict;
/** Map recorded check verdicts to milestone projectCheck and per-task proof statuses. */
export function buildProofStates({taskList, recCheck, taskSource, readiness, checkCurrent, staleRun}) {
  const projVerdict = recCheck?.verdicts?.project;
  const projectCheck = {status: proofStatus(recCheck, PROJECT_OK.includes(projVerdict) ? 'passed' : (projVerdict || 'failed'), {checkCurrent, staleRun})};
  const taskVerdict = n => taskSource?.verdicts?.tasks?.[n] ?? (readiness.ready ? readiness.dc?.verdicts?.tasks?.[n] : null) ?? 'missing';
  return {projectCheck, taskProofs: taskList.map(tk => ({task: tk.n, status: proofStatus(taskSource, taskVerdict(tk.n), {checkCurrent, staleRun})}))};
}
/** One line naming each milestone's state, shown at the top of `govkit advance` output. */
export const milestoneLine = (verdict, digest) => `Milestones${digest ? ` [${String(digest).slice(0, 19)}]` : ''}: ${Object.values(verdict?.milestones ?? {}).map(m => `${m.name.toLowerCase()} ${m.status}${m.mode ? ` (${m.mode})` : ''}`).join(' · ')}`;
export function describeGates(config) {
  const readBudget = effectiveReadBudget(config);
  return {version: config.version, milestones: config.milestones, protectedSurfaces: config.protectedSurfaces, thresholds: config.thresholds, readBudget, researchReadBudget: readBudget, ratchet: config.ratchet};
}
