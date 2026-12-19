# Handing work to a worker

Status: approved by the owner on 2026-12-04; built (step 7f).

## Decided by the owner

1. Workers are started through Paseo, so that every session can be watched
   there. A plain command line is the fallback on a host without Paseo.
2. One Paseo workspace for each wanted item, on the change's worktree, and
   one for each capability, on the primary checkout. Every session for an
   item or a capability belongs in its workspace.
3. The owner's answer is not checked against the session record. The route
   needs the owner's words and records them; no failure has shown that more
   is needed.
4. Session labels as rules, the per-target lock and messages between
   sessions are not carried. A worker's session carries a readable name.
5. A worker's result comes back by itself: by the host's finish notice, and
   by a check of the handing session when no result is filed in time ("the
   worker returns a message to the planner as the normal route. If that
   doesn't happen for whatever reason within a specific time period, then
   the planner should check on it", 2026-12-08). A worker is its planner's
   child ("Children are fine .", "Because I never have to interact w
   them"). The time the owner is told is taken from evidence ("the
   estimated time should be realistic and based on evidence").
6. A change has one place and one owning session (the wanted item
   `work-has-one-place-and-owner`, 2026-12-08). The intake session takes
   the request and shows `# Intent` (`Intent View`) for Gate 0 approval. At
   Gate 0 approval, the kit starts a planner in the change's own workspace
   with `Expanded View` (unlocking `# Plan` and execution-prep instructions
   with `# Intent` locked by default) to own the change to its end.

## What the old kit had

About 2,800 lines in ten files (`audit/session-guards.md`, an unverified
inventory: 97 refusals and guards, 27 fixed limits). A session was created,
held, labelled, verified, sent a packet, polled and closed; one planner
held a lock per target; sessions returned results to each other by packets.

## The launcher

For whoever changes the launcher or adds a host.

One module speaks to a host (`bin/lib/launch.mjs`), and nothing else in the
kit does. It has one adapter for each host, and every adapter answers the
same operations. They are described here and nowhere else.

| Operation | What the kit uses it for | Paseo | Plain `pi` |
|---|---|---|---|
| start | start a worker on a model and an effort, with its first message | yes | yes: `pi -p`, detached, its output to a file |
| start with a finish notice | start the worker so that the host tells the handing session when it ends; the worker is made without the background mark, so it shows under its planner | yes | no |
| state | whether a worker is running, has stopped, has failed or is gone | yes | yes |
| last words | the last lines a worker wrote | yes | yes |
| usage | what a session has used, for the cost of a change | yes | no |
| name | name a session | yes | no |
| workspace | make sure the plan's workspace exists, and archive it | yes | no |
| close | archive a session, and say whether a named session is still open | yes | no |
| stop | interrupt a running session and leave it open | yes | no |
| timed wake-up | wake a session at set times: one named timer; set it, move it in place and remove it | yes | no |
| notify | send a session a queued message without waiting, so a running turn is not interrupted | yes | no |
| own session | name the session a command runs in | yes | no |
| terminal | open a visible workspace terminal for a long-lived command, check whether it is still listed, and kill it | yes | no |
| wait | hold one process until a session goes idle, times out, asks permission or errors | yes | no |

- **Three are needed and the rest are optional.** A host must start a
  worker, read its state and read its last words. Each adapter lists the
  operations it has. The kit asks that list before it uses an optional one,
  and an operation a host lacks answers "this host cannot …" with the
  reason and never throws. The kit then goes on as it did before that
  operation existed, and says so.
- **Paseo** is used when the `paseo` command is present, the command line
  otherwise.
- **Another host is another adapter in this module**, and nothing else
  changes. Every adapter must pass the same contract test
  (`tests/govkit/launch-contract.test.mjs`), which runs the same cases over
  each: every operation is done or declared missing, and none throws.
  A file for each adapter was not made: two adapters do not need it.

### Start environment and placement

For maintainers and live-trial operators. Every worker or helper start
(`paseo run`, the local-service finish-notice start, `paseo terminal`, and
plain `pi`) must bind only to the target workspace and folder it was given,
never to the calling session's own workspace or `pi` state (for example, when
launching a worker in a change worktree or a disposable trial checkout from
inside a Paseo session).

- **Inherited session environment is stripped.** Every start passes the
  caller's environment without `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID` or any
  `PI_*` variable, so neither Paseo nor `pi` inherits the caller's session,
  workspace or settings.
- **Placement cwd is verified.** On both Paseo start paths (the local service
  and `paseo run`), whenever the host reports a working folder, it is compared
  canonically against the requested `cwd`; a session started in another folder
  is force-archived and the start fails. Phase 1 primary-checkout research
  also requires positive folder or workspace confirmation when no `cwd` is
  reported, rather than assuming the caller's workspace was not inherited.

### How the finish notice is asked for

Paseo's command line cannot ask for the notice, and the notice cannot be
added to a session that is already running without sending it a second
prompt (research entry 40). So a worker that is to give one is created
through the local service that Paseo's own agent tools use, with the
handing session named as the one to tell. The address is read from Paseo's
own settings and is never written into the kit.

- **When the service refuses or cannot be reached** (a password on Paseo
  that the kit was not given, or an update of Paseo that changed the call),
  the worker is started with `paseo run` as before. The hand-over says
  `notice: not set` with the reason, and the timed check alone brings the
  result back.
- **When the call may have started a session** (no answer in time, or an
  answer that cannot be read), nothing is started a second time: the hand
  is kept in the state `unknown`, as for any uncertain start.
- The request the service takes is pinned by the contract test, so a change
  of the call shows there first. The record of how each result came back
  ("The expected time") shows the notice failing in use.
- **Rejected:** having the planner's agent start the worker with its own
  tool. The start would then rest on the agent doing it right.

## Workspaces

Targets are plans now, so a workspace is one per plan (decision 2 above
spoke of items and capabilities); the title is the plan's name. Workspace
creation is lazy: `govkit start` makes none, and all-low unprotected changes
(`risk`, `openness`, and `reach` all `low`, known non-empty paths, no protected
surface or capability delta, no mixed authorship or non-low warm anchor) stay in
the calling session in an isolated worktree without creating a second Paseo
workspace or starting a second planner. Beyond all-low unprotected work, the
plan's one workspace is made with the change's place (its branch and its
folder), on that folder, found by its folder and title before any is made, and
every later `govkit hand` starts its session there. The place is made at Gate 0
approval, so that the planner can be started in it with `Expanded View` ("The
planner of a change"). Where the place could not be made then, `govkit open`
(compatibility adapter) makes it at plan approval. Look for Gate 1 research in
the primary checkout, even when the request comes from a finished change's
workspace.

A running session cannot be moved to another workspace (tried live and
read from Paseo's source, research entry 48). That is why the planner is
started where it belongs and is not the main session carried over, and why
a session that opens a change itself stays where it is; the output says so.

A worker started with the finish notice is the child of the session that
handed the work on, and the kit does not detach it. A worker detached after
its start gives no notice (tried live, research entry 42), and the owner
does not need workers listed apart (decision 5 above). What follows from it:

- In Paseo's lists a child in its planner's workspace shows under the
  planner, and a child in another workspace shows like any session.
- Stopping or deleting a planner leaves its worker running. Closing a
  planner closes its workers in the same workspace, so the kit closes no
  planner while a worker of its own is out. A planner the owner closes
  takes its worker with it: the next kit command for the change finds the
  hand-over failed and says so, and the work is handed again.
- A session started without the notice is detached as before, and a failed
  detach is printed: planning handed on, a worker handed with `--wait`, and
  a worker whose notice the host refused.

Titles start with the role, then what the session works on: `research ·
<plan>`, `plan review · <plan>`, `execution · tasks 1,2 · <plan>`,
`delivery review · <plan>`, `planning · <plan>` for a change's planner,
`main · <topic>` for a main session and `done · <plan>` for the planner of
an accepted change.

- **A session the kit starts** is titled at its start.
- **A session that runs a command** is named by where it runs: a session
  that starts `planning`, `open`s a plan or starts an action of an open
  plan is named `planning · <plan>` when it runs in the change's folder and
  `main · <plan>` anywhere else. So a main session that scopes a change
  carries that change's name while it does.
- **A main session on any other topic** names itself with `govkit name
  <keyword>` (`rules/always.md`, 6). It is a kit command and not the host's
  own rename, so that the rule reads the same on every host.
- **To reuse a finished planner conversation**, give it the new request
  there. The `done ·` title is for the old change; it changes when the
  session starts intake for another change or takes up a new topic with
  `govkit name <keyword>`. See `govkit help name` for who can use it.
- With no Paseo nothing is named, and a rename that fails is said in one
  line. Neither stops the work.

When the plan ends, by `accepted` or by the route `withdrawn`, a workspace
titled with the plan's name on the primary checkout is archived, and the one
on the change's folder is left for its planner ("When a session is
closed"). No workspace step fails a call: the output says what was not made
or kept, and the work goes on.

## `govkit hand`

`govkit hand <name> --unit research | tasks | plan-review |
delivery-review [--questions <n,…> | --tasks <n,…>]`, where `<name>` is the
plan's.

It is called inside a started action, and the unit must suit the action:
research in `planning`, at either stage (for one-command Gate 1 research
dispatch and `list`/`show`, see `action-command.md`), tasks in `execute`, each
review in its own action. A fifth unit, `planning`, hands no work to a worker:
it hands the planning itself on to a new session, from inside any action or
none ("Handing planning on", below).

- **The packet** is the worker card, the result skeleton (the unit's
  template, filled with its header, printed once), the rules the unit needs, and the unit's inputs: the questions as drafted; or
  the tasks with the Executive summary, the scenario rows for the
  requirements they realize and any other Meaning part they name, and the
  plan's Tests and Documentation sections; or, for a review, the purpose of each capability
  the plan's items touch, each item's file, those capabilities'
  requirements at the default branch, the research the plan cites, the
  plan, and for a delivery review the evidence, the range of commits and
  its diff stat. The result section is last. A tasks packet also prints the
  `- [note]` lines of the plan's plan reviews, and, when handed after a
  delivery review with findings, that entry's number and its `open` and
  `note` lines and its `corrected` lines that touch the delivery. Nothing else from the calling
  context.
- **A re-review** is a review of a kind the plan's ledger already holds
  (a committed review with route `findings` or `passed`). Its packet says so
  first, and gives the finding lines, with their settlements, of the newest
  such review only (the entry numbers of the earlier ones are named, their
  findings having been settled before it), the diff since the commit that
  review read (for a delivery review, without `plans/<name>/`, with the
  evidence added since and the changed files), what the Meaning is, and the
  other inputs and the standards by path or name only. The research rule is
  named, not carried. The result section lets a part the corrections do not
  touch read `unchanged since entry <n>`. The Meaning is one of three things:
  unchanged since its approval; changed since the earlier review (the packet
  says so first, gives the Meaning's diff, and has it reviewed where it
  changed and where the tasks depend on it); or, after `plan written
  --unchanged`, "changed in wording only, as the planner says: <why>", with
  the diff against the last owner-approved Meaning, for the reviewer to judge
  that reason. When more than half of the Meaning's lines changed since the
  earlier review, the packet is a first review again, says so, and is the
  full packet.
- **The launch prompt** gives the packet's line count. A packet over 36,000
  characters is also written as part files `packet.1.md`, `packet.2.md`, …
  beside it, each at most 36,000 characters, cut at a heading or a blank
  line, and the prompt names them to read in order, each whole (the host's
  reading tool stops at 50 KB). The part files are removed when the hand is taken or has failed. The research rule is carried whole for
  research and for a first plan review; every other packet names it with
  `govkit rule research`.
- **The worker** runs in the plan's workspace (before the change's place
  is made, the calling session's), titled by its role (see Workspaces), on the
  provider, model and effort of the slot the ratings (or the task's `Profile:`
  line) pick for its role, or on the choice the owner named for that role (see
  "Models" below). The output names the model, the slot and what picked it. A
  model the host does not offer on the chosen provider is refused.
- **Roles and Gate 3 / Gate 6 isolated review dispatch.** Research runs on
  `researcher` and tasks run on `executor` (or the task's `Profile:` slot).
  Gate 3 (`Plan Review`) dispatches an `isolated` plan reviewer on
  `<tier>.reviewer` whenever risk, openness, or reach is above `low`, or any
  protected surface or declared capability delta is touched
  (`govkit/config/gates.yaml`). Gate 6 (`Verification`) always runs
  `deliver-check` first and dispatches an `isolated` delivery reviewer on
  `<tier>.planner` whenever risk is high, `deliver-check` flags issues, a
  protected surface is touched, or diff isolation thresholds trigger (`> 50`
  lines, `> 2` files, or `> 3` hunks in-context, mixed authorship, middle-risk
  in-context, or non-low warm anchor; or `> 150` lines, `> 5` files, or `> 12` hunks for worker
  bounds). Planning handed on runs on
  `<tier>.planner` with `Expanded View` after Gate 0 (delta block in the same
  session, full once in a fresh session). No hand-over runs on the
  `live-check` role; it can be chosen like the others, and the choice is
  shown, but it changes nothing the kit starts.
- **Tasks of different profiles** are not handed in one call. The hand is
  refused and names which task numbers go together; hand each group on its
  own.
- **The result** is the entry the unit's template asks for, written by the
  worker to a file the packet names. The worker commits nothing.
- **The hand-over does not wait.** It prints the worker's name, the
  expected time and when the first check is due, and the session ends its
  turn ("How a result comes back"). `--wait`, or `govkit hand wait <id>`
  afterwards, waits in the command instead: it is what a host that cannot
  wake a session does, and anyone may ask for it.
- **Filing a result** is the same whichever command does it, the check or
  the wait. The state becomes `returned`, or `failed` when the session ended
  with no valid result. A returned worker's cost is
  printed when the launcher reports one; a cost of 0 is "not reported by the
  launcher". On `returned` the command also prints the result's open and noted findings
  (or `findings: none`) and the first lines of what it did, so the result need
  not be read by hand. It puts the entry
  into the calling action's drafts, once: in the worktree once the change
  is open (also for research handed at the intent stage), otherwise in the
  primary checkout. Each bullet of the entry's "What could be improved" that is
  not "none" and names no existing follow-up id is filed as an `offered`
  follow-up of the plan, for the capability the text names or else `new`, and
  listed in the output (`filed follow-up: <id> · offered · for <target>: <summary>`).
  A bullet is `- <summary> · why: … · seen: … · for: <capability>`; a missing part is tolerated.
- **One worker at a time for a target, except research.** Research
  workers may be out side by side, each holding its own questions
  (`--questions`); a question that a worker already holds is refused, and
  the refusal names that worker. A hand-over with no `--questions` holds
  every question. Research only reads, and each report is its own entry, so
  two workers cannot spoil each other's work; the planner decides which
  questions do not depend on each other. Tasks and reviews stay one at a
  time, and none runs beside research: task workers write in the change's
  one working folder, and a change has one place for the review of its
  current state. The check of what is out and the writing of the new
  hand-over's record are made under a lock of the change, held for that
  moment only, so two hand-overs at the same moment cannot both pass.
- A start that may have happened is never denied. When Paseo does not
  answer, the hand is kept in the state `unknown` and blocks another hand
  until it is settled; the session can be found in Paseo by its
  `govkit-hand` label. A finished worker's result that has not been taken
  also blocks another hand, so that paid work is not thrown away.

## How a result comes back

For agents handing work on, and for whoever changes this part. The workers rule
says what a session does at each point (`rules/workers.md`); this section says why it is built
so.

A session that hands work on is free as soon as the worker has started.
The result comes back in two ways, both the host's own, in this order:

1. **The finish notice.** When the worker finishes, errors or is stopped,
   the host puts a notice into the handing session within about two
   seconds. It starts a turn in an idle session and is read inside a running
   one, without ending that turn. Nothing is asked of the worker.
2. **The timed check.** If no result is filed by twice the expected time,
   the host wakes the handing session, and it checks the worker.

- **Why two.** The notice alone would miss a worker that hangs, and a
  notice can be lost: a closed session gets none, a worker stopped for a
  permission gives none that it ended, and the host drops the notice of a
  worker that messaged its planner itself. The check alone would leave a
  finished result waiting for up to twice the expected time.
- **Why the host's own.** No program of the kit's has to stay alive while a
  worker runs, and nothing depends on the worker remembering a last step.
  Three other ways were tried or planned and rejected: a message sent by
  the worker's last command (silent when a worker crashes), a waiter kept
  by the operating system (lost at a reboot, Linux only) and a watcher or a
  scheduled cheap session (research entry 40; the plan
  `session-orchestration`, "Simpler alternatives considered").
- **On the notice or the wake-up the session runs one command**, `govkit
  next <name>` (`rules/always.md`, 6). The rule is always loaded because
  the notice's words are the host's and name no command, and a card is read
  once and is lost when a session's context is compacted.

### The check

Every kit command that is run for a change by its name (`next`, `start`,
`route`, `hand`, `record`, `finding`, `level`, `hold`, `draft`, `open`,
`deliver-check`, `measure`), and `govkit status`, first checks the
change's workers that are out, and prints what it did before its own
output (`govkit start` prints it after the card's first line, which says
how long the card is). It prints nothing when no worker is out.

- **It decides by the worker's state and its result file, never by the
  text of a notice.** A worker that has stopped with a result in form has
  it filed, its session closed and its timer removed. One that stopped
  without a result is recorded as failed, with its last words, and its
  session is left open. One still running is shown with its minutes against
  the expected time and its last lines; only the timer is moved, as below.
- **The handing session's own command files the result, and nothing else
  does.** Filing needs no judgment, so the session decides nothing. And
  because only its own commands file, nothing writes its drafts behind its
  back and no result is filed that it has not seen: a watcher or a worker
  that filed would be a second writer on those drafts.
- **Who owns a hand-over that is out:** the session that made it (except a
  loop-dispatched worker, which the loop owns; see "The execution loop"
  below). When
  that session is closed or gone, which the host can tell, the session that
  next runs a kit command for the change takes the hand-over as its own,
  files the result, has the wake-ups set for itself and says so first. A
  command run from a terminal, or from another session while the owner is
  open, shows the worker's state and files nothing. The always-on rules let
  a new session take a change over from the records, so it must be able to
  file; a terminal that filed would write the planner's drafts while the
  planner may be writing them.
- **Twice changes nothing.** The take-in runs under a lock of the
  hand-over, so the notice and a check, or two checks at one moment, file
  once. Two research workers that end together are two hand-overs: each
  result is put into the draft under a lock of the drafts, so the second
  is added to what the first wrote and both reports are kept whole.
- **A session cannot move on past a worker.** A route is refused while a
  worker handed for its action is out, because the route would remove the
  drafts the result is filed into. `blocked`, `findings` and `withdrawn`
  are always taken, since a blocked session must be able to say so; they
  stop that worker first. Planning is not handed on while a worker is out,
  since its notice is addressed to the session that handed it.

### The timer

The timed check is a wake-up the host keeps for the handing session
(Paseo's heartbeat). The host keeps it in a file across a restart and ends
it when the session is closed (research entry 39).

- **One timer, with a name.** A hand-over has one timer, named for what
  the owner sees in the host: `check · <kind of work> · <change>`, for
  example `check · tasks · one-readable-timer`. A research worker's timer
  gives its questions with the kind of work, `check · research 1,2 ·
  <change>`, so that the timers of workers out side by side are told apart.
  Its record holds the one id, the first check and the time its checks end.
  It has no limit on its runs.
- **When.** First at twice the expected time, then every ten minutes while
  they fall in that hour (Paseo takes a list of minutes and no start time,
  so the hour, day and month are part of the line). The timer expires ten
  minutes after its last check, so it ends by itself and does not fire a
  day late. A line keeps to one clock hour, so where the first check (or a
  moved one) falls after minute 30 of the host's hour, the line is written in
  a zone half an hour off (Asia/Kolkata, else UTC) so that its times lie in
  one hour and at least two follow the first. Its message names the command in the form that says it is a
  timed check (`govkit next <name> --timed`).
- **A firing that falls in a running turn is dropped.** So a check that
  finds the worker still running moves the same timer to ten minutes on and
  every ten minutes after, to the end of its hour and no later than its
  expiry (`heartbeat update`, in place: same id, same name, same expiry).
  A timed check looks at every worker of the change, but moves only the
  timers that have come due: a worker whose own first check is still ahead
  keeps its timer, since the firing was another worker's.
  A move is also made by `govkit hand again`. Where the timer cannot be
  moved (it has ended, it belongs to a session that has closed, or the new
  time lies at or past its expiry) it is removed and one new timer is set.
  A timer that cannot be removed is kept and nothing new is set, so no path
  leaves two. A taken result, a stop and the end of a change remove it.
- **A worker still running at a check** is judged by the session, since a
  program cannot tell a slow worker from a stuck one: it leaves the next
  check as set, moves it (`govkit hand again <id> --minutes <n>`) or stops
  the worker (`govkit hand stop <id> --why "<reason>"`), which records the
  hand-over as failed and leaves its session open. A hand-over is not
  failed at a fixed limit: a slow worker's good result would be thrown
  away.
- **Waiting has an end, counted in time.** When the worker has been out an
  hour past its first check, the check offers only to stop it or to tell
  the owner. A count of commands would end the waiting for a worker that is
  five minutes late.
- **Removed** when the result is filed, when the worker is stopped and at
  the end of the change.

### The expected time

The time the owner is told is what workers of that kind really took in
this project, not the planner's estimate, which ran many times too long.

- **Where it comes from.** Each route that commits a filed result records
  the worker's kind, its minutes and how the result came back, in the
  commit (`Govkit-Worker-Result`). Once five of a kind are recorded, the
  expected time is the middle one. Until then it is a starting figure:
  research 10 minutes, a plan review 20 (both measured on the change that
  built this, where nine research workers took 2 to 20 minutes and a plan
  review 18), a delivery review and tasks 20, not yet measured.
  `--minutes <n>` gives it for one hand-over. The output says which of the
  three it used.
- **The minutes** run from the worker's start to the end of its last turn,
  as the host has them, not to the time of filing: a result filed hours
  later by a later command must not spoil the figure.
- **It leans low.** Only results that came back are recorded. Stopped and
  failed workers are not, and the slow ones are among them.
- **The first check is at twice the expected time**, not at it. One number
  cannot be both the usual time and the moment of a paid check: a check is
  a turn of the planner, and set at the usual time it would wake the
  planner for every second healthy worker. A wake-up of a planner of this
  project cost a median of 26 cents while its cache held and 2.77 dollars
  once it had lapsed, after about an hour idle (research entry 42).
- **How it came back** is recorded from what happened, not from the clock:
  at a timed check when the command was run in that form; after the notice
  when the notice was set and no wake-up of the hand-over had come due;
  otherwise by a later command. The record is what shows a notice that has
  stopped working.

### When a session is closed

Closing a session is archiving it on the host. Its log stays readable and a
message brings it back, so closing loses nothing and can be undone
(research entries 6 and 30). Deleting was rejected: a worker's log is
evidence.

- **A worker whose result was filed** is closed at once.
- **A failed worker** stays open to be looked at, until the same work is
  handed again or the change ends.
- **At acceptance or withdrawal** every worker session the change's
  hand-overs name is closed and its wake-ups are removed. A close that
  fails is reported and stops nothing.
- **A planner's session is never closed by the kit**, and it must still be
  able to answer after its change ends: the owner talks to it then, and it
  offers the follow-ups. Two things follow, both tried live (research
  entry 49):
  - **The change's workspace is left open.** Closing a workspace closes
    every session in it at once, in the middle of a turn too, so the
    planner would be cut off in the reply that reports the end.
  - **The change's folder is removed with its branch, then made again,
    empty.** A session whose folder is gone can still be read and cannot
    take another turn; with the folder made again its next turn works. The
    empty folder is ignored by git, and a later change of the same name is
    made in it.
- **On acceptance the planner is renamed `done · <change>`.** Only the
  change's planner is: the session that runs the route in the change's
  folder, or the one the planning hand-over names. The planner of simple
  work is renamed like any other. A withdrawal renames nothing.
- **The owner closes the planner and its workspace**, in one step in the
  host. Until then one empty folder and one listed workspace stay for each
  ended change. Tidying them was left out.
- **For work that needs a checkout after the change ends**, use the
  primary checkout named in the finish message.

### A host that cannot tell or wake a session

- **Neither the notice nor a timed wake-up** (plain `pi`): the hand-over
  says so (`waiting: this host cannot wake a session at a set time …`) and
  names `govkit hand wait <id>`; the session waits in that command, as
  before.
- **Outside any session** (a terminal): there is no session to tell or
  wake, so the same holds.
- **The notice only is missing**, or was refused: the timed check brings
  the result back.
- **The timed wake-up only is missing:** the notice brings it back. The
  hand-over says "if the notice is lost, the next kit command for this
  change checks the worker", and names no wait.
- **No close or no stop:** a filed worker's session stays as it is, and
  `govkit hand stop` is refused and changes nothing.

## The execution loop

For maintainers and operators. `capabilities/execution.md` and
`capabilities/sessions.md` require every worker task (`Where: a worker`) to
run serially through one code-owned execution loop as a visible background
task that wakes the planner only at boundaries; this section records the
constraints and contracts that shaped the code (`bin/lib/loop.mjs`,
`bin/lib/loop-core.mjs`, `bin/lib/hand.mjs`, `bin/lib/launch.mjs`).

- **Rejected:** running the loop synchronously inside a blocking `govkit hand`
  command during the planner's turn. That would keep the planner's turn open
  while execution runs instead of letting the planner sleep until a boundary.

### The loop host: detached background process and Paseo terminal

By default, the loop starts as a detached background process (`detached`),
tracked by pid and stopped with `SIGTERM`, and writes live progress to a
durable log file per run. On Paseo, a host may also run the loop in a visible
workspace terminal titled `loop · <plan>` (`hostKind = 'terminal'`) so the
owner can watch or stop it directly.

- **Detached default.** On start, the loop spawns a detached background
  process (`detached`), writes its started marker when the process enters, and
  records its pid for liveness checks and `SIGTERM` stop.
- **Two-call terminal launch and no exit code.** When `hostKind === 'terminal'`
  and the launcher supports `terminal`, Paseo creates a terminal and types the
  command into it in separate calls (`terminal create`, then
  `terminal send-keys --literal`, then `Enter`). Because the command arrives as
  keystrokes, the terminal yields no exit code, and an unready shell prompt or
  special characters could drop or mis-quote a complex line. The loop therefore
  sends one short, shell-quoted invocation typed literally so paths with spaces,
  quotes or `$` need no second escaping, and writes the started marker to its
  state file as soon as the loop process enters. That marker is the only proof
  that the loop actually started: a terminal whose state stayed at `launching`
  without the marker is recovered as `unknown`, never silently started a second
  time.
- **Uncertain create.** A `terminal create` call that times out or exits
  without a readable id may have created a terminal; the host records it as
  `unknown` rather than retrying blindly.
- **Liveness and stop.** A Paseo terminal is listed while alive and absent once
  killed, so liveness is checked from `terminal ls --all` and stopping kills
  the terminal.
- **Prior ended terminal cleanup.** Before starting a new run over an earlier,
  ended terminal record, the kit captures and preserves that terminal's output
  and closes the prior terminal (`cleanupPriorLoopTerminal`).

### Loop-owned hand-over identity

A worker dispatched by the loop carries the loop's own identity (`owner:
'loop'`, with its run, task, attempt and profile) instead of a planner session.

- **No planner notice or timer.** Loop-owned hands set neither a finish notice
  nor a timed wake-up on the planner. The loop itself waits on each worker
  through the launcher's `wait` operation (`paseo wait --json`, reading the
  outcome from the JSON status because `paseo wait` exits 0 for both `idle` and
  `timeout`) and collects the return. The launcher's `waitWorker` repeats those
  wait calls in slices strictly under the 60 second process limit across the
  whole wait budget, so a worker that outlives one slice is still waited for
  and only a spent budget is a `timeout`.
- **Ownership guards stay intact for other hands.** The loop's own commands may
  act on a loop-owned hand from wherever the loop runs; outside-session and
  other-session guards remain unchanged for every non-loop hand-over.
- **Terminal non-filed worker cleanup.** When a loop-owned worker reaches a
  terminal state without being filed (for example, on recovery or a failed
  attempt), the loop closes that worker session through `closeLoopTerminal`
  (`closeWorker`).
- **Verification in code before filing.** Taking in a loop-owned hand validates
  the return and hands it back to the loop (`awaitingFiling`) without appending
  it to the change's evidence draft. For every worker task the loop checks the
  pre-launch snapshot and pinned `Write` boundary (`Write: none` rejects any
  file edit) and verifies by the task's `Verify:` mode: `command` runs the
  pinned `Proof` command against the uncommitted worktree (`worktreeProof`);
  `structural` checks boundary and evidence plus any named structural command
  (or kit text limits when kit text is touched here); `observation` checks
  boundary and evidence and leaves semantic judgment to delivery review. Only
  after verification passes does the loop file the one settled evidence entry,
  with `route: pending`, so internal loop attempts never clutter the drafts or
  inflate the round counter since the owner's last answer.
- **Minimal packet and profile-bounded cold retries.** Every worker task runs
  alone on its own slot with its pinned terms (`Write`/`Read` lists, `Verify`
  mode, approved proof and approved actions), and on a cold retry only bounded
  failure output and the current diff; the full plan, ledger and earlier
  conversation are omitted. Automatic cold retries and escalation are bounded by
  slot and mode: `executor` on `Verify: command` gets zero cold retries on
  `executor` and escalates directly to `strong-executor` on first proof
  failure (at most one escalation); `strong-executor` on `Verify: command`
  gets at most one cold retry on `strong-executor` and no escalation; every
  difficulty tier slot (`low.planner` through `high.reviewer`), `structural`
  and `observation` failures, timeouts, and repeated identical failures take
  zero automatic retries and stop straight to the planner.

### Single queued planner wake

Routine task passes, retries and escalations inside a run wake nobody. The loop
wakes the planner only when the run reaches a boundary: all pending worker
tasks passed or the next pending task is `Where: here` (`finished`), a blocker
stopped the run (`blocked`), or an unverified launch requires the planner to
inspect it (`unknown`).

- **Queued, non-blocking delivery.** The wake uses the launcher's `notify`
  operation (`paseo send <session> --behavior queue --no-wait`). `--behavior
  queue` ensures a notice arriving during an active planner turn waits for that
  turn to end instead of interrupting or steering it; `--no-wait` keeps the
  loop from holding a process open waiting on the planner.
- **Once per run.** The state file records `notified` and the send outcome
  whether the notice succeeded or failed, so a run never wakes the planner
  twice, including across restarts. A failed notice is recorded as a fact for
  the next kit command to report and never stands in for the run's state. When
  started outside any session or on a host without `notify`, no wake is sent.

### The `.govkit/hand/loop-<plan>.json` state contract

Each plan's loop keeps one durable state file at
`.govkit/hand/loop-<plan>.json` in the change's checkout, updated under an
exclusive pid-bearing lock and replaced atomically.

- **State, not a process.** Any checkout's commands (`status`, `next`, `loop
  status|stop`), route guards, change-end cleanup, and future tools (such as a
  GUI control panel) read this one file. A state file that cannot be read is
  never treated as empty or idle.
- **Pause marker and live progress log.** When a worker is waiting on a
  permission answer, the loop sets a `pause` marker (`paused: true` in the wait
  result) which `govkit loop status` and `govkit status` display as
  `paused: task <n> · attempt <a> · <why>`. Both commands also tail the last
  ten non-empty lines (from up to 16 KB) of the run's durable live progress log
  and print them as `progress:` lines.
- **Six states.** `launching`, `running`, `waiting`, `finished`, `blocked` and
  `unknown`. Only `finished` and `blocked` are terminal. `launching` is saved
  before invoking the loop host or dispatching a worker so an interrupted start
  is recovered as `unknown`, never retried blind.
- **Recovery and route boundaries.** On restart, reconciliation matches the
  record against loop-owned hand-overs on disk: verified passes stay passed and
  are never repeated; duplicate, malformed or mismatched results never file or
  advance a task; external dirty worktree edits or out-of-scope file edits stop
  the loop as a blocker. While a loop is active (`launching`, `running`,
  `unknown`), routes in `execute` are refused just as when a worker is out, and
  ending a change stops any active loop with its workers.

## Models

For agents handing work, and for the owner choosing models.

### Difficulty tiers and worker profiles

A slot (profile) is a provider (default `pi`), a model and an effort
(`thinking`). The kit defines nine fixed slots: three difficulty tiers (`low`,
`medium`, `high`), each naming an explicit `planner` and `reviewer` pair,
alongside three worker profiles (`executor`, `strong-executor` and
`researcher`). A settings file may change a slot's provider, model or effort,
and may not add or remove a tier or slot.

| Slot | The kit's default | Used for |
|---|---|---|
| `executor` | Haiku 5.5, medium | tasks by default (mechanical work whose proof a command runs) |
| `strong-executor` | Sonnet 5.5, medium | tasks that need stronger execution (`Profile: strong-executor: <reason>`) or escalation from `executor` |
| `researcher` | Sonnet 5.5, medium | research (`--unit research` by default) |
| `low.planner` | Opus 5.5, low | planning and fresh delivery review for `low`-tier work (openness and reach both low, or one middle and one low) and unrated work |
| `low.reviewer` | Opus 5.5, medium | fresh plan review for `low`-tier and unrated work |
| `medium.planner` | Opus 5.5, medium | planning and fresh delivery review for `medium`-tier work (all other rated combinations where openness and reach are not both high) |
| `medium.reviewer` | Fable 5.2, low | fresh plan review for `medium`-tier work |
| `high.planner` | Fable 5.2, low | planning and fresh delivery review for `high`-tier work (openness and reach both high) |
| `high.reviewer` | Fable 5.2, medium | fresh plan review for `high`-tier work |

Openness and reach pick the difficulty tier (`low`, `medium`, or `high`); risk
governs whether reviews and acceptance happen, never model strength. The rule is
in `rules/ratings.md`, "Who runs on what", and its reasons are in
`docs/ratings-policy.md`. Work with no ratings (a plan from before them, or
research before Phase 1 ratings) defaults to the `low` tier, as each role's
`default` in `config/model-roles.yaml` names: `low.planner` for `planner` and
`delivery-reviewer`, `low.reviewer` for `plan-reviewer`, and `executor` for
`worker`. Research (`--unit research`) defaults to `researcher`. A task without
a `Profile:` line runs on `executor`; a task may carry `Profile: <slot>:
<reason>` naming `executor`, `strong-executor`, or any tier slot
(`low.planner` through `high.reviewer`) with a non-empty reason (for example,
judgment or final wording).

Intake runs on whatever session the owner starts, with no `intake` profile
setting, warning or comparison.

The live check is a role outside the slots. It has a model and an effort of its
own in the kit's file, no slot is picked for it, and no hand-over runs on it.

### Setting tiers, workers and profile sets

Tiers and worker profiles are set in block form under `tiers` (`low`, `medium`,
`high`, each with `planner` and/or `reviewer`) and `workers` (`executor`,
`strong-executor`, `researcher`). Name only what you change: an entry that
names only `thinking` keeps its `provider` and `model` from the next layer out.

Both the host file and `govkit.yaml` also accept `profile_sets` (named sets,
each holding `tiers` and/or `workers`, where a set may mix providers across
slots; `default` is reserved) and `active_set` naming one defined set. Any
top-level `tiers` or `workers` in the same file layer on top of that file's
`active_set`.

For the host, in `$XDG_CONFIG_HOME/govkit/model-roles.yaml` when that variable
is an absolute path, else `$HOME/.config/govkit/model-roles.yaml`:

```yaml
version: 1
active_set: antigravity
profile_sets:
  antigravity:
    workers:
      executor:
        provider: antigravity
        model: gemini-4-hydrogen
        thinking: low
      strong-executor:
        provider: antigravity
        model: gemini-4-hydrogen
        thinking: medium
      researcher:
        provider: antigravity
        model: gemini-4-hydrogen
        thinking: medium
    tiers:
      low:
        planner:
          provider: antigravity
          model: gemini-4-neon
          thinking: low
        reviewer:
          provider: antigravity
          model: gemini-4-neon
          thinking: medium
      medium:
        planner:
          provider: antigravity
          model: gemini-4-neon
          thinking: medium
        reviewer:
          provider: antigravity
          model: gemini-4-carbon
          thinking: low
      high:
        planner:
          provider: antigravity
          model: gemini-4-carbon
          thinking: low
        reviewer:
          provider: antigravity
          model: gemini-4-carbon
          thinking: medium
```

For a project, in its `govkit.yaml`, read at the default branch:

```yaml
workers:
  executor:
    thinking: high
tiers:
  medium:
    planner:
      thinking: high
```

The project's `active_set`, `active_providers`, and top-level `tiers`/`workers`
win over the host's, and the host's over the kit's, for `provider`, `model` and
`thinking` separately. Unknown tier, tier role or worker names, empty slot
entries, inline `{…}` values, `active_set` naming an undefined set (or
`profile_sets.default`), and the removed legacy keys `profiles` and `intake`
are refused, naming the file and the key.

### Provider model matrix

Instead of duplicating whole `profile_sets` for each combination of providers,
host (`~/.config/govkit/model-roles.yaml`) and project (`govkit.yaml`) settings
can define a `providers:` matrix and select active providers with
`active_providers:`:

```yaml
providers:
  openai:
    provider: pi
    tiers:
      low:
        planner:
          model: gpt-6.2-sol
          thinking: medium
        reviewer:
          model: gpt-6.2-sol
          thinking: medium
    workers:
      executor:
        model: gpt-6.1-terra
        thinking: medium
      strong-executor:
        model: gpt-6.2-sol
        thinking: low
  claude:
    tiers:
      high:
        reviewer:
          model: claude-opus-5-5
          thinking: high
active_providers:
  planners: openai
  workers: openai
  high.reviewer: claude
```

- Each entry under `providers:` maps a provider name (with `default` reserved
  and refused) to an optional `provider:` Paseo provider ID (defaulting to the
  entry name), `tiers:`, and `workers:`. Every defined slot row must supply
  both `model` and `thinking` (row-level `provider` is disallowed). When
  `workers.researcher` is omitted, it falls back to that provider's
  `workers.executor`.
- `active_providers:` maps role groups (`planners`, `reviewers`, `workers`)
  and/or individual canonical slots (`executor`, `strong-executor`,
  `researcher`, `low.planner`..`high.reviewer`) to a defined provider name.
- Within one level (host or project), slots merge in order: `active_set` →
  `active_providers` groups → `active_providers` per-profile overrides → direct
  top-level `tiers`/`workers` overrides. Naming an undefined provider, an
  unknown group or profile, or a provider missing a targeted slot is refused
  naming the file, the selection, and what is missing.
- Switch active providers in the host file from the CLI:
  - `govkit models provider <target> <provider>` sets `active_providers.<target>`.
  - `govkit models provider <target> default` clears `active_providers.<target>`.
  - `govkit models provider default` clears all `active_providers`.
  - Both the selection and the serialized YAML candidate are validated before
    replacing the file; invalid selections or unparseable output refuse without
    touching the file. As with `govkit models use`, a successful rewrite
    re-serializes the file and strips comments and custom formatting.
- `govkit models` displays active provider selections alongside any active
  profile set and each resolved slot's provider, model, and effort.

### Naming a model for a role

The owner may also name a provider, a model, an effort or any combination for a
role, at four levels above the kit. A role named at any of them wins over the
slot the ratings pick.

| Level | Where it is written | Written by |
|---|---|---|
| kit | `config/model-roles.yaml`: the nine tier and worker slot defaults, each role's default slot for work with no ratings (`low.planner`, `low.reviewer`, `executor`), `live-check`, and the only list of which work a role covers | the kit; never edited in a project |
| host | `roles` in the host's file (above); no variable, no host choice; no file, no choice | the owner, by hand |
| project | `models` in the project's `govkit.yaml`, read at the default branch; an update leaves it alone | the owner, by hand |
| change | `models/<plan>.yaml` on the records branch | `govkit models set` |
| hand-over | `--provider`, `--model` and/or `--thinking` on one `govkit hand` | the caller; the next hand-over is back on the usual choice |

A setting is written in block form, one key to a line; an inline `{…}` value
is not the kit's YAML and is refused. In the project:

```yaml
models:
  worker:
    provider: antigravity
    model: gemini-4-neon
    thinking: medium
```

Each slot or role entry accepts `provider`, `model` and `thinking` (at least
one); when `provider` is omitted at every level, `pi` is used.

In the host file a role names only `default`, as `provider`, `model` and/or
`thinking`; any other key, a `role:` or `profile:` reference or an unknown role
is refused:

```yaml
version: 1
roles:
  worker:
    default:
      model: claude-bridge/claude-opus-5-5
```

### The order of what wins

For the provider, the model and the effort separately, the first of these that
names one:

1. one hand-over's `--provider`, `--model` or `--thinking`;
2. the owner's choice for the change;
3. the role in the project's `models`;
4. the role in the host's `roles`;
5. the slot the ratings pick, or the task's `Profile:` line; that slot's
   provider (default `pi`), model and effort come from the project's
   `active_set` and top-level `tiers`/`workers`, then the host's, then the
   kit's.

So a role that names only a model takes its effort from the picked slot.
A host or a project whose file names a role gets no pick for that role
until the line is removed. The reviews follow the slot the ratings call
for, whatever model the owner named for the planner.

### The commands

- `govkit models [<plan>]` lists any active profile set (project and/or host),
  each role with its provider, model and effort, the level each came from, its
  slot and what picked it (the ratings, the plan's line on a task, or the
  owner's choice at a named level) and the work it covers, the research default
  profile (`researcher`), and the nine tier and worker slots (`low.planner`
  through `high.reviewer`, `executor`, `strong-executor`, `researcher`) with
  provider, model, effort and source level.
  With `<plan>`, that change's choices and ratings are used, and the last line
  reports the provider (when not `pi`), model and effort of the session at work,
  which slot(s) it matches, the `<tier>.planner` slot the work calls for, and
  whether the session is `weaker`, `matching` or `stronger` (or `cannot be
  read`, stopping nothing).
- `govkit models set <plan> <role> [--provider <name>] [--model <id>]
  [--thinking <effort>] --owner "<their words>"` writes the change's choice for
  a role in one commit on the records branch, with the owner's words in the
  commit message and beside the choice in the file; the role's entry is replaced
  whole. It works once planning has started for the plan. A choice of `planner`
  also records the `<tier>.planner` slot the work called for when it was made.
  It refuses, committing nothing, without the words, without `--provider`,
  `--model` or `--thinking`, or for a role the kit lacks.
- `govkit models use <set>` sets `active_set` in the host's `model-roles.yaml`
  to a named set defined under `profile_sets:` (each set defines `tiers:` and/or
  `workers:` and may mix providers) and reports it. `govkit models use default`
  clears `active_set` so top-level `tiers:`/`workers:` or the kit's defaults
  apply. An unknown set name (`no-such-set`) or missing host file
  (`no-host-file`) is refused without changing the file.
- `govkit hand <name> --unit <unit> [--provider <name>] [--model <id>]
  [--thinking <effort>]` applies to that one hand-over, for the role of its
  unit. The hand record keeps the levels, the slot and what picked it beside
  the provider and model.
- **Refusals**, each before anything is written: a file or setting that cannot
  be read is refused, naming the place and the fault (`bad-model-choice`); a
  model the host does not offer on the chosen provider is refused with the
  provider, the model's name, the slot that named it when one did, and the
  level that chose it (`no-such-model`). Nothing else runs in place of it. On
  the plain command line the host cannot say which models it offers, so there
  only Paseo gives the second refusal.

### The session that plans

The kit reads the provider, model and effort of the session a command runs in:
from Paseo's record of the session (`Provider`, defaulting to `pi`, `Model` and
`Thinking`), else from pi's environment (`PI_PROVIDER`, `PI_MODEL`,
`PI_REASONING_LEVEL`, with provider `pi`). It is read on every call, so a change
of model made inside a session shows on the next command.

The session is compared directly against the single `<tier>.planner` slot the
work calls for; no model or slot is ranked linearly against another across
models or providers:

- A session counts as `matching` when both its provider and its model match that
  slot's provider and model at that slot's effort, and `stronger` when on the
  same provider and model at a strictly higher effort (`minimal`, `low`,
  `medium`, `high`, `xhigh`, `max`).
- Any lower effort on that model, or any different provider or model, counts as
  `weaker`.
- A session whose model or effort cannot be read is told the slot called for,
  and is not stopped.

At unrated or intent `govkit start planning`, no `intake` setting exists or is
compared: the `## Profile` section prints only the planning reading budget
(`planning.read_budget_lines`), and stops nothing. What follows holds for the session
that writes the plan: a change's planner, and a main session when it does the
work in place or no planner can be started. After the Phase 1 ratings, and after
every rating set with `govkit level`, the output names the `<tier>.planner` slot
the work calls for and where the session stands. From then on, while the session
is `weaker` and no choice of planner the owner made for the change covers that
tier, the routes that put something to the owner in planning, or record a plan,
are refused (`planner-weaker`): `intent approved`, `intent approved and
planning`, `plan written` and `plan approved`. The refusal names the three
choices: change the session's model, hand the planning on, or carry on. `plan
written` is refused also where it asks nothing: the plan of simple work, and a
plan with no design choice, are recorded with no ask before them, so this
refusal is all that keeps either from being written on a weaker or different
model. The owner's answer is recorded with
`govkit models set <plan> planner … --owner "<their words>"`; it covers the
difficulty tier called for when it was given and any lower tier (`low < medium <
high`), so raising ratings to a higher tier asks the owner again. While the
session is `stronger` (same provider and model at a strictly higher effort),
nothing is refused: the text the check prints for the owner ends with a block
that offers the slot's lower effort or handing planning on, until a choice of
planner is recorded.

A main session whose change goes to a planner, simple work included, is not
compared with the planner's slot. Its Phase 1 ratings name the difficulty tier
and `<tier>.planner` slot the planner will start on, the ask about what is
wanted has a line that names that tier, its `planner` slot, its provider, model
and effort and the ratings that picked it, and neither intent route refuses it
as weaker or offers a cheaper planner (`docs/ratings-policy.md`, "A main session
is not compared with the planner's slot"). A main session that marks work as
done in place is compared: it makes the edit itself, so the command that sets
the mark says where the session stands against `low.planner`, and the ask
carries no planner line.

The kit does not change a session's model. The agent does it with the host's own
tool where it has one (Paseo's tool for agents), or the owner does; `govkit
models <plan>` then reports which slot(s) the session matches and where it
stands.

### The planner of a change

For whoever changes how a change starts or ends. `rules/always.md`, 6, says
who owns what; this section says why it is built so.

The owner's yes to what is wanted moves work beyond all-low unprotected
changes from the main session to one planner. All-low unprotected changes
(and work done in place) stay in the calling session: `intent approved and
planning` creates the isolated worktree without creating a second Paseo
workspace or starting a second planner ("Work done in place has no planner",
below). Beyond all-low unprotected work, `intent approved and planning` does
it in this order:

1. **It commits the intent on the records branch.** The yes is the owner's
   and is kept whatever the host then does. Starting the planner first was
   rejected: a failed start would lose the yes.
2. **It makes the change's place:** the branch, the folder with the drafts
   moved into it, and the workspace (`action-command.md`, "The change's
   place"). For simple work the place also keeps the owner's words and the
   ask as it was shown: the yes its plan will be recorded under.
3. **It starts the planner there:** one session titled `planning ·
   <change>`, on the profile the ratings call for or the model the owner
   named for the planner, and records the hand-over as `handed-on` with the
   session that handed it on. The output names the planner and its
   workspace, and the main session tells the owner.

- **Why at this yes.** The item wants one place for a change, and a session
  can only be started where it belongs, since none can be moved. A planner
  started in the main workspace would never sit with its workers.
- **Its own session, not a child of the main session.** A child's finish
  notice goes to the session that started it, which no longer owns the
  change, and the planner reports to the owner. Its workers are its
  children, in the same workspace. Workers are shown in the host's list of
  what is running by the change `one-readable-timer`, not by this.
- **Its first message is written by the kit from the records:** the change,
  the items, the owner's words, the Phase 1 ratings with a reason for each factor, the folder, and the command
  to start with. A planner works from the approved records
  (`rules/always.md`, 2), and a brief written by the main session at every
  yes could drift from them.
- **The planner of simple work** runs on the slot its ratings pick,
  `low.planner`. Its first message adds what its yes covers: the
  owner's yes to the item covers the plan, so it writes the plan and its
  tasks and takes `plan written` with no owner's words and no ask. Before
  that it lists the parts, sets the ratings firm and compares the plan with
  the item. A plan that goes outside the item, or ratings that no longer
  fit the simple path, are put to the owner before anything is built. From
  there it owns the change like any planner: it hands the tasks to a
  worker, reviews the delivery in its own context unless a fresh session is
  due, and takes the route that merges and reports.
- **Where the place of simple work holds no yes,** `plan written --check`
  prints the plan's ask to put to the owner instead of saying that the yes
  covers it. That is the case for an item approved earlier with nothing
  started, whose planner is started by the `--items` form below: the yes to
  that item was not given for this start, and its words are not kept with
  the place.
- **An item that is already wanted** is started the same way by `govkit
  hand <name> --unit planning --items <id>[,<id>]`, from an intake session
  that has started planning for the name and rated the starting items in
  Phase 1. The profile follows those ratings, so without them the command
  refuses. It also refuses an item that is not wanted or not ready, a
  host that cannot start a session (`no-launcher`), and a planner
  that is there or may have started (`planner-exists`,
  `planner-uncertain`). Simple work is started this way too.
- **"Approve and stop"** (`intent approved`) starts nothing: no planner, no
  folder, no workspace. The items stay wanted. For simple work this is the
  hold: the item is wanted and nothing is planned or built.
- **Work done in place has no planner.** When the main session marked the
  work as done in place in Phase 1 (`govkit level <name> in-place
  '<the look or command>'`), the route makes the place with the owner's yes
  kept in it and starts nobody. Its output names the folder to make the
  edit in and the route that closes the work (`completion.md`, "The end of
  work done in place"). A planner, a worker and a reviewer would each cost
  more than a two-line edit; the kit's own check of the edit stands in for
  them.
- **When work done in place turns out larger,** the main session puts its
  edit back and takes the mark off (`govkit level <name> in-place off`). A
  raise of any rating takes it off too. Before the yes nothing more
  happens: the work goes to a planner at the yes. After the yes the command
  starts the planner in the place that exists, as at a yes to simple work,
  with the owner's words the place holds, and the main session writes
  nothing more. Where no planner can be started the main session carries on
  as the planner.
- **A host that cannot start a session the owner can talk to** (only Paseo
  can): the session that took the yes carries on as the planner, in the
  change's folder, as before this was built. For simple work it does so by
  the planner's steps, with no second ask, and it is then compared with the
  planner's profile.
- **A planner that does not start.** When the start fails, or may have
  happened, the place stays, the hand-over is recorded as `failed` or
  `unknown`, and the output gives the two ways on: start it again with the
  `--items` form, or carry on as the planner in the change's folder. When
  the place itself cannot be made, the drafts stay where they were and
  `govkit open` makes it at the yes to the plan.

**The session that handed a change on is refused.** While the planner's
session is there, every command of that session that writes for the change
is refused (`planner-holds`): a route, `record new` and `record submit`,
`open`, `draft`, `level`, `hold`, `models set`, `finding settle`, `hand`
and `start`. The refusal names the planner, its workspace and its folder.
Commands that only read are not refused.

- **Why a refusal.** Before it, only the rule's text held the first session
  back, and nothing stopped one that forgot. Two sessions writing one
  change overwrite each other's drafts.
- **Why it lifts.** "There" means the host says the planner's session is
  running or idle. A planner that is closed, gone, failed or never came up
  does not hold the change, and neither does a state that cannot be read.
  A fixed refusal would lock the owner's own session out when the planner
  fails, so the worst case of a wrong reading is what held before the
  refusal existed.
- **Who is not held:** the planner itself, and any third session. So a new
  session can take a lost planner's change over from the records.
- **What it does not stop:** a session that edits files by hand. The
  refusal names the planner, and the delivery review sees edits outside
  the plan.

Left out, by the item: a notice to the main session when a change ends,
escalation from a planner to a main session, and a limit on how many main
sessions are open.

### Handing planning on

`govkit hand <name> --unit planning --brief <file>`, called in a started
`planning`, hands a change on in the middle of its planning. It starts one
session on the planner's profile (or on the model the owner named for the
planner; `--model` and `--thinking` apply to it as to any hand-over). The
session is titled `planning · <name>`, runs in the plan's workspace (before
the change's place is made, the calling session's own) and gets the brief
as its first message. The cards say what a brief holds
(`cards/planning.md`, Notes).

Nothing is waited for and nothing returns: the hand is recorded as
`handed-on` with the session that made it, the new session owns the change
to its end (`rules/always.md`, 6), and the first session writes nothing
more for it: it is refused as above while the new session is there. The
Phase 1 ratings and the drafts stay where they are for the new session, which
runs `govkit next <name>` to see which action is next. Without `--items`
the command refuses without a brief, or with one that is empty or cannot
be read (`no-brief`); `--brief` with another unit is refused
(`no-brief-here`), and so is `--items` (`no-items-here`).

## Independent review

Who reviews follows the work's ratings (`rules/ratings.md`, "Who reviews").

Simple work has no plan review: `plan written` goes to `execute`, and the
tasks of simple work are handed to a worker with `govkit hand --unit tasks`
like any others, so the worker's session is seen and its cost counted. Work
done in place has no review at all and no worker: the route that closes it
checks it (`completion.md`, "The end of work done in place"). That holds
only for work whose plan says it was done in place and whose ledger has no
evidence entry. A task that the planning session carried out itself is a
task of a plan, and a fresh session still reviews its delivery.

A plan with no design choice (beyond simple, openness low) is reviewed
before the owner has approved it. `plan written`, taken with no owner's
words, commits the plan and its ledger with no approval entry and starts
the reviewer. The reviewer's packet opens with a section "Approval" that
says the plan is not yet approved and that nothing in it is to be read as
approved by the owner; the review is otherwise the same. The route `passed`
then goes to `planning`, which puts the reviewed plan to the owner
(`action-command.md`, "The order of approval and review").

The first review of a plan with ratings is always a fresh reviewer's:
`plan-review` takes the route `passed` or `findings` only with a returned
review for the commit under review, and the entry must be as the reviewer
wrote it. The reviewer's packet gives the three ratings with their reasons,
and the entry it fills holds the two questions for an open problem (is the
research enough, is there a better way) only when openness is middle or
high. The same holds for a plan with a `Review:` line that says `review` or
`challenge`; one that says `check` is reviewed in the planner's context. The command
writes the entry's `reviewer` line: for a review in the planner's context, `same context` and the model of the session (read from the host's log of the session when the environment does not say, else `model unknown`), written again when the draft is submitted, so that it is never typed; for a handed review, `independent` and the model of the role.

This holds for the first plan review on the branch. Once an independent
review of it is committed there, a later review, a re-review of corrections,
may be made in the planner's context, with `reviewer: same context`.

A rating raised after the owner's yes brings its review with it. Simple work
that no longer fits the simple path has the plan review as its next action,
by a fresh reviewer, and `execute` is refused until it has passed
(`plan-raised`) and then until the owner has approved the reviewed plan
(`plan-not-approved`). Openness raised to middle or high after the plan review
passed makes a re-check of the plan due on the two questions for an open
problem, and `execute` is refused until it is recorded (`recheck-due`).

`delivery-review` follows the rule `ratings`: the command reads the plan's
ratings, the mechanical check stored with the start (`govkit deliver-check`),
the evidence in the ledger and the size of the change. A fresh reviewer is
needed when the work's risk is rated high, the planning session carried out
a task itself (the evidence says "this session"), the check has a flag, or
the change is over `review.fresh_delivery_over_lines` changed lines
(`govkit.yaml`, default 400); how the plan was reviewed does not decide. This
holds on the simple path too, where the planning session otherwise reviews
the delivery itself. Where only one hand-over can follow a step, recording
the step starts it: `plan written` starts the plan's fresh reviewer and
`delivered` starts the delivery's when one is due, since there is nothing
to decide in either place. Tasks are never started by a route: the planner
decides which go together. When a fresh reviewer is needed, the route is refused
(`needs-independent`) without a returned review, unless the owner's words
are given with `--owner`; the entry's reviewer line then ends `· the owner
said: <words>`. The delivery review packet carries the check. A fresh
reviewer may be handed at any time. The start output says in one line which
case holds and what to do.

A review belongs to the commit it was handed at: if the branch has moved,
the review is handed again. A review taken from a worker is committed as
written on every route, whatever the plan says. A reviewer line that says
`independent` is refused without such a review.

## `govkit status`

One screen: each capability with its number of live requirements; the
wanted items, with their state; each open plan, its items, what is next and
its cost; each worker handed out, its unit and state; and any execution
loop for a plan, with its state, host, active `paused:` marker if any, and
recent `progress:` lines from its live log. It runs the check first, for every
change.

## Not carried

- Holding, labelling and verifying sessions; packets between
  sessions (`return`, `send`, `wait`, `branch`); the per-target lock, which
  a planner session held on a target for as long as it worked. The locks
  of a hand-over are not that lock: each is held for the moment of one
  command.
- Several task or review workers out for one change at the same time, and
  tasks started by a route. Research workers may be out side by side, each
  holding its own questions ("`govkit hand`", "One worker at a time for a
  target, except research"): tasks share the change's one working folder,
  and a change has one place for the review of its current state.
- Starting a whole action in a fresh session by command, except the
  planner of a change ("The planner of a change") and planning handed on
  ("Handing planning on"). Every action can be started in any session,
  since its state is in git and its drafts; the owner opens the session in
  the plan's workspace.
- The check that the owner took a turn after a question.
