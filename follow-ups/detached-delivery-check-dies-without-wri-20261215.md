# Detached delivery check dies without writing terminal state to run.json, causing next --timed to restart it in a loop

## Why it matters
When a detached deliver-check runner exits or exceeds its 240s ceiling without updating run.json from state=running, next --timed sees a dead ownerPid and spawns a new generation indefinitely instead of surfacing a timed-out/failed check

## What was seen
codebase-and-test-refactor delivery-check runs 0001-0004 hit ceiling=240 with dead ownerPid and state=running in run.json, causing next --timed to spawn generations 0002-0005

## Owner's words
"flag it for follow up"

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
- session: 4b785280-5dce-456c-ad66-87b6102e6f87
- authority: flag it for follow up
- base: 8caaebc26
- summary: Detached delivery check dies without writing terminal state to run.json, causing next --timed to restart it in a loop
- for: review
- seen-in: codebase-and-test-refactor
- project: none
- raised-by: owner
- status: taken
- note: taken: execution-cost-guard (the owner said: Yes to Both.i stopped the heartbeat so it won't get cancelled)
