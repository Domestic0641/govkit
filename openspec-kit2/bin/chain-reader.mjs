// Reads the records of a target's chain at a commit in one call, each with its path and the commit it was read at (design D10,
// "The chain reader"). Read-only: it reads Git objects without a checkout and writes nothing.
// Usage: node bin/chain-reader.mjs <target> [--at <commit>] [--repo <path>] [--default <ref>] [--remote <name>] [--json]
// Exit codes: 0 success; 1 refused or failed (the first stderr line names the cause); 2 unknown option or missing value.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {contractBlock, withContract, asCommand} from './lib/contract.mjs';
import {chainRead, renderChain} from './lib/chain.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = `usage: node bin/chain-reader.mjs <"change <name>" | "idea <slug>" | name> [--at <commit>] [--repo <path>] [--default <ref>] [--remote <name>] [--json]
  (the idea's records are read at the ideas tip; the change's records at --at, or at the change's tip; for an idea target --at reads the idea's records)
  (--help prints this)`;
const bad = m => Object.assign(new Error(m), {code: 2});
export function main(argv) {
  const f = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') { f.json = true; continue; }
    if (!a.startsWith('--')) { rest.push(a); continue; }
    const name = a.slice(2);
    if (!['at', 'repo', 'default', 'remote'].includes(name)) throw bad(`unknown option ${a}${didYouMean(a, ['--at', '--repo', '--default', '--remote', '--json'])}`);
    if (argv[i + 1] === undefined) throw bad(`option ${a} needs a value`);
    f[name] = argv[++i];
  }
  if (rest.length !== 1) throw bad(rest.length ? `unexpected argument "${rest[1]}"` : 'a target is required');
  const r = chainRead(f.repo ?? process.cwd(), rest[0], {at: f.at, ...(f.default ? {defaultRef: f.default} : {}), ...(f.remote ? {remote: f.remote} : {})});
  return f.json ? JSON.stringify(r, null, 2) : withContract(renderChain(r), 'chain-reader');
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {   // run as a script, also through a symlink or a path with a space (CR1-3)
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/chain-reader.mjs'), 'chain-reader');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  try { console.log(main(argv)); }
  catch (e) {
    const contract = json ? '' : contractBlock('chain-reader');
    console.error(e.code === 2 ? `${e.message}\n${usage}` : e.message.split('\n')[0] + (contract ? `\n${contract}` : ''));
    process.exit(e.code === 2 ? 2 : 1);
  }
}
