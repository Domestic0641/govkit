import { open, readFile, unlink } from 'node:fs/promises';
import { dirname } from 'node:path';
import { sessionPath } from './session.mjs';
import { validateBinding, validateObservation, validateWorkingRecord } from './contracts.mjs';
import { atomicPrivateWrite, privateDirectory, privateDirectoryIfPresent, privateFile } from './safe-files.mjs';

const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
function fail(code, details = {}) { throw Object.assign(new Error(code), { code, ...details }); }
export const STALE = 'Current governance state changed. Run `./osgk governance.confirm-frame` again.';
const INVALID_NOTE = 'The private observation note is malformed or inconsistent. Stop dependent transitions and report this concrete blocker; ordinary confirmation cannot safely repair this note in the current session. Do not delete it or loosen protections.';
const FRESH_SESSION = 'Stop dependent work. The owner must start a genuinely fresh supported agent session in this same qualified workspace; preserve this record and its note untouched.';

export function observationPath(binding, env = process.env) {
  return `${sessionPath(binding, env)}.observation.json`;
}

async function read(path) {
  try {
    await privateFile(path);
    return JSON.parse(await readFile(path, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    if (error instanceof SyntaxError) fail('malformed-session-state');
    throw error;
  }
}

export async function readWorkingSession(binding, env = process.env) {
  validateBinding(binding);
  const path = sessionPath(binding, env);
  if (!await privateDirectoryIfPresent(dirname(path), 'unsafe-session-directory')) return null;
  const record = await read(path);
  if (!record) return null;
  if (record.schema !== 'osgk-working-state-record/v1') fail('unsupported-private-schema', { fix: FRESH_SESSION });
  validateWorkingRecord(record);
  if (record.core.repository !== binding.repository || record.core.worktree !== binding.worktree) fail('working-core-invalid', { fix: FRESH_SESSION });
  if (!same(record.binding, binding)) fail('wrong-session');
  return record;
}

export function validateWorkingObservation(note, binding) {
  const required = ['schema', 'binding', 'generation', 'absent', 'core', 'facts', 'procedure', 'sourceIdentity'];
  if (!note || required.some(key => !Object.hasOwn(note, key)) || Object.keys(note).some(key => !required.includes(key))) {
    fail('observation-note-invalid', { fix: INVALID_NOTE });
  }
  if (note.schema !== 'osgk-working-observation/v1') fail('unsupported-private-schema', { fix: FRESH_SESSION });
  validateBinding(note.binding);
  if (!same(note.binding, binding) || !Number.isSafeInteger(note.generation) || note.generation < 0 || typeof note.absent !== 'boolean') {
    fail('observation-note-invalid', { fix: INVALID_NOTE });
  }
  const core = note.core;
  if (!core || Object.keys(core).length !== 3 || !['repository', 'worktree', 'branch'].every(key => Object.hasOwn(core, key)) ||
      core.repository !== binding.repository || core.worktree !== binding.worktree ||
      !(core.branch === null || typeof core.branch === 'string')) fail('observation-note-invalid', { fix: INVALID_NOTE });
  if (!/^[a-f0-9]{64}$/u.test(note.sourceIdentity) || !['A', 'B', 'C', 'D', 'E'].includes(note.procedure) || !Array.isArray(note.facts)) fail('observation-note-invalid', { fix: INVALID_NOTE });
  const allowed = ['repository.identity', 'worktree.identity', 'git.branch', 'runtime.codex-paseo', 'session.binding', 'target.catalog'];
  const ids = note.facts.map(fact => fact.definition);
  if (new Set(ids).size !== ids.length || ids.some(id => !allowed.includes(id)) || allowed.slice(0, 5).some(id => !ids.includes(id)) ||
      (note.procedure === 'A') !== ids.includes('target.catalog')) fail('observation-note-invalid', { fix: INVALID_NOTE });
  for (const fact of note.facts) validateObservation(fact);
  const factValue = id => note.facts.find(fact => fact.definition === id)?.value;
  if (factValue('repository.identity') !== core.repository || factValue('worktree.identity') !== core.worktree || factValue('git.branch') !== core.branch ||
      !same(factValue('session.binding'), { repository: binding.repository, worktree: binding.worktree, codexThread: binding.codexThread, paseoAgent: binding.paseoAgent })) {
    fail('observation-note-invalid', { fix: INVALID_NOTE });
  }
  return note;
}

export async function withWorkingSession({ binding, env = process.env, run }) {
  validateBinding(binding);
  const path = sessionPath(binding, env);
  // Diagnose incompatible record/note before creating any storage or lock.
  await readWorkingSession(binding, env);
  const notePath = observationPath(binding, env);
  if (await privateDirectoryIfPresent(dirname(path), 'unsafe-session-directory')) {
    const existing = await read(notePath);
    if (existing) validateWorkingObservation(existing, binding);
  }
  await privateDirectory(dirname(path), 'unsafe-session-directory');
  const lockPath = `${path}.lock`;
  let lock;
  try { lock = await open(lockPath, 'wx', 0o600); }
  catch (error) {
    if (error.code === 'EEXIST') fail('session-update-in-progress');
    throw error;
  }
  try {
    const record = await readWorkingSession(binding, env);
    const existing = await read(notePath);
    if (existing) validateWorkingObservation(existing, binding);
    return await run({
      record,
      readNote: async () => {
        const current = await read(notePath);
        if (!current) fail('observation-note-missing', { fix: STALE });
        return validateWorkingObservation(current, binding);
      },
      writeRecord: async value => {
        validateWorkingRecord(value);
        if (!same(value.binding, binding)) fail('wrong-session');
        await atomicPrivateWrite(dirname(path), path, `${JSON.stringify(value, null, 2)}\n`);
      },
      writeNote: async value => {
        validateWorkingObservation(value, binding);
        await atomicPrivateWrite(dirname(path), notePath, `${JSON.stringify(value, null, 2)}\n`);
      },
    });
  } finally {
    await lock.close();
    await unlink(lockPath).catch(() => {});
  }
}

// Only branch drift within the same validated repository/worktree is recoverable.
export function branchContextChanged(record, core) {
  return Boolean(record && record.core.repository === core.repository &&
    record.core.worktree === core.worktree && record.core.branch !== core.branch);
}

export function verifyWorkingObservation(note, record, core) {
  const recovery = branchContextChanged(record, core);
  const currentProcedure = recovery || record?.state === null || !record ? 'A' : { governed: 'B', operate: 'C', direct: 'D', 'read-only': 'E' }[record.state.workingMode];
  if (!same(note.core, core) || (!recovery && !same(record?.core ?? core, core)) || note.generation !== (record?.generation ?? 0) || note.absent !== !record || note.procedure !== currentProcedure) {
    fail('stale-working-observation', { fix: STALE });
  }
}
