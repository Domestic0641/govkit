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
- status: taken
- note: taken: kit-logic-testable-in-memory (the owner said: for the second item, as part of the planning will want comprehesnvie resarch not only into coding/architectural/design best practices and test driven development best practices but also agentic frameworks and how they ensure that agents align, review plans and implmentation with these standards. need to find a lightweight, minimum viable solution to ensure that all future projects hosted osgk are developed in a manner that doesnt result in this type of failures. also need research into the dagster etl project which has a much worse probelm in this regard and invetigate what contributed to that, what the probelms are and how govkit could prvent something like that happening in the future. YES)
