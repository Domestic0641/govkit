# The approval ask is composed by the command, in plain headings, from the items and the plan

## Why
When the owner is asked to approve the intent, the agent today writes the
summary by hand, a second text beside the items that can drift from them.
The text put to the owner is also hard to read: it carries record file
names and section names, and the recommendation of what comes next sits
before the plan it refers to. The owner wants the command to compose the
ask from the items and the plan, under plain headings, with what a yes
does at the end.

## What changes
- At the intent, the command composes the text put to the owner: for each
  item, a block headed with its number and title, giving its capability
  (new or existing), what it depends on, its Why, What changes and Not
  included. A new capability is explained once, before the items.
- The text ends with what a yes does: the items recorded, their order, and
  the recommendation of what comes next, in the agent's words.
- When one small item is asked together with its plan, the item comes
  first, then how it will be built (the plan's summary bullets, what
  changes where and how it is reviewed), then what a yes does, once.
- No record file names or section names such as "Executive summary" are
  printed; the agent writes no summary of its own, and what is recorded as
  shown is what the command printed.

## Not included
- Asking the intent and the meaning in one route for one small item: that
  stays the follow-up `for-one-small-item-the-intent-and-the-me-20261205`.
- Showing an item's requirements and scenarios in the ask; the owner may
  ask for the full text, as now.
- What the plan's summary says: the plan file keeps its sections; only the
  way the ask prints them changes.

## Depends on
none

## Capability: owner-approvals

### Changed requirements

#### Requirement: An approval is a plain summary (R1)
Every approval planning asks of the owner is a plain summary under plain headings, composed by the command from the records, and the summary is what is recorded as approved.

##### Scenario: An intent to approve
- WHEN the owner is asked to approve an intent
- THEN the command composes the ask from the items: for each item a block headed with its number and title, giving its capability marked new or existing, what it depends on, its Why, What changes and Not included; and last, what a yes does: the items recorded, their order and the recommendation of what comes next

##### Scenario: A new capability
- WHEN the intent proposes a new capability
- THEN it is explained once, before the items, with what it is

##### Scenario: A meaning to approve
- WHEN the owner is asked to approve a meaning
- THEN the ask gives the plan's summary bullets, what changes where and how it will be reviewed, and ends with what a yes does

##### Scenario: One small item with its plan
- WHEN one small item is asked together with its plan
- THEN the item comes first, then how it will be built, then what a yes does, once, at the end

##### Scenario: No record names in the ask
- WHEN the ask is printed
- THEN it holds no record file names and no section names such as "Executive summary"

##### Scenario: A summary written by hand
- WHEN the agent has written its own text where the summary goes
- THEN the command replaces it with the composed text, and that is what the check prints and the approval records as shown

##### Scenario: The full text is not shown
- WHEN the owner is not shown the full record text
- THEN the summary is recorded with the approval; the owner may ask to see the full text

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-05
- session: 01a245eb-2fba-7515-8603-14d895af5314
- authority: Yes.
- base: 0fb24c3182bba5388b18f0fffcc55cd7316c4976
- summary: The approval ask is composed by the command from the items and the plan, under plain headings, with what a yes does at the end; the agent writes no second summary.
- status: wanted
- note:
