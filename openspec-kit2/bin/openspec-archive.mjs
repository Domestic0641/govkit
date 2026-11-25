// osgk openspec-archive (C6 design D2): the pinned OpenSpec archive of one change, thin. It runs openspec-preflight, then
// calls `openspec archive <name> --json --yes` once, with --skip-specs and --no-validate only when they are passed, and
// classes the result as success, warnings, blocked or error. It never retries. A change that exists only at its archive
// location refuses `already-archived (stop)`. Changes the working tree only (OpenSpec's transaction); commits nothing.
// Usage: node bin/openspec-archive.mjs <name> [--skip-specs] [--no-validate] [--repo <path>] [--json]
// Exit codes: 0 success or warnings; 1 blocked, error or a refusal; 2 a usage error.
import {pathToFileURL} from 'node:url';
import {realpathSync, existsSync, readdirSync} from 'node:fs';
import {resolve, join, relative} from 'node:path';
import * as O from './lib/openspec.mjs';
import {preflight} from './openspec-preflight.mjs';
import {withContract, asCommand} from './lib/contract.mjs';
import {didYouMean} from './lib/suggest.mjs';

export const CLASSES = ['success', 'warnings', 'blocked', 'error'];
const NAME = /^[a-z0-9][a-z0-9.-]*$/;
const archivedAt = (repo, name) => { const d = join(repo, 'openspec/changes/archive'); return existsSync(d) ? readdirSync(d).filter(x => x.endsWith(`-${name}`) && /^\d{4}-\d{2}-\d{2}-/.test(x)).map(x => `openspec/changes/archive/${x}`) : []; };
// The class of one archive call's result, from its exit status and JSON (OpenSpec 1.14.1's shape: {archive, status: [...]}).
export function classify(r) {
  let data;
  try { data = JSON.parse(r.stdout); } catch { return {class: 'error', reason: `openspec archive printed no JSON${r.lines ? `: ${r.lines}` : ''}`}; }
  const status = Array.isArray(data?.status) ? data.status : [], warnings = [...status.filter(s => s?.severity === 'warning'), ...(data?.archive?.warnings ?? [])];
  if (r.ok && data?.archive?.path) return {class: warnings.length ? 'warnings' : 'success', data, warnings};
  const errors = status.filter(s => s?.severity === 'error');
  if (!r.ok && data && data.archive === null && errors.length) return {class: 'blocked', data, errors, reason: errors.map(e => `${e.code}: ${e.message}`).join('; ')};
  return {class: 'error', data, reason: `openspec archive exited ${r.status ?? 'without a status'}${errors.length ? `: ${errors.map(e => e.message).join('; ')}` : ''}`};
}
export function archive({repo = process.cwd(), name, skipSpecs = false, noValidate = false, env = process.env}) {
  if (!NAME.test(name ?? '')) return {refused: 'usage', text: 'a change name is needed'};
  const active = existsSync(join(repo, 'openspec/changes', name)), archived = archivedAt(repo, name);
  if (!active && archived.length) return {refused: 'already-archived (stop)', text: `change ${name} exists only at its archive location ${archived.join(', ')}; it is not archived again`, archived};
  if (!active) return {refused: 'no-change (stop)', text: `openspec/changes/${name}/ does not exist in ${repo}`};
  const pf = preflight({repo, change: name, env});
  if (!pf.ok) return {refused: 'preflight-failed (stop)', text: `openspec-preflight: ${pf.failure}`};
  const args = ['archive', name, '--json', '--yes', ...(skipSpecs ? ['--skip-specs'] : []), ...(noValidate ? ['--no-validate'] : [])];
  const r = O.run(args, {cwd: repo, env}), c = classify(r);
  const location = c.data?.archive?.path ? relative(repo, resolve(repo, c.data.archive.path)).replaceAll('\\', '/') : null;
  return {class: c.class, call: r.call, version: pf.version, location, specsUpdated: c.data?.archive?.specsUpdated ?? null, totals: c.data?.archive?.totals ?? null,
    warnings: c.warnings ?? [], errors: c.errors ?? [], reason: c.reason ?? null, flags: args.slice(4), output: r.lines};
}
export const render = a => a.refused ? `${a.refused}: ${a.text}` : [`openspec-archive: ${a.class} (${a.call}, openspec ${a.version})`,
  ...(a.location ? [`archive location: ${a.location}`, `specs updated: ${a.specsUpdated}${a.totals ? ` (${Object.entries(a.totals).map(([k, v]) => `${k} ${v}`).join(', ')})` : ''}`] : []),
  ...a.warnings.map(w => `warning: ${w.code ?? ''} ${w.message ?? JSON.stringify(w)}`.trim()), ...(a.reason ? [`reason: ${a.reason}`] : []),
  ...(a.class === 'blocked' || a.class === 'error' ? ['the change stays active; the archive is not retried'] : [])].join('\n');

const USAGE = 'usage: node bin/openspec-archive.mjs <name> [--skip-specs] [--no-validate] [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/openspec-archive.mjs'), 'openspec-archive');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {repo: process.cwd()}; let json = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--json') json = true; else if (argv[i] === '--skip-specs') o.skipSpecs = true; else if (argv[i] === '--no-validate') o.noValidate = true;
    else if (argv[i] === '--repo' && argv[i + 1] !== undefined) o.repo = argv[++i];
    else if (!argv[i].startsWith('--') && !o.name) o.name = argv[i];
    else { console.error(`unknown argument "${argv[i]}"${didYouMean(argv[i], usage)}\n${usage}`); process.exit(2); }
  }
  if (!o.name) { console.error(usage); process.exit(2); }
  const a = archive(o);
  console.log(json ? JSON.stringify(a, null, 2) : withContract(render(a), 'openspec-archive'));
  process.exit(a.refused ? (a.refused === 'usage' ? 2 : 1) : ['success', 'warnings'].includes(a.class) ? 0 : 1);
}
