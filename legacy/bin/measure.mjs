// osgk measure: where a change's or an idea's time, tokens, estimated cost and owner involvement went, from the target's
// records and its sessions' own records (framework.md, command measure; change change-measurement-report). Read-only.
// Usage: osgk measure "<change <name> | idea <slug>>" [--json] [--repo <path>]
// Exit codes: 0 reported; 1 refused (one line: code, recovery class, fix); 2 unknown option or missing value.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {contractBlock, withContract, asCommand} from './lib/contract.mjs';
import {measure, render} from './lib/measure.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/measure.mjs "<change <name> | idea <slug>>" [--json] [--repo <path>] (--help prints this)';
const bad = m => Object.assign(new Error(m), {code: 2});

export function main(argv, env = process.env) {
  const f = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') { f.json = true; continue; }
    if (!a.startsWith('--')) { rest.push(a); continue; }
    if (a !== '--repo') throw bad(`unknown option ${a}${didYouMean(a, ['--repo', '--json'])}`);
    if (argv[i + 1] === undefined) throw bad(`option ${a} needs a value`);
    f.repo = argv[++i];
  }
  if (rest.length !== 1) throw bad(rest.length ? `unexpected argument "${rest[1]}"` : 'a target is required: "change <name>" or "idea <slug>"');
  const r = measure({repo: f.repo ?? process.cwd(), target: rest[0], env});
  return f.json ? JSON.stringify(r, null, 2) : render(r);
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/measure.mjs'), 'measure');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  try { console.log(main(argv)); }
  catch (e) {
    const contract = json ? '' : contractBlock('measure');
    console.error(e.code === 2 ? `${e.message}\n${usage}` : e.message.split('\n')[0] + (contract ? `\n${contract}` : ''));
    process.exit(e.code === 2 ? 2 : 1);
  }
}
