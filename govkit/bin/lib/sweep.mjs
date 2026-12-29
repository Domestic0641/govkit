// `govkit update --all [--in <folder>]`: run in the kit's own repository, it finds every project on this host that has the kit installed and runs
// that project's own `bin/govkit update`. The projects are the folders under the folder searched (two levels, hidden and dependency folders skipped)
// and each folder Paseo's projects name (that folder alone), each counted once, in its main checkout. One project's refusal never stops the rest.
import {readdirSync, statSync, existsSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {homedir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {git, worktreesOf, commonDir} from './git-store.mjs';
import {refuse} from './refusal.mjs';
import {RECORD, LAUNCHER, TAG_RE, sortTags, isKitSource, topOf, real, readRecord, STARTER_NOTICE, DROPPED_SETTINGS_PREFIX} from './install.mjs';
import {paseoProjectFolders} from './launch.mjs';
import {firstLine} from './launch-core.mjs';

const SKIP = new Set(['node_modules', 'vendor', 'venv', 'site-packages', '__pycache__', 'target', 'dist', 'build']);
const dirs = folder => { try { return readdirSync(folder).filter(n => !n.startsWith('.') && !SKIP.has(n)).map(n => join(folder, n)).filter(f => { try { return statSync(f).isDirectory(); } catch { return false; } }); } catch { return []; } };

// The folders under `folder` to two levels: [child, grandchild, …].
export const candidatesUnder = folder => { const one = dirs(folder); return [...one, ...one.flatMap(dirs)]; };
// The main checkout of the project a folder belongs to, when the folder is the top of a checkout; else null.
function mainCheckout(folder) {
  const top = topOf(folder);
  if (!top || real(top) !== real(folder)) return null;
  return worktreesOf(top)[0]?.path ?? top;
}

export function sweep({kitTop, folder, env = process.env}) {
  const out = [], searched = resolve(folder ?? join(env.HOME || homedir(), 'Dev'));
  if (!existsSync(searched)) throw refuse('no-folder', 'stop', `${searched} is not a folder, so there is nothing to search. Name one with --in <folder>.`, 'Nothing was changed.');
  const paseo = paseoProjectFolders(env);
  const found = new Map(), kitCommon = real(commonDir(kitTop) ?? kitTop);
  const consider = f => {
    const main = mainCheckout(f);
    if (!main || !existsSync(join(main, RECORD)) || isKitSource(main) || real(commonDir(main) ?? main) === kitCommon) return;
    found.set(real(main), main);
  };
  for (const f of candidatesUnder(searched)) consider(f);
  if (paseo.ok) for (const f of paseo.folders) if (existsSync(f)) consider(f);
  const projects = [...found.values()].sort();
  out.push(`Searched ${searched} (two levels)${paseo.ok ? " and Paseo's projects" : ''}: ${projects.length} project${projects.length === 1 ? '' : 's'} with the kit installed.`);
  if (!paseo.ok) out.push(`Paseo's projects were not searched (${paseo.why}); only ${searched} was.`);
  const sources = new Set();
  let noticed = false;
  for (const p of projects) {
    let rec = null; try { rec = readRecord(p); } catch { /* the update says it */ }
    if (rec?.source) sources.add(rec.source);
    const launcher = join(p, LAUNCHER), r = existsSync(launcher)
      ? spawnSync(launcher, ['update'], {cwd: p, encoding: 'utf8', env, maxBuffer: 1 << 26})
      : spawnSync(process.execPath, [join(p, 'govkit', 'bin', 'govkit.mjs'), 'update'], {cwd: p, encoding: 'utf8', env, maxBuffer: 1 << 26});
    if (r.error || r.status !== 0) { out.push(`${p}: refused: ${firstLine(r.stderr) || firstLine(r.stdout) || (r.error ? r.error.message : `exit ${r.status}`)}`); continue; }
    noticed ||= r.stdout.includes(STARTER_NOTICE);
    const lines = r.stdout.trim().split('\n'), report = lines.findLast(l => l.startsWith('Report: ')) ?? lines.at(-1), current = /already current at (\S+?);/.exec(r.stdout);
    out.push(`${p}: ${current ? `already current at ${current[1]} · ` : ''}${report}`);
    const droppedLine = lines.find(l => l.startsWith(DROPPED_SETTINGS_PREFIX));
    if (droppedLine) out.push(`${p}: ${droppedLine}`);
  }
  if (noticed) out.push(STARTER_NOTICE);
  // A release the kit here holds and the source the projects update from lacks.
  const mine = sortTags((git(kitTop, ['tag', '-l', 'govkit-v*'], {soft: true}) ?? '').split('\n').filter(Boolean)).at(-1);
  for (const src of sources) {
    const theirs = sortTags((git(kitTop, ['ls-remote', '--tags', src, 'govkit-v*'], {soft: true}) ?? '').split('\n').map(l => /refs\/tags\/(\S+?)(\^\{\})?$/.exec(l)?.[1]).filter(t => t && TAG_RE.test(t))).at(-1);
    if (mine && theirs !== mine && (!theirs || sortTags([mine, theirs]).at(-1) === mine)) out.push(`The kit here holds ${mine}, a later release than ${src} has${theirs ? ` (${theirs})` : ''}: the projects update from that source, so push the tag there (git push origin ${mine}) to bring them to it.`);
  }
  return {output: out.join('\n') + '\n'};
}
