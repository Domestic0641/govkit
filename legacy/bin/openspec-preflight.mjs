// osgk openspec-preflight (change change-write-and-planning-review, design D3). Read-only: checks the OpenSpec CLI against
// K's pinned version and reads one change's state. Writes nothing.
//   --bootstrap --change <name>: before `openspec new change <name>`; the change folder does not exist yet, and `openspec list`
//                                runs in the repository.
//   --change <name>:             an existing change; returns schemaName, artifactPaths and isPlanningComplete from
//                                `openspec status --change <name> --json`.
// Usage: node bin/openspec-preflight.mjs [--bootstrap] --change <name> [--repo <path>] [--json]
// Exit codes: 0 ready; 1 not ready (the exact failure, OpenSpec's lines kept); 2 bad usage.
import {pathToFileURL} from 'node:url';
import {realpathSync, existsSync} from 'node:fs';
import {resolve, join} from 'node:path';
import * as O from './lib/openspec.mjs';
import {didYouMean} from './lib/suggest.mjs';

// The preflight. Returns {ok, mode, version, failure?, schemaName?, artifactPaths?, isPlanningComplete?}.
export function preflight({repo = process.cwd(), change, bootstrap = false, env = process.env}) {
  const mode = bootstrap ? 'bootstrap' : 'ordinary';
  const v = O.version({cwd: repo, env});
  if (!v.ok) return {ok: false, mode, version: v.version ?? null, failure: v.failure};
  if (bootstrap) {
    const dir = join(repo, 'openspec', 'changes', change);
    if (existsSync(dir)) return {ok: false, mode, version: v.version, failure: `openspec/changes/${change}/ exists already in ${repo}; the bootstrap preflight runs before the change folder is made`};
    const l = O.list({cwd: repo, env});
    if (!l.ok) return {ok: false, mode, version: v.version, failure: l.failure};
    return {ok: true, mode, version: v.version};
  }
  const s = O.status(change, {cwd: repo, env});
  if (!s.ok) return {ok: false, mode, version: v.version, failure: s.failure};
  const {schemaName, artifactPaths, isPlanningComplete} = s.data ?? {};
  if (!schemaName || !artifactPaths) return {ok: false, mode, version: v.version, failure: `${s.call} printed no schemaName or artifactPaths`};
  return {ok: true, mode, version: v.version, schemaName, artifactPaths, isPlanningComplete: !!isPlanningComplete};
}
export const render = r => r.ok
  ? [`openspec-preflight (${r.mode}): ready · openspec ${r.version}`, ...(r.mode === 'ordinary' ? [`schema: ${r.schemaName} · planning complete: ${r.isPlanningComplete}`,
      ...Object.entries(r.artifactPaths).map(([k, a]) => `- ${k}: ${a.outputPath}${a.existingOutputPaths?.length ? '' : ' (not written yet)'}`)] : [])].join('\n')
  : `preflight-failed (stop): openspec-preflight (${r.mode}): ${r.failure}`;

const USAGE = 'usage: osgk openspec-preflight [--bootstrap] --change <name> [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const a = process.argv.slice(2), o = {repo: process.cwd(), bootstrap: false, change: null};
  for (let i = 0; i < a.length; i++) {
    if (a[i] === '--json') o.json = true;
    else if (a[i] === '--bootstrap') o.bootstrap = true;
    else if (['--change', '--repo'].includes(a[i]) && a[i + 1] !== undefined) { o[a[i].slice(2)] = a[++i]; }
    else if (a[i] === 'help' || a[i] === '--help') { console.log(USAGE); process.exit(0); }
    else { console.error(`unknown argument "${a[i]}"${didYouMean(a[i], USAGE)}\n${USAGE}`); process.exit(2); }
  }
  if (!/^[a-z0-9][a-z0-9.-]*$/.test(o.change ?? '')) { console.error(`--change <name> is needed\n${USAGE}`); process.exit(2); }
  const r = preflight(o);
  if (o.json) console.log(JSON.stringify(r, null, 2)); else (r.ok ? console.log : console.error)(render(r));
  process.exit(r.ok ? 0 : 1);
}
