// Prints D6's derived state of one idea (design D6, D10 "Idea state"): the state, `undetermined` with its gap id, the changes that name
// the idea with their states, the `became` dispositions with their targets, the commits read, and the entries the state rests on (the intent
// and sequence versions and the disposition entries). Read-only: it reads Git objects without a checkout and writes nothing.
// Usage: node bin/idea-state.mjs <idea> [--repo <path>] [--default <ref>] [--remote <name>] [--json]
// Exit codes: 0 success; 1 refused or failed (the first stderr line names the cause); 2 unknown option or missing value.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {contractBlock, withContract, asCommand} from './lib/contract.mjs';
import {loadIdea, ideasRead} from './lib/state.mjs';
import {parseRecord, get, numberOf} from './lib/records.mjs';
import {readAt} from './lib/git-store.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/idea-state.mjs <idea> [--repo <path>] [--default <ref>] [--remote <name>] [--json] (--help prints this)';
const bad = m => Object.assign(new Error(m), {code: 2});
const entries = text => text === null ? [] : parseRecord(text).entries;

export function ideaStateOf(repo, slug, opts = {}) {
  const ideas = ideasRead(repo, opts), s = loadIdea(repo, slug, opts, undefined, ideas);
  if (s.state === 'unknown') return s;
  const idea = entries(readAt(repo, ideas.ref, `ideas/${slug}/idea.md`)), ledger = entries(readAt(repo, ideas.ref, `ideas/${slug}/ledger.md`));
  const nums = kind => idea.filter(e => get(e, 'kind') === kind).map(e => Number(numberOf(e)));
  return {...s, restsOn: {intentVersions: nums('intent'), sequenceVersions: nums('sequence'),
    dispositions: ledger.filter(e => get(e, 'kind') === 'disposition').map(e => ({entry: Number(numberOf(e)), outcome: get(e, 'outcome'), target: get(e, 'target') ?? null}))}};
}

const short = c => (c ?? '').slice(0, 9);
export function render(r) {
  if (r.state === 'unknown') return `idea ${r.slug}: unknown (${r.note})`;
  const out = [`idea ${r.slug} · ${r.state}${r.gap ? ` (${r.gap}: ${r.note})` : ''}${r.outcome ? ` · outcome ${r.outcome}` : ''}`,
    `  ideas read at ${short(r.read.tip)} (${r.read.source})${r.read.diverged ? ' · local and published ideas have diverged' : ''}`,
    `  changes naming it: ${r.changes.length ? r.changes.map(c => `${c.name} (${c.state}${c.completed ? ', completed' : ''})`).join('; ') : 'none'}`];
  for (const b of r.became) out.push(`  became: entry ${b.entry} → ${b.target}`);
  const o = r.restsOn;
  out.push(`  rests on: intent versions ${o.intentVersions.join(', ') || 'none'}; sequence versions ${o.sequenceVersions.join(', ') || 'none'}; disposition entries ${o.dispositions.map(d => `${d.entry} (${d.outcome})`).join(', ') || 'none'}`);
  return out.join('\n');
}
export function main(argv) {
  const f = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') { f.json = true; continue; }
    if (!a.startsWith('--')) { rest.push(a); continue; }
    const name = a.slice(2);
    if (!['repo', 'default', 'remote'].includes(name)) throw bad(`unknown option ${a}${didYouMean(a, ['--repo', '--default', '--remote', '--json'])}`);
    if (argv[i + 1] === undefined) throw bad(`option ${a} needs a value`);
    f[name] = argv[++i];
  }
  if (rest.length !== 1) throw bad(rest.length ? `unexpected argument "${rest[1]}"` : 'an idea is required');
  const r = ideaStateOf(f.repo ?? process.cwd(), rest[0], {...(f.default ? {defaultRef: f.default} : {}), ...(f.remote ? {remote: f.remote} : {})});
  return f.json ? JSON.stringify(r, null, 2) : withContract(render(r), 'idea-state');
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {   // run as a script, also through a symlink or a path with a space (CR1-3)
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/idea-state.mjs'), 'idea-state');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  try { console.log(main(argv)); }
  catch (e) {
    const contract = json ? '' : contractBlock('idea-state');
    console.error(e.code === 2 ? `${e.message}\n${usage}` : e.message.split('\n')[0] + (contract ? `\n${contract}` : ''));
    process.exit(e.code === 2 ? 2 : 1);
  }
}
