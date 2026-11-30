import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const roadmaps = path.join(root, 'roadmaps');

async function markdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return markdownFiles(target);
    return entry.name.endsWith('.md') ? [target] : [];
  }));
  return nested.flat();
}

async function assertLocalLinksResolve(file) {
  const source = await readFile(file, 'utf8');
  for (const match of source.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const relative = match[1].split('#')[0];
    if (!relative || /^[a-z]+:/i.test(relative)) continue;
    const target = path.resolve(path.dirname(file), decodeURIComponent(relative));
    // Archived records link to files the cutover retired (the v1 kit, its skills and its specs); those links are history, not a layout rule.
    const inRetired = /^(\.openspec-kit|\.agents\/skills|openspec\/specs)(\/|$)/u.test(path.relative(root, target).split(path.sep).join('/'));
    try { await stat(target); } catch (error) { if (!(inRetired && error.code === 'ENOENT')) throw error; }
  }
}

test('active roadmaps are self-contained collections', async () => {
  const entries = await readdir(roadmaps, { withFileTypes: true });
  const activeEntries = entries.filter((entry) => entry.name !== 'archive');
  assert.deepEqual(
    activeEntries.filter((entry) => !entry.isDirectory() && entry.name !== 'README.md').map((entry) => entry.name),
    [],
    'roadmaps/ must not contain loose active roadmap-owned material',
  );
  const active = activeEntries.filter((entry) => entry.isDirectory());

  for (const entry of active) {
    assert.match(entry.name, /^[a-z0-9][a-z0-9-]*$/u, 'active collections use date-free identities');
    assert.doesNotMatch(entry.name, /^\d{4}-\d{2}-\d{2}-/u, 'dated collections belong in archive');
  }

  for (const entry of active) {
    const collection = path.join(roadmaps, entry.name);
    await stat(path.join(collection, 'roadmap.md'));
    await stat(path.join(collection, 'review.md'));
  }

  await assert.rejects(stat(path.join(roadmaps, 'references')), { code: 'ENOENT' });
  await assert.rejects(stat(path.join(roadmaps, 'reviews')), { code: 'ENOENT' });
});

test('roadmap-owned review and reference history remains with its collection', async () => {
  const actions = path.join(roadmaps, 'archive/2026-10-28-cli-agent-actions');
  const actionsReferences = await readdir(path.join(actions, 'references'));
  const actionsHistory = await readdir(path.join(actions, 'review-history'));
  assert.ok(actionsReferences.includes('2026-09-12-cli-agent-actions-architecture-source.md'));
  assert.ok(actionsReferences.includes('2026-09-12-cli-agent-actions-evidence-and-feasibility.md'));

  const preparation = path.join(
    roadmaps,
    'archive/2026-09-12-deterministic-governance-action-packets',
  );
  const preparationReferences = await readdir(path.join(preparation, 'references'));
  const preparationHistory = await readdir(path.join(preparation, 'review-history'));
  assert.ok(preparationReferences.includes('2026-09-06-cli-experiment-preparation-external-advisory.md'));
  assert.ok(preparationHistory.includes('2026-08-27-deterministic-governance-action-packets-review.md'));
  assert.ok(preparationHistory.includes('2026-09-06-improvement-portfolio-reconciliation-baseline.md'));
  assert.ok(preparationHistory.includes('2026-09-10-item-6-roadmap-review.md'));

  const v1 = path.join(roadmaps, 'archive/2026-08-11-openspec-governance-kit-v1');
  await stat(path.join(v1, 'references/openspec-governance-kit-rebuild-brief-v4.md'));
  await stat(path.join(v1, 'review-history/2026-08-10-v1-roadmap-review-through-item-11-activation.md'));

  const experimentation = path.join(
    roadmaps,
    'archive/2026-08-24-evidence-driven-experimentation/review-history',
  );
  await stat(path.join(experimentation, '2026-08-21-evidence-driven-experimentation-review.md'));

  const release = path.join(
    roadmaps,
    'archive/2026-09-02-authenticated-private-release-lifecycle/review-history',
  );
  await stat(path.join(release, '2026-09-02-authenticated-private-release-lifecycle-review.md'));
});

test('migrated roadmap links resolve from their final locations', async () => {
  const movedCollections = [
    path.join(roadmaps, 'archive/2026-10-28-cli-agent-actions'),
    path.join(roadmaps, 'archive/2026-09-12-deterministic-governance-action-packets'),
    path.join(roadmaps, 'archive/2026-08-11-openspec-governance-kit-v1/references'),
    path.join(roadmaps, 'archive/2026-08-11-openspec-governance-kit-v1/review-history'),
    path.join(roadmaps, 'archive/2026-08-24-evidence-driven-experimentation/review-history'),
    path.join(roadmaps, 'archive/2026-09-02-authenticated-private-release-lifecycle/review-history'),
  ];
  const adjacentRecords = [
    path.join(roadmaps, 'archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-brief.md'),
    path.join(roadmaps, 'archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-review.md'),
    path.join(roadmaps, 'archive/2026-08-24-evidence-driven-experimentation/evidence-driven-experimentation-review.md'),
    path.join(roadmaps, 'archive/2026-09-02-authenticated-private-release-lifecycle/authenticated-private-release-lifecycle-review.md'),
  ];

  const files = (await Promise.all(movedCollections.map(markdownFiles))).flat();
  for (const file of [...files, ...adjacentRecords]) await assertLocalLinksResolve(file);
});
