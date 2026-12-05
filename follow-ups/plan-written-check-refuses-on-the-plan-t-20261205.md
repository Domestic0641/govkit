# plan written --check refuses on the plan template's placeholder task before the tasks are due, so the Meaning cannot be checked for the owner until that block is deleted.

## Why it matters
The card says to check the Meaning and ask before writing tasks; the template's own task block makes the check fail on Read, Realizes and numbering instead of reporting tasks not yet written.

## What was seen
Planning intent-ask-from-items, 2026-12-05: the first plan written --check listed the template task's problems; deleting the '### <n>. <task>' block let it report 'tasks not yet written' and print the ask.

## Owner's words
none yet

## Possible approach
Treat an untouched template task as not yet written in checkPlanRefs, as checkPlan already does for the Tests and Documentation placeholders.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a245eb-2fba-7515-8603-14d895af5314
- authority: none needed
- base: 0fb24c318
- summary: plan written --check refuses on the plan template's placeholder task before the tasks are due, so the Meaning cannot be checked for the owner until that block is deleted.
- for: owner-approvals
- seen-in: intent-ask-from-items
- status: dropped
- note: dropped: Yes (delivered directly in the commit after aa7ac71ba, batch 3)
