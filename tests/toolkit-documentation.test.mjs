import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const guide = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');

function section(heading, nextHeading) {
  const start = guide.indexOf(heading); assert.notEqual(start, -1, `missing heading: ${heading}`); const end = nextHeading ? guide.indexOf(nextHeading, start + heading.length) : guide.length; return guide.slice(start, end < 0 ? guide.length : end);
}

test('three pathways use one script-disabled local-package command', () => {
  const paths = [
    section('## Path 1: Create a local Git project and install', '## Path 2:'),
    section('## Path 2: Install into an existing clean project', '## Path 3:'),
    section('## Path 3: Upgrade a recognized current installation', '## If the utility stops'),
  ];
  for (const passage of paths) {
    assert.match(passage, /npm exec --ignore-scripts --yes --package='\/absolute\/path\/to\/domestic0641-osgk-0\.3\.0\.tgz' -- osgk/u);
    assert.doesNotMatch(passage, /OSGK_SOURCE|OSGK_TARGET|git clone/u);
  }
  assert.match(paths[0], /two clean local commits/u); assert.match(paths[0], /no remote/u); assert.match(paths[1], /one verified local installation commit/u); assert.match(paths[1], /worktree clean/u); assert.match(paths[2], /`already-current`/u); assert.match(paths[2], /asks for no approval/u); assert.match(paths[2], /writes nothing/u);
});

test('package verification and approval boundaries are explicit', () => {
  for (const pattern of [/sha256sum --check/u, /unpublished local npm tarball/u, /`npm exec --yes` lets npm/u, /`--ignore-scripts` disables package lifecycle scripts/u, /asks\n+you to type `approve`/u, /recomputes it immediately before mutation/u, /focused \[installation\ncontract\]/u]) assert.match(guide, pattern);
});

test('entry points route to the single-command guide and retain focused detail', async () => {
  for (const path of ['README.md', '.openspec-kit/README.md', 'docs/README.md', '.openspec-kit/docs/toolkit-installation.md']) {
    const content = await readFile(path, 'utf8'); assert.match(content, /getting-started\.md/u, `${path} does not link getting started`);
  }
  assert.match(await readFile('README.md', 'utf8'), /single `osgk` command/u); assert.match(await readFile('.openspec-kit/README.md', 'utf8'), /five actions/u);
  const install = await readFile('.openspec-kit/docs/toolkit-installation.md', 'utf8'); assert.match(install, /contained canary/u); assert.match(install, /no second target-read approval/u);
  const upgrade = await readFile('.openspec-kit/docs/toolkit-upgrade.md', 'utf8'); for (const pattern of [/recognized-current-assessment\/v1/u, /v1 state/u, /v2 state/u, /current branch is normal/u, /verified checkpoint at `HEAD`/u, /`already-current`/u, /without a mutation plan/u]) assert.match(upgrade, pattern);
  assert.match(guide, /pack-osgk\.mjs \. \/absolute\/path\/to\/package-output/u);
  for (const phrase of ['Create a brand-new local Git project', 'Install the Governance Kit', 'recognized-current upgrade']) assert.match(guide, new RegExp(phrase, 'u'));
  assert.match(await readFile('docs/release-readiness.md', 'utf8'), /pack-osgk\.mjs/u);
});
