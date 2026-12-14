# The close after a filing exists in three places (`afterTakeIn`, `fileLoopEvidence`, and now recovery), each with its own `pid:` and `cannot` handling; the review already noted the duplication, and the new tests only pin the loop side.

## Why it matters
one helper would keep the retry, the skip and the report in one place

## What was seen
`govkit/bin/lib/hand.mjs` `afterTakeIn`, `fileLoopEvidence`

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
- session: 01a27257-66da-7078-bb34-791a2865e52e
- authority: none needed
- base: 8f050b5f3
- summary: The close after a filing exists in three places (`afterTakeIn`, `fileLoopEvidence`, and now recovery), each with its own `pid:` and `cannot` handling; the review already noted the duplication, and the new tests only pin the loop side.
- for: new capability
- seen-in: execution-loop-fixes
- project: none
- raised-by: agent
- status: open
- note: open: Acceptn
