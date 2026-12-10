# When the owner approves the first item of a proposed sequence, the whole sequence is recorded, not only that item

## Why it matters
In dagster-etl old-paths-cleanup the main session proposed three wanted items in order (code and pointers, then requirements, then rules and documents). The owner chose to approve the first by itself; only that item was recorded, so the other two existed only in drafts and a hand-over brief, and the owner later asked why they were not recorded. A sequence the owner agreed to is a decision and should be in the repository.

## What was seen
dagster-etl 2026-12-09: records commit fc80b392f recorded only items/old-paths-code-and-pointers.md; the two later items were moved to /tmp and a second main session (requirements-without-a-kit) restarted them under a new plan with no record linking them.

## Owner's words
"Also kit defect : when you propose a sequence and I choose to work on the first item the whole sequence should be recorded . “ say yes to record this sequence and begin planning the next suggested item “"

## Possible approach
When intent approval covers fewer items than proposed, record the whole sequence (the later items as proposed or not-yet-approved items, or as follow-ups with their order and dependency) and word the ask as the owner put it: 'Say yes to record this sequence and begin planning the next suggested item.'

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a257f9-1957-72ab-9e29-321deac7deb2
- authority: Also kit defect : when you propose a sequence and I choose to work on the first item the whole sequence should be recorded . “ say yes to record this sequence and begin planning the next suggested item “
- base: f6d63824d
- summary: When the owner approves the first item of a proposed sequence, the whole sequence is recorded, not only that item
- for: new capability
- seen-in: direct work
- project: dagster-etl
- status: taken
- note: taken: two-phase-path-driven-planning (the owner said: i approve this. use deepseek provider but sounds good.)
