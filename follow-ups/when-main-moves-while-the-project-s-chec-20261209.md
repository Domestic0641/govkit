# When main moves while the project's check runs, done in place throws away a passing check and runs the whole suite again, though the new main only touched other files

## Why it matters
An 11-line settings edit took about 30 minutes: a wait behind another change's check, then a 6-minute pass discarded as default-moved, then a second full run

## What was seen
2026-12-09, plan kit-text-proof-rule: check passed in 369.4 s, then default-moved (main 8e9f17b27 to 507fc79cd, the merge of general-hand-over, which did not touch govkit.yaml)

## Owner's words
none yet

## Possible approach
Rebase the merge onto the new main and reuse the check when the files the change touches and the files main added do not overlap, or run only the tests that read the changed files

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a258bc-93b8-71b7-b9bf-d8c8e380cfd2
- authority: none needed
- base: f6d63824d
- summary: When main moves while the project's check runs, done in place throws away a passing check and runs the whole suite again, though the new main only touched other files
- for: completion
- seen-in: kit-text-proof-rule
- project: none
- status: open
- note: open: Yes
