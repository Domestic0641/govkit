// osgk plan-readiness <name> (change change-write-and-planning-review, design D4). Read-only: whether the change's plan in its
// worktree is ready for review, with one exact line for each failing check. Run from the change's worktree or the primary
// checkout; the worktree is the one that holds change/<name>.
// Usage: node bin/plan-readiness.mjs <name> [--repo <path>] [--json]
// Exit codes: 0 ready; 1 not ready or refused; 2 bad usage.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {readiness, render} from './lib/readiness.mjs';
import {worktreeVerify} from './lib/change-place.mjs';
import {placement} from './lib/action-admission.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: osgk plan-readiness <name> [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const a = process.argv.slice(2), json = a.includes('--json'); let repo = process.cwd(); const pos = [];
  for (let i = 0; i < a.length; i++) { if (a[i] === '--json') continue; if (a[i] === '--repo' && a[i + 1]) { repo = a[++i]; continue; } if (a[i] === 'help' || a[i] === '--help') { console.log(USAGE); process.exit(0); } if (a[i].startsWith('--')) { console.error(`unknown argument "${a[i]}"${didYouMean(a[i], USAGE)}\n${USAGE}`); process.exit(2); } pos.push(a[i]); }
  if (pos.length !== 1) { console.error(USAGE); process.exit(2); }
  try {
    const primary = placement(repo).primary, wt = worktreeVerify(primary, pos[0]).path;
    const r = readiness({repo: primary, wt, name: pos[0]});
    console.log(json ? JSON.stringify(r, null, 2) : render(r)); process.exit(r.ok ? 0 : 1);
  } catch (e) { console.error(`refused (stop): ${e.message.split('\n')[0]}`); process.exit(1); }
}
