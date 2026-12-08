# The move reads specs with dividers and lets go of empty branches

## Why
The move refuses a spec because of a `---` divider line between requirements, which stops five specs in dagster-etl. It also counts a branch that holds only a merge of the main branch as unfinished work, which stopped the move of adr-production with a message that names no way out.

## Contributes to
- distribution: the one-time move of a project from the old kit stops only for what the owner really has to decide, not for a divider line or a branch that holds nothing.
- Objective: Owner's time: the owner is not asked to repair specs or to settle a branch before the move when nothing is at stake; Outcome: no branch with commits is deleted without the owner's yes.

## What changes
- A `---` divider line standing on its own after a scenario no longer makes a spec unreadable. It is left out of the capability the move writes, and nothing else about the spec changes.
- Every other line the move cannot read today is still refused: requirement text inside a scenario, an `- **OR**` line, headings that are not requirements or scenarios.
- A branch counts as unfinished only when it holds work the main branch lacks. The test is a trial merge: if merging the branch into the main branch would change nothing, the branch holds nothing. Such a branch is not listed as in flight and does not stop the move. It is renamed and kept like a branch with work, and after the move the report asks the owner which of these to keep; the rest are deleted on that yes.
- When the trial merge would change something, would conflict, or cannot be run, the branch counts as holding work and stays with the owner, as today.
- The refusal for a branch that holds work says how much it holds and names every way out: finish it under the old kit, park it with the owner's words, or delete it on the owner's yes if they say nothing in it is wanted.

## Why this is the least
Each fault stops a real move today, and both sit in the same helper, so one change fixes both. Fixing only the message would still make the owner approve deleting a branch that holds nothing; counting merge commits out by a cheaper test would also delete a branch whose merge carries hand-made changes.

## You will see
- The survey of dagster-etl no longer lists dagster-cli-operations, dax-concurrent-extraction, dax-query-component and sync-parallelization as unreadable, and lists only the `- **OR**` line for file-resolver-sharepoint. The other three unreadable specs are listed as before.
- The survey of adr-production shows the branch `change/glossary-file-name-matching` as holding nothing the main branch lacks, and no longer as a change in flight.
- The survey of dagster-etl still shows its two branches with real work (report-only-ci, naming-valuation-dashboard-release) as unfinished.

## Not included
- Any other unreadable line: requirement text inside a scenario, an `- **OR**` line, other headings. They stay refusals, for the owner to decide in the project.
- Other divider forms (`***`, `___`), and a `---` in the middle of a scenario's lines or of a requirement's text: none exists in the projects to move, and they are read as today.
- Any edit in dagster-etl or adr-production, and running their moves: this changes the helper only.
- The other open follow-ups about the move.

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

## Follow-ups taken up
- the-move-helper-treats-a-branch-holding-20261207

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-08
- session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
- authority: Yes
- base: 8bde219f476b0001935f5eee53b252dc8b0b8f30
- summary: The move reads specs with dividers and lets go of empty branches
- status: wanted
- note:
