# A route done in place that is killed during its check leaves its commit on the change's branch; govkit next then says a rating was raised and sends the work to a plan review, and the route refuses not-in-place

## Why it matters
The route's own undo never ran, so the work was stuck until the commit was removed by hand; next misreads it as a raised rating

## What was seen
2026-12-09: commit 3594d62e0 left on change/kit-text-proof-rule after the call was aborted; action.mjs:281 (reviewedPlan false for work done in place); complete.mjs:503 refusal; recovered by the undo at complete.mjs:528 done by hand

## Owner's words
none yet

## Possible approach
Detect a leftover done-in-place commit and undo it at the start of the route, and have next read work done in place before the raised-rating test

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
- summary: A route done in place that is killed during its check leaves its commit on the change's branch; govkit next then says a rating was raised and sends the work to a plan review, and the route refuses not-in-place
- for: completion
- seen-in: kit-text-proof-rule
- project: none
- status: open
- note: open: Yes
