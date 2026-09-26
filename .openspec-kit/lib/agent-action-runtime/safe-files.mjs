import { constants } from 'node:fs';
import { access, lstat, mkdir, realpath, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname, parse, relative, resolve, sep } from 'node:path';
import process from 'node:process';

function coded(code) { return Object.assign(new Error(code), { code }); }
function components(path, boundary = null) {
  const absolute = resolve(path); const root = boundary ? resolve(boundary) : parse(absolute).root; const rel = relative(root, absolute);
  if (rel === '..' || rel.startsWith(`..${sep}`)) throw coded('unsafe-contained-path');
  const parts = rel ? rel.split(sep) : [];
  return { absolute, paths: parts.reduce((items, part) => [...items, resolve(items.at(-1) ?? root, part)], boundary ? [] : [root]) };
}
async function inspectDirectory(path, code, permissions = null) {
  const info = await lstat(path);
  if (!info.isDirectory() || info.isSymbolicLink() || await realpath(path) !== path) throw coded(code);
  if (permissions?.owned && process.getuid && info.uid !== process.getuid()) throw coded(code);
  if (permissions?.forbidden !== undefined && (info.mode & permissions.forbidden) !== 0) throw coded(code);
  return info;
}
async function qualifyDirectory(path, code, boundary = null, rejectWritable = true) {
  const { absolute, paths } = components(path, boundary);
  for (const candidate of paths) {
    const info = await inspectDirectory(candidate, code);
    if (rejectWritable && (info.mode & 0o022) !== 0 && (info.mode & 0o1000) === 0) throw coded(code);
  }
  return absolute;
}
async function ensureDirectory(path, { code, createMode, finalPermissions, boundary = null, rejectWritable = true }) {
  const { absolute, paths } = components(path, boundary); let missing = false;
  for (const candidate of paths) {
    if (!missing) {
      try {
        const info = await inspectDirectory(candidate, code);
        if (rejectWritable && (info.mode & 0o022) !== 0 && (info.mode & 0o1000) === 0) throw coded(code);
        continue;
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        missing = true;
      }
    }
    await mkdir(candidate, { mode: createMode });
    await inspectDirectory(candidate, code, finalPermissions);
  }
  const info = await inspectDirectory(absolute, code, finalPermissions);
  return { absolute, info };
}
async function inspectOwned(path, kind) {
  const code = `unsafe-${kind}`; const absolute = resolve(path);
  await qualifyDirectory(dirname(absolute), `unsafe-${kind}-path`, null, false);
  const info = await lstat(absolute);
  if ((kind === 'directory' && !info.isDirectory()) || (kind === 'file' && !info.isFile()) || info.isSymbolicLink()) throw coded(code);
  if ((info.mode & 0o077) !== 0 || (process.getuid && info.uid !== process.getuid())) throw coded(code);
  return absolute;
}

export async function privateFile(path) { return inspectOwned(path, 'file'); }

export async function privateDirectory(path, code = 'unsafe-directory-path') {
  const { absolute } = await ensureDirectory(path, { code, createMode: 0o700, finalPermissions: { owned: true, forbidden: 0o077 }, rejectWritable: false });
  return absolute;
}
export async function privateDirectoryIfPresent(path, code = 'unsafe-directory-path') {
  try {
    const absolute=await qualifyDirectory(path,code,null,false);
    await inspectOwned(absolute,'directory');
    return true;
  } catch (error) { if (error.code==='ENOENT') return false; throw error; }
}

export async function projectDirectory(root, path, code = 'unsafe-snapshot-path') {
  const absolute = (await ensureDirectory(path, { code, createMode: 0o755, finalPermissions: null, boundary: root, rejectWritable: false })).absolute;
  try { await access(absolute, constants.W_OK); } catch { throw coded(code); }
  return absolute;
}

async function qualifyContainedPath(root, path, create) {
  const actualRoot = create ? await privateDirectory(root) : await inspectOwned(root, 'directory'); const absolute = resolve(path); const rel = relative(actualRoot, absolute);
  if (!rel || rel === '..' || rel.startsWith(`..${sep}`) || rel.includes('\0')) throw coded('unsafe-contained-path');
  const parent = dirname(absolute);
  if (parent !== actualRoot) {
    if (create) await privateDirectory(parent);
    else {
      let candidate = actualRoot;
      for (const part of relative(actualRoot, parent).split(sep)) { candidate = resolve(candidate, part); await inspectOwned(candidate, 'directory'); }
    }
  }
  if (await realpath(parent) !== parent) throw coded('unsafe-contained-path');
  return absolute;
}
export async function containedPrivatePath(root, path) { return qualifyContainedPath(root, path, true); }
export async function existingContainedPrivatePath(root, path) { return qualifyContainedPath(root, path, false); }

export async function projectFile(root, path, code = 'unsafe-snapshot-path') {
  const absolute = resolve(path); await qualifyDirectory(dirname(absolute), code, root, false); const info = await lstat(absolute);
  if (!info.isFile() || info.isSymbolicLink()) throw coded(code);
  return absolute;
}

export async function atomicPrivateWrite(root, path, content) {
  const target = await containedPrivatePath(root, path); const temporary = `${target}.${process.pid}.${Date.now()}.tmp`; let ownsTemporary = false;
  try {
    try { await inspectOwned(target, 'file'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    await writeFile(temporary, content, { mode: 0o600, flag: 'wx' }); ownsTemporary = true;
    await inspectOwned(temporary, 'file'); await rename(temporary, target); await inspectOwned(target, 'file');
  } catch (error) {
    if (ownsTemporary) await unlink(temporary).catch(() => {}); throw error;
  }
  return target;
}
