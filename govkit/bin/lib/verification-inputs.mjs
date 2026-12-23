// The identity of what a verification result was produced from: the one canonical input record shared by every consumer
// (the check, the recorded evidence, the run lifecycle and the merge's covered check). A versioned record holds the exact
// checked tracked snapshot (the code id, the plan's own folder left out), the effective check definition and settings as
// they stand on the trusted default branch (never the candidate's own wider or weaker copy), the plan review's base commit,
// the default branch's tip, the checker's identity and the relevant execution environment. A proof's record adds that
// Proof line's own command and expectation. Two records are the same evidence only when their fingerprints are equal;
// nothing here guesses, and a record that cannot be read is not an input at all.
import {createHash} from 'node:crypto';
import {codeId, readAt, commitOf} from './git-store.mjs';
import {defaultOrHead} from './inputs.mjs';
import {CONFIG_FILE} from './config.mjs';
import {VERSION} from './deliver-core.mjs';

export const CHECKER = 'govkit/proof-results-v1';

// A stable serialization: object keys sorted, so that equal records always have one fingerprint.
const stable = v => {
  if (Array.isArray(v)) return `[${v.map(stable).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map(k => `${JSON.stringify(k)}:${stable(v[k])}`).join(',')}}`;
  return JSON.stringify(v ?? null);
};
export const fingerprint = v => createHash('sha256').update(stable(v)).digest('hex');
// The environment part of a record: the fingerprint of no extra environment (kept so that recorded inputs stay the same evidence).
const NO_ENV = fingerprint({});

// The trusted default: the settings a change is checked against whatever its own branch says.
export function trustRef(repo) {
  try { return defaultOrHead(repo); } catch { return 'HEAD'; }
}
export function trustedSettings(repo) {
  const ref = trustRef(repo);
  return {ref, text: readAt(repo, ref, CONFIG_FILE)};
}

// The project's inputs for a pinned candidate. `snapshot`: the code id already computed by the caller (one git read, shared).
export function projectInputs(repo, {name, base = null, snapshot = null, settings = undefined} = {}) {
  const code = snapshot ?? codeId(repo, name, 'HEAD');
  const text = settings === undefined ? trustedSettings(repo).text : settings;
  let onto = null;
  try { onto = commitOf(repo, trustRef(repo)); } catch { /* an unreadable default branch leaves the base out */ }
  const record = {version: VERSION, code, base: base ?? null, onto, checker: CHECKER, env: NO_ENV, settings: fingerprint(text ?? null)};
  return {...record, id: fingerprint(record)};
}

// One Proof line's inputs: the same candidate and context, with the line's own text. Base, settings and the default tip
// are project-check inputs, not proof inputs: a proof that reads no settings keeps its result when they change.
export function proofInputs(repo, {name, proof, snapshot = null} = {}) {
  const code = snapshot ?? codeId(repo, name, 'HEAD');
  const record = {version: VERSION, code, proof: fingerprint(String(proof ?? '')), checker: CHECKER, env: NO_ENV};
  return {...record, id: fingerprint(record)};
}
