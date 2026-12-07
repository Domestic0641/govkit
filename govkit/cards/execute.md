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
   correct only what the settled delivery findings name.
   - Blocked if: a task cannot be done as written
   - A returned action not approved (a worker stopped before an action on the always-yes list that no "Actions:" line names) is a blocker for the planner: take `findings`. The executor never approves it.
2. delegate `hand-tasks` · Use the fewest workers. Hand the tasks by the
   profile each calls for: the executor, or the profile its `Profile:` line
   names. By default hand all the tasks of one profile to one worker in one
   hand (`govkit hand <name> --unit tasks --tasks 1,2,3`, listing every
   task number, then `govkit hand wait`); the command starts the worker on
   that profile's model, and refuses tasks of different profiles in one
   hand, naming which go together. Split them further only for tasks that
   can run at the same time, or for a gain in time, cost or quality; the
   evidence states it. A task whose Where line says why it is small enough to do
   here is done here. A worker never changes a planned test or proof itself: it returns it.
   The planning session decides the correction. On re-entry by
   `delivery corrected`, the planner makes a fix itself when it is a small,
   bounded, low-risk edit; otherwise it hands it, and the worker is given
   the lines to fix in its packet.
   - Invokes: worker
   - Passes: the task or tasks, each with the Meaning lines it realizes, and nothing else from this context
   - Expects: `plan-ledger` › evidence
   - Then: `assess-returns`
   - Produces: `plan-ledger` › evidence
3. judge `assess-returns` · For each returned entry: the evidence records
   what the worker ran, as its account; was the proof observed, and does
   the result match the task? Correct inside the task; return
   everything else as a finding or a follow-up. After the last task has
   returned and is assessed, the next step is the delivery review: take
   `delivered`.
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
The planner may run this action here or hand it whole to an executor in a
fresh context, which returns the evidence entries and findings and none of
its working detail. A failed proof is retried only with a correction for a
known cause; the proof itself is never changed to pass. A costly or
external run gets at most two more attempts.
