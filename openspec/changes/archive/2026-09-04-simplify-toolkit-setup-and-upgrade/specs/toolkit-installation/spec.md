## ADDED Requirements

### Requirement: One release-bundled updater performs supported installation
OSGK SHALL provide one cross-platform updater in the exact selected GitHub Release bundle and platform-native Bash and PowerShell entry points with equivalent options, disclosures, results, and recovery. An external install or recovery invocation SHALL use GitHub CLI to acquire and verify that bundle into owned temporary storage, then invoke the same updater used by installed repositories. The updater SHALL support an absent target and an existing eligible Git repository without requiring a source checkout, copied release-object traversal, another platform's shell, a package registry, or execution of unverified network bytes. Before the first stable publication, the same entry points SHALL accept an exact reviewed local candidate bundle plus its canonical repository, proposed tag, source commit, bundle digest, and internal manifest digest for Human Acceptance. They SHALL verify the complete tuple and archive containment before target inspection, label it unpublished, and perform no fallback to published acquisition after a candidate mismatch.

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
Successful installation SHALL write one small versioned state manifest that records the installed release identity, compatibility revision, and the complete current inventory of OSGK-owned regular files with repository-relative path, materially relevant mode, and content digest, plus the digest of the single marked OSGK block in project-owned `AGENTS.md`. Generated `openspec-*` integration and project-owned OpenSpec configuration SHALL NOT become OSGK-managed merely because installation invokes upstream generation. The manifest SHALL NOT record checkpoint ancestry, transaction history, private roots or refs, duplicate plan payloads, tombstones when old-versus-incoming inventories establish removal, or a generalized lifecycle database.

#### Scenario: Installation records a complete current inventory
- **WHEN** installation succeeds and its exact changed paths are committed
- **THEN** the state manifest describes every current OSGK-owned file and the managed `AGENTS.md` block needed for later current-state recognition

#### Scenario: A generated upstream surface is changed later
- **WHEN** project-owned generated `openspec-*` content changes independently after installation
- **THEN** that change does not by itself constitute OSGK-managed drift

### Requirement: Existing-project installation is isolated from active work
Installation into an existing Git repository SHALL bind one exact committed base and prepare changes on a new collision-free branch in an isolated worktree. Unrelated uncommitted work in the active checkout, including edits confined to project-owned `AGENTS.md` prefix/suffix content, SHALL remain untouched and SHALL NOT require blanket cleanliness. Dirty OSGK-owned paths, changed managed-block bytes or markers, an unsafe repository, an unavailable committed base, or an overlapping branch/worktree/ref SHALL stop before preparation. An absent target MAY be initialized and committed directly because no active checkout exists.

#### Scenario: Existing checkout has unrelated work
- **WHEN** the active checkout has uncommitted changes outside OSGK-owned paths and a safe committed base is available
- **THEN** installation prepares against that base in an isolated worktree and leaves the active checkout, index, branch, and files unchanged

#### Scenario: Existing checkout has managed-path work
- **WHEN** an OSGK-owned path or the marked managed block has an uncommitted change in the active checkout
- **THEN** installation stops and identifies the overlapping managed path without reading or altering unrelated content

### Requirement: OpenSpec setup remains one narrow project-owned integration
The updater SHALL invoke the admitted exact OpenSpec runtime to establish selected upstream integration during installation. During upgrade it SHALL invoke update only when declared incoming tool/profile/OpenSpec integration inputs differ from installed inputs; otherwise it SHALL preserve project-owned generated content and perform only the cheapest applicable compatibility validation. It SHALL keep upstream-generated workflows and project configuration project-owned, validate the expected generated shape when generation runs, and fail before commit when a required narrow integration cannot complete. General release acquisition, managed-state recognition, or file transformation SHALL NOT depend on OpenSpec executable discovery.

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

## REMOVED Requirements

### Requirement: Installation begins with an exact trusted source and read-only target assessment
**Reason**: A verified release bundle replaces direct or bounded source repositories and source-history qualification.
**Migration**: Use the release-bundled updater and current managed-state manifest.

### Requirement: One versioned classifier contract authorizes clean installation
**Reason**: Installation eligibility no longer shares a broad classifier with historical upgrade recognition.
**Migration**: Use the bounded absent-target or existing-repository installation checks in the updater.

### Requirement: Canonical plans bind execution without committing private identity
**Reason**: Git branch isolation and exact current/release manifests replace duplicate private/public plan payloads and replay digests.
**Migration**: Bind the exact base, release, deterministic diff, and branch/commit result.

### Requirement: Apply requires exact approval and unchanged clean state
**Reason**: Preparation is isolated and may proceed with unrelated active-checkout work; approval moves to the one remote-effect boundary.
**Migration**: Refuse only unsafe or managed-path overlap, then request confirmation before push and pull-request creation.

### Requirement: Preservation proof is exact, bounded, and privacy-safe
**Reason**: The old proof is coupled to active-checkout mutation and redundant transaction observations.
**Migration**: Verify the isolated base, exact managed diff, active-checkout noninterference, and final commit.

### Requirement: Source and target checkpoints form one recoverable linked proof
**Reason**: Immutable release identity plus an ordinary target branch/commit/PR provides the needed link and recovery.
**Migration**: Record release identity in state and the proposed upgrade commit and PR in the operation result.

### Requirement: One bootstrap utility coordinates source, route, approval, and completion
**Reason**: The bootstrap's source qualification and orchestration responsibilities are replaced by one release-bundled updater.
**Migration**: Use the short GitHub Release acquisition command or installed launcher.

### Requirement: Command-first setup selects a supported source release
**Reason**: Supported setup selects a published immutable GitHub Release rather than a source checkout or tag-only source state.
**Migration**: Select and verify the exact release and its single updater bundle.

### Requirement: Source-free setup preserves incoming-installer authority
**Reason**: The same authority is now expressed directly by the verified release-bundled updater.
**Migration**: Invoke only the updater contained in the selected verified bundle.

### Requirement: Source-free bootstrap preserves exact target disclosure
**Reason**: Target binding and disclosure are owned by the updater rather than duplicated in platform bootstrap scripts.
**Migration**: Pass the explicit target to the updater and validate its lease there.

### Requirement: Installation uses the namespace payload and supported generated integration
**Reason**: Its ownership boundary remains but its source-commit derivation, contained canary, and unconditional generated-integration mechanics are replaced by the verified release bundle and conditional narrow adapter.
**Migration**: Generate the bundle from the namespace boundary, install only its verified OSGK files, and run OpenSpec only under the replacement integration requirement.

### Requirement: Successful installed state is public, minimal, and written last
**Reason**: The old state requirement mandates checkpoint, plan, source/tree, generated workflow, topology, runtime, and timestamp fields that are not current authorization facts.
**Migration**: Write the replacement current-state manifest last with only release, compatibility/integration revision, managed destinations, digests, relevant modes, and managed-block identity.

### Requirement: Real Finance installation proves the installed governance flow
**Reason**: A named external repository and recurring human walkthrough are not part of the proportional reusable installation contract.
**Migration**: Use focused contracts, the retained Linux and native Windows journeys, and separately authorized post-review human acceptance.

### Requirement: Command-first quickstart routes each target state honestly
**Reason**: Its source-checkout commands and old target routes conflict with the unified release-bundle installer and PR-first updater.
**Migration**: Document absent-target, existing-repository, installed upgrade, and missing-launcher recovery through the one updater.

### Requirement: Clean installation accepts one qualified tracked root instruction file
**Reason**: The partial-ownership outcome remains, but its assessment blob, active-target apply, plan hash, and checkpoint mechanics are superseded by isolated deterministic preparation.
**Migration**: Use the replacement managed-block installation requirement above.

### Requirement: Toolkit Sync detects but never manages the global Pi plugin
**Reason**: User-scoped non-management remains, but Toolkit Sync and its projection mechanics are retired.
**Migration**: Use the distribution contract's separately installed narrow Pi plugin requirement and keep global package effects outside the updater.
