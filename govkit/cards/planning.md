## planning · Work out what is wanted, and plan it

**Purpose:**
Work out with the owner what is wanted (the intent: capability purposes and
wanted items), then, for the items to be built now, have the owner approve
the plan's meaning and write its tasks. A main session takes the request,
has the research done, writes the intent and asks it. For work beyond simple
the kit starts the change's planner at that yes: the main session writes
nothing more for the change, and the planner does the rest, to the change's
end, from the records the start prints and not from the main session's
conversation. Simple work stays with the main session and its one ask, as
does all work on a host that cannot start a session.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. act `first-look` · When the start asks for it, give the first look at
   the work: rate it for risk, openness and reach, each low, middle or high,
   as an educated guess from the owner's request, the records and the
   follow-ups the start printed, without reading code (`govkit rule ratings`
   says how each is rated): `govkit level <name> risk <rating> openness
   <rating> reach <rating> --why "<one line>"`. Tell the owner the line the command prints,
   which marks it as a first guess. The command also says how far research
   goes. The ratings decide which path the work takes: do not ask the owner
   which path to take. When they make it simple work (risk low, openness
   low, reach low or middle), start planning again (`govkit start planning
   <name>`): the card and the drafts then hold only what simple work is due.
   The command ends with the profile the work calls for and where this
   session stands against it. That binds the session that will write the
   plan: on a weaker profile, stop and ask the owner before anything else is
   put to them; on a stronger one, carry on and offer the cheaper planner in
   your next ask. A main session whose work is beyond simple, on a host that
   can start a session, will not write the plan and does neither (Notes,
   "The session's profile").
   - Mutates: the start record
2. observe `read-context` · Read what the command printed: the owner's
   request in their words when there is one; every capability's purpose and
   the names of its requirements; the wanted items, with what each depends
   on and its state; the open follow-ups; the research entries with their
   summaries (those older than their sources are flagged); the open plans;
   the project's own rules for this action; under "Profile", the profile
   this project takes requests in on and where this session stands against
   it, which stops nothing, and the number of files a planning session reads
   itself before research. On re-entry also the plan as it
   stands and the open findings in its ledger. Read the research entries
   the summaries show to be relevant.
3. judge `settle-findings` · On re-entry: list the findings (`govkit finding
   list <name>`) and settle each open one, as the findings rule says, with
   `govkit finding settle`; do not edit the ledger by hand. A finding that touches a purpose, a wanted item or
   the meaning sends the work back through the stop that approved it.
   A finding that returns an action on the list that always needs a yes
   (rule `always`, rule 1) which the plan does not name: ask the owner about
   that one action alone, settle the line with the action and their words,
   add the action to the "Actions:" line of the task that takes it, with that
   line's reference, and take `corrected`.
   - Ref: rules `findings`
4. judge `understand` · Runs only when the request is unclear: ask only
   what is unclear, and go on when the owner has answered. A clear request
   goes straight on. With no request, the work is for items that exist.
   A main session told to work on a wanted item that is beyond simple starts
   its planner as at a yes: `govkit hand <name> --unit planning --items
   <id>[,<id>]`; it tells the owner the planner's name and workspace the
   command printed and writes nothing more for the change. Simple work, the
   planner itself, and a session on a host that cannot start one go on at
   `develop-meaning`.
5. judge `plan-research` · Write the questions that the intent and the
   meaning depend on, after the owner has said what is wanted.
   - When: beyond
   - Ref: rules `research`
   - Produces: `research` › question
6. delegate `conduct-research` · Have each question answered by a research
   worker, and work from its report: `govkit hand <name> --unit research`.
   Before the report, this session reads only what the request and the
   records name, and no more files than the number the start printed under
   "Profile". Two exceptions, each answered here in one short note with no
   question entry: a question that only this session can judge, where the
   note says why; and reading within the limit that is cheaper than a
   hand-over. The command does not wait for the worker: tell the owner the
   worker's name and the expected time it printed, never an estimate of
   your own, and end the turn. The report comes back by itself. Notes, "A
   worker that is out", says what to do when the host tells you the worker
   has ended or wakes you to check it, how a worker that is still running
   is judged, and what holds while a question to the owner is open.
   - When: beyond
   - Invokes: worker
   - Passes: the questions, each with its decision, budget and stop condition
   - Expects: `research` › report
   - Then: `scope`
   - Produces: `research` › report; `research` › note
7. judge `scope` · Propose the capabilities the request needs. Talk
   it through until the owner agrees. Draft the purpose of each new
   capability.
   - When: beyond
   - Ref: rules `research`, `capabilities`
   - Produces: `capability` › purpose
8. judge `shape-items` · Propose the pieces of work, with the items each
   depends on. Talk it through. Settle each
   overlap with another item or an open plan: take it in, keep it apart
   with the boundary written down, or send it on as a follow-up.
   - When: beyond
   - Ref: rules `research`, `follow-ups`
   - Produces: `items` › item
9. judge `shape-requirements` · Take one item at a time. For each
   capability it touches, propose the requirements it adds, changes or
   removes, with their scenarios.
   - When: beyond
   - Ref: rules `capabilities`
   - Produces: `items` › item
10. judge `order` · Say what can be done first. Where it is not already
   known, ask what matters most to the owner. Recommend what to work on
   next.
   - When: beyond
11. act `write-intent` · Write the purposes and the items (`govkit record
   new <plan name> purpose --id <capability>`, `... item --id <id>`) and
   answer the approval draft the start printed.
   - Mutates: the capability purposes and wanted items named
   - Produces: `capability` › purpose; `items` › item; `governance-ledger` › approval
12. judge `approve-intent` · Approve the intent?
   - When: beyond
   - Options: approve and plan now / approve and stop / revise / withdraw
   - Stop: when a purpose or an item is new or changed
   - Ask: check the drafts first: `govkit route planning <name> "intent
     approved" --check`. Show the text the check printed under "Put this to
     the owner", unchanged, and ask; show the full text only when the owner asks. "What
     comes next" holds the recommendation, and the route taken records the
     owner's choice. On "approve and plan now" for work beyond simple, the
     route starts the change's planner: tell the owner the planner's name
     and workspace the route printed, and write nothing more for that change
     (rule 6). Where the route says it started none, do what it prints. On
     "approve and stop" nothing is started.
     When the intent is one small item, the plan is drafted
     and its Meaning written before this stop, and one check, `plan written
     --check`, is run in place of this one. The intent and the meaning are
     then put as one decision in one ask. The owner's one answer is passed to
     `govkit open`, and the route `plan written` that follows records both
     approvals.
     Also at this stop: the inputs list "Offered follow-ups to put to the
     owner", offered follow-ups that no open plan will ask about (seen in
     work that had no plan or in a plan that is no longer open, simple work
     that was merged among them, some from a project's agent). Put each to the owner in the same ask, with a recommendation:
     keep it (`govkit follow-up set <id> open --owner "<their words>"`) or
     drop it (`... dropped --owner "<their words>"`). When there are none,
     say nothing.
13. judge `develop-meaning` · For the item or items to build now, each with
   its dependencies delivered, draft the plan: `govkit record new <plan name> plan
   --items <id>[,<id>]`; write its Meaning part and check it with `govkit record
   submit <plan name> plan`. For simple work no branch or worktree exists until
   the owner says yes; a planner writes in the change's folder, where nothing
   is committed until that yes.
   List the parts affected, then make the three ratings firm, each with
   its reason: reach from that list, risk from the way chosen (`govkit level
   <plan name> risk|openness|reach <rating> --why "<reason>"`). Each call
   says again which profile the work calls for; act on it as at the first
   look. Write the
   section "Actions that need a yes": each action on the list that always
   needs the owner's words (rule `always`, rule 1) that the work needs, with
   what, where and why, or none.
   - Ref: rules `research`, `ratings`
   - Produces: `plan` › meaning
14. act `write-simple-tasks` · Write the tasks now, in the plan draft, as the
   template asks: the one ask covers them. Each step names a file inside a
   listed part. Put each approved action on the "Actions:" line of the task
   that takes it. Write no Tests or Documentation block: a test or a document
   the work needs is a step of a task. The work is asked once, at
   `approve-meaning`: after the owner's yes and `govkit open`, take `plan
   written` with their words, and write nothing more.
   - When: simple
   - Mutates: the plan's Tasks part
   - Produces: `plan` › tasks
15. act `write-meaning` · Write the plan-ledger approval entry, if the
   meaning was revised. Then run `govkit route
   planning <plan name> "plan written" --check`. It exits 0, prints the text
   to put to the owner, and stores the fingerprint of what they will be shown.
   For simple work it checks the whole plan, tasks included; for other work
   it runs before the tasks are written, and says so.
   - Mutates: the plan-ledger approval entry
   - Produces: `plan-ledger` › approval
16. judge `approve-meaning` · Approve the meaning?
   - Options: approve and begin / approve and hold / revise / withdraw
   - Stop: always
   - Ask: show the text the check printed under "Put this to the owner",
     unchanged, and ask; show the full text only when the owner asks. It ends
     with the choice: approve and begin (recommended), approve and hold,
     revise, withdraw. On yes, open the change with the owner's words: `govkit open <plan name>
     --items <id>[,<id>] --approved "<their words>"`. It makes the branch
     and worktree and moves the plan draft and the drafts there; where they
     were made for the planner at the yes to what is wanted, it uses them and
     first brings the branch up to the default branch. On approve
     and hold, run `govkit hold <plan name> --owner "<their words>"` as the
     very next step after the yes is recorded, at whichever stop it was
     given; the plan is still written and reviewed, and nothing is built
     until the owner says go ahead (`govkit hold <plan name> go --owner
     "<their words>"`). On no,
     the drafts are deleted and nothing else exists but what the route leaves
     a planner to answer from (Notes). Simple work has no
     stop before this one: put each follow-up the inputs list under "Offered
     follow-ups to put to the owner" in this same ask, with a
     recommendation: keep it (`govkit follow-up set <id> open --owner
     "<their words>"`) or drop it (`... dropped --owner "<their words>"`).
     When there are none, say nothing.
17. act `write-tasks` · In the worktree, write the plan's Tests and Documentation
   sections, then the tasks, as the template asks. Put each approved action
   (the plan's section "Actions that need a yes") on the "Actions:" line of
   the task that takes it.
   - When: beyond
   - Mutates: the plan's Tasks part
   - Produces: `plan` › tasks

**Records:**
- `research` › question — `plan-research` · when: a question is asked of a worker
- `research` › report — `conduct-research` · when: a question was asked of a worker
- `research` › note — `conduct-research` · when: the planner answers a question itself
- `capability` › purpose — `scope`, `write-intent` · when: a capability is new or its purpose changes
- `items` › item — `shape-items`, `shape-requirements`, `write-intent` · when: an item is new or changed
- `governance-ledger` › approval — `write-intent` · when: a purpose or an item is new or changed
- `plan` › meaning — `develop-meaning` · when: on plan written
- `plan-ledger` › approval — `write-meaning` · when: on plan written
- `plan` › tasks — `write-simple-tasks`, `write-tasks` · when: on plan written

**Routes:**
- **plan written** → plan-review
  - Kind: next
  - Decided by:
    - `approve-meaning` → approve
    - `write-simple-tasks`
    - `write-tasks`
- **corrected** → execute
  - Kind: next
  - Decided by:
    - `settle-findings`
- **delivery corrected** → execute
  - Kind: next
  - Decided by:
    - `settle-findings`
- **intent approved** → intent recorded
  - Kind: end
  - Decided by:
    - `approve-intent` → approve and stop
- **intent approved and planning** → planning
  - Kind: next
  - Decided by:
    - `approve-intent` → approve and plan now
- **withdrawn** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-intent` → withdraw
    - `approve-meaning` → withdraw

**Notes:**
How the intent is worked out: it is a conversation, approved once at its
end. Propose, then ask: never open with a question the request or the
repository could answer. One thing at a time: the division, then the items,
then one item's requirements. Say what you assumed, so the owner can
correct it. Use scenarios as the questions: "WHEN X, THEN Y: is that
right?" Stop when another round would not change what is recorded.
"revise" returns to the step that developed the text; it is not a route.
The purposes, the items, their approval and the research are committed on
the records branch; the plan and its ledger on the change's branch. The
owner may withdraw a plan at any stop; the items stay wanted. Before the
owner's yes to the plan nothing is committed on the change's branch, and a no
removes everything: the route closes the change's workers, removes the branch,
worktree and drafts, and records their words on the records branch. Where a
planner had its own folder, the route makes it again, empty, and leaves its
workspace, so that the planner can still answer the owner; it then runs every
later command from the main folder, which the route names. A branch that
holds commits is kept, and the route says how to remove it on their release. A correction that leaves the Meaning as approved goes by
`corrected`: no owner, no new review. The command names the target. `plan
written` is for a changed Meaning and the first tasks; for simple work it
goes to `execute`, since no plan review is due. A report that stopped at its budget or was blocked does not
support an intent or a meaning unless the owner has seen that it did. When
more than half of an approved meaning is replaced, hand planning to a fresh
context; the plan is new, and its review is a first review, by a fresh worker.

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

The session's profile: `govkit level` names the profile the work calls for
(`govkit rule ratings`, "Who runs on what") after the first look and whenever a
rating is set, and says where this session stands against it.
- This binds the session that writes the plan: the change's planner, and
  the main session when the work is simple or the host cannot start a
  session. A main session whose change goes to a planner is not held to the
  planner's profile and puts none of this to the owner: the kit starts the
  planner on that profile, and no check refuses the main session for it.
- On a weaker profile, stop and ask the owner before anything else is put
  to them. Three choices, the first recommended: change this session's
  model, which keeps what the session has learned; hand the planning to a
  new session on the profile called for; or carry on as it is. The check
  before any ask in planning refuses until their answer is recorded.
- On a stronger profile, carry on. The check before your next ask adds the
  offer of the cheaper planner to the text to show: put it to the owner
  with the rest, changing this session's model first, handing on second.
- A change of model is made by you, with your host's own tool where it has
  one (Paseo's tool for agents sets a session's model and effort); where it
  has none, tell the owner how to change it. Then run `govkit models
  <name>`: its last line names the profile the session is now on.
- Every answer is recorded with the owner's words, carry on included:
  `govkit models set <name> planner --model <id> --thinking <effort>
  --owner "<their words>"`. It holds for the profile called for when it was
  given; a rating raised past it brings the stop again.
- During the build no ask comes before acceptance, so nothing refuses: when
  a rating you raise makes `govkit level` say this session is weaker, stop
  there and ask the owner the same three choices.
- To hand the planning on, write a brief and run `govkit hand <name> --unit
  planning --brief <file>`. The brief holds the owner's request in their
  words, what they have decided and approved so far, the ratings with their
  reasons, what was read and what it showed, where the drafts and records
  are, and what is left to do. It is the new session's whole account of the
  conversation; the first look and the drafts stay in place for it. The
  command runs at any point of the change. When the owner's answer came
  with a yes to an ask, record that yes by its route first, then hand on:
  the new session works from the records, not from the brief's word. After
  the command, write nothing more for that work: the new session owns the
  change (rule 6).
