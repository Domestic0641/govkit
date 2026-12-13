# Confine scratch live-trial tool output to the disposable checkout

## Why it matters
A correct routed replay wrote temporary output to shared absolute /tmp paths despite an isolated registered workspace and a scope instruction. That weakens scratch teardown and risks collisions.

## What was seen
First counted run in govkit/audit/loop-filing-and-timeout-trial.md.

## Owner's words
none yet

## Possible approach
Use a scratch-private temporary boundary that the live subject cannot accidentally bypass, then verify its path and teardown.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-13
- session: 01a27065-3107-7757-ae27-cc4e680d9477
- authority: none needed
- base: 40f38c45d
- summary: Confine scratch live-trial tool output to the disposable checkout
- for: sessions
- seen-in: loop-filing-and-timeout
- project: none
- status: taken
- note: taken: live-convergence-proof (the owner said: Yes)
