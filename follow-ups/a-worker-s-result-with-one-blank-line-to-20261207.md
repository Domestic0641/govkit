# A worker's result with one blank line too many between entries fails to parse, and a failed hand-over cannot be taken again after the file is corrected

## Why it matters
A 40-minute worker result was refused for a stray blank line; the planner reset the hand's local status to have it read again

## What was seen
profiles, hand tasks-20261207203221

## Owner's words
none yet

## Possible approach
Split entries on a rule line with any blank lines around it; let hand wait re-read a failed result

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
- authority: none needed
- base: 34fd53770
- summary: A worker's result with one blank line too many between entries fails to parse, and a failed hand-over cannot be taken again after the file is corrected
- for: execution
- seen-in: profiles
- project: none
- status: open
- note: open: yes [to: accept and merge, keep the eleven follow-ups open, and remove the host's four role lines after the merge]
