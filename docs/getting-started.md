# Install or upgrade OSGK

OSGK uses Git, Node.js 20 or newer, GitHub CLI 2.99 or newer, and OpenSpec
1.8.0. Authenticate `gh` with access to
`Domestic0641/openspec-governance-kit` before setup.

OSGK supports Codex and Pi as agent harnesses. Codex discovers the installed
repository-local workflows under `.agents/skills/`. Pi users must also install
the OSGK Pi extension at user scope; installing OSGK into a project does not
install or upgrade that extension.

## Upgrade an installed repository

Run this from the repository:

```sh
./osgk upgrade
```

On Windows:

```powershell
.\osgk.cmd upgrade
```

If the root wrapper is absent, use:

```sh
node .openspec-kit/bin/osgk-updater.mjs upgrade
```

The command freezes one immutable stable GitHub Release, verifies its asset,
checks only OSGK-managed current bytes, and prepares the result on an isolated
branch and linked worktree. Uncommitted project-owned work may remain in the
active checkout. Managed drift stops with exact paths.

An interactive run displays the exact base, branch, commit, and repository and
asks once before pushing the branch and opening a pull request. A headless run
stops with the prepared local branch unless `--publish` and usable credentials
were supplied. Use `--prepare` to require no remote effects.

Before the first stable release, acceptance uses the exact local candidate
tuple reported by `osgk-release` or `osgk-release.cmd`:

```powershell
.\osgk.cmd install --prepare --target 'C:\absolute\path\to\project' `
  --candidate 'C:\absolute\path\to\osgk-release.tar.gz' `
  --repository Domestic0641/openspec-governance-kit --tag v2.0.0 `
  --source '<commit>' --bundle-sha256 '<sha256>' --manifest-sha256 '<sha256>'
```

Candidate mismatch stops before target inspection and never falls back to a
published release. Ordinary installation and upgrade omit these candidate
arguments and retain immutable GitHub Release verification.

## Install or recover without a launcher

Download the one release bundle with GitHub CLI, verify it, extract it to a
temporary directory, and invoke the bundled updater:

```sh
tmp="$(mktemp -d)"
tag="$(gh release view --repo Domestic0641/openspec-governance-kit --json tagName --jq .tagName)"
gh release download "$tag" --repo Domestic0641/openspec-governance-kit --pattern osgk-release.tar.gz --dir "$tmp"
gh release verify-asset "$tag" "$tmp/osgk-release.tar.gz" --repo Domestic0641/openspec-governance-kit
tar -xzf "$tmp/osgk-release.tar.gz" -C "$tmp"
node "$tmp/.openspec-kit/bin/osgk-updater.mjs" install --target /absolute/path/to/project
```

PowerShell uses the same operations:

```powershell
$tmp = Join-Path ([System.IO.Path]::GetTempPath()) ("osgk-" + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tmp | Out-Null
$tag = gh release view --repo Domestic0641/openspec-governance-kit --json tagName --jq .tagName
gh release download $tag --repo Domestic0641/openspec-governance-kit --pattern osgk-release.tar.gz --dir $tmp
gh release verify-asset $tag (Join-Path $tmp 'osgk-release.tar.gz') --repo Domestic0641/openspec-governance-kit
tar -xzf (Join-Path $tmp 'osgk-release.tar.gz') -C $tmp
node (Join-Path $tmp '.openspec-kit/bin/osgk-updater.mjs') install --target 'C:\absolute\path\to\project'
```

There is no platform-specific release-object traversal or downloaded script
launcher.

An existing target must be a Git repository with a commit and one unambiguous
GitHub remote. For a new target, initialize and commit its project baseline
first. Installation is also prepared as a pull request; the active branch is
not mutated.

## Install the Pi extension

Skip this section when using Codex only. To use Pi with an installed OSGK
project, first install the project change and then run this compatibility check
from the repository root:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs
```

The project protocol owns the required Pi and extension versions. When the
extension is absent or outdated, the check prints the exact version-pinned
command to run, such as `pi install <canonical-source>@<required-tag>`. Run
that printed command explicitly; OSGK never changes user-level Pi packages,
credentials, or project trust automatically. A current extension needs no
action.

Before a Pi review, also ensure the project is trusted in Pi and the
`openai-codex` provider is authenticated. To remove the extension later, run:

```sh
pi remove git:github.com/Domestic0641/openspec-governance-kit
```

See the [Pi package guide](../.openspec-kit/pi/package/README.md) for the
extension's bounded tools and security model.

See [setup and recovery](toolkit-setup.md) for ownership and failure behavior.
