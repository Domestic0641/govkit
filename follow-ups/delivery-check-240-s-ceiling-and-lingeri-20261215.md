# Delivery-check 240 s ceiling and lingering heartbeat schedules kill healthy checks and waste planner turns

## Why it matters
5 task proofs plus npm test take ~6 min, so the 5-minute heartbeat wakes next --timed which kills and restarts the healthy run and leaves superseded schedules firing

## What was seen
During unified-execution-loop delivery-review, runs 0001-0004 were restarted by heartbeats and schedules 9d95c872, ae47b62e, 0b3610c9 kept firing after pass

## Owner's words
"yes"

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
- date: 2026-12-15
- session: 7dcc7df1-b11f-4f29-85ae-30ce6df7010e
- authority: yes
- base: ea82e05d8
- summary: Delivery-check 240 s ceiling and lingering heartbeat schedules kill healthy checks and waste planner turns
- for: sessions
- seen-in: unified-execution-loop
- project: none
- raised-by: owner
- status: taken
- note: taken: execution-cost-guard (the owner said: Yes to Both.i stopped the heartbeat so it won't get cancelled)
