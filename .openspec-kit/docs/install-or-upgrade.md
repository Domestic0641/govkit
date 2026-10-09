# Install or upgrade OSGK

Use this guide to install the OpenSpec Governance Kit (OSGK) in a Git
repository, upgrade an existing installation, or recover when its launcher is
missing. Installation and upgrade always prepare an isolated branch and
worktree; they do not change the active branch.

## Check the prerequisites

The corrected confirmation candidate targets Pi through Paseo; route qualification remains a delivery gate. Before you begin, install and
configure:

- Git;
- Node.js 20 or newer;
- GitHub CLI 2.99 or newer, authenticated with access to
  `Domestic0641/openspec-governance-kit`;
- a `tar` command that can read and extract gzip-compressed tar archives; and
- exact OpenSpec 1.8.0, available as the `openspec` command.

Install the required OpenSpec version with npm:

```sh
npm install --global @fission-ai/openspec@1.8.0
openspec --version
```

The version command must report `1.8.0`.

The target must have a committed baseline and one unambiguous GitHub remote.
Uncommitted project-owned work may remain, but a change to an OSGK-managed file
or the managed `AGENTS.md` block stops the operation.

Codex discovers OSGK's repository-local workflows under `.agents/skills/` and
needs no additional OSGK package. Pi also requires Pi 0.84.4, explicit project
trust, an authenticated `openai-codex` provider, and the separately installed
user-level OSGK Pi extension. [Install the Pi extension](#install-the-pi-extension)
after the project installation is applied.

Installation and upgrade project the governed-frame action files but do not
create `.osgk/governed-frame.yaml`, temporary session records, hooks, plugins,
credentials, or global harness settings. The Pi adapter appends bounded native evidence during qualified pre-model
preparation, private request projection, ordinary clarification answers and explicit tool calls.
Automatic guidance is model-only context, not an agent-written chat message; Pi
display:false alone is not sufficient on Paseo. Installation creates no action history, changes no global
trust or authentication, and does not purge owner snapshots or old private files.
The managed entry uses automatic context on the qualified Pi route and explicit
retrieval when that context is absent. It does not qualify other clients or enable
default rollout. Client/platform
qualification and the paired pre-default gate remain separate. See [governed
frame confirmation](agent-action-runtime.md) for runtime and recovery limits.

## Fresh or new installation

Use this section when the target has no OSGK-managed installation. This covers
both a new project and an existing Git repository that has never had OSGK
installed.

### Prepare the target repository

The target must have a committed baseline and GitHub remote. If you are
starting a new project, create them before installing OSGK. For example:

```sh
mkdir my-project
cd my-project
git init -b main
git remote add origin https://github.com/OWNER/REPOSITORY.git
git commit --allow-empty -m "Initial commit"
```

Use the equivalent Git commands in PowerShell on Windows. The remote repository
must already exist and your GitHub authentication must be able to access it.

For an existing repository, use its current committed baseline and existing
GitHub remote instead.

### Download and verify the release bundle

Download the verified release bundle. In Bash:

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
$archive = Join-Path $tmp 'osgk-release.tar.gz'
tar -xzf $archive -C $tmp
```

The ordinary form above works with the built-in Windows `tar.exe`. If a GNU/MSYS
`tar` rejects drive-letter paths, retry with GNU's `--force-local` option and
forward-slash operands:

```powershell
$archive = (Join-Path $tmp 'osgk-release.tar.gz') -replace '\\', '/'
$extractTo = $tmp -replace '\\', '/'
tar --force-local -xzf $archive -C $extractTo
```

If `tar` is unavailable, install an archive tool that provides the required
`tar` command, reopen the shell if needed, and repeat the verified download and
extraction. Do not set `TAR_OPTIONS` or rewrite `PATH` as a workaround. The
updater follows the same order: the ordinary form first, then the GNU-compatible
form only when the first command runs but rejects the Windows paths.

Continue only after GitHub reports that asset verification succeeded and the
archive is extracted successfully.

### Install OSGK

Use `install` only when the target has no OSGK-managed installation. After
downloading the bundle, run this in Bash:

```sh
node "$tmp/.openspec-kit/bin/osgk-updater.mjs" install \
  --target /absolute/path/to/project
```

Or in PowerShell:

```powershell
node (Join-Path $tmp '.openspec-kit/bin/osgk-updater.mjs') install `
  --target 'C:\absolute\path\to\project'
```

The updater prepares an isolated branch and worktree, discloses the exact
branch, commit, remote, and proposed pull request, then asks once before it
pushes the branch and creates the pull request.

## Upgrade an existing installation

Use this section whenever the target already contains OSGK. Most users should
upgrade with the installed launcher. Use the release-bundle recovery route
only when that launcher is missing or obsolete. Do not use `install` for an
existing installation.

### Upgrade with the installed launcher

From an installed repository with a working launcher, run:

```sh
./osgk upgrade
```

On Windows, run:

```powershell
.\osgk.cmd upgrade
```

An exact current release returns `already-current`. Otherwise, the updater
prepares an isolated branch and worktree, discloses the exact branch, commit,
remote, and proposed pull request, then asks once before it pushes the branch
and creates the pull request.

### Upgrade without a working launcher

When OSGK is already installed but `osgk` or `osgk.cmd` is missing or obsolete,
download and verify the same release bundle used for a fresh installation. Use
the commands under
[Download and verify the release bundle](#download-and-verify-the-release-bundle),
then invoke its `upgrade` action—not `install`.

In Bash:

```sh
node "$tmp/.openspec-kit/bin/osgk-updater.mjs" upgrade \
  --target /absolute/path/to/project
```

In PowerShell:

```powershell
node (Join-Path $tmp '.openspec-kit/bin/osgk-updater.mjs') upgrade `
  --target 'C:\absolute\path\to\project'
```

This route recognizes supported older state and prepares the same deterministic
upgrade as the installed launcher. It does not repair arbitrary or divergent
managed content.

## Preview without creating a pull request

Add `--prepare` to any install or upgrade command when you only want to preview
the operation. Preview mode prepares the isolated branch, worktree, and commit
and reports the changed paths, but it never pushes or creates a pull request.
Inspect the reported worktree and keep it until you are finished with the
preview.

Without `--prepare`, an interactive terminal follows the normal workflow and
asks once before pushing and creating the pull request. A headless run remains
preparation-only unless explicit publication options and usable credentials
are supplied.

If a push or pull-request command has an ambiguous result, keep the reported
branch and worktree. Check the exact remote branch and pull request before
retrying; the updater never force-updates or automatically deletes a possible
remote effect.

After terminal integration, Operations may remove exact local
`osgk/upgrade-*` or `osgk/install-*` residue under its producer-aware standing
hygiene rule. Exact containment or an exact verified merged-PR record may
prove integration; a merely closed PR never does. Dirty, occupied, divergent,
ambiguous, dependency-bearing, or recovery-bearing state is retained. Remote
deletion remains separately authorized.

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

Skip this section when using Codex only. The supported installer/updater runs
this read-only check after install, upgrade, and an already-current result and
includes its recommendation in the operation result. To repeat it directly,
run this from the installed repository:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs
```

The project protocol owns the compatibility generation and the recommended
extension release. The check separates them:

- the extension is absent: install the recommended release;
- the extension is below the compatibility generation: upgrade is required;
- the extension is inside the generation but older than the recommendation: the
  extension stays compatible, so the project is ready and the upgrade is only
  recommended;
- the extension is the recommended release: no action;
- the extension is newer than the Kit knows about: the check reports
  compatibility as indeterminate and recommends no package change.

Run the printed `pi install` command only when the check recommends install or
upgrade. OSGK never changes user-level Pi packages, credentials, or project
trust automatically.

Before using Pi review, trust the project in Pi and authenticate the
`openai-codex` provider. To remove the extension later, run:

```sh
pi remove git:github.com/Domestic0641/openspec-governance-kit
```

The [Pi package guide](../pi/package/README.md) explains the extension's
bounded tools and security model.
