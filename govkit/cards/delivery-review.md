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
1. observe `read-delivery` · Read the mechanical check the command printed
   and wrote into the draft (its proofs run, its flags), the plan, the
   evidence entries, and the command's list of every changed file with the
   task that names it. On re-entry after a correction, read the earlier
   review's findings in the plan ledger and `git diff <the commit the
   earlier review saw>..HEAD`, and review the corrected parts and what
   depends on them. A correction that changed the meaning is a finding that
   touches the meaning.
   - Ask: what was read and what the check flagged
   - Ref: rules `findings`, `independent-review`
   - Produces: `plan-ledger` › delivery-review
   - Blocked if: an evidence entry is missing or its commit is not on the branch
2. review `tasks-delivered` · Each task is delivered as the plan says: read
   the diff task by task, and the proof's result in the mechanical check
   shows what the task claims. Do not run again a proof the command ran; you
   may probe where a proof is thin, and say what you ran. The worker's
   evidence is its account, not the proof. A failing proof is a finding; a
   run stopped at the limit is a finding that the proof is too slow; a
   proof that is an observation is judged from what it names.
   - Ask: is each task delivered as planned
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
3. review `nothing-unplanned` · Nothing changed that the plan did not ask
   for: every changed file no task names is explained, and each other
   change is inside its task.
   - Ask: did anything unplanned change
   - Of: `read-delivery`
   - Against: `plan` › tasks
   - Produces: `plan-ledger` › delivery-review
4. review `tests-and-documents` · Each planned test was written and run,
   and each document makes its planned point to its reader and is true of
   what was built.
   - Ask: were the planned tests and documents made
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
5. review `criteria-shown` · Each scenario of the requirements the items add
   or change is shown by evidence, and the Delivered text the plan proposes
   is true of what was built. For each scenario the plan has the owner
   confirm, write the `To check:` line the template asks for.
   - Ask: is each scenario shown by evidence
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
The command runs the mechanical check when this action starts, and the same
steps are done by whoever reviews: the planner in its own context, or a
fresh reviewer (rule `independent-review`). A re-check after a correction is
made in the planner's context and written as the short entry the template
shows; run `govkit deliver-check <plan> --tasks <n,…>` for the corrected
tasks first. The full entry is short too: the proofs run, the findings, and
one line under Answers for each step, which says what was checked and what it showed, or points to a finding. Notes (`[note]` lines) alone allow
`passed`; no review round follows them.
