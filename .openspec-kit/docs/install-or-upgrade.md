# Install or upgrade OSGK

Use this guide to install the OpenSpec Governance Kit (OSGK) in a Git
repository, upgrade an existing installation, or recover when its launcher is
missing. Installation and upgrade always prepare an isolated branch and
worktree; they do not change the active branch.

## Check the prerequisites

OSGK supports Codex and Pi on Linux and Windows. Before you begin, install and
configure:

- Git;
- Node.js 20 or newer;
- GitHub CLI 2.99 or newer, authenticated with access to
  `Domestic0641/openspec-governance-kit`; and
- exact OpenSpec 1.8.0, available as the `openspec` command.

The target must have a committed baseline and one unambiguous GitHub remote.
Uncommitted project-owned work may remain, but a change to an OSGK-managed file
or the managed `AGENTS.md` block stops the operation.

Codex discovers OSGK's repository-local workflows under `.agents/skills/` and
needs no additional OSGK package. Pi also requires Pi 0.84.4, explicit project
trust, an authenticated `openai-codex` provider, and the separately installed
user-level OSGK Pi extension. [Install the Pi extension](#install-the-pi-extension)
after the project installation is applied.

## Choose your situation

- **New project:** create and commit its baseline, add its GitHub remote, then
  follow [Install OSGK](#install-osgk).
- **Existing project without OSGK:** confirm it has a commit and GitHub remote,
  then follow [Install OSGK](#install-osgk).
- **Installed OSGK with a working launcher:** follow
  [Upgrade with the installed launcher](#upgrade-with-the-installed-launcher).
- **Installed OSGK with a missing or obsolete launcher:** follow
  [Recover and upgrade with a release bundle](#recover-and-upgrade-with-a-release-bundle).
- **A command refuses to continue:** do not switch between `install` and
  `upgrade` blindly. Follow [Understand refusals](#understand-refusals).

## Prepare a new project

Create the repository and its first commit before installing OSGK. For example:

```sh
mkdir my-project
cd my-project
git init -b main
git remote add origin https://github.com/OWNER/REPOSITORY.git
git commit --allow-empty -m "Initial commit"
```

Use the equivalent Git commands in PowerShell on Windows. The remote repository
must already exist and your GitHub authentication must be able to access it.

## Download and verify the release bundle

Fresh installation and missing-launcher recovery use the same verified release
bundle. In Bash:

```sh
tmp="$(mktemp -d)"
tag="$(gh release view --repo Domestic0641/openspec-governance-kit --json tagName --jq .tagName)"
gh release download "$tag" --repo Domestic0641/openspec-governance-kit --pattern osgk-release.tar.gz --dir "$tmp"
gh release verify-asset "$tag" "$tmp/osgk-release.tar.gz" --repo Domestic0641/openspec-governance-kit
tar -xzf "$tmp/osgk-release.tar.gz" -C "$tmp"
```

In PowerShell:

```powershell
$tmp = Join-Path ([System.IO.Path]::GetTempPath()) ("osgk-" + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tmp | Out-Null
$tag = gh release view --repo Domestic0641/openspec-governance-kit --json tagName --jq .tagName
gh release download $tag --repo Domestic0641/openspec-governance-kit --pattern osgk-release.tar.gz --dir $tmp
gh release verify-asset $tag (Join-Path $tmp 'osgk-release.tar.gz') --repo Domestic0641/openspec-governance-kit
tar -xzf (Join-Path $tmp 'osgk-release.tar.gz') -C $tmp
```

Continue only after GitHub reports that asset verification succeeded.

## Install OSGK

Use `install` only when the target has no OSGK-managed installation. After
downloading the bundle, run this in Bash:

```sh
node "$tmp/.openspec-kit/bin/osgk-updater.mjs" install \
  --target /absolute/path/to/project \
  --prepare
```

Or in PowerShell:

```powershell
node (Join-Path $tmp '.openspec-kit/bin/osgk-updater.mjs') install `
  --target 'C:\absolute\path\to\project' `
  --prepare
```

The result identifies the prepared branch, worktree, commit, and changed paths.
Inspect that worktree. Merge or otherwise apply the prepared change through
your normal Git process before using OSGK from the active branch.

## Upgrade with the installed launcher

From an installed repository with a working launcher, run:

```sh
./osgk upgrade --prepare
```

On Windows, run:

```powershell
.\osgk.cmd upgrade --prepare
```

An exact current release returns `already-current`. Otherwise, inspect the
reported isolated branch, worktree, commit, and changed paths.

## Recover and upgrade with a release bundle

When OSGK is already installed but `osgk` or `osgk.cmd` is missing or obsolete,
first [download and verify the release bundle](#download-and-verify-the-release-bundle).
Then invoke its `upgrade` action—not `install`.

In Bash:

```sh
node "$tmp/.openspec-kit/bin/osgk-updater.mjs" upgrade \
  --target /absolute/path/to/project \
  --prepare
```

In PowerShell:

```powershell
node (Join-Path $tmp '.openspec-kit/bin/osgk-updater.mjs') upgrade `
  --target 'C:\absolute\path\to\project' `
  --prepare
```

This route recognizes supported older state and prepares the same deterministic
upgrade as the installed launcher. It does not repair arbitrary or divergent
managed content.

## Decide whether to create a pull request

The examples use `--prepare`, which guarantees no push or pull-request effect.
Omit `--prepare` only when you want an interactive run to disclose the exact
remote, branch, commit, and pull request and ask once before pushing the branch
and opening the pull request. A headless run remains preparation-only unless
explicit publication options and usable credentials are supplied.

If a push or pull-request command has an ambiguous result, keep the reported
branch and worktree. Check the exact remote branch and pull request before
retrying; the updater never force-updates or automatically deletes a possible
remote effect.

## Understand refusals

- `install-managed-collision` means the target already contains a managed OSGK
  path. If it is an existing recognized installation, use the release bundle's
  `upgrade` action. Do not overwrite the reported path.
- Managed drift means an installed managed file or the marked `AGENTS.md` block
  no longer matches its recorded state. Inspect the exact reported path and
  either restore the intended installed version or perform a reviewed manual
  migration; the updater does not silently repair it.
- Unsupported or malformed installed state requires manual migration. Do not
  guess a predecessor or substitute `install` for `upgrade`.
- A retained worktree is recovery evidence. Inspect it and the reported branch
  before removing either one.

The active checkout remains unchanged when preparation or validation fails.
For implementation ownership and maintainer diagnostics, see the source
repository's maintainer documentation; those details are not an alternative
user installation procedure.

## Install the Pi extension

Skip this section when using Codex only. After the OSGK project change is
applied, run this from the installed repository:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs
```

The project protocol owns the required Pi and extension versions. When the
extension is absent or outdated, the check prints the exact version-pinned
`pi install` command. Run that command explicitly. OSGK never changes
user-level Pi packages, credentials, or project trust automatically.

Before using Pi review, trust the project in Pi and authenticate the
`openai-codex` provider. To remove the extension later, run:

```sh
pi remove git:github.com/Domestic0641/openspec-governance-kit
```

The [Pi package guide](../pi/package/README.md) explains the extension's
bounded tools and security model.
