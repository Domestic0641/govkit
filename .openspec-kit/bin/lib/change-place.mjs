// Where a change is and may be made (C3b design D6): helpers `active-change-paths`, `openspec-show`, `target-creation-check` and
// `worktree`. Only `worktree create` writes: the branch `change/<name>`, its worktree under `<primary>/.osgk-worktrees/<name>`
// and the line `/.osgk-worktrees/` in `.git/info/exclude`. No fetch. Names no harness. Git runs through `git()` of git-store.
import {existsSync, readFileSync, appendFileSync, mkdirSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {git, revParse, isAncestor, readAt, listAt, childrenAt} from './git-store.mjs';
import {activeChanges, qualifiedDefault, primaryOf, NO_FETCH} from './project.mjs';
import {parseRecord, get} from './records.mjs';

export const NO_PULL_REQUESTS = 'open pull requests are not read (design-gaps.md).';
export const WT_DIR = '.osgk-worktrees';
const NAME = /^[a-z0-9][a-z0-9.-]*$/;
const checkName = name => { if (!NAME.test(name ?? '')) throw new Error(`"${name}" is not a change name (lower-case letters, digits, dots and dashes)`); };

// The registered worktrees: [{path, head, branch (without refs/heads/) | null, detached, primary}]. The first is the primary.
export function worktreeList(repo) {
  return git(repo, ['worktree', 'list', '--porcelain']).split('\n\n').map(b => b.trim()).filter(Boolean).map((block, i) => {
    const lines = block.split('\n'), field = k => lines.find(l => l.startsWith(`${k} `))?.slice(k.length + 1) ?? null;
    const b = field('branch');
    return {path: field('worktree'), head: field('HEAD'), branch: b ? b.replace(/^refs\/heads\//, '') : null, detached: lines.includes('detached'), bare: lines.includes('bare'), primary: i === 0};
  });
}

// ---- active-change-paths
// The paths a design names under its heading for the files and state it may change: the backticked text under the first heading
// that says "may change", to the next heading of the same or a higher level.
export function designPaths(design) {
  if (!design) return [];
  const lines = design.split('\n'), out = new Set(), tokens = l => { for (const m of l.matchAll(/`([^`\s]+)`/g)) if (/[/.]/.test(m[1])) out.add(m[1]); };
  for (const l of lines) if (/^Files and state it may change:/i.test(l)) tokens(l);   // the inline form
  const i = lines.findIndex(l => /^#{1,6} .*may change/i.test(l));
  if (i >= 0) {
    const level = lines[i].match(/^#+/)[0].length;
    for (let k = i + 1; k < lines.length; k++) {
      const h = lines[k].match(/^(#+) /); if (h && h[1].length <= level) break;
      tokens(lines[k]);
    }
  }
  return [...out];
}
const overlaps = (a, b) => a === b || (a.endsWith('/') && b.startsWith(a)) || (b.endsWith('/') && a.startsWith(b));
export function activeChangePaths(repo, given = [], {remote = 'origin'} = {}) {
  const a = activeChanges(repo, {remote}), defTip = revParse(repo, a.default.ref);
  const changes = a.changes.map(c => {
    const base = git(repo, ['merge-base', defTip, c.tip], {soft: true})?.trim();
    const changed = base ? git(repo, ['diff', '--name-only', `${base}..${c.tip}`]).split('\n').filter(Boolean) : null;
    return {name: c.name, tip: c.tip, base: base ?? null, changed, designed: designPaths(c.files['design.md'])};
  });
  const shared = given.map(p => ({path: p, changes: changes.filter(c => [...(c.changed ?? []), ...c.designed].some(q => overlaps(p, q))).map(c => c.name)})).filter(s => s.changes.length);
  return {default: a.default, changes, given, shared, limits: a.limits};
}
export function renderPaths(r) {
  const out = [`active changes: ${r.changes.length} (default ${r.default.ref})`];
  for (const c of r.changes) {
    out.push(`- ${c.name} · tip ${c.tip.slice(0, 9)}`, `  changed against the default${c.base ? ` (merge base ${c.base.slice(0, 9)})` : ''}: ${c.changed === null ? 'unknown: no merge base' : c.changed.length ? c.changed.join(', ') : 'none'}`,
      `  its design says it may change: ${c.designed.length ? c.designed.join(', ') : 'none named'}`);
  }
  if (r.given.length) out.push(`shared with the paths given (${r.given.length}): ${r.shared.length ? '' : 'none'}`, ...r.shared.map(s => `- ${s.path}: ${s.changes.join(', ')}`));
  return [...out, ...r.limits].join('\n');
}

// ---- openspec-show
const cli = env => env.OSGK_OPENSPEC_CLI || 'openspec';
export function openspecShow(repo, name, {type, deltasOnly = false, env = process.env} = {}) {
  if (type && !['spec', 'change'].includes(type)) throw new Error(`--type is spec or change, not "${type}"`);
  const primary = primaryOf(repo), tip = revParse(repo, `refs/heads/change/${name}`);
  let cwd = primary, where = 'the primary checkout';
  if (tip && type !== 'spec') {
    const held = worktreeList(repo).filter(w => !w.primary && w.branch === `change/${name}`);
    if (!held.length) return {ok: false, where: `change ${name} lives on its branch change/${name} (tip ${tip.slice(0, 9)}), which has no worktree; read it there (worktree create) or with git show.`};
    cwd = held[0].path; where = `the change's worktree ${cwd}`;
  }
  const args = ['show', name, '--json', ...(type ? ['--type', type] : []), ...(deltasOnly ? ['--deltas-only'] : [])];
  const v = spawnSync(cli(env), ['--version'], {cwd, encoding: 'utf8', env, timeout: 60000});
  const r = spawnSync(cli(env), args, {cwd, encoding: 'utf8', env, timeout: 60000});
  if (r.status !== 0) return {ok: false, where, call: `openspec ${args.join(' ')}`, error: (r.stderr || r.error?.message || '').trim().split('\n')[0]};
  let result; try { result = JSON.parse(r.stdout); } catch { result = r.stdout; }
  return {ok: true, where, call: `openspec ${args.join(' ')}`, version: (v.stdout || '').trim() || null, result};
}
export const renderShow = r => r.ok ? [`${r.call} (in ${r.where}; openspec ${r.version ?? 'version unknown'})`, typeof r.result === 'string' ? r.result : JSON.stringify(r.result, null, 2)].join('\n')
  : r.call ? `${r.call} failed in ${r.where}: ${r.error}` : r.where;

// ---- target-creation-check change <name>
const refsSnapshot = repo => git(repo, ['for-each-ref', '--format=%(refname) %(objectname)']);
// The one read (D6). Returns {result: clear|collision|changed|incomplete, found: [...], reuse: [...], coverage: [...]}.
export function targetCreationCheck(repo, name, {idea = null, remote = 'origin', between} = {}) {
  checkName(name);
  const found = [], reuse = [], unread = [], coverage = [];
  const before = refsSnapshot(repo);
  const read = (what, f) => { try { f(); coverage.push(what); } catch (e) { unread.push(`${what}: ${e.message.split('\n')[0]}`); } };
  let def = null;
  read('the default branch', () => {
    def = qualifiedDefault(repo, {remote});
    if (listAt(repo, def.ref, `openspec/changes/${name}`).length) found.push(`openspec/changes/${name}/ on the default branch (${def.ref})`);
    for (const d of childrenAt(repo, def.ref, 'openspec/changes/archive')) if (/^\d{4}-\d\d-\d\d-/.test(d) && d.slice(11) === name) found.push(`openspec/changes/archive/${d}/ on the default branch`);
  });
  read('every local and remote-tracking branch change/<name> and archive/change/<name>', () => {
    const refs = git(repo, ['for-each-ref', '--format=%(refname) %(objectname)']).split('\n').filter(Boolean).map(l => l.split(' '))
      .filter(([r]) => new RegExp(`^refs/(heads|remotes/[^/]+)/(archive/)?change/${name.replace(/\./g, '\\.')}$`).test(r));
    for (const [ref, sha] of refs) {
      if (ref.includes('/archive/change/')) { found.push(`${ref} (${sha.slice(0, 9)})`); continue; }
      const own = def && isAncestor(repo, sha, def.ref) ? 'it has no commit beyond the default' : ownBy(repo, sha, name, idea);
      (own ? reuse : found).push(own ? `${ref} (${sha.slice(0, 9)}): reuse, ${own}` : `${ref} (${sha.slice(0, 9)})`);
    }
  });
  read('every registered worktree', () => {
    for (const w of worktreeList(repo)) {
      if (w.branch === `archive/change/${name}`) found.push(`worktree ${w.path} holds archive/change/${name}`);
      if (w.path === join(primaryOf(repo), WT_DIR, name) && w.branch !== `change/${name}`) found.push(`worktree ${w.path} holds ${w.branch ?? 'a detached HEAD'}`);
      if (w.branch === `change/${name}` && w.primary) found.push(`the primary checkout ${w.path} has change/${name} checked out`);
    }
  });
  between?.();
  const after = refsSnapshot(repo);
  coverage.push(NO_PULL_REQUESTS, NO_FETCH);
  const result = before !== after ? 'changed' : unread.length ? 'incomplete' : found.length ? 'collision' : 'clear';
  return {name, result, found, reuse, unread, coverage};
}
// Why the branch at sha is this idea's own change, or null: its change ledger's origin entry names the idea.
function ownBy(repo, sha, name, idea) {
  if (!idea) return null;
  const text = readAt(repo, sha, `openspec/changes/${name}/ledger.md`); if (!text) return null;
  const origin = parseRecord(text).entries.find(e => get(e, 'kind') === 'origin');
  return origin && get(origin, 'idea') === idea ? `its ledger's origin entry names idea ${idea}` : null;
}
export const renderCheck = r => [`target-creation-check change ${r.name}: ${r.result}`, ...r.found.map(f => `- collision: ${f}`), ...r.reuse.map(f => `- ${f}`),
  ...r.unread.map(u => `- not read: ${u}`), `coverage: ${r.coverage.join('; ')}`, ...(r.result === 'clear' ? [] : ['Only clear lets a change be created.'])].join('\n');

// ---- worktree create | verify | path
export const worktreePlace = (repo, name) => join(primaryOf(repo), WT_DIR, name);
export function worktreeVerify(repo, name) {
  checkName(name);
  const all = worktreeList(repo), held = all.filter(w => w.branch === `change/${name}`), place = worktreePlace(repo, name);
  if (held.some(w => w.primary)) throw new Error(`the primary checkout has change/${name} checked out; the change's worktree must be a non-primary worktree`);
  const at = all.find(w => resolve(w.path) === resolve(place));
  if (!held.length && at?.detached) throw new Error(`the worktree ${place} has a detached HEAD, not change/${name}`);
  if (!held.length) throw new Error(`no registered worktree holds change/${name}`);
  if (held.length > 1) throw new Error(`${held.length} worktrees hold change/${name}: ${held.map(w => w.path).join(', ')}`);
  return {path: held[0].path, branch: `change/${name}`, tip: held[0].head};
}
function excludeLine(repo) {
  const common = resolve(primaryOf(repo), git(primaryOf(repo), ['rev-parse', '--git-common-dir']).trim()), file = join(common, 'info', 'exclude');
  const text = existsSync(file) ? readFileSync(file, 'utf8') : '';
  if (text.split('\n').includes(`/${WT_DIR}/`)) return false;
  mkdirSync(dirname(file), {recursive: true}); appendFileSync(file, `${text && !text.endsWith('\n') ? '\n' : ''}/${WT_DIR}/\n`); return true;
}
// Creates or reuses the change's branch and worktree. base: the default tip the action observed (else the qualified default's tip).
export function worktreeCreate(repo, name, {base, idea = null, remote = 'origin'} = {}) {
  const check = targetCreationCheck(repo, name, {idea, remote});
  if (check.result !== 'clear') return {ok: false, check};
  const place = worktreePlace(repo, name), primary = primaryOf(repo), excluded = excludeLine(repo);
  const held = worktreeList(repo).filter(w => w.branch === `change/${name}` && !w.primary);
  if (held.length === 1) return {ok: true, check, created: false, excluded, path: held[0].path, branch: `change/${name}`, tip: held[0].head};
  if (held.length > 1) throw new Error(`${held.length} worktrees hold change/${name}; none is attached, duplicated or removed`);
  if (existsSync(place)) throw new Error(`${place} exists and is not change/${name}'s worktree; it is not touched`);
  const branchTip = revParse(repo, `refs/heads/change/${name}`);
  let start = null;
  if (branchTip) git(primary, ['worktree', 'add', '--quiet', place, `change/${name}`]);
  else {
    start = revParse(repo, base ?? qualifiedDefault(repo, {remote}).ref);
    if (!start) throw new Error(`the base ${base} does not resolve to a commit`);
    git(primary, ['worktree', 'add', '--quiet', '-b', `change/${name}`, place, start]);
  }
  const v = worktreeVerify(repo, name);
  return {ok: true, check, created: true, reusedBranch: !!branchTip, base: start, excluded, ...v};
}
// pf: the bootstrap preflight's result in the worktree (change C4, design D3, gap G7). Only a ready preflight prints the call that
// makes the change folder; a failed or missing one prints the failure instead.
export const renderCreate = (r, pf, {specImpact = null} = {}) => !r.ok ? renderCheck(r.check) + '\nNo branch or worktree was made.' : [
  `worktree ${r.created ? 'created' : 'reused'}: ${r.path} · ${r.branch} · tip ${r.tip.slice(0, 9)}${r.base ? ` (made at ${r.base.slice(0, 9)})` : r.created ? ' (the existing branch, checked out)' : ''}`,
  ...(r.excluded ? [`added /${WT_DIR}/ to .git/info/exclude`] : []),
  `target-creation-check: ${r.check.result}${r.check.reuse.length ? ` (${r.check.reuse.join('; ')})` : ''}`,
  ...(pf?.made ? (pf.ok ? [`openspec-preflight: ready · openspec ${pf.version} (the change folder openspec/changes/${r.branch.slice('change/'.length)}/ exists: no new change is made)`]
      : [`preflight-failed (stop): openspec-preflight: ${pf.failure ?? 'not run'}`, 'Fix the cause and run worktree create again (it reuses the worktree).'])
    : pf?.ok ? [`openspec-preflight (bootstrap): ready · openspec ${pf.version}`, `next, inside the worktree: cd ${r.path} && openspec new change ${r.branch.slice('change/'.length)}${specImpact === 'none' ? ` && printf 'skip_specs: true\\n' >> openspec/changes/${r.branch.slice('change/'.length)}/.openspec.yaml` : ''}`]
    : [`preflight-failed (stop): openspec-preflight (bootstrap): ${pf?.failure ?? 'not run'}`, 'The change folder is not to be made until the preflight passes; fix the cause and run worktree create again (it reuses the worktree).'])].join('\n');
