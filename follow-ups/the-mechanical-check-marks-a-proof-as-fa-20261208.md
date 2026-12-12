# The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for

## Why it matters
it raises a false "proof failed" flag every reviewer has to explain away; a plan could write such proofs as `! grep -q …`, or the check could judge a proof by what it says it prints

## What was seen
the mechanical check of this review, task 3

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
- session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
- authority: none needed
- base: 6dd9405de
- summary: The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for
- for: review
- seen-in: move-helper-fixes
- project: none
- status: taken
- note: taken: delivery-convergence (the owner said: Approve and hold)
