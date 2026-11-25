// osgk active-change-paths (C3b design D6). Read-only: no fetch, no checkout, no write. With --json only the result is printed; otherwise the result and the rest of the command's
// Definition in framework.md.
// Usage: node bin/active-change-paths.mjs [<path>…] [--repo <path>] [--remote <name>] [--json]
// Exit codes: 0 done; 1 refused, stopped or not clear (one line, or the result); 2 unknown option.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import * as CP from './lib/change-place.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/active-change-paths.mjs [<path>…] [--repo <path>] [--remote <name>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/active-change-paths.mjs'), 'active-change-paths');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {repo: process.cwd(), remote: 'origin', pos: []};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], v = argv[i + 1];
    if (a === '--json') continue;
    if (['--repo', '--remote', '--type', '--base', '--idea'].includes(a) && v !== undefined) { o[a.slice(2)] = v; i++; continue; }
    if (a === '--deltas-only') { o.deltasOnly = true; continue; }
    if (a.startsWith('--')) { console.error(`unknown argument "${a}"${didYouMean(a, usage)}\n${usage}`); process.exit(2); }
    o.pos.push(a);
  }
  const out = (r, text, ok = true) => { console.log(json ? JSON.stringify(r, null, 2) : withContract(text, 'active-change-paths')); process.exit(ok ? 0 : 1); };
  const refuse = m => { console.error(`refused (stop): ${m}`); process.exit(1); };
  try {
    const r = CP.activeChangePaths(o.repo, o.pos, {remote: o.remote}); out(r, CP.renderPaths(r));
  } catch (e) { refuse(e.message.split('\n')[0]); }
}
