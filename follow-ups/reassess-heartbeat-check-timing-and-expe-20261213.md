# Reassess heartbeat check timing and expected work duration estimates

## Why it matters
Heartbeats meant to catch stuck or failed checks and loops are firing before normal runs finish, causing pointless planner wake-up turns and burning tokens.

## What was seen
Tasks 2, 3, and 4 in phase-one-follow-up-hygiene each triggered a 2x expected-time heartbeat (~5 min vs 2.2 min median) while actively making progress.

## Owner's words
"Follow up - the heartbeats which are meant to catch stuck or failed checks and loops are firing before the checks and loops actually finish normally , causing pointless planner turns and burning tokens. Important thst we reassess the timing is these and how the estimated length of work is calculated ."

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
- date: 2026-12-13
- session: f3050983-197d-4ad5-baab-a041f4936936
- authority: Follow up - the heartbeats which are meant to catch stuck or failed checks and loops are firing before the checks and loops actually finish normally , causing pointless planner turns and burning tokens. Important thst we reassess the timing is these and how the estimated length of work is calculated .
- base: c2fc9c0f4
- summary: Reassess heartbeat check timing and expected work duration estimates
- for: sessions
- seen-in: phase-one-follow-up-hygiene
- project: none
- status: taken
- note: taken: delivery-check-coordination (the owner said: Yes)
