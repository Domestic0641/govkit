## MODIFIED Requirements

### Requirement: Action finish reviews changed paths and runs focused validation
At action finish, the skill SHALL list and review every action-owned changed
path and relevant diff and run focused validation. After staging, it SHALL run
Git's whitespace check on staged content against the work's base, limited to
the staged paths, and SHALL NOT commit until that check is clean. Findings in
paths it did not stage SHALL be reported without blocking. Captured raw
outputs SHALL be excluded only by exact path, recorded and never trimmed.

#### Scenario: Scoped checkpoint is prepared
- **WHEN** an authorized action reaches a checkpoint
- **THEN** the agent performs the complete explicit-path procedure and reports
  its evidence and limitations

#### Scenario: A staged file ends with a surplus blank line
- **WHEN** a staged file, new or already tracked, has a whitespace error
  compared with the work's base, including one introduced by an earlier run
- **THEN** the check reports it, the agent corrects the file, stages it again
  and commits only after the check is clean

#### Scenario: A file the run did not stage has a whitespace error
- **WHEN** the check against the work's base finds a whitespace error only in
  a path the run did not stage
- **THEN** the run lists the finding in its checkpoint report, does not edit
  that path, and is not blocked by it

#### Scenario: A captured raw output contains whitespace errors
- **WHEN** a staged file under the change's `evidence/` is a captured raw
  output whose role is recorded in the change's evidence
- **THEN** the agent excludes that exact path from the check, records the
  exclusion, and commits the file byte-for-byte
