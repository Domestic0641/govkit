# proportion

## Requirements

### Requirement: Work is rated for risk, openness and reach (R1)
Every piece of work is rated low, middle or high on three factors, and the owner sees the ratings with their reasons in every ask.

#### Scenario: Risk
- WHEN risk is rated
- THEN three questions are answered: can the work be undone, would a mistake be noticed at once, and how much do the project's objectives stand to gain or lose on the work being done well; the worst answer is the rating

#### Scenario: A check or a guard is weakened
- WHEN the work weakens or removes a check or a guard
- THEN its risk is at least middle

#### Scenario: Harm that cannot be undone or falls outside the project
- WHEN the work cannot be undone, or a mistake in it would affect other people, other projects, live data, money or anything published
- THEN its risk is high

#### Scenario: Openness
- WHEN openness is rated
- THEN it is rated for the problem as the owner brings it: low when the problem allows one obvious answer, middle when it allows a few, high when it allows many or the problem itself is still to be defined; choosing an answer does not lower it

#### Scenario: Reach
- WHEN reach is rated
- THEN it counts the parts of the project the work touches that are in use and depend on each other: low for one part, middle for a few or for one part that others depend on, high for many or for a part that everything uses; removing what nothing uses adds no reach

#### Scenario: A requirement change
- WHEN the work adds, changes or removes a requirement
- THEN it is rated by the same questions as any other work, asked of what that requirement governs

#### Scenario: Who rates
- WHEN work is rated
- THEN the session that plans it rates it, never the worker that will carry it out

(plan `levels`)

### Requirement: A rating follows the facts (R2)
The ratings for what is starting now are given at the end of Phase 1 once items are shaped, made firm once the parts the work affects are listed, and after the owner's yes are raised by the agent and lowered only by the owner.

#### Scenario: Rating at the end of Phase 1
- WHEN Phase 1 has situated the request and shaped the items
- THEN the item or items recommended to start now are rated for risk, openness and reach, each with its own line of reason, before the owner is asked to approve what is wanted; future queued items need not be rated yet

#### Scenario: The ask about what is wanted
- WHEN the owner is asked to approve what is wanted before a plan exists
- THEN the ask shows the ratings for what is starting now, each with its reason, and what follows from them after a yes

#### Scenario: At the ask
- WHEN the owner is asked to approve a plan
- THEN the parts the work affects have been listed, reach is rated from that list and risk from the way chosen, and the ask shows the three ratings, a line of reason for each, and what follows from them after a yes; the owner's yes covers the ratings

#### Scenario: Simple work after the yes
- WHEN the planner of simple work has listed the parts the work affects
- THEN it sets the three ratings firm from that list and the way chosen, with a line of reason for each; ratings that still fit the simple path need no ask, and the report at the end gives them

#### Scenario: A new fact
- WHEN a fact shows after the owner's yes that a rating is too low
- THEN the agent raises it and records why, the steps the higher rating calls for are done before the work goes on, and the owner is told at the next ask or report

#### Scenario: A rating that looks too high
- WHEN the agent finds after the owner's yes that a rating is too high
- THEN it says so and why, and the rating stays until the owner lowers it

#### Scenario: Cost alone
- WHEN the only reason for a lower rating is that the work would be cheaper
- THEN the rating stays as it is

#### Scenario: The owner names the simple path
- WHEN the owner says that a piece of work is to take the simple path
- THEN it does, their words are recorded as the reason for the path, and the ratings stay as they were rated

#### Scenario: The owner sets a rating
- WHEN the owner says to raise or lower a rating
- THEN it is changed at once, the owner's words are recorded with it, and nothing already approved is approved again

(plan `planning-redesign`)

### Requirement: The ratings decide which steps are done (R3)
Which steps a piece of work goes through, who plans and checks it, how far its research goes and where the owner is asked follow from its ratings and are enforced by code in the rendered card, templates and route checks.

#### Scenario: Simple work
- WHEN risk and openness are rated low and reach is rated low or middle
- THEN the work takes the simple path: one ask, about what is wanted; at the owner's yes a planner lists the parts affected and writes the tasks, which are not put to the owner and are not reviewed; the planner checks the delivery, and the work is merged and reported with no further stop unless it is blocked

#### Scenario: Simple work small enough to do in place
- WHEN simple work is rated low on all three, changes only wording in a document or the value of a setting, in one or two files of the kinds the project lists as safe to edit in place, changes no requirement and no code, and one look or one command shows that it is right
- THEN after the owner's yes the session that took the request makes the edit itself, with no planner, no tasks and no worker, checks it, merges it and reports; the in-place mark is re-checked against the drafted item before the ask

#### Scenario: Work in place turns out larger
- WHEN work being done in place needs a third file, a file outside the project's list, a change to code or to a requirement, or more than one look or one command to show it right
- THEN the session stops before it goes further, the work goes to a planner as simple work or by the path its ratings then give, and the owner is told

#### Scenario: The kit checks what was done in place
- WHEN work done in place is to be merged
- THEN the kit compares the change with the test, reading the project's list as it stood before the change, and refuses to merge as done in place a change that touches a requirement, a file outside that list or more than two files, or that changes the list itself, the project's check or its publishing setting

#### Scenario: A plan of simple work outside its item
- WHEN the plan of simple work would do something its item does not say, or something the item lists as not included
- THEN nothing is built, and the plan is put to the owner for approval

#### Scenario: Other work
- WHEN any rating is higher than the simple path allows
- THEN the owner approves what is wanted and its plan, a fresh reviewer reviews the plan before any task is carried out, and the owner accepts the change at the end

#### Scenario: A plan with a design choice
- WHEN work is beyond the simple path and its openness is rated middle or high
- THEN the owner is asked to approve the plan before its review, the tasks are written and the plan reviewed after the yes, and the owner is not asked again before acceptance unless the review changes what they approved

#### Scenario: A plan with no design choice
- WHEN work is beyond the simple path and its openness is rated low
- THEN the tasks are written and a fresh reviewer reviews the plan first, its findings are settled, and the owner is then asked once to approve the reviewed plan

#### Scenario: An item on every path
- WHEN a piece of work is planned, on any path
- THEN it has a wanted item, and the path follows the ratings alone

#### Scenario: Nothing is built before a yes
- WHEN work is on any path
- THEN nothing is built before the owner's yes: on the simple path the yes to what is wanted, beyond it the yes to the plan

#### Scenario: Research beyond the repository
- WHEN research is planned
- THEN the lower of the ratings for openness and risk decides it: at low, none; at middle, a short look for established practice; at high, the alternatives are compared from outside sources, or new evidence is gathered

#### Scenario: A rating changes the path
- WHEN a rating change during planning switches the work to a different path
- THEN the rating command immediately prints the re-rendered Phase 2 card for the new path and updates the required plan sections; nothing more is built until any newly required review and owner approval are done

(plan `planning-redesign`)

### Requirement: Every path leaves the same trace (R4)
On every path the records hold the owner's words, the ratings, the parts affected, the tasks, the evidence, the check of the delivery and the cost, and nothing the ratings do not call for; work done in place has no tasks, and its record holds the change made instead.

#### Scenario: The record of simple work
- WHEN work is done on the simple path
- THEN its item says what is wanted, with the exact text of any requirement it adds, changes or removes and why this is the least that does it, and its plan lists the parts affected and the tasks; with the evidence, the check and the cost that is its whole record

#### Scenario: The record of work done in place
- WHEN simple work is done in place
- THEN its item says what is wanted and why this is the least that does it, and its record holds the owner's words, the ratings, the files changed, what the look or the command and the project's check showed, and the cost; no tasks are written for it, and that is its whole record

#### Scenario: A step that is not due
- WHEN the ratings do not call for a step, such as research beyond the repository, a comparison of alternatives or a review of the plan
- THEN the agent is not shown that step, and no record carries a section for it

#### Scenario: What a record must hold
- WHEN an action's record is checked before the action may go on
- THEN it is checked against the sections the work's ratings call for: every one of those must be answered, and no other is asked for

#### Scenario: A worker on the simple path
- WHEN a task of simple work is handed to a worker
- THEN the worker is started through the kit, as for any other work: the owner can see its session, named by its role, and its cost is measured

(plan `simple-work-approved-by-its-item`)
