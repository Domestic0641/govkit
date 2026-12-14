# Wait for mechanical delivery check to finish before launching independent delivery review

## Why it matters
Launching the independent delivery reviewer while the mechanical delivery check is still running wastes a full review round because the reviewer must raise an open finding for the missing proof of record and a second review must be launched after the check finishes.

## What was seen
In phase-one-follow-up-hygiene, delivery-review-20261214000356 ran while run 0001-689fdb9c was still running, requiring a second fresh delivery review (delivery-review-20261214001657) after the check passed.

## Owner's words
"Follow up - multiple wasted delvers Review is happening due to timing issue w checks"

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
- session: f3050983-197d-4ad5-baab-a041f4936936
- authority: Follow up - multiple wasted delvers Review is happening due to timing issue w checks
- base: e594f22e5
- summary: Wait for mechanical delivery check to finish before launching independent delivery review
- for: review
- seen-in: phase-one-follow-up-hygiene
- project: none
- status: dropped
- note: dropped: 1 - as long as we don't lose the evidence from these that could be rleevent to planning
