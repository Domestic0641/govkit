# Temporarily raise this project’s test budgets

## Why
Passing checks repeatedly need timing exceptions even when the code is unchanged.

## Contributes to
- review: keep reporting test times against realistic temporary budgets.
- Objective: Owner's time: reduce repeat approvals for timing variations.

## What changes
- Raise the per-file limit from 60 to 150 seconds.
- Raise the suite target from 180 to 360 seconds.
- Keep measuring times and flagging overruns. Restore the original values when the in-memory testing work is delivered, as a separate settings edit.

## Why this is the least
Both limits are exceeded independently. Changing just two values keeps every test and the existing checks.

## You will see
- A 125-second file and a 288-second suite are within budget.

## Not included
- No automatic reset, test changes, monitoring changes or changes to other projects.

## Depends on
none

## Capability: review
No requirement changes: only this project's configured values change.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-12
- session: 01a267cb-834a-7053-a7dc-cc65c4207ca3
- authority: Yes
- base: 10aa4c2fa979ee48ba84ea74580d6d3fa6fbf5a3
- summary: Temporarily raise this project’s test budgets
- status: wanted
- note:
