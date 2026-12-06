# Submitting a drafted plan reports its drafted item as not found, while the route check reads the drafts and passes

## Why it matters
Before the owner's first yes the item is only a draft; the receipt says the plan is incomplete (Items and How each scenario is shown wrong) though the check passes, so the planner is told to fix what is not wrong

## What was seen
govkit record submit correction-rounds-stop plan: 'the item third-round-stopped-by-command is not found; the items are none', and 'matches no scenario of the items'; govkit record new ... plan had filled the scenario rows from the same drafted item, and govkit route planning ... plan written --check passed

## Owner's words
none yet

## Possible approach
The plan's receipt reads drafted items from the drafts folder as the check does

## Not checked
Whether other receipts (purpose) have the same gap

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
- authority: none needed
- base: 2213544e5
- summary: Submitting a drafted plan reports its drafted item as not found, while the route check reads the drafts and passes
- for: records
- seen-in: correction-rounds-stop
- status: done
- note: done: Yea go ahead (done by the direct batch, commit on main of 2026-12-06)
