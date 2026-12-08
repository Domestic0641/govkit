# Simple work is approved by its item alone

## Why
For simple work you are shown the item and its plan in one ask. You need the item to know what you are deciding; the task list adds length to a decision that has no design choice left in it, and it is the reason a strong session writes a plan a cheaper one could write.

## Contributes to
- owner-approvals: the one ask for simple work is the item, with everything a yes covers.
- proportion: simple work keeps one ask, and its tasks are written after it.
- review: the tasks of simple work are judged by the check of the delivery.
- Objective: Owner's time: a shorter ask that holds only what you decide. Cost: the plan of simple work is written by the cheaper planner, not by the session you talk to.

## What changes
- For simple work you are asked once, on the item: what is wanted, why it is the least, the exact wording of any requirement it adds, changes or removes, the parts it affects, the three ratings and any action that needs your yes.
- The tasks are written after your yes by the change's planner and are not put to you.
- The planner stays within the parts you were shown: before it changes any other part, the work stops and you are asked.
- If writing the tasks shows a choice of design, or that the work is not simple, the rating is raised and the plan comes to you as for any other work.

## Why this is the least
Dropping the tasks from the one ask is the least that lets a cheaper planner write them without a second stop. Keeping them would mean the session you talk to writes the plan, or you are asked twice.

## You will see
- The ask for a small fix holds no task list.
- The report at the end names the tasks that were done.

## Not included
- Any change to what is asked for work beyond the simple path.
- A review of the tasks of simple work before they are built: nobody sees them before the build, and the check of the delivery reads the result against the item and the tasks.

## Depends on
- `work-has-one-place-and-owner`: the planner that writes the tasks after your yes is started there.

## Capability: owner-approvals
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
- THEN the ask gives the item (what is wanted, why this is the least that does it, and the exact text of any requirement added, changed or removed), the parts affected, the three ratings and the actions that need the owner's yes; it holds no tasks and leaves no choice of design open, and ends with what a yes does: the work is built, checked, merged and published as the project's policy says, with no further ask; then the choice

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

## Capability: proportion
### Changed requirements
#### Requirement: The ratings decide which steps are done (R3)
Which steps a piece of work goes through, how far its research goes and where the owner is asked follow from its ratings.

##### Scenario: Simple work
- WHEN risk and openness are rated low and reach is rated low or middle
- THEN the work takes the simple path: one ask that holds what is wanted, tasks written after the owner's yes and not put to them, no review of the plan, a check of the delivery, and a report at the end

##### Scenario: Other work
- WHEN any rating is higher than the simple path allows
- THEN the owner approves what is wanted and its plan, a fresh reviewer reviews the plan before any task is carried out, and the owner accepts the change at the end

##### Scenario: An item on either path
- WHEN a piece of work is planned, on either path
- THEN it has a wanted item, and the path follows the ratings alone

##### Scenario: Nothing is built before a yes
- WHEN work is on either path
- THEN nothing is built before the owner's yes to what is wanted and to how it will be built

##### Scenario: Research beyond the repository
- WHEN research is planned
- THEN the lower of the ratings for openness and risk decides it: at low, none; at middle, a short look for established practice; at high, the alternatives are compared from outside sources, or new evidence is gathered

##### Scenario: A rating rises on the simple path
- WHEN a rating rises so that the work no longer fits the simple path
- THEN the work leaves it: the plan is reviewed before anything more is built, and the owner is told

##### Scenario: A part the ask did not name
- WHEN the tasks of simple work would change a part that the ask did not list among the parts affected
- THEN the work stops before that part is changed, and the owner is asked about it

## Capability: review
### Changed requirements
#### Requirement: Everything written is checked at least once, and the ledger attests to it (R1)
Every part of a plan and every part of a delivery is checked before it is relied on, and the plan's ledger holds an entry that says so.

##### Scenario: A plan is written
- WHEN the plan of work beyond the simple path is approved and its tasks are written
- THEN the plan is reviewed, and the review is recorded in the ledger, before any task is carried out

##### Scenario: A delivery is made
- WHEN the tasks are delivered
- THEN the delivery is checked, and the check is recorded in the ledger, before the owner is asked to accept it, or on the simple path before it is merged

##### Scenario: Tasks on the simple path
- WHEN the tasks of simple work are written
- THEN no separate review of them is made and they are not put to the owner; the check of the delivery reads the result against the item and against them

##### Scenario: A correction after a review
- WHEN a plan or a delivery is corrected after a review and the meaning is unchanged
- THEN the planner writes what was corrected on the finding's own line, no separate review entry is written, and the correction is read by the next review of the delivery

##### Scenario: A correction that replaces most of the plan
- WHEN a correction replaces more than half of the approved meaning
- THEN the plan is new: planning starts again in a fresh context, and its review is a first review

##### Scenario: A correction that changes most of the delivery
- WHEN a correction changes again more than half of the delivered lines
- THEN the delivery is reviewed as if for the first time

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-08
- session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
- authority: Appprbe
- base: 8bde219f476b0001935f5eee53b252dc8b0b8f30
- summary: Simple work is approved by its item alone
- status: wanted
- note:
