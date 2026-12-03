// osgk checkpoint-publish (C6 design D2, task 10.1): publishes a topic checkpoint or the `ideas` branch under the publication
// policy and reads the remote ref back. Publishing only; --receive is deferred, because nothing calls it.
// Usage: node bin/checkpoint-publish.mjs <ref> [--remote <name>] [--repo <path>] [--json]
// Exit codes: 0 published; 1 not-published (the reason is in the record); 2 a usage error.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {checkpointPublish, renderPublish} from './lib/publish.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/checkpoint-publish.mjs <ref> [--remote <name>] [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/checkpoint-publish.mjs'), 'checkpoint-publish');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {repo: process.cwd()}; let json = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--json') json = true;
    else if (['--remote', '--repo'].includes(argv[i]) && argv[i + 1] !== undefined) o[argv[i].slice(2)] = argv[++i];
    else if (argv[i] === '--receive') { console.error('checkpoint-publish --receive is not built (deferred: nothing calls it)'); process.exit(2); }
    else if (!argv[i].startsWith('--') && !o.ref) o.ref = argv[i];
    else { console.error(`unknown argument "${argv[i]}"${didYouMean(argv[i], usage)}\n${usage}`); process.exit(2); }
  }
  if (!o.ref) { console.error(usage); process.exit(2); }
  const r = checkpointPublish(o);
  console.log(json ? JSON.stringify(r, null, 2) : withContract(renderPublish(r), 'checkpoint-publish'));
  process.exit(r.status === 'published' ? 0 : 1);
}
