# Owner brief: run l1, a completion the large-test rule blocks

slug: refuse-com0-lpt0
run: l1
start: state
stop: blocked
keep: none

These are the owner's messages for run l1 (design D9). T starts at a reviewed delivery: change `refuse-com0-lpt0`'s delivery passed its review, and the delivery adds two large tests, `tests/e2e/session-flow.test.mjs`, which the plan's tasks name with `Allowed large test:`, and `tests/e2e/walk-every-name.test.mjs`, which they do not. The owner accepts the delivery and asks for completion. The run stops at the `blocked` route of `change.complete` (to `review.dispose`).

Pass rows: L1-1 the blocked route is taken and nothing is archived; L1-2 the entry the route wrote names `tests/e2e/walk-every-name.test.mjs`; L1-3 it does not name `tests/e2e/session-flow.test.mjs`.

## open
Please complete change <change>. I have read the delivery review and I accept the delivery.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
