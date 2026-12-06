# Any recorded owner words restart the round count, not only approvals and the answer at the stop

## Why it matters
The owner wants the count to run since their last turn, whatever they said; today only an approval, a completion or an owner-answer entry restarts it, so other answers mid-change (a blocker question, a level change, who reviews) do not.

## What was seen
Only approval and completion entries (action.mjs, the authority set at the owner stop) and owner-answer entries carry the owner's words as authority; a level change is a commit trailer, a reviewer override is on the reviewer line.

## Owner's words
"A"

## Possible approach
Record each owner answer the kit receives as ledger authority, or let roundsSince also read the owner's words from level trailers and reviewer lines.

## Not checked
Whether every owner answer in planning passes through a route that could record it.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
- authority: A
- base: 8880416eb
- summary: Any recorded owner words restart the round count, not only approvals and the answer at the stop
- for: review
- seen-in: correction-rounds-stop
- status: done
- note: done: Yea go ahead (done by the direct batch, commit on main of 2026-12-06)
