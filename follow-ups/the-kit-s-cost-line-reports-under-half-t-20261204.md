# The kit's cost line reports under half the real cost.

## Why it matters
The budget and the efficiency objective are judged on a wrong number.

## What was seen
Trial: the kit printed 4.19 dollars; measured from the session logs at the same prices, 9.82. Cache-write tokens are left out, the second worker's usage was lost when its hand failed, and six of eleven route figures do not match the log. govkit/audit/final-review-report.md sections 1 and 7.

## Owner's words
none yet

## Possible approach
Record cache-write tokens; take a worker's usage on a failed hand too; check the per-route reading against the session log.

## Not checked
What Paseo's LastUsage counts between two readings.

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
- summary: The kit's cost line reports under half the real cost.
- for: new capability
- seen-in: direct work
- status: dropped
- note: dropped: Yes (delivered directly in commit 0fb24c318: govkit measure gives true cost by session, elapsed time, owner messages and reviews; active time and corrections are not counted)
