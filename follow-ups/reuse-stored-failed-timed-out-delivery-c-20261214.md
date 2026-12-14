# Reuse stored failed/timed-out delivery checks in `initiateCheck` and write full check text in `finishRun`

## Why it matters
prevents `deliver-check` from looping on a failed background check and preserves failure details in the run record, but belongs in its own change rather than inside `draft-plan-open`

## What was seen
`govkit/bin/lib/deliver.mjs` lines 670, 835, 883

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
- session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
- authority: none needed
- base: 74fdcf580
- summary: Reuse stored failed/timed-out delivery checks in `initiateCheck` and write full check text in `finishRun`
- for: review
- seen-in: draft-plan-open
- project: none
- status: dropped
- note: dropped: Yes
