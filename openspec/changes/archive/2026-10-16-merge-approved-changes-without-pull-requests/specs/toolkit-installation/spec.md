## REMOVED Requirements

### Requirement: Terminal installation preparation reconciles eligible local residue
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Installation residue integration is proved by containment or a verified merge
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Installation residue is removed only after destructive predicates pass and recovery state is retained
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Installation cleanup failure is nonblocking and remote deletion is separately qualified
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use verified-default preparation and direct publication below, and default-branch-integration cleanup; preserve unrelated release, runtime, managed-state and user-content guards; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

## MODIFIED Requirements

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
## ADDED Requirements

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
