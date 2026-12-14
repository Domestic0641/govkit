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
import {parseLedger} from './records.mjs';
import {hv, firstLine} from './target.mjs';
import {git, readAt} from './git-store.mjs';
import {parsePlan, assignmentOf} from './plan.mjs';
import {hand, handWait, fileLoopEvidence, closeLoopWorker, isLoopHand, LOOP_OWNER, LOOP_PROFILES} from './hand.mjs';
import {worktreeProof, snapshotOf, changedPaths, usableSnapshot, pendingTaskList, draftEvidence, draftOutcomes} from './deliver.mjs';
import {escalateProfile} from './models.mjs';
import {startTerminal, terminalState, stopTerminal, waitWorker, workerState, notifySession, shellInvocation, operationsOf, ownSession} from './launch.mjs';

export const LOOP_VERSION = 1;
export const LOOP_MARKER = 'govkit loop started';
// The states a run may be in. Only `finished` and `blocked` are ends; the rest say what the loop is doing or what cannot be read.
export const LOOP_STATES = ['launching', 'running', 'waiting', 'finished', 'blocked', 'unknown'];
export const loopFile = plan => `loop-${plan}.json`;
export const loopPath = (repo, plan) => join(repo, HAND, loopFile(plan));
// The longest a worker may be out before the run stops on a timeout, and the longest a proof may run, in seconds: the policy may shorten them.
export const DEFAULT_LIMITS = {wait: 3600, proof: 120};
const iso = ms => new Date(ms).toISOString();
const stamp = ms => iso(ms).replace(/\D/g, '').slice(0, 14);
const boundedText = (v, max) => { const s = String(v ?? '').replace(/\s+$/, ''); return s.length > max ? `${s.slice(0, max)}\n… (cut after ${max} characters)` : s; };
export const LOOP_TEXT_MAX = 4000;
const newRun = ms => `loop-${stamp(ms)}`;

// ---- the durable record: one JSON file, replaced atomically under a lock that names its owner's pid
export function memoryStore(initial = null) {
  let state = initial, saves = 0;
  return {path: null, saves: () => saves, load: () => state, save(s) { state = s; saves += 1; }, exclusive(fn) { return fn(); }};
}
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

// ---- the state
export function emptyLoop({plan, run, mode = 'execution', tasks = [], plannerSession = null, authorized = [], now = Date.now()}) {
  const at = iso(now);
  return {
    version: LOOP_VERSION, plan, run, mode, state: 'launching', started: false, createdAt: at, updatedAt: at,
    // The planner session that started the run: a loop hosted in a terminal or a detached process has no session of its own to name, so the record
    // carries the one to wake (executionPolicy().notify reads it).
    plannerSession,
    tasks: (tasks ?? []).map(t => typeof t === 'object' && t ? t : {n: t}).map(t => ({n: t.n, write: [...(t.write ?? [])], read: [...(t.read ?? [])],
      profile: t.profile ?? null, state: 'pending', attempts: [], hand: null, retry: null})),
    current: null, authorized: [...(authorized ?? [])], baseline: null, seen: [], notified: false, notify: null, blocker: null,
    host: {kind: null, id: null, pid: null},
  };
}
const taskRec = (state, n) => (state.tasks ?? []).find(t => t.n === Number(n)) ?? null;
export {taskRec};
// Starts the engine on its record: one already saved for this plan (and run, when one is named) is adopted; anything else is a new run.
// The record is read and its first write made inside the store's lock, so two processes starting at once cannot both read no record and both make a
// run of it; a store without a lock (the in-memory one) simply runs the step.
const locked = (st, fn) => (typeof st?.exclusive === 'function' ? st.exclusive(fn) : fn());
export function engine({plan, run = null, mode = 'execution', policy, host, store = null, repo = null, clock = () => Date.now()}) {
  const st = store ?? (repo ? fileStore(repo, plan) : memoryStore());
  const state = locked(st, () => {
    const saved = st.load ? st.load() : null;
    if (saved && saved.version === LOOP_VERSION && saved.plan === plan && (!run || saved.run === run)) return saved;
    const fresh = emptyLoop({plan, run: run ?? newRun(clock()), mode: policy?.mode ?? mode, tasks: policy?.tasks?.({plan, repo, mode}) ?? [],
      plannerSession: policy?.plannerSession ?? null, authorized: policy?.authorized?.({plan, repo, mode}) ?? [], now: clock()});
    fresh.updatedAt = iso(clock());
    st.save(fresh);
    return fresh;
  });
  const loop = {plan, mode: state.mode, policy, host, store: st, clock, state, run: state.run, writtenEnd: null};
  // The one locked compare-and-save seam of a run: the record is read again inside the store's lock on every save, and an end another process wrote
  // while this one was out — a `govkit loop stop`, the end of a change — is adopted as the record's own end instead of being written over by the state
  // this process last saw, even when that state is itself a proposed end. Adoption keeps the run's identity, its blocker and its one planner wake, so
  // a stopped run is never renamed, given another reason or woken twice. The record this process itself last wrote is not a foreign end, so a local
  // stop's own one notice is still recorded. The answer says whether the save was overruled by an adopted end.
  loop.save = () => locked(st, () => {
    if (adoptPersistedEnd(loop)) return {adopted: true, state: state.state};
    state.updatedAt = iso(clock());
    st.save(state);
    loop.writtenEnd = endedRecord(state) ? JSON.stringify(state) : null;
    return {adopted: false, state: state.state};
  });
  return loop;
}
// The states that end a run, and the record another process may have ended while this one was out. `persistedEnd` reads it and adopts it in place;
// the tasks this process settled are the fresher reading and are kept, while the end state, its blocker and the wake that was already made are the
// record's. A run already ended here is not turned back into another end.
const ENDED = ['finished', 'blocked'];
const endedRecord = s => !!s && ENDED.includes(s.state);
function adoptPersistedEnd(loop) {
  const st = loop.state;
  if (!loop.store?.load) return false;
  let saved = null;
  try { saved = loop.store.load(); } catch { return false; }
  if (!saved || saved.plan !== st.plan || saved.run !== st.run || !endedRecord(saved)) return false;
  // The end this process last wrote is its own, not one to adopt over itself: that distinction is what keeps a local stop's single notice recordable.
  // An in-memory store hands back the record itself, so an end proposed locally is never read as another process's.
  const record = JSON.stringify(saved);
  if (saved === st) return false;
  if (loop.writtenEnd !== null && loop.writtenEnd === record) return false;
  st.state = saved.state;
  st.current = null;
  if (saved.state === 'blocked') st.blocker = saved.blocker ?? {kind: 'stopped', why: 'the record was stopped by a govkit command', at: iso(loop.clock())};
  st.notified = saved.notified === true; st.notify = saved.notify ?? st.notify ?? null;
  st.updatedAt = saved.updatedAt ?? iso(loop.clock());
  loop.writtenEnd = record;
  return true;
}
// A stop written by another process (`govkit loop stop`) is read from the record before the next attempt is dispatched: one that has since been
// stopped, or finished, halts this run instead of launching a worker the record no longer wants. Returns the record's own end state, or null.
export function reloadStop(loop) {
  if (!loop.store?.load || endedRecord(loop.state)) return null;
  return adoptPersistedEnd(loop) ? loop.state.state : null;
}
// The marker the loop process writes as soon as it enters: a terminal that never ran the loop has no such line in its record.
export function markStarted(loop) {
  const st = loop.state;
  st.started = true;
  if (st.state === 'launching') st.state = 'running';
  loop.save();
  return LOOP_MARKER;
}

// ---- the decisions that need no outside world (they are tested directly)
// The paths a run's own work has left dirty are not external edits: earlier passing tasks wrote them and no commit stands between them. Anything
// else that changed is nobody's work in this run, and the loop stops rather than write over it.
// One path-matching rule for the Write list, the authorization list and the task's own files: a trailing slash on either side never makes a folder
// entry miss its own contents, so `src/` and `src` both cover `src/a.mjs` while an unrelated path still misses.
const noSlash = p => String(p ?? '').replace(/\/+$/, '');
const under = (p, f) => { const a = noSlash(p), b = noSlash(f); return a !== '' && b !== '' && (a === b || a.startsWith(`${b}/`)); };
// The one folder-tolerant matcher every write check uses: a path is inside a list when it is an entry of it or lies under one, whether either side
// carries a trailing slash. The loop and the hand-over checks share it, so a folder Write target is read the same way on both sides.
export const pathIn = (path, list) => (list ?? []).some(f => under(path, f));
export function dirtyBlocker({paths = [], authorized = []} = {}) {
  const allowed = [...new Set(authorized)];
  const external = [...new Set(paths)].filter(p => !pathIn(p, allowed));
  return external.length ? {blocked: true, external, why: `the worktree holds ${external.length === 1 ? 'a change' : 'changes'} from outside this run: ${external.slice(0, 6).join(', ')}${external.length > 6 ? ', …' : ''}`}
    : {blocked: false, external: []};
}
// The dirty paths a run may start with: those under the `Write` list of a task the draft evidence in hand already says is done. Work the plan has
// already had carried out is the plan's own work, so the loop does not stop on the edits it left, while a path no completed task names stays
// unauthorized and still blocks the run.
export function authorizedPaths({dirty = [], entries = [], tasks = []} = {}) {
  const {done} = draftOutcomes(entries);
  const write = (tasks ?? []).filter(t => t.n !== null && done.has(t.n)).flatMap(t => assignmentOf(t, {actions: t.actions}).write ?? []);
  return [...new Set((dirty ?? []).filter(p => pathIn(p, write)))];
}
// The worktree's dirty paths, read as files rather than folders and with both sides of a rename: the one reading the authorization and the run share.
export const worktreeDirty = repo => (git(repo, ['status', '--porcelain', '-uall', '--no-renames'], {soft: true}) ?? '').split('\n').filter(Boolean)
  .filter(x => !/^\?\? "?\.govkit\//.test(x)).map(x => x.slice(3).replace(/^"|"$/g, ''));
// What an attempt edited must sit inside the task's pinned Write list; a path it did not name is out of scope, whichever task changed it.
export function writeBoundary({changed = [], write = []} = {}) {
  const outside = [...new Set(changed)].filter(p => !pathIn(p, write));
  return outside.length ? {ok: false, outside, why: `the attempt changed ${outside.length === 1 ? 'a file' : 'files'} outside the task's Write list: ${outside.slice(0, 6).join(', ')}${outside.length > 6 ? ', …' : ''}`}
    : {ok: true, outside: []};
}
// A failure's own shape, for telling a retry from the same failure repeating: its first lines, with anything that only looks like time removed.
export function failureSignature(text) {
  const lines = String(text ?? '').split('\n').map(l => l.trim()).filter(Boolean);
  const shape = lines.filter(l => !/^\d+(\.\d+)?\s*(s|ms|seconds?)\b/.test(l) && !/^\(\d+/.test(l)).slice(0, 3).join('\n');
  return shape ? shape.slice(0, 500) : null;
}
// The next step after a failed attempt: accept, retry once, escalate once to the next profile, or stop. `attempts` includes the failure just read.
// A failure that repeats exactly is never retried again, and nothing escalates past what the policy allows.
export function decideAttempt({attempts = [], verdict = 'failed', signature = null, retries = 1, escalate = escalateProfile} = {}) {
  if (verdict === 'passed') return {action: 'accept'};
  if (verdict === 'timed out') return {action: 'stop', blocker: {kind: 'timeout', why: 'the proof did not finish in the time allowed'}};
  const last = attempts.at(-1) ?? null, prev = attempts.at(-2) ?? null, tried = attempts.filter(a => a.verdict === 'failed').length;
  if (signature && prev?.signature && prev.signature === signature)
    return {action: 'stop', blocker: {kind: 'same-failure', why: 'the same failure came back, so another attempt would run the same thing'}};
  if (tried <= retries) return {action: 'retry', profile: last?.profile ?? null};
  const next = escalate ? escalate(last?.profile) : null;
  if (next && !attempts.some(a => a.profile === next)) return {action: 'escalate', profile: next};
  return {action: 'stop', blocker: {kind: 'escalated-failure', why: last?.profile ? `the failure stands on the ${last.profile} profile, and nothing above it is tried` : 'the failure stands after the retries allowed'}};
}

// ---- result validation: one settled entry of the task's own run, or a reason it cannot count
// Duplicate, malformed and mismatched results are told apart so that the loop never files or repeats work on one, and never reads one as a pass.
export function validate(state, rec, got = {}) {
  const hand = got.hand ?? null;
  if (hand && (state.seen ?? []).includes(hand)) return {verdict: 'duplicate', why: `the result of hand ${hand} was already read`};
  if (hand && rec.attempts.slice(0, -1).some(a => a.hand === hand && a.settled)) return {verdict: 'duplicate', why: `the result of hand ${hand} was already read`};
  if (!got || got.state !== 'returned') return {verdict: 'malformed', why: `the worker came back ${got?.state ?? 'with nothing'}, not with a result`};
  if (got.run !== undefined && got.run !== null && got.run !== state.run) return {verdict: 'mismatch', why: `the result belongs to run ${got.run}, and this run is ${state.run}`};
  if (got.task !== undefined && got.task !== null && Number(got.task) !== rec.n) return {verdict: 'mismatch', why: `the result is for task ${got.task}, not task ${rec.n}`};
  const text = got.text;
  if (!text || !String(text).trim()) return {verdict: 'malformed', why: 'the result is empty'};
  let ledger; try { ledger = parseLedger(text); } catch (e) { return {verdict: 'malformed', why: `the result does not parse as ledger entries: ${firstLine(e)}`}; }
  if (ledger.title !== '') return {verdict: 'malformed', why: 'the result holds text before its first entry'};
  if (ledger.entries.length !== 1) return {verdict: 'malformed', why: `the result holds ${ledger.entries.length} entries; one was asked for`};
  const e = ledger.entries[0];
  if (hv(e, 'kind') !== 'evidence') return {verdict: 'mismatch', why: `the entry is a ${hv(e, 'kind') || 'entry with no kind'}, and the task asks for evidence`};
  if (hv(e, 'plan') && hv(e, 'plan') !== state.plan) return {verdict: 'mismatch', why: `the entry is for plan ${hv(e, 'plan')}, not ${state.plan}`};
  if (Number(hv(e, 'task')) !== rec.n) return {verdict: 'mismatch', why: `the entry is for task ${hv(e, 'task') || 'none'}, not task ${rec.n}`};
  const outcome = String(hv(e, 'outcome') ?? '').trim().toLowerCase();
  if (outcome === 'blocked') return {verdict: 'blocked', why: 'the worker reports a blocker', text, entry: e};
  // An open finding about what only the owner decides (a purpose, the wanted items, the approved meaning, the spec, authority) is the worker's
  // obstacle, not something the loop may retry or escalate past.
  const authority = (String(e.body ?? '').split('\n').find(l => /^-\s*\[open\]/.test(l) && /touches:\s*(purpose|items?|meaning|spec|authority)\b/i.test(l)) ?? '').trim();
  if (authority) return {verdict: 'blocked', why: `an open finding touches what only the owner decides: ${authority}`, text, entry: e};
  if (outcome !== 'done') return {verdict: 'failed', why: `the result says "${hv(e, 'outcome') || 'no outcome'}"`, text, entry: e};
  return {verdict: 'returned', text, entry: e};
}

// ---- recording a stop, and the one planner wake
const notifyText = state => state.state === 'finished'
  ? `The loop of ${state.plan} finished: ${state.tasks.filter(t => t.state === 'passed').length} of ${state.tasks.length} tasks passed. Run govkit next ${state.plan} to go on.`
  : `The loop of ${state.plan} stopped: ${state.blocker?.why ?? 'a blocker stands'}. Run govkit next ${state.plan} to settle it.`;
export function blockLoop(loop, blocker) {
  const st = loop.state, rec = blocker?.task === undefined ? null : taskRec(st, blocker.task);
  st.state = 'blocked';
  st.blocker = {...blocker, at: iso(loop.clock())};
  if (rec) rec.state = 'blocked';
  // A stop another process already recorded wins over this proposed blocker: the run reports that stop's own reason and keeps its wake state.
  loop.save();
  notify(loop);
  return {action: 'blocked', blocker: st.blocker};
}
// Wakes the planner once per run. The marker is written whatever the notice did, so a run never wakes the planner twice; what the notice did is
// recorded, and a failed notice is a fact the next kit command can read.
export function notify(loop, {force = false} = {}) {
  const st = loop.state;
  if (st.notified && !force) return {ok: st.notify?.ok === true, skipped: true, why: 'the planner was already woken for this run'};
  const text = loop.policy?.notifyText ? loop.policy.notifyText(st) : notifyText(st);
  let r = {ok: false, why: 'this loop has no host to tell'};
  try { r = loop.host?.notify?.(loop, st, text) ?? r; } catch (e) { r = {ok: false, why: firstLine(e)}; }
  st.notified = true;
  st.notify = {at: iso(loop.clock()), ok: r.ok === true, why: r.why ?? null, text};
  loop.save();
  return {ok: st.notify.ok, skipped: false, why: st.notify.why, text};
}

// ---- the loop's steps
const snapshotOfHost = (loop) => loop.host?.snapshot?.(loop) ?? null;
const changedSince = (loop, snap) => { try { return loop.host?.changed?.(loop, snap) ?? []; } catch { return null; } };
const canCompare = (loop, snap) => loop.host?.usable ? loop.host.usable(snap) : usableSnapshot(snap);

// One step: settle the attempt that is out, or start the next task. Every step leaves the record saved.
export function progress(loop) {
  const st = loop.state;
  if (st.state === 'finished') { notify(loop); return {action: 'finished'}; }
  if (st.state === 'blocked') { notify(loop); return {action: 'blocked', blocker: st.blocker}; }
  // A launch that cannot be read is a boundary too: the run goes no further until the planner has looked.
  if (st.state === 'unknown') { notify(loop); return {action: 'unknown', blocker: st.blocker ?? null}; }
  // A live stop written while this run was between attempts is honoured before another worker is launched.
  const stopped = reloadStop(loop);
  if (stopped === 'finished') { notify(loop); return {action: 'finished'}; }
  if (stopped === 'blocked') { notify(loop); return {action: 'blocked', blocker: st.blocker}; }
  const out = st.tasks.find(t => t.state === 'waiting' && !(t.attempts.at(-1)?.settled));
  if (out) return collect(loop, out);
  const next = st.tasks.find(t => t.state === 'pending');
  if (!next) {
    st.state = 'finished'; st.current = null;
    if (loop.save().adopted) return stoppedStep(loop);
    notify(loop);
    return {action: 'finished'};
  }
  return startTask(loop, next);
}

const PROFILE_DEFAULT = 'cheap-executor';
const firstProfile = (loop, rec) => {
  if (loop.policy?.profileFor) { const p = loop.policy.profileFor(rec, 1); return p === undefined ? null : p; }
  return LOOP_PROFILES.includes(rec.profile) ? rec.profile : PROFILE_DEFAULT;
};

function startTask(loop, rec) {
  const st = loop.state;
  if (!st.started) markStarted(loop);
  // The worktree must carry only this run's own work: a pre-existing edit, or one made from outside meanwhile, is a stop, not something to write over.
  if (!rec.retry) {
    let dirty;
    try { dirty = loop.host?.dirty?.(loop) ?? []; } catch (e) { return blockLoop(loop, {kind: 'dirty-workspace', task: rec.n, why: `the worktree cannot be read: ${firstLine(e)}`}); }
    const b = dirtyBlocker({paths: dirty, authorized: st.authorized});
    if (b.blocked) return blockLoop(loop, {kind: 'dirty-workspace', task: rec.n, why: b.why, paths: b.external});
  }
  let snap = null;
  try { snap = snapshotOfHost(loop); } catch (e) { return blockLoop(loop, {kind: 'no-baseline', task: rec.n, why: `the state before the attempt cannot be read: ${firstLine(e)}`}); }
  if (!st.baseline) st.baseline = snap;
  const r = rec.retry ?? {profile: firstProfile(loop, rec), attempt: 1};
  rec.retry = null;
  return dispatch(loop, rec.n, {...r, baseline: snap});
}

// Dispatches one attempt. The record says `launching` before the host is invoked, so an interrupted launch is recovered as unknown, never retried blind.
// The final read of the persisted record, the `launching` write and the bounded host launch are one critical section under the record's lock, the same lock
// `govkit loop stop` and the end of a change take: a stop is either read here, before any worker exists, or written after the launch is recorded. A worker
// wait and a proof are never held by the lock, so a long attempt never blocks a stop.
export function dispatch(loop, n, opts = {}) {
  return locked(loop.store, () => dispatchUnderLock(loop, n, {profile: PROFILE_DEFAULT, attempt: null, failure: null, diff: null, baseline: null, ...opts}));
}

function dispatchUnderLock(loop, n, {profile = PROFILE_DEFAULT, attempt = null, failure = null, diff = null, baseline = null} = {}) {
  const st = loop.state, rec = taskRec(st, n);
  if (!rec) return {ok: false, action: 'skipped', why: `task ${n} is not in this run`};
  if (rec.state === 'passed') return {ok: false, action: 'skipped', why: `task ${n} is already verified`};
  if (['finished', 'blocked'].includes(st.state)) return {ok: false, action: 'skipped', why: `the loop is ${st.state}`};
  // A stop that landed after the last step's read, or while this attempt was decided, is the run's end: no worker is launched into it.
  if (adoptPersistedEnd(loop)) return {ok: true, action: 'blocked', blocker: st.blocker};
  const a = attempt ?? rec.attempts.length + 1;
  const at = {attempt: a, profile, state: 'launching', at: iso(loop.clock()), failure: boundedText(failure, LOOP_TEXT_MAX), diff: boundedText(diff, LOOP_TEXT_MAX),
    baseline: baseline ?? null, hand: null, ref: null, settled: false, verdict: null, signature: null};
  rec.attempts.push(at); rec.state = 'waiting'; rec.hand = null;
  st.current = {task: rec.n, attempt: a, profile};
  st.state = 'launching';
  loop.save();
  let r;
  try { r = loop.host?.launch?.(loop, {task: rec.n, attempt: a, profile, failure: at.failure, diff: at.diff}) ?? {}; }
  catch (e) { r = {ok: false, why: firstLine(e)}; }
  if (r.ok !== true) {
    at.state = r.uncertain ? 'unknown' : 'failed';
    at.why = r.why ?? 'the worker was not started';
    rec.state = 'pending'; st.current = null;
    if (r.uncertain) return blockLoop(loop, {kind: 'launch-unknown', task: rec.n, attempt: a, why: `the worker for task ${rec.n} may have started (${at.why}); look for it before this run goes on`});
    // A start that certainly failed is an attempt that failed: it goes through the same one retry and one escalation as a failed proof, and it is
    // settled on the next step like a return, so the record never claims a worker is out when none was started.
    at.result = {state: 'failed', why: at.why, hand: null};
    rec.state = 'waiting'; st.current = {task: rec.n, attempt: a, profile}; st.state = 'waiting';
    loop.save();
    return {ok: true, action: 'launch-failed', task: rec.n, attempt: a, profile};
  }
  at.hand = r.hand ?? null; at.ref = r.ref ?? null; at.state = 'waiting';
  st.state = 'waiting';
  loop.save();
  return {ok: true, action: 'dispatched', task: rec.n, attempt: a, profile};
}

// The step an adopted end leaves: the same block the run would have written itself, with the one wake a stop already made left alone.
function stoppedStep(loop) {
  notify(loop);
  return {action: loop.state.state, blocker: loop.state.blocker};
}

// Settles the attempt that is out: its boundary, its result, the proof, and what follows.
function collect(loop, rec) {
  const st = loop.state, at = rec.attempts.at(-1);
  let got = at.result;
  if (!got) {
    if (at.state === 'failed') got = {state: 'failed', why: at.why ?? 'the worker failed', hand: at.hand};
    else if (at.state === 'unknown') return blockLoop(loop, {kind: 'launch-unknown', task: rec.n, attempt: at.attempt, why: at.why ?? 'the launch cannot be read'});
    else {
      try { got = loop.host?.result?.(loop, {task: rec.n, attempt: at.attempt, hand: at.hand, ref: at.ref, profile: at.profile}) ?? {state: 'waiting'}; }
      catch (e) { got = {state: 'failed', why: firstLine(e), hand: at.hand}; }
    }
    if (!got || got.state === 'waiting') { st.state = 'waiting'; loop.save(); return {action: 'waiting', task: rec.n, attempt: at.attempt}; }
  }
  at.result = null;
  if (got.hand && !at.hand) at.hand = got.hand;
  // The wait is over: a stop that landed while the worker was out ends the run here, and what came back is not settled into it.
  if (adoptPersistedEnd(loop)) return stoppedStep(loop);
  // A wait that ran out, or a worker that cannot be read, is a stop on the host's own answer, and it is decided before anything is compared with the
  // worktree: a worker still out or in doubt may be writing right now, so its edits must never mask or replace the genuine blocker, and a worker
  // still out is never retried into a second worker.
  if (got.state === 'timeout') { at.state = 'failed'; at.settled = true; return blockLoop(loop, {kind: 'timeout', task: rec.n, attempt: at.attempt, why: `the worker of task ${rec.n} did not come back in the time allowed`}); }
  if (got.state === 'unknown') { at.state = 'unknown'; at.settled = true; return blockLoop(loop, {kind: 'launch-unknown', task: rec.n, attempt: at.attempt, why: got.why ?? 'the worker cannot be read'}); }
  // The boundary next, and only once the worker has returned: what this attempt edited must be the task's own files. A worker that is still out is
  // never stopped mid-turn on the edits it is making, and the check still lands before the proof runs.
  if (got.state === 'returned' && at.baseline && canCompare(loop, at.baseline)) {
    const changed = changedSince(loop, at.baseline);
    if (changed === null) return blockLoop(loop, {kind: 'no-baseline', task: rec.n, attempt: at.attempt, why: 'the worktree cannot be compared with the state before the attempt'});
    const b = writeBoundary({changed, write: rec.write});
    if (!b.ok) { at.state = 'failed'; at.settled = true; return blockLoop(loop, {kind: 'out-of-scope', task: rec.n, attempt: at.attempt, why: b.why, paths: b.outside}); }
    at.changed = changed;
  }
  // A worker that failed to return anything usable is a failed attempt; a return is validated entry by entry.
  const v = got.state === 'failed' ? {verdict: 'failed', why: got.why ?? 'the worker failed to return a result'} : validate(st, rec, got);
  if (v.verdict === 'duplicate') {
    at.state = 'duplicate'; at.settled = true;
    if (rec.state === 'passed') { loop.save(); return {action: 'duplicate', task: rec.n, attempt: at.attempt}; }
    return blockLoop(loop, {kind: 'duplicate-result', task: rec.n, attempt: at.attempt, why: v.why});
  }
  if (v.verdict === 'malformed' || v.verdict === 'mismatch') { at.state = 'failed'; at.settled = true; return blockLoop(loop, {kind: 'bad-result', task: rec.n, attempt: at.attempt, why: v.why}); }
  if (v.verdict === 'blocked') { at.state = 'failed'; at.settled = true; return blockLoop(loop, {kind: 'worker-blocked', task: rec.n, attempt: at.attempt, why: v.why, findings: v.text ?? null}); }
  if (v.verdict === 'failed') return failAttempt(loop, rec, at, {verdict: 'failed', output: v.why ?? null, hand: got.hand ?? at.hand});
  // The task's own proof runs in code: only it, and never the worker's own claim, settles the task.
  let proof;
  try { proof = loop.policy?.proof?.(loop, rec, got) ?? {ok: false, verdict: 'failed', boundedOutput: 'this policy runs no proof'}; }
  catch (e) { proof = {ok: false, verdict: 'failed', boundedOutput: `the proof could not run: ${firstLine(e)}`}; }
  at.proof = {ok: proof.ok === true, verdict: proof.verdict ?? (proof.ok ? 'passed' : 'failed'), command: proof.command ?? null, output: boundedText(proof.boundedOutput, LOOP_TEXT_MAX)};
  // The proof is over: a stop that landed while it ran ends the run here, and the attempt is neither filed nor accepted into it.
  if (adoptPersistedEnd(loop)) return stoppedStep(loop);
  if (proof.ok === true) return accept(loop, rec, {got, changed: at.changed ?? [], proof});
  return failAttempt(loop, rec, at, {verdict: proof.verdict === 'timed out' ? 'timed out' : 'failed', output: proof.boundedOutput ?? null, hand: got.hand ?? at.hand, proof});
}

// What a passing attempt leaves authorized: the paths its own baseline — or, when it had none, the run's baseline — shows it changed, kept inside the
// task's pinned Write list. The comparison is taken again here, after the proof has run, so an edit made after the collect-time comparison is still the
// run's own work. An attempt with no usable baseline at all, such as one reconciled from a restart, is taken to have written its Write paths, so the
// task after it is never stopped by this run's own uncommitted edits.
const withinWrite = (rec, p) => pathIn(p, rec.write);
function ownedPaths(loop, rec, at, changed = []) {
  const out = new Set((changed ?? []).filter(p => withinWrite(rec, p)));
  const snap = [at?.baseline, loop.state.baseline].find(s => s && canCompare(loop, s)) ?? null;
  // No baseline to compare with (a run recovered from a restart): only the paths the worktree itself shows as changed are taken as this task's own
  // work, so a Write path nothing wrote is never authorized unseen.
  if (!snap) {
    let dirty = [];
    try { dirty = loop.host?.dirty?.(loop) ?? []; } catch { dirty = []; }
    for (const p of dirty) if (withinWrite(rec, p)) out.add(p);
    return [...out];
  }
  for (const p of changedSince(loop, snap) ?? []) if (withinWrite(rec, p)) out.add(p);
  return [...out];
}

function accept(loop, rec, {got, changed = [], proof = null}) {
  const st = loop.state, at = rec.attempts.at(-1);
  let filed = {ok: true, skipped: true};
  try { filed = loop.policy?.file?.(loop, rec, got) ?? filed; } catch (e) { filed = {ok: false, why: firstLine(e)}; }
  if (filed.ok !== true) { at.settled = true; return blockLoop(loop, {kind: 'filing-failed', task: rec.n, attempt: at.attempt, why: filed.why ?? 'the evidence could not be filed'}); }
  at.state = 'passed'; at.settled = true; at.verdict = 'passed';
  if (got?.hand) at.hand = got.hand;
  rec.state = 'passed'; rec.hand = at.hand;
  if (got?.hand) st.seen = [...new Set([...st.seen, got.hand])];
  st.authorized = [...new Set([...st.authorized, ...ownedPaths(loop, rec, at, changed)])];
  st.current = null;
  st.state = st.tasks.every(t => t.state === 'passed') ? 'finished' : 'running';
  // A stop written after the post-proof read but before this final save is the run's end: it is never replaced by the pass this step proposed.
  if (loop.save().adopted) return stoppedStep(loop);
  return {action: 'accepted', task: rec.n, attempt: at.attempt, profile: at.profile, proof};
}

function failAttempt(loop, rec, at, {verdict = 'failed', output = null, hand = null, proof = null}) {
  const st = loop.state;
  at.state = 'failed'; at.settled = true; at.verdict = verdict;
  at.signature = failureSignature(output);
  at.hand = hand ?? at.hand;
  const history = rec.attempts.map(a => ({profile: a.profile, verdict: a.verdict ?? 'failed', signature: a.signature ?? null}));
  const d = decideAttempt({attempts: history, verdict, signature: at.signature, retries: loop.policy?.retries ?? 1,
    escalate: loop.policy?.escalate === false ? null : (loop.policy?.escalate ?? escalateProfile)});
  if (d.action === 'accept') return accept(loop, rec, {got: {hand: at.hand}, changed: at.changed ?? []});
  if (d.action === 'stop') return blockLoop(loop, {task: rec.n, attempt: at.attempt, ...d.blocker, why: `${d.blocker.why}${output ? `: ${firstLine(output)}` : ''}`});
  let diff = null;
  try { diff = loop.host?.diff?.(loop) ?? null; } catch { /* the failure is still told */ }
  rec.state = 'pending';
  rec.retry = {profile: d.profile ?? at.profile, attempt: at.attempt + 1, failure: boundedText(output, LOOP_TEXT_MAX), diff: boundedText(diff, LOOP_TEXT_MAX)};
  st.current = null; st.state = 'running';
  if (loop.save().adopted) return stoppedStep(loop);
  return {action: d.action, task: rec.n, attempt: at.attempt, next: rec.retry};
}

// The next step for a task a recovered failure left pending: the same one retry and one escalation it would have had in a live run, or a stop.
function resumeFailure(loop, rec) {
  const at = rec.attempts.at(-1);
  if (!at || at.state !== 'failed' || rec.retry) return null;
  const history = rec.attempts.map(a => ({profile: a.profile, verdict: a.verdict ?? 'failed', signature: a.signature ?? null}));
  const d = decideAttempt({attempts: history, verdict: at.verdict ?? 'failed', signature: at.signature ?? null, retries: loop.policy?.retries ?? 1,
    escalate: loop.policy?.escalate === false ? null : (loop.policy?.escalate ?? escalateProfile)});
  if (d.action === 'stop' || d.action === 'accept') return blockLoop(loop, {task: rec.n, attempt: at.attempt, ...(d.blocker ?? {kind: 'escalated-failure', why: 'the recovered failure stands'})});
  rec.retry = {profile: d.profile ?? at.profile, attempt: at.attempt + 1, failure: boundedText(at.why, LOOP_TEXT_MAX), diff: null};
  return d;
}

// ---- recovery after a restart
// Reconciles the saved record with the hand-overs on disk: a filed pass stays a pass and is never repeated, a returned result is settled by the
// proof next, a failed hand counts as a failed attempt, a hand still out is waited for, and an attempt with no hand to match is unknown. A failure
// is never read as a pass, and a duplicate result never settles anything twice.
export function recover(loop, hands = []) {
  const st = loop.state;
  const report = {passed: [], returned: [], failed: [], out: [], kept: [], unknown: []};
  const mine = (hands ?? []).filter(h => h && (h.owner === LOOP_OWNER || isLoopHand(h)) && h.loop?.run === st.run && h.loop?.task !== undefined);
  const order = (h) => [Number(h.loop.attempt) || 0, String(h.started ?? '')];
  mine.sort((a, b) => { const [aa, as] = order(a), [bb, bs] = order(b); return aa - bb || (as < bs ? -1 : as > bs ? 1 : 0); });
  for (const h of mine) {
    const rec = taskRec(st, h.loop.task);
    if (!rec) continue;
    // Verified work is never repeated: a task already passed (or a filed hand for it) stays passed.
    if (rec.state === 'passed' || h.filed === true || h.state === 'filed') {
      rec.state = 'passed'; report.passed.push(rec.n);
      // Verified work is never repeated, and the edits that earned the pass are the run's own from here on: the task after it is not stopped by them.
      st.authorized = [...new Set([...(st.authorized ?? []), ...ownedPaths(loop, rec, rec.attempts.at(-1))])];
      // A filed pass whose worker was left open — an interrupted or refused close at filing, or a host without close — is finished here through the same
      // close path the filing uses; the evidence that earned the pass is never filed again.
      if (h.filed === true || h.state === 'filed') {
        const closed = closeLoopWorker({launcher: loop.policy?.launcher ?? null, file: h.file ?? null, h});
        if (closed.line) (report.closed ??= []).push(closed.line);
      }
      continue;
    }
    const a = Number(h.loop.attempt) || rec.attempts.length + 1;
    const at = rec.attempts.find(x => x.attempt === a) ?? (rec.attempts.push({attempt: a, profile: h.loop.profile ?? null, at: h.started ?? iso(loop.clock()), failure: null, diff: null, baseline: null, hand: null, ref: null, settled: false, verdict: null, signature: null}), rec.attempts.at(-1));
    at.profile = h.loop.profile ?? at.profile;
    if (h.state === 'returned' && h.awaitingFiling === true) {
      at.hand = h.id; at.state = 'returned'; at.settled = false;
      at.result = {state: 'returned', hand: h.id, run: h.loop.run, task: rec.n, text: h.result?.text ?? null, why: h.why ?? null};
      rec.state = 'waiting'; st.state = 'waiting'; st.current = {task: rec.n, attempt: a, profile: at.profile};
      report.returned.push(rec.n);
    } else if (h.state === 'failed') {
      at.state = 'failed'; at.settled = true; at.verdict = 'failed'; at.hand = h.id;
      at.signature = failureSignature(h.why); at.why = h.why ?? null;
      rec.state = 'pending'; report.failed.push(rec.n);
    } else if (h.state === 'running' || h.state === 'launching') {
      at.hand = h.id; at.ref = h.ref ?? null; at.state = 'waiting'; at.settled = false;
      rec.state = 'waiting'; st.state = 'waiting'; st.current = {task: rec.n, attempt: a, profile: at.profile};
      report.out.push(rec.n);
    } else if (h.state === 'unknown') {
      at.state = 'unknown'; at.settled = true; rec.state = 'pending';
      st.state = 'unknown'; report.unknown.push(h.id);
    }
  }
  // A run whose host was started but which never wrote its marker never entered: it is unknown, and the planner settles it rather than a second
  // loop being started over it. A record with no host was never started, so it is simply a run not begun yet.
  if (!st.started && st.host?.kind && ['launching', 'unknown'].includes(st.state)) {
    st.state = 'unknown';
    st.blocker = {kind: 'launch-unknown', why: 'the loop was recorded as launching but never wrote its started marker, so its terminal cannot be trusted; start it again only after looking for it', at: iso(loop.clock())};
    loop.save();
    return {action: 'unknown', ...report};
  }
  // A recovered failure takes the step it would have taken in a live run: retry, escalate, or stop.
  for (const rec of st.tasks) if (rec.state === 'pending') { const d = resumeFailure(loop, rec); if (d?.action === 'stop') return d; }
  // An attempt that was out with no hand to match cannot be read: it stops the run instead of being retried blind.
  const orphan = st.tasks.find(t => t.state === 'waiting' && !t.attempts.at(-1)?.hand && !t.attempts.at(-1)?.settled);
  if (orphan) return blockLoop(loop, {kind: 'launch-unknown', task: orphan.n, attempt: orphan.attempts.at(-1)?.attempt, why: `the worker of task ${orphan.n} was launched but no hand records it, so whether it ran cannot be known`});
  if (st.state === 'unknown') { st.blocker = st.blocker ?? {kind: 'launch-unknown', why: 'a launch cannot be read', at: iso(loop.clock())}; st.state = 'blocked'; }
  if (!['finished', 'blocked'].includes(st.state)) st.state = st.tasks.some(t => t.state === 'waiting') ? 'waiting' : st.tasks.every(t => t.state === 'passed') ? 'finished' : 'running';
  loop.save();
  if (st.state === 'finished' || st.state === 'blocked') notify(loop);
  return {action: st.state, ...report};
}

// A run of steps until a boundary: every pass, retry and escalation inside it wakes nobody; finishing or stopping wakes the planner once.
export function runLoop(loop, {log = null, maxSteps = 10000} = {}) {
  const lines = [], say = l => { if (!l) return; lines.push(l); if (log) log(l); };
  if (!loop.state.started) say(markStarted(loop));
  say(`loop ${loop.run} for ${loop.plan}: ${loop.state.tasks.length} task${loop.state.tasks.length === 1 ? '' : 's'}, ${loop.mode}`);
  for (let i = 0; i < maxSteps; i++) {
    const r = progress(loop);
    if (r.action === 'waiting') { loop.host?.sleep?.(1000); continue; }
    if (r.action === 'dispatched') say(`task ${r.task}: attempt ${r.attempt} started on the ${r.profile} profile`);
    else if (r.action === 'accepted') say(`task ${r.task}: passed on attempt ${r.attempt}, evidence filed`);
    else if (r.action === 'retry') say(`task ${r.task}: failed; retrying once on the ${r.next?.profile} profile`);
    else if (r.action === 'escalate') say(`task ${r.task}: failed again; escalating to the ${r.next?.profile} profile`);
    else if (r.action === 'finished') { say(`finished: ${loop.state.tasks.filter(t => t.state === 'passed').length} task(s) passed`); break; }
    else if (r.action === 'blocked') { say(`blocked (${r.blocker?.kind}): ${r.blocker?.why}`); break; }
    else if (r.action === 'unknown') { say(`unknown: ${r.blocker?.why ?? 'a launch cannot be read'}; the planner settles it`); break; }
  }
  return {state: loop.state.state, lines};
}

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
// The tasks an execution run may take: the eligible prefix of that pending work, never the full plan's prefix. A delivered ineligible task before the
// reopened one is no obstacle, while an outstanding ineligible task still stops the queue there, so the loop never runs past work the planner does itself.
const eligiblePrefix = pending => {
  const out = [];
  for (const t of pending ?? []) {
    if (!t.mechanical?.eligible) break;
    const a = assignmentOf(t, {actions: t.actions});
    out.push({n: t.n, write: a.write, read: a.read, profile: t.profile?.name ?? null});
  }
  return out;
};
export const loopTasks = (repo, name) => eligiblePrefix(pendingQueue(repo, name));
// What a start or `next` recommends the loop: only work whose every remaining task is eligible. A later task the planner does itself is gathered by the
// direct hand, not by the mechanical loop, so a mixed plan keeps its approved shape.
export const loopQueue = (repo, name) => {
  const pending = pendingQueue(repo, name);
  return pending.length && pending.every(t => t.mechanical?.eligible) ? eligiblePrefix(pending) : [];
};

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

// ---- the read-only example policy: an evidence check that runs nothing and escalates nothing
// The same engine carries work that is not execution: it takes the units a caller names, reads each returned evidence entry, and stops there. It
// runs no command as a proof, sets no execution timeout and never escalates, so the one contract is shown on two different kinds of work.
export const READ_ONLY_PROFILES = ['cheap-executor', 'executor'];
export function readOnlyPolicy({tasks = [], file = null, notify = null, notifyText: text = null} = {}) {
  return {
    mode: 'read-only',
    tasks: () => tasks.map(t => (typeof t === 'object' && t ? {...t} : {n: t})),
    profileFor: () => null,
    retries: 0,
    escalate: false,
    limits: {wait: null, proof: null},
    proof: () => ({ok: true, verdict: 'observation', boundedOutput: '', command: null}),
    file: file ?? (() => ({ok: true, skipped: true, why: 'a read-only check files nothing'})),
    notify: notify ?? (() => ({ok: true})),
    notifyText: text ?? notifyText,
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
