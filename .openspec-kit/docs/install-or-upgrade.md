# Install or upgrade OSGK

This guide explains how to install the OpenSpec Governance Kit (OSGK) in a Git repository, upgrade an existing installation and configure the separately installed Pi extension.

There are two distinct installations:

1. **Project Kit installation** places OSGK's governed workflows, rules and supporting files in your project.
2. **Pi extension installation** enables automatic Governance instruction delivery and the extension's additional tools in a compatible Pi session.

Complete the project installation or upgrade, including its required integration, before configuring the extension for that project.

OSGK prepares project installation and upgrade changes in an isolated branch and worktree. It does not directly overwrite the active project branch.

Before an agent changes packages, project trust, credentials or a running session,
it needs applicable owner authorization. These setup instructions do not grant it.

## Requirements at a glance

### Project installation

| Requirement | Current requirement |
|---|---|
| Git | Installed and able to inspect the target repository |
| Node.js | Version 20 or newer |
| GitHub CLI | Version 2.99 or newer, with access to the OSGK repository |
| Archive utility | A `tar` command supporting gzip-compressed archives |
| OpenSpec | Exact version 1.8.0 |
| Target repository | Committed baseline and one unambiguous GitHub remote |

### Automatic Pi integration

| Requirement | Current qualification |
|---|---|
| Pi | The project's currently pinned compatible version: 0.84.4 |
| OSGK Pi extension | The compatible user-level package, installed and actually loaded; includes the session-history integration |
| Project protocol | Compatible with the extension's declared OSGK protocol |
| Project trust | Approved for the exact project/worktree |
| Paseo | Used for the currently documented Pi-through-Paseo host route; not a universal project installation prerequisite |

**There is no separate Pi Bridge or “native integration” component to install.** The OSGK extension already includes the mechanism for writing OSGK's custom records into Pi's session history. The installation check concerns whether the extension is actually loaded and working on the intended host.

Some extension tools additionally require compatible provider authentication, including `openai-codex` for the bundled web tools.

Paseo is a workspace manager. OSGK's native Git workflow does not universally require it. However, the published automatic Governance delivery evidence is associated with the Pi-through-Paseo route. Do not infer full standalone Pi qualification from the absence of a hard Paseo identity requirement in the code.

## Check and prepare prerequisites

Complete these checks before running the Kit updater.

### Step 1 — Check Git

Run:

`git --version`

If Git is missing, use the [official Git installation guidance](https://git-scm.com/downloads) for your operating system, then reopen the terminal and check again.

Confirm that the intended repository has a committed baseline and an identifiable remote.

From the target repository:

```sh
git status
git remote -v
```

Do not guess which remote should receive a future installation branch. Resolve ambiguous or conflicting remotes before proceeding.

### Step 2 — Check Node.js

Run:

`node --version`

The major version must be at least 20.

If Node.js is absent or older, use the [official Node.js installation guidance](https://nodejs.org/en/download) to install a supported version, reopen the terminal and recheck.

Node.js is required to run OSGK's updater and supporting tools.

### Step 3 — Check GitHub CLI and authentication

Run:

`gh --version`

The installed version must be 2.99 or newer.

Then run:

`gh auth status`

If GitHub CLI is missing, use the [official GitHub CLI installation instructions](https://cli.github.com/manual/installation).

If authentication is missing, complete the normal GitHub CLI login process with the account intended to access `Domestic0641/openspec-governance-kit`.

Do not copy tokens into the repository or grant broader access merely to satisfy a setup check.

### Step 4 — Check the archive utility

Confirm that `tar` is available:

`tar --help`

The utility must support extraction of gzip-compressed tar archives.

On Windows, the built-in `tar.exe` normally supports the release-bundle path. Some GNU/MSYS installations require an alternative path form, described under release download below.

A missing utility must be installed before continuing. Do not rewrite global `PATH` or `TAR_OPTIONS` to bypass an extraction failure.

### Step 5 — Check OpenSpec

The verified incoming bundle owns runtime selection, independently of the installed target and your current checkout. Current releases/legacy contracts use global OpenSpec 1.8.0. A bundle declaring the shared-runtime contract requires its exact prepared external generation instead; do not use a global alternative or change the target pin to pass admission.

For shared-contract preparation, follow the [canonical runtime journey](openspec-integration.md#shared-runtime-preparation-and-invocation). Blank targets and older kits use the verified bundle's preparer before new target commands exist. Package/store/cache effects need separate approval. Missing runtime stops before target mutation; approved preparation must be followed by fresh complete installer admission. A genuinely blank root uses only the canonical journey’s separately authorized root-only initialization in the inactive worktree before full admission; selected-tool generation still requires complete target preflight, and success requires final admission. Existing, partial, pointer-backed or unhealthy roots receive no such bypass. The updater never runs npm or changes global configuration automatically. Preserve retained bundle/recovery material until its exact outcome is resolved.

For the legacy global route, run:

`openspec --version`

This legacy contract requires the exact version `1.8.0`.

If it is missing or at a different version, the documented npm installation command is:

```sh
npm install --global @fission-ai/openspec@1.8.0
openspec --version
```

Proceed only when the command reports `1.8.0`.

This version qualification is separate from Pi compatibility.

### Step 6 — Check the target project

The target must be a Git repository with:
- A committed baseline.
- One unambiguous GitHub remote.
- No conflicting modification to OSGK-managed files or the managed `AGENTS.md` block.

Uncommitted project-owned changes can remain, but managed drift stops the updater.

For a new repository, establish the repository and remote before invoking the updater. The remote repository must already exist.

### Step 7 — Check Pi when automatic integration is intended

Run:

`pi --version`

The inspected protocol requires Pi `0.84.4`.

If Pi is absent, the npm route for the pinned runtime is:

```sh
npm install --global --ignore-scripts @earendil-works/pi-coding-agent@0.84.4
pi --version
```

This is a separately authorized global package operation, not an updater effect. If the version differs, do not assume compatibility merely because the extension loads.

The project-specific compatibility check described below determines which OSGK extension release is recommended.

If Paseo manages the session, its installed and active host route must also be qualified. The inspected host route uses Paseo `0.8.0`. OSGK does not prescribe installing Paseo for users who only need the project Kit or a native Git workflow.

## Install OSGK in a project

Use the fresh installation procedure only when the target does not already have an OSGK-managed installation.

### Prepare a new target repository

For a new project, a typical Bash sequence is:

```sh
mkdir my-project
cd my-project
git init -b main
git remote add origin https://github.com/OWNER/REPOSITORY.git
git commit --allow-empty -m "Initial commit"
```

Use the equivalent Git operations in PowerShell on Windows.

For an existing repository without OSGK, use its already committed baseline and existing remote. Do not initialize it again.

### Download and verify the current release bundle

In Bash:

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

If GNU/MSYS `tar` rejects Windows drive-letter paths, retry only that extraction step using:

```powershell
$archive = (Join-Path $tmp 'osgk-release.tar.gz') -replace '\\', '/'
$extractTo = $tmp -replace '\\', '/'
tar --force-local -xzf $archive -C $extractTo
```

Continue only when GitHub reports successful release-asset verification and the archive has been extracted.

### Run the installer

In Bash:

```sh
node "$tmp/.openspec-kit/bin/osgk-updater.mjs" install \
  --target /absolute/path/to/project
```

In PowerShell:

```powershell
node (Join-Path $tmp '.openspec-kit/bin/osgk-updater.mjs') install `
  --target 'C:\absolute\path\to\project'
```

The updater prepares the installation in an isolated branch and worktree.

It presents the exact branch, commit, remote and proposed pull request before publication.

A successful preparation is not the same as applying the installation to the target's active branch.

Complete the eligible pull-request and integration process before relying on the installed Kit in the target project.

## Upgrade an existing OSGK installation

Use `upgrade` when OSGK is already installed.

### Normal upgrade

From the installed project root:

In Bash:

`./osgk upgrade`

In Windows PowerShell:

`.\osgk.cmd upgrade`

The updater checks the current installation.

If it matches the current release, it reports `already-current`. Otherwise, it prepares an isolated upgrade branch and worktree and presents the proposed publication effects.

An upgrade is not automatically merged into the active project.

### Upgrade when the launcher is unavailable

When the installed `osgk` or `osgk.cmd` launcher is missing or obsolete, download and verify the release bundle using the earlier procedure.

Invoke the bundle's `upgrade` operation rather than `install`.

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

This route handles recognized predecessor installations. It does not silently repair arbitrary managed drift or unknown predecessor state.

## Configure the Pi extension

Complete this section after the Kit installation or upgrade is integrated into the intended project.

The extension is a **user-level Pi package**, distinct from the Kit files installed in the project.

It supplies automatic Governance delivery and the Pi tools described in the [Pi extension guide](../pi/package/README.md). It also stores OSGK custom records inside Pi's existing session history; no additional “Pi Bridge” installation is required.

### Step 1 — Run the compatibility check

From the installed project root:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs
```

The check reads the project's compatibility protocol, checks the Pi runtime and inspects the installed extension release.

Possible results include:

| Result | Action |
|---|---|
| Extension absent | Install the recommended extension. |
| Extension below the compatibility floor | Upgrade is required. |
| Compatible but older than recommended | Upgrade is recommended, not mandatory. |
| Recommended release already installed | No package change is needed. |
| Newer or otherwise indeterminate release | Do not guess compatibility or automatically change packages. |
| Pi unavailable | Install or restore the compatible Pi runtime before treating the extension as ready. |

The inspected source protocol uses compatibility floor `v1.12.0` and recommended install release `v1.12.1`. These are source-version facts, not a permanent instruction to install that version regardless of the current project.

**Follow the exact recommendation printed by the installed project's preflight.**

The machine-readable result is also available using:

`node .openspec-kit/bin/pi-compatibility-preflight.mjs --json`

### Step 2 — Install or upgrade the extension if indicated

When preflight recommends installation or upgrade, run the exact `pi install` command it prints.

Do not replace its pinned release with an unqualified latest-source installation.

Installation is a user-level package change and requires applicable owner authorization.

Stop and diagnose an unsuccessful or indeterminate result instead of trying arbitrary package versions.

### Step 3 — Select one extension copy

Check the actual Pi extension selection and startup diagnostics.

Only one OSGK extension copy should be active for the intended project/session.

Do not load both:
- A released user-level OSGK extension; and
- A source-worktree OSGK extension.

For ordinary released-package use, retain the qualified release selection.

For extension source development, use the separate [maintainer setup](https://github.com/Domestic0641/openspec-governance-kit/blob/main/README.md#source-pi-extension-development).

### Step 4 — Qualify project trust

Start Pi in the exact intended project/worktree.

Resolve project trust using normal Pi controls and the approved folder scope.

Interactive Pi can present a trust prompt. Non-interactive Paseo/RPC startup cannot rely on that interaction.

Do not grant global or parent-directory trust merely because a project-specific prompt is unavailable.

A changed trust decision may require an authorized restart before project resources and settings load.

### Step 5 — Verify actual loading and OSGK integration

Inspect startup diagnostics for:
- The selected extension identity and load success.
- Missing dependencies or loading errors.
- The exact working directory and intended project.
- Applicable Pi/Paseo host and session identity.
- Duplicate extension selection.

When the relevant host check is separately authorized, verify that the extension actually supplies its automatic Governance instructions and can associate OSGK's custom records with the Pi session in which the activity occurred. This is **checking one installed extension**, not satisfying another installation requirement.

Package presence and a compatible version number do not prove that the extension was successfully loaded. Loading alone does not prove qualified Governance instruction delivery, session-record applicability, provider acceptance or compliance with instructions.

Actual host qualification remains a separate gate. Do not dispatch a live model merely to satisfy this documentation step without the required approval.

### Step 6 — Configure optional provider access

Configure supported provider authentication for extension tools that need it.

The bundled public web tools require a suitable `openai-codex` model and credential.

Do not place provider secrets in project files or copy credentials between worktrees.

Governance confirmation, web access and isolated review have different operational dependencies; do not describe all optional provider requirements as universal Kit prerequisites.

### Step 7 — Start or resume the intended session

Resume or restart only the specifically intended Pi session after qualifying the relevant changes and obtaining required authority.

Installing a package does not update every running session automatically.

Do not activate an experimental candidate, replay a failed tool effect or repeat a live-model test merely because setup changed.

## Preview installation or upgrade

Add `--prepare` to an installation or upgrade command to prepare the operation without publishing a pull request.

This creates the isolated preparation branch, worktree and commit, and reports the changed files.

It does not push or create a pull request.

Without `--prepare`, an interactive operation asks before its eligible publication effect. A headless operation remains preparation-only unless exact publication options and credentials have been supplied.

If an effect's outcome is uncertain, retain the reported branch and worktree and inspect the actual remote state before retrying.

Do not force-update branches or automatically delete recovery evidence.

## Understand refusals and recovery

**Managed collision**

A target already contains an OSGK-managed path. Use `upgrade` for a recognized existing installation rather than overwriting it with `install`.

**Managed drift**

Installed managed content or the managed `AGENTS.md` block differs from the recorded state. Inspect and resolve the exact discrepancy; the updater does not silently overwrite it.

**Unknown predecessor**

Unsupported or malformed installed state requires a qualified manual migration. Do not guess a version.

**Pi version or package mismatch**

Resolve against the exact installed protocol. Package installation success is not proof of the qualified session environment.

**Extension load failure**

Inspect actual loading, dependencies, project trust and selected extension identity. Do not claim automatic Governance delivery until the relevant checks succeed.

**Ambiguous publication**

Inspect the branch, remote and pull-request state before any further effect. An uncertain command outcome is not permission to retry blindly.

**Retained worktree**

A retained worktree may contain unfinished or recoverable work. Do not clean it up until the exact producer and integration state have been established.

## Manual confirmation and recovery

If the extension is not delivering automatic instructions, the repository-root CLI may still provide fresh instructions and validate an explicit working-state submission.

For example, from the repository root:

`./osgk governance.confirm-frame`

On Windows:

`.\osgk.cmd governance.confirm-frame`

This is limited recovery assistance. Without the loaded, qualified extension's connection to Pi, it cannot supply automatic per-human-message delivery or applicable OSGK custom records from the Pi session history.

Do not interpret a manual validation result as proof of extension functionality or effect permission.

See [Working mode confirmation](governance-confirmation.md#manual-confirmation-and-recovery).

## Remove the released extension

With separate approval for this user-level package change:

```sh
pi remove git:github.com/Domestic0641/openspec-governance-kit
```

Removal affects other projects using that user-level package. For source development,
disable its resources only for the intended project instead of uninstalling a release
needed elsewhere. It does not remove the project Kit or authorize session reload.

After terminal installation/upgrade integration, exact local residue may be eligible
for Operations' [producer-aware hygiene](../standards/operations-and-handoffs.md#maintain-historical-containers-explicitly).
A merely closed PR is not integration proof. Dirty, occupied, divergent, ambiguous,
dependency-bearing or recovery-bearing state stays retained; remote deletion and
Paseo-owned workspace archival require their own authority.

## Important boundaries

Installation and upgrade procedures do not:
- Automatically grant project mutation authority.
- Change the accepted scope or requirements of a governed change.
- Activate experimental Governance delivery.
- Create a persistent frame state file or additional Governance controller.
- Grant trust or configure credentials without authorization.
- Establish untested standalone Pi support.
- Automatically clean up historical snapshots, branches or worktrees.

For repository source development, use the source repository's maintainer documentation rather than treating an installed copy as an editable development checkout.
