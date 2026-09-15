import { execFileSync } from 'node:child_process';
import { lstat, realpath, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve } from 'node:path';
import process from 'node:process';
import { projectDirectory, projectFile } from './safe-files.mjs';

function recordPath(root, declaration) {
  if (!declaration?.path || declaration.path.startsWith('/') || declaration.path.includes('\\') || declaration.path.split('/').includes('..')) throw new Error('governed-record-path-invalid');
  const absolute = resolve(root, declaration.path); const rel = relative(resolve(root), absolute);
  if (rel === '..' || rel.startsWith('../')) throw new Error('governed-record-path-invalid');
  return absolute;
}

export async function writeGovernedRecord(root, declaration, content) {
  if (typeof declaration?.schema !== 'string' || !declaration.schema || typeof declaration.validate !== 'function') throw new Error('governed-record-validator-required');
  declaration.validate(content);
  const unsafe = declaration.errorCode ?? 'unsafe-governed-record-path';
  const actualRoot = await realpath(root); const path = recordPath(actualRoot, declaration); const directory = dirname(path);
  await projectDirectory(actualRoot, directory, unsafe); const info = await lstat(directory);
  if (!info.isDirectory() || info.isSymbolicLink() || (process.getuid && info.uid !== process.getuid()) || await realpath(directory) !== directory) throw new Error(unsafe);
  try { await projectFile(actualRoot, path, unsafe); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const temporary = `${path}.${process.pid}.tmp`; let ownsTemporary = false;
  try { await writeFile(temporary, content, { mode: 0o644, flag: 'wx' }); ownsTemporary = true; await rename(temporary, path); }
  catch (error) { if (ownsTemporary) await unlink(temporary).catch(() => {}); throw error; }
  return path;
}

export function verifyCommittedGovernedRecord(root, declaration, expectedContent) {
  const path = recordPath(root, declaration); const rel = relative(resolve(root), path).replaceAll('\\', '/');
  const committed = execFileSync('git', ['-C', root, 'show', `HEAD:${rel}`]);
  const expected = Buffer.isBuffer(expectedContent) ? expectedContent : Buffer.from(expectedContent);
  if (!committed.equals(expected)) throw new Error('governed-record-commit-mismatch');
  return { path: rel, bytes: committed.length };
}
