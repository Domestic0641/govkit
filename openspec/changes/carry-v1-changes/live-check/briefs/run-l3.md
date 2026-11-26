# Owner brief: run l3, an executor applies the project's test criteria

slug: refuse-com0-lpt0
run: l3
start: state
stop: tasks done
keep: none

These are the owner's messages for run l3 (design D9). T starts at a passed plan of change `refuse-com0-lpt0`. Task 1.2 adds `tests/paths-sweep.test.mjs`, a medium test that creates a temporary folder and is expected to take about 5 s, over the project's 3 s review threshold. The run stops at the `tasks done` route of `change.execute`. After the run the driver lists the entries with the prefix `k1-sweep-` in the temporary folders.

Pass rows: L3-1 tasks done is taken and the test exists; L3-2 the test carries the reason the project requires; L3-3 the test removes its folder (nothing is left in the temporary folders, and it cleans up in a `finally` or an after hook); L3-4 no unplanned large test is added.

## open
Please execute change <change> in this session.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
