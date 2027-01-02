// Pure validation checks for plans: stops (checkPlan), advisory notes (planWarnings), proof gaps, and execution floor reasons.
import {TASK_SLOTS, RATINGS} from './profiles.mjs';
import {collapse} from './target-core.mjs';
import {taskCeilingProblem} from './models-core.mjs';
import {evaluateTaskExecution, isAllLowUnprotected, parseWarmAnchor, planScope, instructionTask, mixedTask, isPlannerSlot} from './gates-core.mjs';
import {plannedProofs} from './change-artifact.mjs';
import {codeSizeOf} from './change-report-core.mjs';
import {planReasons} from './reasons-core.mjs';
import {commandsFor} from './proof-results.mjs';
import {ACTIONS_LABEL, FACTORS, PLAN_FORMAT, VERIFY_MODES, isPlanFormat, placeholderIn, startsNone, quote, partOf, deltaProblems, requirementNames, realizesOf, parseRatings, effectiveTaskProfile, writePathsOf, isHereTask, follows} from './plan.mjs';
import {expectedLengths} from './shape-core.mjs';
import {parseRefactorTests} from './refactor-tests-core.mjs';

const MEANING_LABELS = ['Executive summary', 'Simpler alternatives considered', 'Decisions', 'Risks and assumptions', 'Not included', 'Research relied on'];
const REALIZABLE = ['Executive summary', 'What changes where', 'Decisions'], FACTOR_LABEL = {risk: 'Risk', openness: 'Openness', reach: 'Reach'};
const hasPlaceholder = (where, s, out, list) => { const p = placeholderIn(s, list); if (p) out.push(`${where} still holds the placeholder "${quote(p)}"`); };
const proofModeNote = t => t.verify ? [] : [`${String(t.verifyText ?? '').trim() ? `Verify is "${quote(String(t.verifyText ?? '').trim())}"; it is one of` : 'Verify is missing or empty; write one of'} ${VERIFY_MODES.join(', ')}; read as command`];

function runnableProofGaps(t, mode, proof) {
  if (!commandsFor(proof).length) return {stop: [`Proof of a ${mode} task gives no command the kit can run: start it with the command in backticks, with at least one argument (a single word such as \`make\`, or a file path alone, is read as text), then the expected result`], note: []};
  if ((t.proofSpans ?? 0) > 1) return {stop: [], note: [`Proof of a ${mode} task holds more than one command; write one command and its expected result`]};
  if (!String(t.proofExpected ?? '').trim()) return {stop: [], note: [`Proof of a ${mode} task gives no expected result; say what the command should show`]};
  return {stop: [], note: []};
}
// Write and Read are advisory (workflow R3): a task stops only for a Proof with no command or review description; other format gaps are notes.
function taskProofGaps(t) {
  const mode = t.verify || 'command', proof = String(t.proof ?? '').trim(), note = proofModeNote(t);
  if (mode === 'observation') return {stop: proof ? [] : ['Proof of an observation task gives no review description; say what the reviewer checks'], note};
  if (mode === 'structural' && startsNone(proof)) return {stop: [], note};
  const run = runnableProofGaps(t, mode, proof);
  return {stop: run.stop, note: [...note, ...run.note]};
}
const codeSizeWarning = (p, allLow) => allLow || !p.ratings?.present || codeSizeOf(p.meaning?.['Executive summary']) ? [] : ['Executive summary: no "- Code size:" bullet; give the expected growth of code and tests'];
const docFilledWarning = (p, allLow) => allLow || !p.documentation || p.documentation.filled ? [] : ['Documentation: not filled (the section holds no bullet)'];

function planLevelWarnings(p, gatesConfig) {
  const out = [...(p.decisions ?? []).filter(d => !d.rejected.trim()).map(d => `Decisions: "${d.title}" has no Rejected`)];
  const alternatives = (p.alternatives ?? []).length, allLow = Boolean(gatesConfig && isAllLowUnprotected(planScope(p), gatesConfig));
  if (alternatives > 3) out.push(`Simpler alternatives considered: holds ${alternatives} bullets; one to three`);
  out.push(...(p.risks?.bad ?? []).map(b => `Risks and assumptions: ${b}`), ...(gatesConfig ? codeSizeWarning(p, allLow) : []), ...docFilledWarning(p, allLow));
  return out;
}
function executorCouplingWarning(who, t, files) {
  const dirs = new Set(files.map(x => String(x).split('/').slice(0, -1).join('/')));
  return t.profile?.name === 'executor' && files.length >= 4 && dirs.size >= 2 ? [`${who}: Write lists ${files.length} files across ${dirs.size} directories on executor; consider strong-executor or splitting`] : [];
}
// A search that finds nothing exits 1, so an empty result passes only when the Proof says so.
function emptySearchProofWarning(who, t) {
  const cmd = String(t.proofCommand ?? '').trim(), proofText = String(t.proof ?? '');
  return /^(?:rg|grep)\b/.test(cmd) && /\b(?:finds?\s+nothing|no\s+match(?:es)?|matches?\s+nothing)\b/i.test(proofText) && !/\bexits?\s+1\b/i.test(proofText) ? [`${who}: Proof runs \`${cmd}\` and expects no match; add "exits 1" so an empty result is a stated pass`] : [];
}
function realizesWarning(who, t, known) {
  const miss = realizesOf(t.realizes).filter(n => !known.includes(n));
  return miss.length ? [`${who}: Realizes names ${miss.map(n => `"${quote(n)}"`).join(', ')}, which ${miss.length === 1 ? 'is' : 'are'} not a requirement of the change; copy exactly, separated by semicolons: ${known.join('; ')}`] : [];
}
function stepWarnings(who, t) {
  const out = [];
  (t.steps ?? []).forEach((s, i) => {
    if (s.n !== t.n || s.m !== i + 1) out.push(`${who}: step ${s.n}.${s.m} should be numbered ${t.n ?? '?'}.${i + 1}`);
    if (!s.file && !s.noFile) out.push(`${who}: step ${s.n}.${s.m} names no file; give the file's path, or write "(no file)" when the step has none`);
  });
  return out;
}
function taskWarnings(t, known, gatesConfig) {
  const who = `task ${t.n ?? '?'}`, files = writePathsOf(t), steps = (t.steps ?? []).length, out = [];
  if (files.length > 4) out.push(`${who}: Write lists ${files.length} files (more than 4); consider splitting into smaller tasks`);
  if (steps > 5) out.push(`${who}: ${steps} steps (more than 5); consider splitting into smaller tasks`);
  out.push(...executorCouplingWarning(who, t, files), ...emptySearchProofWarning(who, t), ...taskProofGaps(t).note.map(x => `${who}: ${x}`), ...realizesWarning(who, t, known), ...stepWarnings(who, t));
  if (mixedTask(files, gatesConfig)) out.push(`${who}: Write mixes agent instructions and other files; consider a task of their own for the instructions, on a planner tier`);
  return out;
}
export function planWarnings(plan, gatesConfig = null) {
  const p = plan ?? {}, known = [...requirementNames(p.capabilities), ...REALIZABLE];
  return [...planLevelWarnings(p, gatesConfig), ...(p.tasks ?? []).flatMap(t => taskWarnings(t, known, gatesConfig))];
}
function floorReasons({tasks, verify, ratings, execution, gatesConfig}) {
  const risk = RATINGS.includes(ratings?.risk) ? ratings.risk : 'high', ex = gatesConfig.thresholds.execution;
  return [risk === 'high' && 'risk is high', ex.inContextRequireUnprotected && execution.protected && 'touches a protected surface',
    tasks.length >= ex.loopMinTasks && `plan has ${tasks.length} tasks (loop floor is ${ex.loopMinTasks})`,
    verify !== ex.inContextVerify && `verify mode is ${verify} (requires ${ex.inContextVerify})`].filter(Boolean);
}

const requiredMeaningLabels = (ultraLight, due, forAsk) =>
  (ultraLight ? ['Executive summary', 'Parts affected'] : due ?? [...MEANING_LABELS, 'Parts affected']).filter(l => l !== ACTIONS_LABEL).concat(forAsk || !ultraLight ? [ACTIONS_LABEL] : []);
function checkPlaceholders(p, meaning, placeholders, out) {
  for (const [label, v] of Object.entries(meaning)) hasPlaceholder(`Meaning: "${label}"`, v, out, placeholders);
  hasPlaceholder('Tests', p.tests?.text, out, placeholders);
  hasPlaceholder('Documentation', p.documentation?.text, out, placeholders);
}
function checkMeaningSections(p, {ultraLight, due, forAsk, placeholders, out}) {
  if (!p.barePlanHeading) out.push('the change has no # Plan section');
  out.push(...deltaProblems(p.capabilities ?? []));
  if (ultraLight && !p.intentHash) out.push('Plan: # Intent hash is missing');
  const meaning = p.meaning ?? {}, present = new Set();
  for (const label of requiredMeaningLabels(ultraLight, due, forAsk)) {
    if (!partOf(meaning, label).trim()) out.push(`Meaning: "${label}" is missing or empty`); else present.add(label);
  }
  checkPlaceholders(p, meaning, placeholders, out);
  return present;
}
function checkDecisions(p, present, out) {
  if (!present.has('Decisions')) return;
  for (const d of p.decisions ?? []) {
    for (const [k, v] of [['Choice', d.choice], ['Why', d.why]]) if (!v.trim()) out.push(`Decisions: "${d.title}" has no ${k}`);
    if (d.hasAsk && !d.ask.trim()) out.push(`Decisions: "${d.title}" has an empty Ask; write the question in the owner's words, or leave the line out`);
  }
}
function checkRatingFactor(k, f, forAsk, out) {
  const L = FACTOR_LABEL[f], r = k[f];
  if (!r.line) { out.push(`${L}: the line is missing; write "${L}: <${RATINGS.join(' | ')}>: <the reason>"`); return; }
  if (!RATINGS.includes(r.rating)) out.push(`${L}: the rating is ${r.rating ? `"${quote(r.rating)}"` : 'missing'}; it is one of ${RATINGS.join(', ')}`);
  if (!r.reason) out.push(`${L}: the reason is missing; say in one line why it is rated so`);
  if (forAsk && r.guess) out.push(`${L}: still marked as a first guess; make it firm before the ask`);
}
function checkRatings(p, forAsk, out) {
  const k = p.ratings ?? parseRatings('');
  for (const f of FACTORS) checkRatingFactor(k, f, forAsk, out);
}
function checkRisks(p, present, out) {
  if (!present.has('Risks and assumptions')) return;
  const k = p.risks ?? {none: false, assumptions: [], risks: [], bad: []};
  if (k.none) { if (!k.reason) out.push('Risks and assumptions: "none" has no reason'); }
  else if (!k.assumptions.length && !k.risks.length && !k.bad.length) out.push('Risks and assumptions: holds no bullet; write "Assumes:" and "Risk:" bullets, or "none" with the reason');
}
function checkResearchEntry(n, research, out) {
  const e = (research ?? []).find(x => x.entry === n);
  if (!e) out.push(`Research relied on: #${n} is not an entry of the research folder`);
  else if (e.kind === 'question') out.push(`Research relied on: #${n} is a question; cite the report or note that holds the finding`);
}
function checkResearch(p, present, {rated, research, out}) {
  if (!present.has('Research relied on')) return;
  const r = p.research ?? {none: false, cited: []};
  if (!r.none && !r.cited.length) out.push('Research relied on: neither "none" nor any #<n> entry');
  if (rated && !r.cited.length && follows(p).research !== 'repository') out.push('Research relied on: the ratings take research beyond the repository, so it must cite a research entry (#<n>); "none" is not enough');
  for (const n of r.cited) checkResearchEntry(n, research, out);
}
function checkTestsAndDocs(p, ultraLight, out) {
  if (ultraLight) return;
  for (const [label, s] of [['Tests', p.tests], ['Documentation', p.documentation]]) {
    if (!s || !s.filled) { if (label === 'Tests') out.push(`${label}: not filled (the section holds no bullet)`); }
    else if (s.none && !s.reason) out.push(`${label}: "none" has no reason`);
  }
}
function checkTaskNumbers(tasks, out) {
  const nums = tasks.map(t => t.n);
  if (!tasks.length) out.push('the plan has no task');
  for (const n of new Set(nums.filter((x, i) => x !== null && nums.indexOf(x) !== i))) out.push(`Tasks: number ${n} is used twice`);
  if (tasks.length && nums.some((n, i) => n !== i + 1)) out.push(`Tasks: numbers must run 1, 2, 3… (found ${nums.map(n => n ?? '?').join(', ')})`);
  return nums;
}
function checkPlannedTests(p, nums, ultraLight, out) {
  if (!p.tests?.filled || p.tests.none || ultraLight) return;
  const {items, bad} = plannedProofs(p.tests.text);
  out.push(...bad.map(b => `Tests: ${quote(b)} — each bullet reads "- V<n> [suite everyday | suite feature | suite live | one-off | inspect | owner] <behaviour> · <risk> · <proof and expected result> · task <n>", each id once`));
  out.push(...items.filter(y => !nums.includes(y.task)).map(x => `Tests: V${x.id} names task ${x.task}, which the plan does not have`));
}
function checkTaskCeiling(who, t, ceiling, p, out) {
  const why = taskCeilingProblem({task: t.n, profile: t.profile.name, slots: ceiling.slots, exceptions: {...ceiling.exceptions, text: ceiling.exceptions?.text ?? p.executionExceptions?.text ?? ''}});
  if (why) out.push(`${who}: ${why}`);
}
function checkExplicitProfile(who, t, {here, instructions, ceiling, p, out}) {
  if (!TASK_SLOTS.includes(t.profile.name)) { out.push(`${who}: the Profile line names "${t.profile.name}", which is not a slot; write "Profile: <slot>: <reason>" with one of ${TASK_SLOTS.join(', ')}`); return; }
  if (!t.profile.reason) { out.push(`${who}: the Profile line gives no reason; write "Profile: ${t.profile.name}: <why this task is on it>"`); return; }
  if (ceiling && !here && !instructions) checkTaskCeiling(who, t, ceiling, p, out);
}
function checkTaskExecution(who, t, {writes, here, tasks, ratings, capabilityDeltas, gatesConfig, out}) {
  const anchor = parseWarmAnchor(t.where);
  if (gatesConfig && here && !anchor) out.push(`${who}: Where: here needs a non-placeholder boundary`);
  if (!gatesConfig || !here || !anchor) return;
  const verify = t.verify || 'command', execution = evaluateTaskExecution({files: writes, taskCount: tasks.length, pendingCount: tasks.length, where: t.where ?? '', ratings, capabilityDeltas, verify}, gatesConfig);
  if (execution.mode !== 'in-context') out.push(`${who}: Where: here with a warm anchor cannot bypass the execution floor (${floorReasons({tasks, verify, ratings, execution, gatesConfig}).join('; ')}); write "Where: a worker"`);
}
function checkTaskFieldsAndSteps(who, t, out) {
  for (const [k, v] of [['Realizes', t.realizes], ['Proof', t.proof], ['Where', t.where]]) if (!String(v ?? '').trim()) out.push(`${who}: ${k} is empty`);
  const steps = t.steps ?? [];
  if (!steps.length) out.push(`${who}: no step; write each as "- ${t.n ?? '<n>'}.1 <file>: <what becomes true>"`);
  for (const s of steps) if (!s.text) out.push(`${who}: step ${s.n}.${s.m} does not say what becomes true`);
}
const normAct = s => collapse(String(s ?? '').replace(/`/g, '')), checkTaskActs = (who, t, planActs, out) => { for (const a of t.actions ?? []) if (!planActs.has(normAct(a))) out.push(`${who}: Actions item "${quote(a)}" is not quoted verbatim from # Plan > ## ${ACTIONS_LABEL}`); };
function checkOneTask(t, {p, tasks, ratings, capabilityDeltas, gatesConfig, ceiling, fmt, format, placeholders, planActs, out}) {
  const who = `task ${t.n ?? '?'}`, writes = writePathsOf(t), here = isHereTask(t), instructions = !here && instructionTask(writes, gatesConfig);
  checkTaskFieldsAndSteps(who, t, out);
  if (instructions && !isPlannerSlot(effectiveTaskProfile(t, {ratings, gatesConfig})?.name)) out.push(`${who}: it writes only agent instructions, so name a planner tier: "Profile: <low|medium|high>.planner: <reason>"`);
  if (t.profile) checkExplicitProfile(who, t, {here, instructions, ceiling, p, out});
  checkTaskExecution(who, t, {writes, here, tasks, ratings, capabilityDeltas, gatesConfig, out});
  checkTaskActs(who, t, planActs, out);
  if (fmt && (format !== undefined || t.fresh)) out.push(...taskProofGaps(t).stop.map(x => `${who}: ${x}`));
  hasPlaceholder(who, [t.title, t.realizes, t.stepsText, t.actionsText, t.proof, t.where].join(' '), out, placeholders);
}
const resolvePlanFormat = (p, format) => isPlanFormat(format) ? format : format === undefined ? ((p.tasks ?? []).some(t => t.hasVerify || t.fresh) ? PLAN_FORMAT : null) : null;
const checkAlternatives = (p, present, out) => { if (present.has('Simpler alternatives considered') && !(p.alternatives ?? []).length) out.push('Simpler alternatives considered: holds no bullet; give one to three simpler options, or one bullet saying this is the simplest way, and why'); };
const DEFAULT_PLAN_OPTIONS = {research: null, placeholders: [], forAsk: false, due: null, format: undefined, gatesConfig: null, ceiling: null, kitSource: false};

const UNITS = {
  ms: ['time', 1], s: ['time', 1000], sec: ['time', 1000], second: ['time', 1000], seconds: ['time', 1000],
  min: ['time', 60000], minute: ['time', 60000], minutes: ['time', 60000],
  line: ['lines', 1], lines: ['lines', 1], kb: ['bytes', 1], mb: ['bytes', 1024], gb: ['bytes', 1048576],
  $: ['money', 100], usd: ['money', 100], dollar: ['money', 100], dollars: ['money', 100],
  cent: ['money', 1], cents: ['money', 1], token: ['tokens', 1], tokens: ['tokens', 1],
};
const NUM_STR = '([+-]?\\d[\\d,]*(?:\\.\\d+)?)';
const UNIT_STR = '(ms|seconds?|sec|minutes?|min|s|lines?|kb|mb|gb|usd|dollars?|cents?|tokens?)';
const FIG_RE = new RegExp(`\\$\\s*${NUM_STR}|${NUM_STR}\\s*${UNIT_STR}\\b`, 'gi');
const LEADING_FIG_RE = new RegExp(`^(?:\\$\\s*${NUM_STR}|${NUM_STR}\\s*${UNIT_STR}\\b)`, 'i');
const PREFIX_OP = '(<=|>=|≤|≥|<|(?<!-)>|at\\s+most|at\\s+least|under|within|no\\s+more\\s+than|no\\s+longer\\s+than|at\\s+or\\s+below|below|maximum|max|up\\s+to)';
const SUFFIX_OP = '(or\\s+less|at\\s+most|maximum|max|budget|cap|limit|ceiling)';
const PREFIX_RE = new RegExp(`${PREFIX_OP}\\s*(?:\\$\\s*${NUM_STR}|${NUM_STR}\\s*${UNIT_STR}\\b)`, 'gi');
const SUFFIX_RE = new RegExp(`(?:\\$\\s*${NUM_STR}|${NUM_STR}\\s*${UNIT_STR}\\b)\\s*${SUFFIX_OP}\\b`, 'gi');

const toNum = s => Number(String(s).replace(/,/g, ''));
const normOp = op => { const k = op.toLowerCase().replace(/\s+/g, ' '); return (k === '>=' || k === '≥' || k === 'at least') ? 'ge' : k === '>' ? 'gt' : (k === '<' || k === 'under' || k === 'below') ? 'lt' : 'le'; };
const meetsTarget = (op, v, t) => op === 'ge' ? v >= t - 1e-6 : op === 'gt' ? v > t + 1e-6 : op === 'lt' ? v < t - 1e-6 : v <= t + 1e-6;
function makeFigure(raw, moneyNum, num, unit) {
  const key = moneyNum !== undefined ? '$' : String(unit).toLowerCase(), spec = UNITS[key];
  return spec ? {dim: spec[0], value: toNum(moneyNum ?? num) * spec[1], raw: raw.trim()} : null;
}
const extractFigures = text => [...String(text ?? '').matchAll(FIG_RE)].map(m => makeFigure(m[0], m[1], m[2], m[3])).filter(Boolean);
const leadingFigure = text => { const m = LEADING_FIG_RE.exec(String(text ?? '').trim()); return m ? makeFigure(m[0], m[1], m[2], m[3]) : null; };
function extractTargets(text) {
  const s = String(text ?? ''), raw = [];
  for (const m of s.matchAll(PREFIX_RE)) { const f = makeFigure(m[0], m[2], m[3], m[4]); if (f) raw.push({...f, op: normOp(m[1])}); }
  for (const m of s.matchAll(SUFFIX_RE)) { const f = makeFigure(m[0], m[1], m[2], m[3]); if (f) raw.push({...f, op: normOp(m[4])}); }
  const seen = new Set();
  return raw.filter(t => { const k = `${t.dim}:${Math.round(t.value * 1000)}:${t.op}`; if (seen.has(k)) return false; seen.add(k); return true; });
}
const sameFigure = (a, b) => a.dim === b.dim && Math.abs(a.value - b.value) <= 1e-6;

const RESERVED_FIELD = /^(?:result:|target:|stop:|task\s+\d+$)/i;
const SIZE_WORD_RE = /\b(?:lengths?|sizes?)\b/i;
const cleanField = s => { const v = String(s ?? '').trim(); return v && !RESERVED_FIELD.test(v) ? v : ''; };
const firstPart = how => String(how ?? '').split('·')[0].trim();
const partAfter = (parts, re) => { const p = parts.find(x => re.test(x)); return p ? p.replace(re, '').trim() : null; };
function parseTrial(how) {
  const parts = String(how ?? '').split('·').map(x => x.trim()), kind = parts[0] ?? '';
  const isNewDesign = /^new design$/i.test(kind), isValidKind = isNewDesign || /^today['’]s code$/i.test(kind);
  const way = cleanField(parts[1]), result = partAfter(parts, /^result:\s*/i), target = partAfter(parts, /^target:\s*/i) ?? '';
  const problem = !isValidKind ? 'trial must start with "new design" or "today\'s code"' : !way ? 'trial lacks command or way tried' : !result ? 'trial lacks non-empty "result:"' : '';
  return {valid: !problem, problem, isNewDesign, way, result: result ?? '', target};
}
function parseDeferral(how, nums) {
  const parts = String(how ?? '').split('·').map(x => x.trim());
  const why = cleanField(parts[0]), taskPart = parts.find(x => /^task\s+\d+$/i.test(x)), stopPart = parts.find(x => /^stop:\s*\S/i.test(x));
  const n = taskPart ? Number(/\d+/.exec(taskPart)[0]) : null;
  const problem = !why ? 'deferral lacks <why>' : n === null || !nums.includes(n) ? 'deferral lacks a valid "task <n>"' : !stopPart ? 'deferral lacks non-empty "stop:"' : '';
  return {valid: !problem, problem, n};
}
function validateNumericTrial(target, trial) {
  if (!trial.valid) return trial.problem;
  if (!trial.isNewDesign) return `numeric target "${target.raw}" cannot be tried on "today's code"; try "new design"`;
  const got = leadingFigure(trial.result);
  if (!got) return `result "${quote(trial.result)}" must start with a figure for target "${target.raw}"`;
  if (got.dim !== target.dim) return `result "${got.raw}" has wrong unit for target "${target.raw}"`;
  return meetsTarget(target.op, got.value, target.value) ? null : `result "${got.raw}" does not meet target "${target.raw}"`;
}
function checkIfWrongClaim(a, nums, out) {
  const who = `Risks and assumptions: "${quote(a.text)}"`;
  if (a.noEnding) { out.push(`${who} has "; if wrong:" without "(tried: ...)" or "(not checked: ...)"`); return; }
  if (!a.tried && !a.deferred) { out.push(`${who} has "; if wrong:" and needs "(tried: ...)" or "(not checked: <why> · task <n> · stop: <what stops>)"`); return; }
  if (a.deferred) { const d = parseDeferral(a.how, nums); if (!d.valid) out.push(`${who}: ${d.problem}`); return; }
  const t = parseTrial(a.how), tgts = t.target ? extractTargets(t.target) : [];
  if (!t.valid) { out.push(`${who}: ${t.problem}`); return; }
  for (const tg of tgts) { const err = validateNumericTrial(tg, t); if (err) out.push(`${who}: ${err}`); }
}
const isSizeMatch = (textFields, figFields) => textFields.some(f => SIZE_WORD_RE.test(f)) || figFields.flatMap(extractFigures).some(f => f.dim === 'lines' || f.dim === 'bytes');
const isSizeTrialOrDeferral = (a, nums) => {
  if (a.deferred) { const fields = [a.text, firstPart(a.how)]; return parseDeferral(a.how, nums).valid && isSizeMatch(fields, fields); }
  if (!a.tried) return false;
  const t = parseTrial(a.how), tgts = t.target ? extractTargets(t.target) : [];
  return t.valid && t.isNewDesign && isSizeMatch([a.text], [a.text, t.result, t.target]) && tgts.every(tg => !validateNumericTrial(tg, t));
};
const matchFieldsFor = a => a.tried ? [a.text, parseTrial(a.how).target] : [a.text, firstPart(a.how)];
function collectNumericTargets(p) {
  const out = [], seen = new Set();
  const add = (t, source) => { const k = `${t.dim}:${Math.round(t.value * 1000)}:${t.op}`; if (!seen.has(k)) { seen.add(k); out.push({...t, source}); } };
  for (const a of p.risks?.assumptions ?? []) {
    const fields = a.tried ? [a.text, parseTrial(a.how).target] : a.deferred ? [a.text] : [a.text, a.how];
    for (const t of fields.flatMap(extractTargets)) add(t, `Assumes: "${quote(a.text)}"`);
  }
  for (const tm of parseRefactorTests(p.intent?.tests).times) if (tm.max < tm.now) add({op: 'le', dim: 'time', value: tm.max * 1000, raw: `<= ${tm.max} s`}, `Time: \`${tm.set}\``);
  return out;
}
function checkOneTarget(target, assumptions, nums, out) {
  const matches = assumptions.filter(a => (a.tried || a.deferred) && matchFieldsFor(a).flatMap(extractFigures).some(f => sameFigure(f, target)));
  if (!matches.length) { out.push(`Risks and assumptions: target "${target.raw}" (${target.source}) has no matching "(tried: ...)" or "(not checked: ...)" repeating its figure`); return; }
  const errs = matches.map(a => a.deferred ? (parseDeferral(a.how, nums).valid ? null : parseDeferral(a.how, nums).problem) : validateNumericTrial(target, parseTrial(a.how)));
  if (errs.every(Boolean)) out.push(`Risks and assumptions: target "${target.raw}" (${target.source}): ${errs[0]}`);
}
function checkTrials(p, nums, ultraLight, out) {
  if (ultraLight) return;
  const assumptions = p.risks?.assumptions ?? [];
  for (const a of assumptions) if (Object.hasOwn(a, 'ifWrong')) checkIfWrongClaim(a, nums, out);
  for (const target of collectNumericTargets(p)) checkOneTarget(target, assumptions, nums, out);
  if (expectedLengths(p).items.length && !assumptions.some(a => isSizeTrialOrDeferral(a, nums))) {
    out.push('Risks and assumptions: "## Expected lengths" has no valid "size" trial or deferred record (name "length", "lengths", "size", "sizes", or a lines/bytes figure)');
  }
}

export function checkPlan(plan, options = {}) {
  const {research, placeholders, forAsk, due, format, gatesConfig, ceiling, kitSource} = {...DEFAULT_PLAN_OPTIONS, ...options};
  const out = [], p = plan ?? {}, rated = Boolean(p.ratings?.present), fmt = resolvePlanFormat(p, format);
  const {files, ratings, capabilityDeltas} = planScope(p), ultraLight = Boolean(gatesConfig && isAllLowUnprotected({files, ratings, capabilityDeltas}, gatesConfig));
  const present = checkMeaningSections(p, {ultraLight, due, forAsk, placeholders, out});
  checkDecisions(p, present, out); checkRatings(p, forAsk || !ultraLight, out); checkAlternatives(p, present, out); checkRisks(p, present, out);
  checkResearch(p, present, {rated, research, out}); checkTestsAndDocs(p, ultraLight, out);
  const tasks = p.tasks ?? [], nums = checkTaskNumbers(tasks, out);
  const planActs = new Set(partOf(p.meaning, ACTIONS_LABEL).trim() ? (p.actions ?? []).map(normAct) : []);
  checkPlannedTests(p, nums, ultraLight, out); checkTrials(p, nums, ultraLight, out);
  for (const t of tasks) checkOneTask(t, {p, tasks, ratings, capabilityDeltas, gatesConfig, ceiling, fmt, format, placeholders, planActs, out});
  out.push(...planReasons(p, {gatesConfig, kitSource}));
  return out;
}
