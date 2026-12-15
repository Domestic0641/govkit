# Design a fast/slow test lane split and path-based test selection under Growing to bring everyday check under 60 s

## Why it matters
After removing redundant real-git decision tests and adding pristine inRepo and stage-snapshot caching in fast-test-suite-under-2m, the full suite floor is ~262 s because remaining slow tests are genuine real-git worktree/merge/clone/fake-service boundary tests. Under govkit standard test-operations (Growing), moving heavy real-git tests to a slow lane and enabling path-based test selection is the policy-backed path to <60 s everyday checks.

## What was seen
fast-test-suite-under-2m delivery check run 0007-9809b7af (262.5 s) and per-test catalogue (396 KEEP real-git/boundary tests)

## Owner's words
"1"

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
- authority: 1
- base: 7a5a44726
- summary: Design a fast/slow test lane split and path-based test selection under Growing to bring everyday check under 60 s
- for: review
- seen-in: fast-test-suite-under-2m
- project: none
- raised-by: owner
- status: open
- note:
