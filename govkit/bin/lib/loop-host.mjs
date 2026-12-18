// The loop's durable file record, its lock, and its background host state.
import {mkdirSync, readFileSync, writeFileSync, renameSync, rmSync, openSync, writeSync, closeSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {loopPath} from './loop-core.mjs';
import {terminalState, stopTerminal, stopSession, confirmWorkerStopped} from './launch.mjs';
import {run} from './session.mjs';

const iso = ms => new Date(ms).toISOString();
const firstLine = e => String(e?.message ?? e).split('\n')[0];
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
export function stopLoopHost({launcher = null, host = null, workers = [], env = process.env} = {}) {
  const h = host ?? {};
  let hostResult;
  if (h.kind === 'terminal') hostResult = launcher ? stopTerminal(launcher, h.id, env) : {ok: false, why: 'the host cannot stop terminals'};
  else if (h.kind === 'detached' && h.pid) { try { process.kill(Number(h.pid), 'SIGTERM'); hostResult = {ok: true, did: true}; } catch (e) { hostResult = {ok: false, why: firstLine(e)}; } }
  else hostResult = {ok: false, why: 'no loop host is recorded'};

  const unresolved = [];
  for (const w of workers ?? []) {
    if (!w) continue;
    if (!w.ref) {
      unresolved.push({id: w.id ?? 'unknown', ref: null, state: w.state ?? 'launching', detail: 'no worker reference recorded'});
      continue;
    }
    if (launcher && !String(w.ref).startsWith('pid:')) {
      try { stopSession(launcher, w.ref); } catch { /* confirmation below decides */ }
    }
    const confirmed = confirmWorkerStopped(launcher, w.ref);
    if (!confirmed.stopped) {
      unresolved.push({id: w.id ?? 'unknown', ref: w.ref, state: confirmed.state, detail: confirmed.detail});
    }
  }
  if (unresolved.length) {
    return {
      ok: false,
      hostStopped: hostResult.ok === true,
      unresolved,
      why: `unresolved worker(s): ${unresolved.map(u => `${u.id} (${u.ref ?? 'no ref'})`).join(', ')}`,
    };
  }
  return hostResult;
}

export const loopLogPath = (repo, plan, run) => join(repo, '.govkit', 'hand', 'loop-logs', `${String(plan).replace(/[^A-Za-z0-9._-]/g, '-')}-${String(run).replace(/[^A-Za-z0-9._-]/g, '-')}.log`);

const ENDED_LOOP_STATES = new Set(['finished', 'blocked']);
function extractCapturedText(raw) {
  const s = String(raw ?? '');
  try {
    const j = JSON.parse(s);
    if (typeof j === 'string') return j;
    if (j && typeof j === 'object') {
      const val = j.output ?? j.text ?? j.content ?? j.stdout;
      if (typeof val === 'string') return val;
    }
  } catch { /* plain text output */ }
  return s;
}

// Safely cleans a confirmed-ended prior loop terminal after preserving its readable output to a durable log file.
// Keeps the terminal open if the loop is active/uncertain, the terminal state is uncertain, or output preservation cannot be confirmed.
export function cleanupPriorLoopTerminal({repo, plan, launcher = null, host = null, state = null, env = process.env} = {}) {
  const h = host ?? state?.host ?? {};
  if (h.kind !== 'terminal' || !h.id) return {cleaned: false, kept: false, reason: 'not-terminal'};
  if (!state || !ENDED_LOOP_STATES.has(state.state)) return {cleaned: false, kept: true, reason: 'loop-not-ended'};
  if (!launcher) return {cleaned: false, kept: true, reason: 'no-launcher'};
  const ts = terminalState(launcher, h.id, env);
  if (ts.state === 'gone') return {cleaned: true, did: false, kept: false, state: 'gone'};
  if (ts.state !== 'running') return {cleaned: false, kept: true, reason: 'terminal-state-uncertain', state: ts.state, detail: ts.detail};

  let captured;
  try {
    const r = run(launcher, ['terminal', 'capture', String(h.id), '--json'], env);
    if (!r.ok) return {cleaned: false, kept: true, reason: 'capture-failed', detail: r.why};
    captured = extractCapturedText(r.out);
  } catch (e) {
    return {cleaned: false, kept: true, reason: 'capture-failed', detail: firstLine(e)};
  }

  const logFile = loopLogPath(repo, plan, state.run ?? h.id);
  const logDir = dirname(logFile);
  try {
    mkdirSync(logDir, {recursive: true});
    writeFileSync(logFile, captured, 'utf8');
    // Confirm the preserved file is readable before disposing of the terminal.
    readFileSync(logFile, 'utf8');
  } catch (e) {
    return {cleaned: false, kept: true, reason: 'preserve-failed', detail: firstLine(e)};
  }

  const stopped = stopTerminal(launcher, h.id, env);
  if (stopped.ok !== true) return {cleaned: false, kept: true, reason: 'stop-failed', detail: stopped.why, logFile};
  return {cleaned: true, did: stopped.did !== false, kept: false, logFile};
}
