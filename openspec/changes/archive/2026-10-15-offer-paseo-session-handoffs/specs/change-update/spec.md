## MODIFIED Requirements

### Requirement: Update provisioning returns the shared handoff without suffix branches or Paseo authority
Change Update SHALL return the same verified provider-start handoff or exact manual-command fallback when provisioning is required and SHALL NOT create a suffix branch, launch a provider except through an owner-approved session-handoff launch, ask the owner to repair Git, or treat Paseo health as update authority.

#### Scenario: Established branch lacks a workspace
- **WHEN** the canonical branch exists at its trusted checkpoint but has no registered worktree/workspace
- **THEN** Update may provision that exact existing branch once or return the shared exact manual-command fallback, and stops before plan mutation until the destination workspace is verified

#### Scenario: Conflicting occupancy refuses
- **WHEN** the established branch is checked out unexpectedly or ambiguously
- **THEN** Update refuses without creating or renaming another branch
