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
    await stat(path.resolve(path.dirname(file), decodeURIComponent(relative)));
  }
}

test('active roadmaps are self-contained collections', async () => {
  const entries = await readdir(roadmaps, { withFileTypes: true });
  const activeEntries = entries.filter((entry) => entry.name !== 'archive');
  assert.deepEqual(
    activeEntries.filter((entry) => !entry.isDirectory()).map((entry) => entry.name),
    [],
    'roadmaps/ must not contain loose active roadmap-owned material',
  );
  const active = activeEntries.filter((entry) => entry.isDirectory());

  assert.deepEqual(active.map((entry) => entry.name).sort(), [
    'deterministic-governance-action-packets',
  ]);

  for (const entry of active) {
    const collection = path.join(roadmaps, entry.name);
    await stat(path.join(collection, 'roadmap.md'));
    await stat(path.join(collection, 'review.md'));
  }

  await assert.rejects(stat(path.join(roadmaps, 'references')), { code: 'ENOENT' });
  await assert.rejects(stat(path.join(roadmaps, 'reviews')), { code: 'ENOENT' });
});

test('roadmap standard owns collection topology and intact archival', async () => {
  const standard = await readFile(
    path.join(root, '.openspec-kit/standards/roadmaps.md'),
    'utf8',
  );
  const roadmapSkill = await readFile(
    path.join(root, '.agents/skills/osgk-roadmap-develop/SKILL.md'),
    'utf8',
  );
  const completeSkill = await readFile(
    path.join(root, '.agents/skills/osgk-change-complete/SKILL.md'),
    'utf8',
  );

  assert.match(standard, /roadmaps\/<roadmap-name>\//);
  assert.match(standard, /`roadmap\.md` for the canonical strategy/);
  assert.match(standard, /`review\.md` for the current dedicated review record/);
  assert.match(standard, /^### Archive one roadmap collection intact$/m);
  assert.match(standard, /Stop when\s+ownership is ambiguous/);
  assert.match(standard, /destination exists/);
  assert.match(standard, /Do not merge or overwrite a collection/);
  assert.match(standard, /exact active source no longer\s+exists/);
  assert.match(standard, /unrelated collections\s+are unchanged/);
  assert.match(standard, /Do not delete residual material/);

  for (const consumer of [roadmapSkill, completeSkill]) {
    assert.match(consumer, /roadmap\s+standard's complete\s+intact-collection archive procedure/);
    assert.doesNotMatch(consumer, /^### Archive one roadmap collection intact$/m);
  }
});

test('roadmap-owned review and reference history remains with its collection', async () => {
  const active = path.join(roadmaps, 'deterministic-governance-action-packets');
  const activeReferences = await readdir(path.join(active, 'references'));
  const activeHistory = await readdir(path.join(active, 'review-history'));
  assert.ok(activeReferences.includes('2026-09-06-cli-experiment-preparation-external-advisory.md'));
  assert.ok(activeHistory.includes('2026-08-27-deterministic-governance-action-packets-review.md'));
  assert.ok(activeHistory.includes('2026-09-06-improvement-portfolio-reconciliation-baseline.md'));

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
    path.join(roadmaps, 'deterministic-governance-action-packets'),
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
