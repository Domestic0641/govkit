# Reuse passed delivery checks and clean up check timers

## Why
When a background delivery check finishes and passes, starting delivery review ignores the kept result and launches a brand-new check in a loop. Meanwhile, the check's wake-up timer is never stored or removed, so stale schedules keep firing after the check and even after the change finishes.

## Contributes to
- review: Makes background delivery checks actually reuse a matching passed result when delivery review starts, as already promised.
- sessions: Ensures delivery-check wake-up timers are tracked and removed when the check ends or the change ends.
- Objective: Cost and Owner's time — stops repeated 5–6 minute full test runs and lingering wake-up schedules from blocking delivery review.

## What changes
- Starting delivery review when a matching passed background check already exists reuses that result instead of starting a new check generation.
- Background delivery checks receive any prior matching check results so unchanged proofs and project checks are reused.
- The wake-up timer created for a background delivery check is recorded and removed when the check finishes, when the review passes, or when the change ends.
- Automated tests cover reusing a passed background check on a second delivery-review start and removing the check's wake-up timer at check end and change end.

## Why this is the least
Both the reuse gap and the unremoved wake-up timer live in the same background delivery-check lifecycle; fixing only reuse would still leave stale timers firing, and fixing only timers would still leave delivery review looping on new checks.

## You will see
- After a background delivery check passes, running `govkit start delivery-review <plan>` reuses the passed result immediately without starting another check.
- No `check · <plan>` wake-up schedule remains firing after the check finishes or the change completes.
- The affected delivery-run and review tests pass.

## Not included
- Changing how check input fingerprints are computed.
- Changing foreground delivery-check reuse or worker hand-over timers.

## Depends on
none

## Capability: review
No requirement changes: fixes a defect in background delivery-check reuse so it honours existing cumulative-check reuse behavior.

## Capability: sessions
No requirement changes: fixes a defect where background delivery-check wake-up timers were created without storing or removing their ids.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-13
- session: 7ee50523-af54-4f3b-929f-208738dbac43
- authority: Yes
- base: 55b2ad1b951830497cee0d2370b429bf4f8ab7f8
- summary: Reuse passed delivery checks and clean up check timers
- status: wanted
- note:
