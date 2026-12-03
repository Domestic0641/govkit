// The practice-result store (C6 design D3): the state change.complete carries between its steps, kept outside every
// tracked tree in `<git common dir>/osgk/complete/<name>/`. Two JSON files: `practice.json` (the last passing practice
// archive result) and `links.json` (the saved link inventory). The folder is durable on the host, unlike the temporary
// folder, which a reboot can clear during an owner stop. Node built-ins only.
import {mkdirSync, readFileSync, writeFileSync, renameSync, rmSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {commonDir} from './session-adapter.mjs';

export const FILES = {practice: 'practice.json', links: 'links.json', 'check-run': 'check-run.json'};
export function storeDir(repo, name) {
  const common = commonDir(repo);
  if (!common) throw new Error(`no-repository (state): ${repo} is not inside a Git repository`);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) throw new Error(`bad-name (form): "${name}" is not a change name`);
  return join(common, 'osgk', 'complete', name);
}
export const storePath = (repo, name, kind) => join(storeDir(repo, name), FILES[kind]);
// The saved value, or null when there is none or it does not parse.
export function load(repo, name, kind) {
  const p = storePath(repo, name, kind);
  if (!existsSync(p)) return null;
  try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; }
}
// Saves `value` (written to a temporary file, then renamed, so a reader sees the old or the new file whole). The practice
// result is kept only when it passed (the rehearsal passed and its gate passed or found no declared check): a failing result removes the earlier one, so the store holds the last passing
// result only. Returns the path, or null when nothing is kept.
export function save(repo, name, kind, value) {
  const p = storePath(repo, name, kind);
  mkdirSync(storeDir(repo, name), {recursive: true});
  if (kind === 'practice' && !(['pass', 'none-declared'].includes(value?.integrationCheck?.status) && (value.status === undefined || value.status === 'passed'))) { rmSync(p, {force: true}); return null; }
  const tmp = `${p}.${process.pid}.tmp`;
  writeFileSync(tmp, JSON.stringify(value, null, 2) + '\n');
  renameSync(tmp, p);
  return p;
}
export const clear = (repo, name, kind) => rmSync(storePath(repo, name, kind), {force: true});
