import { readdir, lstat, readFile, realpath } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { projectFile } from './safe-files.mjs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { splitLines, stripFinalNewline } from '../line-endings.mjs';

export const SLUG = /^[a-z0-9][a-z0-9-]*$/u;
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

// Evidence only: bounded named-path checks for the current change branch; no catalog scan.
export async function branchTarget(root, branch) {
  const identity = /^change\/(.+)$/u.exec(branch ?? '')?.[1];
  if (!identity || identity === 'archive' || !SLUG.test(identity)) return null;
  let path = root;
  for (const component of ['openspec', 'changes', identity]) {
    path = join(path, component);
    try {
      const info = await lstat(path);
      if (!info.isDirectory() || info.isSymbolicLink()) return null;
    } catch (error) { if (error.code === 'ENOENT') return null; throw error; }
  }
  try {
    const info = await lstat(join(path, '.openspec.yaml'));
    return info.isFile() && !info.isSymbolicLink() ? { kind: 'change', identity } : null;
  } catch (error) { if (error.code === 'ENOENT') return null; throw error; }
}

function coded(code) { return Object.assign(new Error(code), { code }); }
function git(root, args) { return stripFinalNewline(execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' })); }
function checkoutBranch(root) {
  try { return git(root, ['symbolic-ref', '--quiet', '--short', 'HEAD']); }
  catch (error) { if (error.status === 1) return null; throw coded('target-worktree-branch-unavailable'); }
}
function worktreeIdentity(root) {
  let output;
  try { output = git(root, ['rev-parse', '--path-format=absolute', '--git-common-dir', '--symbolic-full-name', 'HEAD']); }
  catch {
    // An unborn HEAD has a symbolic branch but no resolvable revision.
    // Keep the original separate queries for this exceptional checkout.
    try { return {common: git(root, ['rev-parse', '--path-format=absolute', '--git-common-dir']), branch: checkoutBranch(root)}; }
    catch { throw coded('target-worktree-identity-unavailable'); }
  }
  const fields = splitLines(output);
  if (fields.length !== 2 || !fields[0] || !fields[1] || fields[1] !== 'HEAD' && !fields[1].startsWith('refs/heads/')) {
    throw coded('target-worktree-identity-unavailable');
  }
  return { common: fields[0], branch: fields[1] === 'HEAD' ? null : fields[1].slice('refs/heads/'.length) };
}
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
      if ((await lstat(join(sourceRoot, path))).size > 1024 * 1024) return { title: null, titlePath: path };
      text = await readFile(join(sourceRoot, path), 'utf8');
    } else return { title: null, titlePath: path };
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
    if (selectedIdentity && !archived) {
      try {
        const info = await lstat(join(path, selectedIdentity));
        entries = [{name: selectedIdentity, isSymbolicLink: () => info.isSymbolicLink(), isDirectory: () => info.isDirectory()}];
      } catch (error) { if (error.code !== 'ENOENT') throw error; entries = []; }
    } else entries = await readdir(path, { withFileTypes: true });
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
      if (info.size > 1024 * 1024) throw coded('target-marker-too-large');
      const markerSha256 = createHash('sha256').update(await readFile(join(root, candidatePath))).digest('hex');
      rows.push({ markerSha256, kind: source.kind, identity: archived ? identityOf(entry.name) : entry.name, existing: true, status: archived ? 'archived' : 'active', path: candidatePath, source: 'current worktree' });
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
  return { worktrees, branchMap, defaultBranch, defaultWorktree: defaultBranch ? branchMap.get(defaultBranch) ?? null : null };
}

// One read-only scope for discovery and selected-identity consistency checks.
async function worktreeSources(root, placement, target = null) {
  const current = resolve(root); const currentIdentity = worktreeIdentity(root);
  const common = await realpath(currentIdentity.common);
  const checkouts = placement.worktrees.filter(tree => !tree.bare);
  if (!checkouts.some(tree => resolve(tree.path) === current)) {
    checkouts.unshift({path: current, branch: currentIdentity.branch});
  }
  const rows = [], coverage = [];
  for (const tree of checkouts) {
    const path = resolve(tree.path); const sourceName = path === current ? 'current worktree' : `worktree:${path}`;
    try {
      const info = await lstat(path);
      if (!info.isDirectory() || info.isSymbolicLink() || await realpath(path) !== path) throw coded('unsafe-target-worktree');
      const identity = path === current ? currentIdentity : worktreeIdentity(path);
      if (await realpath(identity.common) !== common) throw coded('foreign-target-worktree');
      const observedBranch = identity.branch;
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
  for (const row of rows) if (row.status !== 'archived') Object.assign(row, await rowTitle(root, row));
  const candidates = [];
  for (const row of rows) {
    const existing = candidates.find(item => item.kind === row.kind && item.identity === row.identity);
    if (!existing) candidates.push({ ...row, sources: [{ source: row.source, path: row.path, status: row.status, ...(row.sourceCommit ? { sourceCommit: row.sourceCommit } : {}), ...(row.worktreeRoot ? {worktreeRoot:row.worktreeRoot, observedBranch:row.observedBranch, markerSha256:row.markerSha256} : {}), ...(row.titlePath ? { title: row.title, titlePath: row.titlePath } : {}) }] });
    else {
      existing.sources.push({ source: row.source, path: row.path, status: row.status, ...(row.sourceCommit ? { sourceCommit: row.sourceCommit } : {}), ...(row.worktreeRoot ? {worktreeRoot:row.worktreeRoot, observedBranch:row.observedBranch, markerSha256:row.markerSha256} : {}), ...(row.titlePath ? { title: row.title, titlePath: row.titlePath } : {}) });
      if (row.status === 'active' || existing.status !== 'active' && row.status === 'archived') Object.assign(existing, row);
      if (!existing.title && row.title) { existing.title = row.title; existing.titlePath = row.titlePath; existing.titleSource = row.source; }
    }
  }
  const defaultRefs = []; const defaultRef = null;
  const defaultSource = placement.defaultWorktree ? (resolve(placement.defaultWorktree) === resolve(root) ? 'current worktree' : 'worktree:' + resolve(placement.defaultWorktree)) : null;
  const defaultCoverage = defaultSource ? coverage.filter(item => item.source.startsWith(defaultSource + '/')) : [];
  const defaultInspected = defaultCoverage.length > 0 && defaultCoverage.every(item => ['absent', 'inspected'].includes(item.status));
  for (const row of candidates) {
    const presentOnDefault = placement.defaultBranch && row.sources.some(source => source.status !== 'archived' && source.worktreeRoot && source.observedBranch === placement.defaultBranch);
    row.onDefaultBranch = presentOnDefault ? true : defaultInspected ? false : null;
    row.ownBranch = `${row.kind}/${row.identity}`;
    row.ownBranchExists = row.sources.some(source => source.status !== 'archived' && source.observedBranch === row.ownBranch);
    if (row.kind === 'improvement') row.improvementClass = row.path.startsWith('improvements/bugs/') ? 'bug' : row.path.startsWith('improvements/features/') ? 'feature' : null;
  }
  for (const row of candidates) row.conflict = row.sources.some(item => item.status === 'archived') && row.sources.some(item => item.status !== 'archived');
  for (const row of candidates.filter(row => row.kind === 'change')) {
    row.branch = `change/${row.identity}`; row.branchExists = placement.branchMap.has(row.branch); row.worktree = placement.branchMap.get(row.branch) ?? null;
  }
  return { schema: 'osgk-target-catalog/v1', candidates: candidates.sort((a, b) => a.kind.localeCompare(b.kind) || a.identity.localeCompare(b.identity)), defaultBranch: placement.defaultBranch, defaultRef, defaultRefs, defaultInspected, defaultWorktree: placement.defaultWorktree,
    coverage: { sources: coverage, complete: coverage.every(item => ['absent', 'inspected'].includes(item.status)), limitation: 'Only the current checkout and present qualified same-repository registered worktrees are inspected, including uncommitted markers. Unchecked-out local/fetched refs are not target sources; local absence is not global absence or archive clearance. Observed local archive conflicts remain restricted; independent receiving-workflow admission is required.' } };
}

// Establishment rechecks only the selected identity. Changes to an unrelated
// plan, archive or branch tip do not invalidate that decision.
export async function selectedTargetEvidence(root, target) {
  if (!target || !ENTRIES[target.kind === 'change' ? 'new-change' : target.kind] || !SLUG.test(target.identity)) throw coded('frame-target-invalid');
  const placement = placementFacts(root);
  const inspected = await worktreeSources(root, placement, target);
  if (inspected.coverage.some(source => ['partial','unavailable'].includes(source.status))) throw coded('selected-target-source-unavailable');
  const bind = ({source,path,worktreeRoot,observedBranch,markerSha256}) => ({source,path,worktreeRoot,observedBranch,markerSha256});
  const active = inspected.rows.filter(row => row.status !== 'archived').map(bind);
  const archived = inspected.rows.filter(row => row.status === 'archived').map(bind);
  return {...targetEvidence(target, active, archived), defaultBranch: placement.defaultBranch, localOnly: true};
}

function targetEvidence(target, active, archives) {
  const sorted = rows => [...new Map(rows.map(row => [`${row.source}:${row.path}`, row])).values()].sort((a,b) => `${a.source}:${a.path}`.localeCompare(`${b.source}:${b.path}`));
  return { kind: target.kind, identity: target.identity, existing: active.length > 0, archived: archives.length > 0, active: sorted(active), archives: sorted(archives) };
}
// One archived own-branch case is admissible: Completion resumes it, and
// Execute and Review correct it. The admission carries no marker; each receiving
// workflow decides eligibility from the archived evidence and its own checks.
const ARCHIVED_OWN_BRANCH_ENTRIES = ['osgk-change-complete', 'osgk-change-execute', 'osgk-change-review'];

function resumableArchivedChange(target, evidence, entry) {
  return target.kind === 'change' && ARCHIVED_OWN_BRANCH_ENTRIES.includes(entry)
    && evidence.existing === false && evidence.archives?.length > 0
    && evidence.archives.every(row => row.observedBranch === `change/${target.identity}`);
}
export function qualifySelectedTarget(target, evidence, entry) {
  if (!target || !['roadmap', 'improvement', 'change'].includes(target.kind) || !SLUG.test(target.identity)) throw coded('frame-target-invalid');
  if (!evidence || evidence.kind !== target.kind || evidence.identity !== target.identity || evidence.localOnly !== true) throw coded('selected-target-source-unavailable');
  if (resumableArchivedChange(target, evidence, entry)) return {existing: true, requiredBranch: `change/${target.identity}`};
  if (evidence.archived) throw coded('archived-target-requires-owning-route');
  const key = target.kind === 'change' ? `${evidence.existing ? 'existing' : 'new'}-change` : target.kind;
  if (entry !== null && !ENTRIES[key].includes(entry)) throw coded('target-entry-incompatible');
  return {existing: evidence.existing, requiredBranch: target.kind === 'change' && evidence.existing ? `change/${target.identity}` : target.kind === 'roadmap' ? evidence.defaultBranch : null};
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
  if (target.kind === 'roadmap') return { status: 'roadmap-isolated-workspace', currentBranch, requiredBranch: null };
  if (target.kind === 'improvement') return { status: 'deferred-improvement-topology', currentBranch, requiredBranch: null };
  if (target.kind === 'change' && !qualification.existing) return { status: 'change-initiate-creation', currentBranch, requiredBranch: null };
  const requiredBranch = qualification.requiredBranch;
  return { status: !requiredBranch ? 'unknown-default' : currentBranch === requiredBranch ? 'matched' : 'mismatch', currentBranch, requiredBranch };
}
