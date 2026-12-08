# Four small faults of the move helper put right

## Why
A move session once pushed without words naming the push, and the guide never said it must ask. When the finish step fails half-way it says nothing of what it already did, its follow-ups are labelled as if no one knew where they came from, and the guide's table of refusals has gaps.

## Contributes to
- distribution: a move that breaks at its last step tells the owner where the project stands, so nothing the owner decided is lost or left to be worked out.
- Objective: Owner's time: the owner does not have to watch a move or reconstruct what it did; and Outcome: a moving session does only what the owner's words cover.

## What changes
- The move's guide says that pushing anything the move made (the project's main branch or its records) needs the owner's own words naming that push, each time.
- When the finish step fails after it has changed something, it says which changes were made (the commit on the move's branch, the purposes, each follow-up, each branch deleted or renamed, the working folder removed) and how to undo them.
- Follow-ups the move files say they were seen in the move, not in "direct work".
- Every refusal the helper can give has a row in the guide's table, the refusal for a change called finished that is still in flight among them; a check keeps the table and the helper in step.
- A move that has been applied and not yet finished goes on as before: the finish step makes the same checks and refuses nothing new.

## Why this is the least
Each fault gets its one obvious answer and nothing is added to what the finish step checks or does when it succeeds. Anything smaller would leave one of the four open follow-ups unanswered.

## You will see
- A finish step made to fail in a test, whose refusal lists what was done before it failed.
- `govkit follow-up list` in a moved project showing the move's follow-ups as seen in the move.
- The guide's table, with a row for every refusal, and its sentence on pushing.

## Not included
- Running the finish step a second time to pick up where it stopped: after a failure the move is undone and started again, as after a failed apply.
- Any push made by the helper itself: it still pushes nothing.
- A row in the table for every single problem a refused proposal can list: the helper's own message lists them.
- Relabelling follow-ups that earlier moves already filed.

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

##### Scenario: A finish that fails part-way
- WHEN the step that commits the move fails after it has changed something in the project
- THEN it says which of its changes were made before it failed, and how to undo them

## Follow-ups taken up
- a-move-session-pushed-twice-without-an-a-20261207
- finish-gives-no-account-of-what-it-alrea-20261206
- follow-ups-filed-by-the-move-are-labelle-20261207
- the-skill-md-error-table-row-for-check-r-20261208

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-08
- session: 01a256a3-4264-702e-be97-0c2f3f083619
- authority: yes to all.
- base: d01ba68fb92fdcb3246d993bf5e32858ca8d0336
- summary: Four small faults of the move helper are put right: its guide says a push needs the owner's words, a finish that fails says what it did, its follow-ups say they came from the move, and every refusal has a row in the guide
- status: wanted
- note:
