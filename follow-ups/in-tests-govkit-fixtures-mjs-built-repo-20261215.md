# In `tests/govkit/fixtures.mjs`, `built(repo, ...)` calls `pristine(repo)` (three `git` subprocesses: `for-each-ref`, `rev-list`, `status`) even on a fresh `inRepo` copy; recording the pristine template's initial fingerprint/token when `inRepo` creates a copy could eliminate those three `git` subprocesses per `built` call without weakening isolation (offer as a follow-up if profiling shows `pristine()` overhead remains material).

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
- date: 2026-12-15
- session: 65ad9f1c-3cea-4688-9065-b791f6d95033
- authority: none needed
- base: 903a4971b
- summary: In `tests/govkit/fixtures.mjs`, `built(repo, ...)` calls `pristine(repo)` (three `git` subprocesses: `for-each-ref`, `rev-list`, `status`) even on a fresh `inRepo` copy; recording the pristine template's initial fingerprint/token when `inRepo` creates a copy could eliminate those three `git` subprocesses per `built` call without weakening isolation (offer as a follow-up if profiling shows `pristine()` overhead remains material).
- for: new capability
- seen-in: fast-test-suite-under-2m
- project: none
- raised-by: agent
- status: dropped
- note: dropped: Yes
