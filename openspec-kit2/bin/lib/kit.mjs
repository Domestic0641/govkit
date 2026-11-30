// Locates the repository the scripts read (the folder that holds `.openspec-kit`: v1 before the cutover, this kit itself after it). Order: --kit <path>, then OSGK_KIT, then a default that works both
// with this workspace beside the kit (../openspec-governance-kit) and with it inside the repository as openspec-kit2/ or .openspec-kit/ (the
// parent directory), then the first ancestor folder that holds .openspec-kit, so scripts under
// roadmaps/<roadmap>/workspace/ find it too. --kit and OSGK_KIT resolve against the current directory.
import {existsSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';

export function kitRoot(root, argv = process.argv) {
  const i = argv.indexOf('--kit');
  if (i > -1 && argv[i + 1]) return resolve(argv[i + 1]);
  if (process.env.OSGK_KIT) return resolve(process.env.OSGK_KIT);
  const beside = resolve(root, '..', 'openspec-governance-kit'), parent = resolve(root, '..');
  const found = [beside, parent].find(d => existsSync(join(d, '.openspec-kit')));
  if (found) return found;
  for (let d = resolve(root); dirname(d) !== d; d = dirname(d)) if (existsSync(join(d, '.openspec-kit'))) return d;
  return beside;
}
