# Dispatch delivery-review remediation as one combined worker unit instead of reopening individual tasks

## Why it matters
Reopening many tasks and spawning separate cold workers for small surgical delivery-review fixes is excessive ceremony; a single remediation unit/worker (or warm session) should handle delivery corrections under a clear rule.

## What was seen
Delivery review round 1 of mechanical-gates-and-advance raised 7 small surgical findings spanning 9 tasks

## Owner's words
"I think the corrections should all be done in one worker by one worker, so I don't think there should be something where we reopen tasks. ... file a follow up on that, to make sure we have a rule."

## Possible approach
none

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: 903bbf9a-b599-4173-a11b-7296a1211999
- authority: I think the corrections should all be done in one worker by one worker, so I don't think there should be something where we reopen tasks. ... file a follow up on that, to make sure we have a rule.
- base: a03a45bae
- summary: Dispatch delivery-review remediation as one combined worker unit instead of reopening individual tasks
- for: execution
- seen-in: mechanical-gates-and-advance
- project: none
- raised-by: owner
- status: taken
- note: taken: loop-correctness-and-recovery (the owner said: yes)
