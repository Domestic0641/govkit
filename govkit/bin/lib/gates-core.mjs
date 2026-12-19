// Pure zero-I/O gate policy parser, verdict evaluator, ratchet, and trailer helpers.
import {createHash} from 'node:crypto';
import {parseReadableYaml, inlineMapAt} from './yaml.mjs';

const TIERS = ['low', 'middle', 'high'];
const EXEC_MODES = ['in-context', 'worker', 'loop'];
const GATE_STATUSES = ['pass', 'fail'];

const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const isInt = (v, min = 0) => Number.isInteger(v) && v >= min;
const isStr = v => typeof v === 'string' && v.trim() !== '';
const isBool = v => typeof v === 'boolean';
const isStrList = (v, minLen = 0) => Array.isArray(v) && v.length >= minLen && v.every(isStr);
const failCfg = msg => { throw new Error(`Invalid gates config: ${msg}`); };

function reqTier(v, where) {
  if (!TIERS.includes(v)) failCfg(`${where} must be one of ${TIERS.join(', ')}`);
  return v;
}
function reqInt(v, min, where) {
  if (!isInt(v, min)) failCfg(`${where} must be an integer >= ${min}`);
  return v;
}
function reqBool(v, where) {
  if (!isBool(v)) failCfg(`${where} must be a boolean`);
  return v;
}

/** Parse and validate gates.yaml text or object; fails closed on any invalid or retired field. */
export function parseGatesConfig(doc) {
  let raw = doc;
  if (typeof doc === 'string') {
    const at = inlineMapAt(doc);
    if (at !== null) failCfg(`line ${at} uses inline map syntax; use block form`);
    raw = parseReadableYaml(doc);
  }
  if (!isMap(raw)) failCfg('root must be a mapping');
  if (raw.version !== 1) failCfg(`unsupported version "${raw.version}" (expected 1)`);

  const ps = raw.protected_surfaces;
  if (!isMap(ps) || !isStrList(ps.prefixes, 1)) failCfg('protected_surfaces.prefixes must be a non-empty string list');
  const capProtected = reqBool(ps.capability_deltas_always_protected, 'protected_surfaces.capability_deltas_always_protected');

  const th = raw.thresholds;
  if (!isMap(th)) failCfg('thresholds must be a mapping');
  if ('localized' in th) failCfg('thresholds.localized has been retired');
  if (!isMap(th.research) || !isMap(th.execution) || !isMap(th.diff_isolation)) {
    failCfg('thresholds must define research, execution, and diff_isolation');
  }
  if ('inline_max_files' in th.research) failCfg('thresholds.research.inline_max_files has been replaced by inline_read_budget');
  const rb = th.research.inline_read_budget;
  if (!isMap(rb)) failCfg('thresholds.research.inline_read_budget must be a mapping');
  if (!isStrList(rb.tools, 1)) failCfg('thresholds.research.inline_read_budget.tools must be a non-empty string list');
  const research = {
    inlineReadBudget: {
      maxLines: reqInt(rb.max_lines, 0, 'thresholds.research.inline_read_budget.max_lines'),
      tools: rb.tools.map(t => t.trim()),
    },
    inlineMaxMinRiskOpenness: reqTier(th.research.inline_max_min_risk_openness, 'thresholds.research.inline_max_min_risk_openness'),
  };

  const ex = th.execution;
  const execution = {
    inContextMaxTasks: reqInt(ex.in_context_max_tasks, 1, 'thresholds.execution.in_context_max_tasks'),
    inContextMaxFiles: reqInt(ex.in_context_max_files, 1, 'thresholds.execution.in_context_max_files'),
    inContextRisk: reqTier(ex.in_context_risk, 'thresholds.execution.in_context_risk'),
    inContextVerify: isStr(ex.in_context_verify) ? ex.in_context_verify.trim() : failCfg('thresholds.execution.in_context_verify must be a non-empty string'),
    inContextRequireUnprotected: reqBool(ex.in_context_require_unprotected, 'thresholds.execution.in_context_require_unprotected'),
    workerMaxTasks: reqInt(ex.worker_max_tasks, 1, 'thresholds.execution.worker_max_tasks'),
    loopMinTasks: reqInt(ex.loop_min_tasks, 1, 'thresholds.execution.loop_min_tasks'),
  };
  if (execution.loopMinTasks <= execution.workerMaxTasks) {
    failCfg('thresholds.execution.loop_min_tasks must be > worker_max_tasks');
  }

  const di = th.diff_isolation;
  const isolateOnMiddleRisk = reqBool(di.isolate_on_middle_risk, 'thresholds.diff_isolation.isolate_on_middle_risk');
  const diffIsolation = {
    inContextMaxLines: reqInt(di.in_context_max_lines, 0, 'thresholds.diff_isolation.in_context_max_lines'),
    inContextMaxFiles: reqInt(di.in_context_max_files, 0, 'thresholds.diff_isolation.in_context_max_files'),
    inContextMaxHunks: reqInt(di.in_context_max_hunks, 0, 'thresholds.diff_isolation.in_context_max_hunks'),
    workerMaxLines: reqInt(di.worker_max_lines, 0, 'thresholds.diff_isolation.worker_max_lines'),
    workerMaxFiles: reqInt(di.worker_max_files, 0, 'thresholds.diff_isolation.worker_max_files'),
    workerMaxHunks: reqInt(di.worker_max_hunks, 0, 'thresholds.diff_isolation.worker_max_hunks'),
    isolateOnMixedAuthorship: reqBool(di.isolate_on_mixed_authorship, 'thresholds.diff_isolation.isolate_on_mixed_authorship'),
    isolateOnMiddleRisk,
    isolateOnMiddleRiskInContext: di.isolate_on_middle_risk_in_context !== undefined
      ? reqBool(di.isolate_on_middle_risk_in_context, 'thresholds.diff_isolation.isolate_on_middle_risk_in_context')
      : isolateOnMiddleRisk,
    isolateOnNonLowWarmAnchor: reqBool(di.isolate_on_non_low_warm_anchor, 'thresholds.diff_isolation.isolate_on_non_low_warm_anchor'),
    isolateOnProtected: reqBool(di.isolate_on_protected, 'thresholds.diff_isolation.isolate_on_protected'),
  };

  const rt = raw.ratchet;
  if (!isMap(rt)) failCfg('ratchet must be a mapping');
  const ratchet = {
    monotonic: reqBool(rt.monotonic, 'ratchet.monotonic'),
    shrinkDoesNotDowngrade: reqBool(rt.shrink_does_not_downgrade, 'ratchet.shrink_does_not_downgrade'),
    tierOrder: isStrList(rt.tier_order, 3) && rt.tier_order.join(',') === TIERS.join(',')
      ? [...rt.tier_order] : failCfg('ratchet.tier_order must be [low, middle, high]'),
    escalationOrder: isStrList(rt.escalation_order, 1) ? [...rt.escalation_order] : failCfg('ratchet.escalation_order must be a non-empty string list'),
  };

  if (!isMap(raw.gates)) failCfg('gates must be a mapping');
  const gates = {};
  for (let i = 0; i <= 7; i += 1) {
    const g = raw.gates[String(i)];
    if (!isMap(g) || !isStr(g.name)) failCfg(`gates.${i} must be a mapping with a non-empty name`);
    gates[i] = {
      name: g.name.trim(),
      ...(Array.isArray(g.required_sections) ? {requiredSections: [...g.required_sections]} : {}),
      ...(Array.isArray(g.required_records) ? {requiredRecords: [...g.required_records]} : {}),
      ...(Array.isArray(g.modes) ? {modes: [...g.modes]} : {}),
    };
    if (i === 7) {
      const am = g.auto_merge_requires;
      if (!isMap(am)) failCfg('gates.7.auto_merge_requires must be a mapping');
      gates[7].autoMergeRequires = {
        risk: reqTier(am.risk, 'gates.7.auto_merge_requires.risk'),
        reach: reqTier(am.reach, 'gates.7.auto_merge_requires.reach'),
        requireAllPriorGatesPass: reqBool(am.require_all_prior_gates_pass, 'gates.7.auto_merge_requires.require_all_prior_gates_pass'),
        requireNoProtectedSurface: reqBool(am.require_no_protected_surface, 'gates.7.auto_merge_requires.require_no_protected_surface'),
      };
    }
  }

  return {
    version: 1,
    protectedSurfaces: {prefixes: ps.prefixes.map(p => p.trim()), capabilityDeltasAlwaysProtected: capProtected},
    thresholds: {research, execution, diffIsolation},
    ratchet,
    gates,
  };
}

const normPath = p => String(p ?? '').replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '');
const matchesPrefix = (path, prefix) => (prefix.endsWith('/') ? path.startsWith(prefix) : path === prefix || path.startsWith(`${prefix}/`));

/** Check whether any touched path or declared capability delta hits a protected surface. */
export function protectedSurfaceTouched(paths = [], capabilityDeltas = [], config) {
  const prefixes = config?.protectedSurfaces?.prefixes ?? [];
  const matchedPaths = (paths ?? []).map(normPath).filter(p => prefixes.some(pre => matchesPrefix(p, pre)));
  const hasCapabilityDeltas = Boolean(config?.protectedSurfaces?.capabilityDeltasAlwaysProtected && Array.isArray(capabilityDeltas) && capabilityDeltas.length > 0);
  const reasons = [];
  if (matchedPaths.length) reasons.push(`protected paths: ${matchedPaths.join(', ')}`);
  if (hasCapabilityDeltas) reasons.push(`declared capability deltas (${capabilityDeltas.length})`);
  return {protected: matchedPaths.length > 0 || hasCapabilityDeltas, reasons, matchedPaths, hasCapabilityDeltas};
}

/** Return true iff all three ratings are low and no protected surface or capability delta is touched. */
export function isAllLowUnprotected(input = {}, config) {
  const r = input?.ratings ?? {};
  if (r.risk !== 'low' || r.openness !== 'low' || r.reach !== 'low') return false;
  const files = Array.isArray(input.files) ? input.files : (Array.isArray(input.paths) ? input.paths : []);
  return !protectedSurfaceTouched(files, input.capabilityDeltas, config).protected;
}

/** Fail-closed workspace isolation decision: only known, non-empty, unprotected, all-low work runs in-context. */
export function workspaceDecision(input = {}, config) {
  const rawPaths = Array.isArray(input?.files) ? input.files : input?.paths;
  const reasons = [];
  const hasValidPaths = Array.isArray(rawPaths) && rawPaths.length > 0 && rawPaths.every(p => isStr(p) && normPath(p) !== '');
  if (!hasValidPaths) reasons.push('unknown-or-empty-paths');

  const safePaths = hasValidPaths ? rawPaths : [];
  const surface = protectedSurfaceTouched(safePaths, input?.capabilityDeltas, config);
  if (surface.protected) reasons.push(...surface.reasons);

  const r = input?.ratings ?? {};
  const risk = TIERS.includes(r.risk) ? r.risk : 'high';
  const openness = TIERS.includes(r.openness) ? r.openness : 'high';
  const reach = TIERS.includes(r.reach) ? r.reach : 'high';
  if (risk !== 'low' || openness !== 'low' || reach !== 'low') reasons.push('rating-above-low');

  const di = config?.thresholds?.diffIsolation;
  if (di?.isolateOnMixedAuthorship && input?.mixedAuthorship) reasons.push('mixed-authorship');
  if (di?.isolateOnNonLowWarmAnchor && input?.warmAnchor && input.warmAnchor !== 'low') reasons.push('non-low-warm-anchor');

  const isolated = reasons.length > 0;
  return {
    isolated,
    workspace: isolated ? 'isolated' : 'in-context',
    protected: surface.protected,
    reasons,
  };
}

/** Compute effective Gate 1 inline read budget, applying any valid projectConfig override. */
export function effectiveReadBudget(gatesConfig, projectConfig = {}) {
  const base = gatesConfig?.thresholds?.research?.inlineReadBudget ?? {maxLines: 0, tools: []};
  const pr = (projectConfig && (projectConfig.research?.inlineReadBudget ?? projectConfig.research?.inline_read_budget)) ?? {};
  const maxLinesOverride = projectConfig?.planning?.read_budget_lines ?? projectConfig?.planning?.readBudgetLines ?? pr.maxLines ?? pr.max_lines;
  const toolsOverride = pr.tools;
  const hasMaxLines = isInt(maxLinesOverride, 0);
  const hasTools = isStrList(toolsOverride, 1);
  return {
    maxLines: hasMaxLines ? maxLinesOverride : base.maxLines,
    tools: hasTools ? toolsOverride.map(t => t.trim()) : [...base.tools],
    overridden: hasMaxLines || hasTools,
    from: (hasMaxLines || hasTools) ? 'project' : 'gates',
  };
}

/** Count unified diff hunks (@@ ... @@ headers) in diff text. */
export function countDiffHunks(diffText) {
  if (typeof diffText !== 'string' || diffText.trim() === '') return 0;
  const matches = diffText.match(/^@@\s+-\d+(?:,\d+)?\s+\+\d+(?:,\d+)?\s+@@/gm);
  return matches ? matches.length : 0;
}

const maxByOrder = (vals, order, fallback) => {
  let best = order.indexOf(fallback);
  for (const v of vals) { const idx = order.indexOf(v); if (idx > best) best = idx; }
  return order[best < 0 ? 0 : best];
};

/** Compute monotonic ratchet floor across history and current state. */
export function effectiveRatchet(history = [], current = {}) {
  const all = [...(Array.isArray(history) ? history : []), current];
  const risk = maxByOrder(all.map(x => x?.risk), TIERS, current.risk ?? 'low');
  const openness = maxByOrder(all.map(x => x?.openness), TIERS, current.openness ?? 'low');
  const reach = maxByOrder(all.map(x => x?.reach), TIERS, current.reach ?? 'low');
  const executionMode = maxByOrder(all.map(x => x?.executionMode), EXEC_MODES, current.executionMode ?? 'in-context');
  const isolated = all.some(x => x?.isolated === true);
  const reasons = [];
  if (risk !== current.risk) reasons.push(`risk ratcheted from ${current.risk} to ${risk}`);
  if (openness !== current.openness) reasons.push(`openness ratcheted from ${current.openness} to ${openness}`);
  if (reach !== current.reach) reasons.push(`reach ratcheted from ${current.reach} to ${reach}`);
  if (executionMode !== current.executionMode) reasons.push(`executionMode ratcheted from ${current.executionMode} to ${executionMode}`);
  if (isolated !== Boolean(current.isolated)) reasons.push('isolated ratcheted to true');
  return {risk, openness, reach, executionMode, isolated, ratcheted: reasons.length > 0, reasons};
}

const PLACEHOLDER_RE = /<[^<>\n]+>/;

/** Extract a concrete warm-anchor boundary from `Where: here: <boundary>`, or null. */
export function parseWarmAnchor(whereText) {
  const m = /^here:\s*(.+)$/i.exec(String(whereText ?? '').trim());
  const boundary = m?.[1]?.trim() ?? '';
  return boundary && !PLACEHOLDER_RE.test(boundary) ? boundary : null;
}

/** Evaluate execution mode and diff isolation for a single task or snapshot. */
export function evaluateTaskExecution(task = {}, config) {
  const files = Array.isArray(task.files) ? task.files : [];
  const fileCount = isInt(task.fileCount, 0) ? task.fileCount : files.length;
  const taskCount = isInt(task.taskCount, 0) ? task.taskCount : 1;
  const effectivePending = isInt(task.pendingCount, 0) ? task.pendingCount : taskCount;
  const diffLines = isInt(task.diffLines, 0) ? task.diffLines : 0;
  const diffHunks = isInt(task.diffHunks, 0) ? task.diffHunks : countDiffHunks(task.diffText);
  const r = task.ratings ?? {};
  const risk = TIERS.includes(r.risk) ? r.risk : 'high';
  const openness = TIERS.includes(r.openness) ? r.openness : 'high';
  const reach = TIERS.includes(r.reach) ? r.reach : 'high';
  const surface = protectedSurfaceTouched(files, task.capabilityDeltas, config);

  const exCfg = config.thresholds.execution;
  const diCfg = config.thresholds.diffIsolation;
  const reopened = Boolean(task.reopened);
  const freshWarmAnchor = Boolean(task.freshWarmAnchor);
  const warmAnchor = parseWarmAnchor(task.where);
  let rawMode;
  if (effectivePending >= exCfg.loopMinTasks) {
    rawMode = 'loop';
  } else if (task.verify !== exCfg.inContextVerify || (exCfg.inContextRequireUnprotected && surface.protected) || risk === 'high') {
    rawMode = 'worker';
  } else {
    rawMode = warmAnchor && (!reopened || freshWarmAnchor) ? 'in-context' : 'worker';
  }

  const isolationReasons = [];
  if (diffLines > diCfg.inContextMaxLines) isolationReasons.push('diff-lines-exceeds-in-context');
  if (fileCount > diCfg.inContextMaxFiles) isolationReasons.push('file-count-exceeds-in-context');
  if (diffHunks > diCfg.inContextMaxHunks) isolationReasons.push('diff-hunks-exceeds-in-context');
  if (diCfg.isolateOnMixedAuthorship && Boolean(task.mixedAuthorship)) isolationReasons.push('mixed-authorship');
  if ((diCfg.isolateOnMiddleRisk || diCfg.isolateOnMiddleRiskInContext) && risk === 'middle') isolationReasons.push('middle-risk');
  if (diCfg.isolateOnNonLowWarmAnchor && task.warmAnchor && task.warmAnchor !== 'low') isolationReasons.push('non-low-warm-anchor');
  if (diCfg.isolateOnProtected && surface.protected) isolationReasons.push('protected-surface');

  const rawIsolated = isolationReasons.length > 0;
  const exceedsWorkerBounds = diffLines > diCfg.workerMaxLines
    || fileCount > diCfg.workerMaxFiles
    || diffHunks > diCfg.workerMaxHunks;

  const ratchet = config.ratchet.monotonic
    ? effectiveRatchet(task.history, {risk, openness, reach, executionMode: rawMode, isolated: rawIsolated})
    : {risk, openness, reach, executionMode: rawMode, isolated: rawIsolated, ratcheted: false, reasons: []};

  return {
    mode: ratchet.executionMode,
    isolated: ratchet.isolated,
    exceedsWorkerBounds,
    protected: surface.protected,
    diffHunks,
    ratchet,
    reasons: [...isolationReasons, ...ratchet.reasons],
  };
}

const smokePrefix = p => (p.endsWith('/') ? p : `${p}/`);
// Whether a changed file is under one of the smoke paths (a path names a folder, or one file exactly).
export const underSmokePath = (file, paths) => paths.some(p => file === p || file.startsWith(smokePrefix(p)));
// ---- Smoke: a change under the project's smoke paths needs a declared, bound, passing, current smoke proof and a review of the real changed path.
// The smoke input of a snapshot, from plain facts: `declaration` (plan.mjs `## Smoke`), `tasks` (the plan's tasks), `taskProofs` ({task, status}), `proofResults`
// ({task, command, verdict} of the current check), `proofIds` ({task: id} of the current check's inputs), `reviewedProofIds` (the same for the check the last
// review read, or null) and `trusted` ({paths, weaker}). The binding is the declared command, its task and that task's proof identity; a review is reusable only
// while the binding it read is the binding now.
export function smokeInput({declaration = null, tasks = [], taskProofs = [], proofResults = [], proofIds = {}, reviewedProofIds = null, trusted = {}} = {}) {
  const d = declaration ?? {present: false, kind: 'none'}, out = {paths: trusted.paths, weaker: trusted.weaker ?? [], declaration: d, proof: null, binding: null, reviewedBinding: null};
  if (d.kind !== 'proof') return out;
  const task = tasks.find(t => t.n === d.task), commands = [...String(task?.proof ?? '').matchAll(/`([^`\n]+)`/g)].map(m => m[1].trim());
  const bound = Boolean(task) && commands.includes(d.command), ran = proofResults.find(r => r.task === d.task && r.command === d.command);
  const status = !bound ? 'unbound' : taskProofs.find(t => t.task === d.task)?.status === 'stale' ? 'stale' : ran ? (ran.verdict === 'passed' ? 'passed' : 'failed') : (taskProofs.find(t => t.task === d.task)?.status ?? 'missing');
  const bind = ids => `sha256:${createHash('sha256').update(`${d.task}\n${d.command}\n${ids?.[d.task] ?? ''}`).digest('hex')}`;
  const smokeText = String(d.text ?? '').replace(/\b(?:non[-\s]+|no\s+|without\s+)(?:mock(?:ed|s)?|stub(?:bed|s)?|fake(?:d|s)?|simulated)\b/gi, '');
  return {...out, proof: {task: d.task, command: d.command, bound, status, mocked: /\b(mock|mocked|stub|stubbed|fake|faked|simulated)\b/i.test(smokeText)}, binding: bind(proofIds), reviewedBinding: reviewedProofIds ? bind(reviewedProofIds) : null};
}
// The Gate 6 verdict on smoke: {applicable, reasons, requiresReview, reviewReusable}. Without `smoke` in the snapshot nothing is judged (callers that decide a
// delivery always give it).
export function smokeDecision(files, smoke) {
  if (!smoke) return {applicable: false, reasons: [], requiresReview: false, reviewReusable: true};
  const paths = Array.isArray(smoke.paths) ? smoke.paths : [], applicable = (files ?? []).some(f => underSmokePath(f, paths)), reasons = [];
  if (!applicable) return {applicable: false, reasons, requiresReview: false, reviewReusable: true};
  const d = smoke.declaration ?? {present: false, kind: 'none'};
  if (smoke.weaker?.length) reasons.push(`smoke:branch-weakens-smoke-paths:${smoke.weaker.join(',')}`);
  if (!d.present) reasons.push('smoke:undeclared');
  else if (d.kind === 'not-applicable') reasons.push('smoke:unjustified-exemption');
  else if (d.kind !== 'proof') reasons.push('smoke:malformed-declaration');
  else if (!smoke.proof?.bound) reasons.push('smoke:unbound-proof');
  else {
    if (smoke.proof.mocked) reasons.push('smoke:mocked-only-proof');
    if (smoke.proof.status !== 'passed') reasons.push(`smoke:${smoke.proof.status}-proof`);
  }
  const reviewReusable = !smoke.reviewedBinding || smoke.reviewedBinding === smoke.binding;
  if (!reviewReusable) reasons.push('smoke:binding-changed:prior-review-invalidated');
  return {applicable, reasons, requiresReview: true, reviewReusable};
}

const minTier = (a, b) => TIERS[Math.min(TIERS.indexOf(a), TIERS.indexOf(b))];

/** Evaluate Gates 0-7 from a pure snapshot against a validated gates config. */
export function evaluateGates(snapshot, config) {
  const s = snapshot ?? {};
  const files = Array.isArray(s.files) ? s.files : [];
  const fileCount = isInt(s.fileCount, 0) ? s.fileCount : files.length;
  const taskCount = isInt(s.taskCount, 0) ? s.taskCount : 0;
  const diffLines = isInt(s.diffLines, 0) ? s.diffLines : 0;
  const diffHunks = isInt(s.diffHunks, 0) ? s.diffHunks : countDiffHunks(s.diffText);
  const ratings = s.ratings ?? {};
  const sections = new Set(Array.isArray(s.sections) ? s.sections : []);
  const rec = s.records ?? {};
  const surface = protectedSurfaceTouched(files, s.capabilityDeltas, config);

  const taskExec = evaluateTaskExecution({...s, files, fileCount, taskCount, diffLines, diffHunks}, config);
  const ratchet = taskExec.ratchet;

  const g0Reasons = [];
  if (!sections.has('intent')) g0Reasons.push('missing-section:intent');
  if (!rec.changeArtifact) g0Reasons.push('missing-record:changeArtifact');
  const g0 = {gate: 0, name: config.gates[0].name, status: g0Reasons.length ? 'fail' : 'pass', reasons: g0Reasons};

  const rp = s.research ?? s;
  const budget = effectiveReadBudget(config, s.projectConfig);
  const g1Reasons = [];
  if (TIERS.indexOf(minTier(ratchet.risk, ratchet.openness)) > TIERS.indexOf(config.thresholds.research.inlineMaxMinRiskOpenness)) {
    g1Reasons.push('min-risk-openness-above-inline-threshold');
  }
  if (!isInt(rp.readLinesPlanned, 0)) {
    g1Reasons.push('unknown-read-lines-planned');
  } else if (rp.readLinesPlanned > budget.maxLines) {
    g1Reasons.push(`read-lines-exceeds-budget:${rp.readLinesPlanned}>${budget.maxLines}`);
  }
  if (rp.unknownSurface) g1Reasons.push('unknown-surface');
  if (rp.broadSweep) g1Reasons.push('broad-sweep');
  if (rp.externalSources) g1Reasons.push('external-sources');
  const g1 = {gate: 1, name: config.gates[1].name, status: 'pass', mode: g1Reasons.length === 0 ? 'inline' : 'worker', budget, reasons: g1Reasons};

  const g2Reasons = [];
  for (const sec of ['intent', 'plan.meaning', 'plan.tasks']) if (!sections.has(sec)) g2Reasons.push(`missing-section:${sec}`);
  if (!TIERS.includes(ratings.risk) || !TIERS.includes(ratings.openness) || !TIERS.includes(ratings.reach)) g2Reasons.push('missing-ratings');
  if (taskCount < 1) g2Reasons.push('missing-tasks');
  const g2 = {gate: 2, name: config.gates[2].name, status: g2Reasons.length ? 'fail' : 'pass', reasons: g2Reasons};

  const canSkipReview = isAllLowUnprotected({ratings: ratchet, files, capabilityDeltas: s.capabilityDeltas}, config);
  const g3Reasons = [];
  if (!canSkipReview && !rec.planReview) g3Reasons.push(surface.protected && s.simple ? 'protected-surface-cannot-skip-plan-review' : 'missing-record:planReview');
  const g3 = {gate: 3, name: config.gates[3].name, status: g3Reasons.length ? 'fail' : 'pass', mode: canSkipReview ? 'skipped' : 'required', reasons: g3Reasons};

  const g4Reasons = [];
  if (!rec.planApproval) g4Reasons.push('missing-record:planApproval');
  if (!isStr(s.policyDigest)) g4Reasons.push('missing-policy-digest');
  if (surface.protected) {
    if (!rec.planReview) g4Reasons.push('protected-floor:missing-planReview');
    if (!rec.ownerApprovalForProtected) g4Reasons.push('protected-floor:missing-owner-approval');
  }
  const g4 = {gate: 4, name: config.gates[4].name, status: g4Reasons.length ? 'fail' : 'pass', protected: surface.protected, reasons: g4Reasons};

  const g5 = {gate: 5, name: config.gates[5].name, status: 'pass', mode: ratchet.executionMode, isolated: ratchet.isolated, reasons: ratchet.reasons};

  const g6Reasons = [];
  for (const sec of ['intent', 'plan.meaning', 'plan.tasks', 'delivery']) if (!sections.has(sec)) g6Reasons.push(`missing-section:${sec}`);
  const policyDigestMismatch = isStr(s.priorPolicyDigest) && isStr(s.policyDigest) && s.priorPolicyDigest !== s.policyDigest && s.reusedProofs !== false;
  if (policyDigestMismatch) g6Reasons.push('policy-digest-mismatch:prior-results-invalidated');
  if (rec.waiverRequested || s.waiverRequested) g6Reasons.push('waiver-veto');
  if (rec.limitRaiseRequested || rec.textLimitRaiseRequested || s.textLimitRaiseRequested) g6Reasons.push('limit-raise-veto');
  for (const ed of (Array.isArray(s.allowedEdits) ? s.allowedEdits : [])) {
    if (ed?.excludedEdit || ed?.withinScope === false) g6Reasons.push(`excluded-edit-in-allowed-file:${ed.file ?? 'unknown'}`);
  }
  const scenarios = Array.isArray(s.scenarios) ? s.scenarios : [];
  const taskProofs = Array.isArray(s.taskProofs) ? s.taskProofs : [];
  if (scenarios.length > 0) {
    for (const sc of scenarios) {
      if (sc?.proofStatus !== 'passed') g6Reasons.push(`scenario-${sc?.id ?? 'unknown'}:${sc?.proofStatus ?? 'missing'}-proof`);
    }
  } else {
    if (s.projectCheck?.status !== 'passed') g6Reasons.push(`fallback-project-check:${s.projectCheck?.status ?? 'missing'}`);
    if (!taskProofs.length) g6Reasons.push('fallback-task-proof:missing');
    for (const tp of taskProofs) {
      if (tp?.status !== 'passed') g6Reasons.push(`fallback-task-${tp?.task ?? 'unknown'}:${tp?.status ?? 'missing'}`);
    }
  }
  if (s.projectCheck && s.projectCheck.status !== 'passed' && scenarios.length > 0) {
    g6Reasons.push(`project-check:${s.projectCheck.status}`);
  }
  const smoke = smokeDecision(files, s.smoke);
  g6Reasons.push(...smoke.reasons);
  const isolateCommon = ratchet.risk === 'high' || surface.protected || g6Reasons.length > 0 || Boolean(s.mixedAuthorship) || Boolean(s.mechanicalFlagged);
  const reviewerMode = (ratchet.executionMode === 'in-context' && !s.hasWorker)
    ? ((isolateCommon || ratchet.isolated) ? 'isolated' : 'none')
    : ((isolateCommon || taskExec.exceedsWorkerBounds) ? 'isolated' : 'same-context');
  const g6 = {gate: 6, name: config.gates[6].name, status: g6Reasons.length ? 'fail' : 'pass', reviewerMode: smoke.requiresReview && reviewerMode === 'none' ? 'same-context' : reviewerMode, smoke, exceedsWorkerBounds: taskExec.exceedsWorkerBounds, reasons: g6Reasons};

  const prior = [g0, g1, g2, g3, g4, g5, g6];
  const allPriorPass = prior.every(g => g.status === 'pass');

  const g7Vetoes = [];
  if (rec.manualScenariosPresent || scenarios.some(sc => sc?.manual === true || sc?.kind === 'manual' || sc?.proofStatus === 'human-only' || sc?.proofStatus === 'manual')) {
    g7Vetoes.push('manual-scenario-veto');
  }
  if (rec.waiverRequested || s.waiverRequested) g7Vetoes.push('waiver-veto');
  if (rec.limitRaiseRequested || rec.textLimitRaiseRequested || s.textLimitRaiseRequested) g7Vetoes.push('text-limit-raise-veto');
  if ((Array.isArray(s.openFindings) && s.openFindings.length > 0) || (Number(s.openFindingsCount) > 0) || rec.openFindings) {
    g7Vetoes.push('open-findings-veto');
  }
  const hasStaleProof = Boolean(s.staleProof || rec.staleProof || policyDigestMismatch
    || scenarios.some(sc => sc?.proofStatus === 'stale')
    || taskProofs.some(tp => tp?.status === 'stale')
    || s.projectCheck?.status === 'stale');
  if (hasStaleProof) g7Vetoes.push('stale-proof-veto');
  if (s.headDrift === true || (isStr(s.expectedHead) && isStr(s.actualHead) && s.expectedHead !== s.actualHead)) {
    g7Vetoes.push('head-drift-veto');
  }

  const am = config.gates[7].autoMergeRequires;
  const autoMerge = g7Vetoes.length === 0
    && (!am.requireAllPriorGatesPass || allPriorPass)
    && (!am.requireNoProtectedSurface || !surface.protected)
    && TIERS.indexOf(ratchet.risk) <= TIERS.indexOf(am.risk)
    && TIERS.indexOf(ratchet.reach) <= TIERS.indexOf(am.reach);
  const g7Mode = autoMerge ? 'auto-merge' : 'owner-accept';
  const g7Reasons = [...g7Vetoes];
  if (!allPriorPass) g7Reasons.push('prior-gates-failed');
  if (g7Mode === 'owner-accept' && !rec.ownerAccepted) g7Reasons.push('owner-accept-required');
  const g7 = {gate: 7, name: config.gates[7].name, status: g7Reasons.length ? 'fail' : 'pass', mode: g7Mode, reasons: g7Reasons};

  const gates = [...prior, g7];
  const byGate = Object.fromEntries(gates.map(g => [g.gate, g]));
  return {
    passed: gates.every(g => g.status === 'pass'),
    policyDigest: s.policyDigest ?? null,
    protectedSurface: surface,
    ratchet,
    gates,
    byGate,
    trace: formatGateTrace(gates),
  };
}

/** Describe validated gate policy and effective research read budget for inspection. */
export function describeGates(config, projectConfig = {}) {
  const gates = [];
  for (let i = 0; i <= 7; i += 1) {
    const g = config.gates[i];
    gates.push({
      gate: i,
      name: g.name,
      ...(g.requiredSections ? {requiredSections: [...g.requiredSections]} : {}),
      ...(g.requiredRecords ? {requiredRecords: [...g.requiredRecords]} : {}),
      ...(g.modes ? {modes: [...g.modes]} : {}),
      ...(g.autoMergeRequires ? {autoMergeRequires: {...g.autoMergeRequires}} : {}),
    });
  }
  return {
    version: config.version,
    protectedSurfaces: {
      prefixes: [...config.protectedSurfaces.prefixes],
      capabilityDeltasAlwaysProtected: config.protectedSurfaces.capabilityDeltasAlwaysProtected,
    },
    researchReadBudget: effectiveReadBudget(config, projectConfig),
    thresholds: {
      research: config.thresholds.research,
      execution: config.thresholds.execution,
      diffIsolation: config.thresholds.diffIsolation,
    },
    gates,
  };
}

/** Format gate verdicts into a concise deterministic multi-line trace. */
export function formatGateTrace(verdicts) {
  const list = Array.isArray(verdicts) ? verdicts : verdicts?.gates ?? [];
  return list.map(v => {
    const meta = [];
    if (v.mode !== undefined) meta.push(`mode=${v.mode}`);
    if (v.isolated !== undefined) meta.push(`isolated=${v.isolated}`);
    if (v.protected !== undefined) meta.push(`protected=${v.protected}`);
    if (v.reasons?.length) meta.push(`reasons=${v.reasons.join(',')}`);
    return `G${v.gate} ${v.name}: ${v.status}${meta.length ? ` (${meta.join(' ')})` : ''}`;
  }).join('\n');
}

/** Format a single Govkit-Gate: trailer line. */
export function formatGateTrailer(entry) {
  if (!isMap(entry) || !isInt(entry.gate, 0) || entry.gate > 7) throw new Error('Invalid gate trailer: gate must be 0..7');
  if (!GATE_STATUSES.includes(entry.status)) throw new Error('Invalid gate trailer: status must be pass or fail');
  const parts = [`gate=${entry.gate}`, `status=${entry.status}`];
  for (const key of ['mode', 'isolated', 'ratchet', 'digest', 'reason']) {
    if (entry[key] !== undefined && entry[key] !== null && entry[key] !== '') {
      const val = String(entry[key]);
      if (/\s/.test(val)) throw new Error(`Invalid gate trailer: ${key} must not contain whitespace`);
      parts.push(`${key}=${val}`);
    }
  }
  return `Govkit-Gate: ${parts.join(' ')}`;
}

/** Parse Govkit-Gate: trailer lines from text or line array; fails closed on malformed lines. */
export function parseGateTrailers(trailers) {
  const lines = Array.isArray(trailers) ? trailers : String(trailers ?? '').split(/\r?\n/);
  const out = [];
  for (const line of lines) {
    const m = /^Govkit-Gate:\s*(.+)$/.exec(line.trim());
    if (!m) continue;
    const obj = {};
    for (const token of m[1].trim().split(/\s+/)) {
      const eq = token.indexOf('=');
      if (eq <= 0 || eq === token.length - 1) throw new Error(`Malformed Govkit-Gate trailer token: "${token}"`);
      const k = token.slice(0, eq), v = token.slice(eq + 1);
      if (k === 'gate') {
        const n = Number(v);
        if (!Number.isInteger(n) || n < 0 || n > 7) throw new Error(`Invalid Govkit-Gate gate: "${v}"`);
        obj.gate = n;
      } else if (k === 'isolated' || k === 'ratchet') {
        if (v !== 'true' && v !== 'false') throw new Error(`Invalid Govkit-Gate ${k}: "${v}"`);
        obj[k] = v === 'true';
      } else {
        obj[k] = v;
      }
    }
    if (obj.gate === undefined) throw new Error('Malformed Govkit-Gate trailer: missing gate');
    if (!GATE_STATUSES.includes(obj.status)) throw new Error(`Invalid Govkit-Gate status: "${obj.status}"`);
    out.push(obj);
  }
  return out;
}
