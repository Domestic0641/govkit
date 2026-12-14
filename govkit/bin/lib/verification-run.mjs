// One recoverable verification generation for a plan. A run is claimed atomically, in ignored project-owned storage, before
// anything starts; the claim pins the input identity and the command ceiling, a generation is fenced by its id, and a
// durable terminal result is published atomically. The read, the claim and every transition happen under one ownership
// boundary (an exclusive folder), so two processes cannot claim or publish the same generation: a rename alone is not
// serialization. A live run is reattached rather than competed with; a claim whose launch acknowledgement was lost, or whose
// process tree is not proved stopped, is reported as uncertain and never replaced. Output stays in the same project-owned
// folder. Only files this run writes are removed or replaced.
import {readFileSync, writeFileSync, mkdirSync, renameSync, rmSync, statSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {randomBytes, createHash} from 'node:crypto';
import {commonDir, git, readsChanged} from './git-store.mjs';
import {fingerprint} from './verification-inputs.mjs';
import {processRef, pidOfRef, refOwner} from './launch.mjs';

const VERSION = 1;
const TERMINAL = new Set(['passed', 'failed', 'timed out']);
// States from which nothing may be replaced: the work may still be running, or its stop is not proved.
const BLOCKING = new Set(['starting', 'running', 'uncertain']);
const root = repo => {
  let dir;
  try { dir = commonDir(repo); } catch { dir = undefined; }
  if (!dir) dir = git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim();
  return join(dir, 'govkit', 'verification');
};
const dirOf = (repo, name) => join(root(repo), name);
const fileOf = (repo, name) => join(dirOf(repo, name), 'run.json');
const lockOf = (repo, name) => join(root(repo), `${name}.claim`);
export const keyOf = inputs => typeof inputs === 'string' ? inputs : fingerprint(inputs);
// The digest a published result's own text carries, so that adoption reads back the very text the run published: a record whose
// output was edited afterwards is not that result, whatever its headline state says.
export const resultDigest = text => createHash('sha256').update(String(text ?? '')).digest('hex');
const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const sleep = ms => { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); readsChanged(); };

// ---- the one ownership boundary: a claim folder, made exclusively. Its owner file names the process and the moment, so a
// holder that died can be recognized, but a holder that is gone loses nothing that may still be running elsewhere.
const HELD_MS = 30_000;
function claimLock(repo, name, {timeout = 5000} = {}) {
  const dir = lockOf(repo, name), owner = join(dir, 'owner');
  mkdirSync(root(repo), {recursive: true, mode: 0o700});
  for (let started = Date.now(); ;) {
    try { mkdirSync(dir, {mode: 0o700}); writeFileSync(owner, JSON.stringify({pid: process.pid, at: Date.now()}), {mode: 0o600}); return dir; }
    catch (e) { if (e.code !== 'EEXIST') throw e; }
    let held = null;
    try { held = JSON.parse(readFileSync(owner, 'utf8')); } catch { /* the holder has not written its owner yet */ }
    // A holder's process is gone and the folder is old — or it never wrote its owner — then the lock itself was left behind.
    // Nothing the holder guarded is inferred stopped; only the boundary is recovered.
    const old = Date.now() - ((held?.at ?? statSync(dir, {throwIfNoEntry: false})?.mtimeMs) ?? Date.now());
    if ((held ? !alive(held.pid) : old > HELD_MS) && old > HELD_MS / 10) { try { rmSync(dir, {recursive: true, force: true}); } catch { /* another removed it */ } continue; }
    if (Date.now() - started > timeout) return null;
    sleep(10);
  }
}
function releaseLock(dir) { if (dir) try { rmSync(dir, {recursive: true, force: true}); } catch { /* already gone */ } }
function under(repo, name, fn, opts) {
  const lock = claimLock(repo, name, opts);
  if (!lock) return null;
  try { return fn(); } finally { releaseLock(lock); }
}

// The host a foreground run runs on: its liveness is the owning process's. A caller may pass its own {clock, launch, state, stopTree}.
// It issues and reads the one process reference form (launch.mjs), so a record it wrote is read back here and at recovery.
export function defaultHost() {
  return {
    name: 'foreground',
    clock: () => Date.now(),
    launch: () => processRef(process.pid),
    // A dead or unreadable process is not proof that the run stopped: it stays unknown, and nothing is stopped on its word. Only the
    // very process the reference was issued for is live; a pid another process now holds is unknown, never that run.
    state: id => { const pid = pidOfRef(id); return pid !== null && refOwner(id) === 'owned' && alive(pid) ? 'live' : 'unknown'; },
    // A foreground run is this process's own work, not a child tree: it stops nothing it did not start.
    stopTree: () => 'unknown'
  };
}
const hostOf = options => options.host ?? defaultHost();
const clockOf = host => typeof host.clock === 'function' ? host.clock() : Date.now();
// A state the host can establish: 'live', 'stopped' (proved), or 'unknown'. Anything else is unknown, never stopped.
const liveness = (host, child) => {
  if (!child) return 'unknown';
  let s; try { s = host.state(child); } catch { return 'unknown'; }
  return s === 'live' || s === 'stopped' ? s : 'unknown';
};

export function readRun(repo, name) {
  try {
    const rec = JSON.parse(readFileSync(fileOf(repo, name), 'utf8'));
    return rec && rec.version === VERSION && typeof rec.id === 'string' ? rec : null;
  } catch { return null; }
}
function writeRun(repo, name, rec) {
  const dir = dirOf(repo, name);
  mkdirSync(dir, {recursive: true, mode: 0o700});
  const tmp = join(dir, `.run-${process.pid}-${randomBytes(4).toString('hex')}`);
  writeFileSync(tmp, JSON.stringify(rec, null, 2), {mode: 0o600});
  renameSync(tmp, fileOf(repo, name));
}
// The output artifact of the current generation, written beside the record and published atomically.
const artifactOf = (repo, name, id) => join(dirOf(repo, name), `${id}.log`);

// The decision for a record read under the lock: what the current generation is, and whether a new one may start.
function inspect(rec, {inputs, host, options, now}) {
  const inKey = keyOf(inputs);
  if (rec.state === 'starting' || rec.state === 'uncertain') return {blocked: rec.state};
  if (rec.state === 'running') {
    if (rec.inputs !== inKey) return {blocked: 'stale'};
    const ceiling = options.ceiling ?? rec.ceiling;
    if (now - rec.startedAt > ceiling * 1000) {
      // Past its ceiling: stop only its own tree, then believe a stop the host can prove. A dead parent, or a stop that said
      // nothing, is not proof that the tree stopped.
      try { host.stopTree(rec.child); } catch { /* the state below decides */ }
      if (liveness(host, rec.child) === 'stopped') return {finished: {...rec, state: 'timed out', endedAt: now}, safe: true};
      return {blocked: 'uncertain'};
    }
    const live = liveness(host, rec.child);
    if (live === 'live') return {live: true};
    if (live === 'stopped') return {finished: {...rec, state: 'lost', endedAt: now}, safe: true};
    return {blocked: 'uncertain'};
  }
  if (BLOCKING.has(rec.state)) return {blocked: rec.state};
  return {safe: true};
}

// Claim a generation and launch it. Returns {id, state, started}: an existing live or unresolved generation is returned
// with `started: false` and is never replaced by a competing launch. A host whose state cannot be established blocks.
export function begin(repo, options = {}) {
  const {name, inputs} = options;
  if (!name) throw new Error('a verification run needs a plan name');
  const host = hostOf(options);
  const out = under(repo, name, () => {
    const now = clockOf(host), rec = readRun(repo, name), seen = rec ? inspect(rec, {inputs, host, options, now}) : null;
    if (seen?.blocked) return {id: rec.id, state: seen.blocked, started: false};
    if (seen?.live) return {id: rec.id, state: 'running', started: false};
    if (seen?.finished) { writeRun(repo, name, seen.finished); return {id: rec.id, state: seen.finished.state, started: false}; }
    const generation = (rec?.generation ?? 0) + 1;
    const id = `${String(generation).padStart(4, '0')}-${randomBytes(4).toString('hex')}`;
    const ceiling = options.ceiling ?? rec?.ceiling ?? 600;
    // The record names the host that launched it, so a later recovery reads and stops it through the same adapter, never the foreground one.
    const claim = {version: VERSION, id, generation, name, inputs: keyOf(inputs), request: options.request ?? null, ceiling, owner: host.name ?? null, state: 'starting', startedAt: now, child: null, ownerPid: process.pid, noticeFor: options.noticeFor ?? null};
    writeRun(repo, name, claim);
    try {
      const child = host.launch(claim);
      writeRun(repo, name, {...claim, state: 'running', child: child ?? null});
      return {id, state: 'running', started: true, generation};
    } catch (e) {
      // The launch may have started: an acknowledgement lost is uncertain, never a second attempt.
      writeRun(repo, name, {...claim, state: 'uncertain', error: String(e?.message ?? e)});
      throw e;
    }
  });
  if (!out) return {id: readRun(repo, name)?.id ?? null, state: 'uncertain', started: false};
  return out;
}

// Stop and invalidate an owned running generation whose inputs no longer match, or when `fresh` asks for a new attempt.
// A live owned tree is stopped through the host, and the record is marked `invalidated` with `endedAt` only after the host
// proves the tree stopped. A starting, uncertain, unowned or unproved run stays blocked as `uncertain`, never replaced.
export function invalidate(repo, options = {}) {
  const {name, inputs, fresh = false} = options;
  if (!name) throw new Error('a verification run needs a plan name');
  const host = hostOf(options), want = fresh === true;
  const out = under(repo, name, () => {
    const rec = readRun(repo, name);
    if (!rec) return {id: null, state: 'none', invalidated: false, blocked: false};
    if (rec.state === 'starting' || rec.state === 'uncertain') return {id: rec.id, state: 'uncertain', invalidated: false, blocked: true};
    if (rec.state !== 'running') return {id: rec.id, state: rec.state, invalidated: false, blocked: false};
    if (!want && rec.inputs === keyOf(inputs)) return {id: rec.id, state: 'running', invalidated: false, blocked: true};
    // Only a tree the host can see live is stopped; an unknown or unowned reference is never signalled and proves nothing.
    if (liveness(host, rec.child) === 'live') {
      try { host.stopTree(rec.child); } catch { /* the state below decides */ }
    }
    if (liveness(host, rec.child) !== 'stopped') return {id: rec.id, state: 'uncertain', invalidated: false, blocked: true};
    writeRun(repo, name, {...rec, state: 'invalidated', endedAt: clockOf(host)});
    return {id: rec.id, state: 'invalidated', invalidated: true, blocked: false};
  });
  return out ?? {id: readRun(repo, name)?.id ?? null, state: 'uncertain', invalidated: false, blocked: true};
}

// The result of the current generation without starting one: a live run is reattached, a finished one is recovered from
// disk only when its input identity still matches, and anything uncertain or lost is named as such — never as a pass.
export function recover(repo, options = {}) {
  const {name, inputs} = options;
  if (!name) throw new Error('a verification run needs a plan name');
  const host = hostOf(options);
  const out = under(repo, name, () => {
    const now = clockOf(host), rec = readRun(repo, name);
    if (!rec) return {id: null, state: 'none'};
    const inKey = inputs === undefined ? rec.inputs : keyOf(inputs);
    if (rec.inputs !== inKey) return {id: rec.id, state: 'stale'};
    const seen = inspect(rec, {inputs: inKey, host, options, now});
    if (seen.blocked) return {id: rec.id, state: seen.blocked};
    if (seen.live) return {id: rec.id, state: 'running'};
    if (seen.finished) { writeRun(repo, name, seen.finished); return {id: rec.id, state: seen.finished.state}; }
    return {id: rec.id, state: rec.state, output: rec.output ?? null, outputPath: rec.outputPath ?? null};
  });
  return out ?? {id: readRun(repo, name)?.id ?? null, state: 'uncertain'};
}

// Publish the terminal result of the generation that claimed it, under the same boundary. A later generation's id, or a run
// whose pinned inputs are not the ones the caller holds, is refused `stale` rather than overwriting a newer result.
export function finish(repo, options = {}) {
  const {name, id, state, output = null} = options;
  if (!name || !id) return {refused: 'stale'};
  if (!TERMINAL.has(state)) return {refused: 'invalid-state'};
  const host = hostOf(options);
  const out = under(repo, name, () => {
    const rec = readRun(repo, name);
    if (!rec || rec.id !== id) return {refused: 'stale'};
    if (options.inputs !== undefined && keyOf(options.inputs) !== rec.inputs) return {refused: 'stale'};
    if (rec.state !== 'running' && rec.state !== 'uncertain') return {refused: 'stale'};
    let outputPath = null;
    if (output !== null) {
      outputPath = artifactOf(repo, name, id);
      const tmp = `${outputPath}.tmp-${process.pid}`;
      writeFileSync(tmp, String(output), {mode: 0o600});
      renameSync(tmp, outputPath);
    }
    const text = output === null ? null : String(output);
    writeRun(repo, name, {...rec, state, endedAt: clockOf(host), output: text, digest: text === null ? null : resultDigest(text), outputPath});
    return {ok: true, id, state, outputPath};
  });
  return out ?? {refused: 'busy'};
}

// The timed wake-ups a claimed generation set. They belong to that generation's record and are stored, read and cleared under the same
// boundary, so a late call for an older generation never touches a newer one's timer.
export function wakeupIds(repo, {name} = {}) {
  const rec = name ? readRun(repo, name) : null;
  return {id: rec?.id ?? null, ids: Array.isArray(rec?.wakeupIds) ? [...rec.wakeupIds] : [],
    wakeupAt: typeof rec?.wakeupAt === 'string' ? rec.wakeupAt : null};
}
// Stores the wake-up ids and their optional first wake time on the generation `id` that set them; a record of another generation is refused `stale`, never written.
export function setWakeupIds(repo, {name, id, ids = [], wakeupAt = null} = {}) {
  if (!name || !id) return {refused: 'stale'};
  const out = under(repo, name, () => {
    const rec = readRun(repo, name);
    if (!rec || rec.id !== id) return {refused: 'stale'};
    const at = ids.length ? (wakeupAt ?? rec.wakeupAt ?? null) : null;
    writeRun(repo, name, {...rec, wakeupIds: ids.length ? [...ids] : undefined, wakeupAt: at ?? undefined});
    return {ok: true, ids: [...ids], wakeupAt: at};
  });
  return out ?? {refused: 'busy'};
}
// Drops `ids` from the record they were stored on (all of them when `ids` is null) and returns the ones still stored.
export function clearWakeupIds(repo, {name, id = null, ids = null} = {}) {
  if (!name) return {ids: []};
  const out = under(repo, name, () => {
    const rec = readRun(repo, name);
    if (!rec || (id && rec.id !== id)) return {ids: []};
    const had = Array.isArray(rec.wakeupIds) ? rec.wakeupIds : [], left = ids === null ? [] : had.filter(x => !ids.includes(x));
    if (had.length !== left.length) writeRun(repo, name, {...rec, wakeupIds: left.length ? left : undefined, wakeupAt: left.length ? rec.wakeupAt : undefined});
    return {ids: left};
  });
  return out ?? {ids: []};
}

// The line a finished run gives the session responsible for it, taken once and only once (a second delivery of the same
// result is answered with `taken: true`), so that a restored session resumes without a duplicate filing.
export function takeNotice(repo, {name, session = null, clock = Date.now} = {}) {
  if (!name) return {output: ''};
  const out = under(repo, name, () => {
    const rec = readRun(repo, name);
    if (!rec || !TERMINAL.has(rec.state)) return {output: '', state: rec?.state ?? 'none'};
    if (rec.noticeTaken) return {output: '', state: rec.state, taken: true};
    // The notice belongs to the session that asked for the check; another session reads the same record without consuming it.
    if (rec.noticeFor && session && rec.noticeFor !== session) return {output: '', state: rec.state, notYours: true};
    writeRun(repo, name, {...rec, noticeTaken: {session, at: clock()}});
    const detail = rec.state === 'passed' ? 'passed' : rec.state === 'timed out' ? 'timed out and cannot pass' : rec.state === 'failed' ? 'failed' : rec.state;
    return {output: `the delivery check of ${name} ${detail} (run ${rec.id}); ${rec.state === 'passed' ? `its result is kept for the review: govkit start delivery-review ${name}` : `read it: govkit deliver-check ${name}`}\n`, state: rec.state, taken: true};
  });
  return out ?? {output: ''};
}

// A short state line for a running, uncertain or finished check, for status and for a request that must not compete.
export function checkState(repo, name) {
  const rec = readRun(repo, name);
  if (!rec) return null;
  const age = Math.max(0, Math.round((Date.now() - rec.startedAt) / 1000));
  return {id: rec.id, state: rec.state, seconds: age, output: rec.output ?? null,
    line: `check ${name}: ${rec.state} (run ${rec.id}${rec.state === 'running' ? `, ${age} s in` : ''})`};
}

// The names of the plans with a run record, for status.
export function runNames(repo) {
  try { return readdirSync(root(repo), {withFileTypes: true}).filter(d => d.isDirectory() && !d.name.endsWith('.claim') && statSync(join(root(repo), d.name, 'run.json'), {throwIfNoEntry: false})).map(d => d.name); }
  catch { return []; }
}

// Remove one generation's own artifact (never another generation's, never a shared folder).
export function discard(repo, options = {}) {
  const {name, id} = options;
  if (!name || !id) return {removed: false};
  return under(repo, name, () => {
    const rec = readRun(repo, name);
    if (!rec || rec.id !== id) return {removed: false};
    try { rmSync(artifactOf(repo, name, id), {force: true}); } catch { /* nothing to remove */ }
    return {removed: true};
  }) ?? {removed: false};
}

// The generation whose cleanup was retained when a change ended with a possibly live check. Kept beside the run storage,
// so a replacement generation cannot erase the generation guard, and read only for the plan it names.
const retainedOf = (repo, name) => join(root(repo), `${name}.retained`);
function readRetained(repo, name) {
  try { const r = JSON.parse(readFileSync(retainedOf(repo, name), 'utf8')); return r && typeof r.id === 'string' ? r : null; }
  catch { return null; }
}
function writeRetained(repo, name, id) {
  mkdirSync(root(repo), {recursive: true, mode: 0o700});
  writeFileSync(retainedOf(repo, name), JSON.stringify({id}), {mode: 0o600});
}
function clearRetained(repo, name) { try { rmSync(retainedOf(repo, name), {force: true}); } catch { /* already gone */ } }
export function retained(repo, {name} = {}) {
  return name ? readRetained(repo, name) : null;
}
// A plan's run storage is removed when the change ends. A run that may still be starting, running or uncertain holds it: nothing is
// removed while its stop is not proved, the generation that held it is recorded for a later retry, and the caller keeps it with the
// reason. Storage that is already gone is not reported. A later retry removes only the recorded generation, never a live or newer one.
export function forget(repo, {name} = {}) {
  if (!name) return {removed: false};
  return under(repo, name, () => {
    const rec = readRun(repo, name), dir = dirOf(repo, name), mark = readRetained(repo, name);
    if (rec && BLOCKING.has(rec.state)) {
      if (!mark) writeRetained(repo, name, rec.id);
      else if (mark.id !== rec.id) return {removed: false, why: `its check is ${rec.state} (run ${rec.id}), not the retained generation (run ${mark.id}), so nothing of it was removed`};
      return {removed: false, why: `its check is ${rec.state} (run ${rec.id}), so nothing of it was removed`, retained: mark?.id ?? rec.id};
    }
    if (mark && rec && rec.id !== mark.id) {
      clearRetained(repo, name);
      return {removed: false, why: `the retained check (run ${mark.id}) is no longer the current generation (run ${rec.id}), so nothing of it was removed`};
    }
    if (!statSync(dir, {throwIfNoEntry: false})) { if (mark) clearRetained(repo, name); return {removed: false}; }
    rmSync(dir, {recursive: true, force: true});
    if (mark) clearRetained(repo, name);
    return {removed: true};
  }) ?? {removed: false, why: 'its storage is claimed by another process'};
}
// The deferred cleanup a named next or terminal recovery retries: it acts only on a retained generation, and once its own stop
// is proved removes that generation's storage idempotently. It never scans other plans and never deletes a live or replacement one.
export function retryForget(repo, {name} = {}) {
  if (!name) return {removed: false};
  return under(repo, name, () => {
    const mark = readRetained(repo, name);
    if (!mark) return {removed: false};
    const rec = readRun(repo, name), dir = dirOf(repo, name);
    if (rec && BLOCKING.has(rec.state)) return {removed: false, why: `its check is ${rec.state} (run ${rec.id}), so nothing of it was removed`};
    if (rec && rec.id !== mark.id) {
      clearRetained(repo, name);
      return {removed: false, why: `the retained check (run ${mark.id}) is no longer the current generation (run ${rec.id}), so nothing of it was removed`};
    }
    if (!statSync(dir, {throwIfNoEntry: false})) { clearRetained(repo, name); return {removed: false}; }
    rmSync(dir, {recursive: true, force: true});
    clearRetained(repo, name);
    return {removed: true};
  }) ?? {removed: false, why: 'its storage is claimed by another process'};
}
