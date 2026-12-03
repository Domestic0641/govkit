// osgk openspec-archive-rehearsal (C6 design D2, D3): the practice archive, the comparison after the archive and the spec
// restoration, over bin/lib/rehearsal.mjs. Run from the change's checkout.
// Usage:
//   node bin/openspec-archive-rehearsal.mjs <name> --default <commit> [--gate] [--save] [--normalize-spec-eof] [--json]
//   node bin/openspec-archive-rehearsal.mjs <name> --compare-synced [--json]          (the saved practice result)
//   node bin/openspec-archive-rehearsal.mjs <name> --restore --source-ref <pre-archive commit> [--json]
//   node bin/openspec-archive-rehearsal.mjs <name> --source-ref <commit> --write-specs <dir outside the repository> [--json]
// Exit codes: 0 passed (or restored, or nothing to restore); 1 any other result or a refusal; 2 a usage error.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import * as RH from './lib/rehearsal.mjs';
import * as Store from './lib/practice-store.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/openspec-archive-rehearsal.mjs <name> (--default <commit> [--gate] [--save] [--normalize-spec-eof] | --compare-synced | --restore --source-ref <commit> | --source-ref <commit> --write-specs <dir>) [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/openspec-archive-rehearsal.mjs'), 'openspec-archive-rehearsal');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const flags = new Set(['--gate', '--save', '--normalize-spec-eof', '--compare-synced', '--restore', '--json']), values = {'--default': 'defaultCommit', '--source-ref': 'sourceRef', '--write-specs': 'writeSpecs', '--repo': 'repo'};
  const o = {repo: process.cwd()}, f = new Set(); let name;
  for (let i = 0; i < argv.length; i++) {
    if (flags.has(argv[i])) f.add(argv[i]);
    else if (values[argv[i]] && argv[i + 1] !== undefined) o[values[argv[i]]] = argv[++i];
    else if (!argv[i].startsWith('--') && !name) name = argv[i];
    else { console.error(`unknown argument "${argv[i]}"${didYouMean(argv[i], usage)}\n${usage}`); process.exit(2); }
  }
  const modes = [o.defaultCommit !== undefined, f.has('--compare-synced'), f.has('--restore'), o.writeSpecs !== undefined].filter(Boolean).length;
  if (!name || modes !== 1 || (f.has('--restore') && !o.sourceRef) || (o.writeSpecs && !o.sourceRef) || (o.defaultCommit === undefined && ['--gate', '--save', '--normalize-spec-eof'].some(x => f.has(x)))) { console.error(`one mode, with its options\n${usage}`); process.exit(2); }
  const json = f.has('--json'), say = (r, text) => console.log(json ? JSON.stringify(r, null, 2) : withContract(text, 'openspec-archive-rehearsal'));
  let r;
  if (o.defaultCommit !== undefined) {
    r = await RH.rehearse({repo: o.repo, name, defaultCommit: o.defaultCommit, gate: f.has('--gate'), save: f.has('--save'), normalizeSpecEof: f.has('--normalize-spec-eof')});
    say(r, RH.renderRehearsal(r));
    process.exit(r.status === 'passed' ? 0 : 1);
  }
  const practice = Store.load(o.repo, name, 'practice');
  if ((f.has('--compare-synced') || f.has('--restore')) && !practice) { console.error(`no-practice-result (stop): no saved practice result for ${name} at ${Store.storePath(o.repo, name, 'practice')}; run the rehearsal with --gate --save before the archive`); process.exit(1); }
  if (f.has('--compare-synced')) {
    r = RH.compareSynced(o.repo, practice);
    say(r, r.status === 'passed' ? 'the specs match the saved practice result' : [`archive comparison: ${r.status}`, ...(Array.isArray(r.detail) ? r.detail.map(d => `${d.path}: expected ${d.expected ?? '(absent)'}, actual ${d.actual ?? '(absent)'}`) : [String(r.detail)])].join('\n'));
    process.exit(r.status === 'passed' ? 0 : 1);
  }
  if (f.has('--restore')) {
    r = RH.restoreSpecs(o.repo, {change: name, sourceRef: o.sourceRef, practice});
    say(r, [`spec restoration: ${r.status}`, ...(r.restored ?? []).map(x => `${x.action}: ${x.path}`), ...(r.comparisons ? [`comparisons: regenerated ${r.comparisons.regenerated}, saved ${r.comparisons.saved}`] : []), ...(r.reason ? [`reason: ${r.reason}`, 'blocked (stop): the specs are not restored; nothing else may follow the archive'] : [])].join('\n'));
    process.exit(['restored', 'nothing-to-restore'].includes(r.status) ? 0 : 1);
  }
  r = RH.rehearseFromRef(o.repo, name, o.sourceRef, o.writeSpecs);
  say(r, `regenerated specs: ${r.status}${r.status === 'passed' ? ` (${Object.keys(r.syncedSpecs).length} files written under ${o.writeSpecs})` : `: ${JSON.stringify(r.detail)}`}`);
  process.exit(r.status === 'passed' ? 0 : 1);
}
