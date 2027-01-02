// Pure hand-over decisions and packet composition. No I/O imports.
import {parseLedger} from './records-core.mjs';
import {TASK_SLOTS, DEFAULT_TASK_WORKER, tierRank} from './profiles.mjs';
import {assignmentOf, pathIn, effectiveTaskProfile} from './plan.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv, firstLine, setHeader, isIntentYes, INTENT_ONLY} from './target-core.mjs';
import {findingsOf as coreFindingsOf, joinFindings, reviewFindingProblems, idOf} from './finding-core.mjs';
import {parseChangeSections, hashExecutionExceptions} from './section-hash.mjs';
import {changedPaths, draftOutcomes} from './deliver-core.mjs';
import {plannedProofs} from './change-artifact.mjs';
import {evaluateTaskExecution, protectedSurfaceTouched, planScope, instructionTask} from './gates-core.mjs';
import {parseExceptionTuples, exceptionCovers} from './models-core.mjs';

const hasTask = (xs, n) => xs instanceof Set ? xs.has(n) : Array.isArray(xs) && xs.includes(n);
export const planCapabilityDeltas = plan => planScope(plan).capabilityDeltas;
function planRatingsOf(plan) {
  const r = plan?.ratings ?? {};
  return {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'};
}
function assertAdmissionInputs({gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}) {
  if (!gatesConfig || typeof gatesConfig !== 'object') throw new Error('Task admission requires gatesConfig');
  if (!Number.isInteger(pendingCount) || pendingCount < 0) throw new Error('Task admission requires a non-negative integer pendingCount');
  if (reopenedTasks == null || freshWarmTasks == null) throw new Error('Task admission requires reopenedTasks and freshWarmTasks');
}
export function admitTaskExecution(task, {plan, gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}) {
  assertAdmissionInputs({gatesConfig, pendingCount, reopenedTasks, freshWarmTasks});
  const a = assignmentOf(task, {actions: task.actions});
  return evaluateTaskExecution({where: task.where ?? '', verify: a.verify || 'command', files: a.write, capabilityDeltas: planCapabilityDeltas(plan), ratings: planRatingsOf(plan), pendingCount, taskCount: pendingCount, reopened: hasTask(reopenedTasks, task.n), freshWarmAnchor: hasTask(freshWarmTasks, task.n)}, gatesConfig);
}

export const TEMPLATE = {research: {id: 'research', entry: 'report'}, tasks: {id: 'plan-ledger', entry: 'evidence'}, 'plan-review': {id: 'plan-ledger', entry: 'plan-review'}, 'delivery-review': {id: 'plan-ledger', entry: 'delivery-review'}};
export const DRAFT = {research: 'research.report.md', tasks: 'plan-ledger.evidence.md', 'plan-review': 'plan-ledger.plan-review.md', 'delivery-review': 'plan-ledger.delivery-review.md'};
export const ID = /^(planning|research|tasks|plan-review|delivery-review)-\d{14}(-\d+)?$/;
export const REVIEWS = ['plan-review', 'delivery-review'];
export const fence = (body, lang = 'markdown') => { const f = '`'.repeat(Math.max(4, ...[...String(body).matchAll(/`+/g)].map(m => m[0].length + 1))); return [f + lang, String(body).replace(/\n+$/, ''), f]; };

export function normalResult(text) {
  if (text === null) return null;
  const trim = ls => { let i = 0, j = ls.length; while (i < j && !ls[i].trim()) i++; while (j > i && !ls[j - 1].trim()) j--; return ls.slice(i, j); };
  let ls = trim(String(text).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n'));
  for (let again = true; again && ls.length;) {
    again = false;
    if (ls.every(l => !l.trim() || /^>/.test(l))) { ls = trim(ls.map(l => l.replace(/^> ?/, ''))); again = true; }
    const open = /^(`{3,})[\w+.-]*[ \t]*$/.exec(ls[0] ?? ''), close = ls.length > 1 ? /^(`{3,})[ \t]*$/.exec(ls.at(-1)) : null;
    if (open && close && close[1].length >= open[1].length) { ls = trim(ls.slice(1, -1)); again = true; }
  }
  return ls.length ? ls.join('\n') + '\n' : '';
}

export const sizeOf = packet => `It is ${packet.replace(/\n$/, '').split('\n').length.toLocaleString('en-US')} lines.`;
export function numbersOf(s) {
  if (s == null) return undefined;
  const parts = String(s).split(',').map(x => x.trim());
  return !parts.length || parts.some(x => !/^[1-9]\d*$/.test(x)) ? null : [...new Set(parts.map(Number))];
}

function part(text, from, to) {
  const lines = String(text ?? '').split('\n'), i = lines.findIndex(l => from.test(l));
  if (i < 0) return null;
  const j = lines.findIndex((l, k) => k > i && to.test(l));
  return lines.slice(i, j < 0 ? lines.length : j).join('\n').trimEnd();
}
function taskBlocksOf(text) {
  let sec = null;
  try { sec = parseChangeSections(text).plan.tasks || null; } catch { sec = null; }
  const out = [];
  if (sec === null) return out;
  for (const l of sec.split('\n').slice(1)) {
    const h = /^### (.*)$/.exec(l);
    if (h) out.push({title: h[1].trim(), lines: [l]}); else if (out.length) out.at(-1).lines.push(l);
  }
  return out.map(b => ({title: b.title, text: b.lines.join('\n').trimEnd()}));
}
export const taskBlockOf = (text, n) => taskBlocksOf(text).find(x => new RegExp(`^${n}\\.`).test(x.title)) ?? null;
const findingsOf = text => coreFindingsOf(parseLedger, text);

export function validateResearchProfile({profile, why} = {}) {
  if (profile == null) return null;
  const slot = String(profile).trim();
  if (slot !== 'strong-executor') throw refuse('bad-profile', 'retry-safe', `research accepts only --profile strong-executor, not "${slot}".`, NOTHING_WRITTEN);
  const reason = String(Array.isArray(why) ? why.join('; ') : why ?? '').trim();
  if (!reason) throw refuse('bad-profile', 'retry-safe', '--profile strong-executor needs --why "<reason>".', NOTHING_WRITTEN);
  return {name: 'strong-executor', reason};
}
export function researchProfileOf(questions) {
  for (const raw of Array.isArray(questions) ? questions : [questions]) {
    const sec = part(String(raw ?? ''), /^## Handed to\s*$/, /^## /);
    if (!sec) continue;
    for (const m of sec.matchAll(/^Profile:[ \t]*(\S+?)(?::[ \t]*(.*))?[ \t]*$/gm)) {
      const slot = m[1].trim(), reason = String(m[2] ?? '').trim();
      if (slot !== 'strong-executor') throw refuse('bad-profile', 'retry-safe', `research accepts only Profile: strong-executor, not "${slot}".`, NOTHING_WRITTEN);
      if (!reason) throw refuse('bad-profile', 'retry-safe', 'Profile: strong-executor needs a reason (Profile: strong-executor: <reason>).', NOTHING_WRITTEN);
      return {name: 'strong-executor', reason};
    }
  }
  return null;
}
export function writeResearchProfile(raw, taskProfile) {
  if (!taskProfile) return raw;
  const line = `Profile: ${taskProfile.name}: ${taskProfile.reason}`, lines = String(raw).replace(/\n+$/, '').split('\n');
  const i = lines.findIndex(l => /^## Handed to\s*$/.test(l));
  if (i < 0) return `${lines.join('\n')}\n\n## Handed to\n${line}`;
  let j = lines.findIndex((l, k) => k > i && /^## /.test(l)); if (j < 0) j = lines.length;
  const body = lines.slice(i + 1, j), existing = body.findIndex(l => /^Profile:[ \t]*/.test(l));
  if (existing >= 0) body[existing] = line; else { while (body.length && !body.at(-1).trim()) body.pop(); body.push(line); }
  return [...lines.slice(0, i + 1), ...body, ...(j < lines.length ? ['', ...lines.slice(j)] : [])].join('\n');
}

export function researchPacket({dir, text, questions, file = 'research.question.md'}) {
  const no = why => refuse('no-questions', 'retry-safe', why, NOTHING_WRITTEN);
  if (text === null) throw no(`there is no draft ${file} in ${dir}; draft the questions there first.`);
  let entries;
  try { const l = parseLedger(normalResult(text)); if (l.title !== '') throw new Error('it holds text before its first entry'); entries = l.entries; } catch (e) { throw no(`${file}: ${firstLine(e)}.`); }
  if (!entries.length) throw no(`${file} holds no question.`);
  const picks = questions === undefined ? entries.map((_, i) => i + 1) : questions;
  if (picks === null) throw no('--questions takes positions like 1,2.');
  for (const n of picks) if (n > entries.length) throw no(`there is no question ${n}: ${file} holds ${entries.length}.`);
  return {numbers: picks, inputs: picks.map(n => ({heading: `Question ${n}`, body: fence(entries[n - 1].raw).join('\n')})), taskProfile: researchProfileOf(picks.map(n => entries[n - 1].raw)), concerns: [...new Set(picks.map(n => hv(entries[n - 1], 'concerns')).filter(Boolean))].join(', ')};
}

const isOwnerAuth = e => { const a = hv(e, 'authority').trim(); return a !== '' && a !== 'none needed' && !/^auto-/i.test(a); };
const realApprovalOf = (entries, wantIntent) => entries.findLast(e => hv(e, 'kind') === 'approval' && !['findings', 'blocked', 'withdrawn'].includes(hv(e, 'route')) && hv(e, 'approved') && isIntentYes(e) === wantIntent && isOwnerAuth(e));
function proofTerms(plan, task, ledgerText) {
  let entries = []; try { entries = parseLedger(ledgerText ?? '').entries; } catch { /* none */ }
  const ap = (task.actions ?? []).length ? (realApprovalOf(entries, false) ?? realApprovalOf(entries, true)) : null;
  const {items: all, answers} = plannedProofs(plan.tests?.text);
  const items = all.filter(x => x.task === task.n && x.kind !== 'owner'), ids = new Set(items.map(x => x.id));
  const mine = answers.filter(a => !/^none:/i.test(a.text) && [...a.text.matchAll(/\bV(\d+)\b/g)].some(m => ids.has(Number(m[1])))).map(a => a.line);
  return [...(ap ? [`- The owner's yes (ledger entry ${ap.number}): "${hv(ap, 'authority').trim()}"`] : []), ...(items.length ? ['- Planned items to prove, each recorded under ## Proof observed as `- V<n>: <what was run, read or shown> → <observed result>`:', ...items.map(x => `  ${x.text}`), ...mine.map(l => `  ${l}`)] : [])];
}

const TASK_INTRO = 'The actions on a task\'s "Actions:" line are approved; take only those actions. A task without the line has none. Stop before any other action that needs the owner\'s yes and return it as an open finding. A safe file you must edit outside Write is kept and listed for delivery review (under `## Extra files` as `- <path>: <reason>`); never touch a protected file, `.git` or anything outside the repository.';
const UNFINISHED = 'This task was started before and is not finished. Its files are still in the worktree. Build on what is sound and replace what is not. Your result covers the whole task, including what was done before.';
// What a task whose latest evidence (draft first, then ledger) is not done hands on: the planner's direction, then that entry.
function earlierInputs(n, drafted, ledger) {
  const e = draftOutcomes(drafted).latest.get(n) ?? ledger.findLast(x => hv(x, 'kind') === 'evidence' && Number(hv(x, 'task')) === n);
  if (!e || /^done\b/i.test(hv(e, 'outcome'))) return [];
  const direction = part(e.body, /^## Direction\s*$/, /^## /)?.split('\n').slice(1).join('\n').trim();
  return [...(direction ? [{heading: "The planner's direction", body: direction}] : []), {heading: `The earlier result of task ${n}`, body: [UNFINISHED, '', ...fence(e.raw)].join('\n')}];
}
// The hand whose session takes a unit up again: the newest returned one of that unit (and task; and commit `base` when given), when it ran on
// the provider, model and effort chosen now (unset thinking treated as null); else null.
const sameCommit = (a, b) => !!a && !!b && (String(a).startsWith(b) || String(b).startsWith(a));
export function savedFindingIds(hands, {plan, tasks, reviewEntry}) {
  const want = Array.isArray(tasks) ? tasks : [];
  if (!want.length || reviewEntry == null) return null;
  const prev = (hands ?? []).filter(h => h?.plan === plan && h.unit === 'tasks' && h.reviewEntry === reviewEntry && h.findingTasks && want.every(n => h.numbers?.includes(n)))
    .sort((a, b) => String(a.started).localeCompare(String(b.started))).at(-1);
  if (!prev) return null;
  const entries = Object.entries(prev.findingTasks).filter(([, n]) => want.includes(n));
  return entries.length ? Object.fromEntries(entries) : null;
}
export function handToReopen(hands, {plan, unit, task, role, base}) {
  const h = hands.filter(x => x?.plan === plan && x.unit === unit && x.state === 'returned' && (task === undefined || x.numbers?.includes(task)) && (base === undefined || sameCommit(x.head, base)))
    .sort((a, b) => String(a.started).localeCompare(String(b.started))).at(-1);
  if (!h?.ref || String(h.ref).startsWith('pid:')) return null;
  return h.provider === role.provider && h.model === role.model && (h.thinking ?? null) === (role.thinking ?? null) ? h : null;
}
export const CHECK_INTRO = {
  'plan-review': 'Check whether these fixes hold and whether one causes a new blocking problem. Do not review the rest again, but report anything you notice that blocks.',
  'delivery-review': 'Check whether each fix holds, whether the very fault a finding names is still in what changed in `Diff since the earlier review` or, by reading only, in a place named after `elsewhere:`, and whether a fix causes a new problem that blocks. Break code only to prove a listed fix; do not search other code again, by reading, by breaking it to see whether a test fails, or in any other way, except for the `## Shape` lines asked for below. If you happen to notice a problem there that blocks, report it. A missing test for code that did not change since the earlier review is a note, not a blocking finding. For each `Fix proof` in the mechanical check, read its patch under `## Proof of fixes` in the change\'s file: it takes out only that correction, and the test fails for that reason. For each `test code` Fix proof, confirm that the correction changed only test code. For each `Fix with no test`, judge the reason.',
};
export const RESUMED = {tasks: 'You worked on this task earlier in this session, and the planner asks you to continue it. Files may have changed since: read them again before you edit.',
  'plan-review': `You raised findings on this plan earlier in this session. ${CHECK_INTRO['plan-review']}`,
  'delivery-review': 'You raised findings on this change earlier in this session. Files have changed since: read them again.'};
// An evidence entry with the planner's direction, as quoted lines, in place of any earlier one.
export function directedEntry(raw, direction) {
  const quoted = String(direction).trim().split(/\r?\n/).map(l => (l ? `> ${l}` : '>'));
  return `${raw.replace(/\n## Direction[ \t]*\n[\s\S]*?(?=\n## |$)/g, '').trimEnd()}\n\n## Direction\n${quoted.join('\n')}\n`;
}
export const needsQuickCheck = write => Array.isArray(write) && write.some(p => !/\.md$/i.test(String(p).trim()));
const slotRank = name => {
  if (!name) return -1;
  if (name === 'executor') return 0;
  if (name === 'strong-executor') return 1;
  const t = tierRank(name);
  return t >= 0 ? 10 + t : -1;
};
const highestTaskProfile = list => list.reduce((best, p) => (p?.name && slotRank(p.name) > slotRank(best?.name) ? p : best), null);
const taskBatchProfile = (chosen, assignments, {plan, gatesConfig}) => {
  const instrFlags = assignments.map(a => Boolean(gatesConfig && instructionTask(a.write, gatesConfig)));
  const allInstr = instrFlags.every(Boolean), anyInstr = instrFlags.some(Boolean);
  if (chosen.length > 1 && anyInstr && !allInstr) throw refuse('incompatible-batch', 'retry-safe', `tasks ${chosen.map(x => x.n).join(',')} mix agent-instruction tasks with code tasks; hand instruction-only tasks separately.`, NOTHING_WRITTEN);
  if (chosen.length === 1) return {instructions: allInstr, taskProfile: chosen[0].profile};
  const profiles = chosen.map(one => effectiveTaskProfile(one, {ratings: plan?.ratings, gatesConfig}) ?? {name: DEFAULT_TASK_WORKER, reason: `default for task ${one.n}`});
  return {instructions: allInstr, taskProfile: highestTaskProfile(profiles)};
};
const noTask = why => refuse('no-such-task', 'retry-safe', why, NOTHING_WRITTEN);
function deliveryReviewFixLines(ledger, found, findingIds) {
  const dr = ledger.filter(e => hv(e, 'kind') === 'delivery-review').at(-1);
  const drLines = dr && hv(dr, 'route') === 'findings' ? found.filter(f => f.entry === dr.number) : [];
  const wanted = Array.isArray(findingIds) && findingIds.length ? new Set(findingIds.map(String)) : null;
  const active = f => f.status === 'open' || (f.status === 'corrected' && /touches: *delivery\b/.test(f.text));
  return {dr, fix: drLines.filter(f => active(f) && (!wanted || wanted.has(idOf(f)))).map(f => f.line), drNotes: drLines.filter(f => f.status === 'note').map(f => f.line)};
}
function selectedTasks({plan, tasks, hasFix}) {
  if (tasks === undefined) throw noTask('tasks are handed by number: give --tasks <n,…>.');
  if (tasks === null) throw noTask('--tasks takes task numbers like 1,2.');
  const have = plan.tasks.map(x => x.n), missing = tasks.find(n => !have.includes(n));
  if (missing !== undefined) throw noTask(`the plan has no task ${missing}; its tasks are ${have.join(', ') || 'none'}.`);
  if (tasks.length > 1 && !hasFix) throw noTask(`tasks ${tasks.join(',')} are a batch, and a task is handed on its own so that its return can be checked: hand one task per call, and the other tasks separately.`);
  return tasks.map(n => plan.tasks.find(x => x.n === n));
}
function chosenTaskBlocks({text, plan, chosen, gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}) {
  return chosen.map(one => {
    if (admitTaskExecution(one, {plan, gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}).mode === 'in-context') throw refuse('planner-only', 'retry-safe', `task ${one.n} names its Where line as here: the planner does it, and a hand cannot take that over; hand only the tasks a worker owns, and do this one yourself.`, NOTHING_WRITTEN);
    const block = taskBlockOf(text, one.n);
    if (!block) throw noTask(`the plan's text has no block "### ${one.n}." for task ${one.n}; write its heading as "### ${one.n}. <title>".`);
    return block;
  });
}
function mergeTaskAssignments(chosen, assignments, commit) {
  const uniq = xs => [...new Set(xs)];
  const mergedWrite = uniq(assignments.flatMap(a => a.write)), mergedRead = uniq(assignments.flatMap(a => a.read)), mergedActions = uniq(assignments.flatMap(a => a.actions));
  const assignment = chosen.length === 1 ? {...assignments[0], commit}
    : {task: chosen[0].n, warmAnchor: null, title: chosen.map(x => x.title).join('; '), write: mergedWrite, read: mergedRead, verify: assignments.some(a => a.verify === 'command') ? 'command' : assignments[0].verify, proof: assignments[0].proof, actions: mergedActions, commit};
  return {assignment, mergedWrite, mergedRead, mergedActions};
}
const taskProofLines = (single, assignment, assignments) => single
  ? [...(assignment.proof.command == null ? [] : [`- Command: \`${assignment.proof.command}\``]), ...(assignment.proof.expected == null ? [] : [`- Expected: ${assignment.proof.expected}`])]
  : assignments.flatMap(a => a.proof.command == null ? [] : [`- Task ${a.task} command: \`${a.proof.command}\`${a.proof.expected ? ` (${a.proof.expected})` : ''}`]);
const quickCheckLine = (quickCheck, write) => { const cmd = Array.isArray(quickCheck) ? quickCheck.join(' ') : String(quickCheck ?? '').trim(); return cmd && needsQuickCheck(write) ? [`- Quick check: \`${cmd}\` has to pass as well, after your last edit. Correct what your work caused. If it takes more than 10 seconds, stop it and go on.`] : []; };
function taskTermsInput({tasks, chosen, assignments, assignment, mergedWrite, mergedRead, mergedActions, plan, ledgerText, quickCheck}) {
  const single = tasks.length === 1;
  const actions = !single && mergedActions.length ? [`- Actions: ${mergedActions.join('; ')}`] : [];
  const body = [...taskProofLines(single, assignment, assignments), `- Write: ${(single ? assignment.write : mergedWrite).join(', ') || 'none'}`, `- Read: ${(single ? assignment.read : mergedRead).join(', ') || 'none'}`, ...actions, ...quickCheckLine(quickCheck, assignment.write), ...chosen.flatMap(one => proofTerms(plan, one, ledgerText))];
  return {heading: single ? `The terms of task ${assignment.task}` : `The terms of tasks ${tasks.join(',')}`, body: body.join('\n')};
}
function taskContextInputs({chosen, blocks, terms, plan, found, ledger, dr, fix, drNotes, drafted}) {
  const taskLower = chosen.map((one, i) => `${one.realizes.toLowerCase()}\n${blocks[i].text.toLowerCase()}`).join('\n');
  const meanings = ['What changes where', 'Decisions', 'Documentation'].filter(l => plan.meaning[l] && (l === 'Decisions' ? /\bdecisions?\b/ : new RegExp(`\\b${l.toLowerCase().replace(/ /g, '\\s+')}\\b`)).test(taskLower)).map(l => ({heading: `Meaning: ${l}`, body: plan.meaning[l]}));
  const inputs = [...chosen.map((one, i) => ({heading: `Task ${one.n}`, body: fence(blocks[i].text).join('\n')})), terms, ...meanings];
  const notes = found.filter(f => f.status === 'note' && hv(ledger.find(e => e.number === f.entry) ?? {header: []}, 'kind') === 'plan-review').map(f => `Entry ${f.entry}: ${f.line}`);
  if (notes.length) inputs.push({heading: 'Notes from the plan review', body: notes.join('\n')});
  if (fix.length) inputs.push({heading: 'Before you fix', body: 'Look for the same fault in the other places of this change first. Fix every place inside your Write list together. Under `## Done`, say where you looked and what you found, and name any place outside your Write list.'}, {heading: `Delivery review entry ${dr.number}: the lines to fix`, body: fix.join('\n')});
  if (drNotes.length) inputs.push({heading: `Delivery review entry ${dr.number}: notes (for context only, not to fix)`, body: drNotes.join('\n')});
  return [...inputs, ...chosen.flatMap(one => earlierInputs(one.n, drafted, ledger))];
}
export function tasksPacket({text, plan, tasks, commit, ledgerText = '', drafted = [], gatesConfig, pendingCount, reopenedTasks, freshWarmTasks, quickCheck = null, findingIds = null}) {
  assertAdmissionInputs({gatesConfig, pendingCount, reopenedTasks, freshWarmTasks});
  const found = findingsOf(ledgerText);
  let ledger = []; try { ledger = parseLedger(ledgerText).entries; } catch { /* none */ }
  const {dr, fix, drNotes} = deliveryReviewFixLines(ledger, found, findingIds);
  const chosen = selectedTasks({plan, tasks, hasFix: fix.length > 0});
  const blocks = chosenTaskBlocks({text, plan, chosen, gatesConfig, pendingCount, reopenedTasks, freshWarmTasks});
  const assignments = chosen.map(one => assignmentOf(one, {actions: one.actions}));
  const {instructions, taskProfile} = taskBatchProfile(chosen, assignments, {plan, gatesConfig});
  const merged = mergeTaskAssignments(chosen, assignments, commit);
  const terms = taskTermsInput({tasks, chosen, assignments, ...merged, plan, ledgerText, quickCheck});
  const inputs = taskContextInputs({chosen, blocks, terms, plan, found, ledger, dr, fix, drNotes, drafted});
  return {numbers: tasks, inputs, taskProfile, instructions, isFixRound: fix.length > 0, reviewEntry: fix.length > 0 ? dr.number : null, assignment: merged.assignment, intro: TASK_INTRO};
}

export const LOOP_OWNER = 'loop';
export const isLoopHand = h => h?.owner === LOOP_OWNER;
export function loopIdentity(loop) {
  const no = why => refuse('bad-loop-hand', 'retry-safe', `the loop's hand ${why}.`, NOTHING_WRITTEN);
  if (!loop || typeof loop !== 'object' || Array.isArray(loop)) throw no('needs its run, task, attempt and profile');
  const {run, task, attempt, profile} = loop, pos = n => Number.isInteger(n) && n > 0;
  if (typeof run !== 'string' || !run.trim()) throw no('has no run name');
  if (!pos(task)) throw no(`names task "${task}", and a task is a positive whole number`);
  if (!pos(attempt)) throw no(`names attempt "${attempt}", and an attempt is a positive whole number`);
  if (!TASK_SLOTS.includes(profile)) throw no(`runs on "${profile}", which is not a slot; name one of ${TASK_SLOTS.join(', ')}`);
  return {run, task, attempt, profile};
}
// The one rule for files a return changed outside its Write list (workflow R3): a safe, unprotected file is kept and recorded for delivery review;
// a protected surface, anything under .git or .govkit, plans/ or items/, or a path outside the repository stops the work.
const listed = paths => `${paths.slice(0, 6).join(', ')}${paths.length > 6 ? ', …' : ''}`;
export const changedSince = (was, now) => [...new Set([...changedPaths(was, now, 'index'), ...changedPaths(was, now, 'worktree')])];
export function outsideWrite({changed = [], write = [], gatesConfig = null} = {}) {
  const outside = [...new Set(changed)].filter(p => !pathIn(p, write));
  if (!outside.length) return {stop: false, extra: []};
  const unsafe = outside.filter(p => !pathIn(p, [p]));
  if (unsafe.length) return {stop: true, kind: 'unsafe-target', paths: unsafe, why: `the return touched protected or unsafe paths outside its Write list: ${listed(unsafe)}`};
  const prot = gatesConfig ? protectedSurfaceTouched(outside, [], gatesConfig) : null;
  if (prot?.protected) return {stop: true, kind: 'protected-surface', paths: prot.matchedPaths.length ? prot.matchedPaths : outside, why: `protected surface touched: ${prot.reasons.join('; ')}`};
  return {stop: false, extra: outside};
}
// An evidence entry with its files outside Write listed under `## Extra files`, each with the reason the worker gave or a default one.
export function withExtraFiles(raw, extra = []) {
  if (!extra.length || /^## Extra files\s*$/m.test(raw)) return raw;
  const given = new Map(parseExtraFiles(raw).map(x => [x.path, x.reason]));
  return `${raw.trimEnd()}\n\n## Extra files\n${extra.map(p => `- ${p}: ${given.get(p) || 'adjacent edit outside the Write list (for delivery review)'}`).join('\n')}\n`;
}

export const findingLinesOf = e => joinFindings(e.body).split('\n').filter(l => /^- \[[^\]]+\]/.test(l));
export function settledFindings(earlier, last) {
  const settled = [`Entry ${last.number} (${hv(last, 'route')}):`, ...(findingLinesOf(last).length ? findingLinesOf(last) : ['no finding lines'])];
  if (earlier.length > 1) settled.push('', `The findings of the earlier entries ${earlier.slice(0, -1).map(e => e.number).join(', ')} were settled before entry ${last.number}.`);
  return settled;
}
export const packetDiffSection = ({from, to, diff}) => ({heading: `Diff since the earlier review (${from}..${to})`, body: diff ? fence(diff, 'diff').join('\n') : 'no changes'});

export const STARTING_MINUTES = {research: 10, 'plan-review': 20, 'delivery-review': 20, tasks: 20, planning: 20};
export const expectedFrom = ({unit, given}) => given != null ? {minutes: Number(given), source: 'given'} : {minutes: STARTING_MINUTES[unit] ?? 20, source: 'starting figure'};
export const expectedWords = (unit, e) => e.source === 'given' ? 'as given with the hand-over' : `the starting figure for ${unit}; none recorded, five are needed to measure it`;

export function resultProblem(h, text) {
  if (text === null) return 'the worker wrote no result file';
  let ledger;
  try { ledger = parseLedger(text); } catch (e) { return `the result does not parse as ledger entries: ${firstLine(e)}`; }
  if (ledger.title !== '') return 'the result holds text before its first entry';
  const tpl = TEMPLATE[h.unit], want = h.unit === 'tasks' ? h.numbers.length : 1;
  if (ledger.entries.length !== want) return `the result holds ${ledger.entries.length} entries; ${want} ${want === 1 ? 'was' : 'were'} asked for`;
  const fields = {kind: tpl.entry, record: tpl.id, ...(tpl.id === 'plan-ledger' ? {plan: h.plan ?? ''} : {}), action: h.action};
  for (const e of ledger.entries) {
    for (const [k, v] of Object.entries(fields)) if (hv(e, k) !== v) return `entry ${e.number ?? '?'}: its "${k}" is "${hv(e, k)}", not "${v}"`;
    if (!hv(e, 'summary')) return `entry ${e.number ?? '?'}: its summary is empty`;
  }
  if (h.unit === 'tasks') {
    const got = ledger.entries.map(e => hv(e, 'task')).sort().join(','), asked = h.numbers.map(String).sort().join(',');
    if (got !== asked) return `the result is for the tasks ${got}; the tasks asked were ${asked}`;
  }
  if (REVIEWS.includes(h.unit)) {
    const bad = reviewFindingProblems(ledger.entries[0].body, h.unit);
    if (bad.length) return bad[0];
  }
  return null;
}
export function resultSummary(text) {
  const found = findingsOf(text).filter(f => f.status === 'open' || f.status === 'note').map(f => f.line);
  const did = (/^## (?:Done|Read|Answer)\n+([\s\S]*?)(?=\n## |$)/m.exec(text)?.[1] ?? '').split('\n').filter(x => x.trim()).slice(0, 3);
  return [...(found.length ? ['findings:', ...found] : ['findings: none']), ...(did.length ? ['did:', ...did.map(x => `  ${x.length > 160 ? x.slice(0, 159) + '…' : x}`)] : [])];
}
export function costLine(cost, w) {
  if (cost) return `cost: ${cost}`;
  if (!w) return 'cost: not reported by the launcher';
  const t = w.tokens;
  return `cost: ${w.cost === null ? `unpriced, no price for ${w.model || 'the model'}` : `$${w.cost.toFixed(2)}`} (from the session log: ${t.input} in, ${t.cacheWrite} cache-write, ${t.cacheRead} cache-read, ${t.output} out)`;
}
export function parseExtraFiles(text) {
  const sec = part(text, /^## Extra files\s*$/, /^## /), out = [];
  if (!sec) return out;
  for (const line of sec.split('\n').slice(1)) {
    const m = /^-\s+([^:]+):\s*(.*)$/.exec(line.trim());
    if (m) { const p = m[1].trim().replace(/^`([^`]+)`$/, '$1').replace(/^\.\//, ''); if (p) out.push({path: p, reason: m[2].trim()}); }
  }
  return out;
}
const approvedHashOf = body => /^plan\.exceptions:[ \t]*(sha256:[0-9a-f]+)[ \t]*$/m.exec(body)?.[1] ?? null;
export function exceptionContextOf({ledgerText, planText, slots}) {
  let entries = []; try { entries = parseLedger(ledgerText ?? '').entries; } catch { /* preview */ }
  const ap = realApprovalOf(entries, false);
  let text = '', currentHash = null;
  try { text = parseChangeSections(planText ?? '').plan.exceptions; currentHash = hashExecutionExceptions(text); } catch { /* reported by plan check */ }
  if (!ap) return {slots, exceptions: {text, phase: 'preview'}};
  return {slots, exceptions: {text, phase: 'approved', approvedHash: approvedHashOf(part(ap.body ?? '', /^## Approved\s*$/, /^## /) ?? ''), currentHash}};
}

const firstFail = checks => checks.find(([bad]) => bad)?.[1] ?? null;
const nonEmpty = v => typeof v === 'string' && v.trim() !== '';
const isSingleHand = (kind, route, body) => kind === 'owner-answer' || route === 'single-hand exception' || /^- hand:[ \t]*/m.test(body ?? '');
const cleanStr = v => String(v ?? '').trim();
function validateExceptionTarget(launch) {
  if (!launch || (launch.unit && launch.unit !== 'tasks')) return {ok: false, why: 'only task launches can be covered by a plan execution exception'};
  const provider = cleanStr(launch.provider), model = cleanStr(launch.model), effort = cleanStr(launch.effort).toLowerCase();
  const why = firstFail([[!Number.isInteger(launch.task) || launch.task <= 0, 'launch has no valid task number'], [!nonEmpty(launch.taskHash), 'launch has no taskHash'], [!provider || !model || !effort, 'launch has no resolved provider, model and effort']]);
  return why ? {ok: false, why} : {ok: true, task: launch.task, provider, model, effort};
}
function validateExceptionApproval(entry, approvalCommit, apTaskHash) {
  if (!entry || typeof entry !== 'object') return {ok: false, why: 'no approval entry'};
  const kind = hv(entry, 'kind'), route = hv(entry, 'route'), approved = hv(entry, 'approved'), ownerWords = hv(entry, 'authority').trim();
  const why = firstFail([
    [isSingleHand(kind, route, entry.body), 'single-hand exception entries cannot be replayed without fresh --owner words'],
    [kind !== 'approval', `entry kind "${kind || 'unknown'}" does not authorize execution exceptions`],
    [['findings', 'blocked', 'withdrawn'].includes(route), `route "${route}" does not authorize execution exceptions`],
    [!approved || INTENT_ONLY.includes(approved), 'planning-only approval does not authorize execution exceptions'],
    [!ownerWords, 'approval entry has no owner authority words'],
    [!nonEmpty(approvalCommit), 'approval entry has no committed approvalCommit'],
    [!apTaskHash, 'task is absent at approval commit'],
  ]);
  return why ? {ok: false, why} : {ok: true, ownerWords, approvalCommit: approvalCommit.trim()};
}
function validateExceptionMatch(entry, headPlanText, target) {
  const approvedBody = part(entry.body ?? '', /^## Approved\s*$/, /^## /) ?? '';
  const approvedExceptionsHash = approvedHashOf(approvedBody);
  let headSections; try { headSections = parseChangeSections(headPlanText); } catch (e) { return {ok: false, why: `plan at HEAD cannot be parsed: ${firstLine(e)}`}; }
  if (!approvedExceptionsHash) return {ok: false, why: 'approval entry has no plan.exceptions hash'};
  if (approvedExceptionsHash !== hashExecutionExceptions(headSections.plan.exceptions)) return {ok: false, why: 'Execution exceptions changed since approval'};
  const shownBody = part(entry.body ?? '', /^## Shown to the owner\s*$/, /^## /) ?? '';
  const candidates = [...parseExceptionTuples(headSections.plan.exceptions), ...parseExceptionTuples(shownBody), ...parseExceptionTuples(approvedBody)];
  if (!exceptionCovers(candidates, target)) return {ok: false, why: `no structured execution exception covers task ${target.task} on ${target.provider} ${target.model} (${target.effort})`};
  return {ok: true, exceptionsHash: approvedExceptionsHash};
}
export function validateExceptionLaunch({launch, entry, approvalCommit, apTaskHash, headPlanText} = {}) {
  const target = validateExceptionTarget(launch);
  if (!target.ok) return target;
  const approval = validateExceptionApproval(entry, approvalCommit, apTaskHash);
  if (!approval.ok) return approval;
  const match = validateExceptionMatch(entry, headPlanText, target);
  if (!match.ok) return match;
  return {ok: true, ownerWords: approval.ownerWords, approvalCommit: approval.approvalCommit, exceptionsHash: match.exceptionsHash};
}

// Questions ({pos, raw}: their position in the draft) and the reports answering them, numbered from `first` (the first free research number);
// a report answering handed questions gets an `answers` naming the committed numbers of the positions it answered, or every question when it names none.
export function prepareResearchCommitEntries(first, questions, reports, {date, session, concerns = 'research', action = 'standalone', route = 'standalone'}) {
  const prepare = (raw, number) => Object.entries({entry: number, action, route, authority: 'none needed', date, session, concerns: concerns ?? (hv(parseLedger(raw).entries[0] ?? {header: []}, 'concerns') || 'research')})
    .reduce((text, [key, value]) => setHeader(text, key, String(value)), raw);
  const numbered = questions.map((q, i) => ({...q, number: first + i}));
  const answersOf = raw => { const named = String(hv(parseLedger(raw).entries[0] ?? {header: []}, 'answers')).split(/\D+/).filter(Boolean).map(Number), hit = numbered.filter(q => named.includes(q.pos)); return (hit.length ? hit : numbered).map(q => q.number).join(', '); };
  return {questions: numbered.map(q => prepare(q.raw, q.number)), reports: reports.map((raw, i) => prepare(numbered.length && hv(parseLedger(raw).entries[0] ?? {header: []}, 'kind') === 'report' ? setHeader(raw, 'answers', answersOf(raw)) : raw, first + numbered.length + i))};
}
