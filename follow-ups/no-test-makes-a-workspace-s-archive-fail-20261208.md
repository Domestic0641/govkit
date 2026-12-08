# No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered

## Why it matters
the case that covered it now leaves the change folder's workspace alone, so the busy-workspace path runs untested

## What was seen
one-place-and-owner task 11: hand-packets.test.mjs 'C withdrawn…' lost its 'kept: workspace wB (busy)' assertion

## Owner's words
none yet

## Possible approach
add a second workspace on the main folder that fails to archive in that case

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-08
- session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
- authority: none needed
- base: f7fd27eb2
- summary: No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered
- for: execution
- seen-in: one-place-and-owner
- project: none
- status: open
- note: open: Accept
