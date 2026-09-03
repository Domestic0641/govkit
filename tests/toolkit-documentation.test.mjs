import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

const root = await readFile('README.md', 'utf8');
const install = await readFile('.openspec-kit/docs/install-or-upgrade.md', 'utf8');
const gettingStarted = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');
const installedReadme = await readFile('.openspec-kit/README.md', 'utf8');
const setup = await readFile('docs/toolkit-setup.md', 'utf8');
const index = await readFile('docs/README.md', 'utf8');
const release = await readFile('docs/release-readiness.md', 'utf8');

test('one installed guide owns install upgrade and missing-launcher recovery', async () => {
  assert.match(install, /## Check the prerequisites/);
  assert.match(install, /Codex and Pi/);
  assert.match(install, /npm install --global @fission-ai\/openspec@1\.8\.0/);
  assert.match(install, /## Fresh or new installation/);
  assert.match(install, /## Upgrade an existing installation/);
  assert.match(install, /### Upgrade with the installed launcher/);
  assert.match(install, /### Upgrade without a working launcher/);
  assert.match(install, /osgk-updater\.mjs" install[\s\S]*--target/);
  assert.match(install, /osgk-updater\.mjs" upgrade[\s\S]*--target/);
  assert.match(install, /## Preview without creating a pull request/);
  assert.match(install, /Add `--prepare`[\s\S]*only want to preview/);
  assert.match(install, /asks once before (?:it\s+)?pushes|asks once before pushing/);
  assert.match(install, /missing or obsolete/i);
  assert.match(install, /verify-asset/);
  assert.match(install, /--prepare/);
  assert.doesNotMatch(install, /git\/tags\/|credential pipe|osgk-bootstrap/);
  await assert.rejects(access('docs/getting-started.md'));
});

test('entry points route users and maintainers without copying the procedure', () => {
  for (const entry of [root, installedReadme, gettingStarted, index, setup]) assert.match(entry, /install-or-upgrade\.md/);
  assert.match(root, /Use OSGK in a project/);
  assert.match(root, /Maintainer documentation belongs under `docs\/`/i);
  assert.match(gettingStarted, /begins after OSGK is installed/i);
  for (const entry of [root, installedReadme, gettingStarted, setup]) assert.doesNotMatch(entry, /gh release download/);
});

test('ownership and recovery explain current-state authority', () => {
  for (const pattern of [/no\s+checkpoint ancestry/i, /linked worktree/i, /Project-owned/i, /No ancestry reconstruction/i]) assert.match(setup, pattern);
  assert.match(install, /Managed drift/); assert.match(install, /isolated branch and\s+worktree/i);
});

test('release guidance separates deterministic qualification from publication', () => {
  assert.match(release, /reviewed release tuple/); assert.match(release, /separate explicit authority/); assert.match(release, /immutable/);
});
