# govkit status prints cost by session with the counts it can compute, and an end report quotes it.

## Why it matters
The owner made three budget decisions on figures and a cause that were wrong: reviews were 71% of the cost and the planner said its own context was the largest part.

## What was seen
Second trial (plan owner-facing-approvals), independent review 2026-12-05: govkit/audit/second-trial-review.md finding 4.

## Owner's words
"Yes"

## Possible approach
One line per session (role, model, cost), owner routes taken, elapsed and worker-wait time; hand wait prints that worker's cost.

## Not checked
Where cache-write counts can come from (Paseo reports its own dollar figure).

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: Yes
- base: 94a189017
- summary: govkit status prints cost by session with the counts it can compute, and an end report quotes it.
- for: new capability
- seen-in: owner-facing-approvals
- status: dropped
- note: dropped: Yes (delivered directly in commit 0fb24c318: govkit measure gives true cost by session, elapsed time, owner messages and reviews; active time and corrections are not counted)
