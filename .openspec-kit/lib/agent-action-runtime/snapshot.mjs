import { validateFrame } from './contracts.mjs';
import { parseReadableYaml, renderReadableYaml } from './yaml.mjs';
import { frameActionContract } from './interfaces.mjs';
import { verifyCommittedGovernedRecord, writeGovernedRecord } from './records.mjs';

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
  return writeGovernedRecord(root, frameActionContract.governedRecord, rendered);
}

export function verifyCommittedSnapshot(root, snapshot) {
  validateSnapshot(snapshot);
  return verifyCommittedGovernedRecord(root, frameActionContract.governedRecord, renderReadableYaml(ordered(snapshot)));
}
