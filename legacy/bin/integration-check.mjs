// osgk integration-check (C6 design D2). Runs the project's declared pre-integration check on one tree and prints one result
// record; read-only on the repository. With --json the record only; otherwise the record and the rest of the command's
// Definition in framework.md. --name reads the practice result from the store (practice-store.mjs); --practice names a file.
// Usage: node bin/integration-check.mjs [--tree <tree> --default <commit> [--parent <commit>] [--name <change> | --practice <file>]] [--repo <path>] [--json]
// Exit codes: 0 pass, reused or none-declared; 1 any other status or a refusal; 2 unknown option.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {runCheck, renderCheck, exitCodeForStatus} from './lib/integration-check.mjs';
import {storePath} from './lib/practice-store.mjs';
import {existsSync} from 'node:fs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/integration-check.mjs [--tree <tree> --default <commit> [--parent <commit>] [--name <change> | --practice <file>]] [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/integration-check.mjs'), 'integration-check');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {repo: process.cwd()}, keys = {'--tree': 'tree', '--default': 'defaultCommit', '--parent': 'parent', '--name': 'name', '--practice': 'practice', '--repo': 'repo'};
  let json = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--json') { json = true; continue; }
    const k = keys[argv[i]];
    if (!k || argv[i + 1] === undefined) { console.error(`unknown argument "${argv[i]}"${didYouMean(argv[i], usage)}\n${usage}`); process.exit(2); }
    o[k] = argv[++i];
  }
  if ((o.tree && !o.defaultCommit) || (!o.tree && (o.defaultCommit || o.parent || o.name || o.practice)) || (o.name && o.practice)) { console.error(`--tree and --default go together, and --name or --practice needs them\n${usage}`); process.exit(2); }
  let practiceNote = null;
  if (o.name) { const p = storePath(o.repo, o.name, 'practice'); if (existsSync(p)) o.practice = p; else practiceNote = `no saved practice result for ${o.name}: the check runs`; }
  try {
    const r = await runCheck({repo: o.repo, tree: o.tree, defaultCommit: o.defaultCommit, parent: o.parent, practice: o.practice});
    if (practiceNote) r.practice = practiceNote;
    console.log(json ? JSON.stringify(r, null, 2) : withContract(renderCheck(r) + (practiceNote ? `\n${practiceNote}` : ''), 'integration-check'));
    process.exit(exitCodeForStatus(r.status));
  } catch (e) { console.error(`refused (stop): ${e.message.split('\n')[0]}`); process.exit(1); }
}
