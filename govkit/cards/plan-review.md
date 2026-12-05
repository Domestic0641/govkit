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
1. observe `read-plan` · Read the inputs the command printed. The command says whether the Meaning is unchanged since its approval; on re-entry, review in the planner's context what the correction changed.
   - Ref: rules `findings`
   - Produces: `plan-ledger` › plan-review
   - Blocked if: an input is missing, or the Meaning has changed since its approval, unless the packet gives the reason it was written with `--unchanged`; then judge that reason
2. review `check-tasks` · Check the tasks against the meaning.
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
   - Ask: is the research enough to judge the approach
   - Of: `read-plan`
   - Against: `research` › question; `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
7. review `challenge-alternatives` · Challenge the alternatives.
   - Ask: is there a better way the plan did not list
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Produces: `plan-ledger` › plan-review
8. review `level-right` · Confirm the level, and with it the route.
   - Ask: is the plan's level right
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Ref: rules `independent-review`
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
Run `govkit record new <plan> plan-review --level <the plan's level>` (or `recheck` after a correction in the planner's context). It makes one section for each question of the level, each with its criteria; answer each, then `govkit record submit <plan>`. A review or challenge is made by a worker handed the inputs of `read-plan` and its level (`hand --unit plan-review`); it gets the same record. Notes alone allow `passed`. When the owner asks for an independent review of a purpose or of wanted items, before any plan exists, the `challenge-research`, `review-risks` and `review-meaning` questions are answered on that text and the entry is written to the capability ledger.
