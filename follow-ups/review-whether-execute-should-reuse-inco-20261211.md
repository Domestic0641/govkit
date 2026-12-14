# Review whether execute should reuse incomplete task evidence

## Why it matters
the shared validity check can return partly done or blocked entries, which execute may count as already delivered; this change deliberately restricts its outcome filter to approval wording

## What was seen
`govkit/bin/lib/deliver.mjs` and `govkit/bin/lib/action.mjs`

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
- date: 2026-12-11
- session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
- authority: none needed
- base: 0d1c3ac5c
- summary: Review whether execute should reuse incomplete task evidence
- for: execution
- seen-in: accurate-reviewed-approval
- project: none
- status: dropped
- note: dropped: 1 - as long as we don't lose the evidence from these that could be rleevent to planning
