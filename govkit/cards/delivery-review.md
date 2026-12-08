## delivery-review · Review the delivery

**Purpose:**
Check what was built against the plan and the evidence, task by task.

**Context:**
same

**Profile:**
planner

**Isolation:**
by independent-review

**Procedure:**
1. observe `read-delivery` · Read the mechanical check the command printed and wrote into the draft, with the plan, the evidence and the list of changed files. Run no test: the check is the proof of record. Starting this action runs the proofs and the project's check (up to their limits) unless the code is unchanged since they ran.
   - Ask: what was read and what the check flagged
   - Ref: rules `findings`, `ratings`
   - Produces: `plan-ledger` › delivery-review
   - Blocked if: an evidence entry is missing or its commit is not on the branch
2. review `tasks-delivered` · Check each task against its diff and proof.
   - Ask: is each task delivered as planned
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
3. review `nothing-unplanned` · Check for unplanned changes.
   - Ask: did anything unplanned change
   - Of: `read-delivery`
   - Against: `plan` › tasks
   - Produces: `plan-ledger` › delivery-review
4. review `actions-match` · Compare the actions the evidence says were taken (its section "Actions that needed a yes") with the tasks' "Actions:" lines, the plan's section "Actions that need a yes" and the owner's later yes on the ledger's lines; one that none of them covers is a finding.
   - Ask: was every action taken covered by an approval
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
5. review `stays-within-plan` · The owner approved the item of simple work, and was shown no parts and no tasks: the planner wrote those after the yes, and no one reviewed them. Read the result against the item, then against the planner's tasks and Parts affected. Did the result stay within what the item says changes, and clear of what it lists as not included? A result that goes outside the item is a finding, also where a task asked for it.
   - When: simple
   - Ask: does the result stay within its listed parts, its ratings and every requirement the item did not name
   - Of: `read-delivery`
   - Against: `items` › item; `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
6. review `tests-and-documents` · Check the planned tests and documents.
   - When: beyond
   - Ask: were the planned tests and documents made
   - Of: `read-delivery`
   - Against: `plan` › tasks; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review
7. review `criteria-shown` · Check each scenario against the evidence.
   - When: beyond or requirement-text
   - Ask: is each scenario shown by evidence
   - Of: `read-delivery`
   - Against: `items` › item; `plan` › meaning; `plan-ledger` › evidence
   - Produces: `plan-ledger` › delivery-review

**Records:**
- `plan-ledger` › delivery-review — `read-delivery`, `tasks-delivered`, `nothing-unplanned`, `actions-match`, `stays-within-plan`, `tests-and-documents`, `criteria-shown`

**Routes:**
- **passed** → completion
  - Kind: next
  - Decided by:
    - `actions-match`
    - `stays-within-plan`
    - `criteria-shown`
- **findings** → planning
  - Kind: next
  - Decided by:
    - `actions-match`
    - `stays-within-plan`
    - `criteria-shown`

**Notes:**
The command runs the mechanical check when this action starts, and the project's check with it, once for each state of the code (a start on unchanged code reuses it; `--fresh` runs it again). Who reviews: the start output says which case holds and what to do. When a fresh session is due, the route that recorded the delivery (`delivered`) starts it, so no hand-over command is run; only where the reviewer could not be started is the command the start names run (`govkit hand <name> --unit delivery-review`). When the review is back, judge it by its entry and take the route it supports. Run `govkit record new <plan> delivery-review` (the start makes the short `recheck` record when the planner re-reviews a correction); it makes one section for each question, each with its criteria, and writes Proofs run and Mechanical check itself (when it cannot run the check it names the command to run). Answer each, then `govkit record submit <plan>`. Who reviews: rule `ratings`. Work done in place does not come here: it has no tasks, and the route that closes it checks it. Notes alone allow `passed`.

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
