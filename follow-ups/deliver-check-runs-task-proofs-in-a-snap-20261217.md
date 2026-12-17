# deliver-check runs task proofs in a snapshot without node_modules even when project check passes; loop fails with null profile on worker model override

## Why it matters
Blocks delivery-review passed route on Node/TypeScript projects whose task proofs run npm run build / tsc, and blocks govkit loop when worker model is overridden via govkit models set

## What was seen
antigravity-approval run 0005-512f1148 (project check passed in 116.2s, tasks 1-4 and 6 exited 127 tsc: not found) and loop-20261217042001 (bad-loop-hand: null profile)

## Owner's words
"2 and log the bug with govkit"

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
- date: 2026-12-17
- session: db6ff9bf-2fc6-42f3-89ac-93b3ca8ba885
- authority: 2 and log the bug with govkit
- base: 33217ef27
- summary: deliver-check runs task proofs in a snapshot without node_modules even when project check passes; loop fails with null profile on worker model override
- for: new capability
- seen-in: direct work
- project: antigravity-approval
- raised-by: owner
- status: done
- note: done: Yes any of the follow ups that were addressed directly
