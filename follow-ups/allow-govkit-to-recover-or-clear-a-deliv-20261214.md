# Allow govkit to recover or clear a delivery check orphaned by a server restart

## Why it matters
After a server restart, a background delivery check stays stuck in uncertain state; deliver-check refuses to start a new one and next --timed does not clear it, with no CLI recovery path

## What was seen
simple-revision-no-extra-stop run 0011-722d6af9 stuck at 4219 s after server restart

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
- session: d53af222-c558-4ae0-8a6b-896032d6d81c
- authority: none needed
- base: 5ecc0b25d
- summary: Allow govkit to recover or clear a delivery check orphaned by a server restart
- for: review
- seen-in: simple-revision-no-extra-stop
- project: none
- raised-by: agent
- status: done
- note: done: Yes any of the follow ups that were addressed directly
