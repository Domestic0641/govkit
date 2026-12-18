# Accept reviewed item revisions at completion

## Why
When a review-first change revises its item before review and commits that reviewed revision at plan approval, completion still compares against the pre-approval item version and falsely refuses with plan-moved.

## Contributes to
- completion: Aligns completion's item-change check with execute and delivery review so an approved, reviewed item revision can be accepted and merged.
- Objective: Outcome and Owner's time — unblocks accepting completed review-first changes without redundant plan re-review cycles.

## What changes
- Completion checks whether an item changed since the owner approved the plan's reviewed item version, matching what execute and delivery review already check.
- Any item change made after plan approval (or after review when no later plan approval recorded item versions) is still refused at completion.
- A dropped item is still refused at completion.

## Why this is the least
Only completion's item-version lookup differs from the rest of the lifecycle; fixing that single check unblocks review-first completion without altering any other gate.

## You will see
- A review-first change whose item was revised before review and committed on plan approval passes completion's check and merges on acceptance, while an item edited after plan approval is still refused.

## Not included
- Changing how plan reviews record item drafts or how execute and delivery review check them.
- Any other completion follow-ups or workflow changes.

## Depends on
none

## Capability: completion
No requirement changes: aligns completion's implementation with existing R1 and R6 so approved, reviewed item revisions are not falsely refused as moved.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-17
- session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
- authority: Yes , and skip review , execute in context, and then go right to checks and complete
- base: 667875bca147a139740995dc13b77d2d3d1a8933
- summary: Align completion item-change check with approved item versions on review-first plans
- status: dropped
- note: dropped: approve ALL (withdraw and drop completion-item-blob; its fix is already on main)
