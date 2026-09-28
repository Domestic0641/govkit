import { readdir, lstat } from 'node:fs/promises';
import { join } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const SLUG = /^[a-z0-9][a-z0-9-]*$/u;
const ENTRIES = Object.freeze({
  roadmap: ['osgk-roadmap-develop'],
  improvement: ['osgk-improvement-capture'],
  'new-change': ['osgk-change-initiate'],
  'existing-change': ['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-execute', 'osgk-change-review', 'osgk-change-complete'],
});

async function directories(root, relative, marker = null) {
  const path = join(root, relative);
  const entries = await readdir(path, { withFileTypes: true }).catch((error) => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  const names = entries.filter((entry) => SLUG.test(entry.name) && entry.isDirectory() && entry.name !== 'archive').map((entry) => entry.name);
  if (!marker) return names.sort();
  const admitted = await Promise.all(names.map(async (name) => (await lstat(join(path, name, marker)).then((item) => item.isFile(), () => false)) ? name : null));
  return admitted.filter(Boolean).sort();
}

async function improvements(root) {
  const candidates = [];
  for (const category of ['features', 'bugs']) {
    const names = await directories(root, `improvements/${category}`, 'improvement.md');
    candidates.push(...names.map((identity) => ({ kind: 'improvement', identity, existing: true, path: `improvements/${category}/${identity}/improvement.md` })));
  }
  const identities = candidates.map((item) => item.identity);
  if (new Set(identities).size !== identities.length) throw new Error('duplicate-improvement-identity');
  return candidates.sort((left, right) => left.identity.localeCompare(right.identity));
}

export async function targetCatalog(root) {
  const [roadmaps, improvementNames, changes] = await Promise.all([
    directories(root, 'roadmaps', 'roadmap.md'), improvements(root), directories(root, 'openspec/changes', '.openspec.yaml'),
  ]);
  const worktrees = execFileSync('git', ['-C', root, 'worktree', 'list', '--porcelain'], { encoding: 'utf8' });
  const branchMap = new Map();
  let path = null; let primary = null;
  for (const line of worktrees.split('\n')) {
    if (line.startsWith('worktree ')) { path = line.slice(9); primary ??= path; }
    if (line.startsWith('branch refs/heads/')) branchMap.set(line.slice(18), path);
  }
  const primaryBranch = (() => {
    if (!primary) return null;
    try { return execFileSync('git', ['-C', primary, 'symbolic-ref', '--quiet', '--short', 'HEAD'], { encoding: 'utf8' }).trim() || null; }
    catch { return null; }
  })();
  const remoteHead = (() => {
    try { return execFileSync('git', ['-C', root, 'symbolic-ref', '--quiet', '--short', 'refs/remotes/origin/HEAD'], { encoding: 'utf8' }).trim().replace(/^origin\//u, '') || null; }
    catch { return null; }
  })();
  const defaultBranch = primaryBranch && (['main', 'master'].includes(primaryBranch) || remoteHead === primaryBranch) ? primaryBranch : null;
  return {
    schema: 'osgk-target-catalog/v1',
    candidates: [
      ...roadmaps.map((identity) => ({ kind: 'roadmap', identity, existing: true })),
      ...improvementNames,
      ...changes.map((identity) => {
        const branch = `change/${identity}`;
        const probe = spawnSync('git', ['-C', root, 'show-ref', '--verify', '--quiet', `refs/heads/${branch}`], { encoding: 'utf8' });
        if (![0, 1].includes(probe.status)) throw new Error('target-branch-probe-failed');
        return { kind: 'change', identity, existing: true, branch, branchExists: probe.status === 0, worktree: branchMap.get(branch) ?? null };
      }),
    ],
    defaultBranch,
    defaultWorktree: defaultBranch ? branchMap.get(defaultBranch) ?? null : null,
  };
}

export function qualifyTarget(target, catalog, entry) {
  if (!catalog || catalog.schema !== 'osgk-target-catalog/v1' || !Array.isArray(catalog.candidates)) throw Object.assign(new Error('target-catalog-unavailable'), { code: 'target-catalog-unavailable' });
  if (!target || !['roadmap', 'improvement', 'change'].includes(target.kind) || !SLUG.test(target.identity)) throw Object.assign(new Error('frame-target-invalid'), { code: 'frame-target-invalid' });
  const existing = catalog.candidates.some((item) => item.kind === target.kind && item.identity === target.identity);
  const key = target.kind === 'change' ? `${existing ? 'existing' : 'new'}-change` : target.kind;
  if (entry !== null && !ENTRIES[key].includes(entry)) throw Object.assign(new Error('target-entry-incompatible'), { code: 'target-entry-incompatible' });
  return { existing, requiredBranch: target.kind === 'change' && existing ? `change/${target.identity}` : target.kind === 'roadmap' ? catalog.defaultBranch : null };
}

export function classifyPlacement(target, catalog, currentBranch, qualification = qualifyTarget(target, catalog, null)) {
  if (target.kind === 'improvement') return { status: 'deferred-improvement-topology', currentBranch, requiredBranch: null };
  if (target.kind === 'change' && !qualification.existing) return { status: 'change-initiate-creation', currentBranch, requiredBranch: null };
  const requiredBranch = qualification.requiredBranch;
  return { status: !requiredBranch ? 'unknown-default' : currentBranch === requiredBranch ? 'matched' : 'mismatch', currentBranch, requiredBranch };
}
