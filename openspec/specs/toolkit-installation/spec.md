# toolkit-installation Specification

## Purpose
Define a safe, approval-bound way to install one exact Governance Kit release and its supported OpenSpec integration into a demonstrably clean Git project.

## Requirements

### Requirement: Runtime admission uses the accepted exact global prerequisite
Except for authorized isolated first-root initialization, before any governed OpenSpec mutation, installation SHALL invoke complete package-aware preflight using the verified incoming release's exact runtime contract. Shared-runtime selection SHALL use its qualified user-scoped generation, not the operator's checkout, installed pin or global fallback. Missing, inconsistent or incompatible state SHALL stop with every known path, package/version, generation, failed-contract and rerun fact.

#### Scenario: Blank target establishes its first root before full admission
- **WHEN** the exact incoming package is qualified and separately authorized installation encounters a genuinely blank OpenSpec target
- **THEN** only root structure/configuration is initialized in the inactive worktree before full admission, complete preflight against that root precedes selected-tool generation, and successful final admission is required before success state or a preparation commit

#### Scenario: Exact global prerequisite is already available
- **WHEN** the runtime selected by the applicable incoming contract is exact and every required contract passes
- **THEN** installation records the accepted preflight result and continues through its remaining authority and safety gates without package mutation

#### Scenario: Global prerequisite needs external administration
- **WHEN** preflight reports a missing or incompatible runtime
- **THEN** the workflow reports the exact applicable preparation/recovery instruction and known facts and returns control without package, network, or user-global mutation

#### Scenario: External package installation does not prove admission
- **WHEN** the owner later retries after separately preparing the prerequisite selected by the applicable contract
- **THEN** the workflow runs a fresh preflight and continues only if path, version, Doctor health, schema, templates, and required contracts pass

### Requirement: One release-bundled updater performs supported installation
OSGK SHALL provide one cross-platform updater in the exact selected GitHub
Release bundle and platform-native Bash and PowerShell entry points with
equivalent options, disclosures, results, and recovery. An external install or
recovery invocation SHALL use GitHub CLI to acquire and verify that bundle
into owned temporary storage, then invoke the same updater used by installed
repositories.

#### Scenario: Reviewed local candidate is accepted before publication
- **WHEN** an authorized owner supplies the exact reviewed repository, tag, source, bundle digest, manifest digest, and candidate archive through the documented Bash or PowerShell acceptance entry point
- **THEN** installation performs the ordinary target disclosure, isolation, transformation, validation, and local branch result without selecting or claiming a published release

#### Scenario: Owner installs without a launcher or source checkout
- **WHEN** an authenticated owner invokes the documented short install command with an absent path or eligible existing Git repository
- **THEN** the command freezes and verifies one exact release bundle, displays the release and target, and hands installation to that bundle's updater

#### Scenario: Release bundle cannot be verified
- **WHEN** release selection, immutability, attestation, asset identity, download, containment, or compatibility cannot be established
- **THEN** installation stops before target mutation with an actionable secret-safe result

### Requirement: Installed state records only current managed authority
Successful installation SHALL write one small versioned state manifest that
records the installed release identity, compatibility revision, and the
complete current inventory of OSGK-owned regular files with
repository-relative path, materially relevant mode, and content digest, plus
the digest of the single marked OSGK block in project-owned `AGENTS.md`.

#### Scenario: Installation records a complete current inventory
- **WHEN** installation succeeds and its exact changed paths are committed
- **THEN** the state manifest describes every current OSGK-owned file and the managed `AGENTS.md` block needed for later current-state recognition

#### Scenario: A generated upstream surface is changed later
- **WHEN** project-owned generated `openspec-*` content changes independently after installation
- **THEN** that change does not by itself constitute OSGK-managed drift

### Requirement: Existing-project installation is isolated from active work
Installation into an existing Git repository SHALL bind the freshly verified default-branch
base and prepare changes on a new collision-free branch in an isolated
worktree. Unrelated uncommitted work in the active checkout, including edits
confined to project-owned `AGENTS.md` prefix/suffix content, SHALL remain
untouched and SHALL NOT require blanket cleanliness.

#### Scenario: Existing checkout has unrelated work
- **WHEN** the active checkout has uncommitted changes outside OSGK-owned paths and a safe verified default base is available
- **THEN** installation prepares against that base in an isolated worktree and leaves the active checkout, index, branch, and files unchanged

#### Scenario: Existing checkout has managed-path work
- **WHEN** an OSGK-owned path or the marked managed block has an uncommitted change in the active checkout
- **THEN** installation stops and identifies the overlapping managed path without reading or altering unrelated content

### Requirement: OpenSpec setup remains one narrow project-owned integration
The updater SHALL invoke the admitted exact OpenSpec runtime to establish
selected upstream integration during installation. During upgrade it SHALL
invoke update only when declared incoming tool/profile/OpenSpec integration
inputs differ from installed inputs; otherwise it SHALL preserve project-owned
generated content and perform only the cheapest applicable compatibility
validation.

#### Scenario: Upstream integration succeeds
- **WHEN** the exact admitted OpenSpec runtime generates the expected project-owned integration in the isolated worktree
- **THEN** installation includes that disclosed generated diff and validates it without adding the generated paths to OSGK managed state

#### Scenario: Upstream integration is unavailable
- **WHEN** the exact runtime cannot be admitted or generation fails
- **THEN** installation creates no successful commit and reports the isolated prepared state or safe cleanup result

### Requirement: Managed-block installation preserves project instructions
For an absent regular root `AGENTS.md`, installation SHALL create the canonical managed block. For a tracked regular root `AGENTS.md` without OSGK markers, installation SHALL preserve every project-owned byte and add exactly one canonical block. Existing, duplicate, malformed, or ambiguous markers; links; unsupported file types; and collisions outside this one partial-ownership operation SHALL stop before preparation.

#### Scenario: Existing project instructions receive the block
- **WHEN** an eligible existing repository tracks a regular root `AGENTS.md` with project-owned content and no OSGK marker
- **THEN** isolated installation preserves that content byte-for-byte and adds exactly one canonical managed block

#### Scenario: Existing marker structure is unsafe
- **WHEN** the root file contains existing, duplicate, malformed, or ambiguous OSGK markers without valid recognized state
- **THEN** installation refuses the partial-ownership operation without altering the active checkout

### Requirement: Installation supplies bundled Pi integration and truthful readiness
Canonical installation guidance and the release-bundled updater SHALL supply
the Kit-managed project-local Pi entry and extension through ordinary
installation and current-state inventory. Installation SHALL preserve
unrelated `.pi/settings.json` and extension content and SHALL refuse an
unowned occupied incoming entry path without adoption or overwrite.

#### Scenario: Pi is available after installation
- **WHEN** Kit installation succeeds and compatible Pi is available
- **THEN** the result reports bundled source readiness and outstanding loading or migration qualification rather than an OSGK Git-package install command

#### Scenario: Pi is unavailable after installation
- **WHEN** Kit installation succeeds and Pi is unavailable
- **THEN** Kit installation remains successful and reports the optional automatic integration limitation

#### Scenario: Incoming entry collides with project content
- **WHEN** unrelated content occupies the proposed managed local entry
- **THEN** preparation refuses with the exact path and does not overwrite or adopt it

#### Scenario: The project has unrelated Pi settings
- **WHEN** normal installation places its local discovery entry
- **THEN** unrelated settings and resources remain unchanged

#### Scenario: Legacy selection needs transition
- **WHEN** an identifiable legacy OSGK selection conflicts with bundled loading
- **THEN** the result identifies the conflict and bounded transition route while performing no host cutover

### Requirement: Runtime preparation is reported and approved separately without package mutation
The updater SHALL report an explicit preparation/recovery operation when
needed, then return without invoking npm or changing package, registry, cache,
credential/proxy, global PATH or host extension state. Runtime preparation
requires separate owner approval; package-manager success SHALL NOT substitute
for fresh complete admission.

#### Scenario: Global prerequisite needs external administration
- **WHEN** preflight reports a missing or incompatible runtime
- **THEN** the workflow reports the exact applicable preparation/recovery instruction and known facts and returns control without package, network, or user-global mutation

#### Scenario: External package installation does not prove admission
- **WHEN** the owner later retries after separately preparing the prerequisite selected by the applicable contract
- **THEN** the workflow runs a fresh preflight and continues only if path, version, Doctor health, schema, templates, and required contracts pass

### Requirement: Blank and older targets receive verified incoming preparation guidance
For blank or older targets, the verified incoming bundle SHALL provide
executable preparation guidance to its own preparer before new target commands
exist, using verified incoming metadata without target/global mutation.

#### Scenario: Global prerequisite needs external administration
- **WHEN** preflight reports a missing or incompatible runtime
- **THEN** the workflow reports the exact applicable preparation/recovery instruction and known facts and returns control without package, network, or user-global mutation

### Requirement: Installed runtime support stays narrow while older kits keep their global route
A narrow shared guard and runtime source/metadata are permitted, but no installed dependency tree, application dependency, self-update, generated-command rewrite or machine-wide default store SHALL be included. Older kits MAY retain their separately administered global 1.8.0 route; the legacy scenario names under “Runtime admission uses the accepted exact global prerequisite” remain for compatibility.

#### Scenario: Runtime support is packaged
- **WHEN** installation includes runtime support for the incoming release
- **THEN** it includes only a narrow shared guard and runtime source or metadata, and no installed dependency tree, application dependency, self-update, generated-command rewrite, or machine-wide default store

#### Scenario: Exact global prerequisite is already available
- **WHEN** the runtime selected by the applicable incoming contract is exact and every required contract passes
- **THEN** installation records the accepted preflight result and continues through its remaining authority and safety gates without package mutation

### Requirement: Blank OpenSpec targets may receive authorized root-only initialization
Only for a genuinely blank OpenSpec target, installation MAY perform
separately authorized upstream root-only initialization in its owned inactive
worktree after verifying incoming source and qualifying the exact prepared
package. This prerequisite SHALL create only initial root
structure/configuration, not tool workflows or a change. Ambiguous, partial,
pointer-backed and existing unhealthy roots SHALL refuse rather than use this
exception.

#### Scenario: Blank target establishes its first root before full admission
- **WHEN** the exact incoming package is qualified and separately authorized installation encounters a genuinely blank OpenSpec target
- **THEN** only root structure/configuration is initialized in the inactive worktree before full admission, complete preflight against that root precedes selected-tool generation, and successful final admission is required before success state or a preparation commit

### Requirement: First-root initialization is followed by fresh complete admission
After first-root initialization, installation SHALL require fresh complete
incoming-package bootstrap preflight against that actual isolated root before
selected-tool generation, and successful final admission before
installed-state success or a preparation commit. Failures SHALL retain exact
isolated residue without active-checkout or global mutation.

#### Scenario: Blank target establishes its first root before full admission
- **WHEN** the exact incoming package is qualified and separately authorized installation encounters a genuinely blank OpenSpec target
- **THEN** only root structure/configuration is initialized in the inactive worktree before full admission, complete preflight against that root precedes selected-tool generation, and successful final admission is required before success state or a preparation commit

### Requirement: Existing targets require complete admission and the first-root exception stays narrow
Existing initialized targets SHALL require complete incoming-package admission
before public update/generation. The first-root initialization exception SHALL
NOT add an ordinary preflight mode or reclassify failed Doctor health as
healthy.

#### Scenario: External package installation does not prove admission
- **WHEN** the owner later retries after separately preparing the prerequisite selected by the applicable contract
- **THEN** the workflow runs a fresh preflight and continues only if path, version, Doctor health, schema, templates, and required contracts pass

### Requirement: The updater supports absent and existing targets without unverified sources
The updater SHALL support an absent target and an existing eligible Git
repository without requiring a source checkout, copied release-object
traversal, another platform's shell, a package registry, or execution of
unverified network bytes.

#### Scenario: Owner installs without a launcher or source checkout
- **WHEN** an authenticated owner invokes the documented short install command with an absent path or eligible existing Git repository
- **THEN** the command freezes and verifies one exact release bundle, displays the release and target, and hands installation to that bundle's updater

### Requirement: Pre-publication local candidate bundles are verified as a complete tuple
Before the first stable publication, the same entry points SHALL accept an
exact reviewed local candidate bundle plus its canonical repository, proposed
tag, source commit, bundle digest, and internal manifest digest for Human
Acceptance. They SHALL verify the complete tuple and archive containment
before target inspection, label it unpublished, and perform no fallback to
published acquisition after a candidate mismatch.

#### Scenario: Reviewed local candidate is accepted before publication
- **WHEN** an authorized owner supplies the exact reviewed repository, tag, source, bundle digest, manifest digest, and candidate archive through the documented Bash or PowerShell acceptance entry point
- **THEN** installation performs the ordinary target disclosure, isolation, transformation, validation, and local branch result without selecting or claiming a published release

### Requirement: Installed state excludes generated integration and history
Generated `openspec-*` integration and project-owned OpenSpec configuration
SHALL NOT become OSGK-managed merely because installation invokes upstream
generation. The manifest SHALL NOT record checkpoint ancestry, transaction
history, private roots or refs, duplicate plan payloads, tombstones when
old-versus-incoming inventories establish removal, or a generalized lifecycle
database.

#### Scenario: A generated upstream surface is changed later
- **WHEN** project-owned generated `openspec-*` content changes independently after installation
- **THEN** that change does not by itself constitute OSGK-managed drift

### Requirement: Managed-path conflicts stop installation while absent targets may commit directly
Dirty OSGK-owned paths, changed managed-block bytes or markers, an unsafe
repository, an unavailable committed base, or an overlapping
branch/worktree/ref SHALL stop before preparation. An absent target MAY be
initialized and committed directly because no active checkout exists.

#### Scenario: Existing checkout has managed-path work
- **WHEN** an OSGK-owned path or the marked managed block has an uncommitted change in the active checkout
- **THEN** installation stops and identifies the overlapping managed path without reading or altering unrelated content

### Requirement: Upstream integration stays project-owned and failures stop before commit
The updater SHALL keep upstream-generated workflows and project configuration
project-owned, validate the expected generated shape when generation runs, and
fail before commit when a required narrow integration cannot complete. General
release acquisition, managed-state recognition, or file transformation SHALL
NOT depend on OpenSpec executable discovery.

#### Scenario: Upstream integration succeeds
- **WHEN** the exact admitted OpenSpec runtime generates the expected project-owned integration in the isolated worktree
- **THEN** installation includes that disclosed generated diff and validates it without adding the generated paths to OSGK managed state

#### Scenario: Upstream integration is unavailable
- **WHEN** the exact runtime cannot be admitted or generation fails
- **THEN** installation creates no successful commit and reports the isolated prepared state or safe cleanup result

### Requirement: Post-installation Pi readiness is reported without claiming loading
After success the incoming read-only compatibility check SHALL report Pi
absence/unsupported version, managed source/entry readiness, identifiable
legacy conflicts, or indeterminate state without claiming actual loading from
file inspection.

#### Scenario: Pi is available after installation
- **WHEN** Kit installation succeeds and compatible Pi is available
- **THEN** the result reports bundled source readiness and outstanding loading or migration qualification rather than an OSGK Git-package install command

#### Scenario: Legacy selection needs transition
- **WHEN** an identifiable legacy OSGK selection conflicts with bundled loading
- **THEN** the result identifies the conflict and bounded transition route while performing no host cutover

### Requirement: Pi setup guidance has one human journey and one diagnostic runbook
The normal human setup guide SHALL describe the complete Pi-integrated
journey, including Pi at or above the declared minimum, optional
project-selected web research and the ordinary trust/startup actions. Agent
diagnostics and legacy transition/recovery SHALL have one dedicated
distributed canonical runbook.

#### Scenario: Owner sets up Pi integration
- **WHEN** an owner or agent needs Pi setup or recovery guidance
- **THEN** the normal human setup guide describes the complete Pi-integrated journey and agent diagnostics and legacy transition or recovery use the one distributed canonical runbook

### Requirement: Kit installation success is independent of Pi and authorizes no host changes
A successful Kit file installation SHALL remain independent of Pi availability
and SHALL NOT establish completed automatic setup or authorize package, trust,
credential, session or global configuration changes.

#### Scenario: Pi is unavailable after installation
- **WHEN** Kit installation succeeds and Pi is unavailable
- **THEN** Kit installation remains successful and reports the optional automatic integration limitation

### Requirement: Upgrade refuses targets whose specs fail the incoming runtime
When the incoming kit requires a different OpenSpec version than the installed kit, the updater SHALL strictly validate the target's accepted specifications with the incoming runtime in its isolated upgrade worktree before writing incoming files. It SHALL refuse on failure, report the failing specifications and required preparation, preserve the target checkout, and SHALL NOT edit target specifications.

#### Scenario: Target specs pass the incoming validator
- **WHEN** an upgrade changes the required OpenSpec version and the target's accepted specs pass strict validation under the incoming runtime
- **THEN** the upgrade continues through its remaining authority and safety gates

#### Scenario: Target specs fail the incoming validator
- **WHEN** an upgrade changes the required OpenSpec version and any accepted spec fails strict validation under the incoming runtime
- **THEN** the updater refuses, names each failing spec with its validator issues and the needed preparation, leaves the target checkout's branch, HEAD, files, installed kit state and selected runtime unchanged, does not edit target specifications, and reports any retained isolated upgrade worktree and branch

#### Scenario: Required version is unchanged
- **WHEN** the incoming kit requires the same OpenSpec version as the installed kit
- **THEN** this guard adds no validation step

#### Scenario: Incoming validation cannot be read
- **WHEN** the incoming validator cannot launch or returns unreadable output
- **THEN** the upgrade refuses fail-closed without treating the specs as valid, leaves the target checkout's branch, HEAD, files, installed kit state and selected runtime unchanged, does not edit target specifications, and reports any retained isolated upgrade worktree and branch

### Requirement: Installation preparation uses the verified default tip
Installation SHALL resolve one canonical repository/remote and its current symbolic default, fetch and verify its exact tip, and prepare from that tip in a collision-free isolated worktree. The caller branch SHALL NOT supply the base or integration target. Missing or ambiguous default evidence SHALL stop the integrated route without guessing or changing the caller checkout.

#### Scenario: Caller is on a topic
- **WHEN** the owner starts installation from a topic branch with unrelated committed or uncommitted work
- **THEN** preparation uses verified default history and leaves caller HEAD, branch, index and files unchanged

#### Scenario: Managed recognition uses default
- **WHEN** default and caller topic differ in managed state
- **THEN** recognition, already-current decision and transformation use the default tree while caller overlap remains a separate safety check

#### Scenario: Default cannot be qualified
- **WHEN** no unambiguous remote/default tip is available
- **THEN** the integrated route stops with the prerequisite; an explicitly requested absent-target local bootstrap or local preparation does not claim integration

#### Scenario: Preparation fails
- **WHEN** transformation, runtime admission, generated integration, validation, staging or commit verification fails
- **THEN** no integration or remote publication occurs and exact isolated residual state is reported

### Requirement: Installation integrates with one disclosed approval
Normal installation SHALL disclose the exact release, target, paths and conditional write/checkpoint/integration/push/cleanup sequence before mutation. One explicit approval SHALL cover that unchanged sequence. After validated preparation it SHALL use osgk integrate, not create or merge a PR. Prepare-only SHALL retain its local-only boundary.

#### Scenario: Owner approves sequence
- **WHEN** the owner explicitly approves the unchanged disclosed installation sequence and all guards pass
- **THEN** the prepared checkpoint is directly integrated, read back and followed by shared cleanup with no separate PR approval

#### Scenario: Owner declines
- **WHEN** the owner declines, supplies blank input or lacks required effect authority
- **THEN** no unapproved preparation or remote effect occurs and any already-authorized local preparation is reported accurately

#### Scenario: Policy refuses direct integration
- **WHEN** policy is not direct-eligible
- **THEN** the result stops with retained state and no PR fallback, settings change or bypass

#### Scenario: Remote outcome is ambiguous
- **WHEN** publication may have occurred but its result is uncertain
- **THEN** the exact remote ref is read back without force, compensating deletion or blind retry

### Requirement: Installation cleanup reports the verified terminal result
After verified integration, installation SHALL invoke the shared branch-cleanup command for its exact branch. Cleanup SHALL preserve unsafe, uncertain, occupied, Paseo-held, dependency-bearing or recovery-bearing state. It SHALL distinguish verified integration from cleanup completion; a cleanup failure SHALL not undo publication or block unrelated work.

#### Scenario: Integrated residue is eligible
- **WHEN** the exact preparation tip is contained in qualified integration and every cleanup guard passes
- **THEN** its eligible plain worktree and local/authorized remote branch are removed and absence verified idempotently

#### Scenario: Unsafe or uncertain residue remains
- **WHEN** integration is unproved or state is unique, dirty, moved, divergent, occupied or otherwise unsafe
- **THEN** the result retains affected state with a reason and does not infer integration from a closed PR

#### Scenario: Cleanup partly fails
- **WHEN** verified integration is followed by a cleanup error
- **THEN** the result identifies removed and retained state without rollback or claiming residue-free success

### Requirement: Caller binds assessed default and cleanup release evidence
Installation SHALL pass the verified preparation/default tip as expected-default to integration and supply current creator end-of-use evidence for its temporary cleanup candidates. Drift SHALL stop for caller requalification; absent release or contradictory observations SHALL retain state.

#### Scenario: Caller supplies exact integration and cleanup inputs
- **WHEN** validated installation preparation is ready for integration
- **THEN** the caller supplies its assessed default and current exact release evidence, and does not turn changed or unknown facts into approval

### Requirement: Consumers preserve corrected release and approval inputs
Consumers SHALL use canonical repository/common-directory release identity across worktrees, qualify native creator/owner evidence under the shared absence rule, and preserve caller/primary protection. Unknown provider facts SHALL retain state. Updater publication SHALL use an independently frozen disclosed set including predecessor deletions and exact generated outputs, not actual output as its own approval.

#### Scenario: Caller supplies corrected shared inputs
- **WHEN** the approved consumer reaches integration or cleanup
- **THEN** it supplies the bound independent scope and release inputs, or retains/stops on unmet qualification without a broader effect
