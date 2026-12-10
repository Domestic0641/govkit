# Follow-ups are leveraged, merged and cleaned up in Phase 1

## Why
Today, follow-ups are skipped on simple and in-place work, there is no way to merge duplicate follow-ups into one, and open follow-ups pile up instead of actively feeding and cleaning up the planning queue.

## Contributes to
- planning: makes follow-ups a first-class input to Phase 1 on every path and adds merge, duplicate-warning, and cleanup support at the single Phase 1 stop.
- Objective: Self-improvement and Owner's time: noticed improvements reliably feed new items and duplicates are cleaned up without extra owner stops.

## What changes
- Phase 1 planning always reads and accounts for open follow-ups on every path (including simple and in-place work), pulling relevant ones into the proposed items and order.
- A follow-up can be merged into another follow-up, recording where it went and preserving what it added on the kept follow-up.
- Adding a follow-up warns when a similar open follow-up already exists, and a follow-up raised by the owner keeps its owner-raised mark.
- Offered follow-ups and duplicate or obsolete open follow-ups are put to the owner for keep, merge, or drop in the same Phase 1 approval stop.

## Why this is the least
Reading follow-ups unconditionally in Phase 1 without a merge/dedupe action would still leave duplicates accumulating, while adding merge without Phase 1 visibility would leave simple work ignoring follow-ups.

## You will see
- Every Phase 1 approval accounts for open follow-ups, even for simple or in-place work, and bundles keep/merge/drop recommendations into the same ask.
- Merging a duplicate follow-up records its target and folds its extra detail into the kept follow-up.
- Adding a follow-up similar to an existing open one prints a warning naming the similar follow-up.

## Not included
- Filtering which follow-ups `start` prints by capability or on-demand fetching (already covered by `starts-show-only-what-is-needed`).
- Project-local custom follow-up kinds (`project-local-kinds-of-follow-up-for-exa-20261209`).

## Depends on
- two-phase-path-driven-planning: builds Phase 1 follow-up hygiene on the redesigned Phase 1 card and approval template.

## Capability: planning

### Changed requirements

#### Requirement: Every opportunity to improve is offered as a follow-up (R5)
The agent looks for what could improve the project or the way it works, and offers each thing it finds to the owner as a follow-up; none joins the work in hand by itself.

##### Scenario: Something is noticed
- WHEN the agent notices a bug, or a way the project or its way of working could be better, that belongs to other work
- THEN it offers a follow-up for the capability it belongs to, saying what was seen and why it matters, and carries on with what it was doing; if a similar open follow-up exists, the command warns and names it

##### Scenario: The agent is asked
- WHEN a task's evidence or a review is recorded
- THEN the record asks what could be improved, and each answer is offered as a follow-up

##### Scenario: The owner decides
- WHEN a follow-up is offered
- THEN it is kept only if the owner agrees, and the owner's words are recorded with it; a follow-up raised by the owner is marked as coming from the owner and keeps that mark

##### Scenario: New work is planned
- WHEN Phase 1 planning works out what is wanted, on any path
- THEN it always reads the open follow-ups, takes up those that fit into the items and their order, and puts offered, duplicate or obsolete follow-ups to the owner to keep, merge or drop in the same Phase 1 ask

##### Scenario: A follow-up is taken up
- WHEN the owner approves an item that takes up a follow-up
- THEN the follow-up is marked taken and names the item

##### Scenario: A follow-up is merged into another
- WHEN a duplicate or overlapping follow-up is merged into another follow-up with the owner's approval
- THEN the merged follow-up records a disposition naming the kept follow-up, and the kept follow-up carries what the merged one added

## Follow-ups taken up
- a-follow-up-can-be-merged-into-another-i-20261207
- follow-up-add-warns-about-similar-follow-20261206
- a-follow-up-the-owner-raised-is-marked-a-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-10
- session: 7c7d76a9-2881-4e5f-b00d-41a038202192
- authority: i approve this. use deepseek provider but sounds good.
- base: 781201562f13a05d3c34860db3270472ef81db2b
- summary: Follow-ups are leveraged, merged and cleaned up in Phase 1
- status: wanted
- note:
