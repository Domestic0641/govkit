// osgk cleanup list (C6 design D5): the read-only leftover inventory.
// Usage: node bin/cleanup.mjs list [--for <name>] [--repo <path>] [--json]
// Exit codes: 0 listed; 2 a usage error.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {cleanupList, renderCleanupList, recordCleanupAsks} from './lib/cleanup-list.mjs';
import {caller} from './lib/session-adapter.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/cleanup.mjs list [--for <name>] [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/cleanup.mjs'), 'cleanup');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  if (argv[0] !== 'list') { console.error(usage); process.exit(2); }
  const o = {repo: process.cwd()}; let json = false;
  for (let i = 1; i < argv.length; i++) {
    if (argv[i] === '--json') json = true;
    else if (['--for', '--repo'].includes(argv[i]) && argv[i + 1] !== undefined) o[argv[i].slice(2)] = argv[++i];
    else { console.error(`unknown argument "${argv[i]}"${didYouMean(argv[i], usage)}\n${usage}`); process.exit(2); }
  }
  const r = cleanupList(o);
  recordCleanupAsks(r.items, caller(process.env).reference, process.env);
  console.log(json ? JSON.stringify(r, null, 2) : renderCleanupList(r));
  process.exit(0);
}
