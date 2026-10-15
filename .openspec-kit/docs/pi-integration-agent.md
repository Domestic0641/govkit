# Pi integration: agent qualification and legacy transition

Audience: governing agents diagnosing or qualifying one designated Pi-integrated
project. Follow Governance and the receiving workflow first. This is procedure,
not permission to alter host packages/settings/trust/sessions or use credentials.

## Inspect the designated project

Run the installed read-only compatibility preflight with exact project and agent
configuration roots. Record the actual Pi version and declared minimum, source contract
revision, consumer managed integrity or qualified source-development identity,
local entry, legacy selectors and unknown launch inheritance. A greater version
number is numeric eligibility, not proof of loaded/API-compatible integration.
Report absent, below-minimum, malformed/prerelease, conflicting, missing or
incompatible state accurately; retain the existing manual route when needed.

Paseo qualification uses existing workspace metadata/cwd/Git placement and
supported launcher/startup checks. An update does not waive those checks. Do not
invent a universal exact-version pin, version-specific adapter or host crawler.

For the designated roots, run:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs --cwd /absolute/project --agent-dir /absolute/pi-agent --json
```

Use absolute Windows paths on Windows. This read-only check does not load
resources or alter packages, settings, trust or sessions.

## Qualify startup within approved scope

1. Before approved startup, resolve the applicable project trust decision using normal Pi controls and the approved exact folder scope. Project extension code executes with Pi's privileges; do not silently trust a parent directory or change global defaults.
2. Interactive Pi may ask for trust. Noninteractive Pi/Paseo startup needs appropriate previously approved trust or a separately approved supported override. A fresh worktree may need its own qualification even though the entry is tracked.
3. After Kit integration and with required authority, start or reload only the
   intended session. Qualify actual startup, effective OSGK source provenance,
   complete loaded-resource inventory and conflict diagnostics. Where hosting
   RPC cannot expose the complete inventory, qualification may pair it with a
   public native SDK load under demonstrably matched cwd, Pi version, agent
   directory, trust, settings, package availability and explicit extension paths.
   Account for CLI built-ins and any temporary Paseo integration extension.
   Skipped relevant packages or unequal inputs leave qualification inconclusive.
   Preserve the complete inventory and errors before assertions. State
   the two process boundaries and any unresolved instance/legacy-selector
   evidence; one effective tool name cannot prove uniqueness. This is a bounded
   qualification method, not a recurring SDK step for every installation.
   Consequential hook behavior stays unresolved until a separately approved
   faithful check if no-model evidence cannot establish it.
4. Qualify applicable native session/history and Governance source binding. The checkout supplies runtime helpers and policies; selecting an extension path does not prove instruction delivery or revive earlier determinations.

A running session does not automatically replace its loaded extension when project files change. Source or session changes require the existing requalification route, not hot reload assumptions.

Qualify native action/session/history and source binding independently, retaining
fixed provider/model/profile/tool containment. A missing SDK interface or broken
source/session contract stops the relevant operation explicitly. Report
which interface/operation is incompatible and use the existing manual route;
do not add silent provider substitution, weaker containment or automatic downgrade.
Isolated review uses the separate [local reviewer profile](../standards/isolated-agent-profiles.md#local-reviewer-profile), not this Governance extension.

Faithful model-bound behavior still needs separately authorized evidence when
no-model observations cannot establish it. Keep actual versions in evidence.

## One-time legacy transition

### Identify the transition scope

Migrate one expressly named host/Pi configuration identity and participating project set at a time. Inventory only designated projects and applicable Pi configuration locations; do not indiscriminately search private repositories. Preserve unrelated packages, settings, credentials and trust. Use supported Pi diagnostics and package management, not a migration database, automatic host crawler or new version-selection service. An incomplete transition is incomplete even if some project upgrades succeeded.

Do not start a bundled extension beside an active legacy OSGK copy. Do not assume running sessions change loaded code after file updates or that earlier native/source evidence remains applicable. Older Kit versions retain the documented manual Governance route when automatic integration is unavailable; disclose its missing automatic delivery/session continuity.

### Inventory the designated host and projects

Actor: governing agent with authorized diagnostic access; no model/session/package/trust effects.

For one designated project and Pi agent directory, collect bounded structured
output without loading resources:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs --cwd "<project-root>" --agent-dir "<Pi-agent-directory>" --json
```

The result identifies intended source, observed Pi version, applicable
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
3. Inspect designated projects' installed Kit versions/source contracts and source-development exceptions. Identify every known project still relying on the global old extension.
4. Record applicable exact-worktree trust conditions and known active/resumed sessions that may retain old loaded sources, without reading unrelated transcripts or credentials.
5. Classify: unrelated projects that should lose OSGK exposure; bundled-ready projects; projects needing a Kit upgrade; source worktrees needing deduplication; unknown/unsupported configurations needing disposition.

Expected result: exact known selections, dependents and limitations, not a claim of complete machine discovery. If configuration identity, dependent projects or actual source cannot be established, stop cutover and present the missing decision.

### Prepare participating projects

1. Wait for the new Kit release's normal independent review, acceptance and release gates, or use an expressly approved exact reviewed local-candidate route.
2. Install/upgrade each participating project through the [ordinary installation or upgrade procedure](install-or-upgrade.md#install-osgk-in-a-project) and reviewed Git integration, producing managed local entry/source.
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
5. Source worktree: one deliberately selected local source qualified by exact checkout/source/dependencies and host evidence without fabricated consumer installed state; stable-governing/test-source boundary and consumer integrity retained.
6. New worktree: tracked local entry present, explicit trust, no second package clone.
7. Approved resume/reload: no silent incompatible old source/session reuse.

Combine observations when one approved fixture/host journey faithfully covers several claims. No broad model-evaluation matrix is justified. Deterministic fixtures cannot prove live host loading or migration elsewhere. Missing required observation leaves its claim unresolved.

### Recover from an incomplete transition

1. Inspect actual project files/settings, Git state, installed package state, trust and session status before further effects; retain completed verified project upgrades and unrelated work.
2. Do not repeat uncertain package/session operations or automatically reinstall global OSGK. Global restoration can re-expose unrelated repositories.
3. Request new exact authority before restoring a specified former selection, explaining effects on dependent/unrelated projects and verification.
4. Where automatic integration is unavailable, report limitation and the [manual Governance route](install-or-upgrade.md#manual-confirmation-and-recovery) without equivalence or continuity claims.
5. Reenter normal install/upgrade only once its own prerequisites hold. Record unresolved host/project states explicitly rather than call rollback/migration successful.

After successful one-time cutover, future Kit upgrades update ordinary local managed files. They do not repeatedly administer global packages, trust, sessions or host inventory.

## Upgrade from the retired review protocol

Upgrading from a release that shipped `pi-isolated-review-protocol.json` with
the older updater reports `compatible-osgk-protocol-unavailable` once. Rerun
`pi-compatibility-preflight` after the upgrade to get the current result.
