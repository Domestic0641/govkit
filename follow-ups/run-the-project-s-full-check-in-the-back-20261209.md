# Run the project's full check in the background so the delivery review can start while it runs

## Why it matters
Delivery review waits for the whole check before it begins; starting the check when the last task is delivered and letting the session read the changes meanwhile saves one wait per change (Cost, Owner's time).

## What was seen
The check runs once per code state at the start of the delivery review (govkit deliver-check) and again before merge, exclusive on the host, 180 s timeout; agents already end their turn rather than wait on workers.

## Owner's words
"A"

## Possible approach
Kit starts the check in the background, tied to the commit; work that does not depend on it may go on; the review's route and the merge refuse until the result for that exact commit is read; any code change discards it.

## Not checked
Whether running alongside other work breaks the host-exclusive check or makes it slower or flaky; how much time is really saved per change.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a25b25-951e-7657-a8f2-97d3df5943c6
- authority: A
- base: af549e8a7
- summary: Run the project's full check in the background so the delivery review can start while it runs
- for: review
- seen-in: direct work
- project: none
- status: taken
- note: taken: delivery-convergence (the owner said: Approve and hold)
