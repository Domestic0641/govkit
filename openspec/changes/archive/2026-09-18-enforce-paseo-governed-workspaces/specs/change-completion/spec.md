## ADDED Requirements

### Requirement: Change Complete retires the Paseo workspace through its owner

After verified integration of a Paseo-hosted change and only when existing cleanliness, containment, publication, recovery, occupancy, and Git-operation guards pass, Change Complete SHALL ask Paseo to archive the canonical workspace through its supported lifecycle operation. It SHALL verify that active agents, terminals, and services no longer require the backing checkout, that the workspace and session records remain available according to installed-version behavior, and that Paseo removes the owned worktree only after its last active workspace reference is archived. The nested Codex or Pi agent SHALL NOT remove the backing directory independently. A change operated through a native Codex or Pi harness SHALL retain that harness's accepted completion and cleanup contract and SHALL NOT require a Paseo archive.

#### Scenario: Eligible Paseo workspace is archived
- **WHEN** integration and every cleanup predicate pass and no active workspace resource needs the checkout
- **THEN** Change Complete archives the exact workspace, verifies its inactive state and backing-worktree release, and leaves Local checked out on the qualified default branch

#### Scenario: Running resource blocks archive
- **WHEN** an active agent, terminal, service, shared workspace reference, filesystem lock, or teardown failure prevents safe archive
- **THEN** Change Complete records `cleanup pending` with the exact workspace, resource, retry condition, and recovery owner without force-removing the directory

#### Scenario: Archived workspace can be restored
- **WHEN** the owner later opens an archived completed workspace under a supported installed Paseo version
- **THEN** Paseo restores or presents its retained workspace and session history without treating that restored view as an active governed branch or current lifecycle authority
