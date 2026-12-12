# The delivery check reports a proof as failed when `grep -c` prints the expected 0, because grep exits 1 on no match; a proof written "prints 0" should be written to exit 0 (for example `! grep -q …`), or the planning card should say a proof must exit 0 when it holds

## Why it matters
a passing proof showed as "proof failed, task 8" and a reviewer has to reason it away

## What was seen
mechanical check, task 8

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
- date: 2026-12-09
- session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
- authority: none needed
- base: 3758ba0eb
- summary: The delivery check reports a proof as failed when `grep -c` prints the expected 0, because grep exits 1 on no match; a proof written "prints 0" should be written to exit 0 (for example `! grep -q …`), or the planning card should say a proof must exit 0 when it holds
- for: review
- seen-in: test-budget
- project: none
- status: taken
- note: taken: delivery-convergence (the owner said: Approve and hold)
