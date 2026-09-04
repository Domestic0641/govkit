## ADDED Requirements

### Requirement: Routine upgrade recognizes current managed state without history reconstruction
Upgrade SHALL bind the target's exact committed base and compare only the complete OSGK-owned file inventory and marked `AGENTS.md` block against the installed or selected compatibility manifest. Unchanged managed bytes SHALL remain recognized after rebase, squash, cherry-pick, or unrelated history rewrite. Routine recognition SHALL NOT locate an installation checkpoint, walk historical ancestry, acquire predecessor objects, replay provenance, inspect unrelated product content, or require unrelated active-checkout cleanliness.

#### Scenario: Current managed state matches after history rewrite
- **WHEN** every OSGK-owned file and the managed block match the applicable manifest at the exact committed base despite rewritten project history
- **THEN** upgrade recognizes the installation without historical inspection

#### Scenario: One managed surface drifts
- **WHEN** a managed file type, mode where relevant, digest, path inventory, or managed block differs from its manifest
- **THEN** upgrade reports the exact managed drift and stops before creating or changing an upgrade branch

#### Scenario: Only unrelated active work exists
- **WHEN** the active checkout contains uncommitted project-owned changes outside managed paths
- **THEN** recognition uses the exact committed base and continues without reading, copying, or changing that work

### Requirement: Upgrade is one deterministic managed-state transformation
For a recognized installed manifest and exact verified incoming release, upgrade SHALL compute the proposed state from the old and incoming managed inventories: remove formerly managed paths absent from the incoming inventory, install incoming managed bytes and relevant modes, replace only the marked OSGK block in `AGENTS.md`, invoke the narrow OpenSpec integration only when declared integration inputs changed, and write the new state manifest. Equal inputs SHALL produce equal managed output and path operations. The transformation SHALL NOT perform arbitrary three-way project merges, infer ownership, repair drift, or implement a general migration or transaction framework.

#### Scenario: Incoming release adds replaces and removes managed files
- **WHEN** the old and incoming inventories differ and current state is recognized
- **THEN** the proposed transformation contains exactly the corresponding managed additions, replacements, removals, block update, narrow integration result, and new state

#### Scenario: Exact release is already installed
- **WHEN** current state is recognized and its exact release identity and manifest equal the selected incoming release
- **THEN** upgrade returns `already-current` without creating a branch, worktree, commit, approval prompt, or remote effect

### Requirement: Normal upgrade produces an isolated pull request
Normal upgrade SHALL bind one unambiguous credential-free canonical repository/remote and PR base, reject conflicting fetch/push topology and local or remote head collisions, then create a collision-free branch and isolated worktree from the exact committed base. It SHALL apply and validate the deterministic transformation, stage only disclosed paths, and create one verified commit without disturbing the active checkout. It SHALL then ask once before the exact branch push and `gh pr create` effects. Only explicit confirmation SHALL authorize a contained callback-neutral, explicit non-force refspec push and PR creation with exact repository/base/head arguments. Success SHALL return the pull-request reference; rejection or blank input SHALL retain or safely clean the local prepared branch as disclosed and perform no remote effect. After a nonzero or interrupted remote command, upgrade SHALL reconcile the exact remote ref or PR identity and report success, absence, or unresolved ambiguity without force or compensating deletion.

#### Scenario: Owner confirms remote effects
- **WHEN** preparation and validation pass and the owner confirms the exact remote, branch, commit, and pull request
- **THEN** upgrade pushes only that branch, opens the pull request, and returns its reference

#### Scenario: Owner declines remote effects
- **WHEN** the owner declines or provides any response other than the exact confirmation
- **THEN** upgrade performs no push or pull-request creation and reports the prepared local branch and worktree disposition

#### Scenario: Preparation fails
- **WHEN** transformation, OpenSpec integration, validation, staging, or commit verification fails
- **THEN** upgrade performs no remote effect and reports the exact isolated residual or safely cleaned state without changing the active checkout

#### Scenario: Remote command result is ambiguous
- **WHEN** push or pull-request creation returns nonzero or is interrupted after a possible effect
- **THEN** upgrade queries the exact disclosed remote ref or pull request, reports the observed or still-ambiguous state, and performs no force update or automatic deletion

### Requirement: Supported v1 and v2 migration is finite and current-state based
Upgrade SHALL support valid v1/v2 state whose recorded source commit is the peeled commit of a canonical stable tag from `v0.3.0` through `v1.9.7`, or one of accepted pre-tag installed sources `a893484a8bb4a88b427b722dde9ab64fd0b5aa12`, `92e7de84c4ecc36d3c4f617346e5fbc816edc1e8`, and `ea1847e349ae540bc2b724ea8c759840e93134f6`. It SHALL select the corresponding release-bundled compatibility manifest, map the projection class recorded by valid old state, compare current OSGK-owned bytes and managed block, and emit the new state on success without target-history reconstruction. Other untagged development, malformed, damaged, or locally divergent installations SHALL stop with manual-migration guidance. A promised identity that cannot be represented from current bytes SHALL require a named one-time adapter class accepted during planning rather than a generic legacy recognizer.

#### Scenario: Published predecessor matches current managed state
- **WHEN** valid v1/v2 state records a promised source commit and its managed surfaces match the selected compatibility manifest
- **THEN** upgrade migrates through the ordinary deterministic transformation and writes only the new state format

#### Scenario: Development or divergent predecessor is not cataloged
- **WHEN** state names an unpromised source or current managed bytes do not match its compatibility manifest
- **THEN** upgrade refuses automatic migration with exact drift or manual-migration guidance and does not invoke generic history archaeology

### Requirement: Local preparation uses the same engine
The installed Bash and Windows commands SHALL support equivalent local preparation such as `osgk upgrade --prepare` and `osgk.cmd upgrade --prepare`. They SHALL use the same release selection, reviewed local-candidate option, recognition, transformation, isolation, and validation implementation as normal upgrade, create no remote effect, and report the prepared branch and commit. Neither platform SHALL require another platform's shell or an undocumented Node command. No active-branch mutation or bespoke rollback implementation SHALL remain as a supported route.

#### Scenario: Owner requests local preparation
- **WHEN** the owner invokes the supported prepare-only mode
- **THEN** upgrade returns a validated local branch and commit without pushing or opening a pull request

## REMOVED Requirements

### Requirement: Toolkit Sync invocation authorizes read-only upgrade assessment
**Reason**: Routine assessment no longer requires a source repository, predecessor object graph, broad manifest, or history metadata.
**Migration**: Invoke the installed or externally acquired release-bundled updater against the exact committed base.

### Requirement: Upgrade accepts only a valid recognized current installation
**Reason**: Checkpoint, ancestry, and public-plan reconstruction are replaced by strict current managed-state comparison.
**Migration**: Select the installed or compatibility manifest and compare its bounded current inventory.

### Requirement: Canonical upgrade plans bind recognized predecessor and replay
**Reason**: Duplicate plan identities and full reassessment exist mainly to make direct delayed mutation safe.
**Migration**: Bind the exact base, installed manifest, incoming manifest, deterministic operations, and prepared commit in the isolated branch.

### Requirement: Apply requires exact mutation approval and approved topology
**Reason**: Local preparation is non-destructive to the active checkout and remote approval occurs once after validation.
**Migration**: Prepare locally in isolation, then confirm the exact push and pull request.

### Requirement: Upgrade reuses the exact incoming kit and records checkpoint-bound success
**Reason**: Success is bound to the verified release, new manifest, and isolated target commit rather than the historical installation checkpoint.
**Migration**: Verify the prepared commit contains the exact proposed managed state.

### Requirement: Finance proves the recognized-current production loop
**Reason**: A named external repository is not part of the reusable upgrade behavior contract.
**Migration**: Use the proportional Linux/Windows end-to-end and post-review human acceptance plan.

### Requirement: Supported tagged checkpoints compose with recognized-current upgrade
**Reason**: GitHub Releases and manifests replace tag-only checkpoint compatibility.
**Migration**: Select an exact verified release and a compatible installed-state manifest.

### Requirement: Installed repositories expose a target-bound upgrade entry point
**Reason**: The entry point remains required but its source-free historical acquisition contract is superseded by the new unified command and release bundle.
**Migration**: Install the small `osgk` launcher that invokes the selected release-bundled updater.

### Requirement: Minimally acquired predecessor evidence supports recognition
**Reason**: Current-state recognition does not need predecessor Git objects.
**Migration**: Ship finite compatibility manifests for supported historical source identities.

### Requirement: Source-free upgrade retains existing mutation consent
**Reason**: Consent now governs the exact remote effects after isolated preparation rather than local active-branch mutation.
**Migration**: Use the single post-validation branch-push and pull-request confirmation.
