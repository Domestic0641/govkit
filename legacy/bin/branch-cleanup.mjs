// osgk branch-cleanup (C6 design D5): removes a merged branch and its worktree on one of two releases, and lists the rest.
// Without --release it removes nothing the owner has not released by name (each branch, once; on the owner's turn); --dry-run is the read-only inventory.
// Usage: node bin/branch-cleanup.mjs [--local-only] [--release <branch>]... [--owner-words "<owner's words>"] [--eligible-prefix <p/>]... [--dry-run] [--repo <path>] [--json]
// Exit codes: 0 assessed; 1 stopped or partial; 2 a usage error.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {cleanupBranches, renderCleanup} from './lib/branch-cleanup.mjs';
import {didYouMean} from './lib/suggest.mjs';
import {ownerProblem} from './lib/label.mjs';

const USAGE = 'usage: node bin/branch-cleanup.mjs [--local-only] [--release <branch>]... [--owner-words "<owner\'s words>"] [--eligible-prefix <p/>]... [--dry-run] [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/branch-cleanup.mjs'), 'branch-cleanup');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {repo: process.cwd(), eligiblePrefixes: []}; let json = false;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') json = true;
    else if (a === '--local-only') o.localOnly = true;
    else if (a === '--dry-run') o.dryRun = true;
    else if (a === '--release' && argv[i + 1] !== undefined) (o.release ??= []).push(argv[++i]);
    else if (a === '--owner-words' && argv[i + 1] !== undefined) o.ownerWords = argv[++i];
    else if (a === '--repo' && argv[i + 1] !== undefined) o.repo = argv[++i];
    else if (a === '--eligible-prefix' && argv[i + 1] !== undefined) o.eligiblePrefixes.push(argv[++i]);
    else { console.error(`unknown argument "${a}"${didYouMean(a, usage)}\n${usage}`); process.exit(2); }
  }
  const wordsBad = o.release?.length ? ownerProblem(o.ownerWords) : o.ownerWords !== undefined ? '--owner-words goes with --release' : null;
  if (wordsBad) { console.error(`${o.release?.length ? '--release needs --owner-words, the owner\'s words as the record: ' : ''}${wordsBad}\n${usage}`); process.exit(2); }
  o.env = process.env;
  const r = cleanupBranches(o);
  console.log(json ? JSON.stringify(r, null, 2) : withContract(renderCleanup(r), 'branch-cleanup'));
  process.exit(r.status === 'assessed' ? 0 : /^usage/.test(r.reason ?? '') ? 2 : 1);
}
