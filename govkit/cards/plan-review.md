## plan-review · Review the plan

**Purpose:**
Check the whole plan at Gate 3 before anything is built: capabilities,
items, research, meaning and tasks, read together, before or after owner
approval.

**Context:**
same

**Profile:**
planner

**Isolation:**
by independent-review

**Procedure:**
1. observe `read-plan` · Read the inputs the command printed.
   - Ref: rules `findings`, `workers`
   - Produces: `plan-ledger` › plan-review
   - Blocked if: an input is missing, or the Meaning of an approved plan has changed since its approval, unless the packet gives the reason it was written with `--unchanged`; then judge that reason
2. review `check-tasks` · Check tasks against meaning, that Parts affected lists every touched part, and challenge unjustified `strong-executor` or exception profiles and unbounded tasks.
   - Of: `read-plan`
   - Against: `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
3. review `check-documents` · Check the Tests and Documentation sections.
   - Of: `read-plan`
   - Against: `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
4. review `review-risks` · Review the risks and assumptions.
   - Of: `read-plan`
   - Against: `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
5. review `review-meaning` · Review the meaning against the items and purposes.
   - Of: `read-plan`
   - Against: `capability` › purpose; `items` › item; `plan` › meaning; `plan` › tasks
   - Ref: rules `capabilities`
   - Produces: `plan-ledger` › plan-review
6. review `challenge-research` · Challenge the research.
   - When: open
   - Of: `read-plan`
   - Against: `research` › question; `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
7. review `challenge-alternatives` · Challenge the alternatives.
   - When: open
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Produces: `plan-ledger` › plan-review
8. review `level-right` · Confirm the three ratings and provisional task-readiness signals (`>5` steps, `>4` files, `~60k` tokens as review prompts); an under-rated dimension is a finding.
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Ref: rules `ratings`
   - Produces: `plan-ledger` › plan-review

**Records:**
- `plan-ledger` › plan-review — `read-plan`, `check-tasks`, `check-documents`, `review-risks`, `review-meaning`, `challenge-research`, `challenge-alternatives`, `level-right`

**Routes:**
- **passed** → execute
  - Kind: next
  - Decided by:
    - `level-right`
- **findings** → planning
  - Kind: next
  - Decided by:
    - `level-right`
