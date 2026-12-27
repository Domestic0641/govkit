// The list of pure modules in govkit/bin/lib/, shared by the boundary test and tools/check.mjs.
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

export const PURE_MODULES = [
  'change-artifact.mjs', 'foot.mjs', 'paths.mjs', 'plan.mjs', 'profiles.mjs',
  'proof-results.mjs', 'refusal.mjs', 'section-hash.mjs', 'suggest.mjs',
  'test-times.mjs', 'yaml.mjs',
];

export const isCoreName = name => name.endsWith('-core.mjs');
export const isPureFile = name => isCoreName(name) || PURE_MODULES.includes(name);

export function pureModulePaths(root = ROOT) {
  return readdirSync(join(root, 'govkit', 'bin', 'lib'))
    .filter(name => name.endsWith('.mjs') && isPureFile(name))
    .sort()
    .map(name => `govkit/bin/lib/${name}`);
}
