# govkit.yaml declares no check, so a completion merges with none, while AGENTS.md says there is one.

## Why it matters
The trial merged to main with no project check run.

## What was seen
govkit.yaml holds only publication: manual; completion printed check: none. govkit/audit/final-review-report.md condition 7.

## Owner's words
none yet

## Possible approach
Declare a check that runs in well under the ten-minute limit, and correct AGENTS.md.

## Not checked
Which tests the check should hold: the whole suite takes about three minutes.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-04
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: none needed
- base: f94391a84
- summary: govkit.yaml declares no check, so a completion merges with none, while AGENTS.md says there is one.
- for: new capability
- seen-in: direct work
- status: dropped
- note: dropped: Yes (asked: mark as dropped, because it was fixed directly on 2026-12-04 in commit e16905353)
