// Pure hand-over decisions and text composition from hand.mjs. No I/O imports.
import {parseLedger} from './records-core.mjs';
import {TASK_SLOTS} from './profiles.mjs';
import {PLAN_FORMAT, assignmentOf, pathIn, lineDiff, parsePlan, FACTORS} from './plan.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv, firstLine} from './target-core.mjs';
import {findingsOf as coreFindingsOf, idOf} from './finding-core.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {parseChangeSections, hashExecutionExceptions} from './section-hash.mjs';
import {usableSnapshot, changedPaths, currentDeliveryReview, deliveryCorrections} from './deliver-core.mjs';
import {evaluateTaskExecution} from './gates-core.mjs';
import {parseExceptionTuples, exceptionCovers} from './models-core.mjs';

const hasTask = (xs, n) => xs instanceof Set ? xs.has(n) : Array.isArray(xs) && xs.includes(n);
export function planCapabilityDeltas(plan) {
  const raw = plan?.intent?.capabilityDeltas;
  return raw && !/^none\b/i.test(String(raw).trim()) ? [raw] : [];
}
export function planRatingsOf(plan) {
  const r = plan?.ratings ?? {};
  if (r.present) {
    return {
      risk: r.risk?.rating || 'high',
      openness: r.openness?.rating || 'high',
      reach: r.reach?.rating || 'high',
    };
  }
  const lvl = plan?.review?.level ?? '';
  if (lvl === 'challenge') return {risk: 'high', openness: 'high', reach: 'high'};
  if (lvl === 'review') return {risk: 'middle', openness: 'middle', reach: 'low'};
  return {risk: 'low', openness: 'low', reach: 'low'};
}
function assertAdmissionInputs({gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}) {
  if (!gatesConfig || typeof gatesConfig !== 'object') throw new Error('Gate 5 admission requires gatesConfig');
  if (!Number.isInteger(pendingCount) || pendingCount < 0) throw new Error('Gate 5 admission requires a non-negative integer pendingCount');
  if (reopenedTasks === undefined || reopenedTasks === null) throw new Error('Gate 5 admission requires reopenedTasks');
  if (freshWarmTasks === undefined || freshWarmTasks === null) throw new Error('Gate 5 admission requires freshWarmTasks');
}
export function admitTaskExecution(task, {plan, gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}) {
  assertAdmissionInputs({gatesConfig, pendingCount, reopenedTasks, freshWarmTasks});
  const a = assignmentOf(task, {actions: task.actions});
  return evaluateTaskExecution({
    where: task.where ?? '',
    verify: a.verify || 'command',
    files: a.write,
    capabilityDeltas: planCapabilityDeltas(plan),
    ratings: planRatingsOf(plan),
    pendingCount,
    taskCount: pendingCount,
    reopened: hasTask(reopenedTasks, task.n),
    freshWarmAnchor: hasTask(freshWarmTasks, task.n),
  }, gatesConfig);
}

// The actions each unit may be handed from, the template of its result, and the workflow of its role.
export const TEMPLATE = {research: {id: 'research', entry: 'report'}, tasks: {id: 'plan-ledger', entry: 'evidence'},
  'plan-review': {id: 'plan-ledger', entry: 'plan-review'}, 'delivery-review': {id: 'plan-ledger', entry: 'delivery-review'}};
// The draft of the calling action that a returned result goes into.
export const DRAFT = {research: 'research.report.md', tasks: 'plan-ledger.evidence.md', 'plan-review': 'plan-ledger.plan-review.md', 'delivery-review': 'plan-ledger.delivery-review.md'};
export const ID = /^(planning|research|tasks|plan-review|delivery-review)-\d{14}(-\d+)?$/;
export const REVIEWS = ['plan-review', 'delivery-review'];

export const fence = (body, lang = 'markdown') => { const n = Math.max(4, ...[...String(body).matchAll(/`+/g)].map(m => m[0].length + 1)), f = '`'.repeat(n); return [f + lang, String(body).replace(/\n+$/, ''), f]; };
// A returned result as it is compared and filed: blank lines at either end and one code fence's worth of wrapper are taken off, and so is a
// blockquote a worker put round a result it quoted, fence and all (each round taken off in turn, until neither is left).
export function normalResult(text) {
  if (text === null) return null;
  const trim = ls => { let i = 0, j = ls.length; while (i < j && ls[i].trim() === '') i++; while (j > i && ls[j - 1].trim() === '') j--; return ls.slice(i, j); };
  let ls = trim(String(text).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n'));
  for (let again = true; again && ls.length;) {
    again = false;
    if (ls.every(l => l.trim() === '' || /^>/.test(l))) { ls = trim(ls.map(l => l.replace(/^> ?/, ''))); again = true; }
    const open = /^(`{3,})[\w+.-]*[ \t]*$/.exec(ls[0] ?? ''), close = ls.length > 1 ? /^(`{3,})[ \t]*$/.exec(ls.at(-1)) : null;
    if (open && close && close[1].length >= open[1].length) { ls = trim(ls.slice(1, -1)); again = true; }
  }
  return ls.length ? ls.join('\n') + '\n' : '';
}
// A packet over PART_MAX characters is written as numbered part files, each cut at a heading or a blank line (the host's reading tool stops
// at 50 KB, so a part is read whole). The last part ends with `tail`, the result section, which is never cut.
export const PART_MAX = 36000;
export function splitPacket(body, tail = '', max = PART_MAX) {
  if (body.length + tail.length <= max) return [body + tail];
  const lines = body.split('\n'), parts = [];
  for (let i = 0; i < lines.length;) {
    let size = 0, j = i, head = -1, blank = -1;
    while (j < lines.length && size + lines[j].length + 1 <= max) {
      size += lines[j++].length + 1;
      if (j < lines.length) { if (/^#{1,6} /.test(lines[j]) && size >= max / 2) head = j; else if (lines[j - 1].trim() === '') blank = j; }
    }
    if (j >= lines.length) { parts.push(lines.slice(i).join('\n')); break; }
    const cut = head > i ? head : blank > i ? blank : Math.max(j, i + 1);
    parts.push(lines.slice(i, cut).join('\n') + '\n'); i = cut;
  }
  if (parts.at(-1).length + tail.length <= max) parts[parts.length - 1] += tail; else parts.push(tail);
  return parts;
}
// What the launch prompt says of the packet's size: its lines, or for a long one the part files to read in order.
export function sizeOf(packet, files = []) {
  if (files.length > 1) return `It is in ${files.length} parts: read ${files.join(', ')} in order, each whole.`;
  return `It is ${packet.replace(/\n$/, '').split('\n').length.toLocaleString('en-US')} lines.`;
}

// "1,2" → [1, 2], or null when it is not a list of positive numbers.
export function numbersOf(s) {
  if (s === undefined || s === null) return undefined;
  const parts = String(s).split(',').map(x => x.trim());
  if (!parts.length || parts.some(x => !/^[1-9]\d*$/.test(x))) return null;
  return [...new Set(parts.map(Number))];
}
// From the line matching `from`, up to the next line matching `to` (the heading line included).
function part(text, from, to) {
  const lines = String(text ?? '').split('\n'), i = lines.findIndex(l => from.test(l));
  if (i < 0) return null;
  const j = lines.findIndex((l, k) => k > i && to.test(l));
  return lines.slice(i, j < 0 ? lines.length : j).join('\n').trimEnd();
}
// The `### …` blocks of a `## <name>` part: [{title, text}].
function blocksOf(text, name) {
  let sec;
  if (name === 'Tasks' && isChangeFormat(text)) {
    try { sec = parseChangeSections(text).plan.tasks || null; } catch { sec = null; }
  } else {
    sec = part(text, new RegExp(`^## ${name}\\s*$`), /^## /);
  }
  const out = [];
  if (sec === null) return out;
  for (const l of sec.split('\n').slice(1)) {
    const h = /^### (.*)$/.exec(l);
    if (h) out.push({title: h[1].trim(), lines: [l]}); else if (out.length) out.at(-1).lines.push(l);
  }
  return out.map(b => ({title: b.title, text: b.lines.join('\n').trimEnd()}));
}
export const taskBlockOf = (text, n) => blocksOf(text, 'Tasks').find(x => new RegExp(`^${n}\\.`).test(x.title)) ?? null;
const findingsOf = text => coreFindingsOf(parseLedger, text);

// ---- the inputs of each unit: [{heading, body}]
// Pure packet composition for research questions over plain text and draft facts; the wrapper reads the draft file.
export function researchPacket({dir, text, drafts = {}, questions, file = 'research.question.md'}, {sha1} = {}) {
  const no = why => refuse('no-questions', 'retry-safe', why, NOTHING_WRITTEN);
  if (text === null) throw no(`there is no draft ${file} in ${dir}; draft the questions there first.`);
  if (drafts?.[file] && sha1(text) === drafts[file].sha1) throw no(`the draft ${file} is not filled in; draft the questions first.`);
  let entries;
  try { const l = parseLedger(normalResult(text)); if (l.title !== '') throw new Error('it holds text before its first entry'); entries = l.entries; } catch (e) { throw no(`${file}: ${firstLine(e)}.`); }
  if (!entries.length) throw no(`${file} holds no question.`);
  const picks = questions === undefined ? entries.map((_, i) => i + 1) : questions;
  if (picks === null) throw no('--questions takes positions like 1,2.');
  for (const n of picks) if (n > entries.length) throw no(`there is no question ${n}: ${file} holds ${entries.length}.`);
  return {numbers: picks, inputs: picks.map(n => ({heading: `Question ${n}`, body: fence(entries[n - 1].raw).join('\n')}))};
}
// Pure packet composition for tasks over plain plan text, parsed plan, ledger and pre-read item/kit facts.
export function tasksPacket({text, plan, tasks, commit, planFormat, itemCaps = [], kt = null, ledgerText = '', pinned = null, gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}, {sha1} = {}) {
  assertAdmissionInputs({gatesConfig, pendingCount, reopenedTasks, freshWarmTasks});
  const no = why => refuse('no-such-task', 'retry-safe', why, NOTHING_WRITTEN);
  if (tasks === undefined) throw no('tasks are handed by number: give --tasks <n,…>.');
  if (tasks === null) throw no('--tasks takes task numbers like 1,2.');
  const have = plan.tasks.map(x => x.n);
  for (const n of tasks) if (!have.includes(n)) throw no(`the plan has no task ${n}; its tasks are ${have.join(', ') || 'none'}.`);
  // Gate 5 admission: a task admitted as in-context stays with the planner; reopened or forced-worker tasks are admitted for workers.
  const mine = [...new Set(tasks)].filter(n => admitTaskExecution(plan.tasks.find(x => x.n === n), {plan, gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}).mode === 'in-context');
  if (mine.length) throw refuse('planner-only', 'retry-safe', `task ${mine.join(', ')} names ${mine.length === 1 ? 'its' : 'their'} Where line as here: the planner does ${mine.length === 1 ? 'it' : 'them'}, and a hand cannot take that over; hand only the tasks a worker owns, and do ${mine.length === 1 ? 'this one' : 'these'} yourself.`, NOTHING_WRITTEN);
  // Tasks that call for different profiles are not handed in one call: the refusal says which go together.
  const profileOf = n => plan.tasks.find(x => x.n === n).profile, nameOf = n => profileOf(n)?.name ?? 'executor';
  if (new Set(tasks.map(nameOf)).size > 1) {
    const groups = new Map(); for (const n of [...new Set(tasks)]) groups.set(nameOf(n), [...(groups.get(nameOf(n)) ?? []), n]);
    throw no(`tasks ${[...new Set(tasks)].join(',')} call for different profiles, so they are not handed together; hand each group on its own: ${[...groups].map(([p, ns]) => `${ns.join(',')} (${p})`).join('; ')}.`);
  }
  // Every worker task is handed on its own: its return is checked against the terms pinned with it now, which a batch would blur.
  const picked = tasks.map(n => plan.tasks.find(x => x.n === n));
  if (picked.length > 1)
    throw no(`tasks ${tasks.join(',')} are a batch, and a task is handed on its own so that its return can be checked: hand one task per call, and the other tasks separately.`);
  // Every worker task is pinned with the commit, its identity, its fixed terms, its exact boundaries, its proof and its actions, so that its return
  // is checked against what was committed and what the tree held before the worker started (never against a guess at HEAD alone).
  const blocks = blocksOf(text, 'Tasks'), one = picked.length === 1 ? picked[0] : null,
    block = one ? taskBlockOf(text, one.n) : null;
  const assignment = block
    ? {...assignmentOf(one, {actions: one.actions}), commit, taskSha1: sha1(block.text)} : null;
  const inputs = [], rows = [], parts = [];
  for (const n of tasks) {
    const b = blocks.find(x => new RegExp(`^${n}\\.`).test(x.title));
    if (!b) throw no(`the plan's text has no block "### ${n}." for task ${n}; write its heading as "### ${n}. <title>".`);
    inputs.push({heading: `Task ${n}`, body: fence(b.text).join('\n')});
    const realizes = plan.tasks.find(x => x.n === n).realizes.toLowerCase();
    for (const r of plan.shown.rows) if (realizes.includes(r.requirement.toLowerCase()) && !rows.includes(r.raw)) rows.push(r.raw);
    for (const label of ['What changes where', 'Decisions']) if (realizes.includes(label.toLowerCase()) && plan.meaning[label] && !parts.includes(label)) parts.push(label);
  }
  // An eligible task's fixed terms are shown with its packet, in the form its return is checked against: the command it runs and what that shows.
  if (assignment) inputs.push({heading: `The pinned terms of task ${assignment.task}`, body: [...(assignment.proof.command === null ? [] : [`- Command: \`${assignment.proof.command}\``]), ...(assignment.proof.expected === null ? [] : [`- Expected: ${assignment.proof.expected}`]), `- Write: ${assignment.write.join(', ') || 'none'}`, `- Read: ${assignment.read.join(', ') || 'none'}`].join('\n')});
  // The worker is given the rows of the scenario table for the requirements its tasks realize, and any other part they name.
  if (rows.length) inputs.push({heading: 'Meaning: How each scenario is shown (the rows for the requirements these tasks realize)', body: [...plan.shown.head, ...rows].join('\n')});
  for (const label of parts) inputs.push({heading: `Meaning: ${label}`, body: plan.meaning[label]});
  if (kt) inputs.push(kt);
  const found = findingsOf(ledgerText);
  let ledger = []; try { ledger = parseLedger(ledgerText).entries; } catch { /* none */ }
  const kindOf = n => hv(ledger.find(e => e.number === n) ?? {header: []}, 'kind');
  const notes = found.filter(f => f.status === 'note' && kindOf(f.entry) === 'plan-review').map(f => `Entry ${f.entry}: ${f.line}`);
  if (notes.length) inputs.push({heading: 'Notes from the plan review', body: notes.join('\n')});
  // Handed again after a delivery review with findings: only the lines linked to this hand's approved tasks, under the correction's pinned map.
  // Without a pinned map (an older settlement) the earlier lines stand, so a hand is never left without the reason it was reopened.
  const dr = ledger.filter(e => hv(e, 'kind') === 'delivery-review').at(-1);
  const handedLines = f => {
    if (!pinned) return true;
    const d = pinned.map.get(idOf(f));
    return !!d && d.tasks.some(n => tasks.includes(n));
  };
  const fix = dr && hv(dr, 'route') === 'findings' ? found.filter(f => f.entry === dr.number && (f.status === 'open' || f.status === 'note' || (f.status === 'corrected' && /touches: *delivery\b/.test(f.text))) && handedLines(f)).map(f => f.line) : [];
  if (fix.length) inputs.push({heading: `Delivery review entry ${dr.number}: the lines to fix`, body: fix.join('\n')});
  return {numbers: tasks, inputs, taskProfile: profileOf(tasks[0]), assignment, intro: 'The actions on a task\'s "Actions:" line are approved; take only those actions. A task without the line has none. Stop before any other action that needs the owner\'s yes and return it as an open finding.'};
}
// ---- the loop-owned hand-over of an eligible task (plan mechanical-execution-loop, tasks 3-5; docs/hand-over.md)
// A loop-dispatched hand belongs to the loop, not to a planner's turn: it gets no planner notice or timed wake-up, and its valid result comes back
// to the loop instead of being appended to the change's evidence draft. The loop files the one settled entry itself, after it has run the task's
// proof in code. A hand without this identity keeps every guard that keeps a worker's result from being filed by whoever finds it.
export const LOOP_OWNER = 'loop';
export const isLoopHand = h => h?.owner === LOOP_OWNER;
// What the loop records of itself with a hand: its run, the task, the attempt and the profile of that attempt. Nothing else of the loop is put in
// the hand; the policy decides which profile may run, and validation checks that it is one of the known profiles.
export function loopIdentity(loop) {
  const no = why => refuse('bad-loop-hand', 'retry-safe', `the loop's hand ${why}.`, NOTHING_WRITTEN);
  if (!loop || typeof loop !== 'object' || Array.isArray(loop)) throw no('needs its run, task, attempt and profile');
  const {run, task, attempt, profile} = loop, pos = n => Number.isInteger(n) && n > 0;
  if (typeof run !== 'string' || !run.trim()) throw no('has no run name');
  if (!pos(task)) throw no(`names task "${task}", and a task is a positive whole number`);
  if (!pos(attempt)) throw no(`names attempt "${attempt}", and an attempt is a positive whole number`);
  if (!TASK_SLOTS.includes(profile)) throw no(`runs on "${profile}", which is not a slot; name one of ${TASK_SLOTS.join(', ')}`);
  const text = v => (typeof v === 'string' && v.trim() ? v : null);
  return {run, task, attempt, profile, failure: text(loop.failure), diff: text(loop.diff)};
}
// A bounded piece of a loop packet: the failure output and the current diff are cut so that a cheap executor is not handed an unbounded log.
export const LOOP_MAX = 4000;
const boundedText = (v, max = LOOP_MAX) => {
  const s = String(v ?? '').replace(/\s+$/, '');
  return s.length > max ? `${s.slice(0, max)}\n… (cut after ${max} characters)` : s;
};
// The packet of one eligible task dispatched by the loop: the task's scope, the files it may write and read, its approved proof, and on a retry
// only the bounded failure and current diff. The plan, its ledger and the handing conversation are left out: a cheap executor gets nothing else.
export function loopPacket(a, {steps = '', attempt = 1, failure = null, diff = null, corrections = []} = {}) {
  if (!a || typeof a !== 'object' || a.task === undefined || a.task === null) throw new Error('a loop packet needs the task it dispatches');
  // Only the correction lines the pinned map links to this task, bounded: a cheap executor gets the reason it was reopened, nothing else of the ledger.
  const fix = (Array.isArray(corrections) ? corrections : []).slice(0, 20).join('\n');
  const fixText = fix.length > 2000 ? `${fix.slice(0, 2000)}\n… (cut after 2000 characters)` : fix;
  const out = ['Nothing else of the change is given to you: no plan, no ledger, no earlier conversation.', '',
    `## Task ${a.task}${a.title ? `. ${a.title}` : ''}`, '',
    String(steps ?? '').trim() || a.title || '', ...(fixText ? ['', `## The delivery review's lines to fix for task ${a.task}`, '', fixText] : []), '',
    `## The pinned terms of task ${a.task}`, '',
    `- Command: \`${a.proof?.command ?? ''}\``,
    `- Expected: ${a.proof?.expected ?? ''}`,
    `- Write: ${(a.write ?? []).join(', ') || 'none'}`,
    `- Read: ${(a.read ?? []).join(', ') || 'none'}`,
    `- Actions: ${(a.actions ?? []).join('; ') || 'none'}`, '',
    'Edit only the Write files or children of Write folders ending in /, and run the Command above. Commit nothing in the change worktree.',
    'If you must touch an unprotected file outside Write, list it under an optional `## Extra files` section in your result as `- <path>: <reason>`.', ''];
  const f = boundedText(failure), d = boundedText(diff);
  if (f || d) {
    out.push(`## The previous attempt (attempt ${attempt})`, '');
    if (f) out.push('The failure:', '', '```text', f, '```', '');
    if (d) out.push('The current diff:', '', '```diff', d, '```', '');
  }
  return out.join('\n');
}
// The inputs of a loop-dispatched eligible task: its minimal packet, its pinned assignment and the state before it started, read exactly as an
// ordinary task hand pins them, so that its return is checked against the same terms.
// Pure packet composition for a loop-dispatched eligible task over plain plan text, ledger and pinned map facts.
export function loopInputsOf({text, plan, loop, commit, kt = null, ledgerText = '', pinned = null, gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}, {sha1} = {}) {
  assertAdmissionInputs({gatesConfig, pendingCount, reopenedTasks, freshWarmTasks});
  const no = why => refuse('not-eligible', 'retry-safe', why, NOTHING_WRITTEN);
  const task = (plan.tasks ?? []).find(x => x.n === loop.task);
  if (!task) throw no(`the plan has no task ${loop.task}.`);
  // Gate 5 admission: an in-context task stays with the planner; reopened or forced-worker tasks are admitted for the loop.
  if (admitTaskExecution(task, {plan, gatesConfig, pendingCount, reopenedTasks, freshWarmTasks}).mode === 'in-context') throw refuse('planner-only', 'retry-safe', `task ${loop.task} names its Where line as here: the planner does it, and the loop cannot dispatch it.`, NOTHING_WRITTEN);
  const block = taskBlockOf(text, loop.task);
  if (!block) throw no(`the plan's text has no block "### ${loop.task}." for task ${loop.task}.`);
  const assignment = {...assignmentOf(task, {actions: task.actions}), commit, taskSha1: sha1(block.text)};
  // The same current selection the ordinary hand reads: only the corrected delivery lines the pinned map links to this task.
  const round = currentDeliveryReview(ledgerText);
  const corrections = pinned && round ? deliveryCorrections(round).filter(f => pinned.map.get(idOf(f))?.tasks.includes(loop.task)).map(f => f.line) : [];
  const inputs = [{heading: `Task ${loop.task}`, body: loopPacket(assignment, {steps: task.stepsText, attempt: loop.attempt, failure: loop.failure, diff: loop.diff, corrections})}];
  if (kt) inputs.push(kt);
  return {numbers: [loop.task], inputs,
    taskProfile: task.profile, assignment, intro: 'The actions on a task\'s "Actions:" line are approved; take only those actions. A task without the line has none. Stop before any other action that needs the owner\'s yes and return it as an open finding.'};
}

// Git records links as blobs and nested repositories as gitlinks. Neither is a writable file or a safe way into a subtree.
function unsafeScope({write, read}, snapshot) {
  const invalid = write.find(p => !pathIn(p, [p]));
  if (invalid !== undefined) return `the Write list includes an unsafe target: ${invalid}`;
  const overlap = read.find(p => pathIn(p, write));
  if (overlap) return `the Write list includes the read-only path ${overlap}`;
  for (const side of ['index', 'worktree']) {
    for (const [path, entry] of Object.entries(snapshot[side])) {
      if (/^(120000|160000) /.test(entry) && (pathIn(path, write) || write.some(g => g.startsWith(`${path}/`))))
        return `the Write list crosses a symbolic link or nested repository at ${path} in the ${side}`;
    }
  }
  return null;
}
// Why an eligible retry cannot be launched over what an earlier attempt left, or null. The retry's fixed terms must be the ones the earlier hand
// pinned, and the state before this hand must differ from the state before that attempt only inside its Write list; a state that cannot be read or
// attributed refuses the launch and never becomes authorization. Nothing is reset: the earlier work stays where it is.
export function retryProblemOf({assignment, now, previous}) {
  if (!usableSnapshot(now)) return 'the current state cannot be checked against the Write list';
  const unsafe = unsafeScope(assignment, now);
  if (unsafe) return unsafe;
  const prev = previous(), p = prev?.assignment;
  if (!p) return null;
  // A taken result whose disposition was never recorded cannot be read: it is not assumed to have been a pass, and the history it would hide
  // stops the retry rather than opening a fresh chain.
  if (prev.state === 'returned' && typeof prev.passed !== 'boolean')
    return `the hand-over ${prev.id} was taken but whether it passed was never recorded, so the history of task ${assignment.task} cannot be verified`;
  const moved = ['task', 'title', 'write', 'read', 'mechanical', 'verify', 'proof', 'actions', 'taskSha1'].filter(k => JSON.stringify(p[k]) !== JSON.stringify(assignment[k]));
  if (moved.length) return `the retry of task ${assignment.task} pins terms that differ from the hand-over ${prev.id}, which did not pass (${moved.join(', ')}), so the two attempts cannot be compared`;
  if (!usableSnapshot(p.snapshot)) return `the hand-over ${prev.id} kept no usable state from before its attempt, so the edits it left cannot be attributed to task ${assignment.task}`;
  let changed;
  try { changed = [...new Set([...changedPaths(p.snapshot, now, 'index'), ...changedPaths(p.snapshot, now, 'worktree')])]; }
  catch (e) { return `the edits the hand-over ${prev.id} left cannot be compared with the state now: ${firstLine(e)}`; }
  const outside = changed.filter(f => !pathIn(f, p.write));
  if (outside.length) return `the hand-over ${prev.id} did not pass and left ${outside.length === 1 ? 'an edit' : 'edits'} outside task ${p.task}'s Write list: ${outside.slice(0, 6).join(', ')}${outside.length > 6 ? ', …' : ''}; this retry does not adopt them, and they are not reset`;
  return null;
}
// The finding lines (with their settlements) of an entry, as the ledger holds them.
export const findingLinesOf = e => e.body.split('\n').filter(l => /^- \[[^\]]+\]/.test(l));
// The earlier review's finding lines and the names of the still-earlier ones, over plain ledger entries.
export function settledFindings(earlier, last) {
  const settled = [`Entry ${last.number} (${hv(last, 'route')}):`, ...(findingLinesOf(last).length ? findingLinesOf(last) : ['no finding lines'])];
  if (earlier.length > 1) settled.push('', `The findings of the earlier entries ${earlier.slice(0, -1).map(e => e.number).join(', ')} were settled before entry ${last.number}.`);
  return settled;
}
// One diff section of a re-review packet: the heading and fenced diff, or that nothing changed.
export function packetDiffSection({from, to, diff}) {
  return {heading: `Diff since the earlier review (${from}..${to})`, body: diff ? fence(diff, 'diff').join('\n') : 'no changes'};
}
// The Meaning section of a re-review packet over plain meaning texts and approval facts.
export function meaningReReview({meaningMoved, sinceMeaning, approved, meaningNow, meaningAtFrom, unapproved}) {
  const M = [];
  if (meaningMoved) M.push('The Meaning changed since the earlier review. Review it where it changed and where the tasks depend on it.', '', ...fence(sinceMeaning.text, 'diff'));
  const wording = !unapproved && approved.text !== null && approved.text !== meaningNow && approved.reasons.length ? approved : null;
  if (wording) {
    if (M.length) M.push('');
    M.push(`Changed in wording only, as the planner says: ${wording.reasons.join('; ')}. Judge that reason.`);
    if (!meaningMoved || approved.text !== meaningAtFrom) M.push('', 'Against the Meaning the owner last approved:', '', ...fence(lineDiff(approved.text, meaningNow).text, 'diff'));
  }
  if (!M.length) M.push(unapproved ? 'Unchanged since the earlier review; the owner has not approved it yet.' : `Unchanged since its approval: ${approved.text !== null && approved.text === meaningNow ? 'yes' : 'no'}.`);
  return M;
}

// ---- the expected time of a worker
// The starting figures, in minutes, until five results of a kind are recorded: measured on this change's own hand-overs (research 2 to 20 minutes, the
// middle 6; a plan review 18), and set above them so that a healthy worker is rarely checked (hand-over.md, "The expected time").
export const STARTING_MINUTES = {research: 10, 'plan-review': 20, 'delivery-review': 20, tasks: 20, planning: 20};
export const ENOUGH_RECORDED = 5;
// The minutes to expect for a kind of work, and where they come from: {minutes, source: 'given' | 'measured' | 'starting figure', n}. `given` (from --minutes) wins; else
// the middle of the recorded times of the kind when five or more are recorded in the repository's history; else the starting figure.
export function expectedFrom({unit, given, times = []}) {
  if (given !== undefined && given !== null) return {minutes: Number(given), source: 'given', n: 0};
  const sorted = [...times].sort((a, b) => a - b), n = sorted.length;
  if (n >= ENOUGH_RECORDED) { const mid = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2; return {minutes: Math.max(1, Math.round(mid * 10) / 10), source: 'measured', n}; }
  return {minutes: STARTING_MINUTES[unit] ?? 20, source: 'starting figure', n};
}
export const expectedWords = (unit, e) => e.source === 'given' ? 'as given with the hand-over'
  : e.source === 'measured' ? `the middle of ${e.n} recorded ${unit} results`
    : `the starting figure for ${unit}; ${e.n === 0 ? 'none' : `only ${e.n}`} recorded, five are needed to measure it`;

// Why a result is not what was asked, or null.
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
  return null;
}
// What a returned result says, in a few lines: its open and noted findings (or "findings: none"), and the first lines of what it did.
export function resultSummary(text) {
  const found = findingsOf(text).filter(f => f.status === 'open' || f.status === 'note').map(f => f.line);
  const m = /^## (?:Done|Read|Answer)\n+([\s\S]*?)(?=\n## |$)/m.exec(text), did = (m?.[1] ?? '').split('\n').filter(x => x.trim()).slice(0, 3);
  return [...(found.length ? ['findings:', ...found] : ['findings: none']), ...(did.length ? ['did:', ...did.map(x => `  ${x.length > 160 ? x.slice(0, 159) + '…' : x}`)] : [])];
}
// The worker's cost line: the launcher's figure, else the worker's session log (priced as `measure` prices it), else "not reported".
export function costLine(cost, w) {
  if (cost) return `cost: ${cost}`;
  if (!w) return 'cost: not reported by the launcher';
  const t = w.tokens;
  return `cost: ${w.cost === null ? `unpriced, no price for ${w.model || 'the model'}` : `$${w.cost.toFixed(2)}`} (from the session log: ${t.input} in, ${t.cacheWrite} cache-write, ${t.cacheRead} cache-read, ${t.output} out)`;
}
// The proof fields a pinned assignment asks its worker to return, written where its entry's "Proof observed" section is: the exact Command and
// Expected the return is checked against, so that a pass cannot quietly substitute weaker criteria.
export function pinProofFields(raw, a) {
  const lines = [a.proof?.command === null || a.proof?.command === undefined ? null : `- Command: ${a.proof.command}`,
    a.proof?.expected === null || a.proof?.expected === undefined ? null : `- Expected: ${a.proof.expected}`].filter(Boolean);
  if (!lines.length) return raw;
  return raw.replace(/(^## Proof observed\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m,
    (all, head) => `${head}${lines.join('\n')}\n\nReturn ${lines.length === 1 ? 'this line' : 'these two lines'} as pinned; a different, missing or repeated one is refused.\n\n`);
}
// Parse optional `## Extra files` lines (`- <path>: <reason>`) from a result entry.
export function parseExtraFiles(text) {
  const sec = part(text, /^## Extra files\s*$/, /^## /);
  if (!sec) return [];
  const out = [];
  for (const line of sec.split('\n').slice(1)) {
    const m = /^-\s+([^:]+):\s*(.*)$/.exec(line.trim());
    if (!m) continue;
    const p = m[1].trim().replace(/^\.\//, ''), reason = m[2].trim();
    if (p) out.push({path: p, reason});
  }
  return out;
}
// The value of each `- <name>:` line of an entry's "Proof observed" section.
function proofFieldOf(entry, name) {
  const body = /^## Proof observed\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(entry?.body ?? '')?.[1] ?? '';
  return [...body.matchAll(new RegExp(`^- ${name}: (.*)$`, 'gm'))].map(m => m[1].trim());
}
// Why a returned result cannot count as a pass for its pinned task, or null. The pinned terms are checked against the committed task, the branch
// against the commit the hand pinned, and the index and the worktree against the state taken before the worker started; both returned proof fields
// must be the pinned ones, once each. A state that cannot be checked is a reason to refuse, never a pass.
export function pinnedProblemOf({h, text}, {head, planText, snapshot, sha1}) {
  const a = h.assignment, no = why => ({why});
  const nowHead = head();
  if (h.head !== nowHead) return no(`the branch moved since the hand: HEAD is ${nowHead.slice(0, 9)}, and the hand pinned ${String(h.head).slice(0, 9)}`);
  const planTextNow = planText(), plan = parsePlan(planTextNow);
  const task = (plan.tasks ?? []).find(x => x.n === a.task), block = taskBlockOf(planTextNow, a.task);
  if (!task || !block) return no(`the committed plan no longer holds task ${a.task}, so its pinned terms cannot be checked`);
  const cur = {...assignmentOf(task, {actions: task.actions}), taskSha1: sha1(block.text)};
  const moved = ['task', 'title', 'write', 'read', 'mechanical', 'verify', 'proof', 'actions', 'taskSha1'].filter(k => JSON.stringify(cur[k]) !== JSON.stringify(a[k]));
  if (moved.length) return no(`the committed task's terms changed since the hand (${moved.join(', ')}), so the pinned criteria no longer apply`);
  if (!usableSnapshot(a.snapshot)) return no(`the state before the hand cannot be read: the pinned baseline is absent or malformed, so neither side of the return can be compared with it`);
  let now;
  try { now = snapshot(); } catch (e) { return no(`the index and the worktree cannot be checked against the pin: ${firstLine(e)}`); }
  const indexChanged = changedPaths(a.snapshot, now, 'index');
  const worktreeChanged = changedPaths(a.snapshot, now, 'worktree');
  const changed = [...new Set([...indexChanged, ...worktreeChanged])];
  const unsafe = unsafeScope(a, now);
  if (unsafe) return no(unsafe);
  const outside = changed.filter(f => !pathIn(f, a.write));
  const pinned = [['Command', a.proof.command], ['Expected', a.proof.expected]].filter(([, want]) => want !== null && want !== undefined);
  for (const [name, want] of pinned) {
    const got = proofFieldOf(parseLedger(text).entries[0], name);
    if (!got.length) return no(`the returned proof has no ${name} field; the pinned ${name} must be returned exactly, or the return cannot count`);
    if (got.length > 1) return no(`the returned proof holds ${got.length} ${name} fields; the pinned ${name} is returned once`);
    if (got[0] !== want) return no(`the returned ${name} differs from the pinned terms: "${got[0]}" is not "${want}"`);
  }
  if (outside.length) {
    const why = `the return changed ${outside.length === 1 ? 'a file' : 'files'} outside the task's Write list: ${outside.slice(0, 6).join(', ')}${outside.length > 6 ? ', …' : ''}`;
    if (isLoopHand(h) && (a.write ?? []).length > 0) {
      const idxSet = new Set(indexChanged), wtSet = new Set(worktreeChanged);
      const statuses = Object.fromEntries(outside.map(f => [f, idxSet.has(f) && wtSet.has(f) ? 'both' : idxSet.has(f) ? 'staged' : wtSet.has(f) ? 'unstaged' : 'unknown']));
      const entryBody = parseLedger(text).entries[0]?.body ?? text;
      const declared = parseExtraFiles(entryBody);
      const diffHash = sha1(JSON.stringify({head: nowHead, outside: [...outside].sort(), statuses}));
      return {
        why,
        loopOutside: {
          outside,
          statuses,
          declared,
          head: nowHead,
          terms: {task: a.task, write: a.write, read: a.read, proof: a.proof, taskSha1: a.taskSha1},
          diffHash,
        },
      };
    }
    return no(why);
  }
  return null;
}

// The one pure close decision and wording for a worker session, over plain inputs. The styles keep the exact wording and branches of the call sites:
// `worker` is the idempotent loop close, `filed` is afterTakeIn, `rehand` is closing a failed hand-over before retiring it, and `end` is endHands.
// Without a close result it says whether to call the host (`call`); with one it formats the outcome. It returns {state, call, ok, closed, did, pid, line}.
export function closeDecision({style = 'worker', id = null, unit = null, closed = false, ref = null, hasLauncher = false, result = null} = {}) {
  const r = ref ? String(ref) : null;
  const base = {state: 'call', call: false, ok: false, closed: false, did: false, pid: false, line: null};
  if (style !== 'filed' && closed === true) return {...base, state: 'already-closed', ok: true, closed: true};
  if (!r) return {...base, state: 'no-ref', closed: closed === true};
  if (result === null) {
    if (style === 'worker' && r.startsWith('pid:')) return {...base, state: 'pid', pid: true, line: `the worker of ${id} is the process ${r}, not a session: nothing is closed`};
    if (!hasLauncher) {
      if (style === 'worker') return {...base, state: 'no-launcher', line: `session ${r} was not closed: this call has no launcher`};
      if (style === 'end') return {...base, state: 'no-launcher', line: `session ${r} of ${id} was not closed: this call has no launcher`};
      return {...base, state: 'cannot'};
    }
    return {...base, state: 'call', call: true};
  }
  if (result.ok === true) {
    const did = result.did === true;
    if (style === 'worker') return {...base, state: did ? 'ok' : 'already-closed', ok: true, closed: true, did,
      line: did ? `session ${r} closed; its log can still be opened` : `session ${r} was already closed`};
    if (style === 'filed') return {...base, state: 'ok', ok: true, closed: true, did, line: `session ${r} closed; its log can still be opened`};
    if (style === 'rehand') return {...base, state: 'ok', ok: true, closed: true, did, line: `closed the session of the failed hand-over ${id} (${r})`};
    return {...base, state: 'ok', ok: true, closed: true, did, line: did ? `session ${r} of ${id} (${unit})` : null};
  }
  const cannot = result.cannot === true;
  if (cannot) {
    if (style === 'worker') return {...base, state: 'cannot', line: `session ${r} was not closed: ${result.why ?? 'the host did not say why'}`};
    if (style === 'end') return {...base, state: 'cannot', line: `session ${r} of ${id} was not closed: ${result.why}`};
    return {...base, state: 'cannot'};
  }
  if (style === 'worker') return {...base, state: 'failed', line: `session ${r} was not closed: ${result.why ?? 'the host did not say why'}`};
  if (style === 'filed') return {...base, state: 'failed', line: `session ${r} was not closed: ${result.why}`};
  if (style === 'rehand') return {...base, state: 'failed', line: `the session of the failed hand-over ${id} (${r}) was not closed: ${result.why}`};
  return {...base, state: 'failed', line: `session ${r} of ${id} was not closed: ${result.why}`};
}

// The first message of a planner started with no brief: composed from the records (the start record of the change's place and the route's words).
// Simple work (`simple`): the owner's yes to the item covers its plan, which is recorded with no second ask unless it leaves the item or the simple path.
export function plannerBrief(t, {wt, items = [], firstLook = null, owner = null, simple = false}) {
  const look = firstLook && FACTORS.every(f => firstLook[f]?.rating) ? `The Phase 1 ratings for what starts now: ${FACTORS.map(f => `${f} ${firstLook[f].rating}: ${firstLook[f].reason}`).join('; ')}.` : '';
  return [`You are the planner of the change ${t.name}, for the item${items.length === 1 ? '' : 's'} ${items.join(', ') || '(see the start record)'}.`,
    ...(owner ? [`The owner approved what is wanted: "${owner}".`] : []), ...(look ? [look] : []),
    `You own this change to its end, and the owner talks to you here. Work only in its folder, ${wt}.`,
    `Read this brief, then start with: govkit start planning ${t.name}, and do what its card says.`].join('\n') + '\n';
}

// The hash of a plan text's `## Execution exceptions`, in either plan format.
function exceptionsHashOf(planText) {
  if (isChangeFormat(planText)) return hashExecutionExceptions(parseChangeSections(planText).plan.exceptions);
  return hashExecutionExceptions(part(planText, /^## Execution exceptions\s*$/, /^## /) ?? '');
}
// What `checkPlan` is given to judge the Profile of handed tasks against the worker ceiling (plan.mjs, models-core.mjs): before any build approval the
// proposed exact tuples are accepted (`preview`); once the plan ledger holds a build-authorizing approval, its committed `plan.exceptions` hash must match the plan's (`approved`).
export function exceptionContextOf({ledgerText, planText, slots}) {
  let entries = [];
  try { entries = parseLedger(ledgerText ?? '').entries; } catch { /* no usable ledger: preview */ }
  const ap = [...entries].reverse().find(e => hv(e, 'kind') === 'approval' && !['findings', 'blocked', 'withdrawn'].includes(hv(e, 'route')) && hv(e, 'approved') && !['what is wanted', 'the item'].includes(hv(e, 'approved')) && hv(e, 'authority').trim());
  let text = '', currentHash = null;
  try { currentHash = exceptionsHashOf(planText ?? ''); text = isChangeFormat(planText) ? parseChangeSections(planText).plan.exceptions : (part(planText ?? '', /^## Execution exceptions\s*$/, /^## /) ?? ''); } catch { /* unparsable plan: the plan check reports it */ }
  if (!ap) return {slots, exceptions: {text, phase: 'preview'}};
  const approvedBody = part(ap.body ?? '', /^## Approved\s*$/, /^## /) ?? '';
  return {slots, exceptions: {text, phase: 'approved', approvedHash: /^plan\.exceptions:[ \t]*(sha256:[0-9a-f]+)[ \t]*$/m.exec(approvedBody)?.[1] ?? null, currentHash}};
}

// Pure structured execution-exception predicate: validates a worker launch exceeding strong-executor against
// a build-authorizing plan approval entry and its committed `plan.exceptions` hash.
export function validateExceptionLaunch({launch, entry, approvalCommit, apTaskHash, headPlanText} = {}) {
  const no = why => ({ok: false, why});
  if (!launch || (launch.unit && launch.unit !== 'tasks')) return no('only task launches can be covered by a plan execution exception');
  if (!Number.isInteger(launch.task) || launch.task <= 0) return no('launch has no valid task number');
  if (!launch.taskHash || typeof launch.taskHash !== 'string') return no('launch has no taskHash');
  const provider = String(launch.provider ?? 'pi').trim() || 'pi';
  const model = String(launch.model ?? '').trim();
  const effort = String(launch.effort ?? '').trim().toLowerCase();
  if (!model || !effort) return no('launch has no resolved model and effort');

  if (!entry || typeof entry !== 'object') return no('no approval entry');
  const kind = hv(entry, 'kind'), route = hv(entry, 'route'), approved = hv(entry, 'approved'), ownerWords = hv(entry, 'authority').trim();
  if (kind === 'owner-answer' || route === 'single-hand exception' || /^- hand:[ \t]*/m.test(entry.body ?? '')) {
    return no('single-hand exception entries cannot be replayed without fresh --owner words');
  }
  if (kind !== 'approval') return no(`entry kind "${kind || 'unknown'}" does not authorize execution exceptions`);
  if (['findings', 'blocked', 'withdrawn'].includes(route)) return no(`route "${route}" does not authorize execution exceptions`);
  if (!approved || approved === 'what is wanted') return no('planning-only approval does not authorize execution exceptions');
  if (!ownerWords) return no('approval entry has no owner authority words');
  if (!approvalCommit || typeof approvalCommit !== 'string' || !approvalCommit.trim()) return no('approval entry has no committed approvalCommit');
  if (!apTaskHash || launch.taskHash !== apTaskHash) return no('task changed since approval or is absent at approval commit');

  const approvedBody = part(entry.body ?? '', /^## Approved\s*$/, /^## /) ?? '';
  const approvedExceptionsHash = /^plan\.exceptions:[ \t]*(sha256:[0-9a-f]+)[ \t]*$/m.exec(approvedBody)?.[1] ?? null;
  let headExceptionsText = '';
  if (isChangeFormat(headPlanText)) {
    let headSections;
    try { headSections = parseChangeSections(headPlanText); } catch (e) { return no(`plan at HEAD cannot be parsed: ${firstLine(e)}`); }
    const headExceptionsHash = hashExecutionExceptions(headSections.plan.exceptions);
    if (!approvedExceptionsHash) return no('approval entry has no plan.exceptions hash');
    if (approvedExceptionsHash !== headExceptionsHash) return no('Execution exceptions changed since approval');
    headExceptionsText = headSections.plan.exceptions;
  } else {
    headExceptionsText = part(headPlanText, /^## Execution exceptions\s*$/, /^## /) ?? '';
    if (approvedExceptionsHash && approvedExceptionsHash !== hashExecutionExceptions(headExceptionsText)) {
      return no('Execution exceptions changed since approval');
    }
  }

  const shownBody = part(entry.body ?? '', /^## Shown to the owner\s*$/, /^## /) ?? '';
  const candidates = [
    ...parseExceptionTuples(headExceptionsText),
    ...parseExceptionTuples(shownBody),
    ...parseExceptionTuples(approvedBody),
  ];
  if (!exceptionCovers(candidates, {task: launch.task, provider, model, effort})) return no(`no structured execution exception covers task ${launch.task} on ${provider} ${model} (${effort})`);
  return {ok: true, ownerWords, approvalCommit: approvalCommit.trim(), exceptionsHash: approvedExceptionsHash};
}
