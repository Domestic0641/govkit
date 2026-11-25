// osgk project-context (C3b design D5, D6). Read-only: no fetch, no checkout, no write. With --json only the result is printed;
// otherwise the result and the rest of the command's Definition in framework.md.
// Usage: node bin/project-context.mjs [--repo <path>] [--remote <name>] [--json]
// Exit codes: 0 done; 1 refused or stopped (one line); 2 unknown option.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {projectContext, renderContext} from './lib/project.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/project-context.mjs [--repo <path>] [--remote <name>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/project-context.mjs'), 'project-context');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const opts = {}; let repo = process.cwd();
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--json') continue;
    if (argv[i] === '--repo' && argv[i + 1]) { repo = argv[++i]; continue; }
    if (argv[i] === '--remote' && argv[i + 1]) { opts.remote = argv[++i]; continue; }
    console.error(`unknown argument "${argv[i]}"${didYouMean(argv[i], usage)}\n${usage}`); process.exit(2);
  }
  try {
    const r = projectContext(repo, opts);
    if (r.ok === false) { console.error(`limitation (stop): ${r.limitation}`); process.exit(1); }
    console.log(json ? JSON.stringify(r, null, 2) : withContract(renderContext(r), 'project-context'));
  } catch (e) { console.error(`refused (stop): ${e.message.split('\n')[0]}`); process.exit(1); }
}
