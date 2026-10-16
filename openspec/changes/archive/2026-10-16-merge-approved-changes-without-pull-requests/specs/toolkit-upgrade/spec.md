## REMOVED Requirements

### Requirement: Normal upgrade produces an isolated pull request
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Terminal upgrade preparation reconciles eligible local residue
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Upgrade remote effects need one explicit confirmation
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Upgrade reports remote outcomes and reconciles ambiguity without force
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Upgrade residue is removed only after destructive predicates pass and recovery state is retained
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Upgrade cleanup failure is nonblocking and remote deletion is separately qualified
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

## MODIFIED Requirements

### Requirement: Routine upgrade recognizes current managed state without history reconstruction
Upgrade SHALL bind the target's exact verified default-branch base and compare only the
complete OSGK-owned file inventory and marked `AGENTS.md` block against the
installed or selected compatibility manifest. Unchanged managed bytes SHALL
remain recognized after rebase, squash, cherry-pick, or unrelated history
rewrite.

#### Scenario: Current managed state matches after history rewrite
- **WHEN** every OSGK-owned file and the managed block match the applicable manifest at the exact committed base despite rewritten project history
- **THEN** upgrade recognizes the installation without historical inspection

#### Scenario: One managed surface drifts
- **WHEN** a managed file type, mode where relevant, digest, path inventory, or managed block differs from its manifest
- **THEN** upgrade reports the exact managed drift and stops before creating or changing an upgrade branch

#### Scenario: Only unrelated active work exists
- **WHEN** the active checkout contains uncommitted project-owned changes outside managed paths
- **THEN** recognition uses the exact verified default-branch base and continues without reading, copying, or changing that work
## ADDED Requirements

### Requirement: Upgrade preparation uses the verified default tip
Upgrade SHALL resolve one canonical repository/remote and its current symbolic default, fetch and verify its exact tip, and prepare from that tip in a collision-free isolated worktree. The caller branch SHALL NOT supply the base or integration target. Missing or ambiguous default evidence SHALL stop the integrated route without guessing or changing the caller checkout.

#### Scenario: Caller is on a topic
- **WHEN** the owner starts upgrade from a topic branch with unrelated committed or uncommitted work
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

### Requirement: Upgrade integrates with one disclosed approval
Normal upgrade SHALL disclose the exact release, target, paths and conditional write/checkpoint/integration/push/cleanup sequence before mutation. One explicit approval SHALL cover that unchanged sequence. After validated preparation it SHALL use osgk integrate, not create or merge a PR. Prepare-only SHALL retain its local-only boundary.

#### Scenario: Owner approves sequence
- **WHEN** the owner explicitly approves the unchanged disclosed upgrade sequence and all guards pass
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

### Requirement: Upgrade cleanup reports the verified terminal result
After verified integration, upgrade SHALL invoke the shared branch-cleanup command for its exact branch. Cleanup SHALL preserve unsafe, uncertain, occupied, Paseo-held, dependency-bearing or recovery-bearing state. It SHALL distinguish verified integration from cleanup completion; a cleanup failure SHALL not undo publication or block unrelated work.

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
Upgrade SHALL pass the verified preparation/default tip as expected-default to integration and supply current creator end-of-use evidence for its temporary cleanup candidates. Drift SHALL stop for caller requalification; absent release or contradictory observations SHALL retain state.

#### Scenario: Caller supplies exact integration and cleanup inputs
- **WHEN** validated upgrade preparation is ready for integration
- **THEN** the caller supplies its assessed default and current exact release evidence, and does not turn changed or unknown facts into approval

### Requirement: Consumers preserve corrected release and approval inputs
Consumers SHALL use canonical repository/common-directory release identity across worktrees, qualify native creator/owner evidence under the shared absence rule, and preserve caller/primary protection. Unknown provider facts SHALL retain state. Updater publication SHALL use an independently frozen disclosed set including predecessor deletions and exact generated outputs, not actual output as its own approval.

#### Scenario: Caller supplies corrected shared inputs
- **WHEN** the approved consumer reaches integration or cleanup
- **THEN** it supplies the bound independent scope and release inputs, or retains/stops on unmet qualification without a broader effect
