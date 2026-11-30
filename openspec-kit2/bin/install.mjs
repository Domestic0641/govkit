// Installs the kit (v2) into a project as a project receives it (design D2). Writes, in the project:
//   .openspec-kit2/ (the paths install-manifest.txt lists, copied unchanged), the `osgk` sh wrapper,
//   .pi/extensions/osgk-session.js (one line re-exporting the session extension) and the static rule block of AGENTS.md.
// Refuses a folder that has .openspec-kit/ (v1) or is not the root of a Git checkout. Commits nothing.
// The folder name .openspec-kit2/ and this layout are provisional until F's kit-update is built.
// Usage: node bin/install.mjs --project <folder> [--json]     Exit: 0 installed; 1 refused; 2 bad usage.
import {readFileSync, writeFileSync, mkdirSync, existsSync, cpSync, chmodSync, rmSync, realpathSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {write as writeBlock} from './agents-block.mjs';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
export {DIR, WRAPPER, EXTENSION} from './lib/entry-files.mjs';
import {DIR, WRAPPER, EXTENSION} from './lib/entry-files.mjs';
export const manifest = (kit = K) => readFileSync(join(kit, 'install-manifest.txt'), 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
// The guard for test sessions (Sb D5): written by `test-env build` only, never by `install`.
export const GUARD = `export {default} from '../../${DIR}/pi/test-guard.js';\n`;

const refuse = m => Object.assign(new Error(`install (owner-action): ${m}`), {code: 1});
export const IGNORED = ['/ideas/', '/follow-ups/'];
export function install(project, kit = K) {
  const root = resolve(project);
  if (existsSync(join(root, '.openspec-kit'))) throw refuse(`${root} has .openspec-kit/: the v1 kit is installed; remove it first`);
  const top = spawnSync('git', ['-C', root, 'rev-parse', '--show-toplevel'], {encoding: 'utf8'});
  if (top.status || realpathSync(top.stdout.trim()) !== realpathSync(root)) throw refuse(`${root} is not the root of a Git checkout`);
  const dest = join(root, DIR), written = [];
  rmSync(dest, {recursive: true, force: true});
  for (const p of manifest(kit)) {
    const from = join(kit, p);
    if (!existsSync(from)) throw refuse(`the manifest lists ${p}, which the kit does not have`);
    cpSync(from, join(dest, p), {recursive: true});
    written.push(`${DIR}/${p}`);
  }
  writeFileSync(join(root, 'osgk'), WRAPPER); chmodSync(join(root, 'osgk'), 0o755); written.push('osgk');
  mkdirSync(join(root, '.pi', 'extensions'), {recursive: true});
  writeFileSync(join(root, '.pi', 'extensions', 'osgk-session.js'), EXTENSION); written.push('.pi/extensions/osgk-session.js');
  writeBlock(join(root, 'AGENTS.md'), dest); written.push('AGENTS.md');
  // C3b D11 (F's kit-update): the drafts of records and follow-ups are never tracked on the project's branches.
  const gi = join(root, '.gitignore'), had = existsSync(gi) ? readFileSync(gi, 'utf8') : '';
  const missing = IGNORED.filter(l => !had.split('\n').some(x => x.trim() === l));
  if (missing.length) { writeFileSync(gi, had + (had && !had.endsWith('\n') ? '\n' : '') + missing.join('\n') + '\n'); written.push('.gitignore'); }
  return {project: root, written};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2), i = argv.indexOf('--project');
  if (argv.includes('--help')) { console.log('usage: node bin/install.mjs --project <folder> [--json]'); process.exit(0); }
  if (i < 0 || !argv[i + 1]) { console.error('usage: node bin/install.mjs --project <folder> [--json]'); process.exit(2); }
  try { const r = install(argv[i + 1]); console.log(argv.includes('--json') ? JSON.stringify(r, null, 2) : `installed into ${r.project}:\n${r.written.map(w => '  ' + w).join('\n')}`); }
  catch (e) { console.error(e.message); process.exit(e.code ?? 1); }
}
