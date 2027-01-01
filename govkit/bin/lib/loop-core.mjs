// Pure loop state machine and decisions. No I/O imports.
import {join} from 'node:path';
import {HAND} from './paths.mjs';
import {parseLedger} from './records-core.mjs';
import {hv, firstLine} from './target-core.mjs';
import {assignmentOf, pathIn} from './plan.mjs';
import {usableSnapshot, draftOutcomes} from './deliver-core.mjs';
import {parseExtraFiles, outsideWrite} from './hand-core.mjs';

const LOOP_VERSION = 1;
export const LOOP_MARKER = 'govkit loop started';
const loopFile = plan => `loop-${plan}.json`;
export const loopPath = (repo, plan) => join(repo, HAND, loopFile(plan));
export const DEFAULT_LIMITS = {wait: 3600, proof: 300};
const LOOP_TEXT_MAX = 4000;
const iso = ms => new Date(ms).toISOString();
const boundedText = (v, max) => { const s = String(v ?? '').replace(/\s+$/, ''); return s.length > max ? `${s.slice(0, max)}\n… (cut after ${max} characters)` : s; };
const newRun = ms => `loop-${iso(ms).replace(/\D/g, '').slice(0, 14)}`;

export function memoryStore(initial = null) {
  let state = initial;
  return {path: null, load: () => state, save(s) { state = s; }, exclusive: fn => fn()};
}

export function emptyLoop({plan, run, mode = 'execution', tasks = [], plannerSession = null, authorized = [], now = Date.now()}) {
  const at = iso(now);
  return {
    version: LOOP_VERSION, plan, run, mode, state: 'launching', started: false, createdAt: at, updatedAt: at, plannerSession,
    tasks: (tasks ?? []).map(t => typeof t === 'object' && t ? t : {n: t}).map(t => ({n: t.n, write: [...(t.write ?? [])], read: [...(t.read ?? [])], profile: t.profile ?? null, verify: t.verify ?? null, state: 'pending', attempts: [], hand: null})),
    current: null, pause: null, authorized: [...(authorized ?? [])], baseline: null, seen: [], notified: false, notify: null, blocker: null,
    host: {kind: null, id: null, pid: null},
  };
}
export const taskRec = (state, n) => (state.tasks ?? []).find(t => t.n === Number(n)) ?? null;
const locked = (st, fn) => (typeof st?.exclusive === 'function' ? st.exclusive(fn) : fn());
const endedRecord = s => !!s && ['finished', 'blocked'].includes(s.state);
const persist = loop => { const s = loop.state; s.updatedAt = iso(loop.clock()); loop.store?.save?.(s); loop.writtenEnd = endedRecord(s) ? JSON.stringify(s) : null; };

export function engine({plan, run = null, mode = 'execution', policy, host, store = null, repo = null, clock = () => Date.now()}) {
  const st = store ?? memoryStore();
  const state = locked(st, () => {
    const saved = st.load?.() ?? null;
    if (saved && saved.version === LOOP_VERSION && saved.plan === plan && (!run || saved.run === run)) return saved;
    const fresh = emptyLoop({plan, run: run ?? newRun(clock()), mode: policy?.mode ?? mode, tasks: policy?.tasks?.({plan, repo, mode}) ?? [], plannerSession: policy?.plannerSession ?? null, authorized: policy?.authorized?.({plan, repo, mode}) ?? [], now: clock()});
    fresh.updatedAt = iso(clock());
    st.save(fresh);
    return fresh;
  });
  const loop = {plan, mode: state.mode, policy, host, store: st, clock, state, run: state.run, writtenEnd: null};
  loop.save = () => locked(st, () => {
    if (adoptPersistedEnd(loop)) return {adopted: true, state: state.state};
    persist(loop); return {adopted: false, state: state.state};
  });
  return loop;
}

function adoptPersistedEnd(loop) {
  const st = loop.state;
  if (!loop.store?.load) return false;
  let saved = null; try { saved = loop.store.load(); } catch { return false; }
  if (!saved || saved.plan !== st.plan || saved.run !== st.run || !endedRecord(saved) || saved === st) return false;
  const record = JSON.stringify(saved);
  if (loop.writtenEnd !== null && loop.writtenEnd === record) return false;
  st.state = saved.state; st.current = null;
  if (saved.state === 'blocked') st.blocker = saved.blocker ?? {kind: 'stopped', why: 'the record was stopped by a govkit command', at: iso(loop.clock())};
  st.notified = saved.notified === true; st.notify = saved.notify ?? st.notify ?? null;
  st.updatedAt = saved.updatedAt ?? iso(loop.clock());
  loop.writtenEnd = record;
  return true;
}
export function markStarted(loop) {
  loop.state.started = true;
  if (loop.state.state === 'launching') loop.state.state = 'running';
  loop.save();
  return LOOP_MARKER;
}

export function dirtyBlocker({paths = [], authorized = []} = {}) {
  const allowed = [...new Set(authorized)], external = [...new Set(paths)].filter(p => !pathIn(p, allowed));
  return external.length ? {blocked: true, external, why: `the worktree holds ${external.length === 1 ? 'a change' : 'changes'} from outside this run: ${external.slice(0, 6).join(', ')}${external.length > 6 ? ', …' : ''}`} : {blocked: false, external: []};
}
export function authorizedPaths({dirty = [], entries = [], tasks = [], left = {}, current = {}} = {}) {
  const {done} = draftOutcomes(entries);
  const write = (tasks ?? []).filter(t => t.n !== null && done.has(t.n)).flatMap(t => assignmentOf(t, {actions: t.actions}).write ?? []);
  const extras = (entries ?? []).filter(e => done.has(Number(hv(e, 'task')))).flatMap(e => parseExtraFiles(e.body ?? '').filter(x => x.reason).map(x => x.path));
  const allowed = [...write, ...extras];
  const asLeft = p => Object.hasOwn(left, p) && left[p] === (current[p] ?? null);
  return [...new Set((dirty ?? []).filter(p => pathIn(p, allowed) || asLeft(p)))];
}
const isDuplicateHand = (state, rec, hand) => Boolean(hand) && ((state.seen ?? []).includes(hand) || rec.attempts.slice(0, -1).some(a => a.hand === hand && a.settled));
function validateEnvelope(state, rec, got) {
  if (isDuplicateHand(state, rec, got.hand)) return {verdict: 'duplicate', why: `the result of hand ${got.hand} was already read`};
  if (!got || got.state !== 'returned') return {verdict: 'malformed', why: `the worker came back ${got?.state ?? 'with nothing'}, not with a result`};
  if (got.run != null && got.run !== state.run) return {verdict: 'mismatch', why: `the result belongs to run ${got.run}, and this run is ${state.run}`};
  if (got.task != null && Number(got.task) !== rec.n) return {verdict: 'mismatch', why: `the result is for task ${got.task}, not task ${rec.n}`};
  return null;
}
function validateEntryIdentity(state, rec, e) {
  if (hv(e, 'kind') !== 'evidence') return {verdict: 'mismatch', why: `the entry is a ${hv(e, 'kind') || 'entry with no kind'}, and the task asks for evidence`};
  if (hv(e, 'plan') && hv(e, 'plan') !== state.plan) return {verdict: 'mismatch', why: `the entry is for plan ${hv(e, 'plan')}, not ${state.plan}`};
  if (Number(hv(e, 'task')) !== rec.n) return {verdict: 'mismatch', why: `the entry is for task ${hv(e, 'task') || 'none'}, not task ${rec.n}`};
  return null;
}
function validateEntryOutcome(text, e) {
  const outcome = String(hv(e, 'outcome') ?? '').trim().toLowerCase();
  if (outcome === 'blocked') return {verdict: 'blocked', why: 'the worker reports a blocker', text, entry: e};
  const authority = (String(e.body ?? '').split('\n').find(l => /^-\s*\[open\]/.test(l) && /touches:\s*(purpose|items?|meaning|spec|authority)\b/i.test(l)) ?? '').trim();
  if (authority) return {verdict: 'blocked', why: `an open finding touches what only the owner decides: ${authority}`, text, entry: e};
  return outcome !== 'done' ? {verdict: 'failed', why: `the result says "${hv(e, 'outcome') || 'no outcome'}"`, text, entry: e} : {verdict: 'returned', text, entry: e};
}
export function validate(state, rec, got = {}) {
  const envError = validateEnvelope(state, rec, got);
  if (envError) return envError;
  const text = got.text;
  if (!text || !String(text).trim()) return {verdict: 'malformed', why: 'the result is empty'};
  let ledger; try { ledger = parseLedger(text); } catch (e) { return {verdict: 'malformed', why: `the result does not parse as ledger entries: ${firstLine(e)}`}; }
  if (ledger.title !== '') return {verdict: 'malformed', why: 'the result holds text before its first entry'};
  if (ledger.entries.length !== 1) return {verdict: 'malformed', why: `the result holds ${ledger.entries.length} entries; one was asked for`};
  return validateEntryIdentity(state, rec, ledger.entries[0]) ?? validateEntryOutcome(text, ledger.entries[0]);
}

const notifyText = state => state.state === 'finished'
  ? `The loop of ${state.plan} finished: ${state.tasks.filter(t => t.state === 'passed').length} of ${state.tasks.length} tasks passed. Run govkit next ${state.plan} to go on.`
  : `The loop of ${state.plan} stopped (run ${state.run || 'unknown'}, ${state.blocker?.at ?? state.updatedAt ?? 'time unknown'}): ${state.blocker?.why ?? 'a blocker stands'}. Run govkit next ${state.plan} to settle it.`;

function blockLoop(loop, blocker) {
  const st = loop.state, rec = blocker?.task === undefined ? null : taskRec(st, blocker.task);
  st.state = 'blocked'; st.pause = null; st.blocker = {...blocker, at: iso(loop.clock())};
  if (rec) rec.state = 'blocked';
  loop.save(); notify(loop);
  return {action: 'blocked', blocker: st.blocker};
}
// The notice is claimed under the store's lock (reload, check, mark, save) before it is sent, so two processes never both send it.
const claimNotice = (loop, force) => locked(loop.store, () => {
  const st = loop.state; let saved = null; try { saved = loop.store?.load?.() ?? null; } catch { /* the in-memory state stands */ }
  if (!st.notified && saved && saved !== st && saved.plan === st.plan && saved.run === st.run && saved.notified === true) { st.notified = true; st.notify = saved.notify ?? st.notify ?? null; }
  if (st.notified && !force) return false;
  st.notified = true; persist(loop); return true;
});
export function notify(loop, {force = false} = {}) {
  const st = loop.state;
  if (!claimNotice(loop, force)) return {ok: st.notify?.ok === true, skipped: true, why: 'the planner was already woken for this run'};
  const text = loop.policy?.notifyText ? loop.policy.notifyText(st) : notifyText(st);
  let r = {ok: false, why: 'this loop has no host to tell'};
  try { r = loop.host?.notify?.(loop, st, text) ?? r; } catch (e) { r = {ok: false, why: firstLine(e)}; }
  st.notify = {at: iso(loop.clock()), ok: r.ok === true, why: r.why ?? null, text};
  locked(loop.store, () => persist(loop));
  return {ok: st.notify.ok, skipped: false, why: st.notify.why, text};
}

const changedSince = (loop, snap) => { try { return loop.host?.changed?.(loop, snap) ?? []; } catch { return null; } };
const canCompare = (loop, snap) => loop.host?.usable ? loop.host.usable(snap) : usableSnapshot(snap);
const stoppedStep = loop => (notify(loop), {action: loop.state.state, blocker: loop.state.blocker});
const closeTerminal = (loop, hand) => { if (hand) try { loop.policy?.closeTerminal?.(loop, hand); } catch { /* closed later, by the change's end */ } };

export function progress(loop) {
  const st = loop.state;
  if (['finished', 'blocked', 'unknown'].includes(st.state)) { notify(loop); return {action: st.state, ...(st.state !== 'finished' ? {blocker: st.blocker ?? null} : {})}; }
  if (adoptPersistedEnd(loop)) return stoppedStep(loop);
  const out = st.tasks.find(t => t.state === 'waiting' && !(t.attempts.at(-1)?.settled));
  if (out) return collect(loop, out);
  const next = st.tasks.find(t => t.state === 'pending');
  return next ? startTask(loop, next) : finish(loop);
}
// No task is left: the queue yields to a Where: here task, or the completed proofs are refreshed and the run finishes.
function finish(loop) {
  const st = loop.state, y = loop.policy?.yield?.();
  if (y) return blockLoop(loop, y);
  const refreshed = loop.policy?.refreshCompletedProofs?.(loop);
  if (refreshed?.ok === false) return blockLoop(loop, {kind: 'proof-refresh-failed', task: refreshed.failedTask ?? null, why: refreshed.finding ?? 'a completed task proof failed on refresh', refreshed});
  st.state = 'finished'; st.current = null;
  if (loop.save().adopted) return stoppedStep(loop);
  notify(loop);
  return {action: 'finished'};
}

function startTask(loop, rec) {
  const st = loop.state;
  if (!st.started) markStarted(loop);
  let dirty; try { dirty = loop.host?.dirty?.(loop) ?? []; } catch (e) { return blockLoop(loop, {kind: 'dirty-workspace', task: rec.n, why: `the worktree cannot be read: ${firstLine(e)}`}); }
  const b = dirtyBlocker({paths: dirty, authorized: st.authorized});
  if (b.blocked) return blockLoop(loop, {kind: 'dirty-workspace', task: rec.n, why: b.why, paths: b.external});
  let snap = null;
  try { snap = loop.host?.snapshot?.(loop) ?? null; } catch (e) { return blockLoop(loop, {kind: 'no-baseline', task: rec.n, why: `the state before the attempt cannot be read: ${firstLine(e)}`}); }
  if (!st.baseline) st.baseline = snap;
  return dispatch(loop, rec.n, {profile: rec.profile ?? null, baseline: snap});
}

const dispatch = (loop, n, opts = {}) => locked(loop.store, () => dispatchUnderLock(loop, n, opts));
function dispatchUnderLock(loop, n, {profile = null, baseline = null} = {}) {
  const st = loop.state, rec = taskRec(st, n);
  if (!rec) return {ok: false, action: 'skipped', why: `task ${n} is not in this run`};
  if (rec.state === 'passed') return {ok: false, action: 'skipped', why: `task ${n} is already verified`};
  if (['finished', 'blocked'].includes(st.state)) return {ok: false, action: 'skipped', why: `the loop is ${st.state}`};
  if (adoptPersistedEnd(loop)) return {ok: true, action: 'blocked', blocker: st.blocker};
  const a = rec.attempts.length + 1;
  const at = {attempt: a, profile, state: 'launching', at: iso(loop.clock()), baseline, hand: null, ref: null, settled: false, verdict: null};
  rec.attempts.push(at); rec.state = 'waiting'; rec.hand = null;
  st.current = {task: rec.n, attempt: a, profile}; st.state = 'launching';
  loop.save();
  let r; try { r = loop.host?.launch?.(loop, {task: rec.n, attempt: a, profile}) ?? {}; } catch (e) { r = {ok: false, why: firstLine(e)}; }
  if (r.ok !== true) {
    at.state = 'failed'; at.why = r.why ?? 'the worker was not started';
    at.result = {state: 'failed', why: at.why, hand: null}; st.state = 'waiting';
    loop.save();
    return {ok: true, action: 'launch-failed', task: rec.n, attempt: a, profile};
  }
  at.hand = r.hand ?? null; at.ref = r.ref ?? null; at.state = 'waiting'; st.state = 'waiting';
  loop.save();
  return {ok: true, action: 'dispatched', task: rec.n, attempt: a, profile};
}

function readAttemptOutcome(loop, rec, at) {
  if (at.result) return at.result;
  if (at.state === 'failed') return {state: 'failed', why: at.why ?? 'the worker failed', hand: at.hand};
  try { return loop.host?.result?.(loop, {task: rec.n, attempt: at.attempt, hand: at.hand, ref: at.ref, profile: at.profile}) ?? {state: 'waiting'}; } catch (e) { return {state: 'failed', why: firstLine(e), hand: at.hand}; }
}
function waitForAttempt(loop, rec, at, got) {
  const st = loop.state, prior = st.pause;
  st.pause = got?.paused === true ? {why: boundedText(got.why || 'the worker is waiting for a permission answer', LOOP_TEXT_MAX), task: rec.n, attempt: at.attempt} : null;
  st.state = 'waiting';
  if (loop.save().adopted) return stoppedStep(loop);
  return {action: 'waiting', task: rec.n, attempt: at.attempt, pause: st.pause, pauseChanged: JSON.stringify(prior ?? null) !== JSON.stringify(st.pause)};
}
function earlyOutcomeBlocker(rec, at, got) {
  if (got.state === 'failed' && !(at.hand ?? got.hand)) { at.settled = true; return {kind: 'launch-failed', task: rec.n, attempt: at.attempt, why: `the worker was not started: ${firstLine(got.why ?? 'no reason was given')}`}; }
  if (got.state === 'timeout') { at.state = 'failed'; at.settled = true; return {kind: 'timeout', task: rec.n, attempt: at.attempt, why: `the worker of task ${rec.n} did not come back in the time allowed`}; }
  if (got.state === 'unknown') { at.state = 'unknown'; at.settled = true; return {kind: 'launch-unknown', task: rec.n, attempt: at.attempt, why: got.why ?? 'the worker cannot be read'}; }
  return null;
}
function checkAttemptWrites(loop, rec, at) {
  const changed = at.baseline && canCompare(loop, at.baseline) ? changedSince(loop, at.baseline) : null;
  if (changed === null) return {blocker: {kind: 'no-baseline', task: rec.n, attempt: at.attempt, why: 'the worktree cannot be compared with the state before the attempt'}};
  const r = outsideWrite({changed, write: rec.write, gatesConfig: loop.policy?.gatesConfig ?? null});
  if (r.stop) { at.state = 'failed'; at.settled = true; return {blocker: {kind: r.kind, task: rec.n, attempt: at.attempt, why: r.why, paths: r.paths}}; }
  return {extra: r.extra};
}
// An unfinished result is filed (as pending) before the stop, so its findings are seen: judged by its outcome, not by the verdict.
function fileUnfinished(loop, rec, at, got, extra, v, stop) {
  if (!v.entry || !/^(partly done|blocked)$/i.test(hv(v.entry, 'outcome'))) return null;
  const {filed} = fileResult(loop, rec, got, extra);
  if (filed.ok === true) return null;
  at.state = 'failed'; at.settled = true;
  return stop({kind: 'filing-failed', task: rec.n, attempt: at.attempt, why: `${v.why}; the result could not be filed: ${filed.why ?? 'no reason was given'}`});
}
function settleValidated(loop, rec, at, got, v, {close, stop}) {
  if (v.verdict === 'duplicate') { close(); at.state = 'duplicate'; at.settled = true; if (rec.state === 'passed') { loop.save(); return {action: 'duplicate', task: rec.n, attempt: at.attempt}; } return stop({kind: 'duplicate-result', task: rec.n, attempt: at.attempt, why: v.why}); }
  if (['malformed', 'mismatch'].includes(v.verdict)) { at.state = 'failed'; at.settled = true; return stop({kind: 'bad-result', task: rec.n, attempt: at.attempt, why: v.why}); }
  if (v.verdict === 'blocked') { at.state = 'failed'; at.settled = true; return stop({kind: 'worker-blocked', task: rec.n, attempt: at.attempt, why: v.why, findings: v.text ?? null}); }
  if (['failed', 'no-return'].includes(v.verdict)) { close(); return failAttempt(loop, rec, at, {verdict: v.verdict, output: v.why ?? null, hand: got.hand ?? at.hand}); }
  return null;
}
function invokeProof(loop, rec, got) {
  try { return loop.policy?.proof?.(loop, rec, got) ?? {ok: false, verdict: 'failed', boundedOutput: 'this policy runs no proof'}; } catch (e) { return {ok: false, verdict: 'failed', boundedOutput: `the proof could not run: ${firstLine(e)}`}; }
}
function runAttemptProof(loop, rec, at, got, close) {
  const proof = invokeProof(loop, rec, got);
  at.proof = {ok: proof.ok === true, verdict: proof.verdict ?? (proof.ok ? 'passed' : 'failed'), command: proof.command ?? null, output: boundedText(proof.boundedOutput, LOOP_TEXT_MAX)};
  if (adoptPersistedEnd(loop)) return stoppedStep(loop);
  if (proof.ok === true) return accept(loop, rec, {got, proof});
  close();
  return failAttempt(loop, rec, at, {verdict: proof.verdict === 'timed out' ? 'timed out' : 'failed', output: proof.boundedOutput ?? null, hand: got.hand ?? at.hand});
}
function collect(loop, rec) {
  const st = loop.state, at = rec.attempts.at(-1), got = readAttemptOutcome(loop, rec, at);
  if (!got || got.state === 'waiting') return waitForAttempt(loop, rec, at, got);
  st.pause = null; at.result = null;
  if (got.hand && !at.hand) at.hand = got.hand;
  if (adoptPersistedEnd(loop)) return stoppedStep(loop);
  const early = earlyOutcomeBlocker(rec, at, got);
  if (early) return blockLoop(loop, early);
  const close = () => { if (got.state === 'returned' || got.state === 'failed') closeTerminal(loop, at.hand); };
  const stop = blocker => (close(), blockLoop(loop, blocker));
  let extra = [];
  if (got.state === 'returned') {
    const checked = checkAttemptWrites(loop, rec, at);
    if (checked.blocker) return stop(checked.blocker);
    extra = checked.extra;
  }
  const v = got.state === 'failed' ? {verdict: 'no-return', why: got.why ?? 'the worker failed to return a result'} : validate(st, rec, got);
  return fileUnfinished(loop, rec, at, got, extra, v, stop) ?? settleValidated(loop, rec, at, got, v, {close, stop}) ?? runAttemptProof(loop, rec, at, got, close);
}

function fileResult(loop, rec, got, extra) {
  const declared = new Map(parseExtraFiles(got?.text ?? '').map(x => [x.path, x.reason]));
  const acceptedExtraFiles = extra.map(p => ({path: p, reason: declared.get(p) || 'adjacent edit outside task Write list (reported for delivery review)'}));
  let filed = {ok: true, skipped: true};
  try { filed = loop.policy?.file?.(loop, rec, got, {acceptedExtraFiles}) ?? filed; } catch (e) { filed = {ok: false, why: firstLine(e)}; }
  return {filed, acceptedExtraFiles};
}
function accept(loop, rec, {got, proof = null}) {
  const st = loop.state, at = rec.attempts.at(-1);
  const stop = blocker => (closeTerminal(loop, got?.hand ?? at.hand), blockLoop(loop, blocker));
  const postChanged = changedSince(loop, at.baseline);
  if (postChanged === null) return stop({kind: 'no-baseline', task: rec.n, attempt: at.attempt, why: 'the post-proof worktree cannot be compared with the baseline'});
  const post = outsideWrite({changed: postChanged, write: rec.write, gatesConfig: loop.policy?.gatesConfig ?? null});
  if (post.stop) { at.settled = true; return stop({kind: post.kind, task: rec.n, attempt: at.attempt, why: post.why, paths: post.paths}); }
  const {filed, acceptedExtraFiles} = fileResult(loop, rec, got, post.extra);
  if (filed.ok !== true) { at.settled = true; return stop({kind: 'filing-failed', task: rec.n, attempt: at.attempt, why: filed.why ?? 'the evidence could not be filed'}); }
  at.state = 'passed'; at.settled = true; at.verdict = 'passed';
  if (got?.hand) { at.hand = got.hand; st.seen = [...new Set([...st.seen, got.hand])]; }
  if (acceptedExtraFiles.length) at.acceptedExtraFiles = acceptedExtraFiles;
  rec.state = 'passed'; rec.hand = at.hand; st.current = null;
  st.authorized = [...new Set([...st.authorized, ...postChanged])];
  const done = {action: 'accepted', task: rec.n, attempt: at.attempt, profile: at.profile, proof};
  if (st.tasks.every(t => t.state === 'passed')) { const f = finish(loop); return f.action === 'finished' ? done : f; }
  st.state = 'running';
  return loop.save().adopted ? stoppedStep(loop) : done;
}

// A failed attempt stops the run and wakes the planner, who re-slices, hands again or does the task (no automatic retry).
const FAILED = {'timed out': ['timeout', 'the proof did not finish in the time allowed'], 'no-return': ['no-return', 'the worker ended without a usable result; re-slice the task or hand it again'], failed: ['failed', 'the task failed']};
function failAttempt(loop, rec, at, {verdict = 'failed', output = null, hand = null}) {
  at.state = 'failed'; at.settled = true; at.verdict = verdict; at.hand = hand ?? at.hand;
  const [kind, why] = FAILED[verdict] ?? FAILED.failed;
  return blockLoop(loop, {kind, task: rec.n, attempt: at.attempt, why: `${why}${output ? `: ${firstLine(output)}` : ''}`});
}

export function runLoop(loop, {log = null, maxSteps = 10000} = {}) {
  const lines = [], say = l => { if (l) { lines.push(l); log?.(l); } };
  if (!loop.state.started) say(markStarted(loop));
  say(`loop ${loop.run} for ${loop.plan}: ${loop.state.tasks.length} task${loop.state.tasks.length === 1 ? '' : 's'}, ${loop.mode}`);
  for (let i = 0; i < maxSteps; i++) {
    const r = progress(loop);
    if (r.action === 'waiting') { if (r.pauseChanged) say(r.pause ? `task ${r.task}: paused: ${r.pause.why}` : `task ${r.task}: resumed waiting`); loop.host?.sleep?.(1000); continue; }
    if (r.action === 'dispatched') say(`task ${r.task}: attempt ${r.attempt} started on the ${r.profile} profile`);
    else if (r.action === 'accepted') say(`task ${r.task}: passed on attempt ${r.attempt}, evidence filed${r.proof?.note ? ` (${r.proof.note})` : ''}`);
    else if (r.action === 'launch-failed') say(`task ${r.task}: attempt ${r.attempt} did not start on ${r.profile}`);
    else if (r.action === 'finished') { say(`finished: ${loop.state.tasks.length} of ${loop.state.tasks.length} tasks passed`); return {state: 'finished', lines}; }
    else if (r.action === 'blocked' || r.action === 'unknown') { say(`${r.action}: ${r.blocker?.why ?? 'stopped'}`); return {state: r.action, blocker: r.blocker, lines}; }
  }
  return {state: loop.state.state, lines};
}
