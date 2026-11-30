// osgk review-baseline (C5 design D7). Read-only: reads change/<name>'s commits and its ledger at the tip; writes nothing.
// With --json only the result is printed; otherwise the result and the rest of the command's Definition in framework.md.
// Usage: node bin/review-baseline.mjs <name> [--repo <path>] [--json]
// Exit codes: 0 done; 1 refused (one line naming the cause); 2 unknown option.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {reviewBaseline, renderBaseline} from './lib/git-changes.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/review-baseline.mjs <name> [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/review-baseline.mjs'), 'review-baseline');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  let repo = process.cwd(); const pos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') continue;
    if (a === '--repo' && argv[i + 1] !== undefined) { repo = argv[++i]; continue; }
    if (a.startsWith('--')) { console.error(`unknown argument "${a}"${didYouMean(a, usage)}\n${usage}`); process.exit(2); }
    pos.push(a);
  }
  if (pos.length !== 1) { console.error(usage); process.exit(2); }
  try { const r = reviewBaseline(repo, pos[0]); console.log(json ? JSON.stringify(r, null, 2) : withContract(renderBaseline(r), 'review-baseline')); }
  catch (e) { console.error(/^[a-z-]+ \((stop|retry-safe)\)/.test(e.message) ? e.message.split('\n')[0] : `refused (stop): ${e.message.split('\n')[0]}`); process.exit(1); }
}
