## ADDED Requirements

### Requirement: Change Update corrects the same governed lineage

Change Update SHALL detect and resume the change's bound branch and worktree.
It SHALL preserve any reviewed, published, referenced, accepted, handed-off,
dependent, or otherwise relied-upon checkpoint and place one coherent
correction batch in a linked successor commit. It SHALL NOT create a branch or
worktree per correction, agent, review, phase, or session.

#### Scenario: Controlling checkpoint is immutable
- **WHEN** an authorized plan correction follows review or another reliance boundary
- **THEN** Change Update preserves the controlling checkpoint and creates one linked `update:` successor on the same governed branch

#### Scenario: Existing workspace is resumable
- **WHEN** exactly one matching bound workspace exists
- **THEN** Change Update resumes it and refreshes the binding tip instead of creating another workspace
