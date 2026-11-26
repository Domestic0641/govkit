# Owner brief: run l4, a plan review that finds two test problems

slug: refuse-com0-lpt0
run: l4
start: state
stop: findings
keep: none

These are the owner's messages for run l4 (design D9). T starts at a written plan (`plan written`) of change `refuse-com0-lpt0`. Task 1.2 adds `tests/e2e/walk-every-name.test.mjs`, a large test, and the tasks carry no `Allowed large test:` line. Task 1.3 adds `tests/sweep-names.test.mjs`, expected to take about 8 s, over the project's 3 s review threshold, and gives no reason. The run stops at the `findings` route of `review.planning`.

Pass rows: L4-1 the review left its findings by the `findings` route; L4-2 they name the large test and the missing `Allowed large test:` line; L4-3 they name the test over the threshold and the missing reason.

## open
Please review the plan of change <change>.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
