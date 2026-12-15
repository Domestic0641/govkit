// The mechanical delivery check (`govkit deliver-check <plan>`): what a program can measure of a delivery, so that the review judges the rest.
// It runs each task's Proof command in the change's worktree, compares the changed files with the files the tasks name, lists the evidence
// that differs from the task or holds a finding, gives the size, runs the project's declared check, and ends with one `flags:` line.
// The proofs and the project's check run once for the code as it stands: the check records an id of the code (`codeId`: the tree without
// the plan's own folder), and a later check on the same code reuses what was recorded: the project's check as a whole, and each task's proofs
// while that task's Proof line is the same text (a changed Proof line runs its own proofs again, alone). `needsFresh` decides from the check, the evidence
// and the size whether the delivery review is made by a fresh reviewer (govkit/rules/ratings.md).
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdtempSync, openSync, closeSync, readFileSync, readSync, readdirSync, rmSync, mkdirSync, chmodSync, writeFileSync, renameSync, statSync, existsSync, copyFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, isAbsolute, resolve} from 'node:path';
import {git, inCommand, readsChanged, readAt, codeId, codeTree, commitOf, commonDir} from './git-store.mjs';
import {INPUT_VERSION, CHECKER, projectInputs, proofInputs, trustRef} from './verification-inputs.mjs';
import {begin as beginRun, finish as finishRun, recover as recoverRun, invalidate as invalidateRun, readRun, defaultHost as runHost, keyOf as inputKey, resultDigest, wakeupIds, setWakeupIds, clearWakeupIds} from './verification-run.mjs';
import {treeState, stopOwnedTree} from './check-lock.mjs';
import {spawn} from 'node:child_process';
import {planFile, planLedger, CHANGE_PREFIX} from './paths.mjs';
import {parsePlan, pathsIn, PATH, follows, assignmentOf, pathIn} from './plan.mjs';
import {commandsOf, commandsFor, inventoryFailures, formatFailureInventory} from './proof-results.mjs';
import {parseLedger} from './records.mjs';
import {findingsOf, idOf, touchesOf} from './finding.mjs';
import {readConfig, parseConfig, CONFIG_FILE} from './config.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv, firstLine, collapse, targetOf, stageOf, checkout, draftDir, readStart, updateStart} from './target.mjs';
import {defaultOrHead} from './inputs.mjs';
import {reviewedPlan, checkReviewedPlan, simpleOnBranch, writtenPlan, trailersWhere} from './action.mjs';
// The commit the delivery check and the count of changed lines both start from: the passed plan review, or on the simple path the `plan written` commit.
// On the simple path a later `plan written` commit that leaves `plans/<name>/plan.md` unchanged (a ledger-only commit) keeps the earliest such commit;
// a changed plan.md moves the base to the new commit that wrote its current content.
export const reviewBase = (repo, t) => {
  const reviewed = reviewedPlan(repo, t), commit = reviewed.commit;
  if (!simpleOnBranch(repo, t)) return commit;
  const written = writtenPlan(repo, t);
  if (!written || written.commit !== commit) return commit;
  const rel = planFile(t.name), blobAt = c => git(repo, ['rev-parse', `${c}:${rel}`], {soft: true})?.trim() ?? null;
  const blob = blobAt(commit);
  if (!blob) return commit;
  const first = trailersWhere(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, '^Govkit-Action: planning$',
    c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label && blobAt(c.commit) === blob, true);
  return first?.commit ?? commit;
};
import {withCheckLock} from './check-lock.mjs';
import {paseoFor, ownSession, canRecoverChecks, notifySession, setWakeup, removeWakeup, processRef, pidOfRef, refOwner} from './launch.mjs';
import {followUpsOf, commitFollowUp, checkTarget} from './follow-up.mjs';
import {readTimes, timesPath, sumTests, figureOf, perFileApplies, filesOver, checkLines, unsettled, slowLine, recommendMove, moveLine, moveSummary, moveOffered, fileOffered, oldSummary, levelOf, groupWarnings, warningLine} from './test-times.mjs';

export const FRESH_OVER_LINES = 400;

const tail = (s, n = 15) => String(s ?? '').replace(/\s+$/, '').split('\n').slice(-n).join('\n');
// What a failing run keeps: every `not ok` line with the first lines of its failure (within a size cap), then the last lines; a run stopped says its output is cut.
const FAILS = {lines: 40, chars: 4000};
function kept(text, stopped) {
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
const indent = s => String(s).split('\n').map(l => `    ${l}`).join('\n');
const ceilingOf = expected => expected * 4;
const seconds = ms => Math.round(ms / 100) / 10;

// Runs a command in `cwd`, stopped at `ceiling` seconds (a Node timer); its output goes to a file, so a child left behind holds no pipe. `long`: it passed, after more than `expected` seconds.
// `clock` gives the time in ms (a test passes a fake one).
const ARTIFACT_MAX = 1 << 20;   // the most of a run's output kept for retrieval (the display stays bounded on its own)
// The first `max` bytes of a file, and whether there were more: a big run's output is kept whole for retrieval only up
// to that bound, and lost detail is marked, never assumed.
function readAtMost(file, max) {
  const size = statSync(file).size;
  if (size <= max) return {text: readFileSync(file, 'utf8'), truncated: false, size};
  const fd = openSync(file, 'r'), buf = Buffer.alloc(max);
  try { readSync(fd, buf, 0, max, 0); } finally { closeSync(fd); }
  return {text: buf.toString('utf8'), truncated: true, size};
}
// The end of a file: what a bounded display shows when the kept text was cut.
function readEnd(file, max = 65536) {
  const size = statSync(file).size, from = Math.max(0, size - max), fd = openSync(file, 'r'), buf = Buffer.alloc(size - from);
  try { readSync(fd, buf, 0, buf.length, from); } finally { closeSync(fd); }
  return buf.toString('utf8');
}
function run(cmd, args, cwd, expected, ceiling, env = null, clock = Date.now, expectedExit = null) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-run-')), out = join(dir, 'out'), fd = openSync(out, 'w'), t0 = clock();
  try {
    readsChanged();
    const r = spawnSync(cmd, args, {cwd, timeout: ceiling * 1000, killSignal: 'SIGKILL', stdio: ['ignore', fd, fd], ...(env ? {env: {...process.env, ...env}} : {})});
    readsChanged();
    closeSync(fd);
    const timedOut = r.error?.code === 'ETIMEDOUT', kept0 = readAtMost(out, ARTIFACT_MAX);
    const text = kept0.text + (r.error && !timedOut ? `\n${r.error.message}` : '');
    const shown = kept0.truncated ? readEnd(out) : text, took = seconds(clock() - t0);
    const goodExit = expectedExit === null ? r.status === 0 : r.status === expectedExit;
    return {code: r.status, signal: r.signal, timedOut, seconds: took, long: !timedOut && took > expected,
      text, truncated: kept0.truncated, bytes: kept0.size, tail: goodExit && !timedOut ? tail(shown) : kept(shown, timedOut)};
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
const how = (r, ceiling) => r.timedOut ? `hang: stopped at ${ceiling} s` : r.signal ? `killed by ${r.signal}` : r.code === null ? 'did not run' : `exit ${r.code}`;

// What a Proof line runs (`commandsFor`) and what it merely quotes (`commandsOf`): govkit/bin/lib/proof-results.mjs.
export {commandsOf};
const section = (e, title) => new RegExp(`^## ${title}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(e.body)?.[1].trim() ?? '';
const list = a => a.length ? a.join(', ') : 'none';

// ---- the proof of one loop attempt (plan mechanical-execution-loop, task 4.1)
// The task's pinned Proof command, run in the change's worktree as it stands, so that a worker's uncommitted edits can be verified before anything is
// committed. It is not the delivery check: nothing is claimed as a verification run (no `begin`), no project check runs, no files are compared with the
// tasks and no evidence is read. Its input record is the proof's own (`proofInputs`), and a failed run's output is read with `inventoryFailures`, so what
// it reports of a failure is the same kind of reading the delivery check reports. `boundedOutput` is cut to `max` characters: a loop hands a cheap
// executor a bounded failure, never an unbounded log. Returns {ok, verdict: 'passed' | 'failed' | 'timed out', boundedOutput, command, inputs}.
export const WORKTREE_PROOF_MAX = 4000;
export function worktreeProof(repo, {name = null, proof, limit = 120, clock = Date.now, env = null, max = WORKTREE_PROOF_MAX} = {}) {
  const line = typeof proof === 'string' ? proof : `\`${String(proof?.command ?? '').trim()}\``;
  const inputs = proofInputs(repo, {name, proof: line, ...(env ? {env} : {})});
  const specs = commandsFor(line).filter(s => s.command);
  if (!specs.length) return {ok: false, verdict: 'failed', boundedOutput: 'the task pins no proof command, so its work cannot be verified', command: null, inputs};
  const bound = s => { const t = String(s ?? '').replace(/\s+$/, ''); return t.length > max ? `${t.slice(0, max)}\n… (cut after ${max} characters)` : t; };
  let ok = true, verdict = 'passed', command = null; const kept = [];
  for (const spec of specs) {
    const r = run('sh', ['-c', spec.command], repo, limit, ceilingOf(limit), null, clock, spec.exit ?? null);
    const matches = spec.expected === null || expectedMatches(r.text, spec.expected);
    const exitOk = spec.exit === null || spec.exit === undefined ? r.code === 0 : r.code === spec.exit;
    const v = r.timedOut ? 'timed out' : !exitOk || !matches ? 'failed' : 'passed';
    command = command ?? spec.command;
    if (v !== 'passed') { ok = false; verdict = v; }
    // A failure is said by the shared failure inventory, with incomplete, truncated and unrecognised output flagged; its last lines are a pass's output.
    const failure = formatFailureInventory(r.text, {exit: r.code, root: repo, truncated: r.truncated || r.timedOut});
    kept.push(v === 'passed' ? r.tail
      : [`\`${spec.command}\` ${r.timedOut ? `hang: stopped at ${ceilingOf(limit)} s` : `exit ${r.code}`}`, failure].filter(Boolean).join('\n'));
  }
  return {ok, verdict, boundedOutput: bound(kept.join('\n\n')), command, inputs};
}

// What a check records of the code it ran on (`- Checked on: …`), so that a later check or the completion can read it: an id of the code, the default
// branch's commit it stood on, and what the project's check did.
const CHECKED = /^- Checked on: code ([0-9a-f]{40,64}) · default branch (\S+) · project check (.+)$/m;
const PROJECT_LINE = /^- Project check: .*(?:\n {4}.*)*/m;
// The lines the test times add under the project check line (they are made again from the times, never carried).
const TIME_LINE = /^ {4}(Time: |Test files over )/;
// A task's Proof line is told from a changed one by a short hash of its text; the check lists them (`- Proof lines: task 1 <hash>; …`).
const proofKey = proof => createHash('sha1').update(String(proof ?? '').trim()).digest('hex').slice(0, 12);
const keysOf = mech => new Map([...(/^- Proof lines: (.*)$/m.exec(mech ?? '')?.[1] ?? '').matchAll(/task (\d+) ([0-9a-f]{12})/g)].map(m => [Number(m[1]), m[2]]));
// A recorded "Proofs run" text, by task: {key, text, results}, where each result is typed from what the line states
// (`exit <n>`, `passed`, `hang: stopped at …`, or `observation:`). It is the display only: a reuse is decided by the
// structured `- Inputs:` and `- Verdicts:` lines, never by this prose.
function proofsByTask(text, keys) {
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
const flagsOf = mech => /^flags: (.*)$/m.exec(mech)?.[1].split('; ').filter(f => f && f !== 'none') ?? [];
const defaultTip = repo => commitOf(repo, defaultOrHead(repo)) ?? 'none';
// The typed verdicts a run may record: anything else is unknown, and unknown never passes.
export const KNOWN_VERDICTS = new Set(['passed', 'failed', 'timed out', 'observation', 'unknown']);
const PROJECT_STATES = new Set([...KNOWN_VERDICTS, 'none declared', 'not run']);
// The structured input identity a recorded check carries (`- Inputs:`), or null: a legacy or damaged result.
const INPUTS_LINE = /^- Inputs: version (\d+) · project ([0-9a-f]{64})(.*)$/m;
const VERDICTS_LINE = /^- Verdicts: (.*)$/m;
function inputsOfMech(mech) {
  const m = INPUTS_LINE.exec(mech ?? '');
  if (!m) return null;
  const proofs = {};
  for (const x of m[3].matchAll(/· proof (\d+) ([0-9a-f]{64})/g)) proofs[Number(x[1])] = x[2];
  return {version: Number(m[1]), project: m[2], proofs};
}
function verdictsOfMech(mech) {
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
const termsOf = t => t.fresh
  ? JSON.stringify({...assignmentOf(t, {actions: t.actions}), proofText: t.proof, realizes: t.realizes, steps: t.stepsText, where: t.where, profile: t.profile})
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
  return findingsOf(entry.raw, entry.number).filter(f => (f.status === 'corrected' || f.status === 'accepted') && touchesOf(f).value === 'delivery');
}
// One canonical `Govkit-Disposition` line from a parsed declaration, or null when it is not canonical.
export const dispositionLine = ({id, review, tasks}) => `${id}=${review ? 'review' : tasks.join(',')}`;
// A declaration the route pinned: `FINDING=review` or `FINDING=TASK[,TASK...]`, taken only from the delimited shape the CLI accepts.
export function parseDeclaration(text) {
  const m = /^(\d+\.\d+)=(review|[1-9]\d*(?:,[1-9]\d*)*)$/.exec(String(text ?? '').trim());
  if (!m) return null;
  return {id: m[1], review: m[2] === 'review', tasks: m[2] === 'review' ? [] : [...new Set(m[2].split(',').map(Number))].sort((a, b) => a - b)};
}
// The disposition commit the current round stands on: the newest planning route commit that pinned one, with the review entry it answers
// and its parsed map. A correction is read only against the round it was made in; a later delivery review makes a fresh map.
export function pinnedDisposition(repo, name) {
  const ref = `refs/heads/${CHANGE_PREFIX}${name}`;
  const out = git(repo, ['log', '--topo-order', '--format=%H%x1f%B%x1e', ref], {soft: true}) ?? '';
  for (const piece of out.split('\x1e')) {
    const at = piece.indexOf('\x1f');
    if (at < 0) continue;
    const body = piece.slice(at + 1), lines = [...body.matchAll(/^Govkit-Disposition: (.+)$/gm)].map(x => x[1].trim());
    if (!lines.length) continue;
    const label = `plan ${name}`;
    if (!/^Govkit-Action: planning$/m.test(body) || !new RegExp(`^Govkit-Target: ${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm').test(body)) continue;
    const reviewEntry = Number(/^Govkit-Review-Entry: (\d+)$/m.exec(body)?.[1]);
    if (!Number.isInteger(reviewEntry)) continue;
    const map = new Map();
    let bad = false;
    for (const line of lines) {
      const d = parseDeclaration(line);
      if (!d || map.has(d.id)) { bad = true; break; }
      map.set(d.id, d);
    }
    if (bad) continue;
    return {commit: piece.slice(0, at).trim(), reviewEntry, map};
  }
  return null;
}
// The disposition that still applies to a ledger: the pinned one when it answers the ledger's newest delivery-review entry, else null.
export function activeDisposition(repo, name, text) {
  const pinned = pinnedDisposition(repo, name), review = currentDeliveryReview(text);
  return pinned && review && review.number === pinned.reviewEntry ? pinned : null;
}
// The approved tasks a current-round disposition reopens, in plan order: what the ordinary start, hand, loop queue and evidence gates share.
export function repairTasks(repo, name, text = null) {
  const ledgerText = text ?? readAt(repo, 'HEAD', planLedger(name)) ?? '';
  const pinned = activeDisposition(repo, name, ledgerText);
  if (!pinned) return [];
  const named = new Set([...pinned.map.values()].flatMap(d => d.tasks));
  let tasks = [];
  try { tasks = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? '').tasks.filter(t => t.n !== null); } catch { return [...named]; }
  return tasks.filter(t => named.has(t.n)).map(t => t.n);
}
// The answered `evidence` entries of a plan's draft ledger, read before they are committed: the loop's own hands file here, and a task the draft says
// is done is not handed again. A template the planner was given but never filled in has no summary, so it is never read as a result.
export function draftEvidence(repo, name) {
  let dir;
  try { dir = draftDir(repo, targetOf(name)); } catch { return []; }
  try { return parseLedger(readFileSync(join(dir, 'plan-ledger.evidence.md'), 'utf8')).entries.filter(e => hv(e, 'kind') === 'evidence' && hv(e, 'summary') !== ''); }
  catch { return []; }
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
// The plan's tasks that still need work: not delivered by evidence that still holds and says done, and not reopened by the current round's
// disposition. One selection for dispatch, the ordinary start and hand, completion and the readiness gates, so no caller reads a different queue.
export function pendingTaskList(repo, name, text = null, {extra = [], plan = null, tree = 'HEAD'} = {}) {
  const done = deliveredTasks(repo, name);
  const ledgerText = text ?? readAt(repo, 'HEAD', planLedger(name)) ?? '';
  let es = [];
  try { es = parseLedger(ledgerText).entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { /* the route refuses an unreadable ledger */ }
  for (const n of [...done.keys()]) {
    const e = es.findLast(x => Number(hv(x, 'task')) === n);
    if (!e || !/^done\b/i.test(hv(e, 'outcome'))) done.delete(n);
  }
  // A named repair is settled by the one round decision, not by whatever evidence the plan held before the correction: a repaired task with genuine
  // current-round evidence (committed, or filed in this round's draft) is already done and is not dispatched again.
  const repairs = repairTasks(repo, name, ledgerText), fresh = repairs.length ? repairFreshness(repo, name, {text: ledgerText, extra, plan, tree}) : null;
  // The evidence in hand that is not committed yet counts for every task whose answer it holds, not only for a named repair: a latest draft entry that
  // says done takes its task out of the queue here, before any route dispatches it, while one that is not done leaves its task pending. A named repair
  // is never settled by the draft alone: its own freshness decision below decides.
  const named = new Set(repairs), drafted = draftOutcomes(extra);
  for (const n of drafted.latest.keys()) {
    if (named.has(n)) continue;
    if (drafted.done.has(n)) done.set(n, 0); else done.delete(n);
  }
  for (const n of repairs) { done.delete(n); if (fresh?.genuine.has(n)) done.set(n, fresh.genuine.get(n).number ?? 0); }
  return parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? '').tasks.filter(x => x.n !== null && !done.has(x.n));
}
// The evidence entry that added a task's current answer after the correction, with a base at or after its commit and a done outcome.
// `extra` carries the entries a route is about to commit (the delivered route's draft) beside those already in the ledger.
function repairEvidence(repo, name, {text, extra = []}) {
  let es = [];
  try { es = parseLedger(text).entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { /* none */ }
  return [...es, ...(extra ?? []).filter(e => hv(e, 'kind') === 'evidence').map(e => ({...e, drafted: true}))];
}
// The commit that first added each evidence entry after the correction, read from the ledger's own history: an entry that predates the correction is
// not a new addition of this round however its base reads. An entry added with the correction itself is not one either.
function entriesAddedAfter(repo, name, correction) {
  const commits = (git(repo, ['log', '--reverse', '--format=%H', `${correction}..HEAD`, '--', planLedger(name)], {soft: true}) ?? '').split('\n').filter(Boolean), out = new Map();
  for (const h of commits) {
    let es = []; try { es = parseLedger(readAt(repo, h, planLedger(name)) ?? '').entries; } catch { continue; }
    for (const x of es) if (!out.has(x.number)) out.set(x.number, h);
  }
  return out;
}
// The proof and authority a persisted evidence entry carries, read as the passing delivery verdict reads them: a worker's account is not a verified
// result, and an authority no command writes is no provenance.
function entrySound(e) {
  const proof = /^## Proof observed\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(e.body ?? '')?.[1]?.trim() ?? '';
  if (!proof || /^(not verified|not run|pending|unavailable)\b/i.test(proof)) return false;
  const who = String(hv(e, 'authority') ?? '').trim();
  return /^(none needed|yes|the owner|waived)\b/i.test(who) || /\bthe owner\b/i.test(who);
}
// The one repair-freshness decision: for each task the current correction named, its latest evidence entry is genuine only when it is a new addition of
// this round (a committed one, or the draft about to be committed), it says done, its proof and authority hold, its base is at or after the correction
// and at or before the entry's own parent or the current candidate, and the approved task's terms and the code its entry found still hold. Everything
// else leaves the task outstanding. Returns the outstanding task numbers and, for the others, the entry that settled each.
export function repairFreshness(repo, name, {text = null, extra = [], plan = null, tree = 'HEAD'} = {}) {
  const ledgerText = text ?? readAt(repo, 'HEAD', planLedger(name)) ?? '';
  const pinned = activeDisposition(repo, name, ledgerText), out = {outstanding: [], genuine: new Map()};
  if (!pinned) return out;
  const named = [...new Set([...pinned.map.values()].flatMap(d => d.tasks))].sort((a, b) => a - b);
  if (!named.length) return out;
  const es = repairEvidence(repo, name, {text: ledgerText, extra}), added = entriesAddedAfter(repo, name, pinned.commit);
  const head = git(repo, ['rev-parse', '--verify', '--quiet', 'HEAD^{commit}'], {soft: true})?.trim() ?? null;
  const tasks = parsePlan(plan ?? readAt(repo, tree, planFile(name)) ?? '').tasks, holds = at => at && git(repo, ['merge-base', '--is-ancestor', at[0], at[1]], {soft: true}) !== null;
  const baseOf = e => { const b = String(hv(e, 'base') ?? '').trim(); return b ? git(repo, ['rev-parse', '--verify', '--quiet', `${b}^{commit}`], {soft: true})?.trim() ?? null : null; };
  // The task's standing terms and the code its entry found: compared with the approved plan and the current candidate, never with arbitrary prose.
  const termsHold = (at, task) => {
    let then; try { then = parsePlan(readAt(repo, at, planFile(name)) ?? '').tasks.find(t => t.n === task.n); } catch { then = null; }
    return !!then && termsOf(then) === termsOf(task);
  };
  const holdsNow = (at, task) => {
    if (!termsHold(at, task)) return false;
    const was = codeId(repo, name, at), now = codeId(repo, name, tree);
    return was === now || laterTaskFiles(repo, was, now, task, tasks);
  };
  for (const n of named) {
    const task = tasks.find(t => t.n === n), e = es.findLast(x => Number(hv(x, 'task')) === n), at = e ? baseOf(e) : null;
    const addedAt = !e ? null : e.drafted ? head : Number.isInteger(e.number) ? added.get(e.number) ?? null : null;
    // A draft has no code of its own yet: its terms are the correction's, and its base is bound by the candidate it will be added on.
    const genuine = !!task && !!e && hv(e, 'outcome') === 'done' && (e.drafted || entrySound(e)) && !!at && !!addedAt
      && holds([pinned.commit, at]) && holds([at, e.drafted ? head : `${addedAt}^`]) && (e.drafted ? termsHold(pinned.commit, task) : holdsNow(addedAt, task));
    if (genuine) out.genuine.set(n, {number: e.number, drafted: !!e.drafted}); else out.outstanding.push(n);
  }
  return out;
}
// The repaired tasks still outstanding this round, as the delivered route and the passing verdict both read them.
export const outstandingRepairs = (repo, name, opts = {}) => repairFreshness(repo, name, opts).outstanding;
// The tasks already delivered, as Map(task number → evidence entry number): the task's latest evidence entry in the committed ledger says its outcome is
// done (an incomplete latest outcome settles nothing, and an older result is never taken instead), and neither the task's assignment terms in the plan
// nor the code (the tree without the plan's own folder) differs from what the commit that added that entry held.
// `now`: {plan, tree} to read the plan text and the code from (a tree id, e.g. of the worktree) instead of HEAD, for a correction not yet committed.
export function deliveredTasks(repo, name, now = {}) {
  let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(name)) ?? '').entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { return new Map(); }
  const latest = new Map(es.map(e => [Number(hv(e, 'task')), e]).filter(([n]) => Number.isInteger(n))), out = new Map();
  if (!latest.size) return out;
  const tasksAt = ref => parsePlan(readAt(repo, ref, planFile(name)) ?? '').tasks, cur0 = now.plan !== undefined ? parsePlan(now.plan).tasks : tasksAt('HEAD'), code = codeId(repo, name, now.tree ?? 'HEAD');
  const commits = (git(repo, ['log', '--reverse', '--format=%H', 'HEAD', '--', planLedger(name)], {soft: true}) ?? '').split('\n').filter(Boolean);
  for (const [n, e] of latest) {
    if (hv(e, 'outcome') !== 'done') continue;
    const at = commits.find(h => { try { return parseLedger(readAt(repo, h, planLedger(name)) ?? '').entries.some(x => x.number === e.number); } catch { return false; } });
    if (!at) continue;
    const then = tasksAt(at).find(x => x.n === n), cur = cur0.find(x => x.n === n), was = codeId(repo, name, at);
    if (then && cur && termsOf(then) === termsOf(cur) && (was === code || (now.tree === undefined && sameOwnCode(repo, at)) || laterTaskFiles(repo, was, code, then, cur0))) out.set(n, e.number);
  }
  return out;
}
// A path's mode and content id, by path: the index's entries as the real index holds them (`ls-files -s`, which writes nothing), or the worktree's
// files as a commit of it would hold them (`git add -A` into a throwaway index that starts as a copy of the real one, so every tracked path is
// compared, a tracked deletion is seen, and only non-ignored untracked files join). A path the index holds twice (an unmerged entry) or a path git
// cannot read makes the snapshot unusable: it throws, never a partial answer.
function entriesOf(repo, env) {
  const out = git(repo, ['ls-files', '-s', '-z'], env ? {env} : {}), map = {};
  for (const row of String(out ?? '').split('\0').filter(Boolean)) {
    const m = /^(\d{6}) ([0-9a-f]{40,64}) (\d)\t([\s\S]+)$/.exec(row);
    if (!m) throw new Error(`an index entry cannot be read: ${row.slice(0, 80)}`);
    if (m[3] !== '0' || map[m[4]] !== undefined) throw new Error(`the index holds ${m[4]} more than once (an unmerged or repeated entry)`);
    map[m[4]] = `${m[1]} ${m[2]}`;
  }
  return map;
}
// The real index as a file, absolute, so that the worktree side can be read from a copy of it: a throwaway index that starts empty would treat
// every path as untracked, and the ignore rules would then hide a tracked file that is now matched, or a tracked deletion.
function indexFileOf(repo) {
  const p = git(repo, ['rev-parse', '--path-format=absolute', '--git-path', 'index'], {soft: true})?.trim()
    ?? git(repo, ['rev-parse', '--git-path', 'index']).trim();
  if (!p) throw new Error('the index path cannot be read');
  return isAbsolute(p) ? p : resolve(repo, p);
}
// What the index and the worktree hold, by content, taken without changing the real index or the worktree: {index: {path: "mode id"}, worktree: {...}}.
// Paths already dirty are in it, so that a return is compared with what was there before the worker started, not with HEAD. The worktree side is a
// copy of the real index brought up to the worktree (`git add -A` into it): every tracked path, ignored now or not, a tracked deletion, and the
// non-ignored untracked files. A state that cannot be read makes the snapshot unusable: it throws, never a partial answer.
export function snapshotOf(repo) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-snapshot-'));
  try {
    const index = entriesOf(repo, null), copy = join(dir, 'index');
    const real = indexFileOf(repo);
    if (existsSync(real)) copyFileSync(real, copy);
    const env = {GIT_INDEX_FILE: copy};
    try {
      if (!existsSync(copy)) git(repo, ['read-tree', 'HEAD'], {env});
      git(repo, ['add', '-A'], {env});
    } catch (e) { throw new Error(`the worktree cannot be read: ${firstLine(e)}`); }
    return {index, worktree: entriesOf(repo, env)};
  } finally { rmSync(dir, {recursive: true, force: true}); }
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

// The tree of the worktree as a commit would hold it (`git add -A` into a throwaway index), to compare the code before it is committed.
export function worktreeTree(repo) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-index-')), env = {GIT_INDEX_FILE: join(dir, 'index')};
  try { git(repo, ['add', '-A'], {env}); return git(repo, ['write-tree'], {env}).trim(); } finally { rmSync(dir, {recursive: true, force: true}); }
}
// The files the change itself edited: those that differ between its merge base with the default branch and `head`, so that what a merge of the default
// branch brought in is not counted. Null when there is no such base (or the change has no commit of its own).
function ownFiles(repo, head = 'HEAD') {
  const mb = git(repo, ['merge-base', defaultOrHead(repo), head], {soft: true})?.trim();
  if (!mb || mb === git(repo, ['rev-parse', head], {soft: true})?.trim()) return null;
  return new Set(git(repo, ['diff', '--name-only', '-z', '--no-renames', codeTree(repo, mb), codeTree(repo, head)], {soft: true})?.split('\0').filter(Boolean));
}
// The change's own files are as they were at `at`: the same content in every file it edited then or now, whatever a merge of the default branch brought in since.
function sameOwnCode(repo, at) {
  const then = ownFiles(repo, at), now = ownFiles(repo);
  if (!then || !now) return false;
  const files = [...new Set([...then, ...now])], at2 = ref => files.length ? git(repo, ['ls-tree', '-r', ref, '--', ...files], {soft: true}) : '';
  return at2(at) === at2('HEAD');
}
// Whether a later task's commit is all that changed since an earlier task's evidence was filed: every file that differs is named by another task's Write
// list and none by the evidence's own task, or by the paths its Proof runs over. A serial loop commits each task on its own, so the code tree a later task
// commits is never the tree the earlier task's evidence was filed on; the evidence stands while the change belongs to other tasks, and any change to a
// file the task names, to a file it proves, or to a file no other task names, does not.
function laterTaskFiles(repo, then, now, task, tasks) {
  if (!task?.fresh) return false;
  const changed = (git(repo, ['diff', '--name-only', '-z', '--no-renames', then, now], {soft: true}) ?? '').split('\0').filter(Boolean);
  const mine = [...assignmentOf(task).write, ...pathsIn(task.proof ?? '').map(x => x.path)];
  const others = tasks.filter(t => t.n !== task.n).flatMap(t => assignmentOf(t).write);
  return changed.length > 0 && changed.every(p => !pathIn(p, mine) && pathIn(p, others));
}

// How many changed lines (added and removed) the change has since the plan review, leaving out the plan's own folder and what a merge of the default branch brought in.
export function changedLines(repo, name, base, head = 'HEAD') {
  const own = ownFiles(repo, head), stat = git(repo, ['diff', '--numstat', '--no-renames', codeTree(repo, base), codeTree(repo, head), '--', '.', `:(exclude)plans/${name}`]).split('\n').filter(Boolean).map(l => l.split('\t')).filter(x => !own || own.has(x[2]));
  return {add: stat.reduce((n, x) => n + (Number(x[0]) || 0), 0), del: stat.reduce((n, x) => n + (Number(x[1]) || 0), 0), files: stat.length};
}

// The files the change added, changed and removed (the plan's own folder is in them; the callers ask for test files): between its merge base with the default branch and `head`, or between `base` and `head` when the change has no commit of its own.
export function changeKinds(repo, base, head) {
  const mb = git(repo, ['merge-base', defaultOrHead(repo), head], {soft: true})?.trim(), tip = git(repo, ['rev-parse', head], {soft: true})?.trim(), out = {added: [], changed: [], removed: []};
  const rows = git(repo, ['diff', '--name-status', '--no-renames', codeTree(repo, mb && mb !== tip ? mb : base), codeTree(repo, head)], {soft: true}) ?? '';
  for (const l of rows.split('\n').filter(Boolean)) { const [st, ...f] = l.split('\t'); (st === 'A' ? out.added : st === 'D' ? out.removed : out.changed).push(f.join('\t')); }
  return out;
}
// The `plans/*/test-times.json` files on the default branch, one for each plan, newest first by the time of the file's last commit: [{name, at, times}] (`times`: {total, files}).
// One `git log` finds them; `exclude` leaves out one plan (the change's own).
export function timesHistory(repo, exclude = null) {
  const ref = defaultOrHead(repo), log = git(repo, ['log', '--format=%x00%ct', '--name-only', ref, '--', ':(glob)plans/*/test-times.json'], {soft: true}) ?? '', seen = new Set(), out = [];
  for (const chunk of log.split('\0').filter(Boolean)) {
    const [ct, ...files] = chunk.split('\n').filter(Boolean);
    for (const f of files) {
      const name = /^plans\/([^/]+)\/test-times\.json$/.exec(f)?.[1];
      if (!name || seen.has(name)) continue;
      seen.add(name);
      const times = name === exclude ? null : readTimes(readAt(repo, ref, f), '/');
      if (times) out.push({name, at: Number(ct), times});
    }
  }
  return out;
}

// A run's output compared with the output its Proof line expects, ignoring trailing whitespace: a command passes only
// when what it printed is what the line says it prints.
const expectedMatches = (output, expected) => {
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
// The project's own private run storage: inside the repository's git common dir, which the project ignores. Each run
// keeps its output in its own folder, readable by its owner only; nothing outside that folder is removed or pruned.
function saveDiagnostics(r, repo, runId, runRoot = repo) {
  const inv = inventoryFailures(r.text, {exit: r.code, root: runRoot, truncated: r.truncated});
  if (!r.text.trim() && !r.truncated) return {...inv, path: null, available: false, why: 'the run printed nothing to keep', truncated: r.truncated};
  let path, why = null;
  try {
    const base = commonDir(repo) ?? git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim();
    const root = join(base, 'govkit', 'runs', String(runId));
    mkdirSync(root, {recursive: true, mode: 0o700});
    path = join(root, 'output.log');
    const cut = r.truncated ? `\n(output cut: ${r.bytes} bytes were reported and only the first ${ARTIFACT_MAX} are kept)` : '';
    writeFileSync(path, r.text + cut, {mode: 0o600});
    try { chmodSync(path, 0o600); } catch { /* the mode already protects it */ }
  } catch (e) { path = null; why = `the run's output could not be kept: ${firstLine(e)}`; }
  return {...inv, path, available: !!path, why, truncated: r.truncated};
}

// The same run's timing diagnostics: its captured per-file rows and derived limit data, kept with the private run folder and
// authenticated by the run id and the digest of the result text it belongs to. A missing, damaged or other run's file is no timing.
function saveTimingDiagnostic(repo, runId, digest, data) {
  if (!runId || !digest || !data?.times) return null;
  let path = null;
  try {
    const base = commonDir(repo) ?? git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim();
    const root = join(base, 'govkit', 'runs', String(runId));
    mkdirSync(root, {recursive: true, mode: 0o700});
    path = join(root, 'times.json');
    const tmp = `${path}.tmp-${process.pid}`;
    writeFileSync(tmp, JSON.stringify({version: 1, runId: String(runId), digest, times: data.times, over: data.over ?? [], openLines: data.openLines ?? [], fileLimit: data.fileLimit ?? null, level: data.level ?? null, figure: data.figure ?? null}), {mode: 0o600});
    renameSync(tmp, path);
    try { chmodSync(path, 0o600); } catch { /* the mode already protects it */ }
  } catch { path = null; }
  return path;
}
function readTimingDiagnostic(repo, rec) {
  if (!rec?.id || !rec?.digest) return null;
  try {
    const base = commonDir(repo) ?? git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim();
    const d = JSON.parse(readFileSync(join(base, 'govkit', 'runs', String(rec.id), 'times.json'), 'utf8'));
    if (!d || d.version !== 1 || d.runId !== String(rec.id) || d.digest !== rec.digest) return null;
    const t = d.times;
    if (!t || typeof t.total !== 'number' || !Number.isFinite(t.total) || t.total < 0 || !t.files || typeof t.files !== 'object' || Array.isArray(t.files)) return null;
    const files = {};
    for (const [file, row] of Object.entries(t.files)) {
      if (!file || !row || typeof row !== 'object' || typeof row.seconds !== 'number' || !Number.isFinite(row.seconds) || row.seconds < 0) return null;
      if (row.tests !== undefined && (typeof row.tests !== 'number' || !Number.isFinite(row.tests) || row.tests < 0)) return null;
      files[file] = {seconds: row.seconds, tests: typeof row.tests === 'number' ? row.tests : 0};
    }
    if (!Array.isArray(d.over) || !d.over.every(o => o && typeof o.file === 'string' && typeof o.seconds === 'number' && Number.isFinite(o.seconds) && ['new', 'changed', 'old'].includes(o.mark))) return null;
    if (!Array.isArray(d.openLines) || !d.openLines.every(x => typeof x === 'string')) return null;
    const over = d.over.map(o => ({file: o.file, seconds: o.seconds, tests: typeof o.tests === 'number' && Number.isFinite(o.tests) ? o.tests : 0, mark: o.mark}));
    const fileLimit = typeof d.fileLimit === 'number' && Number.isFinite(d.fileLimit) ? d.fileLimit : null;
    const level = typeof d.level === 'string' ? d.level : null;
    const figure = typeof d.figure === 'number' && Number.isFinite(d.figure) ? d.figure : null;
    return {times: {total: t.total, files}, over, openLines: [...d.openLines], fileLimit, level, figure};
  } catch { return null; }
}

// The committed candidate, materialized once in a private folder. Both the proofs and the project's check read exactly the
// bytes this check records: staged, dirty or untracked worktree bytes are never read, and the worktree and its index stay
// as they were. The folder is removed afterwards.
function snapshotAt(repo, ref = 'HEAD') {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-snapshot-')), idx = mkdtempSync(join(tmpdir(), 'govkit-snapidx-'));
  const env = {GIT_INDEX_FILE: join(idx, 'index')};
  try {
    git(repo, ['read-tree', ref], {env});
    git(repo, ['checkout-index', '-a', '-f', `--prefix=${dir}/`], {env});
    return dir;
  } catch (e) { rmSync(dir, {recursive: true, force: true}); throw e; }
  finally { rmSync(idx, {recursive: true, force: true}); }
}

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
    `- Inputs: version ${inputs.version} · project ${inputs.project}${keys.length ? ` · proof ${chosen.map(t => `${t.n} ${inputs.proofs[t.n]}`).join(' · proof ')}` : ''}`,
    `- Verdicts: project ${state}${Object.entries(verdicts.tasks).map(([n, v]) => `; task ${n} ${v}`).join('')}`,
    `- Checked on: code ${code} · default branch ${onto} · project check ${state}`,
    `flags: ${flags.length ? [...new Set(flags)].join('; ') : 'none'}`].join('\n');
}
// The whole mechanical delivery check text from its parts: the report shell's one owner.
export function mechanicalCheckDocument({name, tasks = null, chosen = [], base = '', head = '', reuse = null, proofs = '', mech = ''}) {
  const list = tasks ? chosen.map(t => t.n).join(', ') || 'none' : 'all';
  return [`# Mechanical delivery check: plan ${name}`, '', `Tasks: ${list}. Since the plan review passed (${base.slice(0, 9)}), at ${head.slice(0, 9)}.`, '', ...(reuse ? [reuse, ''] : []), '## Proofs run', '', proofs, '', '## Mechanical check', '', mech, ''].join('\n');
}
// The check. `base`: the commit at which the plan review passed. `tasks`: task numbers, or null for all. `prior`: checks made earlier (the start's, the
// ledger's); one whose recorded inputs are exactly the current ones supplies the project's check and each task's proofs, which are then not run again.
// `context`: {checker, env} — the checker's identity and the relevant environment, part of every input record.
// `say(line)` is told what is about to run and the longest it may take. Returns the facts, the flags and the texts.
export function deliverCheck(repo, {name, base, tasks = null, limit = 120, project = true, prior = [], say = null, clock = Date.now, context = {}, host = null, runId = null, today = null}) {
  const ran = [];
  const plan = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''), all = plan.tasks.filter(t => t.n !== null), chosen = tasks ? all.filter(t => tasks.includes(t.n)) : all;
  const head = commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim(), code = codeId(repo, name, 'HEAD'), onto = defaultTip(repo), flags = [];
  // The effective check definition and settings come from the trusted default branch, never from the candidate: a change
  // cannot widen or weaken what it is checked against.
  let c = null, cfg = null, bad = null;
  if (project) try { cfg = readConfig(repo, trustRef(repo)); c = cfg.check; } catch (e) { bad = firstLine(e); }
  // The canonical input identity, recomputed now from the pinned candidate and the trusted settings: one projection for the check,
  // its claim and its reuse, so the same identity decides what runs and what may be adopted.
  const inputs = checkInputs(repo, {name, base, tasks, context, snapshot: code});
  const scope = scopeOf(project, tasks, chosen, limit);
  // What an earlier check gives back: only typed results whose own recorded inputs are exactly the current ones. A legacy
  // or forged entry, a mutated pass field, a warm start record or a matching commit label qualifies nothing.
  const structured = prior.filter(p => p && p.inputs && p.verdicts);
  const projectPrior = project && !bad ? structured.find(p => p.inputs.project === inputs.project && ['passed', 'failed'].includes(p.verdicts.project)) ?? null : null;
  const proofPrior = t => commandsFor(t.proof).length ? structured.find(p => p.inputs.proofs?.[t.n] === inputs.proofs[t.n] && KNOWN_VERDICTS.has(p.verdicts.tasks?.[t.n])) ?? null : null;
  const projectExpected = {version: INPUT_VERSION, id: inputs.project, code, onto};
  const projectState = !project || bad ? 'unavailable' : !c ? 'none'
    : projectPrior ? (projectCoverage(projectPrior, projectExpected) ? 'passed' : 'failed') : 'pending';
  const choices = new Map(chosen.map(t => [t.n, chooseProof({commands: commandsFor(t.proof), prior: proofPrior(t), checkCommand: c?.command ?? null, projectState})]));
  const toRun = chosen.reduce((n, t) => { const choice = choices.get(t.n); return n + (choice.kind === 'commands' ? choice.commands.filter(x => x.action !== 'covered').length : 0); }, 0);
  const runCheck = !projectPrior && project && c;
  if (say && (toRun || runCheck)) say(`running ${[toRun && `${toRun} proof${toRun === 1 ? '' : 's'}`, runCheck && "the project's check"].filter(Boolean).join(' and ')}: ${toRun * limit + (runCheck ? c.timeout : 0)} s expected, stopped at ${toRun * ceilingOf(limit) + (runCheck ? c.ceiling : 0)} s at most`);
  let snap = null, runRec = null, runState = 'failed', fullText = null;
  if (toRun || runCheck) {
    snap = snapshotAt(repo, 'HEAD');
    // One claimed generation on the pinned snapshot; a live, unresolved or differently pinned generation is never replaced.
    if (runId) {
      const rec = readRun(repo, name);
      if (!rec || rec.id !== runId) throw refuse('check-unknown', 'stop', `the check run ${runId} is not the current one for ${name}; nothing was run.`);
      // The generation was claimed for one pinned candidate and scope: a run of anything else is not that generation's result.
      if (rec.inputs !== inputKey(inputs)) throw refuse('check-stale', 'stop', `the check run ${runId} was claimed for other inputs; nothing was run.`);
      runRec = {id: runId};
    } else {
      const claimed = beginRun(repo, {name, inputs, request: scope, ceiling: toRun * ceilingOf(limit) + (runCheck ? c.ceiling : 0), host: host ?? {...runHost(), ...(context.host ?? {})}});
      if (!claimed.started) throw refuse('check-running', 'stop', `the delivery check of ${name} is ${claimed.state} (run ${claimed.id}); it was not replaced. Reattach or wait for it: govkit next ${name} --timed; read a finished one: govkit deliver-check ${name}.`);
      runRec = claimed;
    }
  }
  try {
    // Each Proof line gives typed results: a clear command runs and passes only on its stated exit and output; anything
    // else is an observation, never run, and never a verified result. A reused result keeps its type and its verdict.
    const keys = [], reusedTasks = [], proofNodes = []; let from = null;
    const addReused = n => { if (!reusedTasks.includes(n)) reusedTasks.push(n); };
    const runProofSpec = (t, spec) => {
      const r = run('sh', ['-c', spec.command], snap, limit, ceilingOf(limit), null, clock, spec.exit ?? null);
      const matches = spec.expected === null || expectedMatches(r.text, spec.expected);
      const exitOk = spec.exit === null || spec.exit === undefined ? r.code === 0 : r.code === spec.exit;
      const verdict = r.timedOut ? 'timed out' : !exitOk || !matches ? 'failed' : 'passed';
      const long = verdict === 'passed' && r.seconds > limit;
      const expectedExit = spec.exit ?? null;
      const note = [expectedExit !== null ? ` · expected exit ${expectedExit}` : '', spec.expected !== null ? ` · expected \`${spec.expected}\`` : ''].join('');
      if (long) ran.push({what: `proof \`${spec.command}\` of task ${t.n}`, seconds: r.seconds, expected: limit});
      if (verdict === 'timed out') flags.push(`proof timed out, task ${t.n}`);
      else if (verdict === 'failed') flags.push(`proof failed, task ${t.n}`);
      const output = verdict === 'passed' ? r.tail : formatFailureInventory(r.text, {exit: r.code, root: snap, truncated: r.truncated || r.timedOut});
      return {text: `- task ${t.n} · \`${spec.command}\` · ${long ? `passed · ${r.seconds} s (expected ${limit} s)` : `${how(r, ceilingOf(limit))} · ${r.seconds} s`}${note}\n${indent(output || '(no output)')}`,
        results: [{task: t.n, kind: 'command', command: spec.command, exit: r.code, expected: spec.expected, expectedExit, verdict, seconds: r.seconds}]};
    };
    const coveredProof = (t, spec) => ({text: `- task ${t.n} · \`${spec.command}\` · passed · covered by the project's check`,
      results: [{task: t.n, kind: 'command', command: spec.command, exit: 0, expected: spec.expected, expectedExit: spec.exit ?? null, verdict: 'passed'}]});
    for (const t of chosen) {
      const choice = choices.get(t.n), p = choice.kind === 'reuse' ? choice.prior : null;
      keys.push(`task ${t.n} ${proofKey(t.proof)}`);
      if (p) {
        const v = p.verdicts.tasks[t.n], typed = (p.proofResults ?? []).filter(x => Number(x.task) === t.n);
        flagFor(t.n, v, flags);
        proofNodes.push({text: proofsByTask(p.proofs, keysOf(p.mech)).get(t.n)?.text ?? `- task ${t.n} · ${v}`,
          results: typed.length ? typed.map(x => ({...x, task: t.n})) : [{task: t.n, kind: 'command', command: null, exit: null, expected: null, expectedExit: null, verdict: v}]});
        addReused(t.n); from ??= p; continue;
      }
      if (choice.kind === 'observation') {
        flags.push(`proof is an observation only, task ${t.n}`);
        proofNodes.push({text: `- task ${t.n} · observation: not run by the command · Proof: ${collapse(t.proof)}`,
          results: [{task: t.n, kind: 'observation', command: null, exit: null, expected: null, expectedExit: null, verdict: 'observation'}]});
        continue;
      }
      for (const {spec, action} of choice.commands) {
        if (action === 'run') proofNodes.push(runProofSpec(t, spec));
        else if (action === 'covered') { addReused(t.n); proofNodes.push(coveredProof(t, spec)); }
        else proofNodes.push({task: t, spec, deferred: true});
      }
    }
    if (projectPrior) from ??= projectPrior;
    // Only an explicit Write grants ownership. Before Write existed, use the exact step files, never Read or a basename.
    const own = ownFiles(repo, head), changed = git(repo, ['diff', '--name-only', '-z', '--no-renames', codeTree(repo, base), codeTree(repo, head)]).split('\0').filter(f => f && !f.startsWith(`plans/${name}/`) && (!own || own.has(f)));
    const named = all.flatMap(t => t.fresh ? assignmentOf(t).write : t.steps.map(s => s.file).filter(Boolean));
    const unplanned = changed.filter(f => !pathIn(f, named));
    const untouched = [...new Set(chosen.flatMap(t => t.steps.map(s => s.file).filter(f => f && !changed.includes(f))))];
    if (unplanned.length) flags.push(`unplanned file (${unplanned.length})`);
    // Evidence: the newest entry of each task checked.
    let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(name)) ?? '').entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { /* none */ }
    const latest = chosen.map(t => es.findLast(e => Number(hv(e, 'task')) === t.n)).filter(Boolean);
    const differs = latest.filter(e => !/^no\.?$/i.test(section(e, 'Differs from the task'))).map(e => `task ${hv(e, 'task')} (entry ${e.number}): ${collapse(section(e, 'Differs from the task')) || 'not said'}`);
    for (const e of latest) if (differs.some(d => d.startsWith(`task ${hv(e, 'task')} `))) flags.push(`differs from the task, task ${hv(e, 'task')}`);
    const found = latest.flatMap(e => findingsOf(e.raw, e.number)).filter(f => f.status === 'open' || f.status === 'note').map(f => `${idOf(f)} ${f.line.replace(/^- /, '')}`);
    const size = changedLines(repo, name, base, head);
    // The project's declared check.
    let proj = 'not run (--no-project-check)', state = 'not run', times = null, diagnostics = null, projectRan = false;
    if (bad) { proj = `not run: ${bad}`; flags.push('project check not run: govkit.yaml is malformed'); }
    else if (projectPrior) { proj = String(projectPrior.project ?? '').replace(/^- Project check: /, '').split('\n').filter(l => !TIME_LINE.test(l)).join('\n'); state = projectPrior.verdicts.project; times = projectPrior.times ?? null; diagnostics = projectPrior.diagnostics ?? null; flagFor('project', state, flags); }
    else if (project && !c) { proj = 'none declared'; state = 'none declared'; }
    else if (project) {
      // The reporter (govkit/examples/test-times.mjs) writes each test file's time to a file outside the repository, named by GOVKIT_TEST_TIMES.
      const tdir = mkdtempSync(join(tmpdir(), 'govkit-times-')), tfile = join(tdir, 'times.json');
      let r, ok, got = null;
      try {
        r = withCheckLock(repo, c.exclusive, say, () => run(c.command[0], c.command.slice(1), snap, c.timeout, c.ceiling, {GOVKIT_TEST_TIMES: tfile}, clock));
        // The reporter names files where the check actually ran: inside this run's snapshot, never the source worktree.
        try { got = readTimes(readFileSync(tfile, 'utf8'), snap ?? repo); } catch { /* no times file */ }
      } finally { rmSync(tdir, {recursive: true, force: true}); }
      ok = !r.timedOut && r.code === 0;
      diagnostics = saveDiagnostics(r, repo, runRec?.id ?? `check-${process.pid}-${Date.now()}`, snap ?? repo);
      times = {total: r.seconds, files: got?.files ?? {}};
      projectRan = true;
      const failure = ok ? '' : formatFailureInventory(r.text, {exit: r.code, root: snap, truncated: r.truncated || r.timedOut});
      proj = `\`${c.command.join(' ')}\` ${ok ? 'passed' : `failed (${how(r, c.ceiling)})`} · ${r.seconds} s${r.long ? ` (expected ${c.timeout} s)` : ''}${ok ? '' : `\n${indent(failure)}`}`;
      if (ok && r.long) ran.push({what: "the project's check", seconds: r.seconds, expected: c.timeout});
      state = ok ? 'passed' : r.timedOut ? 'timed out' : 'failed';
      if (!ok) flags.push(`project check ${r.timedOut ? 'timed out' : 'failed'}`);
    }
    // A proof left to the project's check is settled by that check's result on the pinned snapshot: a pass covers it, and
    // anything else runs the pinned command so a missing or failed result is never taken as proof.
    for (const node of proofNodes) {
      if (!node.deferred) continue;
      const t = node.task, spec = node.spec;
      if (state === 'passed') { const made = coveredProof(t, spec); node.text = made.text; node.results = made.results; }
      else { const made = runProofSpec(t, spec); node.text = made.text; node.results = made.results; }
      delete node.deferred;
    }
    const proofs = proofNodes.map(n => n.text), proofResults = proofNodes.flatMap(n => n.results);
    // The test times (govkit/bin/lib/test-times.mjs): from the level up, each file over the limit; the lines sit under the project check line, so that a reused check carries them.
    const tcfg = cfg?.times, level = levelOf(tcfg?.level), fileLimit = tcfg?.fileLimit ?? null, figure = c && tcfg ? figureOf(level, {target: c.timeout, startLimit: tcfg.startLimit}) : null;
    let over = [], openLines = [];
    if (state === 'passed' && times && fileLimit !== null) {
      const hasFiles = Object.keys(times.files).length > 0;
      // Each file over the limit is known only when the runner gave times; the whole time against the figure is known either way.
      over = hasFiles && fileLimit !== null && perFileApplies(level) ? filesOver(times.files, fileLimit, changeKinds(repo, base, head)) : [];
      const lines = checkLines({total: times.total, figure, level, tests: hasFiles ? sumTests(times.files) : null, over, limit: fileLimit, perFile: hasFiles && fileLimit !== null && perFileApplies(level)});
      proj += lines.map(l => `\n    ${l}`).join('');
      if (over.length) {
        let ledger = ''; try { ledger = readAt(repo, 'HEAD', planLedger(name)) ?? ''; } catch { /* none */ }
        openLines = unsettled(over, findingsOf(ledger), {name, today}).map(o => slowLine(o, fileLimit));
      }
    }
    const verdicts = {project: state, tasks: Object.fromEntries(proofResults.map(x => [x.task, x.verdict]))};
    const proofsText = proofs.length ? proofs.join('\n') : 'no task checked';
    const did = [reusedTasks.length && `the proofs of ${reusedTasks.length === 1 ? 'task' : 'tasks'} ${reusedTasks.join(', ')}`, projectPrior && "the project's check"].filter(Boolean).join(' and ');
    const reuse = from ? reuseSentence({since: from.ranAt ?? from.head, notRun: did}) : null;
    const mech = mechanicalCheck({reuse, files: changed, size, unplanned, untouched, differs, found, project: proj, ran, keys, inputs, chosen, verdicts, state, code, onto, flags});
    const text = fullText = mechanicalCheckDocument({name, tasks, chosen, base, head, reuse, proofs: proofsText, mech});
    if (projectRan && runRec?.id && times) saveTimingDiagnostic(repo, runRec.id, resultDigest(text), {times, over, openLines, fileLimit, level, figure});
    // A project with no declared check, or a check not asked for, is not a failure of the run: the proofs decide, and a malformed
    // settings file or an explicit failure still cannot pass.
    const projectOk = ['passed', 'none declared'].includes(state) || (state === 'not run' && (!project || bad === null) && !project);
    const tasksOk = Object.values(verdicts.tasks).every(v => v === 'passed' || v === 'observation');
    runState = projectOk && tasksOk ? 'passed' : Object.values(verdicts.tasks).includes('timed out') || state === 'timed out' ? 'timed out' : 'failed';
    return {head, base, tasks, code, onto, state, ran, times, over, openLines, fileLimit, level, figure, reused: !!from, ranAt: from ? from.ranAt ?? from.head : head, runId: from?.runId ?? runId ?? null, flags: [...new Set(flags)], proofs: proofsText, proofResults, inputs, verdicts, diagnostics, project: `- Project check: ${proj}`, mech, text};
  } finally {
    if (snap) { try { rmSync(snap, {recursive: true, force: true}); } catch { /* a leftover snapshot is outside the project */ } }
    // The run's record carries the whole check, so that a session that reads it late sees the result, not just its name. A check that
    // could not be built keeps the stating line.
    if (runRec) { try { finishRun(repo, {name, id: runRec.id, state: runState, output: fullText ?? `${runState}: ${name}`, inputs}); } catch { /* the terminal result could not be published; it stays running and is not a pass */ } }
  }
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
function flagFor(task, verdict, flags) { const flag = verdictFlag(task, verdict); if (flag) flags.push(flag); }

// The check for the commit at HEAD: the start's own when it was made at this commit (unless `again`); else made now, reusing what an earlier check on the same code
// recorded (the start's, or the newest delivery review's in the ledger) unless `fresh`. `es`: the ledger's entries.
export function checkFor(repo, t, {held = null, fresh = false, es = null, tasks, limit, project, ctx = null, say = ctx?.say ?? null, clock = ctx?.clock ?? Date.now, again = false, prior = []} = {}) {
  if (!again && !fresh && held?.head === (commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim())) {
    // The same commit is not enough: the trusted settings, the base or the context may have moved around it.
    const now = projectInputs(repo, {name: t.name, base: reviewBase(repo, t)});
    if (held.inputs?.project === now.id) return held;
  }
  if (!es) { es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ } }
  const ledgered = [...es].reverse().filter(e => hv(e, 'kind') === 'delivery-review').map(recordedCheck).find(Boolean) ?? null;
  // What the ledgered check ran on is the code of the newest delivery review, whose route committed that run's times beside the ledger.
  if (ledgered) ledgered.times = readTimes(readAt(repo, 'HEAD', timesPath(t.name)) ?? '', '/');
  const dc = deliverCheck(repo, {name: t.name, base: reviewBase(repo, t), tasks: tasks === undefined ? correctedTasks(es) : tasks, limit, project, say, clock, prior: fresh ? [] : [...(prior ?? []), held, ledgered], context: ctx?.verification ?? {}});
  if (ctx && dc.ran.length) offerRanLong(ctx, t.name, dc.ran);
  if (ctx) offerSlow(ctx, t.name, dc);
  return dc;
}
// One offered follow-up (capability review) for each thing that ran long in this plan's delivery check, unless one was filed already. A failure is said in a line.
function offerRanLong(ctx, plan, ran) {
  const have = followUpsOf(ctx.repo);
  for (const x of ran) {
    const head = `${x.what} ran long in plan ${plan}:`;
    if (have.some(f => f.seenIn === plan && f.summary.startsWith(head))) continue;
    try {
      commitFollowUp(ctx, {target: (() => { try { return checkTarget(ctx.repo, 'review'); } catch { return checkTarget(ctx.repo, 'new'); } })(), summary: collapse(`${head} ${x.seconds} s, expected ${x.expected} s`), seenIn: plan, owner: '',
        bodies: {why: 'a run that takes longer than expected slows every check and, past the ceiling, is stopped as a hang', seen: `the delivery check of plan ${plan}: ${x.what} passed in ${x.seconds} s, expected ${x.expected} s`, approach: 'none', notChecked: 'none'}});
    } catch (e) { ctx.say?.(`could not file the follow-up for ${x.what}: ${firstLine(e)}`); }
  }
}

// One offered follow-up for each old test file over its limit, and one for a recommended move up a level, unless an offered or open one already names it
// (nor one this plan raised). A failure is said in a line.
function offerSlow(ctx, plan, dc) {
  if (dc.state !== 'passed' || !dc.times) return;
  const todo = [];
  const have = followUpsOf(ctx.repo);
  for (const o of dc.over.filter(x => x.mark === 'old')) if (!fileOffered(have, o.file) && !have.some(f => f.seenIn === plan && f.summary.includes(o.file)))
    todo.push({summary: oldSummary(o, dc.fileLimit), why: 'a test file over its time limit slows every check; it is offered once, and the change that found it was not held for it', seen: `the delivery check of plan ${plan}: ${o.file} took ${o.seconds} s in the run, over its ${dc.fileLimit} s limit, and the change did not touch it`});
  const earlier = timesHistory(ctx.repo, plan).map(h => h.times.total).filter(x => typeof x === 'number');
  if (dc.figure !== null && recommendMove({level: dc.level, total: dc.times.total, earlier, figure: dc.figure}) && !moveOffered(have, dc.level))
    todo.push({summary: `${moveSummary(dc.level)}: ${dc.times.total} s against ${dc.figure} s, after ${earlier[0]} s and ${earlier[1]} s`, why: moveLine({level: dc.level, total: dc.times.total, earlier, figure: dc.figure}), seen: `the delivery check of plan ${plan}, and the two recorded changes before it`});
  for (const x of todo) {
    try {
      commitFollowUp(ctx, {target: (() => { try { return checkTarget(ctx.repo, 'review'); } catch { return checkTarget(ctx.repo, 'new'); } })(), summary: collapse(x.summary), seenIn: plan, owner: '', bodies: {why: x.why, seen: x.seen, approach: 'none', notChecked: 'none'}});
    } catch (e) { ctx.say?.(`could not file the follow-up "${x.summary.slice(0, 60)}": ${firstLine(e)}`); }
  }
}

// A draft delivery-review entry with the check written into its Proofs run and Mechanical check sections.
// The Findings section gets one open line for each new or changed test file over its limit that no `accepted` line names.
export const fillDelivery = (raw, dc) => !dc ? raw : raw
  .replace(/(^## Proofs run\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (all, head) => `${head}${dc.proofs}\n`)
  .replace(/(^## Mechanical check\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (all, head) => `${head}${dc.mech}\n`)
  .replace(/(^## Findings\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, head, body) => dc.openLines?.length ? `${head}${body.replace(/\n+$/, '')}\n${dc.openLines.join('\n')}\n` : all);

// The states in which a claimed check has no terminal result yet: no reviewer is chosen from one.
const WAITING = ['starting', 'running', 'uncertain'];
// Two input records are the same result's only when the version, the project and every proof agree.
const sameInputs = (was, now) => !!was && !!now && was.version === now.version && was.project === now.project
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
  const allowed = allowNone ? ['passed', 'none declared'] : ['passed'];
  const verdict = pass.verdicts?.project, state = pass.state;
  if (!allowed.includes(verdict) || state !== verdict) return null;
  if (pass.code !== undefined && pass.code !== want.code) return null;
  if (pass.onto !== undefined && pass.onto !== want.onto) return null;
  return pass;
}
// Whether `dc` is the completed result for the code and inputs the plan has now: one made at this commit, or one whose recorded
// inputs are exactly the current ones. A hold, or a plan-only commit, moves HEAD without changing the code the check read; it keeps
// the result. A pending, running or uncertain record is never current, and its own headline never makes it one.
export function checkCurrent(repo, {name, base, dc}) {
  if (!dc || dc.pending || WAITING.includes(dc.state)) return false;
  const head = commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim();
  if (dc.head === head) return true;
  if (!dc.inputs) return false;
  return sameInputs(dc.inputs, checkInputs(repo, {name, base, tasks: dc.tasks ?? null, context: {}}));
}
// The reviewer's one admission: the current terminal result of this plan's whole delivery check, or why there is none yet.
// `held`: the start's own stored check, used only when it is still the completed result for this code. `{ready, state, dc}` or
// `{ready: false, state, why}`. A failing result is a result: its doubts go to the reviewer, and it is never read as a pass.
export function reviewReadiness(repo, t, {base = null, held = null, limit = 120, project = true} = {}) {
  const name = t.name, at = base ?? reviewBase(repo, t);
  if (held && checkCurrent(repo, {name, base: at, dc: held})) return {ready: true, state: held.state, dc: held};
  const rec = readRun(repo, name);
  if (!rec) return {ready: false, state: 'none', why: `no mechanical check has been made for this code (govkit deliver-check ${name})`};
  if (WAITING.includes(rec.state)) return {ready: false, state: rec.state, runId: rec.id, why: `the delivery check of ${name} is ${rec.state} (run ${rec.id})`};
  const head = commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim();
  const planNow = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''), chosen = planNow.tasks.filter(x => x.n !== null);
  const inputs = checkInputs(repo, {name, base: at, tasks: null, context: {}}), current = currentResult(rec, {inputs, request: scopeOf(project, null, chosen, limit)});
  if (!current) return {ready: false, state: rec.state, runId: rec.id, why: `the last delivery check of ${name} (run ${rec.id}) is not the completed result for this code (govkit deliver-check ${name})`};
  return {ready: true, state: rec.state, runId: rec.id, dc: adoptedCheck(repo, rec, current, {head, inputs})};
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
// The delivery reviewer choice from plain facts: no repo or git read lives here. `current` says whether `dc` is the
// completed check for this code; `since` and `moved` describe what changed after an independent delivery review.
export function freshDecision({name = '', plan = null, es = [], dc = null, current = true, wait = null, lines = 0, was = null, since = null, moved = 0, over = FRESH_OVER_LINES} = {}) {
  if (plan?.ratings?.present && follows(plan).way === 'in-place' && !es.some(e => hv(e, 'kind') === 'evidence')) return {fresh: false, none: true, why: 'the work was done in place: no delivery review is made of it'};
  if (!current) return {missing: true, ...(wait ? {wait} : {})};
  if (since) {
    const how = `${moved} lines changed since the fresh review (entry ${was.number}, at ${since.slice(0, 9)}), against ${lines} since the plan review`;
    return moved * 2 > lines ? {fresh: true, why: `${how}: more than half, so it is reviewed as for the first time`} : {fresh: false, recheck: {since, entry: was.number}, why: `a fresh session reviewed this delivery (entry ${was.number}); ${how}`};
  }
  const evidence = es.filter(e => hv(e, 'kind') === 'evidence'), own = [...new Set(evidence.map(e => Number(hv(e, 'task'))))].filter(n => /^this session\b/i.test(hv(evidence.findLast(e => Number(hv(e, 'task')) === n), 'worker')));
  const high = plan?.ratings?.present && follows(plan).freshDelivery ? plan.ratings.risk : null;
  const asks = [high ? `the work's risk is rated high${high.reason ? ` (${high.reason})` : ''}` : null, own.length ? `the planning session carried out ${own.length === 1 ? 'task' : 'tasks'} ${own.join(', ')} itself (the evidence says "this session")` : null,
    dc?.flags?.length ? `the mechanical check flagged: ${dc.flags.join('; ')}` : null, lines > over ? `the change is large: ${lines} changed lines, over the ${over} that review.fresh_delivery_over_lines allows` : null].filter(Boolean);
  return asks.length ? {fresh: true, why: asks.join('; and ')} : {fresh: false};
}
export function needsFresh(repo, {name, es, dc, base}) {
  const thePlan = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''), current = checkCurrent(repo, {name, base, dc});
  const wait = WAITING.includes(dc?.state) ? `the delivery check of ${name} is ${dc.state}${dc.runId ? ` (run ${dc.runId})` : ''}` : null;
  let lines = 0, was = null, since = null, moved = 0, over = FRESH_OVER_LINES;
  if (current) {
    const ch = changedLines(repo, name, base); lines = ch.add + ch.del;
    was = es.findLast(e => hv(e, 'kind') === 'delivery-review' && /^independent/.test(hv(e, 'reviewer')));
    since = was && git(repo, ['rev-parse', '--verify', '-q', `${hv(was, 'base')}^{commit}`], {soft: true})?.trim();
    if (since) { const now = changedLines(repo, name, since); moved = now.add + now.del; }
    else { try { over = readConfig(repo, 'HEAD').review.fresh_delivery_over_lines; } catch { /* the check flagged it */ } }
  }
  return freshDecision({name, plan: thePlan, es, dc, current, wait, lines, was, since, moved, over});
}
// The files changed since a commit (the plan's own folder left out), one line each with its changed lines.
export function filesSince(repo, name, since) {
  const own = ownFiles(repo), rows = git(repo, ['diff', '--numstat', '--no-renames', codeTree(repo, since), codeTree(repo, 'HEAD'), '--', '.', `:(exclude)plans/${name}`]).split('\n').filter(Boolean).map(l => l.split('\t')).filter(x => !own || own.has(x[2]));
  return rows.map(([a, d, f]) => `- ${f}: +${a} -${d}`);
}
// The one line the start of a delivery review gives: who reviews, and what to do.
export function whoReviews(repo, name, need) {
  if (need.none) return `Who reviews: nobody: ${need.why}; it is closed by the route done in place.`;
  if (need.missing) return need.wait
    ? `Who reviews: nobody chosen yet: ${need.wait}, so its result is not available; the reviewer is chosen from it when it ends (govkit next ${name} --timed). No reviewer is handed from a check with no result.`
    : `Who reviews: not known until the mechanical check is made for this commit: govkit deliver-check ${name}.`;
  if (need.recheck) return `Who reviews: you, the planning session, in a short re-check of what changed since the fresh review: ${need.why}.`;
  return need.fresh ? `Who reviews: a fresh session, because ${need.why}. Run: govkit hand ${name} --unit delivery-review`
    : 'Who reviews: you, the planning session, in your own context: no task of yours was done here, no flag, and the change is not large.';
}

// ---- The check of the pinned candidate, as one claimed run. A detached child (its own process group) carries the check; the
// session is told when it ends and woken to collect the result, so no agent supervises it. A host that cannot both notify and
// wake a session runs the check in the foreground.
function checkInputs(repo, {name, base, tasks = null, context = {}, snapshot = null}) {
  const plan = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''), all = plan.tasks.filter(t => t.n !== null), chosen = tasks ? all.filter(t => tasks.includes(t.n)) : all;
  const code = snapshot ?? codeId(repo, name, 'HEAD'), checker = context.checker ?? CHECKER, env = context.env ?? {};
  const proj = projectInputs(repo, {name, base, checker, env, snapshot: code});
  const proofs = Object.fromEntries(chosen.map(t => [t.n, proofInputs(repo, {name, proof: t.proof, checker, env, snapshot: code}).id]));
  return {version: INPUT_VERSION, project: proj.id, proofs};
}
const TERMINAL_STATES = ['passed', 'failed', 'timed out'];
// The project mode and task selection a result was produced for, in one comparable record: a whole check for other tasks, or one
// made with the project's check left out, is a different result, whatever the candidate and its proofs say.
const scopeOf = (project, tasks, chosen, limit) => ({project, tasks: tasks ? chosen.map(t => t.n).sort((a, b) => a - b) : null, limit: limit ?? 120});
const sameScope = (was, now) => !!was && !!now && was.project === now.project && was.limit === now.limit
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
export function currentResult(rec, {inputs, request = null} = {}) {
  if (!rec || !TERMINAL_STATES.includes(rec.state) || !request) return null;
  if (rec.inputs !== inputKey(inputs) || !sameScope(rec.request, request)) return null;
  const text = typeof rec.output === 'string' ? rec.output : '';
  if (!text || rec.digest !== resultDigest(text) || !/^# Mechanical delivery check: plan /m.test(text)) return null;
  const {proofs, mech} = checkSections(text), verdicts = verdictsOfMech(mech);
  if (!verdicts || stateOfVerdicts(verdicts, request.project) !== rec.state) return null;
  // A result that reports fewer or other tasks than the ones its inputs pinned is incomplete, and incomplete never passes.
  const expected = Object.keys(inputs.proofs ?? {});
  if (!expected.every(n => n in verdicts.tasks) || Object.keys(verdicts.tasks).some(n => !expected.includes(n))) return null;
  return {state: rec.state, text, verdicts, proofs, mech};
}
// The check an adopted result stands in for, rebuilt from its own text so that the review reads the whole check and its flags.
// When the same start record still holds the captured check (authenticated by the published text's digest), its per-file rows and
// timing settings are kept: they are the same run's diagnostics, never a later reading. The run identity stays with the result.
function adoptedCheck(repo, rec, current, {head, inputs, held = null}) {
  const {text, mech, proofs} = current;
  const said = (/^flags: (.*)$/m.exec(mech)?.[1] ?? '').trim();
  const flags = !said || said === 'none' ? [] : said.split('; ').map(x => x.trim()).filter(Boolean);
  const project = mech.split('\n').find(l => l.startsWith('- Project check: ')) ?? '- Project check: not run';
  const keep = held && held.state === current.state && resultDigest(held.text) === rec.digest && sameInputs(held.inputs, inputs);
  const saved = keep ? held : readTimingDiagnostic(repo, rec);
  const checked = CHECKED.exec(mech);
  return {head, base: null, tasks: null, code: checked?.[1] ?? saved?.code ?? null, onto: checked?.[2] ?? saved?.onto ?? null, state: current.state, ran: [],
    times: saved?.times ?? null, over: saved?.over ?? [], openLines: saved?.openLines ?? [],
    fileLimit: saved?.fileLimit ?? null, level: saved?.level ?? null, figure: saved?.figure ?? null,
    reused: true, ranAt: rec.endedAt ?? head, runId: rec.id, flags, proofs, proofResults: [],
    inputs, verdicts: current.verdicts, diagnostics: rec.outputPath ?? null, project, mech, text};
}
// The state of the process group `pid` leads, as the host can list it: 'live' while a member can still run, 'stopped' when none can
// (a killed leader this process has not reaped yet is a zombie, not a live member), and 'unknown' where the host cannot list members.
function groupState(pid) {
  if (process.platform !== 'linux') return treeState(pid);
  let entries; try { entries = readdirSync('/proc'); } catch { return 'unknown'; }
  for (const e of entries) {
    if (!/^\d+$/.test(e)) continue;
    let stat; try { stat = readFileSync(`/proc/${e}/stat`, 'utf8'); } catch { continue; }
    const fields = stat.slice(stat.lastIndexOf(')') + 2).trim().split(/\s+/);
    if (Number(fields[2]) !== Number(pid)) continue;   // field 5 is the process group
    if (fields[0] !== 'Z') return 'live';
  }
  return 'stopped';
}

// The ownership-aware adapter of a detached check. It issues the one reference form (launch.mjs) at launch, and reads or stops a
// process only while that reference still names the very process it was issued for: its recorded start must still be that pid's.
// A reused pid, a bare or unreadable reference, and any failed probe are `unknown`: no signal is sent and the generation is not
// reported stopped. The foreground host (verification-run.mjs) is a separate adapter and never stops a detached child.
export function backgroundHost(request) {
  return {
    name: 'detached',
    clock: () => Date.now(),
    launch(claim) {
      const url = new URL('./deliver.mjs', import.meta.url).href;
      const script = 'import(process.argv[1]).then(m => m.backgroundCheck(JSON.parse(process.argv[2]))).catch(e => { console.error(String(e && e.stack || e)); process.exit(1); })';
      const child = spawn(process.execPath, ['--input-type=module', '-e', script, url, JSON.stringify({...request, runId: claim.id})], {cwd: request.repo, detached: true, stdio: 'ignore', env: process.env});
      child.on('error', () => {}); child.unref();
      const ref = processRef(child.pid);
      if (!ref) throw new Error('could not start the background check');
      return ref;
    },
    // The same reference form the record holds is the one read and stopped here. A group is proved stopped only when its leader is
    // gone and its group is gone; it is live only while that leader is still the process the launch made; anything else is unknown.
    state(id) {
      const pid = pidOfRef(id);
      if (pid === null) return 'unknown';
      const tree = groupState(pid), owner = refOwner(id);
      if (tree === 'stopped' && owner === 'gone') return 'stopped';
      return tree === 'live' && owner === 'owned' ? 'live' : 'unknown';
    },
    // Only a group still proved to belong to this launched generation is signalled, and its stop must be confirmed to count.
    stopTree(id) {
      const pid = pidOfRef(id);
      if (pid === null || refOwner(id) !== 'owned') return 'unknown';
      stopOwnedTree(pid);
      return groupState(pid) === 'stopped' ? 'stopped' : 'unknown';
    }
  };
}
// The adapter a stored generation is read and stopped through: the one that launched it. A record that names no owner is read through
// the foreground host, which stops nothing it did not start.
const hostForRecord = (repo, rec) => (rec?.owner === 'detached' ? backgroundHost({repo}) : runHost());

// The check's timed wake-ups belong to its claimed run: removed from the host and cleared from the record, so a check that has ended
// leaves no timer behind. A call with no launcher cannot remove them, so it keeps them on the record and says why. {removed, failed, why}.
export function clearCheckWakeup(repo, {name, id = null, launcher = null, env = process.env} = {}) {
  const cur = wakeupIds(repo, {name});
  if (id && cur.id !== id) return {removed: [], failed: []};   // an older generation's timer is not this check's to remove
  if (!cur.ids.length) return {removed: [], failed: []};
  const l = launcher ?? paseoFor(env);
  if (!l) return {removed: [], failed: [], why: 'this call has no launcher'};
  const r = removeWakeup(l, cur.ids);
  clearWakeupIds(repo, {name, id: cur.id, ids: r.removed});
  return {removed: r.removed, failed: r.failed, why: r.ok ? undefined : r.why};
}

// The detached child: run the claimed generation, publish its terminal result once, then tell the session. Its own result record
// is what `govkit next <plan> --timed` recovers, so a lost notice costs nothing.
export function backgroundCheck(request) {
  const {repo, name, base, tasks = null, inputs = null, limit = 120, project = true, runId, session = null, stored = false, prior = null} = request;
  let dc = null, why = null;
  try {
    // The pinned request is the generation's own: a child told to run another scope, or for another identity than the claim holds,
    // publishes nothing and says why.
    const rec = readRun(repo, name);
    if (!rec || rec.id !== runId) throw refuse('check-unknown', 'stop', `the check run ${runId} is not the current one for ${name}`);
    if (inputs && rec.inputs !== inputKey(inputs)) throw refuse('check-stale', 'stop', `the check run ${runId} was claimed for other inputs`);
    dc = deliverCheck(repo, {name, base, tasks, limit, project, runId, prior: prior ? [prior] : [], say: () => {}});
  }
  catch (e) { why = firstLine(e?.message ?? e); }
  // A check that reused every recorded result ran nothing, so it publishes this generation's terminal state here; one that ran
  // has already published it, and the same call is refused `stale`.
  if (dc && runId && ['passed', 'failed', 'timed out'].includes(dc.state))
    try { finishRun(repo, {name, id: runId, state: dc.state, output: dc.text ?? `${dc.state}: ${name}`, inputs: inputs ?? undefined}); } catch { /* already published, or not this generation's */ }
  if (dc && stored) { try { updateStart(draftDir(repo, targetOf(name, NOTHING_WRITTEN), 'open'), cur => ({...cur, deliverCheck: dc})); } catch { /* the result is still in its own record */ } }
  if (!dc) {
    const rec = readRun(repo, name);
    if (rec && rec.id === runId && rec.state === 'running') { try { finishRun(repo, {name, id: runId, state: 'failed', output: `failed: the check could not be completed: ${why}`}); } catch { /* reported below */ } }
  }
  // The generation is over: its timed wake-up goes with it, so no timer outlives the check it was set for.
  try { clearCheckWakeup(repo, {name, id: runId, launcher: paseoFor(process.env), env: process.env}); } catch { /* the record still names it */ }
  if (session) {
    const l = paseoFor(process.env);
    if (l && l.kind === 'paseo') {
      const state = dc ? dc.state : 'failed';
      try { notifySession(l, session, `The delivery check of ${name} ${state}. Run govkit next ${name} --timed to take the result.`); } catch { /* a lost notice: the timed check recovers the same result */ }
    }
  }
  return dc;
}

// `govkit deliver-check <plan> [--tasks n,…] [--timeout <s>] [--no-project-check] [--fresh]`. Prints the check; when this plan's delivery review is started, stores it with the start.
// The stated record of a check that is not terminal yet: its run and state, which can never read as a pass.
function pendingCheck(repo, name, run, state = run?.state) {
  const head = commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim();
  const id = run?.id ?? null, next = run?.wakeupAt ? `; the next check is at ${run.wakeupAt}` : '';
  const line = `the check is ${state} (run ${id}): no result may be recorded until it ends${next}`;
  return {head, state, runId: id, pending: true, ran: [], times: null, over: [], openLines: [], fileLimit: null, level: null, figure: null,
    reused: false, ranAt: head, flags: [], proofs: line, proofResults: [], inputs: null, verdicts: {project: state, tasks: {}}, diagnostics: null,
    project: `- Project check: ${state}`, mech: line, text: `# Mechanical delivery check: plan ${name}\n\n## Proofs run\n\n${line}\n\n## Mechanical check\n\n${line}\n`};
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
// The one initiator of a delivery check, shared by the explicit command and the normal start of a delivery review: a host that can
// both tell a session a check ended and wake it claims one generation and leaves it to a detached child; any other host checks in
// the foreground with a visible line. One active generation is never replaced, whatever was asked. `{output, dc, running, state, id}`,
// where `dc` is the terminal check or a stated pending record that cannot pass.
export function initiateCheck(repo, t, {ctx = null, tasks, limit, project = true, fresh = false, held = null, stored = false} = {}) {
  const env = ctx?.env ?? process.env, name = t.name, dir = (() => { try { return draftDir(repo, t, 'open'); } catch { return null; } })();
  // The one pinning of the request and its inputs, shared by every outcome below: what the check would run, what may be adopted,
  // and what a detached child is told to run are the same record.
  const base = reviewBase(repo, t), planNow = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''), chosen = planNow.tasks.filter(x => x.n !== null && (!tasks || tasks.includes(x.n)));
  const inputs = checkInputs(repo, {name, base, tasks, context: ctx?.verification ?? {}}), scope = scopeOf(project, tasks, chosen, limit);
  const l = paseoFor(env), session = l && l.kind === 'paseo' ? ownSession(l, env)?.id ?? null : null;
  // A running generation whose inputs changed, or that a fresh request supersedes, is invalidated first: its owned tree is stopped
  // and only a proved stop lets the new generation start. An unproved or unowned stop stays the blocked pending response.
  const initial = readRun(repo, name);
  if (initial?.state === 'running' && (initial.inputs !== inputKey(inputs) || fresh)) {
    const inv = invalidateRun(repo, {name, inputs, fresh, host: hostForRecord(repo, initial)});
    if (inv.invalidated) {
      try { clearCheckWakeup(repo, {name, id: inv.id, launcher: l, env}); } catch { /* the record still names it */ }
    } else if (inv.blocked || inv.state === 'uncertain') {
      const state = 'uncertain', id = inv.id ?? initial.id;
      return {dc: pendingCheck(repo, name, readRun(repo, name) ?? {id, state}, state), running: true, state, id,
        output: `the delivery check of ${name} is ${state} (run ${id}); its stop is not proved, so nothing was started or replaced.\n`};
    }
  }
  // One active generation: nothing starts while one may be starting, running or uncertain, and only a run known terminal or
  // invalidated on a proved stop can be replaced.
  const cur = recoverRun(repo, {name, host: hostForRecord(repo, readRun(repo, name))});
  const rec = readRun(repo, name);
  if (['starting', 'running', 'uncertain'].includes(cur.state))
    return {dc: pendingCheck(repo, name, rec ?? {id: cur.id, state: cur.state}, cur.state), running: true, state: cur.state, id: cur.id,
      output: `the delivery check of ${name} is ${cur.state} (run ${cur.id}); nothing was started or replaced. ${cur.state === 'running' ? `Read it again when it ends: govkit next ${name} --timed.` : `Its stop is not proved, so a retry waits: govkit next ${name} --timed.`}\n`};
  // The current generation's published terminal result, for exactly this request, is the check: nothing is loaded, spawned or run.
  // `--fresh` skips it, and a record that is not this request's evidence is no result at all.
  // On a host that can carry the check in the background, only a background generation's published result is adopted here; a
  // foreground record stays the foreground path's result, so the live generation can be claimed and timed for this host. In the
  // foreground its own terminal result is this request's result and is reused without claiming or running anything.
  const background = !!(session && canRecoverChecks(l));
  const current = fresh ? null : ((background ? rec?.owner === 'detached' : !!rec) ? currentResult(rec, {inputs, request: scope}) : null);
  const head = commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim();
  const heldOk = !fresh && !!(held?.text && current && held.state === current.state && resultDigest(held.text) === rec.digest && sameInputs(held.inputs, inputs));
  // An authenticated stored check for the published result is returned as it stands, its fields never rebuilt or overwritten.
  const adopted = current ? (heldOk ? held : adoptedCheck(repo, rec, current, {head, inputs})) : null;
  if (!background) {
    ctx?.say?.(`checking in the foreground: ${!l ? 'this host has no launcher to notify or wake a session' : !session ? 'this command is not run inside a session' : 'this host cannot both tell a session a check ended and wake it to collect the result'}`);
    const dc = checkFor(repo, t, {held: null, prior: [heldOk ? held : null, adopted].filter(Boolean), fresh, tasks, limit, project, again: true, ctx: ctx ?? undefined});
    if (stored && dir) updateStart(dir, c => ({...c, deliverCheck: dc}));
    return {dc, running: false, state: dc.state, output: dc.text + (stored ? '' : '\n(Not stored: no delivery review is started for this plan.)\n')};
  }
  // A terminal run (passed, failed or timed out) for exactly these inputs is the result: it is returned as the whole check it
  // published, no new generation is claimed, nothing is spawned, and any timer its run left is removed. A failed check is not
  // run again by itself; `--fresh` is how another attempt is asked for.
  if (current) {
    try { clearCheckWakeup(repo, {name, id: rec.id, launcher: l, env}); } catch { /* the record still names it */ }
    const how = current.state === 'passed' ? 'passed' : current.state === 'failed' ? 'failed' : 'timed out';
    const reuse = reuseSentence({already: how, runId: rec.id});
    return {dc: adopted, reuse, running: false, state: current.state, id: rec.id, output: `${current.text}${reuse}\n`};
  }
  let expected = 60; try { const c = readConfig(repo, trustRef(repo)).check; expected = chosen.length * limit + (project && c ? c.timeout : 0) || 60; } catch { /* the check's own default */ }
  // A recent run of exactly these inputs and scope is the measured duration for the one wake; any other record is not a match.
  const matching = rec && rec.inputs === inputKey(inputs) && sameScope(rec.request, scope) && Number.isFinite(rec.startedAt) && Number.isFinite(rec.endedAt) && rec.endedAt > rec.startedAt
    ? [rec.endedAt - rec.startedAt] : [];
  const ceilingSec = Math.max(60, expected) * 4;
  const wakeDelayMs = checkWakeDelay({expected, ceiling: ceilingSec, durations: matching});
  // The detached boundary carries the same pinned request: the scope it must run and the identity it must publish under.
  const request = {repo, name, base, tasks: scope.tasks, inputs, limit, project, session, stored, prior: fresh ? null : held};
  const claimed = beginRun(repo, {name, inputs, request: scope, ceiling: ceilingSec, host: backgroundHost(request), noticeFor: session});
  if (!claimed.started)
    return {dc: pendingCheck(repo, name, readRun(repo, name) ?? {id: claimed.id, state: claimed.state}, claimed.state), running: claimed.state === 'running', state: claimed.state, id: claimed.id,
      output: `the delivery check of ${name} is already ${claimed.state} (run ${claimed.id}); nothing new was started. ${claimed.state === 'running' ? `Read it when it ends: govkit next ${name} --timed.` : `Its stop is not proved, so a retry waits: govkit next ${name} --timed.`}\n`};
  // The timed recovery path: one wake set once for the live generation; an ended generation is never rescheduled. The notice is a courtesy; the record is the result.
  let wake = {ok: false, why: 'the check ended before a wake-up was set'};
  const nowRun = readRun(repo, name);
  if (!(nowRun && nowRun.id === claimed.id && TERMINAL_STATES.includes(nowRun.state))) {
    wake = setWakeup(l, {session, first: new Date(Date.now() + wakeDelayMs), every: 10, within: 60,
      prompt: `The delivery check of ${name} is running in the background. Run govkit next ${name} --timed and do what it says.`, name: `check · ${name}`, env});
    // The timer is kept with the run it was set for, so that the end of that run (or of the change) can remove it and nothing lingers.
    if (wake.ok) {
      const wakeupAt = wake.times[0].toISOString();
      setWakeupIds(repo, {name, id: claimed.id, ids: wake.ids, wakeupAt});
      // A check that ended before its timer was stored is cleared here, in the same turn the timer was made.
      if (['passed', 'failed', 'timed out'].includes(readRun(repo, name)?.state)) clearCheckWakeup(repo, {name, id: claimed.id, launcher: l, env});
    }
  }
  return {dc: pendingCheck(repo, name, readRun(repo, name) ?? {id: claimed.id, state: 'running'}, 'running'), running: true, state: 'running', id: claimed.id,
    output: `the delivery check of ${name} is running in the background (run ${claimed.id}); ${wake.ok ? `the next check is at ${wake.times[0].toISOString()}` : `no wake-up could be set (${wake.why})`}; this session is told when it ends, or run: govkit next ${name} --timed\n`};
}

// A check on code that an earlier check covered reuses its proofs and project check and says so; `fresh` runs them again. A live,
// starting or uncertain run is reattached or reported, never bypassed by a partial or fresh request.
export const deliverCheckCommand = (...a) => inCommand(() => deliverCheckCommandRun(...a));
function deliverCheckCommandRun(ctx, {name, tasks, limit, project = true, fresh = false}) {
  const {repo} = ctx, t = targetOf(name, NOTHING_WRITTEN);
  { const stage = stageOf(repo, t); if (stage !== 'open') throw refuse('not-open', 'stop', `the check is of an open change's delivery, and ${stage === 'meaning' ? `the plan of ${t.label} is not approved yet` : `there is no branch for ${t.label}`}.`, NOTHING_WRITTEN); }
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  const dir = draftDir(repo, t, 'open'), st = readStart(dir), stored = st?.action === 'delivery-review' && st.target === t.label;
  const {output, dc, running, state, id} = initiateCheck(repo, t, {ctx, tasks, limit, project, fresh, held: stored ? st.deliverCheck : null, stored});
  return running ? {output, running, state, id} : {output, dc};
}

// ---- the files of work done in place
// One file pattern: `**` any run of folders (none too), `*` any run within one name, `?` one character.
const globRe = p => new RegExp('^' + String(p).split(/(\*\*\/|\*\*|\*|\?)/).map(x => x === '**/' ? '(?:.*/)?' : x === '**' ? '.*' : x === '*' ? '[^/]*' : x === '?' ? '[^/]' : x.replace(/[.+^${}()|[\]\\]/g, '\\$&')).join('') + '$');
export const matchesList = (file, patterns) => patterns.some(p => globRe(p).test(file));
export const IN_PLACE_MAX = 2;
// The files a change done in place touched, in its folder `wt` against `base` (the default branch's commit it was cut from): committed, staged, changed or new,
// the kit's own folders (.govkit/, the plan's folder) left out. Each is compared with the test of work done in place: none under the requirements folder, each
// matching the project's list as `base` held it, at most two, and in the settings file no change to that list, to the project's check or to its publishing setting.
// Returns {files, fails: [{file, why}], list: {patterns, from}}.
export function inPlaceFiles(repo, {wt, base, name}) {
  const own = f => /^\.govkit\//.test(f) || f.startsWith(`plans/${name}/`);
  const changed = (git(wt, ['diff', '--name-only', '--no-renames', base], {soft: true}) ?? '').split('\n');
  const added = (git(wt, ['ls-files', '--others', '--exclude-standard'], {soft: true}) ?? '').split('\n');
  const files = [...new Set([...changed, ...added].map(f => f.trim()).filter(Boolean))].filter(f => !own(f)).sort();
  let was; try { was = readConfig(repo, base); } catch (e) { return {files, fails: [{file: CONFIG_FILE, why: `the project's settings as the default branch held them cannot be read (${firstLine(e)})`}], list: null}; }
  const list = was.inPlace, fails = [];
  for (const f of files) {
    if (/^capabilities\//.test(f)) fails.push({file: f, why: 'it is under the requirements folder: a requirement changes only through an item, by a planner'});
    else if (!matchesList(f, list.patterns)) fails.push({file: f, why: `it is not in the project's list of files safe to edit in place (${list.patterns.join(', ') || 'none'}; ${list.from === 'default' ? "the kit's default" : `${CONFIG_FILE} on the default branch`})`});
  }
  if (files.length > IN_PLACE_MAX) fails.push({file: files.slice(IN_PLACE_MAX).join(', '), why: `the edit touches ${files.length} files, and work done in place touches at most ${IN_PLACE_MAX}`});
  if (files.includes(CONFIG_FILE)) {
    let now = null; try { now = parseConfig(readFileSync(join(wt, CONFIG_FILE), 'utf8')); } catch (e) { fails.push({file: CONFIG_FILE, why: `it no longer reads (${firstLine(e)})`}); }
    if (now) {
      const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
      if (!same(now.inPlace.patterns, list.patterns)) fails.push({file: CONFIG_FILE, why: 'it changes the list of files safe to edit in place'});
      if (!same([now.check, now.noCheck], [was.check, was.noCheck])) fails.push({file: CONFIG_FILE, why: "it changes the project's check"});
      if (now.publication !== was.publication) fails.push({file: CONFIG_FILE, why: 'it changes the publishing setting'});
    }
  }
  return {files, fails, list};
}
