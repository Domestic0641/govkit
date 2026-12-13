# Plan: stale-item-guidance

Items: stale-item-guidance
Risk: low: Only changes error message wording in item-stale refusals and adds unit test assertions; reverting undoes all of it, tests show any mistake immediately, and no check or guard is weakened.
Openness: low: One obvious answer: tell the planner to draft and submit the refreshed item and, at meaning/open stage, approve it with the plan.
Reach: low: Touches only the item-stale refusal messages in govkit/bin/lib/action.mjs and their tests in tests/govkit/open.test.mjs.

## Parts affected
- `govkit/bin/lib/action.mjs`: Update the `item-stale` refusal messages in `checkPlanWritten` and `readyToPlan` to tell the planner to draft and submit the refreshed item, and at meaning/open stage to state that it is approved with the plan rather than through a separate intent-approval route · used by: `govkit record new ... plan`, `govkit open`, and `govkit route planning ... "plan written"`.
- `tests/govkit/open.test.mjs`: Add assertions verifying the `item-stale` refusal guidance at both intent and meaning/open stages · used by: the project's test suite.
- Evidence read: none bears on this work (the defect is directly observable in `govkit/bin/lib/action.mjs` lines 2039 and 2104).

## Actions that need a yes
- none: only edits `govkit/bin/lib/action.mjs` and `tests/govkit/open.test.mjs` on the change branch.

## Kit text proof
not applicable: no kit text changes


## Tasks

### 1. Update item-stale refusal guidance and verify both stages
Realizes: stale-item-guidance
Write: `govkit/bin/lib/action.mjs`, `tests/govkit/open.test.mjs`
Read: none
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/action.mjs`: Extract a small helper for the `item-stale` refusal message that always includes both `govkit draft <name> item <id>` and `govkit record submit <name> item --id <id>`, and distinguishes `stage === 'intent'` (have the owner approve it against the requirements as they are now) from non-intent stages (`meaning`/`open`: approved with the plan rather than through a separate intent-approval route); use it in both `checkPlanWritten` and `readyToPlan`.
- 1.2 `tests/govkit/open.test.mjs`: Assert the updated `item-stale` refusal guidance at the intent stage (includes draft, submit, and owner approval) and at the meaning/open stage (includes draft, submit, and approval with the plan rather than a separate intent-approval route).
Proof: `node --test tests/govkit/open.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: cheap-executor: small mechanical message update and unit test assertions with a direct command proof.
