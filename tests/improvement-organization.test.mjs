import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const improvements = path.join(root, 'improvements');

function markdownAnchor(heading) {
  return heading.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
}

test('active improvement packets use the supported classes and metadata field', async () => {
  const activeEntries = (await readdir(improvements, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && entry.name !== 'archive')
    .map((entry) => entry.name)
    .sort();
  assert.ok(activeEntries.every((entry) => ['bugs', 'features'].includes(entry)),
    `Unsupported active improvement classes: ${activeEntries.join(', ')}`);
  for (const [directory, classification] of [['bugs', 'bug'], ['features', 'feature']]) {
    if (!activeEntries.includes(directory)) continue; // Git does not retain empty directories.
    const entries = await readdir(path.join(improvements, directory), { withFileTypes: true });
    for (const entry of entries.filter((candidate) => candidate.isDirectory())) {
      const proposal = await readFile(path.join(improvements, directory, entry.name, 'improvement.md'), 'utf8');
      assert.match(proposal, new RegExp(`^- \\*\\*Classification:\\*\\* ${classification}$`, 'm'));
      assert.doesNotMatch(proposal, /^- \*\*(?:Date|Type):\*\*/m);
    }
  }
});

test('shared improvement owner, consumers, and links resolve', async () => {
  const standardPath = '.openspec-kit/standards/improvement-proposals.md';
  const guidePath = '.openspec-kit/docs/improvement-proposals.md';
  const skillPaths = ['.agents/skills/osgk-improvement-capture/SKILL.md', '.agents/skills/osgk-roadmap-develop/SKILL.md', '.agents/skills/osgk-change-initiate/SKILL.md'];
  const standard = await readFile(path.join(root, standardPath), 'utf8');
  const skills = await Promise.all(skillPaths.map((file) => readFile(path.join(root, file), 'utf8')));
  assert.match(standard, /^# Improvement proposals$/m);
  assert.match(standard, /^## Consumer responsibilities$/m);
  for (const skill of skills) assert.match(skill, /standards\/improvement-proposals\.md#/);
  for (const file of [standardPath, guidePath, ...skillPaths]) {
    const sourcePath = path.join(root, file);
    const source = await readFile(sourcePath, 'utf8');
    for (const match of source.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const [relativeTarget, fragment] = match[1].split('#');
      if (/^[a-z]+:/i.test(relativeTarget)) continue;
      const targetPath = relativeTarget ? path.resolve(path.dirname(sourcePath), decodeURIComponent(relativeTarget)) : sourcePath;
      await stat(targetPath);
      if (!fragment) continue;
      const target = await readFile(targetPath, 'utf8');
      const anchors = [...target.matchAll(/^#{1,6}\s+(.+)$/gm)].map((heading) => markdownAnchor(heading[1]));
      assert.ok(anchors.includes(fragment), `${file} has unresolved anchor ${match[1]}`);
    }
  }
});

test('known disposition archive remains intact and linked', async () => {
  const archive = path.join(improvements, 'archive/2026-08-12-evaluated-writing-quality');
  assert.deepEqual((await readdir(archive)).sort(), ['evidence.md', 'improvement.md', 'support-brief.md']);
  await assert.rejects(stat(path.join(improvements, 'features/evaluated-writing-quality')), { code: 'ENOENT' });
  const proposalPath = path.join(archive, 'improvement.md');
  const proposal = await readFile(proposalPath, 'utf8');
  for (const match of proposal.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const target = match[1].split('#')[0];
    if (!target || /^[a-z]+:/i.test(target)) continue;
    await stat(path.resolve(path.dirname(proposalPath), decodeURIComponent(target)));
  }
});
