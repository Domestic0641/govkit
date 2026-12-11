# Reviewed-plan approval reflects work already built

## Why
The reviewed-plan form promises a build even when every current task already has valid delivery evidence.

## Contributes to
- owner-approvals: The reviewed-plan form accurately describes what a yes does.
- Objective: Outcome, by making clear what the owner is approving.

## What changes
- With valid evidence for every current task, the form says the work is already built and no further build is planned.
- Approval lets the work proceed toward final acceptance; it does not itself merge the change or grant a timing exception.
- The existing future-build wording stays when implementation remains.

## Why this is the least
Only the reviewed-plan form needs to distinguish the two states; changing just one line would leave contradictory wording.

## You will see
- Focused regression checks for the already-delivered and not-yet-delivered forms.

## Not included
- Changes to approval guards or comparisons, timing limits, or handoffs.
- Changes to the original handoff branch.

## Depends on
none

## Capability: owner-approvals
No requirement changes: this corrects the form to state what a yes does, as already required.

## Follow-ups taken up
- show-an-accurate-approval-ask-when-a-sim-20261211

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-11
- session: 01a26554-c226-73cc-b1b4-04c7d6f1aacc
- authority: Approve
- base: f9b09c87da50fef6e649fafd7e9a637d95582f02
- summary: Reviewed-plan approval reflects work already built
- status: wanted
- note:
