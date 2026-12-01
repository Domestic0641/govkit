// Usage (from the change's worktree root): node compare-inventory.mjs [--cold]
// Prints the JSON of the old kit's (primary checkout) and the new kit's (this worktree's) inventory(<worktree>, 'fast-state-commands',
// {date: '2026-12-01'}), whether they are equal, and the new inventory's time. --cold first evicts every tracked Markdown file of the
// worktree and the repository's pack files from the page cache (posix_fadvise DONTNEED; no root needed). Read-only.
import {execFileSync} from 'node:child_process';
import {resolve, join} from 'node:path';
import {pathToFileURL} from 'node:url';
const here = resolve('.'), primary = resolve(execFileSync('git', ['rev-parse', '--git-common-dir'], {encoding: 'utf8'}).trim(), '..');
const load = root => import(pathToFileURL(join(root, '.openspec-kit/bin/lib/link-inventory.mjs')).href);
const [oldK, newK] = [await load(primary), await load(here)];
const args = ['fast-state-commands', {date: '2026-12-01'}];
const a = oldK.inventory(here, ...args);   // the old kit first, so the new kit's timing below is not helped by its reads... then evicted if cold
if (process.argv.includes('--cold')) {
  const gitDir = resolve(execFileSync('git', ['rev-parse', '--git-common-dir'], {encoding: 'utf8'}).trim());
  const files = execFileSync('git', ['ls-files', '-z', '*.md'], {encoding: 'utf8'}).split('\0').filter(Boolean).map(f => resolve(f));
  execFileSync('sh', ['-c', 'ls "$1"/objects/pack/* 2>/dev/null', 'x', gitDir], {encoding: 'utf8'}).split('\n').filter(Boolean).forEach(f => files.push(f));
  execFileSync('python3', ['-c', "import os,sys\nfor p in sys.argv[1:]:\n    try:\n        fd=os.open(p,os.O_RDONLY); os.posix_fadvise(fd,0,0,os.POSIX_FADV_DONTNEED); os.close(fd)\n    except OSError: pass", ...files]);
}
const t0 = process.hrtime.bigint(), b = newK.inventory(here, ...args), ms = Number(process.hrtime.bigint() - t0) / 1e6;
const ja = JSON.stringify(a, null, 1), jb = JSON.stringify(b, null, 1);
console.log(`old inventory: ${ja.split('\n').length} lines, ${a.links?.length ?? 0} links, ${a.incoming?.length ?? 0} incoming, ${a.dependencies?.length ?? 0} dependencies`);
console.log(`new inventory: ${jb.split('\n').length} lines, ${b.links?.length ?? 0} links, ${b.incoming?.length ?? 0} incoming, ${b.dependencies?.length ?? 0} dependencies`);
console.log(ja === jb ? 'equal' : 'differs');
console.log(`new inventory time (${process.argv.includes('--cold') ? 'cold' : 'warm'}): ${(ms / 1000).toFixed(3)} s`);
if (process.argv.includes('--json')) console.log(ja);
process.exit(ja === jb ? 0 : 1);
