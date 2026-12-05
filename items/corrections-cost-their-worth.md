# A correction costs what it is worth: the planner corrects planning records (where the meaning is unchanged) and small delivery defects itself with no stop, decides what each finding touches, and re-reviews corrections in its own context unless the plan becomes effectively new.

## Why
When a review finds something, fixing it costs what the finding is worth.
The planning session decides what each finding touches, from the
reviewer's reading, and writes why. A correction to any planning record
that leaves the protected meaning alone, such as an implementation detail
or a wording detail, is made by the planner with no stop for the owner. A delivery defect goes to the execute step, where the planner
fixes it itself if it is small, or hands it to a worker like any task. The
corrections are then re-reviewed in the planner's own context, against the
earlier findings and what changed. Only a correction that replaces more
than half of the approved meaning makes the plan new, with a fresh first
review.

## What changes
- (see Why; written before this layout)

## Not included
First reviews: still made by a fresh worker unless the whole change is a
small, bounded, low-risk edit. Resuming the earlier reviewer's session.
A record of its own for a re-send (no approval is written for one now).
Counting review rounds by command: the two-rounds rule stays as written.

## Depends on
none

## Capability: work-contexts

### Added requirements

#### Requirement: A correction goes only as far back as it must
The planning session settles what each review finding touches, and each correction goes back only to the step that must redo it.

##### Scenario: A finding is written
- WHEN a review writes a finding
- THEN the planning session settles whether it touches the meaning, the tasks or only the delivery, and writes why on the finding's line, saying so when it differs from the reviewer's reading

##### Scenario: A correction within the meaning
- WHEN a finding needs a planning record corrected and the correction leaves the protected meaning unchanged, being an implementation or wording detail
- THEN the planner corrects it, writes why the meaning is unchanged, and the plan goes back to review with no stop for the owner

##### Scenario: A correction that changed the meaning
- WHEN a re-review finds that such a correction did change the protected meaning
- THEN it is a finding, and the owner is asked

##### Scenario: A delivery-only finding
- WHEN a delivery review's finding needs only the delivery corrected
- THEN it goes to the execute step, with no plan review and no stop for the owner, and the fix is made in the planner's context if it is a small, bounded, low-risk edit, otherwise by a worker

##### Scenario: A finding that changes the meaning
- WHEN a finding needs the approved meaning changed
- THEN the planning session stops and asks the owner

### Changed requirements

#### Requirement: Fresh workers by default (R1)
Tasks and first reviews are done by a fresh worker, unless the work is a small, bounded, low-risk edit; a re-review of corrections is done in the planning session's context.

##### Scenario: A task that is not small
- WHEN a task is not a small, bounded, low-risk edit
- THEN it is handed to a worker, and its Where line says so

##### Scenario: A small task
- WHEN a task is a small, bounded, low-risk edit
- THEN the planning session may do it in its own context, and its Where line says why it qualifies

##### Scenario: A first review
- WHEN a plan, or a change's delivery, is reviewed for the first time
- THEN a fresh worker makes the review, given the work and its evidence and no summary from its author

##### Scenario: A small change
- WHEN the whole change is a small, bounded, low-risk edit
- THEN its reviews may be made in the planning session's context, and the plan says why it qualifies

##### Scenario: A re-review of corrections
- WHEN corrections go back to a review
- THEN the planning session re-reviews them in its own context, reading the earlier findings and what changed since

##### Scenario: A correction that replaces most of the meaning
- WHEN a correction replaces more than half of the approved meaning
- THEN the plan is new and its review is a first review

## Follow-ups taken up
- delivery-review-findings-that-need-only-20261205
- a-re-review-is-bounded-to-what-changed-o-20261205
- a-re-review-resumes-the-first-reviewer-s-20261205 (answered by a re-review in the planner's context instead)
- a-plan-review-s-findings-on-the-tasks-al-20261204
- a-re-send-of-corrected-tasks-is-recorded-20261205 (answered: a re-send already records no approval; its budget-stop part is left)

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
- summary: A correction costs what it is worth: the planner corrects planning records (where the meaning is unchanged) and small delivery defects itself with no stop, decides what each finding touches, and re-reviews corrections in its own context unless the plan becomes effectively new.
- status: wanted
- note:
