# A refused verification-run cleanup is never retried

## Why it matters
`removeChange` runs once, so storage kept for a check that was starting, running or uncertain stays on disk for good, and only `runNames` for status would show it

## What was seen
`forget` in `govkit/bin/lib/verification-run.mjs`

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
- date: 2026-12-13
- session: cec6751a-6686-4472-ae2a-bb8123845ce7
- authority: none needed
- base: e83fd1f1c
- summary: A refused verification-run cleanup is never retried
- for: new capability
- seen-in: convergence-hardening
- project: none
- status: dropped
- note: dropped: 1 - as long as we don't lose the evidence from these that could be rleevent to planning
