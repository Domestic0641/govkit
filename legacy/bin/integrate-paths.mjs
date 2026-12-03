// osgk integrate-paths (C6 design D2). Read-only. With --json the result record only; otherwise the result and the rest of
// the command's Definition in framework.md.
// Usage: node bin/integrate-paths.mjs --tip <C> --base <B> [--expected-default <T>] [--since <tip> --name <change>] [--repo <path>] [--json]
// Exit codes: 0 ok; 1 stopped (the reason is in the record); 2 unknown option.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {integratePaths, renderPaths} from './lib/integrate-paths.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/integrate-paths.mjs --tip <C> --base <B> [--expected-default <T>] [--since <tip> --name <change>] [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/integrate-paths.mjs'), 'integrate-paths');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {repo: process.cwd()}, keys = {'--tip': 'tip', '--base': 'base', '--expected-default': 'expectedDefault', '--since': 'since', '--name': 'name', '--repo': 'repo'};
  let json = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--json') { json = true; continue; }
    const k = keys[argv[i]];
    if (!k || argv[i + 1] === undefined || o[k] !== undefined && k !== 'repo') { console.error(`unknown or repeated argument "${argv[i]}"${didYouMean(argv[i], usage)}\n${usage}`); process.exit(2); }
    o[k] = argv[++i];
  }
  if (o.since && !o.name) { console.error(`--since needs --name <change>\n${usage}`); process.exit(2); }
  const r = integratePaths(o);
  console.log(json ? JSON.stringify(r, null, 2) : withContract(renderPaths(r), 'integrate-paths'));
  process.exit(r.status === 'ok' ? 0 : 1);
}
