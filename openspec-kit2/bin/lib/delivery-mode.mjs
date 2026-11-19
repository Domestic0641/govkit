// The delivery mode of a card (W3 design D1): one word in `osgk-delivery-mode`, in the git common directory of the repository the
// command runs in (`git rev-parse --git-common-dir`). Absent means `parts`. Any other value is an error that names the file.
// It exists for the comparison of W3 and is removed with the modes it selects. Names no harness.
import {readFileSync, existsSync} from 'node:fs';
import {resolve, join} from 'node:path';
import {spawnSync} from 'node:child_process';

export const MODES = ['parts', 'by-name', 'steps', 'harness'];
export const MODE_FILE = 'osgk-delivery-mode';

// The setting file's path for the repository at `cwd`, or null when `cwd` is in no git repository.
export function modeFile(cwd = process.cwd()) {
  const r = spawnSync('git', ['rev-parse', '--git-common-dir'], {cwd, encoding: 'utf8'});
  if (r.status !== 0) return null;
  return join(resolve(cwd, r.stdout.trim()), MODE_FILE);
}
// The mode: one of MODES. Throws an Error naming the file when its value is not one of them.
export function deliveryMode(cwd = process.cwd()) {
  const file = modeFile(cwd);
  if (!file || !existsSync(file)) return 'parts';
  const v = readFileSync(file, 'utf8').trim();
  if (!MODES.includes(v)) throw new Error(`bad-delivery-mode (stop): ${file} holds "${v}"; it must hold one word: ${MODES.join(', ')}. Remove the file for the default, parts.`);
  return v;
}
