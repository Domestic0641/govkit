## plan-review · Review the plan

**Purpose:**
Check the whole plan before anything is built: the purposes, the wanted
items, the research, the meaning and the tasks, read together.

**Context:**
same

**Profile:**
planner

**Isolation:**
by independent-review

**Procedure:**
1. observe `read-plan` · Read, at the plan's commit: the
   purposes of the capabilities touched, the wanted items, the research
   entries the plan cites, and the
   plan's Meaning and Tasks. The command says whether the Meaning is
   unchanged since its approval. On re-entry after a correction, the review
   is made in the planner's context: read the earlier review's findings in
   the plan ledger and `git diff <the commit the earlier review saw>..HEAD`,
   and review the changed parts and what depends on them. A correction that
   changed the meaning is a finding that touches the meaning.
   - Ref: rules `findings`
   - Produces: `plan-ledger` › plan-review
   - Blocked if: an input is missing, or the Meaning has changed since its approval, unless the packet gives the reason it was written with `--unchanged`; then judge that reason
2. review `check-tasks` · Check: the tasks carry the whole meaning and
   nothing else: each scenario of the items has a task that delivers it, and
   the files and entries the tasks name exist. A cheap
   executor can do each task as written from the repository alone. Each proof
   would show what it claims and is one named test or one short check (a suite
   or a long job is a finding). Each Where line that keeps a task here is
   right: the task is a small, bounded, low-risk edit.
   - Ask: do the tasks carry the whole meaning and nothing more
   - Of: `read-plan`
   - Against: `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
3. review `check-documents` · Check: the plan's Tests and Documentation
   sections are sound, and each document names its file, reader and point.
   - Ask: are the Tests and Documentation sections sound
   - Of: `read-plan`
   - Against: `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
4. review `review-risks` · Review: test each risk and assumption the plan
   states. Is the assumption true, and is the damage limited as the plan
   claims? Name one the plan leaves out. The research covers every repository
   surface the meaning touches, checked against the repository itself and not
   only against the report.
   - Ask: are the stated risks true, and what was left out
   - Of: `read-plan`
   - Against: `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
5. review `review-meaning` · Review: the tasks can deliver the meaning. The
   meaning delivers its items and serves the purposes.
   - Ask: can the tasks deliver the meaning and serve the purposes
   - Of: `read-plan`
   - Against: `capability` › purpose; `items` › item; `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
6. review `challenge-research` · Challenge: first say whether the research is
   enough to judge the approach and its alternatives. If it is not, the
   finding is the question that must be answered first, not an opinion. Every
   decision and claim in the meaning rests on a report, and no question that
   mattered was left unasked.
   - Ask: is the research enough to judge the approach
   - Of: `read-plan`
   - Against: `research` › question; `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
7. review `challenge-alternatives` · Challenge: test the plan's "Simpler
   alternatives considered". Look for a simpler or better way that was not
   listed, and say what would make the approach fail. You may read the code
   and look things up; say what you read. Write each alternative under
   Findings: as a note, or as an open line when it should change the work.
   - Ask: is there a better way the plan did not list
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Produces: `plan-ledger` › plan-review
8. review `level-right` · The level on the plan's Review line, and the reason
   under Why, are right for this change: weigh the factors of the rule
   yourself. A level that is too light is a finding that touches the meaning.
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
A re-check in the planner's context is written as the short entry the template shows. The full entry is short too: what was read in a line or two, the findings, and one line under Answers for each step of its level, which says what was checked and what it showed, or points to a finding. Notes (`[note]` lines) alone allow `passed`; no review round follows them.
The plan's level
sets the procedure: the card prints the steps up to that level, each level
adding to the one below (rule `independent-review`). A review or challenge is
made by a worker that gets the inputs of `read-plan` and nothing from the
planner, and the steps of its level. When the owner asks for an independent
review of a purpose or of wanted items, before any plan exists, the
`challenge-research`, `review-risks` and `review-meaning` steps run on that text and the entry is
written to the capability ledger. The owner may change the level with a word
at any stop (`govkit level`).
