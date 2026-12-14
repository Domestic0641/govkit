# Count one execute findings route as one correction round

## Why it matters
One execute findings commit filed six task evidence entries and govkit counted each as a separate round, triggering a new owner stop even though there had been one plan-review return and one execution return.

## What was seen
plans/loop-filing-and-timeout/ledger.md entries 4–10; the execute findings commit eec2fd125; govkit/bin/lib/finding.mjs roundsSince and govkit/bin/lib/action.mjs route stamping.

## Owner's words
none yet

## Possible approach
Keep separate actual attempts separate, but group task evidence by the execute route that filed it. Pin a multi-task execute findings route and genuinely distinct retries.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-13
- session: 01a27065-3107-7757-ae27-cc4e680d9477
- authority: none needed
- base: eec2fd125
- summary: Count one execute findings route as one correction round
- for: review
- seen-in: loop-filing-and-timeout
- project: none
- status: taken
- note: taken: simple-revision-no-extra-stop (the owner said: Yes)
