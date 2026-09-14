import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parseReadableYaml } from './yaml.mjs';

const MODES = new Set(['full-governance', 'confirmed-frame']);

export async function loadGovernanceSafety(root, ownerOverride = null) {
  if (ownerOverride !== null) {
    if (!MODES.has(ownerOverride)) throw Object.assign(new Error('governance-safety-override-invalid'), { code: 'governance-safety-override-invalid' });
    return { mode: ownerOverride, source: 'current-owner-direction', diagnostic: null };
  }
  try {
    const value = parseReadableYaml(await readFile(resolve(root, '.osgk/config.yaml'), 'utf8')).governanceSafety;
    if (!MODES.has(value)) return { mode: 'full-governance', source: 'safe-default', diagnostic: 'missing-or-malformed-governanceSafety' };
    return { mode: value, source: 'project-config', diagnostic: null };
  } catch (error) {
    if (error.code === 'ENOENT') return { mode: 'full-governance', source: 'safe-default', diagnostic: 'configuration-absent' };
    return { mode: 'full-governance', source: 'safe-default', diagnostic: 'configuration-malformed' };
  }
}
