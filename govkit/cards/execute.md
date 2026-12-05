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
2. delegate `hand-tasks` · Hand every task on, singly or in groups (`govkit hand
   --unit tasks --tasks <n,…>`, then `govkit hand wait`), unless its Where
   line says why it is a small, bounded, low-risk edit, which is done
   here. A worker never changes a planned test or proof itself: it returns it.
   The planning session decides the correction and records what changed and
   why in the evidence, where the delivery review judges it; any other
   detail that has to change is recorded in the evidence too. Neither is a
   change of meaning, and neither is put to the owner. On re-entry by
   `delivery corrected`, the planner makes a fix itself when it is a small,
   bounded, low-risk edit and says why in the evidence; otherwise it hands
   it, and the worker reads the finding lines in the delivery review's entry
   in the plan ledger, as the worker card says. Each corrected task gets a
   new evidence entry, which tells the re-review which proofs to run again.
   - Invokes: worker
   - Passes: the task or tasks, each with the Meaning lines it realizes, and nothing else from this context
   - Expects: `plan-ledger` › evidence
   - Then: `assess-returns`
   - Produces: `plan-ledger` › evidence
3. judge `assess-returns` · For each returned entry: the evidence records
   what the worker ran, as its account; was the proof observed, and does
   the result match the task? Correct inside the task; return
   everything else as a finding or a follow-up.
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
