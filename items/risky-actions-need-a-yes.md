# Risky actions are named for a yes, and approved work can wait

## Why
Today an approved plan can delete, publish, write into another project or act on a Windows host with nothing naming it for the owner, and a yes always starts the build at once. dagster-etl, which touches production data and Windows hosts, waits for this before it moves to govkit.

## Contributes to
- authority: the actions an agent may never take without the owner's words are listed, and one not approved stops the work.
- owner-approvals: the plan ask names each such action and ends with one recommended choice, and the owner can approve a plan and hold it.
- Objective: Outcome and Owner's time: the agent does only what the owner approved, and the owner need not watch the work to catch a risky step.

## What changes
- A fixed list of actions always needs the owner's yes, whatever the ratings: deleting or overwriting anything outside the change's own branch (changing live or production data included); writing into another project; pushing or publishing; installing software; any action on a Windows host; changing production systems or tools that other people use. A project may add to it, never remove from it.
- Every plan ask, simple work included, names each such action the work needs, one line each with what, where and why, or says there are none; the owner's yes covers those and nothing else.
- An action on the list that the approval does not name stops the work before it is taken, and the owner is asked about that one action alone.
- The plan ask ends with one recommended choice, approve and begin, that a yes follows, then the others: approve and hold, revise, withdraw.
- Held work is planned and reviewed and then waits; nothing is built until the owner says to go ahead.

## Why this is the least
A list fixed by the kit is what lets the owner trust a yes without reading every task, and hold is one choice in an ask that already exists; leaving out either the later stop or the check of what was done would let an action no one approved slip through unseen.

## You will see
- A plan ask with its numbered actions block and its closing choice, as in the sample approved on 7 December.
- Work stopped before an action on the list that the plan did not name, with an ask about that one action.
- Work you approved and held waiting, shown as held, and starting when you say to go ahead.

## Not included
- Stopping the agent technically (a sandbox or blocking commands): the list is enforced by the plan, the ask, the worker's instructions and the review, as every other rule of the kit is.
- The host's Windows approval prompt that does not recognise govkit changes: its own follow-up.
- The merge and push the kit already does under the project's publishing setting: that setting stays the owner's standing yes.
- Which model each role runs on: the item `profiles-follow-the-ratings`.

## Depends on
none

## Capability: authority

### Added requirements

#### Requirement: Some actions always need the owner's yes
An action on the kit's list, or on the list the project adds to it, is taken only when the owner's words name it, whatever the work's ratings; the kit's list is: deleting or overwriting anything outside the change's own branch, changing live or production data included; writing into another project; pushing or publishing; installing software; any action on a Windows host; changing production systems or tools that other people use.

##### Scenario: The work needs a listed action
- WHEN the work of a plan needs an action on the list
- THEN the plan names it on its own line, with what is done, where and why, before the owner is asked to approve it

##### Scenario: An action not approved turns up
- WHEN, during the work, an action on the list is needed that the owner's approval does not name
- THEN the work stops before the action, the owner is asked about that one action alone, and a yes covers only it

##### Scenario: A project adds to the list
- WHEN a project names more actions in its settings
- THEN they need the owner's yes in the same way, and the kit's own list stays whole

##### Scenario: The project's publishing setting
- WHEN the kit merges and pushes a change as the project's publishing setting says
- THEN that is not an action on the list, and a push outside the setting is

##### Scenario: What was done is checked
- WHEN the work is delivered
- THEN its record lists each action on the list that was taken, and the delivery review compares them with the actions the owner approved

##### Scenario: Simple work
- WHEN simple work needs an action on the list
- THEN it is named in the one ask, and the report at the end lists each one taken

## Capability: owner-approvals

### Added requirements

#### Requirement: Approved work can be held
The owner may approve a plan and hold it, and nothing is built until the owner says to go ahead.

##### Scenario: Work beyond the simple path is held
- WHEN the owner chooses approve and hold for work beyond the simple path
- THEN its tasks are written and the plan is reviewed, and the work waits before anything is built

##### Scenario: Simple work is held
- WHEN the owner chooses approve and hold for simple work
- THEN nothing is built

##### Scenario: The owner says to go ahead
- WHEN the owner says to go ahead with held work
- THEN their words are recorded and the build starts

##### Scenario: Where things stand
- WHEN the state of the work is shown
- THEN held work is shown as held

### Changed requirements

#### Requirement: An approval is a plain summary (R1)
Every approval planning asks of the owner is a plain summary under plain headings, composed by the command from the records, and the summary is what is recorded as approved.

##### Scenario: An intent to approve
- WHEN the owner is asked to approve an intent
- THEN the command composes the ask from the items, after one line with the first-look ratings: for each item a block headed with its number and title, giving its capability marked new or existing, what it depends on, its Why, What changes and Not included; and last, what a yes does: the items recorded, their order and the recommendation of what comes next

##### Scenario: A new capability
- WHEN the intent proposes a new capability
- THEN it is explained once, before the items, with what it is

##### Scenario: A meaning to approve
- WHEN the owner is asked to approve a meaning
- THEN the ask gives the plan's summary bullets, what changes where, the simpler alternatives considered, the risks and assumptions, the work's three ratings with a line of reason each, what follows from them after a yes, and the actions that need the owner's yes, and ends with what a yes does and the choice

##### Scenario: One small item with its plan
- WHEN one small item is asked together with its plan
- THEN the item comes first, then how it will be built, then what a yes does, once, at the end

##### Scenario: Simple work to approve
- WHEN the owner is asked to approve simple work
- THEN the ask gives the item (what is wanted, why this is the least that does it, and the exact text of any requirement added, changed or removed), the parts affected, the tasks, the three ratings and the actions that need the owner's yes, and ends with what a yes does: the work is built, checked, merged and published as the project's policy says, with no further ask; then the choice

##### Scenario: The actions that need a yes
- WHEN a plan is put to the owner
- THEN the ask has a numbered block of the actions on the list that the work needs, one line each with what, where and why, or one line saying there are none, and what a yes does says that only those are taken

##### Scenario: The choice at the end
- WHEN a plan is put to the owner
- THEN the ask ends with one recommended choice, approve and begin, that a yes takes, and lists the others: approve and hold, revise and withdraw, each with what it does

##### Scenario: No record names in the ask
- WHEN the ask is printed
- THEN it holds no record file names and no section names such as "Executive summary"

##### Scenario: A summary written by hand
- WHEN the agent has written its own text where the summary goes
- THEN the command replaces it with the composed text, and that is what the check prints and the approval records as shown

##### Scenario: The full text is not shown
- WHEN the owner is not shown the full record text
- THEN the summary is recorded with the approval; the owner may ask to see the full text

#### Requirement: The owner is stopped only to approve what is wanted, to approve the plan and to accept the change (R8)
A change stops for the owner to approve what is wanted, to approve the plan and to accept the change, simple work stops once, and no work stops at any other point unless only the owner can settle it or an action on the list that the owner has not approved is needed.

##### Scenario: Simple work
- WHEN work on the simple path runs from request to merge
- THEN the owner is asked once, before anything is built, and is given a report at the end

##### Scenario: A change with nothing unusual
- WHEN work beyond the simple path runs from request to merge and no finding touches what the owner approved
- THEN the owner is asked at those three points only, or at two when one small item is approved together with its plan

##### Scenario: What is wanted is worked out in conversation
- WHEN planning works out what is wanted
- THEN the agent may talk it through with the owner for as long as it takes, and the result is approved once, at the end

##### Scenario: Several things to ask in one action
- WHEN an action needs more than one answer from the owner
- THEN the agent works out all of them first and asks them in one stop, each with its own recommendation, and a yes is taken only for the decision it answers

##### Scenario: A question the agent can settle
- WHEN a question's answer would not change the outcome, or the repository answers it
- THEN the owner is not asked

##### Scenario: A question only the owner can answer
- WHEN the work cannot go on truthfully without something only the owner knows or decides
- THEN the agent stops and asks that one question

## Follow-ups taken up
- two-things-the-old-kit-showed-the-owner-20261204

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-07
- session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
- authority: approve.
- base: ee6aa10012293c6abafc803ee148b3d0e7437c3c
- summary: Risky actions are named for a yes, and approved work can wait
- status: wanted
- note:
