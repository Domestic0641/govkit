import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const guide = await readFile('docs/getting-started.md', 'utf8');
const setup = await readFile('docs/toolkit-setup.md', 'utf8');
const installedGuide = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');

function section(heading, nextHeading) {
  const start = guide.indexOf(heading); assert.notEqual(start, -1, `missing heading: ${heading}`); const end = nextHeading ? guide.indexOf(nextHeading, start + heading.length) : guide.length; return guide.slice(start, end < 0 ? guide.length : end);
}

test('three pathways use one explicit clone-and-run command', () => {
  const paths = [
    section('## Path 1: Create a local Git project and install', '## Path 2:'),
    section('## Path 2: Install into an existing clean project', '## Path 3:'),
    section('## Path 3: Upgrade or confirm a recognized current installation', '## If the utility stops'),
  ];
  for (const passage of paths) {
    assert.match(passage, /\.\/osgk '\/absolute\/path\/to\//u);
    assert.doesNotMatch(passage, /OSGK_SOURCE|OSGK_TARGET|npm exec/u);
  }
  assert.match(paths[0], /two clean local commits/u); assert.match(paths[0], /no remote/u); assert.match(paths[1], /one verified local installation commit/u); assert.match(paths[1], /worktree clean/u); assert.match(paths[2], /`already-current`/u); assert.match(paths[2], /asks for no approval/u); assert.match(paths[2], /writes nothing/u);
});

test('concise source selection and approval route are explicit', () => {
  for (const pattern of [/canonical Governance Kit repository normally/u, /git for-each-ref --sort=-version:refname/u, /git checkout --detach "\$OSGK_TAG"/u, /moving development line/u, /target is mandatory/iu, /type `approve`/u, /consolidated \[setup reference\]/u]) assert.match(guide, pattern);
  assert.doesNotMatch(guide, /source-partial-clone-rejected|predecessor-object-missing|contained generation canary/u);
});

test('root docs own complete guides and one installed page links to GitHub', async () => {
  for (const path of ['README.md', 'docs/README.md']) {
    const content = await readFile(path, 'utf8'); assert.match(content, /getting-started\.md/u, `${path} does not link getting started`);
  }
  assert.match(await readFile('README.md', 'utf8'), /single root `osgk` command/u); assert.match(await readFile('.openspec-kit/README.md', 'utf8'), /five actions/u);
  for (const pattern of [/contained\ngeneration canary/u, /No\nsecond target-read approval/u, /v1 record/u, /v2 record/u, /current branch is normal/u, /verified checkpoint/u, /`already-current`/u, /without a mutation plan/u]) assert.match(setup, pattern);
  assert.match(guide, /git clone https:\/\/github\.com\/Domestic0641\/openspec-governance-kit\.git/u);
  for (const phrase of ['Create a local Git project', 'Install into an existing clean project', 'recognized current installation']) assert.match(guide, new RegExp(phrase, 'u'));
  assert.match(installedGuide, /https:\/\/github\.com\/Domestic0641\/openspec-governance-kit/u);
  assert.doesNotMatch(installedGuide, /git clone|git checkout|for-each-ref|## Path 1:|## Path 2:|## Path 3:|qualification.*recovery/isu);
  assert.doesNotMatch(installedGuide, /## Path 1:|## Path 2:|## Path 3:/u);
  await assert.rejects(() => readFile('.openspec-kit/docs/toolkit-setup.md', 'utf8'), /ENOENT/u);
  assert.match(await readFile('docs/release-readiness.md', 'utf8'), /\.\/osgk-release\n/u);
});

test('release ownership and automatic supported selector stay coherent', async () => {
  const release = await readFile('docs/release-readiness.md', 'utf8');
  assert.match(release, /selects exactly one contained authentication route/u);
  assert.match(release, /never logs in, switches accounts/u);
  assert.match(release, /successful read-only\s+access check proves repository access, not permission to create a tag/u);
  assert.match(release, /Credentials, helper output, and private repository URLs\s+do not enter routine diagnostics or durable evidence/u);
  for (const pattern of [/project-owned procedure/u, /\.\/osgk-release\n/u, /defaults to minor/u, /patch `v0\.3\.1`, minor `v0\.4\.0`, and major `v1\.0\.0`/u, /Each required test file is scheduled once/u, /external authority facts/u, /Publish now\? \[yes\/no\]/u, /never force-pushes, pushes a branch,\nfollows another tag/u, /later superseding release tag/u]) assert.match(release, pattern);
  for (const path of ['README.md', '.openspec-kit/README.md', 'docs/getting-started.md', 'docs/toolkit-setup.md', '.openspec-kit/docs/getting-started.md']) assert.doesNotMatch(await readFile(path, 'utf8'), /v[0-9]+\.[0-9]+\.[0-9]+/u, `${path} hard-codes a release tag`);
  assert.match(setup, /not a latest-version resolver/u); assert.match(setup, /predecessor evidence/u); assert.match(setup, /`already-current`/u); assert.match(setup, /specifications remain the normative/u);
  assert.match(setup, /only its one marked\nGovernance Kit block is a managed surface/u); assert.match(setup, /presence or absence of a final newline/u);
  assert.match(guide, /preserves every surrounding project-owned byte/u);
  await assert.rejects(() => readFile('.openspec-kit/docs/toolkit-installation.md', 'utf8'), /ENOENT/u); await assert.rejects(() => readFile('.openspec-kit/docs/toolkit-upgrade.md', 'utf8'), /ENOENT/u);
  assert.doesNotMatch(guide, /(?:npm pack|GitHub Release|package registry)/iu);
});
