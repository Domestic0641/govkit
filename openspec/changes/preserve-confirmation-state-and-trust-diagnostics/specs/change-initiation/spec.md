## ADDED Requirements

### Requirement: Paseo provisioning and verification report Pi trust
The Paseo workspace helper SHALL report read-only Pi trust coverage and a
suggested parent folder for the governed worktree in `--apply` and
`--verify-session` results without changing their status. When no saved
decision covers a newly provisioned worktree, the initiating agent SHALL tell
the owner once per provisioning run, naming the folder and that the choice is
made in the destination session. The kit SHALL NOT write Pi trust.

#### Scenario: New worktree is not covered
- **WHEN** `--apply` provisions a workspace that no saved decision covers
- **THEN** the result includes `piTrust` with `no-saved-decision` and `suggestedFolder`, and the agent tells the owner once to choose "Trust parent folder" for that folder when the destination session starts

#### Scenario: Declined or unknown trust
- **WHEN** `piTrust.status` is `declined` or `unknown`
- **THEN** the agent reports it without asking again, and handoff proceeds

#### Scenario: Destination verification reports trust
- **WHEN** `--verify-session` runs
- **THEN** its result includes `piTrust` for the current worktree and placement status is unchanged

#### Scenario: Trust is never granted by the kit
- **WHEN** any trust status is reported
- **THEN** the trust and settings files are unchanged
