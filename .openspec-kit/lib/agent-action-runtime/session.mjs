import { createHash } from 'node:crypto';
import { chmod, lstat, mkdir, open, readFile, realpath, rename, stat, unlink, writeFile } from 'node:fs/promises';
import { tmpdir, userInfo } from 'node:os';
import { dirname, join, resolve, sep } from 'node:path';
import process from 'node:process';
import { validateBinding, validateRecord } from './contracts.mjs';

function coded(code) { return Object.assign(new Error(code), { code }); }
const unusableRecordCodes = new Set(['record-invalid','frame-invalid','observation-invalid','compatibility-invalid','session-status-incomplete','session-status-invalid','confirmation-result-invalid','confirmation-context-invalid']);
function isUnusableRecordError(error) { return unusableRecordCodes.has(error.code); }
function digest(value) { return createHash('sha256').update(value).digest('hex'); }
export function bindingKey(binding) { return digest([binding.user, binding.repository, binding.worktree, binding.codexThread, binding.paseoAgent].join('\0')); }
export function runtimeRoot(env = process.env) {
  const base = env.XDG_RUNTIME_DIR || tmpdir();
  return resolve(base, `osgk-${process.getuid?.() ?? userInfo().uid}`, 'sessions');
}
export function sessionPath(binding, env = process.env) { return join(runtimeRoot(env), `${bindingKey(binding)}.json`); }

async function safeDirectory(path) {
  const parent = dirname(path);
  try { await lstat(parent); } catch (error) { if (error.code !== 'ENOENT') throw error; await mkdir(parent, { mode: 0o700 }); }
  await mkdir(path, { mode: 0o700 }).catch((error) => { if (error.code !== 'EEXIST') throw error; });
  for (const candidate of [parent, path]) {
    const info = await lstat(candidate); if (!info.isDirectory() || info.isSymbolicLink() || (info.mode & 0o077) !== 0 || (process.getuid && info.uid !== process.getuid())) throw coded('unsafe-session-directory');
  }
  const info = await lstat(path); if (!info.isDirectory() || info.isSymbolicLink() || (info.mode & 0o077) !== 0 || (process.getuid && info.uid !== process.getuid())) throw coded('unsafe-session-directory');
  const actual = await realpath(path); if (actual !== path) throw coded('unsafe-session-path');
}

async function readExisting(path) {
  try {
    const info = await lstat(path); if (!info.isFile() || info.isSymbolicLink() || (info.mode & 0o077) !== 0 || (process.getuid && info.uid !== process.getuid())) throw coded('unsafe-session-file');
    return validateRecord(JSON.parse(await readFile(path, 'utf8')));
  } catch (error) { if (error.code === 'ENOENT') return null; if (error instanceof SyntaxError) throw coded('malformed-session-state'); throw error; }
}

export async function retrieveSession(binding, env = process.env) {
  if (!binding.user || !binding.repository || !binding.worktree || !binding.codexThread || !binding.paseoAgent) return { status: 'unsupported', diagnostic: 'complete Codex-through-Paseo binding required', record: null };
  const path = sessionPath(binding, env); await safeDirectory(dirname(path));
  let record;
  try { record = await readExisting(path); }
  catch (error) {
    if (isUnusableRecordError(error)) return { status: 'unusable', diagnostic: `${error.code}; reconstruct from current evidence and committed frame`, record: null, path };
    throw error;
  }
  if (!record) return { status: 'missing', diagnostic: 'reconstruct from current evidence and committed frame', record: null, path };
  if (JSON.stringify(record.binding) !== JSON.stringify(binding)) return { status: 'wrong-session', diagnostic: 'ordinary inheritance refused; reconstruct or explicitly adopt', record: null, path };
  return { status: 'candidate', diagnostic: 'semantic confirmation required before reliance', record, path };
}

export async function inspectSessionRecord(path, expectedBinding) {
  const record = await readExisting(path);
  if (!record) return { status: 'missing', record: null };
  if (JSON.stringify(record.binding) !== JSON.stringify(expectedBinding)) return { status: 'wrong-session', record: null, diagnostic: 'ordinary inheritance refused; reconstruct or explicitly adopt' };
  return { status: 'candidate', record };
}

export async function compareAndSwapSession({ binding, expectedRevision, record, env = process.env }) {
  validateBinding(binding); validateRecord(record); if (JSON.stringify(record.binding) !== JSON.stringify(binding)) throw coded('wrong-session');
  const path = sessionPath(binding, env); await safeDirectory(dirname(path)); const lockPath = `${path}.lock`; let lock;
  try { lock = await open(lockPath, 'wx', 0o600); } catch (error) { if (error.code === 'EEXIST') throw coded('session-update-in-progress'); throw error; }
  try {
    let prior;
    try { prior = await readExisting(path); }
    catch (error) {
      if (!isUnusableRecordError(error) || expectedRevision !== 0) throw error;
      prior = null;
    }
    const actual = prior?.revision ?? 0;
    const retry = prior && record.revision === prior.revision && JSON.stringify(record.semanticResult) === JSON.stringify(prior.semanticResult) && JSON.stringify(record.compatibility) === JSON.stringify(prior.compatibility) && JSON.stringify(record.sessionStatus) === JSON.stringify(prior.sessionStatus);
    if (retry) return { status: 'exact-retry', revision: actual, path, record: prior };
    if (actual !== expectedRevision) throw coded('stale-session-revision');
    if (record.revision !== expectedRevision + 1) throw coded('next-session-revision-required');
    const temporary = `${path}.${process.pid}.tmp`;
    await writeFile(temporary, `${JSON.stringify(record, null, 2)}\n`, { mode: 0o600, flag: 'wx' }); await chmod(temporary, 0o600);
    await rename(temporary, path);
    const mode = (await stat(path)).mode & 0o777; if (mode !== 0o600) throw coded('unsafe-session-file');
    return { status: 'updated', revision: record.revision, path, record };
  } finally { await lock.close(); await unlink(lockPath).catch(() => {}); }
}
