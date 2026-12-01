// Usage (from the change's worktree root): node compare-index.mjs
// Compares findSessionFile of the old kit (the primary checkout's) and the new kit (this worktree's), inside withPaseoCache, for every
// reference whose osgk.session entry sits in a record file of this repository's places (this worktree and the primary checkout).
// Prints `same: <n>` or each difference (references and file names only, no content). Read-only.
import {execFileSync} from 'node:child_process';
import {readdirSync, readFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const here = resolve('.'), primary = resolve(execFileSync('git', ['rev-parse', '--git-common-dir'], {encoding: 'utf8'}).trim(), '..');
const load = root => import(pathToFileURL(join(root, '.openspec-kit/bin/lib/session-adapter.mjs')).href);
const [oldK, newK] = [await load(primary), await load(here)];
const env = process.env, root = newK.sessionsRoot(env);
const refs = new Map();   // place -> Set of references, from a plain scan of the place's folders (independent of both kits)
for (const place of new Set([here, primary])) {
  const set = new Set(); refs.set(place, set);
  for (const d of readdirSync(root)) {
    let files = []; try { files = readdirSync(join(root, d)).filter(f => f.endsWith('.jsonl')); } catch { continue; }
    if (!files.length) continue;
    let cwd; try { cwd = JSON.parse(readFileSync(join(root, d, files[0]), 'utf8').split('\n', 1)[0]).cwd; } catch { continue; }
    if (cwd !== place) continue;
    for (const f of files) for (const line of readFileSync(join(root, d, f), 'utf8').split('\n')) {
      if (!line.includes('osgk.session')) continue;
      try { const e = JSON.parse(line); if (e.customType === 'osgk.session' && e.data?.reference) set.add(e.data.reference); } catch {}
    }
  }
}
let n = 0, diffs = [];
for (const [place, set] of refs) {
  const a = oldK.withPaseoCache(() => [...set].map(r => [r, oldK.findSessionFile(r, place, env)]));
  const b = newK.withPaseoCache(() => [...set].map(r => [r, newK.findSessionFile(r, place, env)]));
  a.forEach(([r, f], i) => { n++; if (f !== b[i][1]) diffs.push(`${r}: old ${f}, new ${b[i][1]}`); });
}
if (diffs.length) { console.log(diffs.join('\n')); process.exit(1); }
console.log(`same: ${n}`);
