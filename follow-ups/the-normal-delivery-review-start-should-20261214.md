# The normal delivery-review start should print when its background check will next be read, as the explicit command does, so a session need not run `govkit deliver-check` to learn it

## Why it matters
the start prints the pending check but not its wake time, so the timing decision is invisible at the normal entry point

## What was seen
tests/govkit/delivery-run.test.mjs (task 2/7 work), where only `deliverCheckCommand`'s output carries `the next check is at …`

## Owner's words
none yet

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
- date: 2026-12-14
- session: 01a2729a-8bec-731d-b76b-e8e75b750a80
- authority: none needed
- base: 497e30b2c
- summary: The normal delivery-review start should print when its background check will next be read, as the explicit command does, so a session need not run `govkit deliver-check` to learn it
- for: sessions
- seen-in: delivery-check-coordination
- project: none
- raised-by: agent
- status: taken
- note: taken: all-failing-tests-visible (the owner said: for the second item, as part of the planning will want comprehesnvie resarch not only into coding/architectural/design best practices and test driven development best practices but also agentic frameworks and how they ensure that agents align, review plans and implmentation with these standards. need to find a lightweight, minimum viable solution to ensure that all future projects hosted osgk are developed in a manner that doesnt result in this type of failures. also need research into the dagster etl project which has a much worse probelm in this regard and invetigate what contributed to that, what the probelms are and how govkit could prvent something like that happening in the future. YES)
