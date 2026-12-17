// Pure verification-run helpers: constants and classification, key and generation naming, and the state-transition decision.
// No I/O imports.
export const VERSION = 1;
export const TERMINAL = new Set(['passed', 'failed', 'timed out']);
// States from which nothing may be replaced: the work may still be running, or its stop is not proved.
export const BLOCKING = new Set(['starting', 'running', 'uncertain']);
export const isTerminal = state => TERMINAL.has(state);
export const isBlocking = state => BLOCKING.has(state);

// The run key of an input: a string is its own key, anything else is fingerprinted by the caller-supplied hash.
export const runKey = (inputs, fingerprint) => typeof inputs === 'string' ? inputs : fingerprint(inputs);
// A generation id: its padded generation number and the caller's random suffix.
export const generationId = (generation, suffix) => `${String(generation).padStart(4, '0')}-${suffix}`;
// The output artifact name of a generation.
export const artifactName = id => `${id}.log`;
// The plan names of runs from listed folder entries: a directory that is not a claim and holds a run record.
export const runNamesFrom = entries => entries.filter(e => e.isDir && !e.name.endsWith('.claim') && e.hasRun).map(e => e.name);

// A state the host can establish: 'live', 'stopped' (proved), or 'unknown'. Anything else is unknown, never stopped.
export const liveness = (host, child) => {
  if (!child) return 'unknown';
  let s; try { s = host.state(child); } catch { return 'unknown'; }
  return s === 'live' || s === 'stopped' ? s : 'unknown';
};

// The decision for a record read under the lock: what the current generation is, and whether a new one may start.
export function inspect(rec, {inKey, host, options, now}) {
  if (rec.state === 'starting') return {blocked: rec.state};
  if (rec.state === 'uncertain') {
    if (rec.child && liveness(host, rec.child) === 'stopped') return {finished: {...rec, state: 'lost', endedAt: now}, safe: true};
    return {blocked: 'uncertain'};
  }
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
