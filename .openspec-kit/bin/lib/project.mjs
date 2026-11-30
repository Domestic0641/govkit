// What the action commands observe about the project (C3b design D5, D6): the qualified default branch, the active changes
// and the project context. Reads only: no fetch, no checkout, no write. Names no harness. OpenSpec's CLI is `openspec` on
// PATH, or OSGK_OPENSPEC_CLI.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {git, revParse, readAt, changeBranches} from './git-store.mjs';

export const NO_FETCH = 'no fetch: the remote-tracking refs were read as they are.';
export const primaryOf = repo => {
  const out = git(repo, ['worktree', 'list', '--porcelain'], {soft: true});
  return out ? out.split('\n')[0].replace(/^worktree /, '') : repo;
};

// The qualified default (D5): origin/HEAD when it is set; with no remote, the branch the primary checkout has checked out.
export function qualifiedDefault(repo, {remote = 'origin'} = {}) {
  const head = git(repo, ['symbolic-ref', `refs/remotes/${remote}/HEAD`], {soft: true})?.trim();   // the full refs/remotes/<remote>/<branch>, as the callers expect
  if (head && revParse(repo, head)) return {ref: head, how: `${remote}/HEAD`, note: null};
  const primary = primaryOf(repo), branch = git(primary, ['symbolic-ref', '--short', 'HEAD'], {soft: true})?.trim();
  if (!branch) throw new Error(`default branch unknown: ${remote}/HEAD is not set and the primary checkout ${primary} has no branch checked out`);
  return {ref: `refs/heads/${branch}`, how: 'primary checkout', note: `default branch: ${remote}/HEAD is not set, so the branch the primary checkout has checked out (${branch}) is taken as the default.`};
}

const FILES = ['proposal.md', 'design.md', 'tasks.md', 'ledger.md'];
const where = c => c.local && c.published ? `local and published${c.differ ? ', the two tips differ' : ''}` : c.local ? 'local' : 'published';
// The active changes (D6): every change/<name> branch, local and remote-tracking, that the default does not contain, with the
// change's files read at the tip. archive/ branches are not listed.
export function activeChanges(repo, {remote = 'origin'} = {}) {
  const def = qualifiedDefault(repo, {remote});
  const changes = changeBranches(repo, {remote, defaultRef: def.ref}).filter(c => !c.merged).map(c => {
    const tip = c.local ?? c.published, ref = c.local ? `refs/heads/change/${c.name}` : `refs/remotes/${remote}/change/${c.name}`;
    const files = Object.fromEntries(FILES.map(f => [f, readAt(repo, ref, `openspec/changes/${c.name}/${f}`)]));
    const t = files['tasks.md'] ?? '', done = (t.match(/^\s*- \[x\]/gim) ?? []).length, open = (t.match(/^\s*- \[ \]/gm) ?? []).length;
    return {name: c.name, tip, local: c.local, published: c.published, where: where(c), tasks: {done, total: done + open}, files};
  });
  return {default: def, changes, limits: [NO_FETCH, ...(def.note ? [def.note] : [])]};
}
export function renderActive(r, {files = true} = {}) {
  const lines = [`active changes: ${r.changes.length} (default ${r.default.ref})`];
  for (const c of r.changes) {
    lines.push(`- ${c.name} · tip ${c.tip.slice(0, 9)} · ${c.where} · tasks ${c.tasks.done} of ${c.tasks.total}`);
    if (files) for (const [f, text] of Object.entries(c.files)) lines.push(text === null ? `  ${f}: none at the tip` : `  ${f} (at ${c.tip.slice(0, 9)}):\n${text.replace(/\n$/, '').split('\n').map(l => `    ${l}`).join('\n')}`);
  }
  return [...lines, ...r.limits].join('\n');
}

// OpenSpec's CLI, run in the primary checkout. Returns the parsed JSON, or throws with OpenSpec's first line.
function openspecJson(cwd, args, env = process.env) {
  const r = spawnSync(env.OSGK_OPENSPEC_CLI || 'openspec', args, {cwd, encoding: 'utf8', env, timeout: 60000});
  if (r.status !== 0) throw new Error(`openspec ${args.join(' ')} failed: ${(r.stderr || r.error?.message || '').trim().split('\n')[0]}`);
  return JSON.parse(r.stdout);
}
// A top-level key's block of a YAML file, as written (comment lines left out), or null.
export function yamlBlock(text, key) {
  const lines = text.split('\n'), i = lines.findIndex(l => new RegExp(`^${key}:`).test(l));
  if (i < 0) return null;
  const out = [lines[i]];
  for (let k = i + 1; k < lines.length && (/^\s/.test(lines[k]) || lines[k] === ''); k++) if (!/^\s*#/.test(lines[k])) out.push(lines[k]);
  return out.join('\n').replace(/\s+$/, '');
}
export function policyLine(primary) {
  const f = join(primary, 'AGENTS.md');
  if (!existsSync(f)) return null;
  const m = readFileSync(f, 'utf8').match(/^## Repository publication policy\s*\n+\s*(Policy: .+)$/m);
  return m ? m[1].trim() : null;
}
// project.inventory and project.context (D5). Stops with the limitation when the project has no OpenSpec root.
export function projectContext(repo, {remote = 'origin', env = process.env} = {}) {
  const primary = primaryOf(repo);
  if (!existsSync(join(primary, 'openspec'))) return {ok: false, limitation: `no OpenSpec root: ${primary} has no openspec/ folder, so the project inventory and context cannot be read.`};
  const active = activeChanges(repo, {remote});
  const specs = openspecJson(primary, ['list', '--specs', '--json'], env).specs ?? [];
  const listed = openspecJson(primary, ['list', '--json'], env).changes ?? [];
  const cfgPath = join(primary, 'openspec', 'config.yaml'), cfg = existsSync(cfgPath) ? readFileSync(cfgPath, 'utf8') : null;
  return {ok: true, primary, inventory: {changes: active.changes.map(c => ({name: c.name, tip: c.tip, where: c.where, tasks: c.tasks})), specs: specs.map(s => s.id), checkoutChanges: listed.map(c => c.name)},
    context: {context: cfg && yamlBlock(cfg, 'context'), rules: cfg && yamlBlock(cfg, 'rules'), policy: policyLine(primary)}, limits: active.limits};
}
export function renderContext(r) {
  if (!r.ok) return r.limitation;
  const i = r.inventory, c = r.context;
  return [`project.inventory`, `active changes (active-changes): ${i.changes.length}`,
    ...i.changes.map(x => `- ${x.name} · tasks ${x.tasks.done} of ${x.tasks.total} · ${x.where}`),
    `specs: ${i.specs.length ? i.specs.join(', ') : 'none'}`,
    `changes in the primary checkout (openspec list): ${i.checkoutChanges.length ? i.checkoutChanges.join(', ') : 'none'}`,
    '', 'project.context', c.context ?? 'context: none', c.rules ?? 'rules: none',
    `publication policy: ${c.policy ?? 'none'}`, ...r.limits].join('\n');
}
