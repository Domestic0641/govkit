# The delivery route runs the mechanical check even when no fresh reviewer is due, and the next `govkit start delivery-review` runs it again (its proofs are reused when the code is unchanged); a start that reuses the route's check outright would save the second pass

## Why it matters
the check is the slowest step of the delivery

## What was seen
task 5.2, `startReviewer`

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
- date: 2026-12-08
- session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
- authority: none needed
- base: 60e66c76c
- summary: The delivery route runs the mechanical check even when no fresh reviewer is due, and the next `govkit start delivery-review` runs it again (its proofs are reused when the code is unchanged); a start that reuses the route's check outright would save the second pass
- for: new capability
- seen-in: session-orchestration
- project: none
- status: taken
- note: taken: delivery-convergence (the owner said: Approve and hold)
