// Messages to a session, reopening one, and waits on it. Both answer through the host's own commands, the same two forms
// as launch.mjs; every external call runs through spawnSync with an argument array and a limit, and nothing here prints. The host's
// operations and the "cannot" answer come from launch-core.mjs; only closing a session is launch.mjs's.
import {has, cannot, firstLine, sessionOpenOf, workerStateOf} from './launch-core.mjs';
import {closeSession} from './launch.mjs';
import {run, runJson, LIMIT_MS} from './session.mjs';


// Sends one session a message, through the host's own message command: {ok} or {ok: false, why}, or the "cannot" answer. A notice that
// fails is a fact the caller states; it never stands in for the result, which the run's own record keeps.
export function notifySession(l, session, text, env = process.env) {
  if (!has(l, 'notify')) return cannot('notify');
  if (!session) return {ok: false, why: 'no session to tell'};
  // `--behavior queue --no-wait`: a notice arriving in a running turn waits for that turn to end instead of ending or steering it, and the
  // sender does not hold a process open for it.
  try { const r = run(l, ['send', String(session), '--behavior', 'queue', '--no-wait', String(text)], env); return r.ok ? {ok: true} : {ok: false, why: r.why}; }
  catch (e) { return {ok: false, why: firstLine(e?.message)}; }
}

const REOPEN_MS = 30_000, SETTLED_MS = 10_000;
const nap = ms => { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); };
// Gives a closed session a new turn: {ok: true} only once it has left the archive and is running, or has stayed idle for a while and changed
// since: leaving the archive changes it too, moments before the turn begins. The send's exit code proves neither. Otherwise the session is closed, so that it cannot run beside a fresh one, and {ok: false, why} says why. Never throws.
export function reopenSession(l, ref, text, {env = process.env, clock = () => Date.now(), pause = nap} = {}) {
  const read = () => runJson(l, ['inspect', String(ref), '--json'], env);
  const giveUp = why => { closeSession(l, ref); return {ok: false, why}; };
  const before = read();
  if (!before.ok) return giveUp(before.why);
  const sent = notifySession(l, ref, text, env);
  if (!sent.ok) return giveUp(sent.why);
  const was = Date.parse(before.json?.UpdatedAt), until = clock() + REOPEN_MS;
  let idleSince = null;
  for (;;) {
    const r = read(), o = r.ok ? r.json : null;
    let idle = false;
    if (o && sessionOpenOf(o).state === 'open') {
      const {state} = workerStateOf(o, ref);
      if (state === 'running') return {ok: true};
      if (state === 'idle' && Date.parse(o.UpdatedAt) > was) { idle = true; idleSince ??= clock(); if (clock() - idleSince >= SETTLED_MS) return {ok: true}; }
    }
    if (!idle) idleSince = null;
    if (clock() >= until) return giveUp(`the session did not reopen within ${REOPEN_MS / 1000} s`);
    pause(1_000);
  }
}

// One `paseo wait` call is held to a slice strictly under the 60 second process limit, so a longer wait budget is spent in several bounded calls
// rather than one call the limit would kill. `slice` and `clock` are options so a test can use a short slice and a clock of its own.
const WAIT_SLICE_MS = 55_000;
// Holds one process until a session goes idle, repeating bounded wait calls across the whole budget. Each command
// exits 0 for `idle` and for `timeout` alike, so the state is read from the JSON status: {ok: true, state: 'idle' | 'timeout' | 'permission' |
// 'error' | 'unknown', detail}; `timeout` only when the full budget is spent, and `ok` says the command answered, never that the worker finished.
// {ok: false, why} otherwise. Never throws.
export function waitWorker(l, ref, {timeout = 540, env = process.env, slice = WAIT_SLICE_MS, clock = () => Date.now()} = {}) {
  if (!has(l, 'wait')) return cannot('wait');
  if (!ref) return {ok: false, why: 'no session to wait for'};
  if (String(ref).startsWith('pid:')) return {ok: false, why: 'a wait takes a session, not a process'};
  const sliceMs = Math.min(Number(slice) > 0 ? Number(slice) : WAIT_SLICE_MS, LIMIT_MS - 1_000);
  const budgetMs = Math.max(0, Math.floor(Number(timeout)) || 0) * 1000, started = clock();
  let remaining = budgetMs, detail = 'the wait budget was already spent';
  try {
    while (remaining > 0) {
      const callMs = Math.max(1_000, Math.min(sliceMs, remaining));
      const r = runJson(l, ['wait', String(ref), '--timeout', String(Math.ceil(callMs / 1000)), '--json'], env);
      if (!r.ok) return {ok: false, why: r.why};
      const status = typeof r.json?.status === 'string' ? r.json.status.toLowerCase() : '';
      if (!status) return {ok: false, why: 'paseo wait gave no status'};
      detail = String(r.json.message ?? '');
      // `idle`, `permission`, `error` and anything unrecognised are the worker's answer; only a per-call timeout spends the budget and repeats.
      if (status !== 'timeout') return {ok: true, state: ['idle', 'permission', 'error'].includes(status) ? status : 'unknown', detail};
      remaining = Math.min(remaining - callMs, budgetMs - (clock() - started));
    }
    return {ok: true, state: 'timeout', detail};
  } catch (e) { return {ok: false, why: firstLine(e?.message)}; }
}
