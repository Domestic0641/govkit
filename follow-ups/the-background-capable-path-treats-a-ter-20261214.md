# The background-capable path treats a terminal foreground run as not something to adopt, so an explicit background check can rerun unchanged inputs after a prior direct foreground check

## Why it matters
this follows the pinned wake case's live-generation expectation, while the current-result requirement asks for reuse of authenticated terminal results across unchanged inputs

## What was seen
`govkit/bin/lib/deliver.mjs` `initiateCheck` and `tests/govkit/delivery-run.test.mjs` `coordination: check wake` versus `coordination: current result`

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
- session: 6fbd2b90-8523-4586-9329-f04b3040259d
- authority: none needed
- base: 78f51651b
- summary: The background-capable path treats a terminal foreground run as not something to adopt, so an explicit background check can rerun unchanged inputs after a prior direct foreground check
- for: new capability
- seen-in: delivery-check-coordination
- project: none
- raised-by: agent
- status: open
- note: open: Yes
