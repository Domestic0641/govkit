# Reconcile what the execution loop accepts as a filing receipt

## Why it matters
the existing loop host returns `fileLoopEvidence`'s `filed` result but the loop engine expects `ok === true`, so this independent issue can stop a real loop even after evidence was written

## What was seen
`govkit/bin/lib/loop.mjs` filing gate and host adapter, and `govkit/bin/lib/hand.mjs` `fileLoopEvidence`; both contracts predate this diff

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
- date: 2026-12-13
- session: cec6751a-6686-4472-ae2a-bb8123845ce7
- authority: none needed
- base: 6e238a99a
- summary: Reconcile what the execution loop accepts as a filing receipt
- for: execution
- seen-in: convergence-hardening
- project: none
- status: taken
- note: taken: loop-filing-receipt (the owner said: Yes)
