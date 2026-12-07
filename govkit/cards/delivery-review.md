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
1. observe `read-delivery` · Read the mechanical check the command printed and wrote into the draft, with the plan, the evidence and the list of changed files. Run no test: the check is the proof of record. Starting this action runs the proofs and the project's check (up to their limits) unless the code is unchanged since they ran.
   - Ask: what was read and what the check flagged
   - Ref: rules `findings`, `ratings`
   - Produces: `plan-ledger` › delivery-review
   - Blocked if: an evidence entry is missing or its commit is not on the branch
2. review `tasks-delivered` · Check each task against its diff and proof.
   - Ask: is each task delivered as planned
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
3. review `nothing-unplanned` · Check for unplanned changes.
   - Ask: did anything unplanned change
   - Of: `read-delivery`
   - Against: `plan` › tasks
   - Produces: `plan-ledger` › delivery-review
4. review `actions-match` · Compare the actions the evidence says were taken (its section "Actions that needed a yes") with the tasks' "Actions:" lines, the plan's section "Actions that need a yes" and the owner's later yes on the ledger's lines; one that none of them covers is a finding.
   - Ask: was every action taken covered by an approval
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
5. review `stays-within-plan` · Check that the work stayed within what the owner approved in the one ask.
   - When: simple
   - Ask: does the result stay within its listed parts, its ratings and every requirement the item did not name
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
6. review `tests-and-documents` · Check the planned tests and documents.
   - When: beyond
   - Ask: were the planned tests and documents made
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
7. review `criteria-shown` · Check each scenario against the evidence.
   - When: beyond or requirement-text
   - Ask: is each scenario shown by evidence
   - Of: `read-delivery`
   - Against: `items` › item; `plan` › meaning; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review

**Records:**
- `plan-ledger` › delivery-review — `read-delivery`, `tasks-delivered`, `nothing-unplanned`, `actions-match`, `stays-within-plan`, `tests-and-documents`, `criteria-shown`

**Routes:**
- **passed** → completion
  - Kind: next
  - Decided by:
    - `actions-match`
    - `stays-within-plan`
    - `criteria-shown`
- **findings** → planning
  - Kind: next
  - Decided by:
    - `actions-match`
    - `stays-within-plan`
    - `criteria-shown`

**Notes:**
The command runs the mechanical check when this action starts, and the project's check with it, once for each state of the code (a start on unchanged code reuses it; `--fresh` runs it again). Who reviews: the start output says which case holds and what to do. Run `govkit record new <plan> delivery-review` (the start makes the short `recheck` record when the planner re-reviews a correction); it makes one section for each question, each with its criteria, and writes Proofs run and Mechanical check itself (when it cannot run the check it names the command to run). Answer each, then `govkit record submit <plan>`. Who reviews: rule `ratings`. Notes alone allow `passed`.
