# The `built` test helper silently accepts a second build on an already-built scratch repository and then fails inside the builder (`seed`'s commit finds nothing to commit), which is hard to read as a fixture mistake

## Why it matters
it cost this unit a debugging round and can hide a wrongly structured regression test

## What was seen
`tests/govkit/delivery-results.test.mjs`, `result: worker prose and a printed zero are observations`, before the fixture repair; `tests/govkit/fixtures.mjs` `built()`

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
- date: 2026-12-12
- session: 01a26b5c-62f1-73a7-9e4f-e5447f509651
- authority: none needed
- base: fadc61c63
- summary: The `built` test helper silently accepts a second build on an already-built scratch repository and then fails inside the builder (`seed`'s commit finds nothing to commit), which is hard to read as a fixture mistake
- for: new capability
- seen-in: delivery-convergence
- project: none
- status: open
- note: open: Yes
