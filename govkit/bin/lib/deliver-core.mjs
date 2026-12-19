// Pure delivery decisions and text composition from deliver.mjs. No I/O imports.
import {VERSION as INPUT_VERSION} from './verification-core.mjs';
import {evaluateGates, smokeInput} from './gates-core.mjs';
import {parseLedger} from './records-core.mjs';
import {parseDeclaration, dispositionLine} from './action-core.mjs';
import {findingsOf as coreFindingsOf, touchesOf} from './finding-core.mjs';
import {hv} from './target-core.mjs';
import {parsePlan, assignmentOf, follows} from './plan.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {hashSections} from './section-hash.mjs';
import {groupWarnings, warningLine} from './test-times.mjs';
export {parseDeclaration, dispositionLine};

export const FRESH_OVER_LINES = 400;

const tail = (s, n = 15) => String(s ?? '').replace(/\s+$/, '').split('\n').slice(-n).join('\n');
// What a failing run keeps: every `not ok` line with the first lines of its failure (within a size cap), then the last lines; a run stopped says its output is cut.
const FAILS = {lines: 40, chars: 4000};
export function kept(text, stopped) {
  const L = String(text ?? '').replace(/\s+$/, '').split('\n'), last = tail(text), from = L.length - last.split('\n').length, out = []; let size = 0;
  L.forEach((l, i) => {
    if (i >= from || !/^\s*(not ok|✖)\b/.test(l)) return;
    for (const x of [l, ...L.slice(i + 1, i + 4).filter(y => /^\s+\S/.test(y) && !/^\s*(not ok|✖)\b/.test(y))]) {
      if (out.length >= FAILS.lines || size + x.length > FAILS.chars) return;
      out.push(x); size += x.length + 1;
    }
  });
  return [...(out.length ? [...out, '…'] : []), ...(last ? [last] : []), ...(stopped ? ['(output cut where the run was stopped)'] : [])].join('\n');
}
export const indent = s => String(s).split('\n').map(l => `    ${l}`).join('\n');
export const seconds = ms => Math.round(ms / 100) / 10;
export const how = (r, ceiling) => r.timedOut ? `hang: stopped at ${ceiling} s` : r.signal ? `killed by ${r.signal}` : r.code === null ? 'did not run' : `exit ${r.code}`;
export {tail};

export const section = (e, title) => new RegExp(`^## ${title}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(e.body)?.[1].trim() ?? '';
const list = a => a.length ? a.join(', ') : 'none';

// A run's output compared with the output its Proof line expects, ignoring trailing whitespace: a command passes only
// when what it printed is what the line says it prints.
export const expectedMatches = (output, expected) => {
  const got = String(output ?? '').trim(), want = String(expected ?? '').trim();
  return got === want || got.split('\n').pop().trim() === want;
};
// Whether a successful run of the project's full check command establishes what one Proof command asks for. Pure over plain
// data: the complete command must match (never a shared file name, filter or suite), and the check's ordinary exit-0 success
// must satisfy the stated expectation (a non-zero exit or a stated output is not established by a passing project check).
export function proofCoveredByCheck(spec, command) {
  if (!spec || !Array.isArray(command) || !command.length) return false;
  const expectedExit = spec.exit ?? null;
  if (expectedExit !== null && expectedExit !== 0) return false;
  if (spec.expected !== null && spec.expected !== undefined) return false;
  const text = String(spec.command ?? '').trim();
  if (!text) return false;
  if (command.length === 3 && (command[0] === 'sh' || command[0] === '/bin/sh') && command[1] === '-c') return String(command[2]).trim() === text;
  return command.join(' ') === text && command.every(a => typeof a === 'string' && a !== '' && !/[\s'"\\$`;&|<>()*?[\]{}~#!]/.test(a));
}
// The pure choice for one task's Proof line, before anything runs: prefer an independently recorded proof, then a command the
// project's full check covers (on a known pass, or deferred until this check's project result), otherwise run the pinned
// command. `projectState` is passed, pending, failed, none or unavailable. Execution stays with the caller.
export function chooseProof({commands = [], prior = null, checkCommand = null, projectState = 'none'} = {}) {
  if (prior) return {kind: 'reuse', prior};
  const specs = commands ?? [];
  if (!specs.length) return {kind: 'observation'};
  return {kind: 'commands', commands: specs.map(spec => {
    const covered = proofCoveredByCheck(spec, checkCommand);
    return {spec, action: !covered ? 'run' : projectState === 'passed' ? 'covered' : projectState === 'pending' ? 'defer' : 'run'};
  })};
}

// What a check records of the code it ran on (`- Checked on: …`), so that a later check or the completion can read it: an id of the code, the default
// branch's commit it stood on, and what the project's check did.
export const CHECKED = /^- Checked on: code ([0-9a-f]{40,64}) · default branch (\S+) · project check (.+)$/m;
export const PROJECT_LINE = /^- Project check: .*(?:\n {4}.*)*/m;
// The lines the test times add under the project check line (they are made again from the times, never carried).
export const TIME_LINE = /^ {4}(Time: |Test files over )/;
export const keysOf = mech => new Map([...(/^- Proof lines: (.*)$/m.exec(mech ?? '')?.[1] ?? '').matchAll(/task (\d+) ([0-9a-f]{12})/g)].map(m => [Number(m[1]), m[2]]));
// A recorded "Proofs run" text, by task: {key, text, results}, where each result is typed from what the line states
// (`exit <n>`, `passed`, `hang: stopped at …`, or `observation:`). It is the display only: a reuse is decided by the
// structured `- Inputs:` and `- Verdicts:` lines, never by this prose.
export function proofsByTask(text, keys) {
  const by = new Map();
  for (const chunk of String(text ?? '').split(/\n(?=- task \d+ · )/)) {
    const m = /^- task (\d+) · (.*)/.exec(chunk);
    if (!m) continue;
    const n = Number(m[1]), line = chunk.split('\n')[0], x = by.get(n) ?? {key: keys.get(n), text: '', results: []};
    x.text += `${x.text ? '\n' : ''}${chunk}`;
    if (m[2].startsWith('observation:')) {
      x.results.push({kind: 'observation', command: null, exit: null, expected: null, verdict: 'observation'});
    } else {
      const command = /^`([^`]+)`/.exec(m[2])?.[1] ?? null, expected = / · expected `([^`]+)`$/.exec(line)?.[1] ?? null;
      const stopped = / · (hang: stopped at|timed out after) /.test(line), killed = / · (killed by|did not run) /.test(line);
      const stated = / · exit (\d+) · /.exec(line), passedWord = / · passed · /.test(line);
      const exit = stated ? Number(stated[1]) : passedWord ? 0 : null;
      const verdict = stopped ? 'timed out' : killed ? 'failed' : exit === null ? 'unknown' : exit === 0 ? 'passed' : 'failed';
      x.results.push({kind: 'command', command, exit, expected, verdict});
    }
    by.set(n, x);
  }
  return by;
}
export const flagsOf = mech => /^flags: (.*)$/m.exec(mech)?.[1].split('; ').filter(f => f && f !== 'none') ?? [];
// The typed verdicts a run may record: anything else is unknown, and unknown never passes.
export const KNOWN_VERDICTS = new Set(['passed', 'failed', 'timed out', 'observation', 'unknown']);
const PROJECT_STATES = new Set([...KNOWN_VERDICTS, 'none declared', 'not run']);
// The structured input identity a recorded check carries (`- Inputs:`), or null: a legacy or damaged result.
const INPUTS_LINE = /^- Inputs: version (\d+) · project ([0-9a-f]{64})(.*)$/m;
const VERDICTS_LINE = /^- Verdicts: (.*)$/m;
function inputsOfMech(mech) {
  const m = INPUTS_LINE.exec(mech ?? '');
  if (!m) return null;
  const policy = /· policy (sha256:[0-9a-f]{64})/.exec(m[3])?.[1] ?? null;
  const proofs = {};
  for (const x of m[3].matchAll(/· proof (\d+) ([0-9a-f]{64})/g)) proofs[Number(x[1])] = x[2];
  return {version: Number(m[1]), project: m[2], ...(policy ? {policyDigest: policy} : {}), proofs};
}
export function verdictsOfMech(mech) {
  const m = VERDICTS_LINE.exec(mech ?? '');
  if (!m) return null;
  const body = m[1], p = /(?:^|; )project ([^;]+)/.exec(body), project = p ? p[1].trim() : null;
  if (!PROJECT_STATES.has(project)) return null;
  const tasks = {};
  for (const x of body.matchAll(/(?:^|; )task (\d+) ([a-z ]+)/g)) { const v = x[2].trim(); if (KNOWN_VERDICTS.has(v)) tasks[Number(x[1])] = v; }
  return {project, tasks};
}
// The check a delivery review's ledger entry records, or null when it holds none. The structured lines are read, not
// inferred from the display; a legacy entry keeps its readable text but carries no inputs and so qualifies nothing.
export function recordedCheck(e) {
  const mech = section(e, 'Mechanical check'), m = CHECKED.exec(mech);
  if (!m) return null;
  return {head: hv(e, 'base'), code: m[1], onto: m[2], state: m[3], tasks: null, mech, proofs: section(e, 'Proofs run'),
    project: PROJECT_LINE.exec(mech)?.[0] ?? '', flags: flagsOf(mech),
    inputs: inputsOfMech(mech), verdicts: verdictsOfMech(mech), proofResults: [...proofsByTask(section(e, 'Proofs run'), keysOf(mech)).entries()]
      .flatMap(([n, x]) => x.results.map(r => ({...r, task: n})))};
}
// The project's check passed on this code, as a delivery review's entry records it (newest first), or null. A pass needs
// its structured inputs and typed verdicts; prose, a bare commit label or a legacy entry is history only.
export function passOfEntries(es) {
  for (const e of [...es].reverse()) if (hv(e, 'kind') === 'delivery-review') {
    const r = recordedCheck(e);
    if (!r) return null;
    const complete = r.inputs?.version === INPUT_VERSION && typeof r.inputs.project === 'string' && r.verdicts
      && r.verdicts.project === 'passed' && r.state === 'passed';
    return complete ? {code: r.code, onto: r.onto, at: 'the delivery review', inputs: r.inputs, verdicts: r.verdicts, state: r.state} : null;
  }
  return null;
}
// The terms a task's evidence is bound to. A legacy task is compared as the text earlier kits pinned it: its whole Proof and its raw Read prose.
// A new-format task is compared by the assignment the hand record pins (`assignmentOf`, the one projection both use) plus its whole Proof, later
// commands included, and the rest of what its block fixes (what it realizes, its steps, where it runs and its profile). A correction to any of them
// invalidates the evidence even when the code did not change.
const legacyTerms = t => [t.title, t.realizes, t.stepsText, t.proof, t.read, t.where].join('\n');
export const termsOf = t => t.fresh
  ? JSON.stringify({...assignmentOf(t, {actions: t.actions}), proofText: t.proof, realizes: t.realizes, steps: t.stepsText, where: t.where, profile: t.profile, verify: assignmentOf(t, {actions: t.actions}).verify})
  : legacyTerms(t);
// ---- the delivery correction's disposition (plan loop-filing-and-timeout, task 5)
// The delivery-review entry whose delivery lines the current correction answers: the newest `delivery-review` entry of the ledger.
export function currentDeliveryReview(text) {
  let es = [];
  try { es = parseLedger(text).entries; } catch { return null; }
  return es.findLast(e => hv(e, 'kind') === 'delivery-review') ?? null;
}
// The delivery lines of a delivery-review entry that are still work: settled `corrected` and `accepted` lines whose delimited touches field is
// exactly `delivery`. Each line keeps its own status, so a caller can tell a line the review corrected from one it accepted: both need a
// disposition, and an accepted line takes `=review` only. A dropped or note line, or one classified otherwise, is never work here.
export function deliveryCorrections(entry) {
  if (!entry) return [];
  return coreFindingsOf(parseLedger, entry.raw, entry.number).filter(f => (f.status === 'corrected' || f.status === 'accepted') && touchesOf(f).value === 'delivery');
}
// The approved tasks a current-round disposition reopens, in plan order: what the ordinary start, hand, loop queue and evidence gates share.
export function repairTasksFromPlan(pinned, planText) {
  if (!pinned) return [];
  const named = new Set([...pinned.map.values()].flatMap(d => d.tasks));
  let tasks = [];
  try { tasks = parsePlan(planText ?? '').tasks.filter(t => t.n !== null); } catch { return [...named]; }
  return tasks.filter(t => named.has(t.n)).map(t => t.n);
}
// The answered `evidence` entries of a plan's draft ledger, read before they are committed: the loop's own hands file here, and a task the draft says
// is done is not handed again. A template the planner was given but never filled in has no summary, so it is never read as a result.
export function draftEvidenceEntries(text) {
  try { return parseLedger(text).entries.filter(e => hv(e, 'kind') === 'evidence' && hv(e, 'summary') !== ''); } catch { return []; }
}
// The draft evidence in hand, per task: its latest entry (an older one never outlives a later answer) and the tasks those latest entries say are done.
export function draftOutcomes(extra = []) {
  const latest = new Map();
  for (const e of extra ?? []) {
    const n = Number(hv(e, 'task'));
    if (hv(e, 'kind') === 'evidence' && Number.isInteger(n)) latest.set(n, e);
  }
  return {latest, done: new Set([...latest].filter(([, e]) => /^done\b/i.test(hv(e, 'outcome'))).map(([n]) => n))};
}
// The plan's tasks that still need work, from the delivered map, ledger entries, repairs and draft evidence already read.
export function pendingSelection({tasks = [], delivered = new Map(), entries = [], extra = [], repairs = [], fresh = null} = {}) {
  const done = new Map(delivered);
  for (const n of [...done.keys()]) {
    const e = entries.findLast(x => Number(hv(x, 'task')) === n);
    if (!e || !/^done\b/i.test(hv(e, 'outcome'))) done.delete(n);
  }
  // A named repair is settled by the one round decision, not by whatever evidence the plan held before the correction: a repaired task with genuine
  // current-round evidence (committed, or filed in this round's draft) is already done and is not dispatched again.
  // The evidence in hand that is not committed yet counts for every task whose answer it holds, not only for a named repair: a latest draft entry that
  // says done takes its task out of the queue here, before any route dispatches it, while one that is not done leaves its task pending. A named repair
  // is never settled by the draft alone: its own freshness decision decides.
  const named = new Set(repairs), drafted = draftOutcomes(extra);
  for (const n of drafted.latest.keys()) {
    if (named.has(n)) continue;
    if (drafted.done.has(n)) done.set(n, 0); else done.delete(n);
  }
  for (const n of repairs) { done.delete(n); if (fresh?.genuine.has(n)) done.set(n, fresh.genuine.get(n).number ?? 0); }
  return tasks.filter(x => x.n !== null && !done.has(x.n));
}
// The evidence entry that added a task's current answer after the correction, with a base at or after its commit and a done outcome.
// `extra` carries the entries a route is about to commit (the delivered route's draft) beside those already in the ledger.
export function repairEvidence({text, extra = []}) {
  let es = [];
  try { es = parseLedger(text).entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { /* none */ }
  return [...es, ...(extra ?? []).filter(e => hv(e, 'kind') === 'evidence').map(e => ({...e, drafted: true}))];
}
// The proof and authority a persisted evidence entry carries, read as the passing delivery verdict reads them: a worker's account is not a verified
// result, and an authority no command writes is no provenance.
export function entrySound(e) {
  const proof = /^## Proof observed\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(e.body ?? '')?.[1]?.trim() ?? '';
  if (!proof || /^(not verified|not run|pending|unavailable)\b/i.test(proof)) return false;
  const who = String(hv(e, 'authority') ?? '').trim();
  return /^(none needed|yes|the owner|waived)\b/i.test(who) || /\bthe owner\b/i.test(who);
}
export const repairNamedTasks = pinned => [...new Set([...pinned.map.values()].flatMap(d => d.tasks))].sort((a, b) => a - b);
// Map each repair task number to the finding ids assigned to it (supports multiple findings grouped onto one remediation task).
export function repairFindingsByTask(pinned) {
  const byTask = new Map();
  if (!pinned?.map) return byTask;
  for (const [id, d] of pinned.map.entries()) {
    for (const n of d?.tasks ?? []) {
      const list = byTask.get(n) ?? [];
      if (!list.includes(id)) list.push(id);
      byTask.set(n, list);
    }
  }
  return byTask;
}
// Finding ids cleared by a round's genuine repair evidence: a finding clears when all of its mapped repair tasks are genuine.
export function clearedFindingsFromFresh(pinned, fresh) {
  if (!pinned?.map || !fresh?.genuine) return [];
  const cleared = [];
  for (const [id, d] of pinned.map.entries()) {
    const tasks = d?.tasks ?? [];
    if (tasks.length && tasks.every(n => fresh.genuine.has(n))) cleared.push(id);
  }
  return cleared;
}
export function repairEntryGenuine({task, e, at, addedAt, head, pinnedCommit, holds, termsHold, holdsNow}) {
  return !!task && !!e && hv(e, 'outcome') === 'done' && (e.drafted || entrySound(e)) && !!at && !!addedAt
    && holds([pinnedCommit, at]) && holds([at, e.drafted ? head : `${addedAt}^`]) && (e.drafted ? termsHold(pinnedCommit, task) : holdsNow(addedAt, task));
}
// Whether a stored snapshot can be compared at all: both sides are maps of repository path to "mode content id". A baseline that is absent or
// malformed is never read as an empty one, which would make every path look either changed or unchanged.
export const usableSnapshot = s => !!s && typeof s === 'object' && !Array.isArray(s) && ['index', 'worktree'].every(side => {
  const m = s[side];
  return !!m && typeof m === 'object' && !Array.isArray(m) && Object.entries(m).every(([k, v]) => typeof v === 'string' && k !== '');
});
// The paths whose presence, mode or content differs between two snapshots on one side (`index` or `worktree`), sorted.
export const changedPaths = (was, now, side) => {
  const a = was?.[side] ?? {}, b = now?.[side] ?? {};
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(p => a[p] !== b[p]).sort();
};

// The one owner of the check-reuse sentence: a check that reused recorded results says what changed since the check
// and what was not run again, and a start that adopted a stored terminal result says that result and that nothing started.
export function reuseSentence({since, notRun, already, runId} = {}) {
  if (already !== undefined) return `Reused: the check of this code already ${already}${runId ? ` (run ${runId})` : ''}; no new check was started.`;
  return `Reused: the code is unchanged since the check at ${String(since).slice(0, 9)}; not run again: ${notRun} (--fresh runs everything again).`;
}
// The mechanical-check block from plain facts: the one owner of its lines and wrapping.
export function mechanicalCheck({reuse = null, files = [], size = {add: 0, del: 0}, unplanned = [], untouched = [], differs = [], found = [], project = '', ran = [], keys = [], inputs = {version: 0, project: '', proofs: {}}, chosen = [], verdicts = {project: 'not run', tasks: {}}, state = 'not run', code = '', onto = '', flags = []} = {}) {
  return [...(reuse ? [`- ${reuse}`] : []),
    `- Size: ${files.length} file${files.length === 1 ? '' : 's'} changed, +${size.add} -${size.del} lines`,
    `- Changed outside all task write scopes: ${list(unplanned)}`, `- Named by a step, and not changed: ${list(untouched)}`,
    `- Evidence that differs from the task: ${list(differs)}`, `- Open or note findings in the evidence: ${list(found)}`, `- Project check: ${project}`,
    ...(ran.length ? [`- Ran long: ${groupWarnings(ran).map(warningLine).join('; ')}; it passed, and a follow-up is offered`] : []),
    ...(keys.length ? [`- Proof lines: ${keys.join('; ')}`] : []),
    `- Inputs: version ${inputs.version} · project ${inputs.project}${inputs.policyDigest ? ` · policy ${inputs.policyDigest}` : ''}${keys.length ? ` · proof ${chosen.map(t => `${t.n} ${inputs.proofs[t.n]}`).join(' · proof ')}` : ''}`,
    `- Verdicts: project ${state}${Object.entries(verdicts.tasks).map(([n, v]) => `; task ${n} ${v}`).join('')}`,
    `- Checked on: code ${code} · default branch ${onto} · project check ${state}`,
    `flags: ${flags.length ? [...new Set(flags)].join('; ') : 'none'}`].join('\n');
}
// The whole mechanical delivery check text from its parts: the report shell's one owner.
export function mechanicalCheckDocument({name, tasks = null, chosen = [], base = '', head = '', reuse = null, proofs = '', mech = ''}) {
  const list = tasks ? chosen.map(t => t.n).join(', ') || 'none' : 'all';
  return [`# Mechanical delivery check: plan ${name}`, '', `Tasks: ${list}. Since the plan review passed (${base.slice(0, 9)}), at ${head.slice(0, 9)}.`, '', ...(reuse ? [reuse, ''] : []), '## Proofs run', '', proofs, '', '## Mechanical check', '', mech, ''].join('\n');
}
// One typed verdict's flag text, or null when it needs none: pure over the task label and verdict.
export function verdictFlag(task, verdict) {
  if (verdict === 'timed out') return task === 'project' ? 'project check timed out' : `proof timed out, task ${task}`;
  if (verdict === 'failed') return task === 'project' ? 'project check failed' : `proof failed, task ${task}`;
  if (verdict === 'unknown') return `proof result unknown, task ${task}`;
  if (verdict === 'observation') return `proof is an observation only, task ${task}`;
  return null;
}
// One typed verdict's flag, shared by the recorded and the reused result.
export function flagFor(task, verdict, flags) { const flag = verdictFlag(task, verdict); if (flag) flags.push(flag); }

// A draft delivery-review entry with the check written into its Proofs run and Mechanical check sections.
// The Findings section gets one open line for each new or changed test file over its limit that no `accepted` line names.
export const fillDelivery = (raw, dc) => !dc ? raw : raw
  .replace(/(^## Proofs run\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (all, head) => `${head}${dc.proofs}\n`)
  .replace(/(^## Mechanical check\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (all, head) => `${head}${dc.mech}\n`)
  .replace(/(^## Findings\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, head, body) => dc.openLines?.length ? `${head}${body.replace(/\n+$/, '')}\n${dc.openLines.join('\n')}\n` : all);

// Two input records are the same result's only when the version, the project, the policy digest and every proof agree.
export const sameInputs = (was, now) => !!was && !!now && was.version === now.version && was.project === now.project
  && (was.policyDigest ?? null) === (now.policyDigest ?? null)
  && JSON.stringify(was.proofs ?? {}) === JSON.stringify(now.proofs ?? {});
// A recorded result's project-check component, when it is typed, full-candidate coverage for `expected`.
// `expected` is the projectInputs record computed from the actual candidate and effective trusted settings.
// A legacy or damaged record, a different input identity, a partial or non-passing project verdict, or a mismatched
// candidate label is no coverage at all; prose fields are never consulted.
export function projectCoverage(pass, expected, {allowNone = false} = {}) {
  const got = pass?.inputs, want = expected;
  if (!pass || typeof pass !== 'object' || !got || typeof got !== 'object' || !want || typeof want !== 'object') return null;
  if (got.version !== INPUT_VERSION || want.version !== INPUT_VERSION) return null;
  if (typeof got.project !== 'string' || typeof want.id !== 'string' || got.project !== want.id) return null;
  if (want.policyDigest && (got.policyDigest ?? null) !== want.policyDigest) return null;
  const allowed = allowNone ? ['passed', 'none declared'] : ['passed'];
  const verdict = pass.verdicts?.project, state = pass.state;
  if (!allowed.includes(verdict) || state !== verdict) return null;
  if (pass.code !== undefined && pass.code !== want.code) return null;
  if (pass.onto !== undefined && pass.onto !== want.onto) return null;
  return pass;
}
// The tasks whose evidence was written after the newest delivery review (a correction), or null when there is none: all tasks.
export function correctedTasks(es) {
  const at = es.findLastIndex(e => hv(e, 'kind') === 'delivery-review');
  if (at < 0) return null;
  const n = [...new Set(es.slice(at + 1).filter(e => hv(e, 'kind') === 'evidence').map(e => Number(hv(e, 'task'))).filter(Number.isInteger))].sort((a, b) => a - b);
  return n.length ? n : null;
}
// Whether the delivery review needs a fresh session: {missing} when no check was made for this commit, else {fresh, why}. The planning session reviews
// in its own context unless it carried out the tasks itself (the newest evidence of a task says "this session"), the mechanical check flagged a
// doubt, the plan rates the work's risk high, or the change is over `review.fresh_delivery_over_lines` changed lines (govkit.yaml, default 400). Once a fresh session has reviewed this delivery
// (the newest such entry), the planning session reviews what changed since, whatever else holds ({fresh: false, recheck: {since, entry}}), unless that is more
// than half of the delivered lines: then it is a first review again.
// Work done in place has no delivery review (`{none: true}`): its plan's Path line marks it and no task was carried out under it. A task the planning session
// carried out is never exempt: a plan that holds any evidence entry is judged below, as any other.
// The delivery reviewer choice from plain facts and Gate 5/6 verdicts against trusted gates.yaml:
// {missing} when no check is current, else {fresh, mode, ...} where mode is 'isolated', 'same-context', or 'none'.
export function freshDecision({name = '', plan = null, es = [], dc = null, current = true, wait = null, lines = 0, fileCount = null, files = null, was = null, since = null, moved = 0, gatesConfig = null, mixedAuthorship = false, capabilityDeltas = [], policyDigest = null, diffHunks = 0, warmAnchor = null, where = null, smokeTrusted = null} = {}) {
  if (!current) return {missing: true, ...(wait ? {wait} : {})};
  if (!gatesConfig) throw new Error(`freshDecision(${name || 'unknown'}): gatesConfig is required`);
  const tasks = (plan?.tasks ?? []).filter(t => t.n !== null);
  const planFiles = [...new Set(tasks.flatMap(t => assignmentOf(t, {actions: t.actions}).write ?? []).filter(Boolean))];
  const touchedFiles = files && files.length ? [...new Set([...files, ...planFiles])] : planFiles;
  const count = Number.isInteger(fileCount) ? Math.max(fileCount, files?.length ?? 0) : touchedFiles.length;
  const r = plan?.ratings ?? {};
  const levelRisk = plan?.review?.level === 'challenge' ? 'high' : plan?.review?.level === 'review' ? 'middle' : 'low';
  const ratings = plan?.ratings?.present
    ? {risk: r.risk?.rating || 'high', openness: r.openness?.rating || 'high', reach: r.reach?.rating || 'high'}
    : {risk: levelRisk, openness: plan?.review?.level === 'challenge' ? 'high' : 'low', reach: 'low'};
  const verify = tasks.length === 1 ? assignmentOf(tasks[0], {actions: tasks[0].actions}).verify : (tasks.some(t => assignmentOf(t, {actions: t.actions}).verify !== 'command') ? 'observation' : 'command');
  const verdicts = dc?.verdicts;
  const projStatus = verdicts ? (['passed', 'none declared'].includes(verdicts.project) ? 'passed' : verdicts.project ?? 'missing') : (dc?.state && dc.state !== 'passed' ? dc.state : 'passed');
  const taskProofs = verdicts ? tasks.map(t => ({task: t.n, status: verdicts.tasks?.[t.n] ?? 'missing'})) : (tasks.length ? tasks : [{n: 1}]).map(t => ({task: t.n, status: projStatus}));
  const evidence = es.filter(e => hv(e, 'kind') === 'evidence');
  const workers = [...new Set(evidence.map(e => Number(hv(e, 'task'))))].map(n => hv(evidence.findLast(e => Number(hv(e, 'task')) === n), 'worker')).filter(Boolean);
  const hasThisSession = workers.some(w => /^this session\b|^in-context\b/i.test(w));
  const hasWorker = workers.some(w => !/^this session\b|^in-context\b/i.test(w));
  const mixed = Boolean(mixedAuthorship || (hasThisSession && hasWorker));
  const taskWhere = where ?? ((tasks.length === 1 || (tasks.length > 0 && tasks.length < 3 && tasks.every(t => assignmentOf(t, {actions: t.actions}).warmAnchor))) ? (tasks[0].where ?? '') : '');
  // Smoke, as Gate 6 of `advance` judges it: the trusted paths (`smokeTrusted`: {paths, weaker}), the plan's `## Smoke` declaration and the proof it binds to; the last review's recorded proofs give the binding it read.
  const lastReview = es.findLast(e => hv(e, 'kind') === 'delivery-review'), lastChecked = lastReview ? recordedCheck(lastReview) : null;
  const smoke = smokeTrusted ? smokeInput({declaration: plan?.smoke, tasks, taskProofs, proofResults: dc?.proofResults ?? [], proofIds: dc?.inputs?.proofs ?? {}, reviewedProofIds: lastChecked?.inputs?.proofs ?? null, trusted: smokeTrusted}) : undefined;
  const gates = evaluateGates({
    files: touchedFiles, fileCount: count, taskCount: tasks.length, diffLines: lines, diffHunks, warmAnchor, where: taskWhere, ratings, verify, mixedAuthorship: mixed,
    hasWorker,
    mechanicalFlagged: Boolean(dc?.flags?.length),
    capabilityDeltas: Array.isArray(capabilityDeltas) ? capabilityDeltas : [],
    sections: ['intent', 'plan.meaning', 'plan.tasks', 'delivery'],
    records: {changeArtifact: true, planReview: true, planApproval: true, ownerApprovalForProtected: true},
    policyDigest: policyDigest ?? dc?.inputs?.policyDigest ?? 'policy',
    priorPolicyDigest: dc?.inputs?.policyDigest ?? null,
    reusedProofs: Boolean(dc?.reused),
    projectCheck: {status: projStatus},
    taskProofs,
    smoke,
    scenarios: [],
  }, gatesConfig);
  const g5 = gates.byGate[5], g6 = gates.byGate[6];
  const asks = [];
  if (gates.ratchet.risk === 'high') asks.push(`the work's risk is rated high${r.risk?.reason ? ` (${r.risk.reason})` : ''}`);
  if (gates.protectedSurface.protected) asks.push(`protected surface touched (${gates.protectedSurface.reasons.join('; ')})`);
  if (g6.status === 'fail') asks.push(`Gate 6 failed (${g6.reasons.join('; ')})`);
  if (dc?.flags?.length) asks.push(`the mechanical check flagged: ${dc.flags.join('; ')}`);
  if (mixed) asks.push('mixed authorship across in-context and worker execution');
  if (since && g6.reviewerMode !== 'isolated') {
    const how = `${moved} lines changed since the fresh review (entry ${was.number}, at ${since.slice(0, 9)}), against ${lines} since the plan review`;
    return moved * 2 > lines ? {fresh: true, mode: 'isolated', why: `${how}: more than half, so it is reviewed as for the first time`, gates} : {fresh: false, mode: 'same-context', recheck: {since, entry: was.number}, why: `a fresh session reviewed this delivery (entry ${was.number}); ${how}`, gates};
  }
  if (g6.reviewerMode === 'none') {
    return {fresh: false, none: true, mode: 'none', why: 'clean small in-context change passes Gate 6: no delivery review is needed', gates};
  }
  if (g6.reviewerMode === 'same-context') {
    return {fresh: false, mode: 'same-context', gates};
  }
  if (g5.mode === 'in-context' && !hasWorker) {
    if (g5.isolated && !gates.protectedSurface.protected && !mixed) asks.push(`in-context diff exceeds isolation bounds (${lines} lines, ${count} files)`);
  } else if (g6.exceedsWorkerBounds) {
    const {workerMaxLines, workerMaxFiles} = gatesConfig.thresholds.diffIsolation;
    asks.push(`the change exceeds same-context review bounds (${lines} lines, ${count} files, limit ${workerMaxLines}L/${workerMaxFiles}F)`);
  }
  return {fresh: true, mode: 'isolated', why: asks.join('; and '), gates};
}
// The one line the start of a delivery review gives: who reviews, and what to do.
export function whoReviews(repo, name, need) {
  if (need.none) return `Who reviews: nobody: ${need.why}.`;
  if (need.missing) return need.wait
    ? `Who reviews: nobody chosen yet: ${need.wait}, so its result is not available; the reviewer is chosen from it when it ends (govkit next ${name} --timed). No reviewer is handed from a check with no result.`
    : `Who reviews: not known until the mechanical check is made for this commit: govkit deliver-check ${name}.`;
  if (need.recheck) return `Who reviews: you, the planning session, in a short re-check of what changed since the fresh review: ${need.why}.`;
  return need.fresh ? `Who reviews: a fresh session, because ${need.why}. Run: govkit hand ${name} --unit delivery-review`
    : 'Who reviews: you, the planning session, in your own context: no task of yours was done here, no flag, and the change is not large.';
}

export const TERMINAL_STATES = ['passed', 'failed', 'timed out'];
// The project mode and task selection a result was produced for, in one comparable record: a whole check for other tasks, or one
// made with the project's check left out, is a different result, whatever the candidate and its proofs say.
export const scopeOf = (project, tasks, chosen, limit) => ({project, tasks: tasks ? chosen.map(t => t.n).sort((a, b) => a - b) : null, limit: limit ?? 120});
export const sameScope = (was, now) => !!was && !!now && was.project === now.project && was.limit === now.limit
  && JSON.stringify(was.tasks ?? null) === JSON.stringify(now.tasks ?? null);
// The two sections a published check's text carries, so that its verdicts and its whole body are read from the one place the
// result published them rather than from a second store.
function checkSections(text) {
  const s = String(text ?? ''), at = s.indexOf('\n## Mechanical check\n'), pt = s.indexOf('\n## Proofs run\n');
  if (at < 0 || pt < 0) return {proofs: '', mech: ''};
  return {proofs: s.slice(pt + '\n## Proofs run\n'.length, at).replace(/^\n+|\n+$/g, ''),
    mech: s.slice(at + '\n## Mechanical check\n'.length).replace(/^\n+/, '').replace(/\n+$/, '')};
}
// The state the verdicts give, by the same rule the check used when it published them.
export function stateOfVerdicts(verdicts, project) {
  const vs = Object.values(verdicts.tasks ?? {});
  const projectOk = ['passed', 'none declared'].includes(verdicts.project) || (verdicts.project === 'not run' && !project);
  const tasksOk = vs.every(v => v === 'passed' || v === 'observation');
  if (projectOk && tasksOk) return 'passed';
  return verdicts.project === 'timed out' || vs.includes('timed out') ? 'timed out' : 'failed';
}
// The current generation's published terminal result, when it is the evidence for exactly this request: the same pinned inputs, the
// same project mode and task selection, and an output that is the very text published with it, whose typed verdicts agree with the
// state. A forged headline, a record without its verdicts, a late generation and an unknown state are no result at all, never a pass.
// The caller supplies the pure input-key and digest helpers, so this module imports no crypto I/O.
export function currentResult(rec, {inputs, request = null} = {}, {keyOf, digest} = {}) {
  if (!rec || !TERMINAL_STATES.includes(rec.state) || !request) return null;
  if (rec.inputs !== keyOf(inputs) || !sameScope(rec.request, request)) return null;
  const text = typeof rec.output === 'string' ? rec.output : '';
  if (!text || rec.digest !== digest(text) || !/^# Mechanical delivery check: plan /m.test(text)) return null;
  const {proofs, mech} = checkSections(text), verdicts = verdictsOfMech(mech);
  if (!verdicts || stateOfVerdicts(verdicts, request.project) !== rec.state) return null;
  // A result that reports fewer or other tasks than the ones its inputs pinned is incomplete, and incomplete never passes.
  const expected = Object.keys(inputs.proofs ?? {});
  if (!expected.every(n => n in verdicts.tasks) || Object.keys(verdicts.tasks).some(n => !expected.includes(n))) return null;
  return {state: rec.state, text, verdicts, proofs, mech};
}
// The pure timing decision for the check's one recovery wake: matching recent run durations, bounded by the check's configured
// expected time and ceiling. It has no clock or schedule effect; the initiator applies its result once to the claimed generation.
// `expected` and `ceiling` are seconds; `durations` is a list of matching observed durations in milliseconds.
export function checkWakeDelay({expected = 60, ceiling = null, durations = []} = {}) {
  const floor = 60_000;
  const expectedMs = Math.max(floor, Number.isFinite(Number(expected)) ? Number(expected) * 1000 : floor);
  const capMs = Math.max(expectedMs, Number.isFinite(Number(ceiling)) && Number(ceiling) > 0 ? Number(ceiling) * 1000 : expectedMs * 4);
  const matching = (Array.isArray(durations) ? durations : []).filter(d => Number.isFinite(d) && d > 0);
  const chosen = matching.length ? Math.max(...matching) : expectedMs;
  return Math.min(capMs, Math.max(floor, chosen));
}
// ---- the files of work done in place
// One file pattern: `**` any run of folders (none too), `*` any run within one name, `?` one character.
const globRe = p => new RegExp('^' + String(p).split(/(\*\*\/|\*\*|\*|\?)/).map(x => x === '**/' ? '(?:.*/)?' : x === '**' ? '.*' : x === '*' ? '[^/]*' : x === '?' ? '[^/]' : x.replace(/[.+^${}()|[\]\\]/g, '\\$&')).join('') + '$');
export const matchesList = (file, patterns) => patterns.some(p => globRe(p).test(file));
export const IN_PLACE_MAX = 2;

// Simple-path review-base equality: for change.md, compare intent, plan.meaning, and plan.tasks hashes so # Delivery edits never invalidate the base.
export function sameReviewBaseArtifact(a, b) {
  if (a === null || a === undefined || b === null || b === undefined) return false;
  if (isChangeFormat(a) && isChangeFormat(b)) {
    try {
      const ha = hashSections(a), hb = hashSections(b);
      return ha.intent === hb.intent && ha.plan.meaning === hb.plan.meaning && ha.plan.tasks === hb.plan.tasks;
    } catch { return false; }
  }
  return a === b;
}

// Whether a task's verification mode requires a runnable command proof refresh.
export const isCommandFreeVerify = verify => verify === 'observation' || verify === 'structural';

// Pure classification of a completed task's proof freshness for both committed completions
// and same-run draft passes. Immutable task completion is decoupled from proof freshness:
// - `valid`: current input-bound proof already matches or code is unchanged (skip run)
// - `command-free`: observation/structural task (skip worker re-dispatch and command run)
// - `stale`: needs in-code command proof refresh without reopening the task
export function completedProofState({
  completed = false,
  drafted = false,
  verify = 'command',
  codeMatches = false,
  currentProofId = null,
  recordedProofId = null,
} = {}) {
  if (!completed) return {completed: false, drafted: Boolean(drafted), proofState: 'incomplete', needsRefresh: false};
  if (isCommandFreeVerify(verify)) {
    return {completed: true, drafted: Boolean(drafted), proofState: 'command-free', needsRefresh: false};
  }
  const inputBoundValid = Boolean(currentProofId && recordedProofId && currentProofId === recordedProofId);
  if (inputBoundValid || codeMatches) {
    return {completed: true, drafted: Boolean(drafted), proofState: 'valid', needsRefresh: false};
  }
  return {completed: true, drafted: Boolean(drafted), proofState: 'stale', needsRefresh: true};
}
