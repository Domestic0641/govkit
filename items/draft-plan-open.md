# Draft plan Meaning when change branch has no plan yet

## Why
Today, creating a new plan draft on a change branch that is already open assumes the Meaning is already approved even when no plan file exists yet, blocking pre-open change branches from drafting their Meaning.

## Contributes to
- planning: Allows a pre-open change branch without an existing plan file to draft its Meaning through the normal plan drafting path.
- Objective: Outcome — ensures the kit's planning command behaves as intended when drafting a plan on a pre-open change branch.

## What changes
- When creating a new plan draft on an open change branch, the kit treats the Meaning as already approved only when the branch's plan file actually exists.
- When the change branch is open but has no plan file yet, creating a new plan draft falls through to drafting the plan's Meaning.
- Existing behavior when the plan file already exists on an open branch is unchanged.

## Why this is the least
Only the guard that decides whether a plan's Meaning is already approved needs to check for the plan file's existence; a smaller change would still block pre-open change branches from drafting their Meaning.

## You will see
- A focused test showing that creating a new plan draft on an open change branch without a plan file drafts the Meaning instead of claiming Meaning is already approved.
- A focused test showing that when the plan file exists on an open change branch, it still reports that Meaning is approved and points to the plan file for tasks.

## Not included
- Changes to how `stage` is computed or how change branches are opened.
- Changes to plan submission or task-stage validation beyond the new-plan draft check.

## Depends on
none

## Capability: planning
No requirement changes: this is a bug fix in how the planning command checks whether a plan's Meaning already exists on an open change branch.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-13
- session: 9eb1ac5a-25ab-47ef-ae34-b57616bc4302
- authority: Yes
- base: fa843adba36f9db62c96309267df310790161508
- summary: Draft plan Meaning when an open change branch has no plan file yet
- status: wanted
- note:
