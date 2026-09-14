import { lstat, realpath, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve } from 'node:path';
import process from 'node:process';
import { validateFrame } from './contracts.mjs';
import { parseReadableYaml, renderReadableYaml } from './yaml.mjs';
import { projectDirectory, projectFile } from './safe-files.mjs';

function ordered(value) { if (Array.isArray(value)) return value.map(ordered); if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((key) => [key, ordered(value[key])])); return value; }
export function validateSnapshot(snapshot) {
  if (!snapshot || snapshot.schema !== 'osgk-governed-frame-snapshot/v1') throw new Error('snapshot-invalid');
  validateFrame(snapshot.frame);
  if (!Array.isArray(snapshot.contributionRecords) || snapshot.contributionRecords.some((item) => !item.path || !item.action || item.path.startsWith('/') || item.path.includes('\\') || item.path.split('/').includes('..'))) throw new Error('checkpoint-attribution-required');
  if ('sessionStatus' in snapshot || 'containingCommit' in snapshot) throw new Error('transient-or-unknown-snapshot-field');
  return snapshot;
}
export async function writeSnapshot(root, snapshot) {
  validateSnapshot(snapshot); const rendered = renderReadableYaml(ordered(snapshot)); const reparsed = parseReadableYaml(rendered); validateSnapshot(reparsed);
  if (JSON.stringify(ordered(reparsed)) !== JSON.stringify(ordered(snapshot))) throw new Error('snapshot-roundtrip-meaning-changed');
  const actualRoot = await realpath(root); const directory = resolve(actualRoot, '.osgk'); const path = resolve(directory, 'governed-frame.yaml');
  if (relative(actualRoot, path).startsWith('../')) throw new Error('unsafe-snapshot-path');
  await projectDirectory(actualRoot, directory); const info = await lstat(directory);
  if (!info.isDirectory() || info.isSymbolicLink() || (process.getuid && info.uid !== process.getuid()) || await realpath(directory) !== directory) throw new Error('unsafe-snapshot-path');
  try { await projectFile(actualRoot, path); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const temporary = `${path}.${process.pid}.tmp`; let ownsTemporary = false;
  try { await writeFile(temporary, rendered, { mode: 0o644, flag: 'wx' }); ownsTemporary = true; await rename(temporary, path); }
  catch (error) { if (ownsTemporary) await unlink(temporary).catch(() => {}); throw error; }
  return path;
}
