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
2. review `research-sufficient` · There is enough research and evidence,
   inside the repository and outside it, to support the approved meaning:
   every decision and claim in it rests on a report, and no question that
   mattered was left unasked.
   - Of: `read-plan`
   - Against: `research` › question; `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
3. review `research-covers` · The research covers every repository surface
   the meaning touches, checked against the repository itself and not only
   against the report.
   - Of: `read-plan`
   - Against: `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
4. review `meaning-sound` · The meaning delivers its items, serves the
   purposes and is the least that is sufficient; no fewer items would do.
   - Of: `read-plan`
   - Against: `capability` › purpose; `items` › item; `plan` › meaning
   - Produces: `plan-ledger` › plan-review
5. review `tasks-faithful` · The tasks carry the whole meaning and nothing
   else, each proof would show what it claims and is one named test or one short
   check (a suite or a long job is a finding), a cheap executor can
   follow each task from the repository alone, and each Where line that
   keeps a task here is right: the task is a small, bounded, low-risk edit.
   - Of: `read-plan`
   - Against: `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
6. review `tests-and-documents` · The plan's Tests and Documentation
   sections are sound, and each document names its file, reader and point.
   - Of: `read-plan`
   - Against: `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
7. review `depth-right` · The depths on the plan's Review line, and the
   reason under Why, are right for this change: weigh the factors of the
   rule yourself. A depth that is too light is a finding that touches the
   meaning.
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Ref: rules `independent-review`
   - Produces: `plan-ledger` › plan-review

**Records:**
- `plan-ledger` › plan-review — `read-plan`, `research-sufficient`, `research-covers`, `meaning-sound`, `tasks-faithful`, `tests-and-documents`, `depth-right`

**Routes:**
- **passed** → execute
  - Kind: next
  - Decided by:
    - `depth-right`
- **findings** → planning
  - Kind: next
  - Decided by:
    - `depth-right`

**Notes:**
A re-check in the planner's context is written as the short entry the template shows. The full entry is short too: what was read in a line or two, the findings, and one line for each thing judged sound. Notes (`[note]` lines) alone allow `passed`; no review round follows them.
The template holds the questions each review step answers. When the owner
asks for an independent review of a purpose or of wanted items, before any
plan exists, the research and soundness steps run on that text and the
entry is written to the capability ledger. When the plan's
Review line gives the plan a depth above Verification, the first review
steps run in a worker that gets the inputs of `read-plan` and nothing from
the planner. The review is told its depth and works to it (rule
`independent-review`); at Deep and Adversarial it also looks for a simpler or
better way to the same outcome and writes what it finds under Findings.
