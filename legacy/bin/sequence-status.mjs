// Prints the derived status of each sequence item and the change behind it (design D7). Read-only: it reads Git objects without a
// checkout and writes nothing. Nothing is recalled: the status is derived at the commits it prints.
// Usage: node bin/sequence-status.mjs --repo <path> [--idea <slug>] [--default <ref>] [--remote <name>] [--json]
// Exit codes: 0 success; 1 a Git step failed (one line on stderr); 2 unknown option or missing value.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {contractBlock, withContract, asCommand} from './lib/contract.mjs';
import {sequenceStatus} from './lib/state.mjs';
import {DRAFTS_LIMIT} from './lib/git-store.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/sequence-status.mjs --repo <path> [--idea <slug>] [--default <ref>] [--remote <name>] [--json] (--help prints this)';
export function render(r) {
  const tail = [...(r.unreadable ?? []).map(u => `not readable: ${u.checkout} (${u.reason})`), DRAFTS_LIMIT];
  if (!r.ideas) return ['no ideas branch found (local or published): no sequences.', ...tail].join('\n');
  const short = c => (c ?? '').slice(0, 9), lines = [];
  for (const s of r.sequences) {
    lines.push(`${s.idea} · sequence version ${s.version} · ideas read at ${short(r.ideas.tip)} (${r.ideas.source})${r.ideas.diverged ? ' · local and published ideas have diverged; the other tip was not read' : ''}`);
    for (const i of s.items) {
      const behind = i.changes.map(c => `${c.name} (${c.state}${c.completed ? ', completed' : ''}; ledger read at ${c.reads.map(x => `${short(x.tip)} ${x.source}`).join(', ') || 'nothing'})`).join('; ');
      lines.push(`  ${i.number}. ${i.name} — ${i.status}${i.gap ? ` (${i.gap}: ${i.note})` : i.note ? ` [${i.note}]` : ''}${behind ? ` — ${behind}` : ''}`);
    }
    for (const d of s.drafts ?? []) lines.push(`  uncommitted: ${d.path} in ${d.checkout}`);
  }
  return [...(lines.length ? lines : ['no sequences found.']), ...tail].join('\n');
}
function main(argv) {
  const f = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') { f.json = true; continue; }
    const name = a.startsWith('--') ? a.slice(2) : null;
    if (!['repo', 'idea', 'default', 'remote'].includes(name)) throw Object.assign(new Error(`unknown argument "${a}"${didYouMean(a, ['--repo', '--idea', '--default', '--remote', '--json'])}`), {code: 2});
    if (argv[i + 1] === undefined) throw Object.assign(new Error(`option ${a} needs a value`), {code: 2});
    f[name] = argv[++i];
  }
  if (!f.repo) throw Object.assign(new Error('--repo is required'), {code: 2});
  const r = sequenceStatus(f.repo, {idea: f.idea, ...(f.default ? {defaultRef: f.default} : {}), ...(f.remote ? {remote: f.remote} : {})});
  return f.json ? JSON.stringify(r, null, 2) : render(r);
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {   // run as a script, also through a symlink or a path with a space (CR1-3)
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/sequence-status.mjs'), 'sequence-status');   // the contract is printed at use; with --json nothing more
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  try { const out = main(argv); console.log(json ? out : withContract(out, 'sequence-status')); }
  catch (e) {
    const contract = json ? '' : contractBlock('sequence-status');
    console.error(e.code === 2 ? `${e.message}\n${usage}` : e.message.split('\n')[0] + (contract ? `\n${contract}` : ''));
    process.exit(e.code === 2 ? 2 : 1);
  }
}
