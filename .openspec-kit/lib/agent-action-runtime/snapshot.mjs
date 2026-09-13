import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { validateFrame } from './contracts.mjs';
import { renderReadableYaml } from './yaml.mjs';

function ordered(value) { if (Array.isArray(value)) return value.map(ordered); if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((key) => [key, ordered(value[key])])); return value; }
export function validateSnapshot(snapshot) {
  if (!snapshot || snapshot.schema !== 'osgk-governed-frame-snapshot/v1') throw new Error('snapshot-invalid');
  validateFrame(snapshot.frame);
  if (!Array.isArray(snapshot.contributionRecords) || snapshot.contributionRecords.some((item) => !item.path || !item.action)) throw new Error('checkpoint-attribution-required');
  if ('sessionStatus' in snapshot || 'containingCommit' in snapshot) throw new Error('transient-or-unknown-snapshot-field');
  return snapshot;
}
export async function writeSnapshot(root, snapshot) {
  validateSnapshot(snapshot); const path = resolve(root, '.osgk/governed-frame.yaml'); await mkdir(dirname(path), { recursive: true });
  await writeFile(path, renderReadableYaml(ordered(snapshot))); return path;
}
