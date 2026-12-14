# Keep the execution loop waiting past one minute

## Why
The mechanical execution loop waits on each worker using a wait call that is killed after 60 seconds by the launcher's fixed process limit. Any healthy worker that takes longer than one minute is misreported as an unknown launch failure, aborting the loop and waking the planner prematurely.

## Contributes to
- execution: Lets the serial mechanical execution loop wait for workers across their full time budget while preserving real timeout and failure detection.
- sessions: Keeps the planner asleep during ordinary worker progress instead of waking it on false launch-unknown blockers after one minute.
- Objective: Owner's time and Outcome — makes the mechanical execution loop usable for real tasks that run longer than 60 seconds.

## What changes
- Waiting for a worker in the mechanical execution loop continues across bounded wait calls for the full configured wait budget instead of being killed after 60 seconds.
- A bounded wait call that reaches its per-call limit while the worker is still running is treated as still running rather than an unknown launch failure.
- Real worker timeouts (exceeding the full wait budget) and real launch failures still block the loop as before.
- Automated tests verify that a worker outliving a single bounded wait call is waited on again until it finishes, without being declared launch-unknown.

## Why this is the least
Only the loop's long-lived wait handling, its documentation note, and its tests change; raising the global launcher limit would widen the blast radius across all short CLI calls.

## You will see
- Running `govkit loop run <plan>` on a task that takes longer than 60 seconds waits for the worker to finish instead of exiting with `blocked (launch-unknown): paseo wait timed out`.
- The affected loop and launcher contract tests pass.

## Not included
- Changing the global 60-second limit on other launcher CLI calls.
- Changing how the loop dispatches tasks, runs proofs, or retries failures.

## Depends on
none

## Capability: execution
No requirement changes: fixes a defect so the mechanical execution loop honours existing R7 wait and blocker behavior.

## Capability: sessions
No requirement changes: fixes a defect so the planner stays asleep during ordinary progress under existing R13.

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
- summary: Keep the execution loop waiting past one minute
- status: dropped
- note: dropped: Approve follow up and plan (code already landed at a75aba7c2)
