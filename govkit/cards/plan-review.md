## plan-review · Review the plan

**Purpose:**
Check the whole plan before anything is built: the capabilities the change
touches and their requirements, the purposes, the wanted items, the research,
the meaning and the tasks, read together. The review is the same whether the
owner has approved the plan or is asked after it.

**Context:**
same

**Profile:**
planner

**Isolation:**
by independent-review

**Procedure:**
1. observe `read-plan` · Read the inputs the command printed. The reviewer is told whether the owner has approved the plan yet. A plan with no design choice is reviewed before the owner is asked: the reviewer's packet then says "Not yet approved" under "Approval", and nothing in the plan is read as approved. For an approved plan the command says whether the Meaning is unchanged since its approval. Do every step that is due either way, and judge each by the same criteria.
   - Ref: rules `findings`
   - Produces: `plan-ledger` › plan-review
   - Blocked if: an input is missing, or the Meaning of an approved plan has changed since its approval, unless the packet gives the reason it was written with `--unchanged`; then judge that reason
2. review `check-tasks` · Check the tasks against the meaning, and that Parts affected lists every part the work touches.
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
   - When: open
   - Ask: is the research enough to judge the approach
   - Of: `read-plan`
   - Against: `research` › question; `research` › report; `research` › note; `plan` › meaning
   - Ref: rules `research`
   - Produces: `plan-ledger` › plan-review
7. review `challenge-alternatives` · Challenge the alternatives.
   - When: open
   - Ask: is there a better way the plan did not list
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Produces: `plan-ledger` › plan-review
8. review `level-right` · Confirm the three ratings (risk, openness, reach), each with its reason, and with them the route. A rating that is too low is a finding. For a plan with a Review line, confirm its level.
   - Ask: is the plan's level right
   - Of: `read-plan`
   - Against: `plan` › meaning
   - Ref: rules `ratings`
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
Run `govkit record new <plan> plan-review`. It makes one section for each question that is due, each with its criteria; answer each, then `govkit record submit <plan>`. The first review of a plan is made by a worker handed the inputs of `read-plan`, the steps to do and the ratings; it gets the same record. The route that recorded the plan (`plan written`) starts that reviewer, so no hand-over command is run; only where the route says that it could not start one is the command it names run (`govkit hand <name> --unit plan-review`). When the review is back, judge it by its entry and take the route it supports. For a plan the owner has not approved yet, `passed` goes to `planning`: the planner puts the reviewed plan to the owner, with what this review found, and nothing is built before their yes. A plan with a Review line is reviewed at its level (`--level <the plan's level>`): a check here, a review or a challenge by a worker. Notes alone allow `passed`. When the owner asks for an independent review of a purpose or of wanted items, before any plan exists, the `challenge-research`, `review-risks` and `review-meaning` questions are answered on that text and the entry is written to the capability ledger.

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
