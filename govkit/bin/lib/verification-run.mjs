// One recoverable verification generation for a plan. A run is claimed atomically, in ignored project-owned storage, before
// anything starts; the claim pins the input identity and the command ceiling, a generation is fenced by its id, and a
// durable terminal result is published atomically. A live run is reattached rather than competed with; a claim whose
// launch acknowledgement was lost, or whose process is gone, is reported as uncertain or lost and never as a pass. Output
// stays in the same project-owned folder. Only files this run writes are removed or replaced.
import {readFileSync, writeFileSync, mkdirSync, renameSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {randomBytes} from 'node:crypto';
import {commonDir, git} from './git-store.mjs';
import {fingerprint} from './verification-inputs.mjs';

const VERSION = 1;
const TERMINAL = new Set(['passed', 'failed', 'timed out']);
const root = repo => {
  let dir;
  try { dir = commonDir(repo); } catch { dir = undefined; }
  if (!dir) dir = git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim();
  return join(dir, 'govkit', 'verification');
};
const dirOf = (repo, name) => join(root(repo), name);
const fileOf = (repo, name) => join(dirOf(repo, name), 'run.json');
const keyOf = inputs => typeof inputs === 'string' ? inputs : fingerprint(inputs);
const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };

// The host a foreground run runs on: its liveness is the owning process's. A caller may pass its own {clock, launch, state, stopTree}.
export function defaultHost() {
  return {
    clock: () => Date.now(),
    launch: () => `pid-${process.pid}`,
    state: id => { const m = /^pid-(\d+)$/.exec(String(id ?? '')); return m && alive(Number(m[1])) ? 'live' : 'stopped'; },
    stopTree: () => {}
  };
}
const hostOf = options => options.host ?? defaultHost();
const clockOf = host => typeof host.clock === 'function' ? host.clock() : Date.now();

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

// Claim a generation and launch it. Returns {id, state, started}: an existing live or unresolved generation is returned
// with `started: false` and is never replaced by a competing launch.
export function begin(repo, options = {}) {
  const {name, inputs} = options;
  if (!name) throw new Error('a verification run needs a plan name');
  const host = hostOf(options), now = clockOf(host), inKey = keyOf(inputs);
  let rec = readRun(repo, name);
  if (rec) {
    if (rec.inputs !== inKey && ['starting', 'running', 'uncertain'].includes(rec.state)) return {id: rec.id, state: 'stale', started: false};
    // A run whose launch acknowledgement was lost, or that is still being claimed, is never launched over.
    if (rec.state === 'starting' || rec.state === 'uncertain') return {id: rec.id, state: rec.state, started: false};
    if (rec.state === 'running') {
      if (now - rec.startedAt > rec.ceiling * 1000) {
        host.stopTree(rec.child);
        rec = {...rec, state: 'timed out', endedAt: now};
        writeRun(repo, name, rec);
      } else if (host.state(rec.child) === 'live') return {id: rec.id, state: 'running', started: false};
      else { rec = {...rec, state: 'lost', endedAt: now}; writeRun(repo, name, rec); }
    }
    // A terminal or lost generation is a confirmed safe state; only a live child still blocks a retry.
    if (rec.child && ['running', 'lost'].includes(rec.state) && host.state(rec.child) === 'live') return {id: rec.id, state: 'running', started: false};
  }
  const generation = (rec?.generation ?? 0) + 1;
  const id = `${String(generation).padStart(4, '0')}-${randomBytes(4).toString('hex')}`;
  const ceiling = options.ceiling ?? rec?.ceiling ?? 600;
  const claim = {version: VERSION, id, generation, name, inputs: inKey, ceiling, state: 'starting', startedAt: now, child: null, ownerPid: process.pid};
  writeRun(repo, name, claim);
  try {
    const child = host.launch(claim);
    writeRun(repo, name, {...claim, state: 'running', child: child ?? null});
    return {id, state: 'running', started: true, generation};
  } catch (e) {
    writeRun(repo, name, {...claim, state: 'uncertain', error: String(e?.message ?? e)});
    throw e;
  }
}

// The result of the current generation without starting one: a live run is reattached, a finished one is recovered from
// disk, and anything uncertain, lost or stale is named as such — never as a pass.
export function recover(repo, options = {}) {
  const {name, inputs} = options;
  if (!name) throw new Error('a verification run needs a plan name');
  const host = hostOf(options), now = clockOf(host), rec = readRun(repo, name);
  if (!rec) return {id: null, state: 'none'};
  const inKey = inputs === undefined ? rec.inputs : keyOf(inputs);
  if (rec.state === 'starting' || rec.state === 'uncertain') return {id: rec.id, state: rec.state};
  if (rec.state === 'running') {
    if (inKey !== rec.inputs) return {id: rec.id, state: 'stale'};
    const ceiling = options.ceiling ?? rec.ceiling;
    if (now - rec.startedAt > ceiling * 1000) {
      host.stopTree(rec.child);
      const done = {...rec, state: 'timed out', endedAt: now};
      writeRun(repo, name, done);
      return {id: done.id, state: 'timed out', outputPath: null};
    }
    if (host.state(rec.child) === 'live') return {id: rec.id, state: 'running'};
    const lost = {...rec, state: 'lost', endedAt: now};
    writeRun(repo, name, lost);
    return {id: lost.id, state: 'lost'};
  }
  return {id: rec.id, state: rec.state, output: rec.output ?? null, outputPath: rec.outputPath ?? null};
}

// Publish the terminal result of the generation that claimed it. A later generation's id is not this one: it is refused
// as stale rather than overwriting a newer result.
export function finish(repo, options = {}) {
  const {name, id, state, output = null} = options;
  if (!name || !id) return {refused: 'stale'};
  const host = hostOf(options), now = clockOf(host), rec = readRun(repo, name);
  if (!rec || rec.id !== id) return {refused: 'stale'};
  if (!TERMINAL.has(state)) return {refused: 'invalid-state'};
  if (rec.state !== 'running') return {refused: 'stale'};
  let outputPath = null;
  if (output !== null) {
    outputPath = artifactOf(repo, name, id);
    const tmp = `${outputPath}.tmp-${process.pid}`;
    writeFileSync(tmp, String(output), {mode: 0o600});
    renameSync(tmp, outputPath);
  }
  writeRun(repo, name, {...rec, state, endedAt: now, output: output === null ? null : String(output), outputPath});
  return {ok: true, id, state, outputPath};
}

// Remove one generation's own artifact (never another generation's, never a shared folder).
export function discard(repo, options = {}) {
  const {name, id} = options;
  if (!name || !id) return {removed: false};
  const rec = readRun(repo, name);
  if (!rec || rec.id !== id) return {removed: false};
  try { rmSync(artifactOf(repo, name, id), {force: true}); } catch { /* nothing to remove */ }
  return {removed: true};
}
