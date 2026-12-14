# A hand left unresolved by an interrupted launch is settled only by a person looking in the host and stopping it; a later check cannot tell "no worker started" from "a worker started and is gone"

## Why it matters
the record has no session id after an interrupted launch, so nothing can be read back from the host

## What was seen
`govkit/bin/lib/hand.mjs` `handWait`, state `unknown` with no `ref`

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
- date: 2026-12-12
- session: 01a26a33-9be3-754f-9a65-f835e02bc163
- authority: none needed
- base: 84f17b99b
- summary: A hand left unresolved by an interrupted launch is settled only by a person looking in the host and stopping it; a later check cannot tell "no worker started" from "a worker started and is gone"
- for: sessions
- seen-in: atomic-task-slicing
- project: none
- status: dropped
- note: dropped: 1 - as long as we don't lose the evidence from these that could be rleevent to planning
