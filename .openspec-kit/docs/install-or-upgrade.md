# Install or upgrade OSGK

This guide explains how to install or upgrade the OpenSpec Governance Kit
(OSGK) in a Git repository and qualify its bundled Pi integration.

The Kit release supplies project workflows, rules and one local Pi extension
entry. There is no second OSGK Git-package installation or extension version
choice. Complete the Kit's required Git integration before trusted startup;
prepared files alone do not prove loading. Older global/local OSGK selections
need the [one-time transition](#migrate-an-older-osgk-selection-once) before
project isolation can be claimed.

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
| OSGK Pi extension | One compatible project-bundled source, with managed integrity and actual loading verified; includes session-history integration |
| Project protocol | Compatible with the extension's declared OSGK protocol |
| Project trust | Approved for the exact project/worktree |
| Paseo | Used for the currently documented Pi-through-Paseo host route; not a universal project installation prerequisite |

**There is no separate Pi Bridge or “native integration” component to install.** The OSGK extension already includes the mechanism for writing OSGK's custom records into Pi's session history. The installation check concerns whether the extension is actually loaded and working on the intended host.

Isolated Stage 1 model execution still requires compatible `openai-codex`
authentication. OSGK supplies no web tools; optional research tooling remains
independently selected. Never put credentials in project files or copy them
between worktrees.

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

Run:

`openspec --version`

This Kit requires the exact version `1.8.0`.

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

The project-specific compatibility check below distinguishes bundled source
preparation from actual loading and identifies limitations; it does not select
another OSGK extension release.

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

Complete this section after the Kit installation or upgrade is integrated into
the intended project. The extension provides [automatic Governance, isolated
Stage 1 and progress guidance](../pi/package/README.md); no separate Pi Bridge
installation is needed.

OSGK includes its Pi extension in the Kit release. For ordinary project use, you do not install a separate OSGK Pi Git package or choose another extension version.

Normal Kit installation or upgrade supplies `.pi/extensions/osgk.ts`, which
loads `.openspec-kit/pi/package/extensions/index.ts` from that same checkout. Different projects can use their own Kit releases. A repository without OSGK does not receive these tools or automatic instructions through another project's local entry. Existing global OSGK selections need the one-time transition below before that isolation can be claimed.

### Check the installed integration

1. From the intended integrated project/worktree, run the installed read-only compatibility preflight:

   ```sh
   node .openspec-kit/bin/pi-compatibility-preflight.mjs
   ```

2. Check the supported Pi version, protocol, managed local entry and extension-source integrity. Prepared files are not proof that a session loaded them.
3. Follow the reported absent/unsupported Pi, drift, legacy-selection conflict or indeterminate condition. Do not install another OSGK Git package as an automatic workaround.

The check changes no packages, trust, settings or sessions. Successful Kit
installation can still leave automatic integration unqualified. Use `--json`
for the same diagnostic result in machine-readable form.

### Trust and verify the intended project

1. Before approved startup, resolve the applicable project trust decision using normal Pi controls and the approved exact folder scope. Project extension code executes with Pi's privileges; do not silently trust a parent directory or change global defaults.
2. Interactive Pi may ask for trust. Noninteractive Pi/Paseo startup needs appropriate previously approved trust or a separately approved supported override. A fresh worktree may need its own qualification even though the entry is tracked.
3. After Kit integration and with required authority, start or reload only the
   intended session. Qualify actual startup, effective OSGK source provenance,
   complete loaded-resource inventory and conflict diagnostics. Where hosting
   RPC cannot expose the complete inventory, qualification may pair it with a
   public native SDK load under demonstrably equivalent configuration. State
   the two process boundaries and any unresolved instance/legacy-selector
   evidence; one effective tool name cannot prove uniqueness. This is a bounded
   qualification method, not a recurring SDK step for every installation.
   Consequential hook behavior stays unresolved until a separately approved
   faithful check if no-model evidence cannot establish it.
4. Qualify applicable native session/history and Governance source binding. The checkout supplies runtime helpers and policies; selecting an extension path does not prove instruction delivery or revive earlier determinations.

A running session does not automatically replace its loaded extension when project files change. Source or session changes require the existing requalification route, not hot reload assumptions.

### Optional web research

OSGK installs and registers no web-search or web-reading tools. For exploration and current external research, we recommend a trusted Pi web-access extension suited to your project. `pi-web-access` is one possible choice, not a requirement; another supported extension/provider may be appropriate.

Web access is optional for ordinary Governance. If material current evidence is required but unavailable, the agent must disclose the gap and use the eligible research/advisory route. Isolated Stage 1 does not automatically inherit project web extensions. Its model/provider authentication remains a separate requirement.

### Migrate an older OSGK selection once

Migrate one expressly named host/Pi configuration identity and participating project set at a time. Inventory only designated projects and applicable Pi configuration locations; do not indiscriminately search private repositories. Preserve unrelated packages, settings, credentials and trust. Use supported Pi diagnostics and package management, not a migration database, automatic host crawler or new version-selection service. An incomplete transition is incomplete even if some project upgrades succeeded.

Do not start a bundled extension beside an active legacy OSGK copy. Do not assume running sessions change loaded code after file updates or that earlier native/source evidence remains applicable. Older Kit versions retain the documented manual Governance route when automatic integration is unavailable; disclose its missing automatic delivery/session continuity.

### Inventory the designated host and projects

Actor: operator or agent with authorized diagnostic access; no model/session/package/trust effects.

For one designated project and Pi agent directory, collect bounded structured
output without loading resources:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs --cwd "<project-root>" --agent-dir "<Pi-agent-directory>" --json
```

The result identifies intended source/protocol, observed Pi version, applicable
settings paths, identifiable legacy package refs/direct resources, conditional
filter dependencies, conventional clone presence and configured-only trust.
It reports unknown aliases, launch inheritance, running sessions and dependents
as limitations, not absent. If an identified clone directory is present, use
read-only Git inspection in that exact designated directory to establish its
actual commit/ref; the declared package ref and directory presence are not
proof of installed bytes. Gather only the participating projects and sessions
named by the owner; do not turn the remaining inventory into a private scan.

1. Identify host, Pi user/configuration identity, Pi and applicable Paseo versions and designated project/worktree roots.
2. Inspect supported package/configuration diagnostics for global OSGK package entries, exact source/ref/clone, direct global extensions and known launch-time `-e` selections. Inspect project `.pi/settings.json` pins, direct paths, filters and autoload state. A package entry suppressed by an effective filter is not automatically an active duplicate, but remains a migration dependency. Classify every project declaration, including `autoload:false` deltas, against its matching global package identity. Without that base Pi 0.84.4 may resolve the declaration as a project package and acquire a missing clone. Record exact removal/replacement before trusted startup following global removal. Distinguish global package selections from independently configured paths and auto-discovered global OSGK extension files: package removal does not remove those selectors. Unknown inheritance or launch state remains unknown.
3. Inspect designated projects' installed Kit versions/protocols and source-development exceptions. Identify every known project still relying on the global old extension.
4. Record applicable exact-worktree trust conditions and known active/resumed sessions that may retain old loaded sources, without reading unrelated transcripts or credentials.
5. Classify: unrelated projects that should lose OSGK exposure; bundled-ready projects; projects needing a Kit upgrade; source worktrees needing deduplication; unknown/unsupported configurations needing disposition.

Expected result: exact known selections, dependents and limitations, not a claim of complete machine discovery. If configuration identity, dependent projects or actual source cannot be established, stop cutover and present the missing decision.

### Prepare participating projects

1. Wait for the new Kit release's normal independent review, acceptance and release gates, or use an expressly approved exact reviewed local-candidate route.
2. Install/upgrade each participating project through the [ordinary installation or upgrade procedure](#install-osgk-in-a-project) and reviewed Git integration, producing managed local entry/source.
3. Refuse user-owned local-entry collisions, including incoming paths absent from old manifests; preserve unrelated `.pi/settings.json` and extension content.
4. Report prepared files separately from safe activation. A competing inherited legacy selection keeps loading qualification outstanding.

Expected result: independently verified project checkpoints, not host cutover. Failure preserves the ordinary install/upgrade residual/recovery facts; do not switch to arbitrary branch/worktree creation.

### Obtain one bounded cutover approval

Before effects, disclose in one approval request:

- Exact global OSGK package entry/source/ref and removal effect; exact local entries/paths/filter deltas to retire with it before restart, preserving other content.
- Exact independently configured global OSGK paths or auto-discovered files requiring approved disablement/removal, their ownership and other-project dependencies, supported configuration/file action, residual dependencies and consequences if the sequence is incomplete. Unresolved ownership or dependency scope blocks completed migration; no automatic filesystem cleanup.
- Designated projects and their resulting Kit versions/source paths; source-development exceptions; every known old dependent and its agreed disposition.
- Sessions to quiesce/stop/reload/restart and potential interruption; unresolved exact-worktree trust and exact trust scope.
- Projects temporarily losing automatic integration; expected resulting single selections.
- Verification observations, resource/model/network/package/credential effects, limits, cleanup and recovery.

One exact approval may cover the disclosed routine sequence for that host. Silence, planning approval, a successful Kit upgrade or package access grants none of these effects. If removing a global entry would break an unconverted project, preserve exact incomplete state and request informed disposition rather than silently keep duplicates or remove it.

### Carry out the approved cutover

1. Finish agreed project installations/upgrades before global removal.
2. Quiesce approved sessions before changing their extension environment.
3. Remove or deliberately replace approved legacy project pins/direct paths and filter-only package deltas that would become project package selections without their global base. Reconcile source development to one qualified local entry; preserve unrelated settings.
4. After accounting for dependents and obtaining exact removal authority, use
   supported Pi management for the identified global OSGK package. For the
   canonical legacy Git identity, the command is:

   ```sh
   pi remove git:github.com/Domestic0641/openspec-governance-kit
   ```

   Do not guess this command for an unidentified source/ref. Removal may affect
   other projects and does not remove independently configured extension paths.
   Do not restart affected sessions between dependent configuration changes.
5. Separately disposition identified global OSGK files/configured paths and known launch selections through only their exact approved supported configuration/file actions. Establish ownership/dependencies first and preserve unrelated extensions/files. Package removal does not remove these selectors; unresolved ownership or dependencies keep migration incomplete.
6. Confirm each participating project has one intended bundled entry and no known active competing OSGK selection. Unknown effective selection stays indeterminate.
7. Resolve only approved exact-worktree trust through normal controls, never broaden parent trust/global defaults silently.
8. Restart/reload only approved sessions and requalify actual loaded source plus native session/source binding; do not silently reuse old evidence.
9. Inspect the designated unrelated repository for absence of OSGK registration/automatic injection/missing-Kit failure.
10. Record actual configuration/package/Git/session outcomes, residual dependencies, partial effects and unsupported cases.

The sequence is not globally atomic. Any uncertain operation requires inspection before further action; do not blindly retry or automatically compensate.

### Verify the observed transition

Observe and preserve actual startup and effective OSGK source provenance,
complete loaded-resource inventory, identity/cardinality, conflict diagnostics,
version, trust and effective selection for the cases below. Where hosting RPC
cannot enumerate resources, pair actual host provenance with a public native
SDK load only under qualified equivalent configuration. Identify direct versus
cross-process evidence and retain unresolved instance, selector, skipped-package
or unequal-input limits; the matched SDK array is not direct host introspection.
Do not require this SDK method on every ordinary installation. A single visible tool name is corroboration only: Pi can retain conflicting loaded instances behind one effective tool entry. Existing sessions remain unqualified until their approved restart/reload and source/session checks. If no-model diagnostics cannot establish consequential hook behavior, retain the limitation until a separately approved smallest faithful model-bound check; add no permanent census or instrumentation.

Verify:

1. Fresh bundled project: own source, no separate OSGK Git package, no OSGK web tools.
2. Two Kit versions on one host: respective source paths without substitution.
3. Designated unrelated repository: no OSGK tools/automatic instructions from this integration.
4. Existing migration: qualified dependents, identified old selection removed, one new effective source.
5. Source worktree: one deliberately selected local source qualified by exact checkout/protocol/dependencies and host evidence without fabricated consumer installed state; stable-governing/test-source boundary and consumer integrity retained.
6. New worktree: tracked local entry present, explicit trust, no second package clone.
7. Approved resume/reload: no silent incompatible old source/session reuse.

Combine observations when one approved fixture/host journey faithfully covers several claims. No broad model-evaluation matrix is justified. Deterministic fixtures cannot prove live host loading or migration elsewhere. Missing required observation leaves its claim unresolved.

### Recover from an incomplete transition

1. Inspect actual project files/settings, Git state, installed package state, trust and session status before further effects; retain completed verified project upgrades and unrelated work.
2. Do not repeat uncertain package/session operations or automatically reinstall global OSGK. Global restoration can re-expose unrelated repositories.
3. Request new exact authority before restoring a specified former selection, explaining effects on dependent/unrelated projects and verification.
4. Where automatic integration is unavailable, report limitation and the [manual Governance route](#manual-confirmation-and-recovery) without equivalence or continuity claims.
5. Reenter normal install/upgrade only once its own prerequisites hold. Record unresolved host/project states explicitly rather than call rollback/migration successful.

After successful one-time cutover, future Kit upgrades update ordinary local managed files. They do not repeatedly administer global packages, trust, sessions or host inventory.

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

**Pi version or bundled source mismatch**

Resolve against the exact installed protocol and managed inventory. Do not
install another OSGK package as a workaround. Files alone do not prove loading;
legacy conflicts follow the controlled transition above.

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

## Retained installation and upgrade workspaces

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
