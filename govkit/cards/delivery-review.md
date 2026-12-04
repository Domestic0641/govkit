## delivery-review · Review the delivery

**Purpose:**
Check what was built against the plan and the evidence, task by task.

**Context:**
same

**Profile:**
planner

**Isolation:**
by independent-review

**Procedure:**
1. observe `read-delivery` · Read the plan, the diff from the branch's
   start, the evidence entries, and the command's list of every changed file
   with the task that names it. On re-entry after a correction, review the
   corrected parts and what depends on them.
   - Ref: rules `findings`, `independent-review`
   - Produces: `plan-ledger` › delivery-review
   - Blocked if: an evidence entry is missing or its commit is not on the branch
2. review `tasks-delivered` · Each task's delivery matches the task, and its
   proof was observed and shows what the task claims.
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
3. review `nothing-unplanned` · Every changed file that no task names is
   explained.
   - Of: `read-delivery`
   - Against: `plan` › tasks
   - Produces: `plan-ledger` › delivery-review
4. review `tests-and-documents` · Each planned test was written and run,
   and each document reads as the reviewed wording and is true of what was
   built.
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
5. review `criteria-shown` · Each scenario of the requirements the items add or change is shown
   by evidence, and the Delivered text the plan proposes is true of what was
   built.
   - Of: `read-delivery`
   - Against: `items` › item; `plan` › meaning; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review

**Records:**
- `plan-ledger` › delivery-review — `read-delivery`, `tasks-delivered`, `nothing-unplanned`, `tests-and-documents`, `criteria-shown`

**Routes:**
- **passed** → completion
  - Kind: next
  - Decided by:
    - `criteria-shown`
- **findings** → planning
  - Kind: next
  - Decided by:
    - `criteria-shown`

**Notes:**
When the independent-review rule says so, the review steps run
in a worker that gets the inputs of `read-delivery` and nothing from the
planner or the executor.
