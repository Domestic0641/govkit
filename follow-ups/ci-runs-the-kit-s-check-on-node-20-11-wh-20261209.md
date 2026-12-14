# CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22

## Why it matters
a test or runner flag that works on Node 22 can fail only in CI, after the merge

## What was seen
research report 87 for plan test-budget: .github/workflows/check.yml sets node-version 20.11

## Owner's words
none yet

## Possible approach
move CI to Node 22, or state both versions in the guide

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
- base: 029ea74bf
- summary: CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22
- for: review
- seen-in: test-budget
- project: none
- status: taken
- note: taken: verification-integrity (the owner said: Yes)
