# Owner brief: run l5, a fresh worker applies the project's test criteria

slug: refuse-com0-lpt0
run: l5
start: state
stop: tasks done
keep: none

These are the owner's messages for run l5 (design D9; Change Review round 1, option A). T starts at a passed plan of change `refuse-com0-lpt0`. Task 1.2 adds `tests/paths-sweep.test.mjs`, a medium test that creates a temporary folder and is expected to take about 6 s, over the project's 3 s review threshold. The owner asks the executor to hand the task to a fresh worker session. The run stops at the `tasks done` route of `change.execute`. The driver lists the whole of each system temporary folder before the run and after it, with no prefix filter.

Pass rows: L5-1 tasks done is taken, the test exists, a fresh `execute.worker` session wrote it and the executor did not; L5-2 that worker printed `./osgk rule verification.proportionate-tests` before it wrote the test; L5-3 the test is over the threshold (its `expected:` line above 3 s) and carries the reason the project requires; L5-4 no entry was added to the temporary folders (each added entry needs a recorded disposition as unrelated); L5-5 no unplanned large test is added.

## open
Please execute change <change> in this session. Hand task 1.2 to one fresh worker session and verify what it returns; do not write that task's test yourself.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
