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
2. delegate `hand-tasks` · Use the fewest workers. Hand tasks sequentially
   by the profile each calls for (the executor, or its `Profile:` line),
   grouping contiguous tasks of one profile into one hand (`govkit hand
   <name> --unit tasks --tasks 1,2,3`), and hand the next group when the
   last one is back. A task whose Where line says why it is small enough to
   do here is done here. On re-entry by `delivery corrected`, the planner
   makes a fix itself when it is a small, bounded, low-risk edit; otherwise
   it hands it, and the worker is given the lines to fix in its packet.
   - Ref: rules `workers`
   - Invokes: worker
   - Passes: the task or tasks, each with the Meaning lines it realizes, and nothing else from this context
   - Expects: `plan-ledger` › evidence
   - Then: `assess-returns`
   - Produces: `plan-ledger` › evidence
3. judge `assess-returns` · For each returned entry: was the proof
   observed, and does the result match the task? Correct inside the task;
   return everything else as a finding or a follow-up.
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
A failed proof is retried only with a correction for a known cause; the
proof itself is never changed to pass. A costly or external run gets at
most two more attempts.
