## execute · Deliver the tasks

**Purpose:**
Deliver the plan's tasks, each with its proof observed.

**Context:**
same

**Profile:**
executor

**Procedure:**
1. observe `read-tasks` · Read the plan's Tasks and, for each task, the
   lines of the Meaning it realizes. The build starts only after the owner's
   yes that the work's way calls for: for simple work the yes to what is
   wanted, beyond it the yes to the plan. A plan with no design choice is
   reviewed first and approved afterwards, so a passed review alone does not
   start its build: the command refuses this action until `planning` has put
   the reviewed plan to the owner and recorded their yes. On re-entry by
   `delivery corrected`, correct only what the settled delivery findings
   name.
   - Blocked if: a task cannot be done as written
   - A returned action not approved (a worker stopped before an action on the always-yes list that no "Actions:" line names) is a blocker for the planner: take `findings`. The executor never approves it.
2. delegate `hand-tasks` · Use the fewest workers. Hand the tasks by the
   profile each calls for: the executor, or the profile its `Profile:` line
   names. By default hand all the tasks of one profile to one worker in one
   hand (`govkit hand <name> --unit tasks --tasks 1,2,3`, listing every
   task number); the command starts the worker on
   that profile's model, and refuses tasks of different profiles in one
   hand, naming which go together. It does not wait for the worker: tell
   the owner the worker's name and the expected time it printed, never an
   estimate of your own, and end the turn. The evidence comes back by
   itself: Notes, "A worker that is out", says what to do when the host
   tells you the worker has ended or wakes you to check it, how a worker
   that is still running is judged, and what holds while a question to the
   owner is open. Hand the next group when the last one is back. Split them further only for tasks that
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

A worker that is out: after a hand-over, made by your command or by a
route, this session ends its turn and does not wait on the worker with a
command (`govkit hand wait`, a sleep, a poll of its session), also when the
owner asked it to see the work through, unless the hand-over's output names
the wait.
- Tell the owner the worker's name and the expected time the command
  printed, never an estimate of your own, and end the turn.
- When the host tells you that the worker has ended, or wakes you at a set
  time: run `govkit next <name>`, in the form the message gives when it
  names one, and nothing before it. It files a result into the drafts,
  closes the worker's session and prints what the worker found; a worker
  that stopped without a result it records as failed, with its last words.
  Act on what the command prints, never on the words of the notice.
- When the notice comes while a turn is running: finish what the turn was
  doing first, then run the command.
- A worker that stopped for a permission, or that messaged this session
  itself, gives no notice that it ended. It is found at the timed check,
  which first comes at twice the expected time.
- A worker still running at a check is shown with its minutes against the
  expected time and its last lines; judge it by them. Where the lines show
  it moving on, leave the next check as set, or move it to when the worker
  should be done (`govkit hand again <id> --minutes <n>`). Where they show
  it stuck (nothing new since the last check, one step repeated, a wait for
  something that will not come), stop it (`govkit hand stop <id> --why
  "<reason>"`): the hand-over is recorded as failed and its session is
  kept to look at. Then hand the work again or do it here. An hour past the
  first check the command offers only to stop the worker or to tell the
  owner.
- When a question to the owner is open: run the command all the same, so
  that a result is filed, and do only what does not depend on their answer.
  Put no new ask. Where the worker is still running, move the next check
  out. Repeat the open question once, not again at each later check.
- On a host that cannot wake a session the hand-over says so (its line
  `waiting:`) and names the command that waits for the worker: run it.
