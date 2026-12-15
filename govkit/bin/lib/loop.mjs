// The serial execution loop (plan mechanical-execution-loop): one code-owned state machine that runs work one unit at a time through worker
// sessions, checks each attempt in code, and reports only at a boundary. It is mode-agnostic. A policy object says what the work is, how a worker
// is dispatched and what its result must prove; the engine owns the order, the durable record, the one cheap retry and one escalation step, the
// blocker stops, recovery after a restart and the single planner wake. Two policies ship here: `executionPolicy`, which runs a plan's eligible
// tasks in the change's worktree, and `readOnlyPolicy`, an evidence check that files nothing, runs no command and escalates nothing.
//
// The record is `.govkit/hand/loop-<plan>.json`, written under a lock and replaced atomically, so a loop can be read, stopped or recovered from any
// checkout. It holds one state, never a running process: `launching` before the loop host is invoked, `running` while a step is taken, `waiting`
// while a worker is out, `finished` when every task passed, `blocked` when the loop stopped for the planner, and `unknown` when a launch or a return
// cannot be verified. A state that cannot be read is never read as an empty one.
//
// A `host` does the outside world: launch a worker, read its result, take a snapshot of the worktree, run the policy's proof, file the evidence and
// wake the planner. Tests give it a fake host and a fake clock; no session, repository or real time is needed to decide anything here.
import {mkdirSync, readFileSync, writeFileSync, renameSync, rmSync, openSync, writeSync, closeSync, readdirSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {join, dirname} from 'node:path';
import {HAND, planFile, planLedger} from './paths.mjs';
import {git, readAt} from './git-store.mjs';
import {parsePlan, assignmentOf} from './plan.mjs';
import {hand, handWait, fileLoopEvidence, closeWorker, isLoopHand, LOOP_OWNER, LOOP_PROFILES} from './hand.mjs';
import {worktreeProof, snapshotOf, changedPaths, usableSnapshot, pendingTaskList, draftEvidence} from './deliver.mjs';
import {escalateProfile} from './models.mjs';
import {startTerminal, terminalState, stopTerminal, waitWorker, workerState, notifySession, shellInvocation, operationsOf, ownSession} from './launch.mjs';
import {LOOP_VERSION, LOOP_MARKER, LOOP_STATES, loopFile, loopPath, DEFAULT_LIMITS, LOOP_TEXT_MAX, memoryStore, emptyLoop, taskRec, engine as engineCore,
  reloadStop, markStarted, pathIn, dirtyBlocker, authorizedPaths, writeBoundary, failureSignature, decideAttempt, validate, blockLoop, notify, progress,
  dispatch, recoverLoop, runLoop, READ_ONLY_PROFILES, readOnlyPolicy, notifyText, eligiblePrefix, loopQueueOf} from './loop-core.mjs';
export {LOOP_VERSION, LOOP_MARKER, LOOP_STATES, loopFile, loopPath, DEFAULT_LIMITS, LOOP_TEXT_MAX, memoryStore, emptyLoop, taskRec,
  reloadStop, markStarted, pathIn, dirtyBlocker, authorizedPaths, writeBoundary, failureSignature, decideAttempt, validate, blockLoop, notify, progress,
  dispatch, runLoop, READ_ONLY_PROFILES, readOnlyPolicy, notifyText} from './loop-core.mjs';

const iso = ms => new Date(ms).toISOString();
const PROFILE_DEFAULT = 'cheap-executor';
// A lock kept as one file made exclusively and holding its owner's pid: a holder whose process is gone loses it, and the wait is at most half a minute.
function withLock(file, fn) {
  mkdirSync(dirname(file), {recursive: true});
  const mine = `${process.pid} ${iso(Date.now())}\n`, until = Date.now() + 30_000;
  const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
  for (;;) {
    try { const fd = openSync(file, 'wx'); writeSync(fd, mine); closeSync(fd); break; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    let held = null; try { held = readFileSync(file, 'utf8'); } catch { continue; }
    const pid = Number(held.trim().split(' ')[0]);
    if (!pid || !alive(pid)) { try { if (readFileSync(file, 'utf8') === held) rmSync(file, {force: true}); } catch { /* gone */ } continue; }
    if (Date.now() > until) throw new Error(`another loop step holds ${file} (pid ${pid}); try again in a moment`);
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
  }
  let done = false;
  return {release: () => { if (done) return; done = true; try { if (readFileSync(file, 'utf8') === mine) rmSync(file, {force: true}); } catch { /* gone */ } }, fn};
}
// The record paths this process already holds: a step that asks for the lock its own caller holds runs inside it, so a command that locks the record
// and then makes the engine (which locks it again) is never blocked by itself.
const HELD = new Set();
export function fileStore(repo, plan) {
  const path = loopPath(repo, plan), lock = `${path}.lock`;
  return {
    path,
    load() { try { return JSON.parse(readFileSync(path, 'utf8')); } catch { return null; } },
    save(state) {
      mkdirSync(dirname(path), {recursive: true});
      const tmp = `${path}.${process.pid}.tmp`;
      writeFileSync(tmp, JSON.stringify(state, null, 2) + '\n');
      renameSync(tmp, path);
    },
    exclusive(fn) {
      if (HELD.has(path)) return fn();
      HELD.add(path);
      try { const l = withLock(lock, fn); try { return l.fn(); } finally { l.release(); } } finally { HELD.delete(path); }
    },
  };
}
// The engine runs over the file store when a repository is given, and over an in-memory store otherwise.
export function engine({plan, run = null, mode = 'execution', policy, host, store = null, repo = null, clock = () => Date.now()}) {
  const st = store ?? (repo ? fileStore(repo, plan) : memoryStore());
  return engineCore({plan, run, mode, policy, host, store: st, repo, clock});
}
// Recovery closes a filed pass's leftover worker through the hand module's I/O seam.
export function recover(loop, hands = []) { return recoverLoop(loop, hands, closeWorker); }

// The worktree's dirty paths, read as files rather than folders and with both sides of a rename: the one reading the authorization and the run share.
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
    child.on('error', () => {});
    child.unref();
    return child.pid ? {pid: child.pid} : {why: 'the loop process was not started'};
  } catch (e) { return {why: firstLine(e)}; }
}
const firstLine = e => String(e?.message ?? e).split('\n')[0];
export function startLoopHost({repo, plan, command, workspace = null, launcher = null, terminal = startTerminal, detach = detachedProcess, env = process.env}) {
  const invocation = Array.isArray(command) ? loopInvocation(command) : String(command);
  const rec = {invocation, kind: null, id: null, pid: null, at: iso(Date.now()), why: null};
  if (launcher && operationsOf(launcher).terminal === true) {
    let made;
    try { made = terminal(launcher, {workspace, cwd: repo, name: `loop · ${plan}`, command: invocation, env}); }
    catch (e) { made = {ok: false, why: firstLine(e)}; }
    if (made?.ok === true) return {...rec, kind: 'terminal', id: made.id};
    if (made?.uncertain) return {...rec, kind: 'unknown', id: made.id ?? null, why: made.why ?? 'the terminal may have been made'};
    rec.why = made?.why ?? null;
  }
  const d = detach({repo, command: Array.isArray(command) ? command : ['sh', '-c', String(command)], env});
  return d?.pid ? {...rec, kind: 'detached', pid: d.pid} : {...rec, kind: 'unknown', why: rec.why ?? d?.why ?? 'the loop was not started'};
}
// Whether the terminal that hosts a run is still there: {state, detail}. A detached run is read from its pid, a terminal from the host's listing.
export function loopHostState({launcher = null, host = null, state = null, env = process.env} = {}) {
  const h = host ?? state?.host ?? {};
  if (h.kind === 'terminal') {
    if (!launcher) return {state: 'unknown', detail: 'the host cannot list terminals'};
    const s = terminalState(launcher, h.id, env);
    return {state: s.state === 'running' ? 'running' : s.state === 'gone' ? 'gone' : 'unknown', detail: s.detail};
  }
  if (h.kind === 'detached' && h.pid) {
    try { process.kill(Number(h.pid), 0); return {state: 'running', detail: `pid ${h.pid}`}; }
    catch (e) { return {state: e.code === 'EPERM' ? 'running' : 'gone', detail: `pid ${h.pid}`}; }
  }
  return {state: 'unknown', detail: h.why ?? 'the loop was not started'};
}
export function stopLoopHost({launcher = null, host = null, env = process.env} = {}) {
  const h = host ?? {};
  if (h.kind === 'terminal') { if (!launcher) return {ok: false, why: 'the host cannot stop terminals'}; return stopTerminal(launcher, h.id, env); }
  if (h.kind === 'detached' && h.pid) { try { process.kill(Number(h.pid), 'SIGTERM'); return {ok: true, did: true}; } catch (e) { return {ok: false, why: firstLine(e)}; } }
  return {ok: false, why: 'no loop host is recorded'};
}

// ---- one task queue for the loop and the ordinary start
// The plan ledger and the draft evidence in hand are read in one place, so `loop start`, `loop run` and `next` cannot see different queues: the ledger as
// committed (falling back to the worktree's own file before anything is committed on the change branch), plus the answers already drafted.
export function queueLedger(repo, name) {
  const committed = readAt(repo, 'HEAD', planLedger(name));
  if (committed !== null && committed !== undefined) return committed;
  try { return readFileSync(join(repo, planLedger(name)), 'utf8'); } catch { return ''; }
}
export function pendingQueue(repo, name) {
  return pendingTaskList(repo, name, queueLedger(repo, name), {extra: draftEvidence(repo, name)});
}
export const loopTasks = (repo, name) => eligiblePrefix(pendingQueue(repo, name));
export const loopQueue = (repo, name) => loopQueueOf(pendingQueue(repo, name));

// ---- the execution policy: a plan's eligible tasks, run in the change's worktree on the loop's own hands
// Each attempt is handed on as the loop's own hand (`hand`, `unit: 'tasks'`, with the loop identity), so no planner notice or timer is set and the
// result returns to the loop. The task's approved proof runs in code against the uncommitted worktree (`worktreeProof`); only after it passes is the
// one settled evidence entry filed (`fileLoopEvidence`), and the planner is woken once, when the run finishes or stops.
export function executionPolicy({repo, name, ctx, limit = DEFAULT_LIMITS.proof, wait = DEFAULT_LIMITS.wait, clock = () => Date.now()} = {}) {
  const planNow = () => {
    try { return parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''); } catch { return null; }
  };
  // The one queue the ordinary start reads too (`loopTasks`), so `loop start` and this process never see a different set of tasks.
  const tasks = () => (planNow() ? loopTasks(repo, name) : []);
  // The dirty paths the run may take as its own, from the draft evidence and the tasks the plan holds now: `emptyLoop` seeds the record with them.
  const authorized = () => authorizedPaths({dirty: worktreeDirty(repo), entries: draftEvidence(repo, name), tasks: planNow()?.tasks ?? []});
  const taskOf = n => {
    try { return parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? '').tasks.find(t => t.n === Number(n)) ?? null; } catch { return null; }
  };
  const l = ctx?.launcher ?? null, me = l ? ownSession(l, ctx?.env ?? process.env)?.id ?? null : null;
  return {
    mode: 'execution',
    // The session that started the run, read when the policy is made in the planner's own turn and saved in the loop record by engine(); a loop process
    // outside that session wakes it from the record instead of its own empty session (Task 7.1).
    plannerSession: me,
    // The launcher is kept here for the one thing recovery must reach outside the run: closing a filed pass's worker session through the same path the
    // filing uses. It starts nothing by itself.
    launcher: l,
    tasks,
    authorized,
    profileFor: rec => (LOOP_PROFILES.includes(rec?.profile) ? rec.profile : PROFILE_DEFAULT),
    retries: 1,
    escalate: escalateProfile,
    limits: {wait, proof: limit},
    proof: (loop, rec) => {
      const task = taskOf(rec.n);
      if (!task) return {ok: false, verdict: 'failed', boundedOutput: `the plan no longer holds task ${rec.n}`, command: null};
      return worktreeProof(repo, {name, proof: assignmentOf(task, {actions: task.actions}).proof, limit, clock});
    },
    // The hand helper answers with its filing receipt (`filed`), while the engine accepts a filing by `ok`. A receipt that filed — fresh or
    // already filed, so replay writes nothing — is the engine's success; a refusal keeps the hand's own reason and blocks the run. A throw is
    // left to the engine, whose own handling turns it into the same blocker.
    file: (loop, rec, got) => {
      if (!ctx) return {ok: true, skipped: true, why: 'no command context: nothing is filed'};
      const receipt = fileLoopEvidence(ctx, {id: got?.hand ?? rec.attempts.at(-1)?.hand});
      if (receipt?.filed === true) return {ok: true, filed: true, output: receipt.output};
      return {ok: false, why: firstLine(receipt?.output) || 'the evidence could not be filed', output: receipt?.output};
    },
    notify: (loop, state, text) => {
      const planner = state?.plannerSession ?? me;
      if (!l || !planner) return {ok: false, why: 'this run was started outside a session, so there is no planner to wake'};
      if (operationsOf(l).notify !== true) return {ok: false, why: 'the host cannot tell a session'};
      return notifySession(l, planner, text, ctx?.env ?? process.env);
    },
    notifyText: notifyText,
  };
}
// How long one read of a plain process's state waits before reading it again: short enough to notice a finish, long enough not to spin.
const WORKER_SLICE_MS = 1000;
const pidRef = ref => String(ref ?? '').startsWith('pid:');
// The one worker check, for every launcher: whether the worker a hand was given to has come back. Paseo's `wait` answers for a session, and where the
// host has no `wait` or the ref is a process (`pid:`, the plain `cli` launcher) the session or process state is read until it is no longer running or
// the budget is spent. `permission` is a wait, not a failure, so a prompt costs the run no attempt. {state: 'idle' | 'timeout' | 'waiting' | 'failed' |
// 'unknown', why, paused}. `sleep` and `clock` are given, so no test needs a real clock.
export function workerCheck({launcher = null, ref = null, wait = DEFAULT_LIMITS.wait, env = process.env, slice = WORKER_SLICE_MS, sleep = null, clock = () => Date.now()} = {}) {
  if (!ref) return {state: 'unknown', why: 'no session to read for this hand'};
  if (!launcher) return {state: 'unknown', why: 'the host cannot read a session for this hand'};
  if (operationsOf(launcher).wait === true && !pidRef(ref)) {
    const w = waitWorker(launcher, ref, {timeout: wait, env, clock});
    if (!w.ok) return {state: 'unknown', why: w.why};
    if (w.state === 'timeout') return {state: 'timeout'};
    if (w.state === 'permission') return {state: 'waiting', paused: true, why: w.detail || 'the worker is waiting for a permission answer'};
    if (w.state === 'error') return {state: 'failed', why: w.detail || 'the worker session reports an error'};
    return {state: 'idle', why: w.detail ?? null};
  }
  const budget = Math.max(0, Number(wait) || 0) * 1000, started = clock();
  const pause = sleep ?? (ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.max(0, ms)));
  for (let left = budget; ;) {
    const s = workerState(launcher, ref);
    if (s.state !== 'running') {
      if (s.state === 'unknown') return {state: 'unknown', why: s.detail || 'the worker session cannot be read'};
      if (s.state === 'failed') return {state: 'failed', why: s.detail || 'the worker session reports an error'};
      return {state: 'idle', why: s.detail ?? null};
    }
    if (left <= 0) return {state: 'timeout'};
    pause(Math.min(slice, left));
    left = Math.min(left - slice, budget - (clock() - started));
  }
}

// The one reading of a hand whose worker is no longer running: its result when it holds one, the hand's own failed settlement when the worker's return cannot
// count, and `unknown` — a planner's stop, never a retry — when the hand cannot be settled at all. A terminal host error is carried into the reason of a failed
// attempt, and into the reason of an unresolved one, so what the session said is never lost. {state: 'returned' | 'failed' | 'unknown', why, hand, text, run, task}
function settleThroughHand(ctx, {repo, loop, task, id, hostWhy = null} = {}) {
  let taken;
  try { taken = handWait(ctx, {id, timeout: 0}); }
  catch (e) { return {state: 'unknown', why: `the hand cannot be read${hostWhy ? ` (${hostWhy})` : ''}: ${firstLine(e)}`, hand: id}; }
  if (taken.state === 'returned') {
    let text = taken.text ?? null;
    if (!text) { try { text = readFileSync(join(repo, HAND, id, 'result.md'), 'utf8'); } catch { /* validated as malformed */ } }
    return {state: 'returned', text, hand: id, run: loop.run, task, why: null};
  }
  // The hand itself settled the return as failed: the attempt is a failed one, and the one retry may follow it.
  if (taken.state === 'failed') return {state: 'failed', why: hostWhy ? `${hostWhy}; the worker's return cannot count` : `the worker's return cannot count`, hand: id};
  // Anything else is unsettled: the hand is still out, or its state cannot be read. It is a stop to look at, not a failure to retry.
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
      // A worker that has finished — quietly, or with the session's last state an error — is settled through its hand before anything is decided: the result it
      // left is taken in, or the failed hand is settled. The session's terminal error is never the answer itself, so a worker that already wrote a result is not
      // called failed and retried over it, and a take-in that stays unresolved is the planner's stop rather than leave to launch a second worker.
      return settleThroughHand(ctx, {repo, loop, task, id, hostWhy: w.state === 'failed' ? w.why ?? 'the worker session reports an error' : null});
    },
    snapshot: () => snapshotOf(repo),
    changed(loop, snap) { if (!usableSnapshot(snap)) return []; const now = snapshotOf(repo); return [...new Set([...changedPaths(snap, now, 'index'), ...changedPaths(snap, now, 'worktree')])]; },
    // Untracked folders are read file by file (`-uall`) and a rename names both of its paths (`--no-renames`), so what is authorized and what is
    // compared is the set of files the worktree holds, never a folder entry or a half-written pairing.
    dirty() { return worktreeDirty(repo); },
    diff() { return git(repo, ['diff', 'HEAD', '--', '.', ':(exclude).govkit'], {soft: true}) ?? ''; },
    notify(loop, state, text) { const p = loop.policy; return p?.notify ? p.notify(loop, state, text) : {ok: false, why: 'the policy has no way to tell a session'}; },
  };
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
    if (!h || !(h.owner === LOOP_OWNER || h.owner === 'loop') || h.loop?.run !== run) continue;
    // The hand's own record is named so that recovery can finish a close on the file the filing leaves.
    const rec = {...h, result: null, file: join(folder, 'hand.json')};
    try { rec.result = {text: readFileSync(join(folder, 'result.md'), 'utf8')}; } catch { /* no result file */ }
    out.push(rec);
  }
  return out;
}
