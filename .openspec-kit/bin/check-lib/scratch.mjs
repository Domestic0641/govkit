// Scratch repositories built once and copied: a fixture repository costs about a dozen git starts to build, and a checker group
// builds several of the same kind. `makeTemplate(build)` runs `build(dir)` once in a new temporary folder (removed when the process
// exits, also after a failure) and returns that folder; `copyTemplate(template, dest)` copies it to `dest` with `cp -a`, which
// keeps `.git` and every mode, and returns `dest`. A copy is a plain folder: the caller removes it with the rest of its
// temporary files. A worktree is not copied (its `.git` file names an absolute path): add it to the copy afterwards.
// A test-only library; importing it runs nothing.
import {mkdtempSync, mkdirSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {execFileSync} from 'node:child_process';

export function makeTemplate(build) {
  const dir = mkdtempSync(join(tmpdir(), 'osgk-template-'));
  process.on('exit', () => rmSync(dir, {recursive: true, force: true}));
  build(dir);
  return dir;
}
export function copyTemplate(template, dest) {
  mkdirSync(dirname(dest), {recursive: true});
  execFileSync('cp', ['-a', template, dest]);
  return dest;
}
