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
    section('## Path 2: Install in an existing clean project', '## Path 3:'),
    section('## Path 3: Upgrade a recognized supported prior installation', '## Understand'),
  ];
  for (const passage of paths) {
    assert.match(passage, /npm exec --ignore-scripts --yes --package='\/absolute\/path\/to\/domestic0641-osgk-0\.3\.0\.tgz' -- osgk/u);
    assert.doesNotMatch(passage, /OSGK_SOURCE|OSGK_TARGET|git clone/u);
  }
  assert.match(paths[0], /two clean local commits/u); assert.match(paths[0], /no remote/u); assert.match(paths[1], /one verified\s+local checkpoint/u); assert.match(paths[1], /let its read-only assessment classify the target/u); assert.match(paths[2], /unsupported state stops without mutation/u); assert.match(paths[2], /tool-owned installation-record formats/u); assert.match(paths[2], /`already-current`/u); assert.match(paths[2], /asks for no approval/u); assert.match(paths[2], /creates no checkpoint/u);
});

test('package verification and approval boundaries are explicit', () => {
  for (const pattern of [/sha256sum --check/u, /not published to an npm\s+registry/u, /`npm exec --yes` tells npm/u, /`--ignore-scripts` prevents package lifecycle scripts/u, /rejects its own\n`--yes`/u, /requires typing `approve`/u, /recomputes that plan immediately before mutation/u, /npm's ordinary cache is separate/u, /never edits target ignore rules/u]) assert.match(guide, pattern);
});

test('entry points route to the single-command guide and retain focused detail', async () => {
  for (const path of ['README.md', '.openspec-kit/README.md', 'docs/README.md', '.openspec-kit/docs/toolkit-installation.md']) {
    const content = await readFile(path, 'utf8'); assert.match(content, /getting-started\.md/u, `${path} does not link getting started`);
  }
  assert.match(await readFile('README.md', 'utf8'), /single `osgk` command/u); assert.match(await readFile('.openspec-kit/README.md', 'utf8'), /single-command/u);
  const install = await readFile('.openspec-kit/docs/toolkit-installation.md', 'utf8'); assert.match(install, /contained canary/u); assert.match(install, /no second target-read approval/u);
  const upgrade = await readFile('.openspec-kit/docs/toolkit-upgrade.md', 'utf8'); for (const pattern of [/recognized-current-assessment\/v1/u, /v1 state/u, /v2 state/u, /current branch is normal/u, /verified checkpoint at `HEAD`/u, /`already-current`/u, /without a mutation plan/u]) assert.match(upgrade, pattern);
});
