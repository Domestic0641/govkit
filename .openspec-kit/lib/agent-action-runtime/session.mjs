import { createHash } from 'node:crypto';
import { chmod, lstat, mkdir, readFile, realpath, rename, stat, writeFile } from 'node:fs/promises';
import { tmpdir, userInfo } from 'node:os';
import { dirname, join, resolve, sep } from 'node:path';
import process from 'node:process';
import { validateRecord } from './contracts.mjs';

function coded(code) { return Object.assign(new Error(code), { code }); }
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
  const record = await readExisting(path);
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
  validateRecord(record); if (JSON.stringify(record.binding) !== JSON.stringify(binding)) throw coded('wrong-session');
  const path = sessionPath(binding, env); await safeDirectory(dirname(path)); const prior = await readExisting(path);
  const actual = prior?.revision ?? 0;
  if (actual !== expectedRevision) {
    if (prior && record.revision === prior.revision && JSON.stringify(record) === JSON.stringify(prior)) return { status: 'exact-retry', revision: actual, path };
    throw coded('stale-session-revision');
  }
  if (record.revision !== expectedRevision + 1) throw coded('next-session-revision-required');
  const temporary = `${path}.${process.pid}.tmp`;
  await writeFile(temporary, `${JSON.stringify(record, null, 2)}\n`, { mode: 0o600, flag: 'wx' }); await chmod(temporary, 0o600);
  try { await rename(temporary, path); } catch (error) { throw error; }
  const mode = (await stat(path)).mode & 0o777; if (mode !== 0o600) throw coded('unsafe-session-file');
  return { status: 'updated', revision: record.revision, path };
}
