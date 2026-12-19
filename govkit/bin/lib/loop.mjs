// The serial execution loop: one code-owned state machine that runs work a unit at a time through worker sessions, checks each attempt in code and
// reports only at a boundary. A policy says what the work is, how a worker is dispatched and what proves it; the engine owns order, the durable
// record, bounded retry and escalation, blocker stops, recovery and one planner wake. `executionPolicy` runs a plan's pending worker tasks.
// The record is `.govkit/hand/loop-<plan>.json`, locked and replaced atomically: launching, running, waiting, finished, blocked or unknown; a host
// does the outside world, and tests use fake hosts and clocks.
import {mkdirSync, readFileSync, writeFileSync, renameSync, rmSync, openSync, writeSync, closeSync, readdirSync, existsSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {HAND, planLedger} from './paths.mjs';
import {resolveArtifactAt} from './change-artifact.mjs';
import {git, readAt} from './git-store.mjs';
import {parsePlan, assignmentOf} from './plan.mjs';
import {loadGatesConfig} from './gates-config.mjs';
import {admitTaskExecution} from './hand-core.mjs';
import {hand, handWait, fileLoopEvidence, closeWorker, closeLoopTerminal, isLoopHand} from './hand.mjs';
import {worktreeProof, snapshotOf, changedPaths, usableSnapshot, pendingTaskList, repairTasks, draftEvidence, refreshStaleProofs} from './deliver.mjs';
import {escalateProfile} from './models.mjs';
import {readConfig} from './config.mjs';
import {trustRef} from './verification-inputs.mjs';
import {collectPostProofWarnings} from './limit-warnings.mjs';
import {startTerminal, waitWorker, workerState, notifySession, shellInvocation, operationsOf, ownSession} from './launch.mjs';
import {fileStore} from './loop-host.mjs';
import {LOOP_VERSION, LOOP_MARKER, LOOP_STATES, loopFile, loopPath, DEFAULT_LIMITS, LOOP_TEXT_MAX, memoryStore, emptyLoop, taskRec, engine as engineCore,
  reloadStop, markStarted, pathIn, dirtyBlocker, authorizedPaths, writeBoundary, failureSignature, decideAttempt, validate, blockLoop, notify, progress,
  dispatch, recoverLoop, runLoop as runLoopCore, notifyText} from './loop-core.mjs';
export {LOOP_VERSION, LOOP_MARKER, LOOP_STATES, loopFile, loopPath, DEFAULT_LIMITS, LOOP_TEXT_MAX, memoryStore, emptyLoop, taskRec, reloadStop, markStarted, pathIn,
  dirtyBlocker, authorizedPaths, writeBoundary, failureSignature, decideAttempt, validate, blockLoop, notify, progress, dispatch, notifyText} from './loop-core.mjs';

const iso = ms => new Date(ms).toISOString();
export function engine({plan, run = null, mode = 'execution', policy, host, store = null, repo = null, clock = () => Date.now()}) {
  const st = store ?? (repo ? fileStore(repo, plan) : memoryStore());
  return engineCore({plan, run, mode, policy, host, store: st, repo, clock});
}
export function recover(loop, hands = []) { return recoverLoop(loop, hands, closeWorker); }

// The worktree's dirty paths as files, both sides of a rename: the one reading authorization and run share.
export const worktreeDirty = repo => (git(repo, ['status', '--porcelain', '-z', '-uall', '--no-renames'], {soft: true}) ?? '').split('\0').filter(Boolean)
  .filter(x => !/^\?\? \.govkit\//.test(x)).map(x => x.slice(3));

// ---- starting the loop as a visible background task
// The invocation a terminal types is one short, shell-quoted line, so a path with a space, a quote or a `$` needs no second escaping (hand-over.md
// documents the host). A host without a terminal gets a detached process. The record says `launching` before anything is made; the loop process
// writes the started marker when it enters, so a restart can tell a loop that ran from one that never did.
export function loopInvocation(words) { return shellInvocation(words); }
export function detachedProcess({repo, command, env = process.env}) {
  try {
    const [cmd, ...args] = Array.isArray(command) ? command : ['sh', '-c', String(command)];
    const child = spawn(cmd, args, {cwd: repo, detached: true, stdio: 'ignore', env});
    child.on('error', () => {}); child.unref();
    return child.pid ? {pid: child.pid} : {why: 'the loop process was not started'};
  } catch (e) { return {why: firstLine(e)}; }
}
const firstLine = e => String(e?.message ?? e).split('\n')[0];
export function startLoopHost({repo, plan, command, workspace = null, launcher = null, terminal = startTerminal, detach = detachedProcess, env = process.env, hostKind = 'detached'}) {
  const invocation = Array.isArray(command) ? loopInvocation(command) : String(command);
  const rec = {invocation, kind: null, id: null, pid: null, at: iso(Date.now()), why: null};
  if (hostKind === 'terminal' && launcher && operationsOf(launcher).terminal === true) {
    let made;
    try { made = terminal(launcher, {workspace, cwd: repo, name: `loop · ${plan}`, command: invocation, env}); } catch (e) { made = {ok: false, why: firstLine(e)}; }
    if (made?.ok === true) return {...rec, kind: 'terminal', id: made.id};
    if (made?.uncertain) return {...rec, kind: 'unknown', id: made.id ?? null, why: made.why ?? 'the terminal may have been made'};
    rec.why = made?.why ?? null;
  }
  const d = detach({repo, command: Array.isArray(command) ? command : ['sh', '-c', String(command)], env});
  return d?.pid ? {...rec, kind: 'detached', pid: d.pid} : {...rec, kind: 'unknown', why: rec.why ?? d?.why ?? 'the loop was not started'};
}

// ---- one task queue: the committed ledger (or the worktree's file before commit) plus drafted answers, so start, run and next see one queue.
export function queueLedger(repo, name) {
  const committed = readAt(repo, 'HEAD', planLedger(name));
  if (committed !== null && committed !== undefined) return committed;
  try { return readFileSync(join(repo, planLedger(name)), 'utf8'); } catch { return ''; }
}
export function pendingQueue(repo, name) {
  return pendingTaskList(repo, name, queueLedger(repo, name), {extra: draftEvidence(repo, name)});
}
const DEFAULT_KIT_ROOT = fileURLToPath(new URL('../..', import.meta.url));
function queueAdmissionContext(repo, name, {kitRoot = DEFAULT_KIT_ROOT} = {}) {
  const ledgerText = queueLedger(repo, name);
  const pending = pendingTaskList(repo, name, ledgerText, {extra: draftEvidence(repo, name)});
  if (!pending.length) return {pending, plan: null, gatesConfig: null, reopenedTasks: [], freshWarmTasks: []};
  const planText = resolveArtifactAt((r, p) => readAt(repo, r, p), 'HEAD', name)?.text ?? '';
  let plan = null;
  try { plan = planText ? parsePlan(planText) : null; } catch { plan = null; }
  const gatesConfig = loadGatesConfig(repo, {kitRoot}).config;
  const reopened = repairTasks(repo, name, ledgerText, {detailed: true});
  return {
    pending,
    plan,
    gatesConfig,
    reopenedTasks: reopened.map(d => d.n),
    freshWarmTasks: reopened.filter(d => d.warmAnchorFresh).map(d => d.n),
  };
}
const isInContextAt = (t, idx, q) => admitTaskExecution(t, {
  plan: q.plan,
  gatesConfig: q.gatesConfig,
  pendingCount: Math.max(0, q.pending.length - idx),
  reopenedTasks: q.reopenedTasks,
  freshWarmTasks: q.freshWarmTasks,
}).mode === 'in-context';

export function loopTasks(repo, name, opts = {}) {
  const q = queueAdmissionContext(repo, name, opts);
  if (!q.pending.length) return [];
  const out = [];
  for (let i = 0; i < q.pending.length; i++) {
    const t = q.pending[i];
    if (isInContextAt(t, i, q)) break;
    const a = assignmentOf(t, {actions: t.actions});
    out.push({n: t.n, write: a.write, read: a.read, profile: t.profile?.name ?? 'executor', verify: a.verify});
  }
  return out;
}
export const loopQueue = (repo, name, opts = {}) => loopTasks(repo, name, opts);

// ---- the execution policy: a plan's pending worker tasks, run in the change's worktree on the loop's own hands
// Each attempt is the loop's own hand (no planner notice or timer). Its Verify mode decides the proof: command runs worktreeProof, structural
// checks the boundary and evidence (and the kit text limits when kit text is touched here), observation accepts the returned evidence. Only after
// it passes is the one settled evidence entry filed, and the planner is woken once, at finish or stop.
export function executionPolicy({repo, name, ctx, limit = DEFAULT_LIMITS.proof, wait = DEFAULT_LIMITS.wait, clock = () => Date.now()} = {}) {
  const planAtHead = () => resolveArtifactAt((r, p) => readAt(repo, r, p), 'HEAD', name)?.text ?? '';
  const planNow = () => {
    try { return parsePlan(planAtHead()); } catch { return null; }
  };
  const kitRoot = ctx?.kitRoot ?? DEFAULT_KIT_ROOT;
  let gatesConfig = null;
  try { gatesConfig = loadGatesConfig(repo, {kitRoot}).config; } catch { /* synthetic non-git repo path */ }
  // The one queue the ordinary start reads too (`loopTasks`), so `loop start` and this process never see a different set of tasks.
  const tasks = () => (planNow() ? loopTasks(repo, name, {kitRoot}) : []);
  // The dirty paths the run may take as its own, from the draft evidence and the tasks the plan holds now: `emptyLoop` seeds the record with them.
  const authorized = () => authorizedPaths({dirty: worktreeDirty(repo), entries: draftEvidence(repo, name), tasks: planNow()?.tasks ?? []});
  const taskOf = n => { try { return parsePlan(planAtHead()).tasks.find(t => t.n === Number(n)) ?? null; } catch { return null; } };
  const verifyOf = rec => { const t = rec.verify ? null : taskOf(rec.n); return rec.verify ?? (t ? assignmentOf(t, {actions: t.actions}).verify : 'command'); };
  const l = ctx?.launcher ?? null, me = l ? ownSession(l, ctx?.env ?? process.env)?.id ?? null : null;
  const loopNotifyText = state => {
    const base = notifyText(state);
    const extras = acceptedExtraFilesOf(state);
    if (!extras.length || state?.state !== 'finished') return base;
    return `${base} Accepted extra files: ${extras.map(x => `${x.path} (${x.reason})`).join('; ')}.`;
  };
  return {
    mode: 'execution',
    gatesConfig,
    // The session that started the run, read when the policy is made in the planner's own turn and saved in the loop record by engine(); a loop process
    // outside that session wakes it from the record instead of its own empty session (Task 7.1).
    plannerSession: me,
    // The launcher is kept here for the one thing recovery must reach outside the run: closing a filed pass's worker session through the same path the
    // filing uses. It starts nothing by itself.
    launcher: l,
    closeTerminal: (loop, hand) => closeLoopTerminal(ctx, {id: hand}),
    tasks,
    authorized,
    profileFor: rec => rec?.profile ?? null,
    retries: (rec, profile) => (verifyOf(rec) === 'command' && (profile ?? rec.profile) === 'strong-executor' ? 1 : 0),
    escalate: (rec, profile) => (verifyOf(rec) === 'command' && (profile ?? rec.profile) === 'executor' ? escalateProfile(profile ?? rec.profile) : null),
    limits: {wait, proof: limit},
    proof: (loop, rec) => {
      const task = taskOf(rec.n);
      if (!task) return {ok: false, verdict: 'failed', boundedOutput: `the plan no longer holds task ${rec.n}`, command: null};
      const a = assignmentOf(task, {actions: task.actions}), verify = rec.verify ?? a.verify ?? 'command', command = String(a.proof.command ?? '').trim();
      if (verify === 'observation') return {ok: true, verdict: 'observation', boundedOutput: '', command: null};
      if (verify === 'structural' && (!command || /^none\b/i.test(command))) {
        const touched = (rec.attempts?.at(-1)?.changed ?? rec.changed ?? []).some(p => /^govkit\/(?:(?:cards|rules|records|standards|preamble)\/.+\.md|text-limits\.txt|start-limits\.txt)$/.test(p));
        return touched && existsSync(join(repo, 'govkit', 'bin', 'text-limits.mjs')) ? worktreeProof(repo, {name, proof: {command: 'node govkit/bin/text-limits.mjs --check', expected: ''}, limit, clock}) : {ok: true, verdict: 'structural', boundedOutput: '', command: null};
      }
      const res = worktreeProof(repo, {name, proof: task.proof, assignment: a, verify, limit, clock});
      if (res?.ok && !res.verifiedPaths) {
        const out = String(res.boundedOutput ?? '');
        let files = [];
        if (command && !/&&|\|\||[;|`<>]|\$\(|[\r\n]/.test(command)) {
          const tokens = command.split(/\s+/);
          if (tokens[0] === 'node' && tokens[1] === '--test') {
            const positional = [];
            let valid = true;
            for (const tok of tokens.slice(2)) {
              if (tok.startsWith('--')) continue;
              if (/\.test\.[cm]?js$/.test(tok)) positional.push(tok);
              else { valid = false; break; }
            }
            if (valid && positional.length === 1) {
              const passMatch = out.match(/^# pass (\d+)/m) || out.match(/\bpass\s+(\d+)/i);
              const passedCount = passMatch ? Number(passMatch[1]) : 0;
              const hasBad = /\b(?:fail|skipped|cancelled|todo)\s+[1-9]\d*/i.test(out) || /^# (?:fail|skipped|cancelled|todo) [1-9]\d*/m.test(out);
              if (passedCount > 0 && !hasBad) files = positional;
            }
          }
        }
        return {...res, verifiedPaths: files, coveredPaths: files};
      }
      return res;
    },
    // Non-blocking limit warnings for what the task changed, from the proof's own per-file times when the runner gave them.
    postProofWarnings: (loop, rec, {changed, proof}) => collectPostProofWarnings(repo, {changed, baseline: 'HEAD', proof, config: (() => { try { return readConfig(repo, trustRef(repo)); } catch { return null; } })()}),
    refreshCompletedProofs: (loop, {recordedProofs = null, extra = null} = {}) => {
      const draft = extra ?? draftEvidence(repo, name);
      return refreshStaleProofs(repo, name, {
        extra: draft,
        recordedProofs,
        limit,
        clock,
      });
    },
    yield: () => {
      try {
        const q = queueAdmissionContext(repo, name, {kitRoot});
        const idx = q.pending.findIndex((t, i) => isInContextAt(t, i, q));
        if (idx < 0) return null;
        const here = q.pending[idx];
        const refreshed = refreshStaleProofs(repo, name, {extra: draftEvidence(repo, name), limit, clock});
        if (!refreshed.ok) {
          return {kind: 'proof-refresh-failed', task: refreshed.failedTask, why: refreshed.finding, refreshed, reopened: false};
        }
        return {kind: 'where-here', task: here.n, why: `task ${here.n} is done Where: here, so the loop yields to the planner`, refreshed};
      } catch { return null; }
    },
    // The hand helper answers with its filing receipt (`filed`), while the engine accepts a filing by `ok`. A receipt that filed — fresh or
    // already filed, so replay writes nothing — is the engine's success; a refusal keeps the hand's own reason and blocks the run. A throw is
    // left to the engine, whose own handling turns it into the same blocker.
    file: (loop, rec, got, extra) => {
      if (!ctx) return {ok: true, skipped: true, why: 'no command context: nothing is filed'};
      const acceptedExtraFiles = extra?.acceptedExtraFiles ?? got?.acceptedExtraFiles ?? rec?.attempts?.at(-1)?.acceptedExtraFiles ?? null;
      const receipt = fileLoopEvidence(ctx, {id: got?.hand ?? rec.attempts.at(-1)?.hand, ...(acceptedExtraFiles ? {acceptedExtraFiles} : {})});
      if (receipt?.filed === true) return {ok: true, filed: true, output: receipt.output};
      return {ok: false, why: firstLine(receipt?.output) || 'the evidence could not be filed', output: receipt?.output};
    },
    notify: (loop, state, text) => {
      const planner = state?.plannerSession ?? me;
      if (!l || !planner) return {ok: false, why: 'this run was started outside a session, so there is no planner to wake'};
      if (operationsOf(l).notify !== true) return {ok: false, why: 'the host cannot tell a session'};
      return notifySession(l, planner, text, ctx?.env ?? process.env);
    },
    notifyText: loopNotifyText,
  };
}
// How long one read of a plain process's state waits before reading it again: short enough to notice a finish, long enough not to spin.
const WORKER_SLICE_MS = 1000;
const pidRef = ref => String(ref ?? '').startsWith('pid:');
// The one worker check, for every launcher: whether the worker a hand was given to has come back. Paseo's `wait` answers for a session, and where the
// host has no `wait` or the ref is a process (`pid:`, the plain `cli` launcher) the session or process state is read until it is no longer running or
// the budget is spent. `permission` is a wait, not a failure, so a prompt costs the run no attempt. {state: 'idle' | 'timeout' | 'waiting' | 'failed' |
// 'unknown', why, paused}. `sleep` and `clock` are given, so no test needs a real clock.
const TRANSIENT_ERROR_RE = /\b(429|502|503|504|rate[- ]?limit|quota|capacity|overloaded|temporar(?:y|ily)|unavailable|transient|timed?[- ]?out|econnreset|etimedout|econnrefused|network)\b/i;
const isTransientError = detail => TRANSIENT_ERROR_RE.test(String(detail ?? ''));

export function workerCheck({launcher = null, ref = null, wait = DEFAULT_LIMITS.wait, env = process.env, slice = WORKER_SLICE_MS, sleep = null, clock = () => Date.now()} = {}) {
  if (!ref) return {state: 'unknown', why: 'no session to read for this hand'};
  if (!launcher) return {state: 'unknown', why: 'the host cannot read a session for this hand'};
  if (operationsOf(launcher).wait === true && !pidRef(ref)) {
    const w = waitWorker(launcher, ref, {timeout: wait, env, clock});
    if (!w.ok) return {state: 'unknown', why: w.why};
    if (w.state === 'timeout') return {state: 'timeout'};
    if (w.state === 'permission') return {state: 'waiting', paused: true, why: w.detail || 'the worker is waiting for a permission answer'};
    if (w.state === 'error') return {state: 'failed', why: w.detail || 'the worker session reports an error', transient: isTransientError(w.detail)};
    return {state: 'idle', why: w.detail ?? null};
  }
  const budget = Math.max(0, Number(wait) || 0) * 1000, started = clock();
  const pause = sleep ?? (ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.max(0, ms)));
  for (let left = budget; ;) {
    const s = workerState(launcher, ref);
    if (s.state !== 'running') {
      if (s.state === 'unknown') return {state: 'unknown', why: s.detail || 'the worker session cannot be read'};
      if (s.state === 'failed') return {state: 'failed', why: s.detail || 'the worker session reports an error', transient: isTransientError(s.detail)};
      return {state: 'idle', why: s.detail ?? null};
    }
    if (left <= 0) return {state: 'timeout'};
    pause(Math.min(slice, left));
    left = Math.min(left - slice, budget - (clock() - started));
  }
}

// The one reading of a hand whose worker is no longer running: its result, the hand's own failed settlement when the return cannot count, or unknown
// (a planner's stop, never a retry). A terminal host error is carried into the reason, so what the session said is never lost.
function settleThroughHand(ctx, {repo, loop, task, id, hostWhy = null} = {}) {
  let taken;
  try { taken = handWait(ctx, {id, timeout: 0}); }
  catch (e) { return {state: 'unknown', why: `the hand cannot be read${hostWhy ? ` (${hostWhy})` : ''}: ${firstLine(e)}`, hand: id}; }
  if (taken.state === 'returned') {
    let text = taken.text ?? null;
    if (!text) { try { text = readFileSync(join(repo, HAND, id, 'result.md'), 'utf8'); } catch { /* validated as malformed */ } }
    return {state: 'returned', text, hand: id, run: loop.run, task, why: null, ...(taken.loopOutside ? {loopOutside: taken.loopOutside} : {})};
  }
  if (taken.state === 'failed') return {state: 'failed', why: hostWhy ? `${hostWhy}; the worker's return cannot count` : `the worker's return cannot count`, hand: id, transient: isTransientError(hostWhy)};
  return {state: 'unknown', why: `the hand is ${taken.state}${hostWhy ? ` (${hostWhy})` : ''}, so the attempt cannot be settled`, hand: id};
}

// The host of the execution policy's outside world: the hand-over, its session, the worktree's snapshots and diff.
export function executionHost({repo, ctx, wait = DEFAULT_LIMITS.wait, clock = () => Date.now(), slice = WORKER_SLICE_MS} = {}) {
  const l = ctx?.launcher ?? null;
  const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.max(0, ms));
  return {
    sleep,
    launch(loop, {task, attempt, profile, failure, diff}) {
      const r = hand(ctx, {name: loop.plan, unit: 'tasks', loop: {run: loop.run, task, attempt, profile, failure, diff}});
      const folder = join(repo, HAND, r.id);
      let h = null;
      try { h = JSON.parse(readFileSync(join(folder, 'hand.json'), 'utf8')); } catch { /* recorded below */ }
      return {ok: true, hand: r.id, ref: h?.ref ?? null};
    },
    result(loop, {task, attempt, hand: id, ref}) {
      if (!l || !ref) return {state: 'unknown', why: 'the host cannot read a session for this hand', hand: id};
      let w;
      try { w = workerCheck({launcher: l, ref, wait, env: ctx?.env ?? process.env, clock, slice, sleep}); }
      catch (e) { w = {state: 'unknown', why: firstLine(e)}; }
      if (w.state === 'timeout') return {state: 'timeout', hand: id};
      // A permission prompt, and a worker the host cannot read yet, keep the loop waiting: neither is a failed attempt, so neither is retried.
      if (w.state === 'waiting') return {state: 'waiting', why: w.why, paused: w.paused === true, hand: id};
      if (w.state === 'unknown') return {state: 'unknown', why: w.why, hand: id};
      // Settle a finished worker through its hand first: a written result is taken in, never called failed for a session error; an unresolved take-in stops.
      return settleThroughHand(ctx, {repo, loop, task, id, hostWhy: w.state === 'failed' ? w.why ?? 'the worker session reports an error' : null});
    },
    snapshot: () => snapshotOf(repo),
    changed(loop, snap) { if (!usableSnapshot(snap)) return []; const now = snapshotOf(repo); return [...new Set([...changedPaths(snap, now, 'index'), ...changedPaths(snap, now, 'worktree')])]; },
    // Untracked folders are read file by file and a rename names both paths, so authorization and comparison are always file paths.
    dirty() { return worktreeDirty(repo); },
    diff() { return git(repo, ['diff', 'HEAD', '--', '.', ':(exclude).govkit'], {soft: true}) ?? ''; },
    notify(loop, state, text) { const p = loop.policy; return p?.notify ? p.notify(loop, state, text) : {ok: false, why: 'the policy has no way to tell a session'}; },
  };
}

// Collects all accepted worker-declared extra files and their reasons from a loop state.
export function acceptedExtraFilesOf(state) {
  const out = [];
  const seen = new Set();
  for (const t of state?.tasks ?? []) {
    for (const a of t?.attempts ?? []) {
      for (const x of a?.acceptedExtraFiles ?? []) {
        if (!x?.path || !x?.reason) continue;
        const key = `${t.n}:${x.path}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({task: t.n, path: x.path, reason: String(x.reason).trim()});
      }
    }
  }
  return out;
}

// Resumes a loop paused on a recoverable `write-scope-miss` after the planner amends ONLY the task's non-protected Write: list.
// Verifies original pins and exact reviewed scope delta, rejects content/index drift, changed Proof:/other terms, blocked returns,
// failed proofs, and duplicate resumes, then files evidence once.
export function resumePausedScopeMiss(loop, {task = null, head = null, diffHash = null, terms = null, deltaWrite = null, outcome = 'done', hand: handId = null} = {}) {
  const st = loop?.state, b = st?.blocker;
  if (!st || st.state !== 'blocked' || b?.kind !== 'write-scope-miss') {
    return {ok: false, reason: 'not-paused-scope-miss', why: 'the loop is not paused on a recoverable write-scope-miss'};
  }
  if (b.resumed === true || (handId && (st.seen ?? []).includes(handId))) {
    return {ok: false, reason: 'duplicate-resume', why: 'this paused write-scope-miss was already resumed'};
  }
  if (String(outcome ?? '').trim().toLowerCase() === 'blocked') {
    return {ok: false, reason: 'blocked-return', why: 'a blocked return cannot be resumed as accepted scope'};
  }
  const targetN = Number(task ?? b.task);
  const rec = taskRec(st, targetN);
  if (!rec) return {ok: false, reason: 'unknown-task', why: `task ${targetN} is not in this run`};
  if (b.head && head && b.head !== head) {
    return {ok: false, reason: 'head-drift', why: `original HEAD pin drifted (${b.head} vs ${head})`};
  }
  if (b.diffHash && diffHash && b.diffHash !== diffHash) {
    return {ok: false, reason: 'content-drift', why: `worktree content/index drifted (${b.diffHash} vs ${diffHash})`};
  }
  if (b.terms && terms) {
    const {write: _bw, ...bRest} = b.terms;
    const {write: _tw, ...tRest} = terms;
    if (JSON.stringify(bRest) !== JSON.stringify(tRest)) {
      return {ok: false, reason: 'terms-changed', why: 'Proof or other pinned terms changed alongside Write:'};
    }
  }
  const expected = new Set(b.paths ?? []);
  const provided = new Set(deltaWrite ?? b.paths ?? []);
  if (expected.size !== provided.size || [...expected].some(p => !provided.has(p))) {
    return {ok: false, reason: 'scope-delta-mismatch', why: 'amended Write: delta does not match the exact reviewed paths'};
  }
  const proof = loop.policy?.proof?.(loop, rec, {hand: handId ?? rec.attempts?.at(-1)?.hand});
  if (!proof || proof.ok !== true) {
    return {ok: false, reason: 'proof-failed', why: proof?.boundedOutput ?? 'independent proof failed on resume'};
  }
  const id = handId ?? rec.attempts?.at(-1)?.hand ?? null;
  if (id && (st.seen ?? []).includes(id)) {
    return {ok: false, reason: 'duplicate-resume', why: `hand ${id} was already filed`};
  }
  let filed = {ok: true, skipped: true};
  try { filed = loop.policy?.file?.(loop, rec, {hand: id}) ?? filed; } catch (e) { filed = {ok: false, why: firstLine(e)}; }
  if (filed.ok !== true) return {ok: false, reason: 'filing-failed', why: filed.why ?? 'evidence could not be filed'};
  rec.write = [...new Set([...(rec.write ?? []), ...provided])];
  rec.state = 'passed';
  if (id) { rec.hand = id; st.seen = [...new Set([...(st.seen ?? []), id])]; }
  st.authorized = [...new Set([...(st.authorized ?? []), ...provided])];
  b.resumed = true;
  st.blocker = null;
  st.current = null;
  st.state = st.tasks.every(t => t.state === 'passed') ? 'finished' : 'running';
  loop.save();
  return {ok: true, action: 'resumed-accepted', task: rec.n, proof, filed};
}

export function runLoop(loop, opts = {}) {
  if (loop?.state?.state === 'blocked' && loop.state.blocker?.kind === 'write-scope-miss' && opts?.resumeScopeMiss) {
    const res = resumePausedScopeMiss(loop, opts.resumeScopeMiss === true ? {} : opts.resumeScopeMiss);
    if (!res.ok) return {...res, state: 'blocked', reason: res.reason, why: res.why, resumed: res, lines: [res.why ?? `scope-miss resume refused: ${res.reason}`]};
    if (loop.state.state === 'finished') return {...res, state: 'finished', resumed: res, lines: [`resumed task ${res.task}: loop finished`]};
  }
  return runLoopCore(loop, opts);
}

// The loop-owned hands of one run, read from a checkout's hand folders, each with its result text when it has one: what recovery reconciles against.
export function readLoopHands(repo, run) {
  const dir = join(repo, HAND), out = [];
  let names = [];
  try { names = readdirSync(dir); } catch { return out; }
  for (const n of names) {
    const folder = join(dir, n);
    let h = null;
    try { h = JSON.parse(readFileSync(join(folder, 'hand.json'), 'utf8')); } catch { continue; }
    if (!h || !isLoopHand(h) || h.loop?.run !== run) continue;
    // The hand's own record is named so that recovery can finish a close on the file the filing leaves.
    const rec = {...h, result: null, file: join(folder, 'hand.json')};
    try { rec.result = {text: readFileSync(join(folder, 'result.md'), 'utf8')}; } catch { /* no result file */ }
    out.push(rec);
  }
  return out;
}
