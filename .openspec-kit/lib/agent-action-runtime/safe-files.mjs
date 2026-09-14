import { chmod, lstat, mkdir, realpath, rename, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve } from 'node:path';
import process from 'node:process';

function coded(code) { return Object.assign(new Error(code), { code }); }

async function owned(path, kind, mode) {
  const info = await lstat(path);
  if ((kind === 'directory' && !info.isDirectory()) || (kind === 'file' && !info.isFile()) || info.isSymbolicLink()) throw coded(`unsafe-${kind}`);
  if ((info.mode & 0o077) !== 0 || (process.getuid && info.uid !== process.getuid())) throw coded(`unsafe-${kind}`);
  if ((info.mode & 0o777) !== mode) await chmod(path, mode);
  return path;
}

export async function privateFile(path) { return owned(path, 'file', 0o600); }

export async function privateDirectory(path) {
  const absolute = resolve(path); const parent = dirname(absolute);
  await mkdir(parent, { recursive: true, mode: 0o700 });
  await mkdir(absolute, { recursive: false, mode: 0o700 }).catch((error) => { if (error.code !== 'EEXIST') throw error; });
  await owned(absolute, 'directory', 0o700);
  if (await realpath(absolute) !== absolute) throw coded('unsafe-directory-path');
  return absolute;
}

export async function containedPrivatePath(root, path) {
  const actualRoot = await privateDirectory(root); const absolute = resolve(path); const rel = relative(actualRoot, absolute);
  if (!rel || rel === '..' || rel.startsWith('../') || rel.includes('\0')) throw coded('unsafe-contained-path');
  const parent = dirname(absolute);
  if (parent !== actualRoot) await privateDirectory(parent);
  if (await realpath(parent) !== parent) throw coded('unsafe-contained-path');
  return absolute;
}

export async function atomicPrivateWrite(root, path, content) {
  const target = await containedPrivatePath(root, path); const temporary = `${target}.${process.pid}.${Date.now()}.tmp`;
  try {
    await writeFile(temporary, content, { mode: 0o600, flag: 'wx' });
    await owned(temporary, 'file', 0o600); await rename(temporary, target); await owned(target, 'file', 0o600);
  } catch (error) {
    await import('node:fs/promises').then(({ unlink }) => unlink(temporary).catch(() => {})); throw error;
  }
  return target;
}
