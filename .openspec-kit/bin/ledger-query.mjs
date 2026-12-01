// Reads a target's change ledger and idea ledger from committed records and answers one query (design D10, "The ledger query").
// Read-only: it reads Git objects without a checkout and writes nothing. Every result names each record's path and the commit it was read at.
// Usage: node bin/ledger-query.mjs <query> --target <target> [--at <commit>] [options]   (see `node bin/ledger-query.mjs help`)
// Exit codes: 0 success; 1 refused or failed (the first stderr line names the cause); 2 unknown option or missing value.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {contractBlock, withContract, asCommand} from './lib/contract.mjs';
import {ledgerQuery, renderResult} from './lib/ledger.mjs';
import {caller, selfRecord} from './lib/session-adapter.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = `usage: node bin/ledger-query.mjs <query> --target <"change <name>" | "idea <slug>" | name> [--at <commit>] [--repo <path>] [--default <ref>] [--remote <name>] [--json]
  queries:
    --kind <kind> [--of <entry reference | commit>]   the entries of that kind; --kind review --of <baseline> answers whether a review entry exists for the baseline
    rounds                                            the latest review disposition entry, with its round number and the stopped-at-the-limit flag
    next-finding [--entry <n>]                        one more than the lines of the named review entry (of the target's own ledger), or of the latest review entry
    coverage <entry>                                  the coverage of the named review disposition entry (of the target's own ledger)
    acceptance                                        the change's latest acceptance entry, whole, with its results (change targets)
    execution-approval                                the latest review entry of the change ledger with an execution-approved property (change targets)
    open-items --action <action>                      the routed review lines and the blockers addressed to the action
  (give the query as the first word, or as --kind <kind>; --at reads the target's own ledger at that commit)
  (--help prints this)`;
const VALUE = ['target', 'at', 'kind', 'of', 'entry', 'action', 'repo', 'default', 'remote'];
const bad = m => Object.assign(new Error(m), {code: 2});
export function parse(argv) {
  const f = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') { f.json = true; continue; }
    if (!a.startsWith('--')) { rest.push(a); continue; }
    const name = a.slice(2);
    if (!VALUE.includes(name)) throw bad(`unknown option ${a}${didYouMean(a, [...VALUE.map(v => '--' + v), '--json'])}`);
    if (argv[i + 1] === undefined) throw bad(`option ${a} needs a value`);
    f[name] = argv[++i];
  }
  const query = rest[0] ?? (f.kind !== undefined ? 'kind' : undefined), max = query === 'coverage' ? 2 : 1;
  if (!query) throw bad('a query is required');
  if (rest.length > max) throw bad(`unexpected argument "${rest[max]}"`);
  if (!f.target) throw bad('--target is required');
  return {query, flags: f, positional: rest[1]};
}
export function main(argv) {
  const {query, flags: f, positional} = parse(argv);
  const r = ledgerQuery(f.repo ?? process.cwd(), query, {target: f.target, at: f.at, kind: f.kind, of: f.of, entry: f.entry, action: f.action, positional, self: selfRecord(caller(process.env), undefined, process.env), ...(f.default ? {defaultRef: f.default} : {}), ...(f.remote ? {remote: f.remote} : {})});
  return f.json ? JSON.stringify(r, null, 2) : withContract(renderResult(r), 'ledger-query');
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {   // run as a script, also through a symlink or a path with a space (CR1-3)
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/ledger-query.mjs'), 'ledger-query');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  try { console.log(main(argv)); }
  catch (e) {
    const contract = json ? '' : contractBlock('ledger-query');
    console.error(e.code === 2 ? `${e.message}\n${usage}` : e.message.split('\n')[0] + (contract ? `\n${contract}` : ''));
    process.exit(e.code === 2 ? 2 : 1);
  }
}
