# Plan: session-orchestration

Items: sessions-run-themselves
Risk: middle: Reverting undoes it and a broken hand-over shows at the first use or in the live runs; no check or guard is weakened; but every hand-over of every change rides on it, and a result taken in wrongly or a session closed too early would cost a worker's work
Openness: high: The owner brought an open problem: the return could be made by a watcher, by the worker, or by the host's own notice, and each part had several workable answers
Reach: high: It changes the launcher and the hand-over that every action of every change uses, two routes, completion, four cards and a rule

## Executive summary
- A session that hands work to a worker no longer waits for it: it tells you the worker's name and how long it should take, and ends its turn, so you can talk to it.
- The normal way back is Paseo's own finish notice. The kit starts the worker with the notice switched on; when the worker finishes, errors or is stopped, Paseo tells the handing session within about two seconds, with the worker's last reply. Nothing is asked of the worker. The handing session then runs one command, which files the result, closes the worker's session and prints what the worker found.
- If no result has been filed when twice the expected time has passed, Paseo's own timer wakes the handing session, and it checks the worker with the same command. A finished result is filed, a worker that stopped without one is recorded as failed, and for one still running the session sees how long it has run and its last lines, and says when to check again or stops it. Whenever a check finds a worker out it makes sure a next wake-up lies ahead; when the worker has been out an hour past the first check, the command offers only to stop it or to tell you.
- The expected time comes from evidence: the kit records how long each worker really ran, and how its result came back, and tells you the usual time of that kind (the middle one); until five of a kind are recorded it uses starting figures measured on this change (research 10 minutes, a review 20). The first check is set later than the time you are told, at twice it, so that a healthy worker is not checked: a check is a turn of the planner, about 10 to 40 cents on a planner like this one, and 2 to 4.50 dollars once it has been idle for an hour.
- No program of the kit's own runs in between, and nothing depends on the worker remembering a last step. The filing is done by the command the handing session runs; the waking is Paseo's.
- A session cannot record the end of a step while a worker it handed for that step is out. A step that is given up (blocked, findings, withdrawn) stops the worker first.
- A worker is its planner's child in Paseo, as you chose ("Children are fine .", "Because I never have to interact w them"): the kit no longer detaches it, because a detached worker gives no notice. Closing a planner closes its workers in the same workspace.
- What to do when Paseo says a worker has ended goes into the rules every session always has loaded: run the one command before anything else.
- Recording that a plan is written starts its fresh reviewer, and recording a delivery starts its fresh reviewer when one is due. Tasks are still handed by the planner's own command.
- At acceptance or withdrawal every worker session of the change is closed and its timers removed. A failed worker's session stays open until then or until the work is handed again.
- The kit reaches a host through one named set of operations. A host that has no finish notice or no timer keeps working as today, and a test that every adapter must pass is added. No new adapter is built.
- Before you are asked to accept: counted live runs on this host of a worker that finishes, one that crashes, one whose notice is lost, one that hangs, a planner that is busy, one with a question to you open, one that is closed, a plan recorded whose reviewer comes back by itself, and Paseo restarted. The handing session in every counted run is on the profile a planner of such work runs on, started through the kit's own action; the two steps that depend on a model (a planner acting on the notice, and on the timer) are run ten times each, the others three or one; every counted run must pass. The runs were stopped at 15 dollars; after a first round that cost 10.20 dollars and left four cases short of their counts, the owner raised the cap by 15 dollars ("Approve all"), to 30 in all, with the timer case taken to five passes instead of ten.
- Left out: where sessions sit and what main sessions are called, scratch runs, and the ask for simple work. They are the three other items you approved, and each is planned after this one is delivered.

## Parts affected
- `govkit/bin/lib/launch.mjs`: the host's operations gain six: say which operations the host has, name the session a command runs in and say whether a named session is still open, start a worker with the host's finish notice to the session that hands the work on (such a worker stays that session's child and is not detached), close one session, stop a running session, and set or remove a timed wake-up of a session · used by: every hand-over, the start of an action, completion, the update command
- `govkit/bin/lib/hand.mjs`: a hand-over returns at once, starts its worker with the finish notice, records the session that made it and its expected time, and sets the timed wake-up; one check files a result, records a failure or shows a running worker, and makes sure a next wake-up lies ahead; only the session that owns a hand-over files it, and a session takes it over when the owner is closed or gone; a filed result closes its worker's session; a worker can be stopped and the next check moved; the status list shows each worker's state · used by: planning, the two reviews and execute, and `govkit status`
- `govkit/bin/govkit.mjs`: stopping a worker and moving the next check as forms of `hand`; every command for a change first checks its workers and prints what it filed or how each is doing · used by: every kit command
- `govkit/bin/lib/action.mjs`: recording `plan written` or `delivered` starts the fresh reviewer that is due and says what the session does when the review is back; a route is refused while a worker handed for its action is out, and `blocked`, `findings` and `withdrawn` stop that worker first; the commands it prints for a hand-over no longer wait; a route records how long each worker ran and how its result came back; it asks the launcher which session it runs in · used by: every start and route
- `govkit/bin/lib/deliver.mjs`: the line that says who reviews the delivery names the hand-over without a wait · used by: the start of the delivery review
- `govkit/bin/lib/complete.mjs`: ending a change closes every worker session it started and removes its timed wake-ups, before the workspace is archived · used by: completion and the withdrawn route
- `govkit/cards/`: the steps of planning, plan review, execute and delivery review that hand work over say to name the worker and its expected time to the owner and end the turn, what to do when the notice or a check comes, and how to judge a worker that is still running · used by: every agent that runs an action
- `govkit/rules/ratings.md`: "What independent means" no longer says a review is handed with a wait · used by: planning, the reviews and execute
- `govkit/rules/always.md`: rule 6 gains one line: on the host's notice that a worker ended, or a timed wake-up, run `govkit next <name>` before anything else · used by: every session, through the block of the kit's rules in a project's agent rules
- `govkit/docs/hand-over.md`, `govkit/docs/action-command.md`: the host's operations and which are optional, the two ways a result comes back, where the expected time comes from, and when a session is closed; the commands as they now behave · used by: whoever changes the launcher or adds a host, and agents using the commands
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md`: the new capability `sessions` is listed, and its requirements are traced to their parts; the block of the kit's rules in `AGENTS.md` is rendered again from `always.md` · used by: agents and reviewers finding their way
- `tests/govkit/`: tests of the launcher's new operations and of every adapter against one contract, of the hand-over without a wait and its expected time, of the check in each of its cases, of the routes that start a reviewer or are refused, and of closing at the end of a change; the tests that pin `--wait` in printed commands change · used by: the project's check
- `new: plans/session-orchestration/restart-run.sh`: the script of the one live run across a restart of Paseo, kept with the plan as the record of how that run was made · used by: nothing after the run
- Evidence read: research entry 30 (the surfaces, the live trials on Paseo 0.20.1 and the old kit's missed return in its trial S-4, `legacy/docs/test-environment.md`); entry 32 (the code and tests each task changes); research entry 39 (live trials); research entry 40 (three ways to learn that a worker ended: the notice, a waiter kept by the operating system, a session started by Paseo's schedule, each tried live); the plan review of this plan (ledger entry 2); an independent comparison of four versions of this design, made for the owner on 2026-12-08, whose holes 6 to 9 and added proofs are taken into this plan; the second plan review of this plan (ledger entry of 2026-12-08 with nine findings); the research report on a worker as its planner's child and on what a wake-up costs (438 turns of 14 planner sessions of this project); the owner's decision that workers stay children; the ten hand-overs recorded in `.govkit/hand/` on 2026-12-08 (nine research workers back within 2 to 20 minutes, median 6, one plan review within 18), against the planner's own estimates for them of 20 minutes to 2 hours.

## Actions that need a yes
- Starting, messaging, interrupting and closing throwaway sessions in Paseo on this host, and removing the throwaway workspace and project they make, for the live runs of tasks 10 and 11: Paseo is outside the change's branch, and the runs are the proof you asked for. Only sessions the runs made are touched, each labelled for this change; the workers are on the cheapest model, and the handing session of each counted run is a small fresh session on the profile a planner runs on. The runs stop at 30 dollars in all: 15 as first approved, and 15 more that the owner added after the first round ("Approve all").
- Restarting Paseo's daemon once on this host, for the live run "Paseo restarted": it interrupts every session running on the host at that moment, this one included, so it is done by a script that runs outside Paseo and writes down what happened, started only at a time you name, or by you.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Hand-over | `govkit hand <name> --unit …` | Returns at once with the worker's name and its expected time; `--wait` stays for a host without the notice or the timer and for anyone who asks for it |
| Expected time | the hand-over | The middle of the recorded times of workers of that kind, once five are recorded; before that a starting figure (research 10 minutes, a plan review 20, a delivery review 20, tasks 20); or the minutes given with the hand-over. The output says which it is, and when the first check is due |
| The notice | Paseo, asked for when the worker is started | The worker is started through the service Paseo's own agent tools use, with the handing session named as the one to tell, and stays that session's child. When the worker finishes, errors or is stopped, Paseo puts a notice with the worker's last reply into the handing session, which starts a turn when it is idle and is read within a running turn. In Paseo's app a child in its planner's workspace is listed under the planner, and one in another workspace like any session. A hand-over made outside any session has nobody to tell, and prints the wait command |
| The check | any kit command for the change, and `govkit status` | For each worker of the change that is out: a result that is in form from a worker that has stopped is filed, the worker's session closed, its wake-ups removed, and what it found printed in full; a worker that stopped without a result is recorded as failed with its last words; a worker still running is shown with its time against the expected time and its last lines. It decides by the worker's state and its result file, never by the notice's text. It prints nothing when no worker is out, and after the first line of a card, not before it |
| Who files | the check | Only the session that owns the hand-over: the one that made it, or, when that session is closed or gone, the session that next runs a kit command for the change, which takes the hand-over as its own and has the wake-ups set for itself. A command from a terminal, or from another session while the owner is open, shows the state and files nothing |
| The timer | a timed wake-up Paseo keeps for the handing session (its heartbeat) | Set at the hand-over to fire first at twice the expected time and then every ten minutes; its prompt names the one command in a form that says it is a timed check (`govkit next <name> --timed`); each wake-up has an expiry so that none fires a day late, and its time zone is named. A firing that meets a running turn is dropped and used up, so whenever a check finds a worker out and no wake-up ahead, it sets one. Removed when the result is filed or the worker stopped; ends by itself when the session is closed |
| Check again, or stop | the handing session, after a check that found the worker running | Nothing needs doing: a next check lies ahead. `govkit hand again <id> --minutes <n>` moves it; `govkit hand stop <id>` interrupts the worker, records the hand-over as failed and leaves its session open. When the worker has been out an hour past its first check, the check prints only these two choices: stop, or tell the owner; `hand again` still works after the owner is told |
| Moving on too early | every route | Refused while a worker handed for that action is out, naming the worker. `blocked`, `findings` and `withdrawn` are taken, and first stop that worker, record its hand-over as failed and remove its wake-ups, and say so |
| How it came back | the route that commits a filed result | Records the worker's kind, its minutes from its start to the end of its last turn as the host has it (not to the time of filing), and how the result came back, from what happened: at a timed check when the command was run in that form; after the notice when the notice was set and no wake-up of the hand-over had yet come due; otherwise by a later command. Stopped and failed workers are not counted in the expected time |
| Routes | `plan written`, `delivered` | Start the fresh reviewer when one is due, and print the worker's name; held work still has its plan reviewed, as today |
| Closing | a filed result; the end of a change | The worker's session is archived (log kept, can be revived); a failed one is kept until the work is handed again or the change ends |
| Host | the launcher | Operations: start, start with a finish notice, state, last words, usage, name, workspace, close, stop, timed wake-up, own session. Each adapter lists the ones it has; plain `pi` has no notice, no close, no stop, no timed wake-up, no name and no workspace |

## Simpler alternatives considered
- The worker's last command sends its planner a message (this plan's earlier draft). It works, but it depends on the worker remembering a last step, and says nothing when a worker crashes; Paseo's notice needs nothing from the worker and reports a crash as fast as a finish.
- A waiter kept alive by the operating system, one per worker. Tried live: it reacts in under a second and runs with no model, but it is lost at a reboot unless a permanent service is installed on the host, and it works on Linux only.
- A watcher program of the kit's own (the plan as first approved), or a cheap session started by Paseo's schedule at each check. The first must stay alive for as long as a worker runs, and the plan review found five holes in it; the second fires only on the minute, leaves a workspace and a closed session behind each time, and loses a firing across a restart.

## Decisions

### How a result comes back
- **Choice:** two ways, both Paseo's own, in this order. Paseo's finish notice tells the handing session when the worker ends. If no result is filed by twice the expected time, Paseo's timer wakes the handing session and it checks the worker.
- **Why:** the owner's direction: "the worker returns a message to the planner as the normal route. If that doesn't happen for whatever reason within a specific time period, then the planner should check on it", and "I don't want to settle for awkward work around". The notice is the host's feature for exactly this: tried live, it reached the handing session 1 to 2 seconds after a worker finished, errored or was stopped, needs nothing from the worker, and is kept in a file by Paseo. The check catches a worker that hangs and a notice that is lost.
- **Rejected:** a message sent by the worker's last command; a waiter kept by the operating system; a watcher; a scheduled cheap session (see the alternatives).

### How the kit asks for the notice
- **Choice:** the launcher starts the worker through the local service Paseo's agent tools use, naming the handing session as the caller, in place of `paseo run`. Where that call fails or the host has a password the kit was not given, it starts the worker with `paseo run` as today and says that only the timed check will bring the result back.
- **Why:** the command line does not offer the notice; the service does, to any local program, and the session it creates takes the workspace, title, labels, model and thinking the kit gives today (tried live). The notice cannot be added to a session already started without sending it a second prompt.
- **Rejected:** having the planner's agent start the worker with its own tool: the start would then rest on the agent doing it right.

### Who files the result
- **Choice:** the command the handing session runs, on the notice or on a check. Any kit command for the change does it first; a result is ready when the worker has stopped and its result file is in form.
- **Why:** filing needs no judgment, so the session runs one command and decides nothing; and because only the handing session's own commands file, nothing writes its drafts behind its back, which the plan review found unsafe in a watcher (findings 5 and 6) and the independent comparison found again for a worker that files its own result.
- **Rejected:** the worker or another program filing the result: a second writer on the handing session's drafts, and a filed result nobody has seen.

### What wakes the handing session for a check
- **Choice:** Paseo's heartbeat for that session, set by the hand-over command and removed by the command that files the result: first at twice the expected time, then every ten minutes. Whenever a check finds a worker out and no wake-up ahead, it sets one; the session may only move it.
- **Why:** Paseo keeps it in a file, restores it after a restart, starts a turn in an idle session and ends it when the session is closed; a firing that meets a running turn is dropped and used up (research entry 39). Wake-ups set once could all be spent while the session talks with the owner, and nothing would wake it again (second plan review, finding 1).
- **Rejected:** a process of the kit's own that sleeps and then sends a message: it dies with a reboot, and nothing would say so.

### A worker that is still running at a check
- **Choice:** the handing session is shown how long the worker has run against its expected time and its last lines, and decides: leave the next check as set, move it, or stop the worker, which records the hand-over as failed and leaves its session open. When the worker has been out an hour past its first check, the command offers only to stop the worker or to tell the owner.
- **Why:** the owner's direction: the planner "checks and then decides how much longer to leave it before checking again or kills it"; a program cannot tell a slow worker from a stuck one, and waiting must have an end. The end is counted in time, since a count of commands would end the waiting for a worker five minutes late.
- **Rejected:** failing the hand-over at a fixed limit: a slow worker's good result would be thrown away.

### A worker is its planner's child
- **Choice:** a worker started with the notice stays the child of the session that handed the work on; the kit does not detach it.
- **Why:** the owner: "Children are fine .", "Because I never have to interact w them". Tried live: a worker detached after its start gives no notice, and the one way to create it detached with a notice is a form Paseo marks for removal in January 2027. Stopping or deleting a planner leaves its worker running; closing a planner closes its workers in the same workspace.
- **Rejected:** keeping today's detach ("hidden in the GUI", `hand-over.md`): it would cost the notice.

### Who owns a hand-over that is out
- **Choice:** the session that made it. When that session is closed or gone, which the host can tell, the session that next runs a kit command for the change takes it over, files the result and gets the wake-ups. A command outside any session, or from another session while the owner is open, shows the state and files nothing.
- **Why:** the always-on rules let a new session take a change over from the records, and it must be able to file; and a command from a terminal that filed would write the planner's drafts while it may be writing them and print the result where the planner never sees it (second plan review, finding 3).
- **Rejected:** deciding by the session's id alone: wrong in both directions.

### Where the expected time comes from, and when the first check is due
- **Choice:** from the kit's own record of how long workers of that kind ran: each route that commits a filed result records the worker's kind and minutes; the time the owner is told is the middle one, once five are recorded. Until then, starting figures from this change's hand-overs: research 10 minutes, a plan review 20; a delivery review and tasks start at 20 with no measurement yet. The first check is due at twice that time.
- **Why:** the owner: "the estimated time should be realistic and based on evidence. Your estimates are normally 10x too long". One number cannot be both the usual time and the moment of a paid check: set at the usual time it would wake the planner for every second healthy worker. A wake-up of a planner of this project cost a median of 26 cents and up to 4.22 dollars while its cache held (idle under about an hour), and a median of 2.77 dollars once it had lapsed (the research report on what a wake-up costs).
- **Rejected:** the planner's own estimate; fixed figures that are never corrected; the first check at the longest time ever recorded, which one stray worker (107 minutes on this change) would push out for good.

### A session that would move on while its worker is out
- **Choice:** a route is refused while a worker handed for its action is out. `blocked`, `findings` and `withdrawn` are taken, and stop that worker first: its hand-over is recorded as failed and its wake-ups removed.
- **Why:** the hand-over no longer blocks the session, and a route would remove the drafts the result is filed into (plan review, finding 4). After a step is given up its worker's result can no longer be taken in, so a worker left running would only wake the planner for nothing (second plan review, finding 4). It is also what makes the notice's text harmless: the work moves on by the hand-over's record, never by a message.
- **Rejected:** leaving it to the cards: a rule the session can forget, for a fault that loses a worker's result. Refusing the three routes too: a blocked session must always be able to say so.

### Where a session learns what to do on the notice
- **Choice:** one line in rule 6 of the always-on rules, beside the cards: on the host's notice that a worker ended, or a timed wake-up, run `govkit next <name>` before anything else.
- **Why:** the notice's words are Paseo's and name no command; a card is read once at the start of an action, and a session whose context was compacted has lost it. The always-on rules are in every session's context (second plan review, finding 7).
- **Rejected:** the cards alone.

### What closing means
- **Choice:** archiving the session on the host. Its log stays readable and a message revives it.
- **Why:** it clears the lists you look at and loses nothing (research entries 6 and 30).
- **Rejected:** deleting the session: the log of a worker is evidence.

### Which steps start a hand-over
- **Choice:** `plan written` and `delivered`, only for a fresh reviewer that the rules already call for; never tasks.
- **Why:** in those two places there is nothing to decide; for tasks the planner decides which go together.
- **Rejected:** starting tasks from the plan's lines: a wrong grouping would start workers nobody chose.

### The seam to the host
- **Choice:** keep the launcher as the one place that speaks to a host, give each adapter a list of the operations it has, and make the kit ask that list before it uses an optional one.
- **Why:** the launcher is already that seam; what is missing is the new operations and an honest "this host cannot".
- **Rejected:** a separate file per adapter now: two adapters do not need it, and it can be split when a third comes.

## Risks and assumptions
- Assumes: a plain program can start a Paseo session with the finish notice through the local service, and the notice reaches the handing session within seconds when the worker finishes, errors or is stopped (checked: live trials, research entry 40)
- Assumes: the notice put into a running turn does not end or restart that turn (checked: one live trial, research entry 40)
- Assumes: Paseo's heartbeat starts a turn in an idle session, is dropped by a running turn, ends when the session is closed, and can be removed by a command of that session (checked: live trials, research entry 39)
- Assumes: the notice and the heartbeat are restored after a restart of Paseo; both are read from Paseo's source, and it is the one live run of task 11 (not checked)
- Assumes: an archived session keeps its log and can be revived (checked: live trials, research entry 30)
- Assumes: a child worker is not stopped when its planner is stopped or deleted, and is closed with a planner that is closed in the same workspace (checked: live trials, the research report on a worker as its planner's child)
- Risk: a planner is closed while its worker is out, and Paseo closes the worker with it → the hand-over is found failed by the next kit command for the change, which says so; the work is handed again. A planner is not closed by the kit while a worker of its own is out.
- Risk: the service the notice is asked through is not Paseo's command line, and an update of Paseo changes it → the launcher falls back to `paseo run` and says so, the timed check still brings every result back, the contract test names the call, and the record of how each result came back shows the notice failing.
- Risk: the owner sets a password on Paseo and the service refuses the kit → the same fall-back; the kit says what it was refused.
- Risk: a notice is lost (a closed planner gets none; a restart at the wrong moment) → the timed check at twice the expected time, and every kit command for the change, file the result.
- Risk: every wake-up lands in a running turn and is dropped → each check that finds a worker out sets a wake-up when none lies ahead, and any kit command the session runs for the change checks the workers first.
- Risk: a check costs a turn of the planner each time while a worker is merely slow, 10 to 40 cents on a planner of this project and dollars once it has been idle an hour → the first is not before twice the expected time, they end an hour after it, and the session may move the next one out.
- Risk: a planner with a question to you open is woken every ten minutes while a worker is slow, and repeats its question each time → the card tells it to move the next check out and to repeat the question once.
- Risk: the first expected times are wrong, since they rest on ten hand-overs of one change → they are starting figures, replaced after five recorded workers of a kind, and the output says which it used.
- Risk: a notice arrives while you are talking to the planner and distracts it from your question → the cards say what it then does (finish what it was doing, file the result, ask nothing new); ten live runs count it.
- Risk: a notice or a check starts a turn in a planner you have left for the day, and it carries on with work you did not expect → it carries on only to the next stop the rules already name, and held work is not built.
- Risk: a session is closed while someone still needs it → only a worker whose result was filed is closed, and closing is undone by sending it a message.
- Risk: Paseo 0.20.2 was published on 2026-12-08 and every trial was on 0.20.1 → the live runs say which version they ran on, and the service call is tried on the version the host keeps.
- Risk: the live runs leave sessions, timers or a project behind on this host → each run removes what it made, and the evidence lists what was made and shows it gone.
- Risk: a route that starts a reviewer fails to start it → the route's record is already committed, the failure is printed with the command to run by hand, as today.

## How each scenario is shown
| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| sessions-run-themselves | A hand-over does not hold the session that makes it | Work is handed on | After a hand-over the planner tells you the worker's name and how long it should take, stops, and answers when you write to it | owner |
| sessions-run-themselves | A hand-over does not hold the session that makes it | The expected time | The time you are told is close to what the worker usually takes, and the command says whether it is measured or a starting figure | owner |
| sessions-run-themselves | A hand-over does not hold the session that makes it | The session would move on while its worker is out | A planner that tries to record its next step while a worker is out is refused and told which worker | proof |
| sessions-run-themselves | A hand-over does not hold the session that makes it | A step is given up while its worker is out | A planner that gives a step up while its worker is out is told that the worker was stopped, and the worker's session is still there | proof |
| sessions-run-themselves | A hand-over does not hold the session that makes it | A host that cannot wake a session | On plain pi a hand-over waits as today and says that this host cannot wake a session | proof |
| sessions-run-themselves | A worker's result comes back without the owner acting | A worker finishes | When the worker ends, the planner goes on by itself within seconds and shows what the worker found | owner |
| sessions-run-themselves | A worker's result comes back without the owner acting | A worker fails or is stopped | When a worker crashes, the planner tells you at once that it failed and why, and the worker's session is still there to look at | owner |
| sessions-run-themselves | A worker's result comes back without the owner acting | No result by the expected time | With no result by twice the expected time, the planner wakes, checks the worker and tells you how it stands | owner |
| sessions-run-themselves | A worker's result comes back without the owner acting | The session does not say when to check again | The planner is woken again without having asked, and an hour after the first check it stops the worker or asks you | proof |
| sessions-run-themselves | A worker's result comes back without the owner acting | The handing session is busy | A notice that arrives while you are talking to the planner does not cut its answer short; it is handled after it | owner |
| sessions-run-themselves | A worker's result comes back without the owner acting | A check meets a running turn | A check that falls in a running turn comes again ten minutes later | proof |
| sessions-run-themselves | A worker's result comes back without the owner acting | An ask is open | A planner that is told of a result while its question to you is open repeats that question and asks nothing new | owner |
| sessions-run-themselves | A worker's result comes back without the owner acting | The handing session cannot be reached | With the planner closed, nothing wakes it; the session that next runs a kit command for the change files the result and says so first | proof |
| sessions-run-themselves | A worker's result comes back without the owner acting | A command from outside the handing session | A kit command you run in a terminal shows how the worker is doing and files nothing | proof |
| sessions-run-themselves | A worker's result comes back without the owner acting | A notice arrives twice | A second notice or check changes nothing: nothing is filed or handed twice | proof |
| sessions-run-themselves | A worker's result comes back without the owner acting | How it came back is recorded | The change's record says for each worker how long it took and whether it came back by the notice, a check or a later command | proof |
| sessions-run-themselves | A step starts the hand-over that must follow it | A plan that needs a fresh reviewer | When the plan is recorded, the plan review session appears without a further command | owner |
| sessions-run-themselves | A step starts the hand-over that must follow it | A delivery that needs a fresh reviewer | When the delivery is recorded and a fresh review is due, the delivery review session appears without a further command | proof |
| sessions-run-themselves | A step starts the hand-over that must follow it | Tasks | No worker for tasks appears until the planner hands them; the kit names the command | proof |
| sessions-run-themselves | A step starts the hand-over that must follow it | Held work | Work you hold still has its plan reviewed, and nothing is built | proof |
| sessions-run-themselves | A step starts the hand-over that must follow it | A host that cannot start a session | Where no session can be started, the step prints the command, as today | proof |
| sessions-run-themselves | A finished session is closed | A result is filed | A worker's session leaves Paseo's list when its result is filed; its log can still be opened | owner |
| sessions-run-themselves | A finished session is closed | A failed worker | A failed worker's session stays in the list until the work is handed again or the change ends | proof |
| sessions-run-themselves | A finished session is closed | A change ends | After acceptance the change's workspace is archived and no worker session or timer of it is left; the planner's session is still there | owner |
| sessions-run-themselves | Every host is reached through the same operations | A host that lacks an operation | On a host without an operation the kit says so and goes on as today | proof |
| sessions-run-themselves | Every host is reached through the same operations | A new host | Each adapter passes the same contract test; a new one must pass it too | proof |

## Not included
- Where a change's sessions sit, what main sessions are called, when work moves to a planner, and the limit on what a planner reads itself: the item work-has-one-place-and-owner, planned after this one.
- Scratch runs: the item scratch-runs-leave-nothing, planned after this one.
- The ask for simple work without its task list: the item simple-work-approved-by-its-item.
- Several workers out for one change at the same time.
- New adapters for other hosts.
- A watcher program of the kit's own, a service installed on the host, and a message sent by the worker.
- Sending a message from one session to another as an operation of the host; nothing in this plan needs it.
- Renaming the planner's session when a change ends.
- Resuming an earlier reviewer for a second review; a second review still starts a fresh session.
- An inbox and an escalation ladder (the open follow-up).

## Research relied on
- `#30`: an interrupted worker looks finished to the host, so the result file decides; an archived session keeps its log and can be revived; the old kit lost a return that arrived between two turns.
- `#6`: a message revives an archived session, so closing a worker loses nothing.
- `#24`: a fresh session matters more for a review than a different model; the reviews started by a route stay fresh sessions.
- `#32`: where each task changes the code, and which tests pin today's texts; the mechanical check must run before a fresh delivery review can be known to be due.
- `#39`: Paseo's heartbeat wakes an idle session on the minute, loses a firing that meets a running turn, ends with a closed session and is kept in a file across a restart.
- `#40`: a plain program can start a session with Paseo's finish notice through its local service; the notice reached the handing session 1 to 2 seconds after a worker finished, errored or was stopped, also into a running turn; it is kept in a file; a closed handing session gets none; it cannot be added to a running session without a second prompt. A waiter kept by the operating system and a scheduled session were tried beside it and are the rejected alternatives.
- The report on a worker as its planner's child and on what a wake-up costs (in the drafts, committed with this route): a worker detached after its start gives no notice; a child goes on when its planner is stopped or deleted and is closed with a planner closed in the same workspace; in the app a child in its planner's workspace is listed under the planner; a wake-up of a planner of this project costs a median of 26 cents while its cache holds, which is up to about an hour idle, and a median of 2.77 dollars after.

## Tasks

### Tests

- The host's operations (which operations a host has, the session a command runs in and whether a named session is open, start with a finish notice, close, stop, set and remove a timed wake-up) do what they say on Paseo and say "this host cannot" on plain `pi` without throwing; a worker started with the notice is not detached, and one started without it is detached as today; a start with the notice that the service refuses falls back to the plain start and says so · a missing operation crashes a hand-over on a host that worked before, or a detach silently costs the notice · the stub launcher of `tests/govkit/launch.test.mjs` and a stub of the local service, no session starts · task 1
- Every adapter answers the same contract: each operation is either done or declared missing with a reason, and none throws; the request the Paseo adapter sends to the service has the fields the trial showed it takes · a new adapter that forgets an operation, or an update of Paseo that changes the call, breaks the kit silently · one new file, `tests/govkit/launch-contract.test.mjs`, that runs the same cases over each adapter with stubs · task 1
- A hand-over without `--wait` returns at once, starts the worker with the notice to the session that made it, prints the worker's name, the expected time and when the first check is due, and sets a wake-up first at twice the expected time and then every ten minutes, as clock times the host takes with a named time zone and an expiry, also across midnight; the expected time is the starting figure with fewer than five recorded workers of the kind, the middle of their times with five or more, or the minutes given, and the output says which; on a host without the notice and the timer, and from outside any session, it prints the wait command as today; the two cases that pin today's detach follow · a planner left with no wake-up, or an expected time that is a guess · the stub launcher of `tests/govkit/hand-shared.mjs` and a repository with recorded times, in one new file, `tests/govkit/hand-return.test.mjs`, and the cases of `tests/govkit/hand-rereview.test.mjs` near line 301 · task 2
- Stopping a worker interrupts it, records the hand-over as failed, removes its wake-ups and leaves its session open; moving the next check replaces the wake-ups with ones from the new time that still repeat; a stop and a check at the same moment leave one outcome · a stuck worker that cannot be ended · the same file and stub · task 3
- The check, run by a kit command: a result in form from a stopped worker is filed once, its worker's session closed, its wake-ups removed and what it found printed in full; a worker that stopped without a result is recorded as failed with its last words; a worker still running is shown with its minutes against the expected time and its last lines and nothing is written; with a worker out and no wake-up ahead the check sets one, and with one ahead it sets none; an hour past the first check the output offers only stop or tell the owner, and six commands in five minutes do not bring that on; a second check, or a check after the notice, files nothing again; two checks at the same moment file once; with the owning session open, a command from another session or from outside any session shows the state and files nothing; with the owning session closed or gone, the session that runs the command takes the hand-over over, files it and has the wake-ups; the record says at a timed check when the command was run in that form, after the notice when no wake-up had come due, otherwise by a later command; with no worker out the check prints nothing, and for a card it prints after the card's first line; handing the work again closes the failed worker's session · the return in every case the owner named, nothing filed twice, and no silent stall · the same file and stub · task 4
- Recording `plan written` starts the fresh reviewer when one is due and none otherwise (simple work, a check in the planner's own context), and its output says what the session does when the review is back; recording `delivered` runs the mechanical check and starts the fresh reviewer when one is due; held work still has its plan reviewed; with no launcher, from outside any session, or when the start fails, the route is recorded and the command to run by hand is printed; a route taken again after it was cut short starts no second reviewer; a route is refused while a worker handed for its action is out; `blocked`, `findings` and `withdrawn` are taken, stop that worker, record its hand-over as failed and remove its wake-ups; a route that commits a filed result records the worker's kind, its minutes to the end of its last turn and how it came back · a reviewer started twice or not at all, work built while held, a result that can never be filed, or a worker left running for a step that was given up · cases beside the existing ones in `tests/govkit/hand-rereview.test.mjs`, on its stub · task 5
- The three assertions that pin `--wait` in a printed hand-over command (`tests/govkit/action-intent.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/deliver.test.mjs`) change with the text · task 6
- Accepting or withdrawing a change closes every worker session its hand-overs name and not a planner's, and removes its timed wake-ups; a close that fails is reported and stops nothing · sessions or wake-ups left behind after a change · one new file, `tests/govkit/hand-end.test.mjs`, runs a withdrawal and an acceptance with the stub launcher, which no test does for an acceptance today · task 7
- A result filed by `hand wait` closes its worker's session and removes the hand-over's wake-ups, as the check does; the refusals of a hand-over while a worker is out, and the status line of a worker in an unknown state, name the check (`govkit next <name>`) and no wait · a worker's session left open after its result was filed, or an agent told to wait where the kit no longer waits · one case in `tests/govkit/hand-return.test.mjs` on its stub, and the two assertions of `tests/govkit/hand-packets.test.mjs` near lines 408 and 434 follow the new text, with no case added there · task 12
- Three new test files and no new case in `tests/govkit/hand-packets.test.mjs`, which is near its 60 s budget (`tests/TESTING.md`). Each new case uses the stubs. The everyday run was last measured at about 160 s against its 180 s target; the new files are expected to add 10 to 20 s, which may take it to the target. The delivery's check measures it, and a run over the target is reported and fails nothing; no budget is raised by this plan. The behaviour of real sessions (the notice, a turn that starts by itself, the timer, a restart) is shown by the live runs of tasks 10 and 11, apart from the everyday run, not by a test.

### Documentation

- `govkit/docs/hand-over.md` · whoever changes the launcher or adds a host, and agents handing work on · policy · the operations a host offers and which are optional; the two ways a result comes back and why there are two; how the notice is asked for and what the kit does when the host refuses it; why the handing session's own command files the result; where the expected time comes from; when a session is closed and that closing can be undone; that a worker is its planner's child and why it is no longer detached, in place of the line that says every worker is detached; who owns a hand-over that is out; that stopped and failed workers are not counted in the expected time, so it leans low; what a host without the finish notice or a timed wake-up does · task 9
- `govkit/cards/planning.md`, `govkit/cards/execute.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md` · the session that runs the action · policy · after a hand-over: tell the owner the worker's name and the expected time the command printed, never an estimate of its own, and end the turn; on the host's notice or a check, run the one command named; that a worker stopped for a permission, or one that messaged its planner itself, gives no finish notice and is found at the timed check; how to judge a worker that is still running (its last lines, its time against the expected time), when to move the next check and when to stop it; when a notice comes during a turn: finish what the turn was doing first; when told of a result while a question to the owner is open: file the result, do only what does not depend on the answer, put no new ask, move the next check out, repeat the open one once; where a route starts the reviewer, no hand-over command is run · task 8
- `govkit/rules/always.md` · every session · policy · rule 6: on the host's notice that a worker ended, or a timed wake-up, run `govkit next <name>` before anything else · task 8
- `govkit/rules/ratings.md` · planning, the reviews and execute · policy · "What independent means" says the review comes back by itself, not with a wait · task 8
- `govkit/docs/action-command.md` · agents using the commands · users · the hand-over without a wait and its expected time, stopping a worker, moving the next check, what a route now starts and when it is refused, what a command prints first about a change's workers · task 9
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md` · whoever checks or learns the kit · policy · the capability `sessions` in the table and among the concerns, its five requirements mapped to their parts, the needs of the cards that changed, the block of the kit's rules rendered again, and the new forms of `hand` in the list of commands · task 9
- `govkit/docs/example-agent-run.md` is a captured run and is left as it was captured.

### 1. The host's operations, and one contract for every adapter
Realizes: Every host is reached through the same operations
Read: `govkit/bin/lib/launch.mjs`, `tests/govkit/launch.test.mjs`, `govkit/docs/hand-over.md` ("The launcher"), research entry 39 (points 1 and 3), research entry 40 (its section 1: the service's address, the call, its fields and what it refuses)
Actions: none
- 1.1 `govkit/bin/lib/launch.mjs`: each adapter says which of the operations it has (start, start with a finish notice, state, last words, usage, name, workspace, close, stop, timed wake-up, own session); Paseo has all, the command-line form has start, state and last words
- 1.2 `govkit/bin/lib/launch.mjs`: one function gives the session a command runs in, or nothing, and it is the only place that reads the host's own environment for it; another says whether a named session is open, closed or gone
- 1.3 `govkit/bin/lib/launch.mjs`: the start of a worker takes the session to tell when it ends; on Paseo it then creates the session through the local service the report names, with that session as the caller, and with the workspace, title, labels, model and thinking the plain start gives, and does not detach it, while a worker started without the notice is detached as today; the daemon's address is read from where Paseo keeps it, not written into the kit
- 1.4 `govkit/bin/lib/launch.mjs`: when that call is refused, fails or gives no session id, the worker is started by the plain start and the result says the notice is not set and why; a call that may have started a session is reported as uncertain, as the plain start does today, and nothing is started twice
- 1.5 `govkit/bin/lib/launch.mjs`: close archives one session and says whether it did; a session already closed or gone counts as closed; stop interrupts a running session and leaves it open; on a host without them, each answers "this host cannot"
- 1.6 `govkit/bin/lib/launch.mjs`: a timed wake-up of a named session can be set (given a first time, an interval, an expiry, a time zone, a prompt and a name; it returns the ids) and removed by id from any session's command; removing one that is gone counts as removed; on a host without it, both answer "this host cannot"
- 1.7 `tests/govkit/launch.test.mjs`: the cases of the Tests section for the operations
- 1.8 `new: tests/govkit/launch-contract.test.mjs`: the same cases run over each adapter: every operation is done or declared missing with a reason, and none throws; and the request sent to the service is pinned
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` passes, the new cases included
Where: a worker

### 2. A hand-over returns at once, with the notice set and an expected time taken from evidence
Realizes: A hand-over does not hold the session that makes it; A worker's result comes back without the owner acting
Read: `govkit/bin/lib/hand.mjs` (`handRun`), `govkit/bin/lib/launch.mjs` (after task 1), `govkit/bin/lib/action.mjs` (`usageTrailers` and where a route writes the worker's usage), `govkit/bin/lib/usage.mjs` (`usageOfTarget`: how commit trailers of past changes are read), `govkit/bin/govkit.mjs` (the options of `hand`), `tests/govkit/hand-shared.mjs`, `tests/govkit/usage.test.mjs`, `tests/govkit/hand-rereview.test.mjs` (the two cases near line 301 that pin the detach)
Actions: none
- 2.1 `govkit/bin/lib/action.mjs`: a route that commits a filed result records, beside the worker's usage, its kind, the minutes from its start to the end of its last turn as the host has it, and how the result came back as the hand-over's record has it
- 2.2 `govkit/bin/lib/hand.mjs`: one function gives the expected minutes for a kind of work: the middle of the recorded times of that kind, when five or more are recorded in the repository's history; otherwise the starting figure (research 10, a plan review 20, a delivery review 20, tasks 20); and says which of the two it is
- 2.3 `govkit/bin/lib/hand.mjs`: a hand-over's record names the session that made it, when the launcher can say, and its expected minutes, from 2.2 or as given with the hand-over; the two starts of a session ask the launcher whether the call comes from inside a session
- 2.4 `govkit/bin/lib/hand.mjs`: a hand-over made without `--wait` from a session the launcher can name starts its worker with the notice to that session, and records whether the notice is set
- 2.5 `govkit/bin/lib/hand.mjs`: it then sets a wake-up of that session, first at twice the expected time and then every ten minutes, with an expiry and the host's time zone, and a prompt that names the one command in its timed form (`govkit next <name> --timed`); it records the ids and the time of the first check, and prints the worker's name, the expected time and where it comes from, when the first check is due, and that the session can end its turn
- 2.6 `govkit/bin/lib/hand.mjs`: on a host with neither the notice nor the timer, and from outside any session, it prints the wait command as today and says why
- 2.7 `govkit/bin/govkit.mjs`: `hand` takes the expected minutes as an option
- 2.8 `tests/govkit/hand-rereview.test.mjs`: the two cases near line 301 that pin the detach of a worker started from inside a session follow: such a worker is started with the notice and not detached
- 2.9 `new: tests/govkit/hand-return.test.mjs`: the cases of the Tests section for task 2
Proof: `node --test --test-name-pattern "returns at once|expected time" tests/govkit/hand-return.test.mjs` passes, and the new cases carry those words in their names
Where: a worker

### 3. Stopping a worker, and moving the next check
Realizes: A worker's result comes back without the owner acting
Read: `govkit/bin/lib/hand.mjs` (after task 2: the hand-over's record, `handWait`), `govkit/bin/govkit.mjs` (the parsing of `hand wait`), `tests/govkit/hand-return.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/hand.mjs`: one command form, run by the handing session, stops a worker that is out: it interrupts the session through the launcher, records the hand-over as failed with the reason given and the worker's last words, removes its timed wake-ups and leaves the session open
- 3.2 `govkit/bin/lib/hand.mjs`: one command form moves the next check of a worker that is out to a given number of minutes from now: it replaces the wake-ups with ones from that time that repeat every ten minutes
- 3.3 `govkit/bin/govkit.mjs`: the two forms are parsed as forms of `hand` (`hand stop <id>`, `hand again <id> --minutes <n>`), as `hand wait` is
- 3.4 `tests/govkit/hand-return.test.mjs`: the cases of the Tests section for task 3
Proof: `node --test --test-name-pattern "stopping|next check" tests/govkit/hand-return.test.mjs` passes, and the new cases carry those words in their names
Where: a worker

### 4. The check: one command files a result or shows how a worker is doing
Realizes: A worker's result comes back without the owner acting; A finished session is closed
Read: `govkit/bin/lib/hand.mjs` (after task 3: `handWait`, `status`, the `worker-out` refusals, `handPlanningOn`), `govkit/bin/lib/target.mjs` (the start record's lock), `govkit/bin/govkit.mjs` (where `ctx` is built and the verbs are dispatched, the map of verbs that take a change's name), `tests/govkit/hand-packets.test.mjs` (the wait cases and "fix 7"), research entry 32 (points 3 and 4)
Actions: none
- 4.1 `govkit/bin/lib/hand.mjs`: the take-in of a result is one function, apart from the waiting, run under a lock of its hand-over, so that a second caller finds it filed and writes nothing
- 4.2 `govkit/bin/lib/hand.mjs`: one check, given a change, goes through its hand-overs that are out: one whose worker has stopped with a result in form is filed by 4.1, its worker's session closed and its timed wake-ups removed, and what the take-in prints is returned in full; one whose worker stopped without a result in form is recorded as failed with its last words and its wake-ups removed; it reads the worker's state and its result file from the host and the disk, and takes nothing from a message
- 4.3 `govkit/bin/lib/hand.mjs`: for a worker still running the check returns one line with its minutes against the expected time and its last lines; when no wake-up of the hand-over lies ahead it sets one, ten minutes on; and from an hour past the hand-over's first check it returns only the two choices: stop the worker, or tell the owner
- 4.4 `govkit/bin/lib/hand.mjs`: the hand-over's record says how the result came back, from what happened: at a timed check when the command was run in its timed form; after the notice when the notice was set and the first check had not yet come due; otherwise by a later command
- 4.5 `govkit/bin/lib/hand.mjs`: the check files and sets wake-ups only for the session that owns the hand-over: the one that made it, or, when the launcher says that session is closed or gone, the session the command runs in, which is then recorded as the owner and has the wake-ups set for itself; from outside any session, or from another session while the owner is open, it returns the state and writes nothing; on a host that cannot name sessions it files as the wait does today
- 4.6 `govkit/bin/govkit.mjs`: every verb that takes a change's name, and `status`, runs the check with the verb and prints what it returns, nothing when no worker is out, and for `start` after the card's first line; `next` takes the mark of a timed check; the stop, the move of the next check and `hand wait` do not run it
- 4.7 `govkit/bin/lib/hand.mjs`: the status list says of each hand-over whether its worker is out and for how long, was filed or failed; a failed hand-over leaves its session open, and handing the same work again closes the sessions of that target's earlier failed hand-overs; planning is not handed on while a worker is out for the change
- 4.8 `tests/govkit/hand-return.test.mjs`: the cases of the Tests section for task 4
Proof: `node --test --test-name-pattern "check" tests/govkit/hand-return.test.mjs` passes, and the new cases carry that word in their names
Where: a worker

### 5. Two routes start the reviewer that is due, and no route passes a worker that is out
Realizes: A step starts the hand-over that must follow it; A hand-over does not hold the session that makes it
Read: `govkit/bin/lib/action.mjs` (`routeRun` from its checks to its output, `handedWork`, `planNeedsFresh`, `autoStart`, `nextOf` and its `held`), `govkit/bin/lib/deliver.mjs` (`needsFresh`, `checkFor`), `govkit/bin/lib/hand.mjs` (`handRun`, where hand-over records are kept), `tests/govkit/hand-rereview.test.mjs`, research entry 32 (points 1 and 6)
Actions: none
- 5.1 `govkit/bin/lib/action.mjs`: after `plan written` is committed for work whose plan review is due by a fresh reviewer, the route hands the plan review as `govkit hand` would and adds the hand-over's lines to its output; for simple work and for a check in the planner's own context it starts nothing
- 5.2 `govkit/bin/lib/action.mjs`: after `delivered` is committed, the route starts the delivery review as the hand-over does today, which runs the mechanical check, and hands it when a fresh session is due; otherwise it prints the next command as today
- 5.3 `govkit/bin/lib/action.mjs`: a route never hands tasks; held work is handled as the hand-over handles it today; with no launcher, or when the start fails or is uncertain, the route's record stands and the output names what failed and the command to run by hand; a route taken again after its commit starts no second reviewer; the output of a route that started a reviewer says what the session does when the review is back (the one command, and the routes of the review), and does not say that the session was shown the review's card
- 5.4 `govkit/bin/lib/action.mjs`: a route other than `blocked`, `findings` and `withdrawn` is refused, before anything is written, while a worker handed for its action is out, and the refusal names the hand-over; those three stop that worker through the hand-over's stop before they commit, and say so
- 5.5 `tests/govkit/hand-rereview.test.mjs`: the cases of the Tests section for the routes
Proof: `node --test --test-name-pattern "route starts|route refused" tests/govkit/hand-rereview.test.mjs` passes, and the new cases carry those words in their names
Where: a worker

### 6. Printed commands no longer say to wait
Realizes: A hand-over does not hold the session that makes it
Read: `govkit/bin/lib/action.mjs` (the short start text "What will be handed" and "When it returns"), `govkit/bin/lib/deliver.mjs` (`whoReviews`), `govkit/bin/lib/hand.mjs` (`retryLine`, the "Then:" line, the status lines), `govkit/bin/govkit.mjs` (`USAGE`, `EXAMPLE`, `NOTE`), `tests/govkit/action-intent.test.mjs` (near line 609), `tests/govkit/hand-rereview.test.mjs` (near line 271), `tests/govkit/deliver.test.mjs` (near line 394), research entry 32 (point 5)
Actions: none
- 6.1 `govkit/bin/lib/action.mjs`: the commands printed for a hand-over in the short start text, and their headings, no longer say to wait; where a route has already started the reviewer, the text says so and names no command
- 6.2 `govkit/bin/lib/deliver.mjs`: the line that says who reviews names the hand-over command without a wait
- 6.3 `govkit/bin/lib/hand.mjs`: the lines a hand-over, a failed hand-over and the status list print about what to do next name the check or the hand-over without a wait; `hand wait` and `--wait` stay and are named only where the host cannot wake a session
- 6.4 `govkit/bin/govkit.mjs`: the usage, the example and the note of `hand` say that a hand-over returns by itself, name the stop and the move of the next check, and say when `--wait` is for
- 6.5 `tests/govkit/action-intent.test.mjs`: its assertion on the printed command follows 6.1
- 6.6 `tests/govkit/hand-rereview.test.mjs`: its assertion on the printed command follows 6.1
- 6.7 `tests/govkit/deliver.test.mjs`: its assertion on the printed command follows 6.2
Proof: `node --test --test-name-pattern "What will be handed|exact hand line" tests/govkit/action-intent.test.mjs tests/govkit/hand-rereview.test.mjs` passes
Where: a worker
Profile: cheap-executor: small edits of printed text whose proof a command runs

### 7. The end of a change closes its workers
Realizes: A finished session is closed; Every host is reached through the same operations
Read: `govkit/bin/lib/complete.mjs` (`removeChange`, `finish`), `govkit/bin/lib/action.mjs` (the withdrawn branch of `routeRun`; `renameLine`, `startRun` near `usage0`, `usageTrailers`, `carryStart`, `openRun`), `govkit/bin/lib/integrate.mjs` (`cleanup`), `govkit/bin/lib/hand.mjs` (where hand-over records are kept, before and after `open`), `tests/govkit/hand-packets.test.mjs` ("C withdrawn archives…"), research entry 32 (points 1 and 2)
Actions: none
- 7.1 `govkit/bin/lib/hand.mjs`: one function ends everything a change's hand-overs started: it closes, through the launcher, the session of every hand-over that is not a planner's and removes each timed wake-up, reading the records in the change's worktree and in the primary checkout, and returns what it ended and what it could not
- 7.2 `govkit/bin/lib/complete.mjs`: `removeChange` calls it before the worktree is removed, and adds its lines to what was removed and kept; a failure stops nothing
- 7.3 `govkit/bin/lib/action.mjs`: the withdrawn route that keeps a branch with commits calls it too, beside its archiving of workspaces
- 7.4 `govkit/bin/lib/action.mjs`: every place that read the host's session variable asks the launcher's function instead; what each prints and records is unchanged
- 7.5 `new: tests/govkit/hand-end.test.mjs`: the cases of the Tests section for task 7
Proof: `node --test tests/govkit/hand-end.test.mjs` passes, and `grep -n "PASEO_AGENT_ID" govkit/bin/lib/action.mjs govkit/bin/lib/hand.mjs` prints nothing
Where: a worker

### 8. The cards and the rules say how a result comes back
Realizes: A hand-over does not hold the session that makes it; A worker's result comes back without the owner acting; A step starts the hand-over that must follow it
Read: `govkit/docs/placement.md`, `govkit/cards/planning.md` (step `conduct-research`), `govkit/cards/execute.md` (step `hand-tasks`), `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/rules/always.md` (rule 6), `govkit/rules/ratings.md` ("What independent means"), the code of tasks 1 to 7 as delivered, research entry 32 (point 5), research entry 40 (section 1 (a): the notice's text and when Paseo gives none)
Actions: none
- 8.1 `govkit/rules/always.md`: rule 6 gains one line: on the host's notice that a worker ended, or a timed wake-up, run `govkit next <name>` before anything else
- 8.2 `govkit/cards/planning.md`: the research step hands without a wait and says what the session does next, as the Documentation section lists it: the name and the printed expected time to the owner, the end of the turn, what to do when the notice comes during a turn, how a running worker is judged, when the next check is moved and when the worker is stopped, and what is done when a question to the owner is open
- 8.3 `govkit/cards/execute.md`: the step that hands tasks says the same, in place of handing and then waiting
- 8.4 `govkit/cards/plan-review.md`: the card says the reviewer is started by the route that recorded the plan, and what to do on the notice or a check
- 8.5 `govkit/cards/delivery-review.md`: the card says the same for a fresh review of the delivery
- 8.6 `govkit/rules/ratings.md`: "What independent means" says the review is handed over and comes back by itself
Proof: `node govkit/bin/check-cards.mjs` passes, `grep -n "govkit next" govkit/rules/always.md` finds the line, and `grep -rn -- "--wait" govkit/cards govkit/rules` prints only lines that say when the host cannot wake a session
Where: a worker
Profile: strong-architect: it writes cards and rules, which is final wording agents act on

### 9. The documents name the host's operations and the new capability
Realizes: Every host is reached through the same operations; A worker's result comes back without the owner acting; A finished session is closed
Read: `govkit/docs/placement.md`, `govkit/docs/hand-over.md`, `govkit/docs/action-command.md`, `govkit/design.md` ("Capabilities"), `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md` ("What is where"), the cards as task 8 left them, the code of tasks 1 to 7 as delivered, research entry 32 (points 5 and 7)
Actions: none
- 9.1 `govkit/docs/hand-over.md`: the points of the Documentation section; the launcher's operations are described once, here
- 9.2 `govkit/docs/action-command.md`: the rows for `hand` and `route`, and the note on what a command prints first about a change's workers
- 9.3 `govkit/design.md`: `sessions` is a row of the capability table
- 9.4 `govkit/trace.md`: a `sessions` section maps its five requirements to the parts that serve them
- 9.5 `govkit/needs.md`: the needs of the cards that task 8 changed are current
- 9.6 `AGENTS.md`: `sessions` is among the concerns that hold at every stage, the count of capabilities is right and the list of commands names the new forms of `hand`; the block of the kit's rules is replaced by what `node govkit/bin/render.mjs --static` prints, so that it carries the new line of rule 6
Proof: `grep -n "sessions" govkit/design.md AGENTS.md govkit/trace.md` finds each file, `grep -c "govkit next" AGENTS.md` is not 0, and the `sessions` section of `govkit/trace.md` has five rows
Where: a worker
Profile: strong-architect: it writes documents agents and the owner rely on

### 10. Live runs on this host
Realizes: A worker's result comes back without the owner acting; A hand-over does not hold the session that makes it; A step starts the hand-over that must follow it; A finished session is closed
Read: `govkit/standards/live-check.md`, research entries 30, 39 and 40 and the report on a worker as its planner's child (the method and the hazards of the trials: always name the workspace, archive before a project is deleted, clear the session variable before a heartbeat is made, closing a planner closes its children), `govkit/bin/lib/hand.mjs` as delivered, `tests/govkit/fixtures.mjs` (how a throwaway repository with the kit is built)
Actions: Starting, messaging, interrupting and closing throwaway sessions in Paseo on this host, and removing the throwaway workspace and project they make
- 10.1 (no file): a throwaway repository under /tmp is set up as the tests' fixtures do and run with this change's own code, in one hidden workspace, on the version of Paseo the host has, which the evidence names; every session is labelled `govkit-live=session-orchestration`; workers are on the cheapest model the host offers; the handing session of every counted run is on the profile a planner of work rated like this change runs on, is started through the kit's own action so that its card and the always-on rules are in its context, and is prompted as the owner would write; what counts as a pass for each case below is written down before the first run; a case passes when every counted run passes; a failed run is not run again to pass, it is returned as a finding with what the sessions did; the runs stop when their cost, read from the session logs at the kit's list prices, reaches 30 dollars over both rounds (the first round cost 10.20), and what was not run is said
- 10.2 (no file): a worker finishes: the handing session hands a small research question with the kit's command and ends its turn; the worker writes its result and ends; the handing session starts a turn by itself on Paseo's notice, runs the one command, and that command files the result, closes the worker's session, removes the hand-over's wake-ups and prints what it found. One run read at once, at most two fixes of the set-up, then ten counted runs, at least one of them after the handing session has done other turns since the hand-over
- 10.3 (no file): a plan is recorded: the handing session takes `plan written` in the throwaway repository; the route starts the reviewer; when the reviewer ends the session is told, files the review and takes the review's route without a prompt. Three counted runs
- 10.4 (no file): a worker that errors at its start: the handing session is told by the notice and its command records the failure with last words and leaves the session open. Three counted runs
- 10.5 (no file): a worker whose notice is lost (it is started with the plain start, so no notice is set) and one that hangs (it is told to sleep), each with a short expected time given at the hand-over: the handing session is woken by the timer and runs the command in its timed form; the first is filed and recorded as a timed check, and for the second the session is shown the time and last lines, is woken again without having asked, and stops the worker. Ten counted runs of the first, three of the second
- 10.6 (no file): the handing session is in a long turn when the notice comes: the turn is not ended or restarted and the result is filed after what it was doing; and the handing session has asked a question and is idle when the notice comes: it files the result, asks nothing new and repeats its question. Three counted runs of each
- 10.7 (no file): the handing session is closed before the worker ends, with the worker in another workspace so that it is not closed with it: nothing starts a turn in the closed session, and the next session that runs a kit command for the change takes the hand-over over, files the result and says so first. One counted run, since nothing in it depends on a model or on timing
- 10.8 (no file): every session made is archived, every timer removed, the throwaway project and workspace removed and the folder deleted; the evidence holds one table: each case, each run, the model of each session, pass or fail judged from what the sessions did (their tool calls and the files left), n of m, the minutes each worker took against its expected time, how each result came back as the kit recorded it, the cost, and what was made and that it is gone
- 10.9 (no file): a second round, after tasks 13 and 14, set up as 10.1 says and with the first round's evidence read first (ledger, the evidence of task 10): the counts the first round left short are completed: a plan recorded (10.3) two more runs; the lost notice (10.5) until five counted passes in all, with the worker started so that no notice is set and the handing session prompted as an owner would, without being told to wait or not to wait; the hang (10.5) two more runs, the worker's process stopped from outside so that the prompt does not give the hang away; the long turn and the open question (10.6) two more runs each; in each run of the lost notice the evidence says whether the handing session ended its turn after the hand-over; and one run checks that a result filed by a session that took the hand-over over is recorded as come by a later command
Proof: the evidence's table has a row for each of the eight cases with its count over both rounds; `paseo ls -a --label govkit-live=session-orchestration --json` lists no session that is not archived, `paseo schedule ls --all` lists no timer the runs made, and `paseo project ls --json` names no folder under /tmp
Where: a worker
Profile: normal-planner: the runs need judgment about whether a session reached the moment under test, read from what it did

### 11. The run across a restart of Paseo
Realizes: A worker's result comes back without the owner acting
Read: `govkit/standards/live-check.md`, the evidence of task 10 (its set-up), research entry 39 and research entry 40 (what Paseo's source says of a restart: the notice and a heartbeat are restored), `paseo restart --help`
Actions: Starting, messaging, interrupting and closing throwaway sessions in Paseo on this host, and removing the throwaway workspace and project they make; Restarting Paseo's daemon once on this host, at a time the owner names
- 11.1 `new: plans/session-orchestration/restart-run.sh`: one script that runs outside Paseo: it sets up the throwaway repository and two sessions as task 10 does, hands a small research question with a short expected time to a worker told to write its result after two minutes, restarts the daemon once while the worker is out, waits past the expected time, and writes to a file beside it what it saw at each step: the notice and the timer still held by Paseo or not, the handing session told by the notice or woken by the timer or neither, the result filed or not, and the state of every session; it then removes only what it recorded making, by id, archiving each session before the project is deleted; and it has a form that does everything but the restart
- 11.2 (no file): the script is not run by the worker that writes it. The planning session reads it whole, runs its form without the restart once and reads what that left, then asks the owner for the time, starts it as a process of its own at that time, and after the restart reads the file; the pass, written in the script before the run, is that the handing session is told or woken without a prompt and the hand-over's record is true: filed when the worker's result is there, failed when the restart ended the worker; the script says which of the two happened; one run
- 11.3 (no file): the evidence records what the file shows and that nothing the script made is left; if neither the notice nor the timer survived, that is returned as a finding, since the next kit command is then the only way the result is found after a restart
Proof: `bash -n plans/session-orchestration/restart-run.sh` passes, and after the run the file it wrote ends with a line that says pass or fail and why
Where: a worker
Profile: normal-planner: the script has to judge what a restart left behind, and a mistake in it would be run against the owner's live host

### 12. The wait closes too, and refusals name the check
Realizes: A finished session is closed; A hand-over does not hold the session that makes it
Read: `govkit/bin/lib/hand.mjs` (`handWait`, `handCheck` and the one take-in under its lock; the `worker-out` refusals near line 353; the status line for a worker in an unknown state), `tests/govkit/hand-return.test.mjs`, `tests/govkit/hand-packets.test.mjs` (near lines 408 and 434), the ledger's evidence for task 6 (its open finding)
Actions: none
- 12.1 `govkit/bin/lib/hand.mjs`: a result filed by `hand wait` closes its worker's session and removes the hand-over's timed wake-ups, by the same code the check uses, on a host that has those operations
- 12.2 `govkit/bin/lib/hand.mjs`: the refusals of a hand-over while a worker of the target is out or its result is waiting, and the status line of a worker in an unknown state, name the check (`govkit next <name>`) in place of `hand wait`; where the host cannot wake a session they name the wait as today
- 12.3 `tests/govkit/hand-packets.test.mjs`: its two assertions on those refusals follow the new text; no case is added
- 12.4 `tests/govkit/hand-return.test.mjs`: one case: a result filed by the wait leaves the worker's session closed and no wake-up
Proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-packets.test.mjs` passes, and `grep -n "wait for it: govkit hand wait" govkit/bin/lib/hand.mjs` prints nothing
Where: a worker

### 13. The hand-over says not to wait, and a take-over is recorded truly
Realizes: A hand-over does not hold the session that makes it; A worker's result comes back without the owner acting
Read: `govkit/bin/lib/hand.mjs` (the end of `handRun`: the lines a hand-over prints; `handCheck` where `came` is set, and the take-over), `tests/govkit/hand-return.test.mjs`, the ledger's evidence for task 10 (its findings and the two notes under "What could be improved")
Actions: none
- 13.1 `govkit/bin/lib/hand.mjs`: where the worker was started with the notice and the wake-up is set, the hand-over's last lines say to end the turn now and not to run `govkit hand wait`, because the host tells this session when the worker ends, and they no longer print the wait command; where the host cannot wake the session the wait command is printed as today
- 13.2 `govkit/bin/lib/hand.mjs`: a result filed by a session that took the hand-over over is recorded as come by a later command, not by the notice
- 13.3 `tests/govkit/hand-return.test.mjs`: the case of a hand-over that returns at once asserts the new lines and that no wait command is printed; the take-over case asserts how the result is recorded
Proof: `node --test tests/govkit/hand-return.test.mjs` passes
Where: a worker

### 14. The cards say not to wait on a worker
Realizes: A hand-over does not hold the session that makes it
Read: `govkit/docs/placement.md`, the text "A worker that is out" in `govkit/cards/planning.md`, `govkit/cards/execute.md`, `govkit/cards/plan-review.md` and `govkit/cards/delivery-review.md`, the ledger's evidence for task 10 (its first finding)
Actions: none
- 14.1 `govkit/cards/planning.md`: the text on a worker that is out says, in one sentence, that the session ends its turn after the hand-over and does not wait on the worker with a command, also when the owner asked it to see the work through, unless the hand-over's output names the wait
- 14.2 `govkit/cards/execute.md`: the same sentence
- 14.3 `govkit/cards/plan-review.md`: the same sentence
- 14.4 `govkit/cards/delivery-review.md`: the same sentence
Proof: `node govkit/bin/check-cards.mjs` passes, and `grep -c "does not wait" govkit/cards/planning.md govkit/cards/execute.md govkit/cards/plan-review.md govkit/cards/delivery-review.md` gives 1 or more for each
Where: a worker
Profile: strong-architect: it writes card text, which is final wording agents act on

### 15. Corrections after the delivery review
Realizes: A worker's result comes back without the owner acting; A step starts the hand-over that must follow it
Read: the ledger's delivery review entry (its three open findings and its notes on `notified`, on the `not-started` refusal and on the hand-over's last line), `govkit/bin/lib/hand.mjs` (`checkOne`: `mayAct`, the take-over, `notified`, `rewake`; the refusal near line 625; the end of `handRun`), `govkit/docs/hand-over.md` ("A host that cannot tell or wake a session"), `tests/govkit/hand-return.test.mjs`, `tests/govkit/hand-rereview.test.mjs` (the "route …" cases), `tests/govkit/hold.test.mjs`
Actions: none
- 15.1 `govkit/bin/lib/hand.mjs`: a session that is a hand-over's own worker is shown the state by the check and writes nothing: it never takes its own hand-over over, files it or has wake-ups set for itself
- 15.2 `govkit/bin/lib/hand.mjs`: "after the notice" is recorded only when the notice was set and no wake-up of the hand-over had come due, judged by the first check as first set and not as moved by `hand again`; the `not-started` refusal of the take-in names the check where the host can wake a session; the hand-over's last line says the host tells the session only when the notice is set, and otherwise that it is woken at the first check
- 15.3 `govkit/docs/hand-over.md`: the bullet on a host with the notice and no timed wake-up says what the hand-over prints now: the next kit command for the change checks the worker, and no wait is named
- 15.4 `tests/govkit/hand-return.test.mjs`: cases: the hand-over's own worker runs a kit command with the handing session closed, and nothing is taken over, filed or set; a result filed by a later command after a moved check is recorded as come by a later command
- 15.5 `tests/govkit/hand-rereview.test.mjs`: one case named "route starts the reviewer for held work": `plan written` for held work with a launcher starts the plan's reviewer and hands no task
Proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes
Where: a worker

