import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const improvements = path.join(root, 'improvements');

function markdownAnchor(heading) {
  return heading.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
}

function markdownSection(source, heading) {
  const start = source.indexOf(`## ${heading}`);
  assert.notEqual(start, -1, `missing section ${heading}`);
  const end = source.indexOf('\n## ', start + 3);
  return source.slice(start, end === -1 ? source.length : end);
}

test('active improvement packets use the reviewed two-class migration', async () => {
  const activeEntries = (await readdir(improvements, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && entry.name !== 'archive')
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(activeEntries, ['bugs', 'features']);

  for (const [directory, classification] of [['bugs', 'bug'], ['features', 'feature']]) {
    const entries = await readdir(path.join(improvements, directory), { withFileTypes: true });
    for (const entry of entries.filter((candidate) => candidate.isDirectory())) {
      const proposal = await readFile(
        path.join(improvements, directory, entry.name, 'improvement.md'),
        'utf8',
      );
      assert.match(proposal, new RegExp(`^- \\*\\*Classification:\\*\\* ${classification}$`, 'm'));
      assert.doesNotMatch(proposal, /^- \*\*(?:Date|Type):\*\*/m);
    }
  }
});

test('capture and disposition contracts define intent, collisions, and dating', async () => {
  const skill = await readFile(path.join(root, '.agents/skills/osgk-improvement-capture/SKILL.md'), 'utf8');
  const roadmap = await readFile(path.join(root, '.agents/skills/osgk-roadmap-develop/SKILL.md'), 'utf8');
  const initiation = await readFile(path.join(root, '.agents/skills/osgk-change-initiate/SKILL.md'), 'utf8');
  const guide = await readFile(path.join(root, '.openspec-kit/docs/improvement-proposals.md'), 'utf8');
  const standard = await readFile(path.join(root, '.openspec-kit/standards/improvement-proposals.md'), 'utf8');
  const template = await readFile(path.join(root, '.openspec-kit/docs/templates/improvement-proposal.md'), 'utf8');
  const contract = standard;

  assert.match(contract, /Documentation and usability[\s\S]*intent test/);
  assert.match(contract, /repository-wide unique/);
  assert.match(contract, /stop on any slug\s+collision|fail closed[\s\S]*collision/);
  assert.match(contract, /improvements\/features\/<short-description>\//);
  assert.match(contract, /improvements\/bugs\/<short-description>\//);
  assert.match(contract, /disposition date/);
  assert.match(contract, /archive\/YYYY-MM-DD-<short-description>\//);
  assert.match(contract, /remove only the exact now-empty\s+selected active source directory/i);
  assert.match(contract, /verif(?:y|ies) that it no\s+longer exists/i);
  assert.match(contract, /stop without claiming or checkpointing a completed\s+disposition/i);
  assert.match(template, /^- \*\*Classification:\*\* `<feature \| bug>`$/m);
  assert.doesNotMatch(template, /^- \*\*(?:Date|Type):\*\*/m);
  assert.doesNotMatch(contract, /`maintenance` class|improvements\/maintenance\//);

  assert.match(contract, /project`, `Governance Kit`, or `unresolved`/);
  assert.match(contract, /duplicates or materially strengthens one[\s\S]*enhancement/);
  assert.match(contract, /credentials, personal data/);
  assert.match(contract, /Interest, deferral, or agreement to revisit is not capture approval/);
  assert.match(contract, /does not make it approved strategy/);
  assert.match(contract, /material mismatch stops every later or remote\s+effect/);
  assert.match(contract, /separate remote authorization[\s\S]*Never infer permission/);
  assert.ok(contract.indexOf('Choose the repository before capture') < contract.indexOf('Confirm and checkpoint a capture'));
  assert.match(contract, /creating or enhancing a packet/);
  assert.match(contract, /Domestic0641\/openspec-governance-kit/);
  const ownerRoute = markdownSection(contract, 'Choose the repository before capture');
  assert.match(ownerRoute, /SOURCE_IDENTITY[\s\S]*\.openspec-kit\/bin\/osgk\.mjs[\s\S]*Domestic0641\/openspec-governance-kit/);
  assert.match(ownerRoute, /default branch without writing[\s\S]*gh repo view[\s\S]*defaultBranchRef[\s\S]*checkout remote matches/);
  assert.match(ownerRoute, /For an enhancement, require exactly one canonical active packet[\s\S]*Reuse exactly one matching open draft pull request[\s\S]*no matching open draft pull request exists[\s\S]*new dedicated enhancement branch and draft pull request/);
  assert.match(ownerRoute, /Multiple or conflicting matches stop before any write or remote action/);
  assert.match(ownerRoute, /including packets found in the Kit repository[\s\S]*local `main`/);
  assert.match(ownerRoute, /Local approval never authorizes a remote action/);
  assert.match(ownerRoute, /fork[\s\S]*owner[\s\S]*head repository and branch[\s\S]*canonical base[\s\S]*maintainer-edit setting/);
  assert.match(ownerRoute, /Enabling maintainer edits needs explicit approval/);
  assert.match(ownerRoute, /commit it in the canonical checkout[\s\S]*open draft pull request[\s\S]*history-preserving commit/);
  assert.match(ownerRoute, /withheld or fails[\s\S]*remaining copy and completed action/);
  assert.match(skill, /repository-selection rule/);
  assert.match(skill, /repository-selection and remote-effect rule/);
  assert.match(guide, /New and enhanced Kit proposals/);
});

test('shared improvement procedure has one owner and thin exact-anchor consumers', async () => {
  const standardPath = '.openspec-kit/standards/improvement-proposals.md';
  const guidePath = '.openspec-kit/docs/improvement-proposals.md';
  const skillPaths = [
    '.agents/skills/osgk-improvement-capture/SKILL.md',
    '.agents/skills/osgk-roadmap-develop/SKILL.md',
    '.agents/skills/osgk-change-initiate/SKILL.md',
  ];
  const standard = await readFile(path.join(root, standardPath), 'utf8');
  const guide = await readFile(path.join(root, guidePath), 'utf8');
  const skills = await Promise.all(skillPaths.map((file) => readFile(path.join(root, file), 'utf8')));
  const distribution = await readFile(path.join(root, '.openspec-kit/distribution.txt'), 'utf8');
  const kitIndex = await readFile(path.join(root, '.openspec-kit/README.md'), 'utf8');
  const projectIndex = await readFile(path.join(root, 'docs/README.md'), 'utf8');
  const map = await readFile(path.join(root, '.openspec-kit/standards/documentation-map.md'), 'utf8');

  assert.match(standard, /^# Improvement proposals$/m);
  assert.match(standard, /^## Classify the proposal and likely owner$/m);
  assert.match(standard, /^## Gather evidence and research proportionally$/m);
  assert.match(standard, /^## Adopt or disposition a packet intact$/m);
  assert.match(standard, /^### Close and verify the exact active source$/m);
  assert.match(standard, /^## Consumer responsibilities$/m);
  for (const skill of skills) {
    assert.match(skill, /standards\/improvement-proposals\.md#/);
  }
  assert.match(skills[0], /^## 2\. Gather evidence and research$/m);
  assert.match(skills[0], /research-and-decisions\.md#research-and-decisions/);
  assert.match(skills[0], /This review is always context-integrated/);
  assert.match(skills[1], /adoption remains an owner decision/i);
  assert.match(skills[2], /Roadmap\s+adoption routes through Roadmap Develop/);
  assert.match(guide, /## What to ask for/);
  assert.match(guide, /## What capture does not authorize/);
  assert.doesNotMatch(guide, /Missing Git or identity|inseparable overlap/);
  assert.match(distribution, /^\.openspec-kit\/$/m);
  assert.match(kitIndex, /standards\/improvement-proposals\.md/);
  assert.match(projectIndex, /standards\/improvement-proposals\.md/);
  assert.match(map, /\[improvement-proposal standard\]\(improvement-proposals\.md\)/);

  for (const file of [standardPath, guidePath, ...skillPaths]) {
    const sourcePath = path.join(root, file);
    const source = await readFile(sourcePath, 'utf8');
    for (const match of source.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const [relativeTarget, fragment] = match[1].split('#');
      if (/^[a-z]+:/i.test(relativeTarget)) continue;
      const targetPath = relativeTarget
        ? path.resolve(path.dirname(sourcePath), decodeURIComponent(relativeTarget))
        : sourcePath;
      await stat(targetPath);
      if (!fragment) continue;
      const target = await readFile(targetPath, 'utf8');
      const anchors = [...target.matchAll(/^#{1,6}\s+(.+)$/gm)].map((heading) => markdownAnchor(heading[1]));
      assert.ok(anchors.includes(fragment), `${file} has unresolved anchor ${match[1]}`);
    }
  }
});

test('Governance Kit capture continues from its checkpoint to one exact publication decision', async () => {
  const standard = await readFile(path.join(root, '.openspec-kit/standards/improvement-proposals.md'), 'utf8');
  const skill = await readFile(path.join(root, '.agents/skills/osgk-improvement-capture/SKILL.md'), 'utf8');
  const guide = await readFile(path.join(root, '.openspec-kit/docs/improvement-proposals.md'), 'utf8');
  const checkpoint = markdownSection(standard, 'Confirm and checkpoint a capture');
  const remoteRoute = markdownSection(standard, 'Choose the repository before capture');

  assert.match(checkpoint, /successful local checkpoint is intermediate:[\s\S]*continue directly to the exact remote preview/);
  assert.match(checkpoint, /perform no remote mutation[\s\S]*`Approval required` rather than `Complete`/);
  assert.match(remoteRoute, /ordered branch-push then draft-pull-request sequence/);
  assert.match(remoteRoute, /One separate exact owner approval is sufficient[\s\S]*every previewed detail remains unchanged/);
  assert.match(remoteRoute, /detail changes[\s\S]*stop before the changed effect[\s\S]*revised preview/);
  assert.match(remoteRoute, /maintainer edits[\s\S]*Cleanup, merge, and lifecycle effects[\s\S]*retain their own/);

  assert.match(skill, /checkpoint as intermediate[\s\S]*continue immediately to Step 11/);
  assert.match(skill, /One exact approval is sufficient[\s\S]*complete unchanged previewed sequence/);
  assert.match(skill, /approval is absent[\s\S]*perform no remote mutation[\s\S]*`Approval required`/);
  assert.match(guide, /checkpoint completes the first decision[\s\S]*second decision/);
  assert.match(guide, /One exact approval is sufficient[\s\S]*details remain unchanged/);
});

test('known disposition cleanup leaves its archived packet intact and linked', async () => {
  const archive = path.join(improvements, 'archive/2026-08-12-evaluated-writing-quality');
  assert.deepEqual(
    (await readdir(archive)).sort(),
    ['evidence.md', 'improvement.md', 'support-brief.md'],
  );
  await assert.rejects(
    stat(path.join(improvements, 'features/evaluated-writing-quality')),
    { code: 'ENOENT' },
  );
  const proposalPath = path.join(archive, 'improvement.md');
  const proposal = await readFile(proposalPath, 'utf8');
  for (const match of proposal.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const target = match[1].split('#')[0];
    if (!target || /^[a-z]+:/i.test(target)) continue;
    await stat(path.resolve(path.dirname(proposalPath), decodeURIComponent(target)));
  }
});
