// Serial execution loop host, policy, and CLI command.
import {mkdirSync, readFileSync, appendFileSync, readdirSync, writeFileSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {join, dirname} from 'node:path';
import {HAND, planLedger} from './paths.mjs';
import {resolveArtifactAt} from './change-artifact.mjs';
import {git, readAt, planAt} from './git-store.mjs';
import {parsePlan, assignmentOf, effectiveTaskProfile} from './plan.mjs';
import {DEFAULT_TASK_WORKER} from './profiles.mjs';
import {today, sessionOf, shortRef} from './inputs.mjs';
import {loadGatesConfig, DEFAULT_KIT_ROOT} from './gates-config.mjs';
import {admitTaskExecution, needsQuickCheck} from './hand-core.mjs';
import {hand, isLoopHand} from './hand.mjs';
import {handWait, fileLoopEvidence, closeLoopTerminal} from './hand-takein.mjs';
import {loopLines, loopActive, fileStore, stopLoopHost, loopLogPath, leftOf} from './hand-store.mjs';
import {worktreeProof, quickCheck, QUICK_CHECK_LIMIT, snapshotOf, changedPaths, usableSnapshot, pendingTaskList, draftEvidence, refreshStaleProofs, proveStaleTasks, rewordedTasks, rewordedRefusal} from './deliver.mjs';
import {workerState, operationsOf, ownSession} from './launch.mjs';
import {waitWorker, notifySession} from './turns.mjs';
import {targetOf, stageOf, checkout, autoStart} from './target.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {firstLine} from './target-core.mjs';
import {takeLockFile} from './check-lock.mjs';
import {LOOP_MARKER, DEFAULT_LIMITS, memoryStore, engine as engineCore, markStarted, authorizedPaths, runLoop} from './loop-core.mjs';

const WORKER_SLICE_MS = 1000;

export function engine({plan, run = null, mode = 'execution', policy, host, store = null, repo = null, clock = () => Date.now()}) {
  return engineCore({plan, run, mode, policy, host, store: store ?? (repo ? fileStore(repo, plan) : memoryStore()), repo, clock});
}
const worktreeDirty = repo => (git(repo, ['status', '--porcelain', '-z', '-uall', '--no-renames'], {soft: true}) ?? '').split('\0').filter(x => x && !/^\?\? \.govkit\//.test(x)).map(x => x.slice(3));

function detachedProcess({repo, command, env = process.env}) {
  try {
    const [cmd, ...args] = command;
    const child = spawn(cmd, args, {cwd: repo, detached: true, stdio: 'ignore', env});
    child.on('error', () => {}); child.unref();
    return child.pid ? {pid: child.pid} : {why: 'the loop process was not started'};
  } catch (e) { return {why: firstLine(e)}; }
}

// The loop runs as one detached process of its own, which the owner can see and stop (govkit loop stop).
export function startLoopHost({repo, command, detach = detachedProcess, env = process.env}) {
  const rec = {kind: null, id: null, pid: null, at: new Date().toISOString(), why: null};
  const d = detach({repo, command, env});
  return d?.pid ? {...rec, kind: 'detached', pid: d.pid} : {...rec, kind: 'unknown', why: d?.why ?? 'the loop was not started'};
}

function queueLedger(repo, name) {
  const committed = readAt(repo, 'HEAD', planLedger(name));
  if (committed != null) return committed;
  try { return readFileSync(join(repo, planLedger(name)), 'utf8'); } catch { return ''; }
}
export const pendingQueue = (repo, name) => pendingTaskList(repo, name, queueLedger(repo, name), {extra: draftEvidence(repo, name)});

function queueAdmissionContext(repo, name, {kitRoot = DEFAULT_KIT_ROOT} = {}) {
  const pending = pendingQueue(repo, name);
  if (!pending.length) return {pending, plan: null, gatesConfig: null, reopenedTasks: [], freshWarmTasks: []};
  const pt = resolveArtifactAt((r, p) => readAt(repo, r, p), 'HEAD', name)?.text ?? '';
  let plan = null; try { plan = pt ? parsePlan(pt) : null; } catch { /* none */ }
  return {pending, plan, gatesConfig: loadGatesConfig(repo, {kitRoot}).config, reopenedTasks: [], freshWarmTasks: []};
}
const isInContextAt = (t, idx, q) => admitTaskExecution(t, {plan: q.plan, gatesConfig: q.gatesConfig, pendingCount: Math.max(0, q.pending.length - idx), reopenedTasks: q.reopenedTasks, freshWarmTasks: q.freshWarmTasks}).mode === 'in-context';

export function loopTasks(repo, name, opts = {}) {
  const q = queueAdmissionContext(repo, name, opts), out = [];
  for (let i = 0; i < q.pending.length; i++) {
    const t = q.pending[i];
    if (isInContextAt(t, i, q)) break;
    const a = assignmentOf(t, {actions: t.actions});
    out.push({n: t.n, write: a.write, read: a.read, profile: effectiveTaskProfile(t, {ratings: q.plan?.ratings, gatesConfig: q.gatesConfig})?.name ?? DEFAULT_TASK_WORKER, verify: a.verify});
  }
  return out;
}

// The dirty paths a run accepts: a done task's own files, and any file still as its last worker left it.
function acceptedPaths(repo, name, dirty) {
  let tasks = []; try { tasks = parsePlan(planAt(repo, 'HEAD', name) ?? '').tasks; } catch { /* none */ }
  const left = leftOf(repo, name), current = Object.keys(left).length ? snapshotOf(repo).worktree : {};
  return authorizedPaths({dirty, entries: draftEvidence(repo, name), tasks, left, current});
}

export function executionPolicy({repo, name, ctx, limit = DEFAULT_LIMITS.proof, wait = DEFAULT_LIMITS.wait, clock = () => Date.now(), quickLimit = QUICK_CHECK_LIMIT, quickSpawn = undefined} = {}) {
  const planAtHead = () => resolveArtifactAt((r, p) => readAt(repo, r, p), 'HEAD', name)?.text ?? '';
  const planNow = () => { try { return parsePlan(planAtHead()); } catch { return null; } };
  const kitRoot = ctx?.kitRoot ?? DEFAULT_KIT_ROOT;
  let gatesConfig = null; try { gatesConfig = loadGatesConfig(repo, {kitRoot}).config; } catch { /* non-git */ }
  const taskOf = n => planNow()?.tasks.find(t => t.n === Number(n)) ?? null;
  const l = ctx?.launcher ?? null, me = l ? ownSession(l, ctx?.env ?? process.env)?.id ?? null : null;
  const ownProof = (task, a, verify) => {
    const command = String(a.proof.command ?? '').trim();
    if (verify === 'observation') return {ok: true, verdict: 'observation', boundedOutput: '', command: null};
    if (verify === 'structural' && (!command || /^none\b/i.test(command))) return {ok: true, verdict: 'structural', boundedOutput: '', command: null};
    return worktreeProof(repo, {name, proof: task.proof, assignment: a, verify, limit, clock});
  };
  const withQuick = (own, write) => {
    if (!own.ok || !needsQuickCheck(write)) return own;
    const q = quickCheck(repo, {cwd: repo, limit: quickLimit, clock, ...(quickSpawn ? {spawn: quickSpawn} : {})});
    if (q?.verdict === 'failed') return {...own, ok: false, verdict: 'failed', boundedOutput: q.output};
    return q?.verdict === 'stopped' ? {...own, note: q.note} : own;
  };
  return {
    mode: 'execution', gatesConfig, plannerSession: me, launcher: l,
    closeTerminal: (loop, handId) => closeLoopTerminal(ctx, {id: handId}),
    tasks: () => (planNow() ? loopTasks(repo, name, {kitRoot}) : []),
    authorized: () => acceptedPaths(repo, name, worktreeDirty(repo)),
    proof: (loop, rec) => {
      const task = taskOf(rec.n);
      if (!task) return {ok: false, verdict: 'failed', boundedOutput: `the plan no longer holds task ${rec.n}`, command: null};
      const a = assignmentOf(task, {actions: task.actions}), verify = rec.verify ?? a.verify ?? 'command';
      return withQuick(ownProof(task, a, verify), a.write);
    },
    refreshCompletedProofs: () => refreshStaleProofs(repo, name, {extra: draftEvidence(repo, name), limit, clock}),
    yield: () => {
      try {
        const q = queueAdmissionContext(repo, name, {kitRoot}), idx = q.pending.findIndex((t, i) => isInContextAt(t, i, q));
        if (idx < 0) return null;
        const refreshed = refreshStaleProofs(repo, name, {extra: draftEvidence(repo, name), limit, clock});
        if (!refreshed.ok) return {kind: 'proof-refresh-failed', task: refreshed.failedTask, why: refreshed.finding, refreshed};
        return {kind: 'where-here', task: q.pending[idx].n, why: `task ${q.pending[idx].n} is done Where: here, so the loop yields to the planner`, refreshed};
      } catch { return null; }
    },
    file: (loop, rec, got, extra) => {
      if (!ctx) return {ok: true, skipped: true, why: 'no command context: nothing is filed'};
      const receipt = fileLoopEvidence(ctx, {id: got?.hand ?? rec.attempts.at(-1)?.hand, acceptedExtraFiles: extra?.acceptedExtraFiles ?? null});
      return receipt?.filed === true ? {ok: true, filed: true, output: receipt.output} : {ok: false, why: firstLine(receipt?.output) || 'the evidence could not be filed', output: receipt?.output};
    },
    notify: (loop, state, text) => {
      const planner = state?.plannerSession ?? me;
      if (!l || !planner) return {ok: false, why: 'this run was started outside a session, so there is no planner to wake'};
      if (operationsOf(l).notify !== true) return {ok: false, why: 'the host cannot tell a session'};
      return notifySession(l, planner, text, ctx?.env ?? process.env);
    },
  };
}

export function workerCheck({launcher = null, ref = null, wait = DEFAULT_LIMITS.wait, env = process.env, slice = WORKER_SLICE_MS, sleep = null, clock = () => Date.now()} = {}) {
  if (!ref) return {state: 'unknown', why: 'no session to read for this hand'};
  if (!launcher) return {state: 'unknown', why: 'the host cannot read a session for this hand'};
  if (operationsOf(launcher).wait === true && !String(ref).startsWith('pid:')) {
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

function settleThroughHand(ctx, {repo, loop, task, id, hostWhy = null} = {}) {
  let taken;
  try { taken = handWait(ctx, {id, timeout: 0}); } catch (e) { return {state: 'unknown', why: `the hand cannot be read${hostWhy ? ` (${hostWhy})` : ''}: ${firstLine(e)}`, hand: id}; }
  if (taken.state === 'returned') {
    let text = taken.text ?? null;
    if (!text) { try { text = readFileSync(join(repo, HAND, id, 'result.md'), 'utf8'); } catch { /* malformed */ } }
    return {state: 'returned', text, hand: id, run: loop.run, task, why: null};
  }
  if (taken.state === 'failed') return {state: 'failed', why: hostWhy ? `${hostWhy}; the worker's return cannot count` : "the worker's return cannot count", hand: id};
  return {state: 'unknown', why: `the hand is ${taken.state}${hostWhy ? ` (${hostWhy})` : ''}, so the attempt cannot be settled`, hand: id};
}

export function executionHost({repo, ctx, wait = DEFAULT_LIMITS.wait, clock = () => Date.now(), slice = WORKER_SLICE_MS} = {}) {
  const l = ctx?.launcher ?? null, sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.max(0, ms));
  return {
    sleep,
    launch(loop, {task, attempt, profile}) {
      const r = hand(ctx, {name: loop.plan, unit: 'tasks', loop: {run: loop.run, task, attempt, profile}});
      let h = null; try { h = JSON.parse(readFileSync(join(repo, HAND, r.id, 'hand.json'), 'utf8')); } catch { /* none */ }
      return {ok: true, hand: r.id, ref: h?.ref ?? null};
    },
    result(loop, {task, hand: id, ref}) {
      if (!l || !ref) return {state: 'unknown', why: 'the host cannot read a session for this hand', hand: id};
      let w; try { w = workerCheck({launcher: l, ref, wait, env: ctx?.env ?? process.env, clock, slice, sleep}); } catch (e) { w = {state: 'unknown', why: firstLine(e)}; }
      if (w.state === 'timeout') return {state: 'timeout', hand: id};
      if (w.state === 'waiting') return {state: 'waiting', why: w.why, paused: w.paused === true, hand: id};
      if (w.state === 'unknown') return {state: 'unknown', why: w.why, hand: id};
      return settleThroughHand(ctx, {repo, loop, task, id, hostWhy: w.state === 'failed' ? w.why ?? 'the worker session reports an error' : null});
    },
    snapshot: () => snapshotOf(repo),
    changed(loop, snap) { if (!usableSnapshot(snap)) return []; const now = snapshotOf(repo); return [...new Set([...changedPaths(snap, now, 'index'), ...changedPaths(snap, now, 'worktree')])]; },
    dirty: () => worktreeDirty(repo),
    notify: (loop, state, text) => loop.policy?.notify ? loop.policy.notify(loop, state, text) : {ok: false, why: 'the policy has no way to tell a session'},
  };
}

// The loop's hands of one run that have not ended: a running worker fences a new start and is stopped by govkit loop stop.
function workersOut(repo, run) {
  const dir = join(repo, HAND), out = [];
  let names = []; try { names = readdirSync(dir); } catch { return out; }
  for (const n of names) {
    let h = null; try { h = JSON.parse(readFileSync(join(dir, n, 'hand.json'), 'utf8')); } catch { continue; }
    if (run && isLoopHand(h) && h.loop?.run === run && !['returned', 'failed'].includes(h.state)) out.push(h);
  }
  return out;
}

class RunHeld extends Error { constructor(pid) { super('held'); this.pid = pid; } }
const newLoopRun = () => `loop-${new Date().toISOString().replace(/\D/g, '').slice(0, 14)}`;
export function loopCommand(ctx, {sub, name, host = null, policy = null, startHost = startLoopHost, stopHost = stopLoopHost}) {
  const {repo, env} = ctx, t = targetOf(name), stage = stageOf(repo, t), store = fileStore(repo, t.name), saved = store.load();
  if (sub === 'status') {
    const lines = loopLines(ctx, {name: t.name});
    return {output: lines.length ? lines.join('\n') + '\n' : `no loop is recorded for ${t.label}: start one with govkit loop start ${t.name}.\n`};
  }
  if (stage !== 'open') throw refuse('not-open', 'stop', `the loop runs an open change's tasks; advance the change first (govkit advance ${t.name}).`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  if (sub === 'start') {
    return store.exclusive(() => {
      const current = store.load();
      if (loopActive(current)) throw refuse('loop-active', 'stop', `the loop of ${t.label} is already ${current.state} (run ${current.run}); watch it with govkit loop status ${t.name}, or stop it: govkit loop stop ${t.name}.`, NOTHING_WRITTEN);
      const blockingWorker = workersOut(repo, current?.run)[0];
      if (blockingWorker) throw refuse('worker-unresolved', 'stop', `cannot start loop for ${t.label}: worker ${blockingWorker.id} (${blockingWorker.ref ?? 'no ref'}) is ${blockingWorker.state}; settle or stop it before starting a new loop.`, NOTHING_WRITTEN);
      proveStaleTasks(repo, t.name, {stamp: {date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD')}});
      const reworded = rewordedTasks(repo, t.name);
      if (reworded.size) throw rewordedRefusal(t.name, reworded);
      const pending = pendingQueue(repo, t.name), tasks = loopTasks(repo, t.name);
      if (!tasks.length) throw refuse('no-loop-tasks', 'retry-safe', `the loop runs pending worker tasks, and ${t.label} has ${pending.length ? `task ${pending[0].n} done Where: here first, so the planner does it in this session` : 'no pending worker tasks left'}`, NOTHING_WRITTEN);
      autoStart(ctx, t, ['execute']);
      const base = policy ?? executionPolicy({repo, name: t.name, ctx}), h = host ?? executionHost({repo, ctx});
      const seeded = (() => { try { return acceptedPaths(repo, t.name, h.dirty?.() ?? []); } catch { return []; } })();
      const loop = engine({plan: t.name, run: loopActive(current) ? null : newLoopRun(), policy: {...base, tasks: () => tasks.map(x => ({...x})), authorized: () => seeded}, host: h, repo});
      let made; try { made = startHost({repo, plan: t.name, command: [process.execPath, join(ctx.kitRoot, 'bin', 'govkit.mjs'), 'loop', 'run', t.name], env}); } catch (e) { made = {kind: 'unknown', why: firstLine(e)}; }
      loop.state.host = {kind: made.kind ?? 'unknown', id: made.id ?? null, pid: made.pid ?? null, at: new Date().toISOString(), why: made.why ?? null};
      loop.save();
      const where = made.kind === 'detached' ? `a detached process (pid ${made.pid})` : null;
      return {output: [`loop ${loop.run} of ${t.label}: ${where ? `started in ${where}` : `not started (${made.why ?? 'the host did not say'})`}`, `tasks: ${tasks.map(x => x.n).join(', ')}, each handed to its own worker one at a time`, ...(where ? [`watch live progress: govkit loop status ${t.name}`, `stop it: govkit loop stop ${t.name}`] : [`look for it before starting another: govkit loop status ${t.name}`])].join('\n') + '\n', state: made.kind === 'unknown' ? 'unknown' : 'running', run: loop.run};
    });
  }
  if (sub === 'run') {
    if (saved?.state === 'finished') return {output: `the loop of ${t.label} has finished (run ${saved.run}); nothing is run.\n`, state: 'finished'};
    let release; try { release = takeLockFile(`${store.path}.run.lock`, {waiting: pid => { throw new RunHeld(pid); }}); } catch (e) { if (e instanceof RunHeld) return {output: `the loop of ${t.label} is already running (pid ${e.pid}); nothing is run.\n`, state: 'running'}; throw e; }
    try {
      const loop = engine({plan: t.name, policy: policy ?? executionPolicy({repo, name: t.name, ctx}), host: host ?? executionHost({repo, ctx}), repo});
      const marker = loop.state.started ? null : markStarted(loop), logFile = loopLogPath(repo, t.name, loop.run);
      const log = line => { try { mkdirSync(dirname(logFile), {recursive: true}); appendFileSync(logFile, `${line}\n`); } catch { /* ignore */ } };
      const r = runLoop(loop, {log});
      return {output: [marker ?? LOOP_MARKER, ...(r.lines ?? [])].join('\n') + '\n', state: r.state};
    } finally { release(); }
  }
  if (sub === 'stop') {
    return store.exclusive(() => {
      const current = store.load();
      if (!current) return {output: `no loop is recorded for ${t.label}; nothing was stopped.\n`};
      const out = workersOut(repo, current.run), active = loopActive(current);
      if (!active && !out.length) return {output: `the loop of ${t.label} is ${current.state} already (run ${current.run}); nothing was stopped.\n`};
      const stopped = stopHost({launcher: ctx.launcher, host: current.host, workers: out}), at = new Date().toISOString();
      const unresolved = stopped.unresolved ?? [], open = new Set(unresolved.map(u => u.id));
      for (const w of out) if (!open.has(w.id)) { try { writeFileSync(join(repo, HAND, w.id, 'hand.json'), JSON.stringify({...w, state: 'failed', why: 'loop host gone, worker idle'}, null, 2) + '\n'); } catch { /* the record stays out */ } }
      if (active || unresolved.length) store.save({...current, state: 'blocked', notified: true, updatedAt: at, blocker: {...(current.blocker ?? {}), kind: unresolved.length ? 'unresolved' : (current.blocker?.kind ?? 'stopped'), why: unresolved.length ? stopped.why : 'stopped by a govkit command', ...(unresolved.length ? {unresolved} : {}), at}});
      if (unresolved.length) return {output: [`loop ${current.run} of ${t.label}: not stopped — unresolved worker(s): ${unresolved.map(u => `${u.id} (${u.ref ?? 'no ref'}: ${u.state})`).join(', ')}`, `settle or stop the unresolved worker(s), then: govkit next ${t.name}`].join('\n') + '\n', state: 'unresolved', unresolved};
      return {output: [`loop ${current.run} of ${t.label}: ${stopped.ok === true ? (stopped.did === false ? 'its host was already gone' : 'stopped') : `its host could not be stopped (${stopped.why})`}`, `recorded: ${current.state} → blocked`, `settle it: govkit next ${t.name}`].join('\n') + '\n', state: 'blocked'};
    });
  }
  throw refuse('no-such-loop-command', 'retry-safe', `the loop takes start, run, status or stop, not "${sub}".`, NOTHING_WRITTEN);
}
