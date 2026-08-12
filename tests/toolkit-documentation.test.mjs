import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const guide = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');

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

test('source qualification and approval boundaries are explicit', () => {
  for (const pattern of [/normal full clone/u, /git checkout --detach v0\.3\.0/u, /moving\n+development line/u, /shallow or partial clones/iu, /never fetches/u, /target is mandatory/iu, /type `approve`/u, /recomputes the plan\n+immediately before writing/u, /focused \[installation contract\]/u]) assert.match(guide, pattern);
});

test('entry points route to the single-command guide and retain focused detail', async () => {
  for (const path of ['README.md', '.openspec-kit/README.md', 'docs/README.md', '.openspec-kit/docs/toolkit-installation.md']) {
    const content = await readFile(path, 'utf8'); assert.match(content, /getting-started\.md/u, `${path} does not link getting started`);
  }
  assert.match(await readFile('README.md', 'utf8'), /single root `osgk` command/u); assert.match(await readFile('.openspec-kit/README.md', 'utf8'), /five actions/u);
  const install = await readFile('.openspec-kit/docs/toolkit-installation.md', 'utf8'); assert.match(install, /contained canary/u); assert.match(install, /no second target-read approval/u);
  const upgrade = await readFile('.openspec-kit/docs/toolkit-upgrade.md', 'utf8'); for (const pattern of [/recognized-current-assessment\/v1/u, /v1 state/u, /v2 state/u, /current branch is normal/u, /verified checkpoint at `HEAD`/u, /`already-current`/u, /without a mutation plan/u]) assert.match(upgrade, pattern);
  assert.match(guide, /git clone https:\/\/github\.com\/Domestic0641\/openspec-governance-kit\.git/u);
  for (const phrase of ['Create a local Git project', 'Install into an existing clean project', 'recognized current installation']) assert.match(guide, new RegExp(phrase, 'u'));
  assert.match(await readFile('docs/release-readiness.md', 'utf8'), /\.\/osgk '\/absolute\/path\/to\/authorized-disposable-project'/u);
});

test('release ownership and exact supported selector stay coherent', async () => {
  const release = await readFile('docs/release-readiness.md', 'utf8');
  for (const pattern of [/project-owned procedure/u, /annotated tag `v0\.3\.0`/u, /git push origin refs\/tags\/v0\.3\.0:refs\/tags\/v0\.3\.0/u, /Do not run it unless the owner separately approves/u, /Never\n+force, push a branch, create a GitHub Release, publish a package, or deploy/u, /later superseding release tag/u]) assert.match(release, pattern);
  for (const path of ['README.md', '.openspec-kit/README.md', '.openspec-kit/docs/getting-started.md', '.openspec-kit/docs/toolkit-installation.md']) assert.match(await readFile(path, 'utf8'), /v0\.3\.0/u, `${path} lacks supported tag`);
  const upgrade = await readFile('.openspec-kit/docs/toolkit-upgrade.md', 'utf8'); assert.match(upgrade, /not a latest-version resolver/u); assert.match(upgrade, /predecessor evidence/u); assert.match(upgrade, /`already-current`/u);
  assert.doesNotMatch(guide, /(?:npm pack|GitHub Release|package registry)/iu);
});
