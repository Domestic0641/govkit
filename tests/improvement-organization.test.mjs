import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const improvements = path.join(root, 'improvements');

const packets = new Map([
  ['features/cli-assistance', ['improvement.md', 'support-brief.md']],
  ['bugs/completion-representation-recovery', ['improvement.md']],
  ['features/enhanced-project-exploration', ['improvement.md', 'support-brief.md']],
  ['features/harness-experiments', ['improvement.md']],
  ['features/variant-upgrades', ['improvement.md']],
  ['features/evidence-led-development', ['improvement.md', 'support-brief.md']],
  ['features/operational-documentation-architecture', ['improvement.md', 'support-brief.md']],
]);

const oldDirectories = [
  '2026-08-10-cli-assistance',
  '2026-08-10-completion-representation-recovery',
  '2026-08-10-enhanced-project-exploration',
  '2026-08-10-evaluated-writing-quality',
  '2026-08-10-harness-experiments',
  '2026-08-10-variant-upgrades',
  '2026-08-12-evidence-led-development',
  '2026-08-12-operational-documentation-architecture',
];

test('active improvement packets use the reviewed two-class migration', async () => {
  const activeEntries = (await readdir(improvements, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && entry.name !== 'archive')
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(activeEntries, ['bugs', 'features']);

  for (const [destination, files] of packets) {
    assert.deepEqual((await readdir(path.join(improvements, destination))).sort(), files);
    const proposal = await readFile(path.join(improvements, destination, 'improvement.md'), 'utf8');
    const classification = destination.startsWith('bugs/') ? 'bug' : 'feature';
    assert.match(proposal, new RegExp(`^- \\*\\*Classification:\\*\\* ${classification}$`, 'm'));
    assert.doesNotMatch(proposal, /^- \*\*(?:Date|Type):\*\*/m);
  }

  for (const oldDirectory of oldDirectories) {
    await assert.rejects(stat(path.join(improvements, oldDirectory)), { code: 'ENOENT' });
  }
});

test('capture and disposition contracts define intent, collisions, and dating', async () => {
  const skill = await readFile(path.join(root, '.agents/skills/osgk-improvement-capture/SKILL.md'), 'utf8');
  const roadmap = await readFile(path.join(root, '.agents/skills/osgk-roadmap-develop/SKILL.md'), 'utf8');
  const initiation = await readFile(path.join(root, '.agents/skills/osgk-change-initiate/SKILL.md'), 'utf8');
  const guide = await readFile(path.join(root, '.openspec-kit/docs/improvement-proposals.md'), 'utf8');
  const template = await readFile(path.join(root, '.openspec-kit/docs/templates/improvement-proposal.md'), 'utf8');
  const contract = `${skill}\n${roadmap}\n${initiation}\n${guide}`;

  assert.match(contract, /Documentation and usability[\s\S]*intent test/);
  assert.match(contract, /repository-wide unique/);
  assert.match(contract, /stop(?:s)? on any collision|fail closed[\s\S]*collision/);
  assert.match(contract, /improvements\/features\/<short-description>\//);
  assert.match(contract, /improvements\/bugs\/<short-description>\//);
  assert.match(contract, /disposition date/);
  assert.match(contract, /archive\/YYYY-MM-DD-<short-description>\//);
  assert.match(contract, /remove the exact now-empty selected(?: active)? source directory/i);
  assert.match(contract, /verif(?:y|ies) that it no\s+longer exists/i);
  assert.match(contract, /stop without claiming or checkpointing a completed\n+disposition/i);
  assert.match(template, /^- \*\*Classification:\*\* `<feature \| bug>`$/m);
  assert.doesNotMatch(template, /^- \*\*(?:Date|Type):\*\*/m);
  assert.doesNotMatch(contract, /`maintenance` class|improvements\/maintenance\//);
});

test('existing archive packet topology remains unchanged', async () => {
  const expected = {
    '2026-08-10-fast-workflow': ['disposition.md', 'improvement.md', 'support-brief.md'],
    '2026-08-10-fuller-improvement-capture': ['disposition.md', 'improvement.md'],
    '2026-08-10-isolated-workers': ['disposition.md', 'improvement.md', 'support-brief.md'],
    '2026-08-10-legacy-future-ideas-migration': ['disposition.md', 'evidence.md', 'improvement.md', 'references'],
    '2026-08-10-review-context-optimization': ['disposition.md', 'improvement.md'],
    '2026-08-12-evaluated-writing-quality': ['evidence.md', 'improvement.md', 'support-brief.md'],
  };
  for (const [packet, files] of Object.entries(expected)) {
    assert.deepEqual((await readdir(path.join(improvements, 'archive', packet))).sort(), files);
  }
  await assert.rejects(
    stat(path.join(improvements, 'features/evaluated-writing-quality')),
    { code: 'ENOENT' },
  );
});

test('migration-affected repository-relative Markdown targets resolve', async () => {
  const files = [
    ...[...packets.keys()].map((packet) => path.join(improvements, packet, 'improvement.md')),
    path.join(improvements, 'archive/2026-08-10-isolated-workers/disposition.md'),
    path.join(improvements, 'archive/2026-08-12-evaluated-writing-quality/improvement.md'),
  ];

  for (const file of files) {
    const source = await readFile(file, 'utf8');
    for (const match of source.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const target = match[1].split('#')[0];
      if (!target || /^[a-z]+:/i.test(target)) continue;
      await stat(path.resolve(path.dirname(file), decodeURIComponent(target)));
    }
  }

  const legacyMap = await readFile(
    path.join(improvements, 'archive/2026-08-10-legacy-future-ideas-migration/improvement.md'),
    'utf8',
  );
  for (const oldDirectory of oldDirectories) assert.doesNotMatch(legacyMap, new RegExp(oldDirectory));
});
