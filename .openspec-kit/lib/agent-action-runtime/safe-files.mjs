import { chmod, lstat, mkdir, realpath, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname, parse, relative, resolve, sep } from 'node:path';
import process from 'node:process';

function coded(code) { return Object.assign(new Error(code), { code }); }
function components(path) {
  const absolute = resolve(path); const root = parse(absolute).root; const rel = relative(root, absolute);
  const parts = rel ? rel.split(sep) : [];
  return { absolute, paths: parts.reduce((items, part) => [...items, resolve(items.at(-1) ?? root, part)], [root]) };
}
async function inspectDirectory(path, code, permissions = null) {
  const info = await lstat(path);
  if (!info.isDirectory() || info.isSymbolicLink() || await realpath(path) !== path) throw coded(code);
  if (permissions?.owned && process.getuid && info.uid !== process.getuid()) throw coded(code);
  if (permissions?.forbidden !== undefined && (info.mode & permissions.forbidden) !== 0) throw coded(code);
  return info;
}
async function qualifyDirectory(path, code) {
  const { absolute, paths } = components(path);
  for (const candidate of paths) {
    const info = await inspectDirectory(candidate, code);
    if ((info.mode & 0o002) !== 0 && (info.mode & 0o1000) === 0) throw coded(code);
  }
  return absolute;
}
async function ensureDirectory(path, { code, createMode, finalPermissions }) {
  const { absolute, paths } = components(path); let missing = false;
  for (const candidate of paths) {
    if (!missing) {
      try {
        const info = await inspectDirectory(candidate, code);
        if ((info.mode & 0o002) !== 0 && (info.mode & 0o1000) === 0) throw coded(code);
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
async function inspectOwned(path, kind, mode, repairMode = true) {
  const code = `unsafe-${kind}`; const absolute = resolve(path);
  await qualifyDirectory(dirname(absolute), `unsafe-${kind}-path`);
  const info = await lstat(absolute);
  if ((kind === 'directory' && !info.isDirectory()) || (kind === 'file' && !info.isFile()) || info.isSymbolicLink()) throw coded(code);
  if ((info.mode & 0o077) !== 0 || (process.getuid && info.uid !== process.getuid())) throw coded(code);
  if (repairMode && (info.mode & 0o777) !== mode) await chmod(absolute, mode);
  return absolute;
}

export async function privateFile(path) { return inspectOwned(path, 'file', 0o600); }

export async function privateDirectory(path, code = 'unsafe-directory-path') {
  const { absolute, info } = await ensureDirectory(path, { code, createMode: 0o700, finalPermissions: { owned: true, forbidden: 0o077 } });
  if ((info.mode & 0o777) !== 0o700) await chmod(absolute, 0o700);
  return absolute;
}

export async function projectDirectory(path) {
  return (await ensureDirectory(path, { code: 'unsafe-snapshot-path', createMode: 0o755, finalPermissions: { owned: true, forbidden: 0o022 } })).absolute;
}

export async function containedPrivatePath(root, path) {
  const actualRoot = await privateDirectory(root); const absolute = resolve(path); const rel = relative(actualRoot, absolute);
  if (!rel || rel === '..' || rel.startsWith(`..${sep}`) || rel.includes('\0')) throw coded('unsafe-contained-path');
  const parent = dirname(absolute);
  if (parent !== actualRoot) await privateDirectory(parent);
  if (await realpath(parent) !== parent) throw coded('unsafe-contained-path');
  return absolute;
}

export async function atomicPrivateWrite(root, path, content) {
  const target = await containedPrivatePath(root, path); const temporary = `${target}.${process.pid}.${Date.now()}.tmp`;
  try {
    try { await inspectOwned(target, 'file', 0o600, false); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    await writeFile(temporary, content, { mode: 0o600, flag: 'wx' });
    await inspectOwned(temporary, 'file', 0o600); await rename(temporary, target); await inspectOwned(target, 'file', 0o600, false);
  } catch (error) {
    await unlink(temporary).catch(() => {}); throw error;
  }
  return target;
}
