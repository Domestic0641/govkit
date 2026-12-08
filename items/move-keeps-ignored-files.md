# The move carries every history file, whatever the ignore rules

## Why
The move of dagster-etl stopped before committing: that project ignores a folder named history for its own runtime files, so none of the 4,376 old-kit files moved under history were taken in. Any project with such a rule cannot be moved today.

## Contributes to
- distribution: a project on the old kit can be moved to govkit even when its own ignore rules match the history folder or files in it.
- Objective: Outcome — the move delivers the project the owner approved, with its history whole, without the owner changing the project's own ignore rules.

## What changes
- Every file the old kit's folders hold in the project's history arrives under history, tracked and byte for byte the same, even when the project's ignore rules would match it.
- The project's ignore rules are not changed by the move.
- Files in those folders that were never tracked stay untracked, as today.

## Why this is the least
It changes only how the move takes in the files it moved; a smaller fix, such as telling the owner to edit their ignore rules, would change the project's own settings and still fail for files ignored by rules deeper in the folders.

## You will see
- The dagster-etl move finishes, and its move branch holds all 4,376 history files.
- A test of the move with an ignore rule for history passes.

## Not included
- It does not change the project's ignore rules or the line-ending check the move already makes.
- It does not change how the move reads specs, groups capabilities or treats branches.

## Depends on
none

## Capability: distribution

### Changed requirements
#### Requirement: A project on the old kit can be moved to govkit (R5)
A guided, one-time process moves a project from the old kit without losing what the owner decided there.

##### Scenario: Changes in flight
- WHEN a project has a change in flight under the old kit
- THEN the move lists it and does not start until it is finished, or the owner says to park it

##### Scenario: A branch that holds nothing
- WHEN a change's branch has commits the main branch lacks, and merging it into the main branch would change nothing
- THEN the move does not count the branch as a change in flight
- THEN it renames and keeps the branch, and the report lists it with its last commit and asks the owner whether to keep it

##### Scenario: A branch that holds work
- WHEN merging a change's branch into the main branch would change something or would conflict, or the move cannot tell
- THEN the move keeps the branch and counts it as a change in flight
- THEN its refusal says how much the branch holds and names what the owner can decide: finish it under the old kit, park it, or have it deleted on their yes

##### Scenario: Specs become capabilities
- WHEN a project's specs are moved
- THEN each requirement and its scenarios go to a capability, the grouping into capabilities is proposed by the kit's rule for capability boundaries, and the owner approves the capabilities and their purposes

##### Scenario: A divider line in a spec
- WHEN a spec has a `---` divider line standing on its own after a scenario
- THEN the move reads the spec as if the line were not there
- THEN any other line it cannot read still stops the move for that spec, and the survey names it

##### Scenario: Specs that are better regrouped
- WHEN a project's specs overlap, or split one subject across several
- THEN the move proposes how to consolidate or reorganise them, and the owner approves the result

##### Scenario: A spec that looks out of date
- WHEN a spec no longer matches the project as it is
- THEN the move points it out, and the owner keeps, corrects or drops it

##### Scenario: History is kept
- WHEN a project has archived changes, finished roadmaps or closed proposals
- THEN they stay as they are, in a place named as history

##### Scenario: Moved files a project's ignore rules match
- WHEN a file the old kit's folders track matches one of the project's ignore rules once it is under history
- THEN the move still carries it under history, tracked and unchanged
- THEN the project's ignore rules are left as they are

##### Scenario: Unfinished wants
- WHEN a project has unfinished roadmap items or open improvement proposals
- THEN each is offered as a wanted item or a follow-up, and the owner keeps or drops it

##### Scenario: The old kit is replaced
- WHEN the move is carried out
- THEN the old kit's files and its block in the agent instructions are removed, govkit is installed, and the project's own instructions are kept

##### Scenario: Places that call the old kit
- WHEN the project's own code, tests or documents name the old kit's files or commands
- THEN the move lists each place before it starts

##### Scenario: The report
- WHEN a move has finished
- THEN it reports what was moved, what was kept as history, what was dropped and what is left for the owner

##### Scenario: A finish that fails part-way
- WHEN the step that commits the move fails after it has changed something in the project
- THEN it says which of its changes were made before it failed, and how to undo them

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-08
- session: 01a253d9-deb3-7229-aeb3-acea6359ccb8
- authority: approve.
- base: cd68e245bf9dbf40ecaad9f9c2a3b3c7f59bbce5
- summary: The move carries every history file, whatever the ignore rules
- status: wanted
- note:
