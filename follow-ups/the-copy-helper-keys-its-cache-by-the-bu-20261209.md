# The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state

## Why it matters
`hand-shared.mjs` and `open.test.mjs` both define `buildBegin`; a file that loads both would get the wrong state silently

## What was seen
`tests/govkit/fixtures.mjs` `built`, `tests/govkit/open.test.mjs:29`, `tests/govkit/hand-shared.mjs:82`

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
- date: 2026-12-09
- session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
- authority: none needed
- base: 3758ba0eb
- summary: The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state
- for: review
- seen-in: test-budget
- project: none
- status: taken
- note: taken: verification-integrity (the owner said: Yes)
