# The round limit counts every unsupervised retry, not only reviews that send the work back

## Why it matters
The owner asked whether the stop counts unsupervised retries since their last turn; today a change that keeps going blocked and back to planning, or execute retries and worker re-hands, is never stopped.

## What was seen
roundsSince in govkit/bin/lib/finding.mjs counts only plan-review and delivery-review entries with route findings; the approved scenario 'Only reviews count' excludes worker findings and blockers.

## Owner's words
"A"

## Possible approach
Decide with the owner which retries count (blocked routes, execute findings, re-hands) and whether they share one count with review rounds; blockers need their own design.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
- authority: A
- base: 8880416eb
- summary: The round limit counts every unsupervised retry, not only reviews that send the work back
- for: review
- seen-in: correction-rounds-stop
- status: done
- note: done: Yea go ahead (done by the direct batch, commit on main of 2026-12-06)
