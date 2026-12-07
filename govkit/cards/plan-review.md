## plan-review · Review the plan

**Purpose:**
Check the whole plan before anything is built: the capabilities the change
touches and their requirements, the purposes, the wanted items, the research,
the meaning and the tasks, read together.

**Context:**
same

**Profile:**
planner

**Isolation:**
by independent-review

**Procedure:**
1. observe `read-plan` · Read the inputs the command printed. The command says whether the Meaning is unchanged since its approval.
   - Ref: rules `findings`
   - Produces: `plan-ledger` › plan-review
   - Blocked if: an input is missing, or the Meaning has changed since its approval, unless the packet gives the reason it was written with `--unchanged`; then judge that reason
2. review `check-tasks` · Check the tasks against the meaning, and that Parts affected lists every part the work touches.
   - Ask: do the tasks carry the whole meaning and nothing more
   - Of: `read-plan`
   - Against: `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
3. review `check-documents` · Check the Tests and Documentation sections.
   - Ask: are the Tests and Documentation sections sound
   - Of: `read-plan`
   - Against: `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
4. review `review-risks` · Review the risks and assumptions.
   - Ask: are the stated risks true, and what was left out
   - Of: `read-plan`
   - Against: `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
5. review `review-meaning` · Review the meaning against the items and purposes.
   - Ask: can the tasks deliver the meaning and serve the purposes
   - Of: `read-plan`
   - Against: `capability` › purpose; `items` › item; `plan` › meaning; `plan` › tasks
   - Ref: rules `capabilities`
   - Produces: `plan-ledger` › plan-review
6. review `challenge-research` · Challenge the research.
   - When: open
   - Ask: is the research enough to judge the approach
   - Of: `read-plan`
   - Against: `research` › question; `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
7. review `challenge-alternatives` · Challenge the alternatives.
   - When: open
   - Ask: is there a better way the plan did not list
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Produces: `plan-ledger` › plan-review
8. review `level-right` · Confirm the three ratings (risk, openness, reach), each with its reason, and with them the route. A rating that is too low is a finding. For a plan with a Review line, confirm its level.
   - Ask: is the plan's level right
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

**Notes:**
Run `govkit record new <plan> plan-review`. It makes one section for each question that is due, each with its criteria; answer each, then `govkit record submit <plan>`. The first review of a plan is made by a worker handed the inputs of `read-plan`, the steps to do and the ratings (`hand --unit plan-review`); it gets the same record. A plan with a Review line is reviewed at its level (`--level <the plan's level>`): a check here, a review or a challenge by a worker. Notes alone allow `passed`. When the owner asks for an independent review of a purpose or of wanted items, before any plan exists, the `challenge-research`, `review-risks` and `review-meaning` questions are answered on that text and the entry is written to the capability ledger.
