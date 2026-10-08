import { readdir, lstat, readFile, realpath } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { projectFile } from './safe-files.mjs';
import { execFileSync } from 'node:child_process';

const SLUG = /^[a-z0-9][a-z0-9-]*$/u;
const ENTRIES = Object.freeze({
  roadmap: ['osgk-roadmap-develop'],
  improvement: ['osgk-improvement-capture'],
  'new-change': ['osgk-change-initiate'],
  'existing-change': ['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-execute', 'osgk-change-review', 'osgk-change-complete'],
});

// Derive from the qualification contract; same-kind occurrences are not ambiguity.
export function targetKindForEntry(entry) {
  const kinds = new Set(Object.entries(ENTRIES).filter(([, entries]) => entries.includes(entry))
    .map(([kind]) => kind.endsWith('-change') ? 'change' : kind));
  if (kinds.size !== 1) throw coded('establishment-entry-invalid');
  return [...kinds][0];
}

function coded(code) { return Object.assign(new Error(code), { code }); }
function git(root, args) { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim(); }
function descriptiveTitle(text, identity) {
  const title = /^#\s+(.+)$/mu.exec(text)?.[1]?.trim();
  return title && title.length <= 160 && title !== identity ? title : null;
}
async function rowTitle(root, row) {
  const path = row.kind === 'change' ? row.path.replace(/\.openspec\.yaml$/u, 'proposal.md') : row.path;
  try {
    let text;
    if (row.worktreeRoot || row.source === 'current worktree') {
      const sourceRoot = row.worktreeRoot ?? root;
      await projectFile(sourceRoot, join(sourceRoot, path), 'unsafe-target-title');
      if ((await lstat(join(sourceRoot, path))).size > 128 * 1024) return { title: null, titlePath: path };
      text = await readFile(join(sourceRoot, path), 'utf8');
    } else text = execFileSync('git', ['-C', root, 'show', `${row.sourceCommit}:${path}`], { encoding: 'utf8', maxBuffer: 128 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
    return { title: descriptiveTitle(text, row.identity), titlePath: path };
  } catch { return { title: null, titlePath: path }; } // Optional title failure never invents a summary.
}
function identityOf(name) { return name.replace(/^\d{4}-\d{2}-\d{2}-/u, ''); }
const SOURCES = [
  { kind: 'roadmap', directory: 'roadmaps', marker: 'roadmap.md' },
  { kind: 'change', directory: 'openspec/changes', marker: '.openspec.yaml' },
  { kind: 'improvement', directory: 'improvements/features', marker: 'improvement.md' },
  { kind: 'improvement', directory: 'improvements/bugs', marker: 'improvement.md' },
];
const ARCHIVES = [
  { kind: 'roadmap', directory: 'roadmaps/archive', marker: 'roadmap.md' },
  { kind: 'change', directory: 'openspec/changes/archive', marker: '.openspec.yaml' },
  { kind: 'improvement', directory: 'improvements/archive', marker: 'improvement.md' },
];

async function sourceRows(root, source, archived = false, selectedIdentity = null) {
  const path = join(root, source.directory);
  let entries;
  try {
    let directory = root;
    for (const component of source.directory.split('/')) {
      directory = join(directory, component);
      const info = await lstat(directory);
      if (!info.isDirectory() || info.isSymbolicLink()) throw coded('unsafe-target-source');
    }
    entries = await readdir(path, { withFileTypes: true });
  }
  catch (error) {
    if (error.code === 'ENOENT') return { rows: [], coverage: { source: source.directory, status: 'absent', diagnostic: null } };
    return { rows: [], coverage: { source: source.directory, status: 'unavailable', diagnostic: error.code ?? 'read-failed' } };
  }
  const rows = []; let failure = null;
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name === 'archive' || !SLUG.test(entry.name)) continue;
    if (selectedIdentity && (archived ? identityOf(entry.name) : entry.name) !== selectedIdentity) continue;
    if (entry.isSymbolicLink()) { failure = 'symbolic-target-directory'; continue; }
    if (!entry.isDirectory()) continue;
    const candidatePath = `${source.directory}/${entry.name}/${source.marker}`;
    try {
      await projectFile(root, join(root, candidatePath), 'unsafe-target-source');
      const info = await lstat(join(root, candidatePath));
      if (!info.isFile() || info.isSymbolicLink()) { failure = 'invalid-target-marker'; continue; }
      rows.push({ kind: source.kind, identity: archived ? identityOf(entry.name) : entry.name, existing: true, status: archived ? 'archived' : 'active', path: candidatePath, source: 'current worktree' });
    } catch (error) { if (error.code !== 'ENOENT') failure = error.code ?? 'marker-unavailable'; }
  }
  return { rows, coverage: { source: source.directory, status: failure ? 'partial' : 'inspected', diagnostic: failure } };
}

function placementFacts(root) {
  const worktrees = []; const branchMap = new Map();
  for (const record of git(root, ['worktree', 'list', '--porcelain', '-z']).split('\0\0')) {
    const fields = record.split('\0'); const path = fields.find(field => field.startsWith('worktree '))?.slice(9);
    if (!path) continue;
    const branch = fields.find(field => field.startsWith('branch refs/heads/'))?.slice(18) ?? null;
    worktrees.push({path, branch, bare: fields.includes('bare')});
    if (branch) branchMap.set(branch, path);
  }
  let remoteDefault = null;
  try { remoteDefault = git(root, ['symbolic-ref', '--quiet', '--short', 'refs/remotes/origin/HEAD']).replace(/^origin\//u, ''); } catch { /* Optional remote default. */ }
  const defaultBranch = remoteDefault; // A familiar primary branch name is not proof of the repository default.
  const refs = git(root, ['for-each-ref', '--format=%(refname)', 'refs/heads', 'refs/remotes']).split('\n').filter(ref => ref && !ref.endsWith('/HEAD'));
  return { worktrees, branchMap, defaultBranch, defaultWorktree: defaultBranch ? branchMap.get(defaultBranch) ?? null : null, refs };
}

function branchRows(root, ref, source, targetIdentity = null) {
  const directory = targetIdentity ? `${source.directory}/${targetIdentity}` : source.directory;
  const output = git(root, ['ls-tree', '-r', '--name-only', ref, '--', directory]);
  const pattern = new RegExp(`^${source.directory.replaceAll('.', '\\.')}\/([^/]+)\/${source.marker.replaceAll('.', '\\.')}$$`, 'u');
  return output.split('\n').flatMap(path => {
    const match = pattern.exec(path);
    return match && SLUG.test(match[1]) && match[1] !== 'archive' ? [{ kind: source.kind, identity: match[1], existing: true, status: 'branch-only', path, source: ref }] : [];
  });
}

// One read-only scope for discovery and selected-identity consistency checks.
async function worktreeSources(root, placement, target = null) {
  const current = resolve(root); const common = await realpath(git(root, ['rev-parse', '--path-format=absolute', '--git-common-dir']));
  const checkouts = placement.worktrees.filter(tree => !tree.bare);
  if (!checkouts.some(tree => resolve(tree.path) === current)) {
    const branch = git(root, ['rev-parse', '--abbrev-ref', 'HEAD']);
    checkouts.unshift({path: current, branch: branch === 'HEAD' ? null : branch});
  }
  const rows = [], coverage = [];
  for (const tree of checkouts) {
    const path = resolve(tree.path); const sourceName = path === current ? 'current worktree' : `worktree:${path}`;
    try {
      const info = await lstat(path);
      if (!info.isDirectory() || info.isSymbolicLink() || await realpath(path) !== path) throw coded('unsafe-target-worktree');
      if (await realpath(git(path, ['rev-parse', '--path-format=absolute', '--git-common-dir'])) !== common) throw coded('foreign-target-worktree');
      const observed = git(path, ['rev-parse', '--abbrev-ref', 'HEAD']);
      const observedBranch = observed === 'HEAD' ? null : observed;
      if (observedBranch !== tree.branch) throw coded('target-worktree-branch-changed');
      for (const [definitions, archived] of [[SOURCES, false], [ARCHIVES, true]]) {
        for (const definition of definitions.filter(item => !target || item.kind === target.kind)) {
          const inspected = await sourceRows(path, definition, archived, target?.identity ?? null);
          rows.push(...inspected.rows.map(row => ({...row, source: sourceName, worktreeRoot: path, observedBranch})));
          coverage.push({...inspected.coverage, source: `${sourceName}/${definition.directory}`});
        }
      }
    } catch (error) {
      const absent = error.code === 'ENOENT' && await lstat(path).then(() => false, failure => failure.code === 'ENOENT');
      coverage.push({source: sourceName, status:absent ? 'absent' : 'unavailable', diagnostic:absent ? 'registered-worktree-not-present' : error.code ?? 'worktree-read-failed'});
    }
  }
  return {rows, coverage};
}

export async function targetCatalog(root) {
  const placement = placementFacts(root);
  const {rows, coverage} = await worktreeSources(root, placement);
  // Inspect fetched trees without network access; title reads are optional and
  // pinned to the same tree as each marker. No lifecycle readiness is inferred.
  for (const ref of placement.refs) {
    try {
      const sourceCommit = git(root, ['rev-parse', ref]);
      const found = SOURCES.flatMap(source => branchRows(root, sourceCommit, source)).map(row => ({ ...row, source: ref, sourceCommit }));
      for (const source of ARCHIVES) {
        const paths = git(root, ['ls-tree', '-r', '--name-only', sourceCommit, '--', source.directory]).split('\n');
        for (const path of paths) {
          const parts = path.split('/');
          if (parts.length === source.directory.split('/').length + 2 && parts.at(-1) === source.marker && SLUG.test(parts.at(-2))) found.push({kind: source.kind, identity: identityOf(parts.at(-2)), existing: true, status: 'archived', path, source: ref, sourceCommit});
        }
      }
      rows.push(...found); coverage.push({ source: ref, status: 'inspected', diagnostic: null });
    } catch (error) { coverage.push({ source: ref, status: 'unavailable', diagnostic: error.code ?? 'branch-read-failed' }); }
  }
  for (const row of rows) if (row.status !== 'archived') Object.assign(row, await rowTitle(root, row));
  const candidates = [];
  for (const row of rows) {
    const existing = candidates.find(item => item.kind === row.kind && item.identity === row.identity);
    if (!existing) candidates.push({ ...row, sources: [{ source: row.source, path: row.path, status: row.status, ...(row.sourceCommit ? { sourceCommit: row.sourceCommit } : {}), ...(row.worktreeRoot ? {worktreeRoot:row.worktreeRoot, observedBranch:row.observedBranch} : {}), ...(row.titlePath ? { title: row.title, titlePath: row.titlePath } : {}) }] });
    else {
      existing.sources.push({ source: row.source, path: row.path, status: row.status, ...(row.sourceCommit ? { sourceCommit: row.sourceCommit } : {}), ...(row.worktreeRoot ? {worktreeRoot:row.worktreeRoot, observedBranch:row.observedBranch} : {}), ...(row.titlePath ? { title: row.title, titlePath: row.titlePath } : {}) });
      if (row.status === 'active' || existing.status === 'branch-only' && row.status === 'archived') Object.assign(existing, row);
      if (!existing.title && row.title) { existing.title = row.title; existing.titlePath = row.titlePath; existing.titleSource = row.source; }
    }
  }
  const defaultRefs = placement.defaultBranch ? [`refs/heads/${placement.defaultBranch}`, `refs/remotes/origin/${placement.defaultBranch}`].filter(ref => placement.refs.includes(ref)) : [];
  const defaultRef = defaultRefs[0] ?? null;
  const defaultInspected = defaultRefs.length > 0 && defaultRefs.every(ref => coverage.some(item => item.source === ref && item.status === 'inspected'));
  for (const row of candidates) {
    const presentOnDefault = placement.defaultBranch && row.sources.some(source => source.status !== 'archived' && (defaultRefs.includes(source.source) || source.worktreeRoot && source.observedBranch === placement.defaultBranch));
    row.onDefaultBranch = presentOnDefault ? true : defaultInspected ? false : null;
    row.ownBranch = `${row.kind}/${row.identity}`;
    row.ownBranchExists = row.sources.some(source => source.status !== 'archived' && (source.source === `refs/heads/${row.ownBranch}` || source.source.startsWith('refs/remotes/') && source.source.endsWith('/'+row.ownBranch)));
    if (row.kind === 'improvement') row.improvementClass = row.path.startsWith('improvements/bugs/') ? 'bug' : row.path.startsWith('improvements/features/') ? 'feature' : null;
  }
  for (const row of candidates) row.conflict = row.sources.some(item => item.status === 'archived') && row.sources.some(item => item.status !== 'archived');
  for (const row of candidates.filter(row => row.kind === 'change')) {
    row.branch = `change/${row.identity}`; row.branchExists = placement.refs.includes(`refs/heads/${row.branch}`); row.worktree = placement.branchMap.get(row.branch) ?? null;
  }
  return { schema: 'osgk-target-catalog/v1', candidates: candidates.sort((a, b) => a.kind.localeCompare(b.kind) || a.identity.localeCompare(b.identity)), defaultBranch: placement.defaultBranch, defaultRef, defaultRefs, defaultInspected, defaultWorktree: placement.defaultWorktree,
    coverage: { sources: coverage, complete: coverage.every(item => ['absent', 'inspected'].includes(item.status)), limitation: 'Current checkout, registered local worktrees (including uncommitted markers), and local/already-fetched remote-tracking branch trees were inspected without fetching. Archive-only rows are omitted from ordinary display; conflicts require narrow named-target checks. Unknown remote-only objects are not inspected.' } };
}

// Establishment rechecks only the selected identity. Changes to an unrelated
// plan, archive or branch tip do not invalidate that decision.
export async function selectedTargetEvidence(root, target) {
  if (!target || !ENTRIES[target.kind === 'change' ? 'new-change' : target.kind] || !SLUG.test(target.identity)) throw coded('frame-target-invalid');
  const placement = placementFacts(root); const sources = SOURCES.filter(source => source.kind === target.kind);
  const inspected = await worktreeSources(root, placement, target);
  if (inspected.coverage.some(source => ['partial','unavailable'].includes(source.status))) throw coded('selected-target-source-unavailable');
  const active = inspected.rows.filter(row => row.status !== 'archived').map(({source,path}) => ({source,path}));
  const archived = inspected.rows.filter(row => row.status === 'archived').map(({source,path}) => ({source,path}));
  for (const ref of placement.refs) {
    for (const source of sources) active.push(...branchRows(root, ref, source, target.identity).map(({ source, path }) => ({ source, path })));
    for (const source of ARCHIVES.filter(source => source.kind === target.kind)) {
      const names = git(root, ['ls-tree', '-r', '--name-only', ref, '--', source.directory]).split('\n').map(path => path.split('/')[source.directory.split('/').length]).filter(Boolean);
      for (const name of [...new Set(names)].filter(name => identityOf(name) === target.identity)) {
        const path = `${source.directory}/${name}/${source.marker}`;
        if (git(root, ['ls-tree', '-r', '--name-only', ref, '--', path]) === path) archived.push({ source: ref, path });
      }
    }
  }
  return targetEvidence(target, active, archived);
}

function targetEvidence(target, active, archives) {
  const sorted = rows => [...new Map(rows.map(row => [`${row.source}:${row.path}`, row])).values()].sort((a,b) => `${a.source}:${a.path}`.localeCompare(`${b.source}:${b.path}`));
  return { kind: target.kind, identity: target.identity, existing: active.length > 0, archived: archives.length > 0, active: sorted(active), archives: sorted(archives) };
}
export function selectedTargetEvidenceFromCatalog(target, catalog) {
  const rows = catalog.candidates.filter(row => row.kind === target.kind && row.identity === target.identity);
  const sources = rows.flatMap(row => row.sources ?? [{ source: row.source, path: row.path, status: row.status, ...(row.sourceCommit ? { sourceCommit: row.sourceCommit } : {}), ...(row.worktreeRoot ? {worktreeRoot:row.worktreeRoot, observedBranch:row.observedBranch} : {}), ...(row.titlePath ? { title: row.title, titlePath: row.titlePath } : {}) }]);
  return targetEvidence(target, sources.filter(row => row.status !== 'archived').map(({source,path}) => ({source,path})), sources.filter(row => row.status === 'archived').map(({source,path}) => ({source,path})));
}

export function qualifyTarget(target, catalog, entry) {
  if (!catalog || catalog.schema !== 'osgk-target-catalog/v1' || !Array.isArray(catalog.candidates)) throw coded('target-catalog-unavailable');
  if (!target || !['roadmap', 'improvement', 'change'].includes(target.kind) || !SLUG.test(target.identity)) throw coded('frame-target-invalid');
  const matches = catalog.candidates.filter(item => item.kind === target.kind && item.identity === target.identity);
  if (matches.some(item => item.status === 'archived' || item.conflict || item.sources?.some(source => source.status === 'archived'))) throw coded('archived-target-requires-owning-route');
  const existing = matches.some(item => item.status !== 'archived');
  if (!existing && catalog.coverage?.complete === false) throw coded('target-source-coverage-incomplete');
  const key = target.kind === 'change' ? `${existing ? 'existing' : 'new'}-change` : target.kind;
  if (entry !== null && !ENTRIES[key].includes(entry)) throw coded('target-entry-incompatible');
  return { existing, requiredBranch: target.kind === 'change' && existing ? `change/${target.identity}` : target.kind === 'roadmap' ? catalog.defaultBranch : null };
}

export function classifyPlacement(target, catalog, currentBranch, qualification = qualifyTarget(target, catalog, null)) {
  if (target.kind === 'improvement') return { status: 'deferred-improvement-topology', currentBranch, requiredBranch: null };
  if (target.kind === 'change' && !qualification.existing) return { status: 'change-initiate-creation', currentBranch, requiredBranch: null };
  const requiredBranch = qualification.requiredBranch;
  return { status: !requiredBranch ? 'unknown-default' : currentBranch === requiredBranch ? 'matched' : 'mismatch', currentBranch, requiredBranch };
}
