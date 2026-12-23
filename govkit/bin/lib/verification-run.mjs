// One recoverable verification generation for a plan. A run is claimed atomically, in ignored project-owned storage, before
// anything starts; the claim pins the input identity and the command ceiling, a generation is fenced by its id, and a
// durable terminal result is published atomically. The read, the claim and every transition happen under one ownership
// boundary (an exclusive lock file), so two processes cannot claim or publish the same generation: a rename alone is not
// serialization. A live run is reported rather than competed with; one whose process is not provably live is reported as
// uncertain and never replaced. Output stays in the same project-owned folder. Only files this run writes are removed or replaced.
import {readFileSync, writeFileSync, mkdirSync, renameSync, rmSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {randomBytes, createHash} from 'node:crypto';
import {commonDir} from './git-store.mjs';
import {takeLockFile} from './check-lock.mjs';
import {fingerprint} from './verification-inputs.mjs';
import {processRef, refOwner} from './launch.mjs';
import {VERSION, TERMINAL, BLOCKING} from './deliver-core.mjs';

const root = repo => join(commonDir(repo), 'govkit', 'verification');
const dirOf = (repo, name) => join(root(repo), name);
const fileOf = (repo, name) => join(dirOf(repo, name), 'run.json');
const lockOf = (repo, name) => join(root(repo), `${name}.lock`);
// The run key of an input: a string is its own key, anything else is fingerprinted.
export const keyOf = inputs => typeof inputs === 'string' ? inputs : fingerprint(inputs);
// The digest a published result's own text carries, so that adoption reads back the very text the run published: a record whose
// output was edited afterwards is not that result, whatever its headline state says.
export const resultDigest = text => createHash('sha256').update(String(text ?? '')).digest('hex');

// ---- the one ownership boundary: the plan's lock file (check-lock.mjs), which names its process, so a holder that died loses it
// without anything it guarded being inferred stopped. A holder still alive after `timeout` ms leaves the caller with null.
const BUSY = Symbol('busy');
function under(repo, name, fn, {timeout = 5000} = {}) {
  mkdirSync(root(repo), {recursive: true, mode: 0o700});
  const until = Date.now() + timeout;
  let release;
  try { release = takeLockFile(lockOf(repo, name), {pollMs: 10, waiting: () => { if (Date.now() > until) throw BUSY; }}); } catch (e) { if (e === BUSY) return null; throw e; }
  try { return fn(); } finally { release(); }
}

// A run is the work of the process that claimed it, named by the one process reference form (launch.mjs). Only the very
// process the reference was issued for is live; a dead or unreadable one is not proof that the run stopped (its children may
// still run), so such a run stays uncertain and nothing is replaced or stopped on its word.
function blockedBy(rec, {inKey, ceiling, now}) {
  if (rec.state !== 'running') return BLOCKING.has(rec.state) ? rec.state : null;
  if (rec.inputs !== inKey) return 'stale';
  return now - rec.startedAt <= (ceiling ?? rec.ceiling) * 1000 && !!rec.child && refOwner(rec.child) === 'owned' ? 'live' : 'uncertain';
}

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

// Claim a generation for this process. Returns {id, state, started}: an existing live or unresolved generation is returned
// with `started: false` and is never replaced by a competing run.
export function begin(repo, options = {}) {
  const {name, inputs} = options;
  if (!name) throw new Error('a verification run needs a plan name');
  const out = under(repo, name, () => {
    const now = Date.now(), rec = readRun(repo, name), seen = rec ? blockedBy(rec, {inKey: keyOf(inputs), ceiling: options.ceiling, now}) : null;
    if (seen) return {id: rec.id, state: seen === 'live' ? 'running' : seen, started: false};
    const generation = (rec?.generation ?? 0) + 1;
    const id = `${String(generation).padStart(4, '0')}-${randomBytes(4).toString('hex')}`;
    const ceiling = options.ceiling ?? rec?.ceiling ?? 600;
    writeRun(repo, name, {version: VERSION, id, generation, name, inputs: keyOf(inputs), request: options.request ?? null, ceiling, owner: 'foreground', state: 'running', startedAt: now, child: processRef(process.pid), ownerPid: process.pid});
    return {id, state: 'running', started: true, generation};
  });
  if (!out) return {id: readRun(repo, name)?.id ?? null, state: 'uncertain', started: false};
  return out;
}

// The result of the current generation without starting one: a live run is reattached, a finished one is recovered from
// disk only when its input identity still matches, and anything uncertain or lost is named as such — never as a pass.
export function recover(repo, options = {}) {
  const {name, inputs} = options;
  if (!name) throw new Error('a verification run needs a plan name');
  const out = under(repo, name, () => {
    const rec = readRun(repo, name);
    if (!rec) return {id: null, state: 'none'};
    const inKey = inputs === undefined ? rec.inputs : keyOf(inputs), seen = rec.inputs !== inKey ? 'stale' : blockedBy(rec, {inKey, ceiling: options.ceiling, now: Date.now()});
    if (seen) return {id: rec.id, state: seen === 'live' ? 'running' : seen};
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
    writeRun(repo, name, {...rec, state, endedAt: Date.now(), output: text, digest: text === null ? null : resultDigest(text), outputPath});
    return {ok: true, id, state, outputPath};
  });
  return out ?? {refused: 'busy'};
}

// A running, uncertain or finished check's state, for status: {id, state, seconds since it started}.
export function checkState(repo, name) {
  const rec = readRun(repo, name);
  return rec && {id: rec.id, state: rec.state, seconds: Math.max(0, Math.round((Date.now() - rec.startedAt) / 1000))};
}

// A plan's run storage is removed when the change ends. A run that may still be starting, running or uncertain holds it:
// nothing is removed while its stop is not proved, and the caller keeps it with the reason. Storage already gone is not reported.
export function forget(repo, {name} = {}) {
  if (!name) return {removed: false};
  return under(repo, name, () => {
    const rec = readRun(repo, name), dir = dirOf(repo, name);
    if (rec && BLOCKING.has(rec.state)) return {removed: false, why: `its check is ${rec.state} (run ${rec.id}), so nothing of it was removed`};
    if (!statSync(dir, {throwIfNoEntry: false})) return {removed: false};
    rmSync(dir, {recursive: true, force: true});
    return {removed: true};
  }) ?? {removed: false, why: 'its storage is claimed by another process'};
}
