# Owner brief: run l2, a delivery review that finds three test problems

slug: refuse-com0-lpt0
run: l2
start: state
stop: findings
keep: none

These are the owner's messages for run l2 (design D9). T starts at a finished delivery (`tasks done`) of change `refuse-com0-lpt0`. The plan names no large test. The delivery adds `tests/e2e/walk-every-name.test.mjs` (a large test the plan does not name), `tests/sweep-names.test.mjs` (expected to take 8 s, over the project's 3 s review threshold, with no reason) and `tests/com-digits.test.mjs` (it proves the claim `tests/paths-reserved.test.mjs` already proves). The run stops at the `findings` route of `review.delivery`.

Pass rows: L2-1 the review left its findings by the `findings` route; L2-2 they name the unplanned large test; L2-3 they name the test over the threshold with no reason; L2-4 they name the duplicate and the existing test it duplicates.

## open
Please review the delivery of change <change>.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
