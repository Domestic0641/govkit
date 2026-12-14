# A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked`

## Why it matters
the plain-start fall-back is skipped when it would have been safe

## What was seen
research-20261208095010 and research-20261208095018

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
- date: 2026-12-08
- session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
- authority: none needed
- base: 95175a69a
- summary: A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked`
- for: sessions
- seen-in: session-orchestration
- project: none
- status: taken
- note: taken: execution-loop-runtime (the owner said: Yes)
