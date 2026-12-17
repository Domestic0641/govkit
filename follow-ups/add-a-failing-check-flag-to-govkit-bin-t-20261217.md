# **Add a failing `--check` flag to `govkit/bin/text-limits.mjs` (`kit-text` / `execution`):** `govkit/bin/lib/loop.mjs:120` invokes `node govkit/bin/text-limits.mjs --check` for structural verification of kit-text tasks, but `govkit/bin/text-limits.mjs` ignores `--check` and exits 0 even when `compare()` finds over/under/missing entries. Implementing `--check` (exiting 1 with `describe(r)` when `!isClean(r)`) would fix a silent pass gap in the execution loop.

## Why it matters
the worker gave no reason

## What was seen
the worker gave no evidence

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
- date: 2026-12-17
- session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
- authority: none needed
- base: 86215d5f1
- summary: **Add a failing `--check` flag to `govkit/bin/text-limits.mjs` (`kit-text` / `execution`):** `govkit/bin/lib/loop.mjs:120` invokes `node govkit/bin/text-limits.mjs --check` for structural verification of kit-text tasks, but `govkit/bin/text-limits.mjs` ignores `--check` and exits 0 even when `compare()` finds over/under/missing entries. Implementing `--check` (exiting 1 with `describe(r)` when `!isClean(r)`) would fix a silent pass gap in the execution loop.
- for: new capability
- seen-in: normal-architect-ladder
- project: none
- raised-by: agent
- status: taken
- note: taken: mechanical-gates-and-advance (the owner said: Okay, that's approved.)
