# Tasks and both reviews are done by a fresh worker by default; only a small, bounded, low-risk edit is done or reviewed in the planning session's own context.

## Why
The planning session plans and decides; normal work and its checking are
done by fresh workers. A task is handed to a worker, and the plan review and
the delivery review are made by a fresh worker, unless the work is a small,
bounded, low-risk edit. The constitution's default for reviews (clause 13)
and its rule on where execution runs (clause 14) change to match.

## What changes
- (see Why; written before this layout)

## Not included
Research into finer criteria for what stays in the planning session's
context, and which model each role uses: a later item on model selection
and context management (offered as a follow-up). How a hand-over works.
Committing tests before the code when tasks are handed (its follow-up
stays open).

## Depends on
none

## Capability: work-contexts

### Added requirements

#### Requirement: Fresh workers by default
Tasks and both reviews are done by a fresh worker, unless the work is a small, bounded, low-risk edit.

##### Scenario: A task that is not small
- WHEN a task is not a small, bounded, low-risk edit
- THEN it is handed to a worker, and its Where line says so

##### Scenario: A small task
- WHEN a task is a small, bounded, low-risk edit
- THEN the planning session may do it in its own context, and its Where line says why it qualifies

##### Scenario: A plan or delivery review
- WHEN a plan is reviewed, or a change's delivery is reviewed
- THEN a fresh worker makes the review, given the work and its evidence and no summary from its author

##### Scenario: A small change
- WHEN the whole change is a small, bounded, low-risk edit
- THEN its reviews may be made in the planning session's context, and the plan says why it qualifies

## Follow-ups taken up
- the-execute-card-and-the-plan-s-where-li-20261204
- reviews-made-by-the-plan-s-author-in-its-20261204

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-04
- session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
- authority: Approve
- base: b80a089d040937d90d5c0d647c0f306bd12856fd
- summary: Tasks and both reviews are done by a fresh worker by default; only a small, bounded, low-risk edit is done or reviewed in the planning session's own context.
- status: wanted
- note:
