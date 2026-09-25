## ADDED Requirements

### Requirement: Change Update resumes the established branch through generic placement
Change Update SHALL preserve the established canonical branch, base, and checkpoints; qualify the current repository/worktree through generic Git placement; and reuse the shared bounded provisioning operation only when that branch genuinely lacks a workspace. It SHALL return the same verified provider-start handoff or exact manual-command fallback when provisioning is required and SHALL NOT create a suffix branch, launch a provider, ask the owner to repair Git, or treat Paseo health as update authority.

#### Scenario: Established workspace resumes directly
- **WHEN** the update session is in the unique registered worktree for the established branch and checkpoint
- **THEN** Update proceeds without invoking provisioning or admission

#### Scenario: Established branch lacks a workspace
- **WHEN** the canonical branch exists at its trusted checkpoint but has no registered worktree/workspace
- **THEN** Update may provision that exact existing branch once or return the shared exact manual-command fallback, and stops before plan mutation until the destination workspace is verified

#### Scenario: Conflicting occupancy refuses
- **WHEN** the established branch is checked out unexpectedly or ambiguously
- **THEN** Update refuses without creating or renaming another branch

## REMOVED Requirements

### Requirement: Change Update uses shared workspace admission
**Reason**: Update needs exact lineage and placement, not a Paseo admission decision.
**Migration**: Use `Change Update resumes the established branch through generic placement`.
