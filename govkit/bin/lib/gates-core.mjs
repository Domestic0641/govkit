// Pure zero-I/O gate policy parser, verdict evaluator, ratchet, and trailer helpers.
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

/** Parse and validate gates.yaml text or object; fails closed on any invalid field. */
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
  if (!isMap(th) || !isMap(th.localized) || !isMap(th.research) || !isMap(th.execution) || !isMap(th.diff_isolation)) {
    failCfg('thresholds must define localized, research, execution, and diff_isolation');
  }
  const localized = {
    maxFiles: reqInt(th.localized.max_files, 1, 'thresholds.localized.max_files'),
    maxTasks: reqInt(th.localized.max_tasks, 1, 'thresholds.localized.max_tasks'),
  };
  const research = {
    inlineMaxFiles: reqInt(th.research.inline_max_files, 0, 'thresholds.research.inline_max_files'),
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
  const diffIsolation = {
    inContextMaxLines: reqInt(di.in_context_max_lines, 0, 'thresholds.diff_isolation.in_context_max_lines'),
    inContextMaxFiles: reqInt(di.in_context_max_files, 0, 'thresholds.diff_isolation.in_context_max_files'),
    workerMaxLines: reqInt(di.worker_max_lines, 0, 'thresholds.diff_isolation.worker_max_lines'),
    workerMaxFiles: reqInt(di.worker_max_files, 0, 'thresholds.diff_isolation.worker_max_files'),
    isolateOnMixedAuthorship: reqBool(di.isolate_on_mixed_authorship, 'thresholds.diff_isolation.isolate_on_mixed_authorship'),
    isolateOnMiddleRiskInContext: reqBool(di.isolate_on_middle_risk_in_context, 'thresholds.diff_isolation.isolate_on_middle_risk_in_context'),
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
    thresholds: {localized, research, execution, diffIsolation},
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
  const localized = all.some(x => x?.localized === false) ? false : (current.localized !== false);
  const reasons = [];
  if (risk !== current.risk) reasons.push(`risk ratcheted from ${current.risk} to ${risk}`);
  if (openness !== current.openness) reasons.push(`openness ratcheted from ${current.openness} to ${openness}`);
  if (reach !== current.reach) reasons.push(`reach ratcheted from ${current.reach} to ${reach}`);
  if (executionMode !== current.executionMode) reasons.push(`executionMode ratcheted from ${current.executionMode} to ${executionMode}`);
  if (isolated !== Boolean(current.isolated)) reasons.push('isolated ratcheted to true');
  if (localized !== (current.localized !== false)) reasons.push('localized ratcheted to false');
  return {risk, openness, reach, executionMode, isolated, localized, ratcheted: reasons.length > 0, reasons};
}

const minTier = (a, b) => TIERS[Math.min(TIERS.indexOf(a), TIERS.indexOf(b))];

/** Evaluate Gates 0-7 from a pure snapshot against a validated gates config. */
export function evaluateGates(snapshot, config) {
  const s = snapshot ?? {};
  const files = Array.isArray(s.files) ? s.files : [];
  const fileCount = Number.isInteger(s.fileCount) ? s.fileCount : files.length;
  const taskCount = Number.isInteger(s.taskCount) ? s.taskCount : 0;
  const diffLines = Number.isInteger(s.diffLines) ? s.diffLines : 0;
  const ratings = s.ratings ?? {};
  const risk = TIERS.includes(ratings.risk) ? ratings.risk : 'high';
  const openness = TIERS.includes(ratings.openness) ? ratings.openness : 'high';
  const reach = TIERS.includes(ratings.reach) ? ratings.reach : 'high';
  const sections = new Set(Array.isArray(s.sections) ? s.sections : []);
  const rec = s.records ?? {};
  const surface = protectedSurfaceTouched(files, s.capabilityDeltas, config);

  const rawLocalized = fileCount <= config.thresholds.localized.maxFiles && taskCount <= config.thresholds.localized.maxTasks;
  const exCfg = config.thresholds.execution;
  const diCfg = config.thresholds.diffIsolation;
  const canInContext = taskCount === exCfg.inContextMaxTasks
    && fileCount <= exCfg.inContextMaxFiles
    && risk === exCfg.inContextRisk
    && s.verify === exCfg.inContextVerify
    && (!exCfg.inContextRequireUnprotected || !surface.protected);
  const rawMode = canInContext ? 'in-context' : (taskCount <= exCfg.workerMaxTasks ? 'worker' : 'loop');
  const rawIsolated = diffLines > diCfg.inContextMaxLines
    || fileCount > diCfg.inContextMaxFiles
    || (diCfg.isolateOnMixedAuthorship && Boolean(s.mixedAuthorship))
    || (diCfg.isolateOnMiddleRiskInContext && risk === 'middle' && diffLines <= diCfg.inContextMaxLines && fileCount <= diCfg.inContextMaxFiles)
    || (diCfg.isolateOnProtected && surface.protected);

  const ratchet = config.ratchet.monotonic
    ? effectiveRatchet(s.history, {risk, openness, reach, executionMode: rawMode, isolated: rawIsolated, localized: rawLocalized})
    : {risk, openness, reach, executionMode: rawMode, isolated: rawIsolated, localized: rawLocalized, ratcheted: false, reasons: []};

  const g0Reasons = [];
  if (!sections.has('intent')) g0Reasons.push('missing-section:intent');
  if (!rec.changeArtifact) g0Reasons.push('missing-record:changeArtifact');
  const g0 = {gate: 0, name: config.gates[0].name, status: g0Reasons.length ? 'fail' : 'pass', localized: ratchet.localized, reasons: g0Reasons};

  const researchMode = (fileCount <= config.thresholds.research.inlineMaxFiles
    && minTier(ratchet.risk, ratchet.openness) === config.thresholds.research.inlineMaxMinRiskOpenness) ? 'inline' : 'worker';
  const g1 = {gate: 1, name: config.gates[1].name, status: 'pass', mode: researchMode, reasons: []};

  const g2Reasons = [];
  for (const sec of ['intent', 'plan.meaning', 'plan.tasks']) if (!sections.has(sec)) g2Reasons.push(`missing-section:${sec}`);
  if (!TIERS.includes(ratings.risk) || !TIERS.includes(ratings.openness) || !TIERS.includes(ratings.reach)) g2Reasons.push('missing-ratings');
  if (taskCount < 1) g2Reasons.push('missing-tasks');
  const g2 = {gate: 2, name: config.gates[2].name, status: g2Reasons.length ? 'fail' : 'pass', reasons: g2Reasons};

  const lowAndLocalized = ratchet.risk === 'low' && ratchet.openness === 'low' && ratchet.reach !== 'high' && ratchet.localized;
  const canSkipReview = lowAndLocalized && !surface.protected;
  const g3Reasons = [];
  if (!canSkipReview && !rec.planReview) g3Reasons.push(surface.protected && (lowAndLocalized || s.simple) ? 'protected-surface-cannot-skip-plan-review' : 'missing-record:planReview');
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
  if (isStr(s.priorPolicyDigest) && isStr(s.policyDigest) && s.priorPolicyDigest !== s.policyDigest && s.reusedProofs !== false) {
    g6Reasons.push('policy-digest-mismatch:prior-results-invalidated');
  }
  if (rec.waiverRequested) g6Reasons.push('waiver-veto');
  if (rec.limitRaiseRequested) g6Reasons.push('limit-raise-veto');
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
  const exceedsWorkerBounds = diffLines > diCfg.workerMaxLines || fileCount > diCfg.workerMaxFiles;
  const isolateCommon = ratchet.risk === 'high' || surface.protected || g6Reasons.length > 0 || Boolean(s.mixedAuthorship) || Boolean(s.mechanicalFlagged);
  const reviewerMode = (ratchet.executionMode === 'in-context' && !s.hasWorker)
    ? ((isolateCommon || ratchet.isolated) ? 'isolated' : 'none')
    : ((isolateCommon || exceedsWorkerBounds) ? 'isolated' : 'same-context');
  const g6 = {gate: 6, name: config.gates[6].name, status: g6Reasons.length ? 'fail' : 'pass', reviewerMode, exceedsWorkerBounds, reasons: g6Reasons};

  const prior = [g0, g1, g2, g3, g4, g5, g6];
  const allPriorPass = prior.every(g => g.status === 'pass');
  const am = config.gates[7].autoMergeRequires;
  const autoMerge = (!am.requireAllPriorGatesPass || allPriorPass)
    && (!am.requireNoProtectedSurface || !surface.protected)
    && TIERS.indexOf(ratchet.risk) <= TIERS.indexOf(am.risk)
    && TIERS.indexOf(ratchet.reach) <= TIERS.indexOf(am.reach);
  const g7Mode = autoMerge ? 'auto-merge' : 'owner-accept';
  const g7Reasons = [];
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

/** Format gate verdicts into a concise deterministic multi-line trace. */
export function formatGateTrace(verdicts) {
  const list = Array.isArray(verdicts) ? verdicts : verdicts?.gates ?? [];
  return list.map(v => {
    const meta = [];
    if (v.localized !== undefined) meta.push(`localized=${v.localized}`);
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
