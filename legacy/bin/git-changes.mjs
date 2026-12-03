// osgk git-changes (C5 design D7). Read-only: `git status --porcelain=v1 --untracked-files=all` in the worktree (the current
// directory, or --repo). With --json only the result is printed; otherwise the result and the rest of the command's Definition.
// Usage: node bin/git-changes.mjs [--repo <path>] [--json]
// Exit codes: 0 done; 1 refused; 2 unknown option.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {gitChanges, renderChanges} from './lib/git-changes.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/git-changes.mjs [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/git-changes.mjs'), 'git-changes');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  let repo = process.cwd();
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') continue;
    if (a === '--repo' && argv[i + 1] !== undefined) { repo = argv[++i]; continue; }
    console.error(`unknown argument "${a}"${didYouMean(a, usage)}\n${usage}`); process.exit(2);
  }
  try { const r = gitChanges(repo); console.log(json ? JSON.stringify({changes: r}, null, 2) : withContract(renderChanges(r), 'git-changes')); }
  catch (e) { console.error(`refused (stop): ${e.message.split('\n')[0]}`); process.exit(1); }
}
