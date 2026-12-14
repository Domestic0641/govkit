# Count one findings round per routed return, not per task evidence entry

## Why it matters
One batch can immediately trip the owner-stop limit, wasting owner time and obscuring how often implementation actually went back. Keep the stop for genuinely separate retries.

## What was seen
Delivery-check coordination: execute findings commit 18d9ec42f filed ten task entries from one worker return and corrected refused with ten rounds. Later, evidence for the successful loop and one process-recovery hand went in a single findings commit 913ad4e75; with the earlier findings route after the revised approval, the kit reported eight rounds rather than two routed returns.

## Owner's words
none yet

## Possible approach
Key the round to the routed event or its authoritative commit, not individual ledger evidence rows. Test one multi-task return, separate return events, blocked routes, duplicate intake and owner-answer reset. Keep the guard mechanical.

## Not checked
No counter change or regression tests in delivery-check coordination.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-14
- session: 01a2729a-8bec-731d-b76b-e8e75b750a80
- authority: none needed
- base: 913ad4e75
- summary: Count one findings round per routed return, not per task evidence entry
- for: review
- seen-in: delivery-check-coordination
- project: none
- raised-by: agent
- status: taken
- note: taken: simple-revision-no-extra-stop (the owner said: Yes)
