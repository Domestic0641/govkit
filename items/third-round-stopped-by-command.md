# The kit stops a third correction round and asks the owner

## Why
After two rounds of review findings since your last answer, the agent should stop and come back to you, but only a written rule says so. In an unattended run nothing stops the agent from correcting and re-reviewing a third, fourth or fifth time.

## Contributes to
- review: the limit on correction rounds is held by the kit's command, so a review loop cannot run on without the owner.
- Objective: Owner's time and Cost: the owner does not have to watch the agent to stop a loop of corrections, and a change that keeps failing comes back to the owner before it costs more rounds.

## What changes
- After a third review with findings since your last recorded answer, the kit refuses to send the work back for another correction until you have answered.
- The count is read from the change's own record of reviews and of your answers; no separate counter is kept that could drift.
- Plan reviews and delivery reviews count together: two rounds on the plan and one on the delivery make three.
- Your answer at that stop is recorded with the change, and the count starts again from it.

## You will see
- When it happens, the agent stops and shows you what keeps failing and why, and asks how to go on, instead of starting another round.
- The change's record shows your answer at that stop, in your words.

## Not included
- A finding raised by a worker while doing the tasks, or a blocker, is not a round; only reviews that send the work back count.
- No change to how findings are raised, settled or reviewed.
- No limit on how often you may let the work go on after you have answered.

## Depends on
none

## Capability: review

### Changed requirements

#### Requirement: After two rounds of findings the owner is asked (R8)
A plan or a delivery is not sent back for correction a third time without the owner, and the kit refuses it whether or not the agent remembers the rule.

##### Scenario: A third round
- WHEN the change has been sent back with findings by two reviews since the owner last answered on it, and a third review finds findings again
- THEN the kit refuses to send the work back for correction until the owner answers
- THEN the planning session shows the owner what keeps failing and why, and asks how to go on

##### Scenario: Plan and delivery count together
- WHEN one review of the plan and one review of the delivery have sent the change back since the owner last answered, and the next review has findings
- THEN that is the third round, and the owner is asked

##### Scenario: Only reviews count
- WHEN a worker returns a finding during the work, or an action is blocked
- THEN that is not a round of findings

##### Scenario: The owner answers
- WHEN the owner answers on the change, and the answer is recorded with the change
- THEN the count starts again from that answer

##### Scenario: No separate counter
- WHEN the kit needs the count
- THEN it reads it from the change's record of its reviews and of the owner's answers, and keeps no count of its own

## Follow-ups taken up
- a-command-counts-correction-rounds-since-20261205

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-05
- session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
- authority: Yes
- base: 2213544e595c5ea9b172ce699cf1e2196efa7aab
- summary: The kit itself refuses a third correction round since the owner's last answer, counted from the change's record, and asks the owner.
- status: wanted
- note:
