# One call that answers several sections of a record

## Why it matters
In the second scratch run the agent wrote its own small helper to put text under each heading of a draft and used it at every stage, because record submit --section takes one section per call

## What was seen
govkit/docs/example-agent-run.md, steps 10, 15, 24, 30, 33; govkit/audit/scratch-test-20261205-second-log.md

## Owner's words
"Ok flag that helper as a follow up idea"

## Possible approach
One input where each heading is followed by its answer; the command places each answer and submits. Decide after the second measured change: reshape --section this way, or remove --section, --field and --omit if they go unused

## Not checked
Whether a stronger model does the same; whether a handed reviewer uses --section

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: Ok flag that helper as a follow up idea
- base: 93299603c
- summary: One call that answers several sections of a record
- for: new capability
- seen-in: direct work
- status: open
- note:
