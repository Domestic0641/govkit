## delivery-review · Review the delivery

**Purpose:**
Check what was built at `Verification` (Gate 6) against `change.md` and proofs.

**Context:**
same

**Profile:**
planner

**Isolation:**
by independent-review

**Procedure:**
1. observe `read-delivery` · Read the mechanical check the command printed and wrote into the draft, with the plan, the evidence and the list of changed files. Run no test: the check is the proof of record.
   - Ref: rules `findings`, `ratings`, `workers`
   - Produces: `plan-ledger` › delivery-review
   - Blocked if: an evidence entry is missing or its commit is not on the branch
2. review `tasks-delivered` · Check each task against its diff and proof.
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
3. review `nothing-unplanned` · Check for unplanned changes.
   - Of: `read-delivery`
   - Against: `plan` › tasks
   - Produces: `plan-ledger` › delivery-review
4. review `actions-match` · Compare actions taken in evidence against planned Actions and owner approvals; any uncovered action is a finding.
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
5. review `stays-within-plan` · When Gate 3 returned `none`, judge whether the delivery stays within `# Intent` and clear of `Not included` in `change.md`. A result outside `# Intent` is a finding, even if a task asked for it.
   - Of: `read-delivery`
   - Against: `items` › item; `plan` › meaning; `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
6. review `tests-and-documents` · Check the planned tests and documents.
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
7. review `criteria-shown` · Check all criteria against evidence, with or without a plan table. When a change affects CLI or workflow behaviour, judge whether the smoke proof genuinely exercises the real changed path without mocks.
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
