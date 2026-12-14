# Unblock end-to-end execution loop and simple-path convergence

## Why
The mechanical execution loop stops on Task 1 of every change with `blocked (filing-failed)` because `loop.mjs` checks `filed.ok === true` while `fileLoopEvidence` returns `{filed: true}`, and on the simple path settling delivery-review findings with `touches: delivery` silently bounces `delivery corrected` back to `delivery-review` with 0 code changes while `corrected` is refused. Together these two defects prevent unattended multi-task execution and clean delivery convergence.

## Contributes to
- execution: Makes the serial mechanical execution loop accept real `fileLoopEvidence` receipts and advance through multi-task plans without blocking on `filing-failed`.
- review: Prevents wasted review cycles on the simple path by refusing or routing `delivery corrected` cleanly when code or task fixes are needed, and clarifying the simple-path findings rule.
- planning: Aligns the planning card and findings rule with how simple-path delivery corrections actually route.
- Objective: Owner's time and Cost — gets the execution loop and delivery-convergence loop to a verified, reliable end-to-end state in one change.

## What changes
- When a task's proof passes and its evidence is filed via `fileLoopEvidence`, the execution loop accepts the filing receipt and advances to the next task; genuine filing failures still block with `filing-failed`.
- An automated test runs the execution loop engine against the real `executionPolicy().file` (not a fake) so the engine and filing helper contracts cannot drift again.
- On the simple path, `delivery corrected` cannot silently bounce back to `delivery-review` with 0 code changes when findings require code/task fixes, and the findings rule / planning card state the simple-path correction route clearly (within existing kit-text size limits).
- Automated tests verify both the real-policy loop filing path and the simple-path `delivery corrected` routing guard.

## Why this is the least
Both defects sit directly on the execution-to-convergence path observed in `convergence-hardening`; fixing only the loop filing receipt would still leave simple-path delivery-review findings bouncing on a routing trap, and fixing them together lets one independent plan review verify the whole path.

## You will see
- Running the mechanical execution loop against real `fileLoopEvidence` advances past Task 1 once its proof passes instead of stopping with `blocked (filing-failed)`.
- Simple-path `delivery corrected` routes code/task fixes to `execute` (or refuses a contradictory ledger-only settlement) instead of bouncing back to `delivery-review` with 0 code lines changed.
- The affected loop, hand, action, and kit-text tests pass, and an independent plan reviewer checks the plan against the end-to-end execution and convergence objective before execution.

## Not included
- Re-implementing `loop-wait-timeout` (its code is already on `main` at `a75aba7c2`; only its record needs closing separately).
- Rewriting the project test suite for speed (`kit-logic-testable-in-memory`) or recovering per-file timing output (`recover-per-file-timing-evidence-for-the-20261213`).

## Depends on
none

## Capability: execution
No requirement changes: fixes a contract defect between the execution loop engine and `fileLoopEvidence` under existing R7.

## Capability: review
No requirement changes: fixes a routing/guidance defect on simple-path delivery-review findings under existing R6 and R7.

## Capability: planning
No requirement changes: clarifies the simple-path correction route in existing planning guidance.

## Follow-ups taken up
- reconcile-what-the-execution-loop-accept-20261213
- a-delivery-corrected-settlement-that-nam-20261213

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-13
- session: cec6751a-6686-4472-ae2a-bb8123845ce7
- authority: Yes
- base: e21c105313b7a2f500f06d6686b98c3aab277931
- summary: Unblock end-to-end execution loop and simple-path convergence
- status: dropped
- note: dropped: Approve follow up and plan (code already landed at db8c4190c)
