## plan-review · Review the plan

**Purpose:**
Check the whole plan before anything is built: the purpose, the wanted
item, the research, the meaning and the tasks, read together.

**Context:**
same

**Profile:**
planner

**Isolation:**
by stakes

**Procedure:**
1. observe `read-plan` · Read, at the plan's commit: the capability's
   Purpose, the wanted item, the research entries the plan cites, and the
   plan's Meaning and Tasks. The command says whether the Meaning is
   unchanged since its approval. On re-entry after a correction, review the
   changed parts and what depends on them.
   - Produces: `plan-ledger` › plan-review
   - Blocked if: an input is missing, or the Meaning has changed since its approval
2. review `research-covers` · The research covers every repository surface
   the meaning touches, checked against the repository itself and not only
   against the report.
   - Of: `read-plan`
   - Against: `research` › report; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
3. review `meaning-sound` · The meaning delivers the wanted item, serves the
   purpose and is the least that is sufficient; no fewer items would do.
   - Of: `read-plan`
   - Against: `capability` › purpose; `capability` › wanted; `plan` › meaning
   - Produces: `plan-ledger` › plan-review
4. review `tasks-faithful` · The tasks carry the whole meaning and nothing
   else, each proof would show what it claims, and a cheap executor can
   follow each task from the repository alone.
   - Of: `read-plan`
   - Against: `plan` › meaning; `plan` › tasks
   - Produces: `plan-ledger` › plan-review
5. review `stakes-right` · The stakes are right for what a mistake would
   cost.
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Ref: rules `stakes`
   - Produces: `plan-ledger` › plan-review

**Records:**
- `plan-ledger` › plan-review — `read-plan`, `research-covers`, `meaning-sound`, `tasks-faithful`, `stakes-right`

**Routes:**
- **passed** → execute
  - Kind: next
  - Decided by:
    - `stakes-right`
- **findings** → planning
  - Kind: next
  - Decided by:
    - `stakes-right`

**Notes:**
The template holds the questions each review step answers. When the stakes
rule says the review is independent, the review steps run in a worker that
gets the inputs of `read-plan` and nothing from the planner.
