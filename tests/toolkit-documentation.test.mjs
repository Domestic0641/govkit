import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const guide = await readFile('docs/getting-started.md', 'utf8');
const setup = await readFile('docs/toolkit-setup.md', 'utf8');
const installedGuide = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');
const rootReadme = await readFile('README.md', 'utf8');
const installedReadme = await readFile('.openspec-kit/README.md', 'utf8');

function section(heading, nextHeading) {
  const start = guide.indexOf(heading); assert.notEqual(start, -1, `missing heading: ${heading}`); const end = nextHeading ? guide.indexOf(nextHeading, start + heading.length) : guide.length; return guide.slice(start, end < 0 ? guide.length : end);
}

test('external and installed starting points require no source checkout', () => {
  const external = section('## Linux or macOS:', '## Windows PowerShell:');
  const windows = section('## Windows PowerShell:', '## Upgrade the repository');
  const installed = section('## Upgrade the repository', '## If setup stops');
  assert.match(external, /git\/tags\/\$OSGK_TAG_OBJECT[\s\S]*osgk-bootstrap\?ref=\$OSGK_COMMIT[\s\S]*git hash-object/u); assert.match(external, /openssl dgst -sha256/u);
  assert.match(windows, /git\/tags\/\$TagObject[\s\S]*osgk-bootstrap\.ps1\?ref=\$Commit[\s\S]*git hash-object/u); assert.match(windows, /Get-FileHash -Algorithm SHA256/u);
  for (const pattern of [/ConvertFrom-Json -ErrorAction Stop/u, /\$TagReference\.object\.type -ne 'tag'/u, /\$AnnotatedTag\.object\.type -ne 'commit'/u, /'C:\\absolute\\path\\to\\project'/u]) assert.match(windows, pattern);
  assert.doesNotMatch(windows, /--jq 'select\(\.object\.type/u);
  const binding = windows.indexOf("throw 'bootstrap-content-binding-failed'");
  const bypass = windows.indexOf('& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $Launcher');
  assert.ok(binding >= 0 && bypass > binding, 'Windows bootstrap must verify the Git blob before process-scoped execution');
  assert.doesNotMatch(windows, /Set-ExecutionPolicy/u);
  assert.match(installed, /node \.openspec-kit\/bin\/osgk-upgrade\.mjs/u); assert.match(installed, /`already-current`/u); assert.match(installed, /writes nothing/u);
  assert.doesNotMatch(guide, /git clone|curl[^\n]*\|[^\n]*(?:sh|node)|npm exec/u);
});

test('concise source selection and approval route are explicit', () => {
  for (const pattern of [/highest stable annotated release/u, /non-secret GitHub account/u, /inspectable launcher digest/u, /one explicit absolute target/u, /type `approve`/u, /consolidated\r?\n\[setup reference\]/u]) assert.match(guide, pattern);
  assert.doesNotMatch(guide, /source-partial-clone-rejected|predecessor-object-missing|contained generation canary/u);
});

test('root docs own complete guides and one installed page links to GitHub', async () => {
  for (const path of ['README.md', 'docs/README.md']) {
    const content = await readFile(path, 'utf8'); assert.match(content, /getting-started\.md/u, `${path} does not link getting started`);
  }
  for (const pattern of [/## Understand how it works/u, /## Install or upgrade/u, /Prerequisites are Git/u, /Create a project and install/u, /Install into an existing project/u, /Upgrade an installed project/u, /## Find the right guide/u]) assert.match(rootReadme, pattern);
  assert.match(rootReadme, /source-free commands/u);
  assert.match(rootReadme, /Pi is optional/u);
  for (const pattern of [/## Upgrade or confirm this project/u, /node \.openspec-kit\/bin\/osgk-upgrade\.mjs/u, /`already-current` without approval or writes/u, /five actions/u, /## Install the Kit in another project/u]) assert.match(installedReadme, pattern);
  for (const pattern of [/contained\r?\ngeneration canary/u, /No\r?\nsecond target-read approval/u, /v1 record/u, /v2 record/u, /current branch is normal/u, /verified checkpoint/u, /`already-current`/u, /without a mutation plan/u, /acquisition-cleanup-uncertain/u]) assert.match(setup, pattern);
  assert.match(setup, /ordinary linear rebase/u);
  assert.match(installedGuide, /https:\/\/github\.com\/Domestic0641\/openspec-governance-kit/u);
  assert.match(installedGuide, /node \.openspec-kit\/bin\/osgk-upgrade\.mjs/u);
  assert.match(installedGuide, /normal output says whether to install, upgrade, or take no action/u);
  assert.match(installedGuide, /latest clean commit remains upgradeable/u);
  assert.match(guide, /## Install or upgrade the optional Pi extension/u);
  assert.match(guide, /pi-compatibility-preflight\.mjs/u);
  assert.match(await readFile('.openspec-kit/pi/package/README.md', 'utf8'), /compatibility protocol—not this README—owns/u);
  assert.doesNotMatch(installedGuide, /git clone|git checkout|for-each-ref|release-selection procedure/isu);
  await assert.rejects(() => readFile('.openspec-kit/docs/toolkit-setup.md', 'utf8'), /ENOENT/u);
  assert.match(await readFile('docs/release-readiness.md', 'utf8'), /\.\/osgk-release\r?\n/u);
  assert.match(await readFile('docs/release-readiness.md', 'utf8'), /protocol requirement and extension self-tag/u);
});

test('release ownership and automatic supported selector stay coherent', async () => {
  const release = await readFile('docs/release-readiness.md', 'utf8');
  assert.match(release, /uses GitHub CLI for authentication/u);
  assert.match(release, /gh auth status --help` lists both `--json` and `--active`/u);
  assert.match(release, /Sign in now\? \[yes\/no\]/u);
  assert.match(release, /operating system credential store/u);
  assert.match(release, /GitHub CLI's own `hosts\.yml`/u);
  assert.match(release, /mode\s+`600`/u);
  assert.match(release, /Read access does not prove permission to create a tag/u);
  assert.match(release, /does not show the token or private repository URL/u);
  for (const pattern of [/release maintainers/u, /\.\/osgk-release\r?\n/u, /defaults to minor/u, /next patch, minor, and major versions/u, /Independent review and exact\s+owner publication authority/u, /Publish now\? \[yes\/no\]/u, /pushes\s+only the selected tag, never a branch or another tag/u, /later\s+superseding release/u]) assert.match(release, pattern);
  for (const path of ['README.md', '.openspec-kit/README.md', 'docs/getting-started.md', 'docs/toolkit-setup.md', '.openspec-kit/docs/getting-started.md']) assert.doesNotMatch(await readFile(path, 'utf8'), /v[0-9]+\.[0-9]+\.[0-9]+/u, `${path} hard-codes a release tag`);
  assert.match(setup, /highest stable SemVer annotated tag/u); assert.match(setup, /predecessor evidence/u); assert.match(setup, /`already-current`/u); assert.match(setup, /specifications remain the normative/u);
  assert.match(setup, /only its one marked\r?\nGovernance Kit block is a managed surface/u); assert.match(setup, /presence or absence of a final newline/u);
  assert.match(installedGuide, /incoming installer retains target classification/u);
  await assert.rejects(() => readFile('.openspec-kit/docs/toolkit-installation.md', 'utf8'), /ENOENT/u); await assert.rejects(() => readFile('.openspec-kit/docs/toolkit-upgrade.md', 'utf8'), /ENOENT/u);
  assert.doesNotMatch(guide, /(?:npm pack|GitHub Release|package registry)/iu);
});
