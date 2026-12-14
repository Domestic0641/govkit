# At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes

## Why it matters
On simple-work-approved-by-its-item the fourteen proofs took about 600 s beside a 290 s check that runs every one of their test files: one slow test file ran four times, another four, a third three, and then the whole suite ran them again. A check that takes 290 s of a 300 s limit will time out on a busy host and block a merge for no fault in the code

## What was seen
The delivery of simple-work-approved-by-its-item, 2026-12-09; the proofs' times in ledger entry 22, 'Proofs run'; govkit.yaml, check.timeout

## Owner's words
"Why is the project check taking 30 minutes ?!! [asked whether to record skipping a proof the project's check already runs as a follow-up in their name:] Yes"

## Possible approach
The mechanical check takes a proof as run when it is node --test over files the project's check also runs and the check passed; the suite's speed is the open follow-up on the 180 s target

## Not checked
How many past changes had proofs outside the project's check

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
- authority: Why is the project check taking 30 minutes ?!! [asked whether to record skipping a proof the project's check already runs as a follow-up in their name:] Yes
- base: f29a26d1d
- summary: At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes
- for: review
- seen-in: simple-work-approved-by-its-item
- project: none
- status: taken
- note: taken: delivery-check-coordination (the owner said: Yes)
