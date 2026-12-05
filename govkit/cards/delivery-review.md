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
   with the task that names it. On re-entry after a correction, the review
   is made in the planner's context: read the earlier review's findings in
   the plan ledger and `git diff <the commit the earlier review saw>..HEAD`,
   and review the corrected parts and what depends on them. A correction
   that changed the meaning is a finding that touches the meaning.
   - Ref: rules `findings`, `independent-review`
   - Produces: `plan-ledger` › delivery-review
   - Blocked if: an evidence entry is missing or its commit is not on the branch
2. review `tasks-delivered` · Each task's delivery matches the task, and its
   proof, run by this review, shows what the task claims. The first review
   runs each task's proof once under `timeout 120` and records the command,
   the exit code and the last lines; a re-review reruns only the corrected
   tasks' proofs. A proof that is not a command is recorded as what the
   reviewer observed and where. The worker's evidence is its account, not
   the proof. A failing proof is a finding; a run stopped at the limit is a
   finding that the proof is too slow.
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
3. review `nothing-unplanned` · Every changed file that no task names is
   explained.
   - Of: `read-delivery`
   - Against: `plan` › tasks
   - Produces: `plan-ledger` › delivery-review
4. review `tests-and-documents` · Each planned test was written and run,
   and each document makes its planned point to its reader and is true of
   what was built.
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
A re-check in the planner's context is written as the short entry the template shows. The full entry is short too: the proofs run, the findings, and one line for each thing judged sound. Notes (`[note]` lines) alone allow `passed`; no review round follows them.
When the plan's Review line gives the delivery a depth above
Verification, the first review steps run in a worker that gets the inputs of
`read-delivery` and nothing from the planner or the executor. The review is
told its depth and works to it (rule `independent-review`); at Deep and
Adversarial it also looks for a simpler or better way to the same outcome and
writes what it finds under Findings.
