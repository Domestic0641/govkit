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
1. observe `read-delivery` · Read the mechanical check the command printed and wrote into the draft, with the plan, the evidence and the list of changed files. Run no test: the check is the proof of record.
   - Ask: what was read and what the check flagged
   - Ref: rules `findings`, `ratings`, `workers`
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
5. review `stays-within-plan` · The owner approved the item of simple work, and was shown no parts and no tasks: the planner wrote those after the yes, and no one reviewed them. Read the result against the item, then against the planner's tasks and Parts affected. Did the result stay within what the item says changes, and clear of what it lists as not included? A result that goes outside the item is a finding, also where a task asked for it.
   - When: simple
   - Ask: does the result stay within its listed parts, its ratings and every requirement the item did not name
   - Of: `read-delivery`
   - Against: `items` › item; `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
6. review `tests-and-documents` · Check the planned tests and documents.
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
