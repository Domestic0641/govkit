// Pure zero-I/O four-milestone policy: parser, milestone predicates, execution admission and protected surfaces.
import {parseReadableYaml} from './yaml.mjs';
import {RATINGS} from './profiles.mjs';

const MILESTONE_ORDER = ['intent_agreed', 'plan_approved', 'delivered', 'accepted'];

const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const isInt = (v, min = 0) => Number.isInteger(v) && v >= min;
const isStr = v => typeof v === 'string' && v.trim() !== '';
const isBool = v => typeof v === 'boolean';
const isStrList = (v, minLen = 0) => Array.isArray(v) && v.length >= minLen && v.every(isStr);
const tierIdx = t => RATINGS.indexOf(t);
const normPath = p => String(p ?? '').replace(/\\/g, '/').split('/').filter(s => s !== '.').join('/').replace(/\/{2,}/g, '/').replace(/^\/+/, '');
const matchesPrefix = (path, prefix) => (prefix.endsWith('/') ? path.startsWith(prefix) : path === prefix || path.startsWith(`${prefix}/`));

export function parseGatesConfig(doc) {
  const err = msg => new Error(`Invalid gates config: ${msg}`);
  if (typeof doc === 'string' && /:\s*\{/.test(doc)) throw err('inline YAML maps are not allowed');
  const raw = typeof doc === 'string' ? parseReadableYaml(doc) : doc;
  if (!isMap(raw)) throw err('root must be a YAML map');
  if (raw.version !== 2) throw err(`unsupported version "${raw.version}" (expected 2)`);
  const ps = raw.protected_surfaces, th = raw.thresholds, rat = raw.ratchet;
  if (!isMap(ps) || !isStrList(ps.prefixes, 1) || !isBool(ps.capability_deltas_always_protected)) throw err('protected_surfaces is invalid');
  if (!isMap(th)) throw err('thresholds must be a map');
  const {research: res, execution: ex, diff_isolation: di, auto_merge: am} = th;
  if (!isMap(res) || !isMap(res.inline_read_budget) || !isInt(res.inline_read_budget.max_lines, 1) || !isStrList(res.inline_read_budget.tools, 1) || !RATINGS.includes(res.inline_max_min_risk_openness)) throw err('thresholds.research.inline_read_budget.max_lines or research settings invalid');
  if (!isMap(ex) || !isInt(ex.worker_max_tasks, 1) || !isInt(ex.loop_min_tasks, 1) || !isStr(ex.in_context_verify) || !isBool(ex.in_context_require_unprotected)) throw err('thresholds.execution is invalid');
  if (!isMap(di) || !isInt(di.in_context_max_lines, 1) || !isInt(di.in_context_max_files, 1) || !isInt(di.in_context_max_hunks, 1) || !isInt(di.worker_max_lines, 1) || !isInt(di.worker_max_files, 1) || !isInt(di.worker_max_hunks, 1)) throw err('thresholds.diff_isolation.in_context_max_hunks or diff bounds invalid');
  if (!isMap(am) || !RATINGS.includes(am.max_risk) || !RATINGS.includes(am.max_reach)) throw err('thresholds.auto_merge is invalid');
  if (!isMap(rat) || !isBool(rat.monotonic) || !isStrList(rat.tier_order, 3) || !isStrList(rat.escalation_order, 3)) throw err('ratchet is invalid');
  const instructions = raw.instruction_surfaces ?? [];
  if (!isStrList(instructions)) throw err('instruction_surfaces must be a list of names and paths');
  const ms = isMap(raw.milestones) ? raw.milestones : {};
  const milestones = Object.fromEntries(MILESTONE_ORDER.map(id => { const m = isMap(ms[id]) ? ms[id] : {}; return [id, {id, name: isStr(m.name) ? m.name : id, summary: isStr(m.summary) ? m.summary : ''}]; }));
  return {
    version: 2, milestoneOrder: [...MILESTONE_ORDER], milestones, max_bin_lines: raw.complexity_caps?.max_bin_lines ?? null,
    instructionSurfaces: [...instructions],
    protectedSurfaces: {prefixes: [...ps.prefixes], capabilityDeltasAlwaysProtected: ps.capability_deltas_always_protected},
    thresholds: {
      research: {inlineReadBudget: {maxLines: res.inline_read_budget.max_lines, tools: [...res.inline_read_budget.tools]}, inlineMaxMinRiskOpenness: res.inline_max_min_risk_openness},
      execution: {workerMaxTasks: ex.worker_max_tasks, loopMinTasks: ex.loop_min_tasks, inContextVerify: ex.in_context_verify, inContextRequireUnprotected: ex.in_context_require_unprotected},
      diffIsolation: {inContextMaxLines: di.in_context_max_lines, inContextMaxFiles: di.in_context_max_files, inContextMaxHunks: di.in_context_max_hunks, workerMaxLines: di.worker_max_lines, workerMaxFiles: di.worker_max_files, workerMaxHunks: di.worker_max_hunks, isolateOnMixedAuthorship: Boolean(di.isolate_on_mixed_authorship), isolateOnMiddleRisk: Boolean(di.isolate_on_middle_risk), isolateOnNonLowWarmAnchor: Boolean(di.isolate_on_non_low_warm_anchor), isolateOnProtected: Boolean(di.isolate_on_protected)},
      autoMerge: {maxRisk: am.max_risk, maxReach: am.max_reach},
    },
    ratchet: {monotonic: rat.monotonic, tierOrder: [...rat.tier_order], escalationOrder: [...rat.escalation_order]},
  };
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
const isInstruction = (file, list) => {
  const p = normPath(file), parts = p.split('/');
  return !parts.includes('..') && list.some(e => e.includes('/') ? matchesPrefix(p, e) : parts.at(-1) === e);
};
export const instructionTask = (files = [], config) => files.length > 0 && files.every(f => isInstruction(f, config?.instructionSurfaces ?? []));
export const mixedTask = (files = [], config) => !instructionTask(files, config) && files.some(f => instructionTask([f], config));
export const isPlannerSlot = name => /^(?:low|medium|high)\.planner$/.test(name ?? '');

export function effectiveReadBudget(config, projectConfig = {}) {
  const base = config.thresholds.research.inlineReadBudget;
  let maxLines = base.maxLines, from = 'gates';
  const tools = [...base.tools];
  const planLines = projectConfig?.planning?.readBudgetLines;
  if (isInt(planLines, 0) && planLines < maxLines) { maxLines = planLines; from = 'project'; }
  return {maxLines, tools, from};
}

export const countDiffHunks = diffText => (isStr(diffText) ? (diffText.match(/^@@ /gm) ?? []).length : 0);

export function parseWarmAnchor(where) {
  if (!isStr(where)) return null;
  const m = /^here\s*:\s*(.+)$/i.exec(where.trim()), b = m?.[1].trim() ?? '';
  return b && !/^<[^>]+>$/.test(b) ? b : null;
}

export function evaluateTaskExecution(task = {}, config) {
  const files = Array.isArray(task.files) ? task.files : [], fileCount = isInt(task.fileCount, 0) ? task.fileCount : files.length;
  const taskCount = isInt(task.taskCount, 0) ? task.taskCount : 1, effectivePending = isInt(task.pendingCount, 0) ? task.pendingCount : taskCount;
  const diffLines = isInt(task.diffLines, 0) ? task.diffLines : 0, diffHunks = isInt(task.diffHunks, 0) ? task.diffHunks : countDiffHunks(task.diffText);
  const r = task.ratings ?? {}, risk = RATINGS.includes(r.risk) ? r.risk : 'high', openness = RATINGS.includes(r.openness) ? r.openness : 'high', reach = RATINGS.includes(r.reach) ? r.reach : 'high';
  const surface = protectedSurfaceTouched(files, task.capabilityDeltas, config), exCfg = config.thresholds.execution, diCfg = config.thresholds.diffIsolation;
  const rawMode = effectivePending >= exCfg.loopMinTasks ? 'loop' : (task.verify !== exCfg.inContextVerify || (exCfg.inContextRequireUnprotected && surface.protected) || risk === 'high') ? 'worker' : (parseWarmAnchor(task.where) && (!task.reopened || task.freshWarmAnchor) ? 'in-context' : 'worker');
  const isolationReasons = [
    ...(diCfg.isolateOnProtected && surface.protected ? ['protected-surface'] : []),
    ...(diCfg.isolateOnMiddleRisk && tierIdx(risk) >= tierIdx('middle') ? [`risk-${risk}`] : []),
    ...(diCfg.isolateOnMixedAuthorship && task.mixedAuthorship ? ['mixed-authorship'] : []),
    ...(diCfg.isolateOnNonLowWarmAnchor && task.warmAnchor && task.warmAnchor !== 'low' ? ['non-low-warm-anchor'] : []),
    ...(diffLines > diCfg.inContextMaxLines ? [`diff-lines>${diCfg.inContextMaxLines}`] : []),
    ...(fileCount > diCfg.inContextMaxFiles ? [`diff-files>${diCfg.inContextMaxFiles}`] : []),
    ...(diffHunks > diCfg.inContextMaxHunks ? [`diff-hunks>${diCfg.inContextMaxHunks}`] : []),
  ];
  const exceedsWorkerBounds = diffLines > diCfg.workerMaxLines || fileCount > diCfg.workerMaxFiles || diffHunks > diCfg.workerMaxHunks;
  const isolated = isolationReasons.length > 0, ratchet = {risk, openness, reach, executionMode: rawMode, isolated};
  return {mode: rawMode, isolated, exceedsWorkerBounds, protected: surface.protected, diffHunks, ratchet, reasons: isolationReasons};
}

// The four milestones of capabilities/workflow.md, each a predicate over one snapshot of the change.
export function evaluateMilestones(snapshot, config) {
  const s = snapshot ?? {}, files = Array.isArray(s.files) ? s.files : [], sections = new Set(Array.isArray(s.sections) ? s.sections : []), rec = s.records ?? {};
  const surface = protectedSurfaceTouched(files, s.capabilityDeltas, config), execution = evaluateTaskExecution({...s, files}, config), ratchet = execution.ratchet;
  const allLowUnprotected = ratchet.risk === 'low' && ratchet.openness === 'low' && ratchet.reach === 'low' && !surface.protected;
  const milestone = (id, name, reasons, extra = {}) => ({id, name, status: reasons.length ? 'fail' : 'pass', reasons, ...extra});

  // Intent agreed: the owner's yes, recorded against the Intent's hash.
  const intent = milestone('intent_agreed', 'Intent agreed', [...(!sections.has('intent') ? ['missing-section:intent'] : []), ...(!rec.intentApproval ? ['missing-record:intentApproval'] : [])]);

  // Plan approved: the owner's yes on the plan (all-low unprotected work is approved automatically), after a plan review where one is due.
  const planReview = !surface.protected && ratchet.risk !== 'high' && ratchet.openness !== 'high' ? 'skipped' : 'required';
  const plan = milestone('plan_approved', 'Plan approved', [
    ...['intent', 'plan.meaning', 'plan.tasks'].filter(sec => !sections.has(sec)).map(sec => `missing-section:${sec}`),
    ...(!RATINGS.includes(s.ratings?.risk) || !RATINGS.includes(s.ratings?.openness) || !RATINGS.includes(s.ratings?.reach) ? ['missing-ratings'] : []),
    ...(!isInt(s.taskCount, 1) ? ['missing-tasks'] : []),
    ...(planReview === 'required' && !rec.planReview ? ['missing-record:planReview'] : []),
    ...(!allLowUnprotected && !rec.planApproval ? ['missing-record:planApproval'] : []),
    ...(surface.protected && !rec.ownerApprovalForProtected ? ['protected-floor:missing-owner-approval'] : []),
  ], {review: planReview});

  // Delivered: the project check and every task proof pass on the current code, and a delivery review passed where one is due.
  const isolateCommon = ratchet.risk === 'high' || surface.protected || Boolean(s.mixedAuthorship) || Boolean(s.mechanicalFlagged);
  const reviewerMode = ratchet.executionMode === 'in-context' && !s.hasWorker
    ? (allLowUnprotected && !isolateCommon && !ratchet.isolated ? 'none' : 'isolated')
    : (isolateCommon || execution.exceedsWorkerBounds ? 'isolated' : 'same-context');
  const taskProofs = Array.isArray(s.taskProofs) ? s.taskProofs : [];
  const delivered = milestone('delivered', 'Delivered', [
    ...(s.projectCheck?.status !== 'passed' ? [`project-check:${s.projectCheck?.status ?? 'missing'}`] : []),
    ...(!taskProofs.length ? ['task-proof:missing'] : []),
    ...taskProofs.filter(tp => !['passed', 'observation'].includes(tp?.status)).map(tp => `task-${tp?.task ?? 'unknown'}:${tp?.status ?? 'missing'}`),
    ...(reviewerMode !== 'none' && !rec.deliveryReview ? ['missing-record:deliveryReview'] : []),
    ...(isStr(s.priorPolicyDigest) && isStr(s.policyDigest) && s.priorPolicyDigest !== s.policyDigest ? ['policy-digest-mismatch:prior-results-invalidated'] : []),
    ...(Array.isArray(s.unplannedEdits) ? s.unplannedEdits : []).map(file => `unplanned-edit:${file}`),
  ], {reviewerMode});

  // Accepted: the owner's yes, or auto-merge when nothing vetoes it.
  const earlierOk = [intent, plan, delivered].every(m => m.status === 'pass');
  const hasOpenFindings = Array.isArray(s.openFindings) && s.openFindings.length > 0;
  const hasStaleProof = Boolean(s.staleProof) || taskProofs.some(tp => tp?.status === 'stale') || s.projectCheck?.status === 'stale';
  const am = config.thresholds.autoMerge;
  const vetoes = [
    ...(!earlierOk ? ['earlier-milestone-open'] : []), ...(surface.protected ? ['protected-surface'] : []),
    ...(tierIdx(ratchet.risk) > tierIdx(am.maxRisk) || tierIdx(ratchet.reach) > tierIdx(am.maxReach) ? ['rating-above-auto-merge'] : []),
    ...(s.ownerShown ? ['owner-shown-scenario-veto'] : []), ...(rec.waiverRequested ? ['waiver-veto'] : []),
    ...(hasOpenFindings ? ['open-findings-veto'] : []), ...(hasStaleProof ? ['stale-proof-veto'] : []),
  ];
  const autoMerge = vetoes.length === 0, ok = earlierOk && !hasOpenFindings && !hasStaleProof && (autoMerge || Boolean(rec.ownerAccepted));
  const accepted = {...milestone('accepted', 'Accepted', [...vetoes, ...(!autoMerge && !rec.ownerAccepted ? ['owner-accept-required'] : [])]), status: ok ? 'pass' : 'fail', mode: autoMerge ? 'auto-merge' : 'owner-accept'};

  const milestones = {intent_agreed: intent, plan_approved: plan, delivered, accepted};
  return {passed: Object.values(milestones).every(m => m.status === 'pass'), protected: surface.protected, protectedSurface: surface, ratchet, execution, allLowUnprotected, milestones};
}

/** One line naming each milestone's state, shown at the top of `govkit advance` output. */
export const milestoneLine = (verdict, digest) => `Milestones${digest ? ` [${String(digest).slice(0, 19)}]` : ''}: ${Object.values(verdict?.milestones ?? {}).map(m => `${m.name.toLowerCase()} ${m.status}${m.mode ? ` (${m.mode})` : ''}`).join(' · ')}`;

export function describeGates(config, projectConfig = {}) {
  const readBudget = effectiveReadBudget(config, projectConfig);
  return {version: config.version, milestones: config.milestones, protectedSurfaces: config.protectedSurfaces, thresholds: config.thresholds, readBudget, researchReadBudget: readBudget, ratchet: config.ratchet};
}
