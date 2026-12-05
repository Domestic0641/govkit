# Every ask to the owner lays out the options, recommends one and says what a one-word yes does, one decision per yes; and the planner reads the code its tasks change before it writes them.

## Why
The owner can answer every ask with one word. Each ask lays out the
options, recommends one, and ends with what a yes will do; a yes never
covers a second decision, except at completion, where one yes accepts the
change, merges it and keeps every follow-up offered. And the planner
writes tasks only after reading the code they change, as a step printed
at the moment the tasks are written, with a research worker asked first
when it cannot tell whether a task can be done as written.

## What changes
- (see Why; written before this layout)

## Not included
Filing what the owner proposes without offering it back, and the
constitution-change line in an ask (their follow-up stays open). Printing
the whole meaning stage before the change is opened (its follow-up stays
open). A command that checks the wording of an ask.

## Depends on
none

## Capability: owner-approvals

### Added requirements

#### Requirement: Every ask can be answered with one word
Every ask to the owner lays out the options, recommends one, and says what a one-word yes will do, with one decision per yes.

##### Scenario: A decision put to the owner
- WHEN the owner is asked to decide
- THEN the ask lays out the options, recommends one, and ends by saying what a yes will do

##### Scenario: Two decisions at once
- WHEN two decisions are needed
- THEN each is asked with its own recommendation, and a yes is taken only for the decision it answers

##### Scenario: A change accepted with one yes
- WHEN the owner is asked to accept a change
- THEN one yes accepts it, merges it and keeps every follow-up offered to the owner during the change

## Capability: work-contexts

### Added requirements

#### Requirement: Tasks are written from the code they change
The planner writes a task only after reading the code it changes.

##### Scenario: The tasks are about to be written
- WHEN the planner comes to write the tasks
- THEN the step that says to read the code first is printed at that moment

##### Scenario: A task that may not be doable
- WHEN the planner cannot tell whether a task can be done as written
- THEN it hands that question to a research worker before the plan goes to review

## Follow-ups taken up
- every-ask-to-the-owner-lays-out-the-opti-20261205
- before-a-plan-goes-to-its-review-the-pla-20261205

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-05
- session: 01a243df-1df1-7115-9cc8-a6b356c63854
- authority: Appprve (to both decisions as shown: the constitution wording for clauses 11, 12 and 13, and the four items, approve and plan now); confirmed: Yes
- base: e858f17f68ad43c354a612d39f8ddd63f9fb34e3
- summary: Every ask to the owner lays out the options, recommends one and says what a one-word yes does, one decision per yes; and the planner reads the code its tasks change before it writes them.
- status: wanted
- note:
