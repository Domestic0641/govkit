# Several research workers can be out for one change at the same time, each on its own question, so that fact-finding for a plan runs side by side

## Why it matters
Today the kit refuses a second hand-over while a worker is out for the same change, so research questions for one plan are answered one after another or packed into one worker; planning session-orchestration waited on five research workers in turn

## What was seen
The owner, 2026-12-08: 'and can a planning or main session dispatch multipel conurrent workers?'; govkit/bin/lib/hand.mjs, the worker-out refusals of a hand-over; the plan session-orchestration listed 'Several workers out for one change at the same time' under Not included

## Owner's words
"A"

## Possible approach
Research first, since research workers only read and each writes its own report: allow several research hand-overs out for one target, take each result in under the draft's lock, and refuse a route until all are filed. Parallel task workers are a separate, harder piece (a copy of the folder each, and a merge). Pick up after the change one-place-and-owner, which reshapes who hands research on

## Not checked
Whether two take-ins into one research draft can collide today; what the app shows for several workers and their timers under one planner; the cost of several notices waking one planner

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-08
- session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
- authority: A
- base: b96a74c88
- summary: Several research workers can be out for one change at the same time, each on its own question, so that fact-finding for a plan runs side by side
- for: sessions
- seen-in: direct work
- project: none
- status: taken
- note: taken: research-workers-run-side-by-side (the owner said: Yes)
