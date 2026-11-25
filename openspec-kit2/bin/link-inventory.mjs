// osgk link-inventory (C6 design D2). Read-only on the repository.
//   <name> [--date <YYYY-MM-DD>] [--save]: the inventory of the change's folder for its archived location (the date defaults
//     to today); --save writes it to the practice store (links.json), which is outside every tracked tree.
//   <name> --archived: verifies the saved inventory's rewrites from the archived location. With no saved inventory, it
//     recomputes it from HEAD's pre-archive folder and says so.
// Usage: node bin/link-inventory.mjs <name> [--archived] [--date <date>] [--save] [--repo <path>] [--json]
// Exit codes: 0 the inventory, or a verified archive; 1 a refusal or a failed verification; 2 a usage error.
import {pathToFileURL} from 'node:url';
import {realpathSync, mkdtempSync, rmSync, readdirSync} from 'node:fs';
import {resolve, join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {withContract, asCommand} from './lib/contract.mjs';
import * as L from './lib/link-inventory.mjs';
import * as Store from './lib/practice-store.mjs';
import {didYouMean} from './lib/suggest.mjs';

// The inventory as it was before the archive, from HEAD's tree (the links step's fallback when links.json is missing).
export function inventoryAtHead(repo, name, date) {
  const dir = mkdtempSync(join(tmpdir(), 'osgk-links-head-'));
  try {
    const r = spawnSync('sh', ['-c', 'git -C "$1" archive HEAD | tar -x -C "$2"', 'sh', repo, dir]);
    if (r.status !== 0) return {refused: 'links-unavailable (stop)', text: `HEAD could not be read: ${String(r.stderr).trim()}`};
    spawnSync('git', ['init', '-q', dir]); spawnSync('git', ['-C', dir, 'add', '-A']);
    const inv = L.inventory(dir, name, {date});
    return inv.refused ? {refused: 'links-unavailable (stop)', text: `no saved link inventory, and HEAD holds no openspec/changes/${name}/`} : inv;
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
const USAGE = 'usage: node bin/link-inventory.mjs <name> [--archived] [--date <YYYY-MM-DD>] [--save] [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/link-inventory.mjs'), 'link-inventory');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {repo: process.cwd()}; const f = new Set();
  for (let i = 0; i < argv.length; i++) {
    if (['--archived', '--save', '--json'].includes(argv[i])) f.add(argv[i]);
    else if (['--date', '--repo'].includes(argv[i]) && argv[i + 1] !== undefined) o[argv[i].slice(2)] = argv[++i];
    else if (!argv[i].startsWith('--') && !o.name) o.name = argv[i];
    else { console.error(`unknown argument "${argv[i]}"${didYouMean(argv[i], usage)}\n${usage}`); process.exit(2); }
  }
  if (!/^[a-z0-9][a-z0-9.-]*$/.test(o.name ?? '') || (o.date && !/^\d{4}-\d{2}-\d{2}$/.test(o.date)) || (f.has('--archived') && f.has('--save'))) { console.error(usage); process.exit(2); }
  const json = f.has('--json'), say = (v, t) => console.log(json ? JSON.stringify(v, null, 2) : withContract(t, 'link-inventory'));
  if (!f.has('--archived')) {
    const inv = L.inventory(o.repo, o.name, {date: o.date});
    if (!inv.refused && f.has('--save')) inv.saved = Store.save(o.repo, o.name, 'links', inv);
    say(inv, L.render(inv) + (inv.saved ? `\nsaved: ${inv.saved}` : ''));
    process.exit(inv.refused ? 1 : 0);
  }
  let saved = Store.load(o.repo, o.name, 'links'), note = null;
  if (!saved) {
    const dirs = readdirSync(join(o.repo, 'openspec/changes/archive'), {withFileTypes: true}).filter(d => d.isDirectory() && d.name.endsWith(`-${o.name}`) && /^\d{4}-\d{2}-\d{2}-/.test(d.name));
    if (dirs.length !== 1) { say({refused: 'links-unavailable (stop)'}, `links-unavailable (stop): no saved link inventory, and ${dirs.length} archived folders for ${o.name}`); process.exit(1); }
    saved = inventoryAtHead(o.repo, o.name, dirs[0].name.slice(0, 10));
    if (saved.refused) { say(saved, `${saved.refused}: ${saved.text}`); process.exit(1); }
    note = 'no saved link inventory: it was recomputed from HEAD, the pre-archive state';
  }
  const v = L.verifyArchived(o.repo, saved);
  say({...v, note, archived: saved.archived}, [`link-inventory --archived: ${v.ok ? 'verified' : 'failed'} (${v.checked} repository-local links) at ${saved.archived}`, ...(note ? [note] : []), ...v.problems.map(p => `- ${p}`)].join('\n'));
  process.exit(v.ok ? 0 : 1);
}
