## ADDED Requirements

### Requirement: Governed change work passes one shared workspace admission

Governance SHALL require the canonical shared workspace-admission procedure before any change-relative scaffold, protected planning write, implementation, presiding review record, acceptance record, or completion mutation. Operations SHALL own Git identity, branch, checkpoint, worktree, cleanliness, publication, and ambiguity checks. The harness workspace adapter SHALL own Paseo project/workspace identity, creation, reuse, provider placement, replacement-agent launch, archive, and restore behavior. Lifecycle consumers SHALL reference those owners and retain only their phase-specific trigger and consequence.

The repository Local checkout SHALL remain on its qualified default branch. Questions, Feedback, read-only qualification, and roadmap work MAY use Local under their existing authority, but active-change mutation SHALL use exactly one canonical Paseo-owned workspace on `change/<change-name>`. An independent Stage 1 reviewer SHALL consume the exact published checkpoint remotely and SHALL NOT create another local branch, worktree, or Paseo workspace.

#### Scenario: Current agent is already correctly placed
- **WHEN** workspace admission verifies that the current agent belongs to the one canonical Paseo workspace at the qualified branch and checkpoint
- **THEN** the consumer continues without creating or moving any workspace

#### Scenario: Exact workspace exists elsewhere
- **WHEN** the requested governed action is authorized, the current agent is elsewhere, and exactly one clean registered Paseo workspace matches the qualified branch and checkpoint
- **THEN** the harness automatically starts a replacement Codex or Pi agent in that workspace with the exact handoff, the replacement re-verifies admission, and the old agent performs no target work

#### Scenario: Established branch lacks a workspace
- **WHEN** exactly one qualified established local or published change branch exists but its Paseo workspace is absent
- **THEN** the harness creates one workspace with existing-branch checkout semantics, starts the selected provider there, and does not create another durable branch

#### Scenario: Later phase lacks the established lineage
- **WHEN** a post-initiation consumer cannot resolve the qualified branch or an unpublished required checkpoint is unavailable
- **THEN** it stops without recreating the change from the default branch

#### Scenario: Placement is ambiguous or unsafe
- **WHEN** repository, branch, checkpoint, workspace, ownership, dirt, occupancy, divergence, provider support, or Git operation state is missing, conflicting, or ambiguous
- **THEN** the workflow preserves state and returns only the exact consequential owner decision or concrete blocker instead of guessing, moving refs, deleting state, or asking the owner to perform routine workspace administration

#### Scenario: Read-only question begins outside the change workspace
- **WHEN** a Question or Feedback requires no authoritative change-relative mutation
- **THEN** Governance may answer from Local or another qualified read-only source without launching a replacement agent

#### Scenario: Independent reviewer consumes a published checkpoint
- **WHEN** isolated Stage 1 is selected and the exact review checkpoint and bounded packet are published and verified
- **THEN** the reviewer reads them remotely without creating a local checkout, while the presiding agent retains the canonical workspace
