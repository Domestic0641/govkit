## ADDED Requirements

### Requirement: The kit's check groups and full run have budgets and timeouts
Every group of the kit's own checkers (`.openspec-kit/bin/check-*.mjs`, run through `check-all.mjs`) SHALL have a budget in a checked-in limits list, and the full run of every checker SHALL have a budget there. Each timeout SHALL be twice its budget. A group or a full run over budget but within its timeout SHALL be reported, not failed. A group or full run over its timeout SHALL be stopped, and the run SHALL fail and name it. A group with no entry in the list SHALL fail the run.

#### Scenario: Group over budget within timeout
- **WHEN** a check group with a 20 s budget takes 30 s
- **THEN** the run reports the group as over budget and does not fail for it

#### Scenario: Group over its timeout
- **WHEN** a check group with a 20 s budget runs longer than 40 s
- **THEN** the group is stopped, the run fails and names the group

#### Scenario: Group without a limit
- **WHEN** a checker gains a group that has no entry in the limits list
- **THEN** the run fails and names the group

#### Scenario: Full run over its timeout
- **WHEN** the full run exceeds twice its budget
- **THEN** the run is stopped, fails and says the full-run timeout was reached

### Requirement: The kit's check limits only go down
A static check SHALL fail when, compared with the default branch's merge base, a limit in the kit's check limits list is raised. Adding an entry for a new group SHALL be allowed. Lowering or removing an entry SHALL pass. Raising a limit SHALL need the owner's recorded yes in the change that raises it.

#### Scenario: Check limit raised
- **WHEN** a change raises a group's or the full run's budget above its merge-base value
- **THEN** the static check fails and names the entry

#### Scenario: New group added
- **WHEN** a change adds a check group together with its limits entry
- **THEN** the static check passes for that entry

#### Scenario: Check limit lowered
- **WHEN** a change lowers a budget or removes the entry of a removed group
- **THEN** the static check passes for that entry

### Requirement: A changed-files run selects the covering check groups
`check-all.mjs --changed [<base>]` SHALL run only the check groups that a checked-in map assigns to the files changed since the merge base of `<base>` (default: the default branch). An unmapped changed file under `.openspec-kit/`, or a change to `check-all.mjs`, the map, the limits list or `check-lib/`, SHALL run every checker. `--list` SHALL print the selection without running it.

#### Scenario: Mapped file
- **WHEN** only a file that the map assigns to two groups has changed
- **THEN** `--changed` runs exactly those two groups

#### Scenario: Unmapped file
- **WHEN** a changed file under `.openspec-kit/bin/` has no map entry
- **THEN** `--changed` runs every checker

#### Scenario: Runner or helper changed
- **WHEN** `check-all.mjs` or a file under `.openspec-kit/bin/check-lib/` has changed
- **THEN** `--changed` runs every checker

#### Scenario: Nothing to check
- **WHEN** no changed file is under `.openspec-kit/`
- **THEN** `--changed` runs no group and says so
