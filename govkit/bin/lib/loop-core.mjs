// Pure loop state, decisions and composition from loop.mjs. No I/O imports.
import {join} from 'node:path';
import {HAND} from './paths.mjs';
import {parseLedger} from './records-core.mjs';
import {hv, firstLine} from './target-core.mjs';
import {assignmentOf, pathIn} from './plan.mjs';
import {usableSnapshot, draftOutcomes} from './deliver-core.mjs';
import {escalateProfile} from './models-core.mjs';
import {isLoopHand, parseExtraFiles} from './hand-core.mjs';
import {protectedSurfaceTouched} from './gates-core.mjs';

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

// ---- the state
export function emptyLoop({plan, run, mode = 'execution', tasks = [], plannerSession = null, authorized = [], now = Date.now()}) {
  const at = iso(now);
  return {
    version: LOOP_VERSION, plan, run, mode, state: 'launching', started: false, createdAt: at, updatedAt: at,
    // The planner session that started the run: a loop hosted in a terminal or a detached process has no session of its own to name, so the record
    // carries the one to wake (executionPolicy().notify reads it).
    plannerSession,
    tasks: (tasks ?? []).map(t => typeof t === 'object' && t ? t : {n: t}).map(t => ({n: t.n, write: [...(t.write ?? [])], read: [...(t.read ?? [])],
      profile: t.profile ?? null, verify: t.verify ?? null, state: 'pending', attempts: [], hand: null, retry: null})),
    current: null, pause: null, authorized: [...(authorized ?? [])], baseline: null, seen: [], notified: false, notify: null, blocker: null,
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
  const st = store ?? memoryStore();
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
export {pathIn};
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
  const extras = (entries ?? []).filter(e => done.has(Number(hv(e, 'task')))).flatMap(e => parseExtraFiles(e.body ?? '').filter(x => x.reason).map(x => x.path));
  const allowed = [...write, ...extras];
  return [...new Set((dirty ?? []).filter(p => pathIn(p, allowed)))];
}
// Pure decision for outside-Write paths on a loop hand: trusted protection checks always run first.
export function evaluateLoopOutside({outside = [], statuses = {}, declared = [], write = [], pendingTasks = [], gatesConfig = null, capabilityDeltas = [], proof = null, preExistingDirt = false, concurrentDirt = false, unsafe = null, head = null, terms = null, diffHash = null} = {}) {
  const hardStop = (kind, why, paths = outside) => ({action: 'blocked', kind, why, paths, rollback: false});
  if (unsafe) return hardStop('unsafe-target', unsafe);
  if (!(write ?? []).length) return hardStop('write-none', 'Write: none forbids any outside-Write edit');
  if (preExistingDirt) return hardStop('pre-existing-dirt', 'pre-existing dirt detected alongside outside-Write edit');
  if (concurrentDirt) return hardStop('concurrent-dirt', 'concurrent dirt detected alongside outside-Write edit');
  if (gatesConfig) {
    const prot = protectedSurfaceTouched(outside, capabilityDeltas, gatesConfig);
    if (prot.protected) return hardStop('protected-surface', `protected surface touched: ${prot.reasons.join('; ')}`, prot.matchedPaths.length ? prot.matchedPaths : outside);
  }
  const uncertain = outside.filter(p => statuses?.[p] === 'unknown' || statuses?.[p] === 'uncertain');
  if (uncertain.length) return hardStop('status-uncertain', `staged/unstaged status uncertain for: ${uncertain.join(', ')}`, uncertain);

  const declMap = new Map((declared ?? []).filter(x => x?.path && x?.reason && String(x.reason).trim()).map(x => [x.path, String(x.reason).trim()]));
  const undeclared = outside.filter(p => !declMap.has(p));
  if (undeclared.length) {
    return {action: 'pause', kind: 'write-scope-miss', why: `undeclared outside-Write path(s): ${undeclared.join(', ')}`, paths: undeclared, head, terms, diffHash, rollback: false};
  }
  const pendingPaths = (pendingTasks ?? []).flatMap(t => [...(t.write ?? []), ...(t.read ?? [])]);
  const overlapping = outside.filter(p => pendingPaths.length && pathIn(p, pendingPaths));
  if (overlapping.length) {
    return {action: 'pause', kind: 'write-scope-miss', why: `outside-Write path(s) overlap with pending task Write/Read: ${overlapping.join(', ')}`, paths: overlapping, head, terms, diffHash, rollback: false};
  }
  const verifiedSet = Array.isArray(proof?.verifiedPaths) ? proof.verifiedPaths : (Array.isArray(proof?.coveredPaths) ? proof.coveredPaths : null);
  if (!proof || proof.ok !== true || !verifiedSet) {
    return {action: 'pause', kind: 'write-scope-miss', why: `outside-Write path(s) lack positive Proof coverage: ${outside.join(', ')}`, paths: outside, head, terms, diffHash, rollback: false};
  }
  const uncovered = outside.filter(p => !verifiedSet.includes(p));
  if (uncovered.length) {
    return {action: 'pause', kind: 'write-scope-miss', why: `outside-Write path(s) were named but not positively verified by Proof: ${uncovered.join(', ')}`, paths: uncovered, head, terms, diffHash, rollback: false};
  }
  return {action: 'auto-continue', acceptedExtraFiles: outside.map(p => ({path: p, reason: declMap.get(p)}))};
}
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
export function decideAttempt({attempts = [], verdict = 'failed', signature = null, retries = 1, escalate = escalateProfile, transient = false} = {}) {
  if (verdict === 'passed') return {action: 'accept'};
  if (verdict === 'timed out') return {action: 'stop', blocker: {kind: 'timeout', why: 'the proof did not finish in the time allowed'}};
  if (verdict === 'no-return' && !transient) return {action: 'stop', blocker: {kind: 'no-return', why: 'the worker ended without a usable result on an unchanged assignment; re-slice the task'}};
  const last = attempts.at(-1) ?? null, prev = attempts.at(-2) ?? null, tried = attempts.filter(a => a.verdict === 'failed' && a.profile === last?.profile).length;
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
export {notifyText};
export function blockLoop(loop, blocker) {
  const st = loop.state, rec = blocker?.task === undefined ? null : taskRec(st, blocker.task);
  st.state = 'blocked'; st.pause = null;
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
    const y = loop.policy?.yield?.();
    if (y) return blockLoop(loop, y);
    const refreshed = loop.policy?.refreshCompletedProofs?.(loop);
    if (refreshed && refreshed.ok === false) {
      return blockLoop(loop, {kind: 'proof-refresh-failed', task: refreshed.failedTask ?? null, why: refreshed.finding ?? 'a completed task proof failed on refresh', refreshed, reopened: false});
    }
    st.state = 'finished'; st.current = null;
    if (loop.save().adopted) return stoppedStep(loop);
    notify(loop);
    return {action: 'finished'};
  }
  return startTask(loop, next);
}

const firstProfile = (loop, rec) => {
  if (loop.policy?.profileFor) { const p = loop.policy.profileFor(rec, 1); return p === undefined ? null : p; }
  return rec.profile ?? null;
};
// The policy sets the retry ceiling and escalation step, either as a number/function and function/false, or as a fixed cap for every attempt.
const retryLimit = (loop, rec, profile) => {
  const r = loop.policy?.retries;
  return typeof r === 'function' ? (r.length >= 2 ? r(rec, profile) : r(profile)) : (r ?? 1);
};
const escalateFor = (loop, rec) => {
  const e = loop.policy?.escalate;
  if (e === false || e === null) return null;
  return typeof e !== 'function' ? escalateProfile : profile => (e.length >= 2 ? e(rec, profile) : e(profile));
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
  return locked(loop.store, () => dispatchUnderLock(loop, n, {profile: null, attempt: null, failure: null, diff: null, baseline: null, ...opts}));
}

function dispatchUnderLock(loop, n, {profile = null, attempt = null, failure = null, diff = null, baseline = null} = {}) {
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

// The I/O shell checks the hand's terminal state again before closing it.
function closeTerminal(loop, hand) {
  if (!hand) return;
  try { loop.policy?.closeTerminal?.(loop, hand); } catch { /* recovery can retry */ }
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
    if (!got || got.state === 'waiting') {
      const prior = st.pause;
      st.pause = got?.paused === true ? {why: boundedText(got.why || 'the worker is waiting for a permission answer', LOOP_TEXT_MAX), task: rec.n, attempt: at.attempt} : null;
      st.state = 'waiting';
      if (loop.save().adopted) return stoppedStep(loop);
      return {action: 'waiting', task: rec.n, attempt: at.attempt, pause: st.pause, pauseChanged: JSON.stringify(prior ?? null) !== JSON.stringify(st.pause)};
    }
  }
  st.pause = null;
  at.result = null;
  if (got.hand && !at.hand) at.hand = got.hand;
  // The wait is over: a stop that landed while the worker was out ends the run here, and what came back is not settled into it.
  if (adoptPersistedEnd(loop)) return stoppedStep(loop);
  // A wait that ran out, or a worker that cannot be read, is a stop on the host's own answer, and it is decided before anything is compared with the
  // worktree: a worker still out or in doubt may be writing right now, so its edits must never mask or replace the genuine blocker, and a worker
  // still out is never retried into a second worker.
  if (got.state === 'timeout') { at.state = 'failed'; at.settled = true; return blockLoop(loop, {kind: 'timeout', task: rec.n, attempt: at.attempt, why: `the worker of task ${rec.n} did not come back in the time allowed`}); }
  if (got.state === 'unknown') { at.state = 'unknown'; at.settled = true; return blockLoop(loop, {kind: 'launch-unknown', task: rec.n, attempt: at.attempt, why: got.why ?? 'the worker cannot be read'}); }
  // Only returned or failed host outcomes are terminal; never close an unreadable worker.
  const close = () => { if (got.state === 'returned' || got.state === 'failed') closeTerminal(loop, at.hand); };
  const stop = blocker => { close(); return blockLoop(loop, blocker); };
  // The boundary next, and only once the worker has returned: what this attempt edited must be the task's own files. A worker that is still out is
  // never stopped mid-turn on the edits it is making, and the check still lands before the proof runs.
  if (got.state === 'returned' && ![at.baseline, rec.attempts?.[0]?.baseline, st.baseline].some(s => s && canCompare(loop, s)))
    return stop({kind: 'no-baseline', task: rec.n, attempt: at.attempt, why: 'no usable baseline remains for the returned work'});
  if (got.state === 'returned' && at.baseline && canCompare(loop, at.baseline)) {
    const changed = changedSince(loop, at.baseline);
    if (changed === null) return stop({kind: 'no-baseline', task: rec.n, attempt: at.attempt, why: 'the worktree cannot be compared with the state before the attempt'});
    const b = writeBoundary({changed, write: rec.write});
    if (!b.ok) {
      if (got.loopOutside && loop.policy?.gatesConfig) {
        const pre = evaluateLoopOutside({
          ...got.loopOutside,
          outside: b.outside,
          write: rec.write,
          pendingTasks: st.tasks.filter(t => t.state === 'pending' && t.n !== rec.n),
          gatesConfig: loop.policy.gatesConfig,
          proof: {ok: false},
        });
        if (pre.action === 'blocked') { at.state = 'failed'; at.settled = true; return stop({kind: pre.kind, task: rec.n, attempt: at.attempt, why: pre.why, paths: pre.paths}); }
        at.changed = changed;
      } else {
        at.state = 'failed'; at.settled = true; return stop({kind: 'out-of-scope', task: rec.n, attempt: at.attempt, why: b.why, paths: b.outside});
      }
    } else {
      at.changed = changed;
    }
  }
  // A worker that failed to return anything usable is a failed attempt (retried only if transient; otherwise stopped for re-slicing); a return is validated entry by entry.
  const v = got.state === 'failed' ? {verdict: got.transient ? 'failed' : 'no-return', transient: got.transient === true, why: got.why ?? 'the worker failed to return a result'} : validate(st, rec, got);
  if (v.verdict === 'duplicate') {
    close();
    at.state = 'duplicate'; at.settled = true;
    if (rec.state === 'passed') { loop.save(); return {action: 'duplicate', task: rec.n, attempt: at.attempt}; }
    return stop({kind: 'duplicate-result', task: rec.n, attempt: at.attempt, why: v.why});
  }
  if (v.verdict === 'malformed' || v.verdict === 'mismatch') { at.state = 'failed'; at.settled = true; return stop({kind: 'bad-result', task: rec.n, attempt: at.attempt, why: v.why}); }
  if (v.verdict === 'blocked') { at.state = 'failed'; at.settled = true; return stop({kind: 'worker-blocked', task: rec.n, attempt: at.attempt, why: v.why, findings: v.text ?? null}); }
  if (v.verdict === 'failed' || v.verdict === 'no-return') { close(); return failAttempt(loop, rec, at, {verdict: v.verdict, transient: v.transient === true, output: v.why ?? null, hand: got.hand ?? at.hand}); }
  // The task's own proof runs in code: only it, and never the worker's own claim, settles the task.
  let proof;
  try { proof = loop.policy?.proof?.(loop, rec, got) ?? {ok: false, verdict: 'failed', boundedOutput: 'this policy runs no proof'}; }
  catch (e) { proof = {ok: false, verdict: 'failed', boundedOutput: `the proof could not run: ${firstLine(e)}`}; }
  at.proof = {ok: proof.ok === true, verdict: proof.verdict ?? (proof.ok ? 'passed' : 'failed'), command: proof.command ?? null, output: boundedText(proof.boundedOutput, LOOP_TEXT_MAX)};
  // The proof is over: a stop that landed while it ran ends the run here, and the attempt is neither filed nor accepted into it.
  if (adoptPersistedEnd(loop)) return stoppedStep(loop);
  if (proof.ok === true) return accept(loop, rec, {got, changed: at.changed ?? [], proof});
  close();
  return failAttempt(loop, rec, at, {verdict: proof.verdict === 'timed out' ? 'timed out' : 'failed', output: proof.boundedOutput ?? null, hand: got.hand ?? at.hand, proof});
}

// Attribute a passing task's changes from its earliest usable baseline. A durably filed recovery without one uses only observed dirty paths.
const withinWrite = (rec, p) => pathIn(p, rec.write);
function ownedPaths(loop, rec, at, changed = []) {
  const out = new Set((changed ?? []).filter(p => withinWrite(rec, p)));
  const snap = [rec.attempts?.[0]?.baseline, loop.state.baseline, at?.baseline].find(s => s && canCompare(loop, s)) ?? null;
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
  const stop = blocker => { closeTerminal(loop, got?.hand ?? at.hand); return blockLoop(loop, blocker); };
  // Complete post-proof diff & protection scan BEFORE filing: reject any new protected or undeclared proof-time drift.
  const snap = at?.baseline && canCompare(loop, at.baseline) ? at.baseline : null;
  const postChanged = snap ? (changedSince(loop, snap) ?? null) : changed;
  if (postChanged === null) return stop({kind: 'no-baseline', task: rec.n, attempt: at.attempt, why: 'the post-proof worktree cannot be compared with the baseline'});
  const outsidePost = writeBoundary({changed: postChanged, write: rec.write}).outside;
  let acceptedExtraFiles = [];
  if (outsidePost.length) {
    if (loop.policy?.gatesConfig) {
      const ev = evaluateLoopOutside({
        ...(got?.loopOutside ?? {}),
        outside: outsidePost,
        write: rec.write,
        pendingTasks: st.tasks.filter(t => t.state === 'pending' && t.n !== rec.n),
        gatesConfig: loop.policy.gatesConfig,
        proof,
      });
      if (ev.action === 'blocked') { at.settled = true; return stop({kind: ev.kind, task: rec.n, attempt: at.attempt, why: ev.why, paths: ev.paths}); }
      if (ev.action === 'pause') { at.settled = true; return stop({kind: ev.kind, task: rec.n, attempt: at.attempt, why: ev.why, paths: ev.paths, head: ev.head, terms: ev.terms, diffHash: ev.diffHash}); }
      acceptedExtraFiles = ev.acceptedExtraFiles ?? [];
    } else {
      at.settled = true;
      return stop({kind: 'out-of-scope', task: rec.n, attempt: at.attempt, why: `post-proof drift outside Write list: ${outsidePost.join(', ')}`, paths: outsidePost});
    }
  }
  // Warnings about limits never hold the task back: a policy that cannot say them says none.
  let warnings = [];
  try { warnings = (loop.policy?.postProofWarnings?.(loop, rec, {changed: postChanged, proof}) ?? []).filter(Boolean); } catch { warnings = []; }
  let filed = {ok: true, skipped: true};
  try { filed = loop.policy?.file?.(loop, rec, got, {acceptedExtraFiles}) ?? filed; } catch (e) { filed = {ok: false, why: firstLine(e)}; }
  if (filed.ok !== true) { at.settled = true; return stop({kind: 'filing-failed', task: rec.n, attempt: at.attempt, why: filed.why ?? 'the evidence could not be filed'}); }
  at.state = 'passed'; at.settled = true; at.verdict = 'passed';
  if (got?.hand) at.hand = got.hand;
  if (acceptedExtraFiles.length) at.acceptedExtraFiles = acceptedExtraFiles;
  if (warnings.length) at.warnings = warnings;
  rec.state = 'passed'; rec.hand = at.hand;
  if (got?.hand) st.seen = [...new Set([...st.seen, got.hand])];
  const extraPaths = acceptedExtraFiles.map(x => x.path);
  st.authorized = [...new Set([...st.authorized, ...ownedPaths(loop, rec, at, postChanged), ...extraPaths])];
  st.current = null;
  if (st.tasks.every(t => t.state === 'passed')) {
    const y = loop.policy?.yield?.();
    if (y) return blockLoop(loop, y);
    const refreshed = loop.policy?.refreshCompletedProofs?.(loop);
    if (refreshed && refreshed.ok === false) {
      return blockLoop(loop, {kind: 'proof-refresh-failed', task: refreshed.failedTask, why: refreshed.finding, refreshed, reopened: false});
    }
    st.state = 'finished';
  } else st.state = 'running';
  // A stop written after the post-proof read but before this final save is the run's end: it is never replaced by the pass this step proposed.
  if (loop.save().adopted) return stoppedStep(loop);
  return {action: 'accepted', task: rec.n, attempt: at.attempt, profile: at.profile, proof, warnings};
}

function failAttempt(loop, rec, at, {verdict = 'failed', transient = false, output = null, hand = null, proof = null}) {
  const st = loop.state;
  at.state = 'failed'; at.settled = true; at.verdict = verdict;
  at.signature = failureSignature(output);
  at.hand = hand ?? at.hand;
  const history = rec.attempts.map(a => ({profile: a.profile, verdict: a.verdict ?? 'failed', signature: a.signature ?? null}));
  const d = decideAttempt({attempts: history, verdict, signature: at.signature, retries: retryLimit(loop, rec, at.profile), escalate: escalateFor(loop, rec), transient});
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
  const d = decideAttempt({attempts: history, verdict: at.verdict ?? 'failed', signature: at.signature ?? null, retries: retryLimit(loop, rec, at.profile), escalate: escalateFor(loop, rec)});
  if (d.action === 'stop' || d.action === 'accept') return blockLoop(loop, {task: rec.n, attempt: at.attempt, ...(d.blocker ?? {kind: 'escalated-failure', why: 'the recovered failure stands'})});
  rec.retry = {profile: d.profile ?? at.profile, attempt: at.attempt + 1, failure: boundedText(at.why, LOOP_TEXT_MAX), diff: null};
  return d;
}

// ---- recovery after a restart
// Reconciles the saved record with the hand-overs on disk: a filed pass stays a pass and is never repeated, a returned result is settled by the
// proof next, a failed hand counts as a failed attempt, a hand still out is waited for, and an attempt with no hand to match is unknown. A failure
// is never read as a pass, and a duplicate result never settles anything twice.
export function recoverLoop(loop, hands = [], closeWorker = () => ({})) {
  const st = loop.state;
  const report = {passed: [], returned: [], failed: [], out: [], kept: [], unknown: []};
  const mine = (hands ?? []).filter(h => h && isLoopHand(h) && h.loop?.run === st.run && h.loop?.task !== undefined);
  const order = (h) => [Number(h.loop.attempt) || 0, String(h.started ?? '')];
  mine.sort((a, b) => { const [aa, as] = order(a), [bb, bs] = order(b); return aa - bb || (as < bs ? -1 : as > bs ? 1 : 0); });
  for (const h of mine) {
    const rec = taskRec(st, h.loop.task);
    if (!rec) continue;
    const previous = rec.attempts.find(x => x.attempt === Number(h.loop.attempt));
    if (!h.filed && (h.state === 'failed' || (h.state === 'returned' && previous?.settled === true))) closeTerminal(loop, h.id);
    // Verified work is never repeated: a task already passed (or a filed hand for it) stays passed.
    if (rec.state === 'passed' || h.filed === true || h.state === 'filed') {
      rec.state = 'passed'; report.passed.push(rec.n);
      // Verified work is never repeated, and the edits that earned the pass are the run's own from here on: the task after it is not stopped by them.
      st.authorized = [...new Set([...(st.authorized ?? []), ...ownedPaths(loop, rec, rec.attempts.at(-1))])];
      // A filed pass whose worker was left open — an interrupted or refused close at filing, or a host without close — is finished here through the same
      // close path the filing uses; the evidence that earned the pass is never filed again.
      if (h.filed === true || h.state === 'filed') {
        const closed = closeWorker({style: 'worker', launcher: loop.policy?.launcher ?? null, file: h.file ?? null, h});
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
    if (r.action === 'waiting') { if (r.pauseChanged) say(r.pause ? `task ${r.task}: paused: ${r.pause.why}` : `task ${r.task}: resumed waiting`); loop.host?.sleep?.(1000); continue; }
    if (r.action === 'dispatched') say(`task ${r.task}: attempt ${r.attempt} started on the ${r.profile} profile`);
    else if (r.action === 'accepted') { say(`task ${r.task}: passed on attempt ${r.attempt}, evidence filed`); for (const w of r.warnings ?? []) say(w); }
    else if (r.action === 'retry') say(`task ${r.task}: failed; retrying once on the ${r.next?.profile} profile`);
    else if (r.action === 'escalate') say(`task ${r.task}: failed; escalating to the ${r.next?.profile} profile`);
    else if (r.action === 'finished') { say(`finished: ${loop.state.tasks.filter(t => t.state === 'passed').length} task(s) passed`); break; }
    else if (r.action === 'blocked') { say(`blocked (${r.blocker?.kind}): ${r.blocker?.why}`); break; }
    else if (r.action === 'unknown') { say(`unknown: ${r.blocker?.why ?? 'a launch cannot be read'}; the planner settles it`); break; }
  }
  return {state: loop.state.state, lines};
}
