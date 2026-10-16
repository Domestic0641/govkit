## ADDED Requirements

### Requirement: Paseo provisioning and verification report Pi trust
The Paseo workspace helper SHALL report read-only Pi trust coverage for the
governed worktree in `--apply` and `--verify-session` results without changing
their status. When coverage is not trusted, the initiating agent SHALL ask the
owner once to trust the parent workspace folder. The kit SHALL NOT write Pi
trust.

#### Scenario: New worktree is not covered
- **WHEN** `--apply` provisions a workspace whose path no saved decision trusts
- **THEN** the result includes `piTrust` with a non-trusted status and the agent asks the owner once to trust the parent folder before handoff

#### Scenario: Destination verification reports trust
- **WHEN** `--verify-session` runs
- **THEN** its result includes `piTrust` for the current worktree and placement status is unchanged

#### Scenario: Trust is never granted by the kit
- **WHEN** any trust status is reported
- **THEN** the trust file is unchanged
