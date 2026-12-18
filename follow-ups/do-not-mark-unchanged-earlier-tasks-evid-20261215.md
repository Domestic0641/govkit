# Do not mark unchanged earlier tasks evidence-stale when a plan revision appends new tasks

## Why it matters
During fast-test-suite-under-2m, Tasks 1-6 were completed under plan review c3275f768; after revising the plan at 2a8fd473b to append Tasks 7-10, delivery-review: passed refused with evidence-stale on Task 1 even though Tasks 1-6 were unchanged and run 0008-b8de713b passed all 10 task proofs and the full project check.

## What was seen
fast-test-suite-under-2m delivery-review route passed at 36a2aeeae

## Owner's words
"This is a kit defect that must be repaired . But for now just waive and complete"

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
- date: 2026-12-15
- session: 65ad9f1c-3cea-4688-9065-b791f6d95033
- authority: This is a kit defect that must be repaired . But for now just waive and complete
- base: 36a2aeeae
- summary: Do not mark unchanged earlier tasks evidence-stale when a plan revision appends new tasks
- for: review
- seen-in: fast-test-suite-under-2m
- project: none
- raised-by: owner
- status: taken
- note: taken: loop-correctness-and-recovery (the owner said: yes)
