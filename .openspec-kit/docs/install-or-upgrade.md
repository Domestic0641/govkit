# Install or upgrade OSGK

This guide explains how to install or upgrade the OpenSpec Governance Kit
(OSGK) in a Git repository with its bundled Pi integration.

The Kit release supplies project workflows, rules and its matching Pi extension.
Installation and upgrade manage these together in the target project.
Complete the Kit's required Git integration before trusted startup;
prepared files alone do not prove loading. If you have an older OSGK selection,
ask the governing agent to follow the
[legacy transition](pi-integration-agent.md#one-time-legacy-transition) before startup.

OSGK prepares project installation and upgrade changes in an isolated branch and worktree. It does not directly overwrite the active project branch.

Before an agent changes packages, project trust, credentials or a running session,
it needs applicable owner authorization. These setup instructions do not grant it.

## Requirements at a glance

### Project installation

| Requirement | Current requirement |
|---|---|
| Git | Installed and able to inspect the target repository |
| Node.js | Version 20 or newer for the updater; 22.19.0 or newer for Pi 0.84.4 |
| GitHub CLI | Version 2.99 or newer, with access to the OSGK repository |
| Archive utility | A `tar` command supporting gzip-compressed archives |
| OpenSpec | Exact incoming-bundle version (1.14.1 in this source; 1.8.0 for older kits) |
| Target repository | Committed baseline and one unambiguous GitHub remote |

### Automatic Pi integration

| Requirement | Current qualification |
|---|---|
| Pi | Stable version 0.84.4 or newer with compatible integration interfaces |
| OSGK Pi extension | Installed automatically with the project's Kit; loads after project trust |
| Project protocol | Compatible with the extension's declared OSGK protocol |
| Project trust | Accept Pi's trust prompt for the intended project/worktree |
| Paseo | Workspace manager for the documented automatic Pi host route |
| OpenAI sign-in | Sign in to OpenAI Codex through Pi to use automated reviews |

The bundled extension writes OSGK activity records into Pi's session history.
Use Pi's normal `/login` flow to sign in for automated reviews. Keep credentials
in Pi's account configuration.

Paseo manages workspaces and hosts Pi for the documented automatic route.
OSGK's Git installation can also be prepared outside Paseo. Qualify the actual
project and session placement before relying on automatic Governance.

### Recommended: web research

For project research, consider [Pi Web Access](https://github.com/nicobailon/pi-web-access)
or another trusted extension of your choice. To install Pi Web Access locally,
run this from the intended project folder:

```sh
pi install -l npm:pi-web-access
```

The `-l` flag selects a project-local installation. See
[Pi's package instructions](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/packages.md)
for package scope and trust. Choose a version compatible with your installed Pi.
This is an optional user-selected package installation, separate from the Kit
updater. Automated reviewers retain their restricted repository-read tools.
When required external research is unavailable, the agent reports the gap and
uses the eligible research or advisory route.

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

The Kit updater requires Node.js 20 or newer. For the Pi 0.84.4 integration in
this guide, use Node.js 22.19.0 or newer, as required by that baseline Pi package. Later Pi releases must also satisfy
their own Node.js requirements.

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

The verified incoming bundle owns runtime selection, independently of the installed target and your current checkout. This source selects shared OpenSpec 1.14.1; older kits retain their accepted 1.8.0 shared or legacy global route. A bundle declaring the shared-runtime contract requires its exact prepared external generation instead; do not use a global alternative or change the target pin to pass admission.

For shared-contract preparation, follow the [canonical runtime journey](openspec-integration.md#shared-runtime-preparation-and-invocation). Blank targets and older kits use the verified bundle's preparer before new target commands exist. Package/store/cache effects need separate approval. Missing runtime stops before target mutation; approved preparation must be followed by fresh complete installer admission. A genuinely blank root uses only the canonical journey’s separately authorized root-only initialization in the inactive worktree before full admission; selected-tool generation still requires complete target preflight, and success requires final admission. Existing, partial, pointer-backed or unhealthy roots receive no such bypass. The updater never runs npm or changes global configuration automatically. Preserve retained bundle/recovery material until its exact outcome is resolved.

When an upgrade changes the required OpenSpec version, the updater validates the
target's accepted specs under the incoming runtime in its isolated worktree,
before writing incoming files. This guard does not validate active changes and
does not run during install. An unchanged required version adds no validation.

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
An upgrade brings the Kit [Model roles](../standards/harness-workspaces.md#model-roles)
defaults, including `launch-approval`, from the managed
`.openspec-kit/config/model-roles.yaml`. A completed install or upgrade,
including a local-only one, also creates the host file
`$XDG_CONFIG_HOME/osgk/model-roles.yaml` (usually
`~/.config/osgk/model-roles.yaml`) if nothing exists there. That file is yours
to edit for every project on the host, and the Kit never overwrites it.
Windows neither creates nor reads it.

Override the host file per project in `.osgk/model-roles.yaml` or per change in
`openspec/changes/<change>/model-roles.yaml`; never edit the managed file.
Upgrades don't update an existing host file, so new Kit model defaults and
`launch-approval` values reach a host only through the refresh steps in the
Model roles standard.

For an overlay that maps `stage-1-review`, delete the old key and use the Kit's
per-kind mappings. To assign `stage-1-plan-review` or `stage-1-change-review` to a
different role, first clear the shipped role that covers that key (for example,
`plan-reviewer: { workflows: [] }`). Duplicate workflow mappings make the whole
merged profile invalid.

For a new project, create a Git repository, link it to its GitHub remote and
make an initial commit before running the updater. The remote repository must
already exist.

### Step 7 - Check Pi

Run:

`pi --version`

Pi must be a stable release at or above `0.84.4`. Required integration interfaces
must remain compatible.

If Pi is absent, the npm route for the minimum baseline is:

```sh
npm install --global --ignore-scripts @earendil-works/pi-coding-agent@0.84.4
pi --version
```

This is a separately authorized global package operation, not an updater effect. Later stable versions are eligible; the agent retains the required compatibility checks.

Paseo uses its normal update mechanism. OSGK checks the actual workspace and
startup route rather than requiring one exact Paseo version.

## Install OSGK in a project

Use the fresh installation procedure only when the target does not already have an OSGK-managed installation.

### Prepare a new target repository

Create a Git repository for the new project, link it to its existing GitHub
remote and make an initial commit:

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

The updater asks for one approval covering isolated preparation, validation and
checkpoint, conditional direct integration/publication and safe cleanup. It
starts from freshly verified symbolic default T, not your current topic branch.
The preview includes incoming files, predecessor deletions and exact generated
workflow files before target writes. Unexpected output is refused rather than
silently added to the approval. Your checkout remains unchanged; the published default receives the verified
merge. Required-PR or unresolved policy stops without a PR fallback. Do not
rely on a merely prepared installation as integrated.

## Upgrade an existing OSGK installation

Use `upgrade` when OSGK is already installed.

### Normal upgrade

From the installed project root:

In Bash:

`./osgk upgrade`

In Windows PowerShell:

`.\osgk.cmd upgrade`

The updater checks installed managed state at freshly fetched default T.

If it matches the current release, it reports `already-current`. Otherwise, it prepares an isolated upgrade branch and worktree and presents the proposed publication effects.

After the disclosed approval, a valid upgrade is directly integrated and read
back on default without changing your active checkout. Topic-only commits or
managed bytes are not the transformation base.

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

## Start Pi in the project

1. After integrating the Kit, open the intended project/worktree in Paseo and
   start Pi there through the normal supported host route.
2. If Pi asks whether to trust that project folder, review and accept its normal
   trust prompt for the intended folder. Project code loads after trust.
3. The project's bundled extension supplies OSGK's automatic guidance. If Pi
   reports an integration problem or an older OSGK selection, ask the governing
   agent to follow the [integration runbook](pi-integration-agent.md).

After an upgrade, use a fresh or properly reloaded session so the updated
extension can take effect. The governing agent handles integration problems.

## Preview installation or upgrade

Add `--prepare` for isolated local preparation/checkpoint only. It never pushes
or claims integration. The operation still needs approval before target writes;
headless callers use `--publish` only with exact prior approval of the disclosed
sequence (with `--prepare`, publication remains withheld). Without interactive
approval or that explicit grant, the command returns declined without target
mutation. Package/store/runtime preparation retains its separate authority gate.

A target with no remote/default can receive only explicitly disclosed local-only
bootstrap/preparation, never an integrated result. Ambiguous or conflicting
remote/default evidence stops rather than guessing caller HEAD. On uncertain
publication, inspect the reported bound refs and recovery worktree; do not
force, retry blindly or delete recovery evidence. See [Operations](../standards/operations-and-handoffs.md#integrate-approved-work-directly)
for the shared command and cleanup contracts.

## Understand refusals and recovery

**Accepted specs fail the incoming runtime**

`incoming-spec-validation-failed` reports `failingSpecs` with each spec's `id`
and validator `issues`, `installedVersion`, `requiredVersion` and
`remediation.action`. Prepare those accepted specs in a separate governed
change on the target, then rerun the upgrade. The updater never edits specs.
The target's branch, HEAD, files, installed state and selected runtime remain
unchanged; `worktree` and `branch` identify retained upgrade recovery state.

`incoming-spec-validation-unreadable` refuses when the validator cannot launch
or its structured result cannot be trusted. Inspect the incoming runtime and
diagnostic before retrying; it does not certify the specs as valid and preserves
the same target and recovery boundaries.

**Managed collision**

A target already contains an OSGK-managed path. Use `upgrade` for a recognized existing installation rather than overwriting it with `install`.

**Managed drift**

Installed managed content or the managed `AGENTS.md` block differs from the recorded state. Inspect and resolve the exact discrepancy; the updater does not silently overwrite it.

**Unknown predecessor**

Unsupported or malformed installed state requires a qualified manual migration. Do not guess a version.

**Pi version or bundled source mismatch**

Resolve against the exact installed protocol and managed inventory. Do not
install another OSGK package as a workaround. Files alone do not prove loading;
ask the governing agent to follow the [integration runbook](pi-integration-agent.md).

**Extension load failure**

Inspect actual loading, dependencies, project trust and selected extension identity. Do not claim automatic Governance delivery until the relevant checks succeed.

**Ambiguous publication**

Inspect the source/default refs, publication verification and recovery state before any further effect. An uncertain command outcome is not permission to retry blindly.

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

## Retained installation and upgrade workspaces

After verified publication the updater supplies same-operation end-of-use
release for its own preparation branch/worktree to [shared cleanup](../standards/operations-and-handoffs.md#assess-and-clean-integrated-residue).
It reports verified publication separately from retained/failed cleanup. Native
creator evidence is bound to the canonical repository and exact operation;
missing tooling alone never permits deletion. Unavailable installed providers
remain unknown. Your original checkout and the primary checkout stay protected. Historical
candidates need exact current owner release; dirty, occupied, divergent, ambiguous,
dependency/recovery-bearing and Paseo-held state remains. Ordinary OSGK cleanup
does not archive human-managed Paseo workspaces.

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
