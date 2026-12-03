// osgk integrate (C6 design D4): integrates one change's completion commit into the default, with the guards before any
// effect. Run by change.complete's archived route, and callable on its own with the same guards. With --json the result
// record only; otherwise the record and the rest of the command's Definition in framework.md.
// Usage: node bin/integrate.mjs <name> --completion <commit> [--repo <path>] [--json]
// Exit codes: 0 integrated or already integrated; 1 stopped (the code and reason are in the record); 2 a usage error.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {integrate, renderIntegrate} from './lib/integrate.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/integrate.mjs <name> --completion <commit> [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/integrate.mjs'), 'integrate');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {repo: process.cwd()}; let json = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--json') json = true;
    else if (['--completion', '--repo'].includes(argv[i]) && argv[i + 1] !== undefined) o[argv[i].slice(2)] = argv[++i];
    else if (!argv[i].startsWith('--') && !o.name) o.name = argv[i];
    else { console.error(`unknown argument "${argv[i]}"${didYouMean(argv[i], usage)}\n${usage}`); process.exit(2); }
  }
  if (!o.name || !o.completion) { console.error(usage); process.exit(2); }
  const r = integrate(o);
  console.log(json ? JSON.stringify(r, null, 2) : withContract(renderIntegrate(r), 'integrate'));
  process.exit(['integrated', 'already-integrated'].includes(r.status) ? 0 : 1);
}
