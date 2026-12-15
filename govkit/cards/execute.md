## execute · Deliver the tasks

**Purpose:**
Deliver the plan's tasks, each with its proof observed.

**Context:**
same

**Profile:**
executor

**Procedure:**
1. observe `read-tasks` · Read the plan's Tasks and, for each task, the
   lines of the Meaning it realizes. On re-entry by `delivery corrected`,
   correct only what the settled delivery findings name. A returned action
   not approved (a worker stopped before an action on the always-yes list
   that no "Actions:" line names) is a blocker for the planner: take
   `findings`; the executor never approves it.
   - Blocked if: a task cannot be done as written
2. delegate `hand-tasks` · Run the loop for worker tasks; do a `Where: here`
   task here. On re-entry by `delivery corrected`, the planner makes a fix
   itself when it is a small, bounded, low-risk edit; otherwise it runs the
   loop with the lines to fix in the packet.
   - Ref: rules `workers`
   - Invokes: worker
   - Passes: one task with the Meaning lines it realizes, and nothing else from this context
   - Expects: `plan-ledger` › evidence
   - Then: `assess-returns`
   - Produces: `plan-ledger` › evidence
3. judge `assess-returns` · At each loop boundary or local task: was every
   proof observed, and does the result match the task? Correct inside the
   task; return everything else as a finding or a follow-up.
   - Ref: rules `findings`, `follow-ups`
   - Produces: `plan-ledger` › evidence

**Records:**
- `plan-ledger` › evidence — `hand-tasks`, `assess-returns`

**Routes:**
- **delivered** → delivery-review
  - Kind: next
  - Decided by:
    - `assess-returns`
- **findings** → planning
  - Kind: next
  - Decided by:
    - `assess-returns`

**Notes:**
Cold retries follow the task's profile and verify mode; a proof is never
changed to pass, and judgment profiles take no automatic retry.
