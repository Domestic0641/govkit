# Populate code, onto, and inputs on reused background delivery checks in deliver.mjs

## Why it matters
deliver.mjs:1006 returns code: null and onto: null when start delivery-review reuses a passed background run, causing route delivery-review passed (preflight) to refuse with no current delivery check

## What was seen
simple-revision-no-extra-stop at 5ecc0b25d (run 0010-8e0a6305 passed, govkit/bin/lib/deliver.mjs:1006)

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
- date: 2026-12-14
- session: d53af222-c558-4ae0-8a6b-896032d6d81c
- authority: none needed
- base: 5ecc0b25d
- summary: Populate code, onto, and inputs on reused background delivery checks in deliver.mjs
- for: review
- seen-in: simple-revision-no-extra-stop
- project: none
- raised-by: agent
- status: dropped
- note: dropped: yes
