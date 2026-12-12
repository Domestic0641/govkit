# The project check and long proofs run in the background: the command returns at once, the session is told when the run ends, and nothing that needs the result goes ahead without it

## Why it matters
the delivery check blocks the session for 4 to 9 minutes; the agent cannot talk to the owner or do other work, and the owner finds the waiting interrupts the workflow

## What was seen
the delivery review of small-tests-by-default, 2026-12-09: the check ran 283 s in the foreground, then was started in the background by hand with nothing to wake the session

## Owner's words
"Yes to follow ups"

## Possible approach
run the check on a fixed copy of the committed code, tell the session through the same notice as a finished worker with a timed check as backstop; a route that needs the result refuses until it has passed; also the pre-merge check and long worker proofs

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a25ad9-0321-762d-806d-ce009a234432
- authority: Yes to follow ups
- base: 36f61b7f4
- summary: The project check and long proofs run in the background: the command returns at once, the session is told when the run ends, and nothing that needs the result goes ahead without it
- for: execution
- seen-in: small-tests-by-default
- project: none
- status: taken
- note: taken: delivery-convergence (the owner said: Approve and hold)
