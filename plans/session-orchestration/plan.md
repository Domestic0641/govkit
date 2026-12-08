# Plan: session-orchestration

Items: sessions-run-themselves
Risk: middle: Reverting undoes it and a broken hand-over shows at the first use or in the live runs; no check or guard is weakened; but every hand-over of every change rides on it, and a result taken in wrongly or a session closed too early would cost a worker's work
Openness: high: The owner brought an open problem: the return could be made by a watcher, by the worker, or by the host's own notice, and each part had several workable answers
Reach: high: It changes the launcher and the hand-over that every action of every change uses, two routes, completion, four cards and a rule

## Executive summary
- A session that hands work to a worker no longer waits for it: it tells you the worker's name and how long it should take, and ends its turn, so you can talk to it.
- With each hand-over the kit starts a small watcher program. When the worker stops for any reason, the watcher takes the result into the records itself, closes the worker's session if the result is good, and sends the handing session one line that waits behind your conversation.
- The line is sent again, a few times at most, until a kit command of that session shows it picked the result up. If the session cannot be reached, the result is already safe, and every kit command for the change says so first.
- Recording that a plan is written starts its fresh reviewer, and recording a delivery starts its fresh reviewer when one is due. Tasks are still handed by the planner's own command.
- At acceptance or withdrawal every worker session of the change is closed. A failed worker's session stays open until then or until the work is handed again.
- The kit reaches a host through one named set of operations. A host that cannot send a message or close a session keeps working as today, and a test that every adapter must pass is added. No new adapter is built.
- Before you are asked to accept: counted live runs on this host of a worker that finishes, one that crashes, one that is interrupted, a planner that is busy, a planner that is closed, and Paseo restarted.
- Left out: where sessions sit and what main sessions are called, scratch runs, and the ask for simple work. They are the three other items you approved, and each is planned after this one is delivered.

## Parts affected
- `govkit/bin/lib/launch.mjs`: the host's operations gain four: say which operations the host has, name the session a command runs in, send a session a message that waits for its turn to end, and close one session; a command started outside a session no longer inherits the caller's workspace · used by: every hand-over, the start of an action, completion, the update command
- `new: govkit/bin/lib/watch.mjs`: the watcher: waits for a worker to stop, takes its result in, closes its session, tells the handing session and repeats that until it is picked up · used by: `govkit hand`
- `govkit/bin/lib/hand.mjs`: a hand-over records the session that made it and starts the watcher; a result is taken in by one taker at a time; a taken result closes its worker's session; the status list shows a result that waits · used by: planning, the two reviews and execute, and `govkit status`
- `govkit/bin/govkit.mjs`: the watcher's own command form; every command for a change first takes in, and says, a result that waits for it · used by: every kit command
- `govkit/bin/lib/action.mjs`: recording `plan written` or `delivered` starts the fresh reviewer that is due; the commands it prints for a hand-over no longer wait; it asks the launcher which session it runs in · used by: every start and route
- `govkit/bin/lib/complete.mjs`: ending a change closes every worker session it started, before the workspace is archived · used by: completion and the withdrawn route
- `govkit/cards/`: the steps of planning, plan review, execute and delivery review that hand work over say to name the worker and its expected time to the owner and end the turn, and to go on when the notice comes · used by: every agent that runs an action
- `govkit/rules/ratings.md`: "What independent means" no longer says a review is handed with a wait · used by: planning, the reviews and execute
- `govkit/docs/hand-over.md`: the host's operations and which are optional, the return of a result, and when a session is closed · used by: whoever changes the launcher or adds a host
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md`: the new capability `sessions` is listed, and the new parts are traced to its requirements · used by: agents and reviewers finding their way
- `tests/govkit/`: tests of the launcher's new operations and of every adapter against one contract, of the watcher, of the take-in by two takers, of the routes that start a reviewer, and of closing at the end of a change; the tests that pin `--wait` in printed commands change · used by: the project's check
- Evidence read: research entry 30 (the surfaces, the live trials on Paseo 0.20.1 and the old kit's missed return in its trial S-4, `legacy/docs/test-environment.md`); the code of `hand.mjs` and `launch.mjs` at 9a836be87; the owner's follow-up that a reviewer did not return and the planner had to be prompted twice.

## Actions that need a yes
- Starting, messaging, interrupting and closing throwaway sessions in Paseo on this host, and removing the throwaway workspace and project they make, for the live runs of the last task: Paseo is outside the change's branch, and the runs are the proof you asked for. Only sessions the runs made are touched, each on the cheapest model and labelled for this change.
- Restarting Paseo's daemon once on this host, for the live run "Paseo restarted": it interrupts every session running on the host at that moment, so it is done only at a time you name, or by you.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Hand-over | `govkit hand <name> --unit …` | Returns at once with the worker's name; `--wait` stays for a host that cannot wake a session and for anyone who asks for it |
| Watcher | one background program per hand-over, no model | Waits for the worker to stop; judges by the result file, not by the host's status; takes the result in; closes the worker's session on a good result; sends the notice |
| Notice | one line to the handing session | "hand <id> returned (or failed): … Run: govkit next <name>"; it waits for the running turn to end; it is sent again only when that session is idle and has run no kit command for the change since, at most five times |
| Picked up | any kit command for the change by the handing session | Marks the hand-over as picked up, which stops the notices |
| Waiting result | every kit command for the change, and `govkit status` | If no watcher is alive, the command takes the result in itself and says so in its first line |
| Routes | `plan written`, `delivered` | Start the fresh reviewer when one is due, and print the worker's name; held work still has its plan reviewed, as today |
| Closing | a taken result; the end of a change | The worker's session is archived (log kept, can be revived); a failed one is kept until the work is handed again or the change ends |
| Host | the launcher | Operations: start, state, last words, usage, name, workspace, send, close, own session. Each adapter lists the ones it has; plain `pi` has no send, no close, no name and no workspace |

## Simpler alternatives considered
- Use Paseo's own finish notice. It is durable and survives a restart, but it is reachable only from an agent's tools, not from a command, so a model would have to ask for it at each hand-over and would still have to take the result in itself: the two steps the old kit lost.
- Have the worker send the message as its last step. No extra program, but a worker that crashes or is interrupted sends nothing, and this is how the old kit missed a return.
- Only drop the wait, and let the planner look when you next write. Nothing new to build, but you would have to nudge it, which is what you asked to end.

## Decisions
### Who takes the result in
- **Choice:** the watcher, a plain program, runs the same take-in the planner runs by hand today.
- **Why:** a return that needs a model to notice a message and run a command is the one that failed before; taking the result in needs no judgment.
- **Rejected:** the handing session takes it in when told: it can end its turn without doing so.

### How the watcher knows the worker stopped
- **Choice:** the host says the session is no longer running; the result file then decides between returned and failed.
- **Why:** on Paseo an interrupted worker looks the same as a finished one, and a wait can end between two turns (research entry 30).
- **Rejected:** trusting the host's status alone.

### How the handing session is told, and how the kit knows it picked up
- **Choice:** a message that waits for the running turn to end; picked up means a kit command for the change was run by that session after the notice; until then the notice is repeated, only while the session is idle, at most five times.
- **Why:** Paseo gives no receipt that a message was read; a message to an idle session starts a turn, and one to a busy session waits, so repeating only when idle cannot pile up messages. The notice names one command and taking it twice changes nothing.
- **Rejected:** a message that joins the running turn: it would break into a conversation with the owner, and it is lost if that turn is interrupted. Repeating without a limit: a session that never answers would be prompted for ever.

### When no watcher is alive
- **Choice:** every kit command for the change takes a waiting result in itself, under the same lock, and says so first.
- **Why:** a watcher dies with a reboot; the result must not depend on it.
- **Rejected:** restarting watchers at boot: more machinery for a rare case the next command already covers.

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
- Assumes: a message sent to an idle Paseo session starts a turn, and one sent to a busy session is read after its turn (checked: live trials, research entry 30)
- Assumes: an archived session keeps its log and can be revived (checked: live trials, research entry 30)
- Assumes: the watcher and the planner never write the same draft at the same moment, because the planner does not write a result draft while its worker is out; this is inferred from the code, a test of two takers and the lock covers the take-in, and the live runs cover the rest (not checked)
- Assumes: a queued notice survives a restart of Paseo; it is one of the live runs, and if it does not survive, the next kit command still shows the result (not checked)
- Risk: the watcher takes a result in while the action that handed it is no longer started → the take-in is refused as today, the result stays waiting, and the notice says which command to run.
- Risk: a session is closed while someone still needs it → only a worker whose result was taken in is closed, and closing is undone by sending it a message.
- Risk: the notice starts a turn in a planner you have left for the day, and it carries on with work you did not expect → it carries on only to the next stop the rules already name, and held work is not built.
- Risk: the live runs leave sessions or a project behind on this host → each run removes what it made, and the last task lists what it made and shows it gone.
- Risk: a route that starts a reviewer fails to start it → the route's record is already committed, the failure is printed with the command to run by hand, as today.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| sessions-run-themselves | A hand-over does not hold the session that makes it | Work is handed on | After a hand-over the planner tells you the worker's name and how long it should take, stops, and answers when you write to it | owner |
| sessions-run-themselves | A hand-over does not hold the session that makes it | A host that cannot wake a session | On plain pi a hand-over waits as today and says that this host cannot wake a session | proof |
| sessions-run-themselves | A worker's result comes back without anyone acting | A worker finishes | When the worker ends, the planner goes on by itself, and the result is already in its records | owner |
| sessions-run-themselves | A worker's result comes back without anyone acting | A worker stops without a result | A crashed or interrupted worker shows as failed with its last words, and the planner is told | proof |
| sessions-run-themselves | A worker's result comes back without anyone acting | The handing session is busy | A notice that arrives while you are talking to the planner does not break in; it is handled after that turn | owner |
| sessions-run-themselves | A worker's result comes back without anyone acting | The handing session does not pick up | A planner that ignores the notice is told again, and the telling stops once it runs a kit command for the change | proof |
| sessions-run-themselves | A worker's result comes back without anyone acting | The handing session cannot be reached | With the planner closed or Paseo down, the status list and the next kit command say first that a result waits | proof |
| sessions-run-themselves | A worker's result comes back without anyone acting | A notice arrives twice | A second notice changes nothing: nothing is taken in or handed twice | proof |
| sessions-run-themselves | A step starts the hand-over that must follow it | A plan that needs a fresh reviewer | When the plan is recorded, the plan review session appears without a further command | owner |
| sessions-run-themselves | A step starts the hand-over that must follow it | A delivery that needs a fresh reviewer | When the delivery is recorded and a fresh review is due, the delivery review session appears without a further command | proof |
| sessions-run-themselves | A step starts the hand-over that must follow it | Tasks | No worker for tasks appears until the planner hands them; the kit names the command | proof |
| sessions-run-themselves | A step starts the hand-over that must follow it | Held work | Work you hold still has its plan reviewed, and nothing is built | proof |
| sessions-run-themselves | A step starts the hand-over that must follow it | A host that cannot start a session | Where no session can be started, the step prints the command, as today | proof |
| sessions-run-themselves | A finished session is closed | A result is taken in | A worker's session leaves Paseo's list when its result is in; its log can still be opened | owner |
| sessions-run-themselves | A finished session is closed | A failed worker | A failed worker's session stays in the list until the work is handed again or the change ends | proof |
| sessions-run-themselves | A finished session is closed | A change ends | After acceptance the change's workspace is archived and no worker session of it is left; the planner's session is still there | owner |
| sessions-run-themselves | Every host is reached through the same operations | A host that lacks an operation | On a host without an operation the kit says so and goes on as today | proof |
| sessions-run-themselves | Every host is reached through the same operations | A new host | Each adapter passes the same contract test; a new one must pass it too | proof |

## Not included
- Where a change's sessions sit, what main sessions are called, when work moves to a planner, and the limit on what a planner reads itself: the item work-has-one-place-and-owner, planned after this one.
- Scratch runs: the item scratch-runs-leave-nothing, planned after this one.
- The ask for simple work without its task list: the item simple-work-approved-by-its-item.
- Several workers out for one change at the same time.
- New adapters for other hosts.
- Renaming the planner's session when a change ends.
- Resuming an earlier reviewer for a second review; a second review still starts a fresh session.
- An inbox and an escalation ladder (the open follow-up).

## Research relied on
- `#30`: Paseo gives no receipt for a message, a message to a busy session waits for its turn and one to an idle session starts a turn, an interrupted worker looks finished, an archived session keeps its log and can be revived, Paseo's own finish notice cannot be reached from a command, and the old kit lost a return that arrived between two turns.
- `#6`: a message revives an archived session, so closing a worker loses nothing.
- `#24`: a fresh session matters more for a review than a different model; the reviews started by a route stay fresh sessions.

## Tasks

### Tests

- The host's new operations (which operations a host has, the session a command runs in, send, close) do what they say on Paseo and say "this host cannot" on plain `pi` without throwing · a missing operation crashes a hand-over on a host that worked before · the stub launcher of `tests/govkit/launch.test.mjs`, no session starts · task 1
- Every adapter answers the same contract: each operation is either done or declared missing with a reason, and none throws · a new adapter that forgets an operation breaks the kit only on that host · one new file, `tests/govkit/launch-contract.test.mjs`, that runs the same cases over each adapter with stubs · task 1
- A result is taken in once when two takers run at the same moment, and the second is told it was taken · two takers appending the same evidence twice, which nothing prevents today · two in-process calls on the stub launcher of `tests/govkit/hand-shared.mjs` · task 2
- A taken result closes its worker's session; a failed hand-over leaves it open; handing the work again closes the failed one · sessions pile up again, or a session someone needs is closed · the stub launcher records the close calls · task 2
- The watcher: a worker that ends with a result is taken in, closed and announced once; one that ends without a result is recorded as failed with its last words and announced; a busy handing session is not sent to again; an idle one that has not picked up is sent to again, at most five times, and not after it picks up; a closed handing session is not sent to; a second run of the watcher for the same hand-over changes nothing · the return the owner asked to be impossible to miss · in-process calls of the watcher on the stub launcher with a short poll, in one new file, `tests/govkit/watch.test.mjs` · task 3
- A kit command for a change marks its hand-overs as picked up, and takes in a result that waits when no watcher is alive, saying so in its first line; the status list names a result that waits · a result lost when the watcher died with a reboot · the same file and stub · task 4
- Recording `plan written` starts the fresh reviewer when one is due and none otherwise (simple work, a check in the planner's own context); recording `delivered` runs the mechanical check and starts the fresh reviewer when one is due; held work still has its plan reviewed; with no launcher, or when the start fails, the route is recorded and the command to run by hand is printed · a reviewer started twice, or not at all, or work built while held · cases beside the existing ones in `tests/govkit/hand-rereview.test.mjs`, on its stub · task 5
- The three assertions that pin `--wait` in a printed hand-over command (`tests/govkit/action-intent.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/deliver.test.mjs`) change with the text · task 5
- Accepting or withdrawing a change closes every worker session its hand-overs name, and not a planner's; a close that fails is reported and stops nothing · sessions left open after a change, the fault the owner reported · the withdrawn case of `tests/govkit/hand-packets.test.mjs` gains the closes, and one new case runs an acceptance with the stub launcher, which no test does today · task 6
- Two new test files; each new case uses the stubs and a short poll, so none should add more than a few seconds. A test file's budget is 60 s alone (`tests/TESTING.md`); `hand-packets` was measured at 43 to 57 s, so the cases of tasks 2 and 6 may take it over, which is reported and fails nothing. The behaviour of real sessions (a turn that starts by itself, a notice that waits behind a turn, a restart) is shown by the live runs of task 9, apart from the everyday run, not by a test.

### Documentation

- `govkit/docs/hand-over.md` · whoever changes the launcher or adds a host, and agents handing work on · policy · the operations a host offers and which are optional; why the result is taken in by a program and not by the session; how the notice is sent, repeated and stopped; when a session is closed and that closing can be undone; what a host without send or close does · task 8
- `govkit/cards/planning.md`, `govkit/cards/execute.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md` · the session that runs the action · policy · after a hand-over: tell the owner the worker's name and expected time, end the turn, and go on when the notice comes; where a route starts the reviewer, no hand-over command is run; `--wait` only where the command says the host cannot wake a session · task 7
- `govkit/rules/ratings.md` · planning, the reviews and execute · policy · "What independent means" says the review comes back by itself, not with a wait · task 7
- `govkit/docs/action-command.md` · agents using the commands · users · the hand-over without a wait, what a route now starts, the first line of a command when a result waited · task 8
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md` · whoever checks or learns the kit · policy · the capability `sessions` in the table and among the concerns, its five requirements mapped to their parts, the needs of the cards that changed, and the new file among "What is where" · task 8

### 1. The host's operations, and one contract for every adapter
Realizes: Every host is reached through the same operations
Read: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/action.mjs` (`renameLine`, `startRun` near `usage0`, `usageTrailers`, `carryStart`, `openRun`), `govkit/bin/lib/hand.mjs` (the two `startWorker` calls), `tests/govkit/launch.test.mjs`, `govkit/docs/hand-over.md` ("The launcher")
Actions: none
- 1.1 `govkit/bin/lib/launch.mjs`: each adapter says which of the operations it has (start, state, last words, usage, name, workspace, send, close, own session); Paseo has all, the command-line form has start, state and last words
- 1.2 `govkit/bin/lib/launch.mjs`: one function gives the session a command runs in, or nothing; it is the only place that reads the host's own environment for it
- 1.3 `govkit/bin/lib/launch.mjs`: send gives a session one message that waits for its running turn to end, returns at once, and says whether the host took it; it names that behaviour itself and does not depend on being called from inside a session; on a host without it, it answers "this host cannot" with the reason and does not throw
- 1.4 `govkit/bin/lib/launch.mjs`: close archives one session and says whether it did; a session already closed or gone counts as closed; on a host without it, it answers "this host cannot"
- 1.5 `govkit/bin/lib/action.mjs`: every place that read the host's session variable asks the launcher's function instead; what each prints and records is unchanged
- 1.6 `govkit/bin/lib/hand.mjs`: the two starts of a session ask the launcher's function whether the call comes from inside a session
- 1.7 `tests/govkit/launch.test.mjs`: the cases of the Tests section for the new operations
- 1.8 `new: tests/govkit/launch-contract.test.mjs`: the same cases run over each adapter: every operation is done or declared missing with a reason, and none throws
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` passes, the new cases included
Where: a worker

### 2. One taker at a time, and a taken result closes its worker
Realizes: A finished session is closed; A worker's result comes back without anyone acting
Read: `govkit/bin/lib/hand.mjs` (`handRun`, `handWait`, `status`, `retryLine`), `govkit/bin/lib/target.mjs` (`updateStart` and its lock), `govkit/bin/lib/record-cmd.mjs` (`receive`), `tests/govkit/hand-shared.mjs`, `tests/govkit/hand-packets.test.mjs` (the wait cases and "fix 7")
Actions: none
- 2.1 `govkit/bin/lib/hand.mjs`: a hand-over's record names the session that made it, when the launcher can say
- 2.2 `govkit/bin/lib/hand.mjs`: the take-in of a result (from reading the result file to marking the hand-over returned or failed) runs under a lock of that hand-over; a second taker waits and then finds it taken, and writes nothing
- 2.3 `govkit/bin/lib/hand.mjs`: the take-in is one function that `govkit hand wait` and the watcher of task 3 both call, with the waiting for the worker kept apart from it
- 2.4 `govkit/bin/lib/hand.mjs`: when a result is taken in, the worker's session is closed through the launcher and the record says so; a close that fails or that the host cannot do is noted in the output and changes nothing else
- 2.5 `govkit/bin/lib/hand.mjs`: a failed hand-over leaves its session open; handing the same work again closes the sessions of that target's earlier failed hand-overs
- 2.6 `tests/govkit/hand-packets.test.mjs`: the two cases of the Tests section for task 2
Proof: `node --test --test-name-pattern "taker|closes" tests/govkit/hand-packets.test.mjs` passes, and the new cases carry those words in their names
Where: a worker

### 3. The watcher
Realizes: A worker's result comes back without anyone acting; A hand-over does not hold the session that makes it
Read: `govkit/bin/lib/hand.mjs` (after task 2), `govkit/bin/lib/launch.mjs` (after task 1), `govkit/bin/govkit.mjs` (the parsing of `hand wait`, `USAGE`, `EXAMPLE`, `NOTE`), `tests/govkit/hand-shared.mjs`, research entry 30 (the live trials of send, wait and interrupt)
Actions: none
- 3.1 `new: govkit/bin/lib/watch.mjs`: the watcher for one hand-over waits until the host says the worker is no longer running, then calls the take-in of task 2; the result file decides between returned and failed, not the host's status
- 3.2 `new: govkit/bin/lib/watch.mjs`: after the take-in it sends the handing session one line: the hand-over's id, returned or failed, and the one command to run (`govkit next <name>`); when the take-in was refused because its action is no longer started, the line says the result waits and names the command that takes it
- 3.3 `new: govkit/bin/lib/watch.mjs`: it sends the line again only when the handing session is idle and the hand-over is not marked picked up, at most five times in all with a pause between, and then ends; it never sends to a session that is closed or gone; it records each send in the hand-over's record
- 3.4 `new: govkit/bin/lib/watch.mjs`: run again for a hand-over already taken, it takes nothing and sends nothing new beyond what 3.3 allows
- 3.5 `govkit/bin/lib/hand.mjs`: a hand-over made without `--wait`, on a host that has send and from a session the launcher can name, starts the watcher as a process of its own that outlives the command, records its process id, and prints the worker's name and that the result comes back by itself; otherwise it prints the wait command as today and says the host cannot wake a session
- 3.6 `govkit/bin/govkit.mjs`: the watcher has a command form of its own, used by 3.5 and not listed for agents; the usage, the example and the note of `hand` say that a hand-over returns by itself and when `--wait` is for
- 3.7 `new: tests/govkit/watch.test.mjs`: the cases of the Tests section for the watcher
Proof: `node --test tests/govkit/watch.test.mjs` passes
Where: a worker

### 4. A result that waits is picked up by the next command
Realizes: A worker's result comes back without anyone acting
Read: `govkit/bin/govkit.mjs` (where `ctx` is built and the verbs are dispatched, the map of verbs that take a change's name), `govkit/bin/lib/watch.mjs` (after task 3), `govkit/bin/lib/hand.mjs` (`status`, the `worker-out` refusals)
Actions: none
- 4.1 `govkit/bin/lib/watch.mjs`: one function, given a change, marks as picked up each of its hand-overs whose result was taken in, when the command comes from the session that made the hand-over or the launcher cannot say which session it is
- 4.2 `govkit/bin/lib/watch.mjs`: the same function takes in the result of a hand-over whose worker has ended and whose watcher is not alive, and returns one line saying what it took in or why it could not
- 4.3 `govkit/bin/govkit.mjs`: every verb that takes a change's name calls it before the verb runs and prints its line first; the watcher's own command form and `hand wait` do not
- 4.4 `govkit/bin/lib/hand.mjs`: the status list says of each hand-over whether its result waits, was taken in, or was picked up; the refusals that told an agent to run `hand wait` first no longer arise where 4.2 has taken the result in
- 4.5 `tests/govkit/watch.test.mjs`: the cases of the Tests section for task 4
Proof: `node --test --test-name-pattern "picked up|waits" tests/govkit/watch.test.mjs` passes, and the new cases carry those words in their names
Where: a worker

### 5. Two routes start the reviewer that is due
Realizes: A step starts the hand-over that must follow it; A hand-over does not hold the session that makes it
Read: `govkit/bin/lib/action.mjs` (`routeRun` from the commit to its output, `handedWork`, `planNeedsFresh`, `autoStart`, `nextOf` and its `held`, the short start text "What will be handed"), `govkit/bin/lib/deliver.mjs` (`needsFresh`, `whoReviews`, `checkFor`), `govkit/bin/lib/hand.mjs` (`handRun`), `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/action-intent.test.mjs` (near line 609), `tests/govkit/deliver.test.mjs` (near line 394), research entry 32 (points 1 and 6)
Actions: none
- 5.1 `govkit/bin/lib/action.mjs`: after `plan written` is committed for work whose plan review is due by a fresh reviewer, the route hands the plan review as `govkit hand` would and adds the hand-over's lines to its output; for simple work and for a check in the planner's own context it starts nothing
- 5.2 `govkit/bin/lib/action.mjs`: after `delivered` is committed, the route starts the delivery review as the hand-over does today, which runs the mechanical check, and hands it when a fresh session is due; otherwise it prints the next command as today
- 5.3 `govkit/bin/lib/action.mjs`: a route never hands tasks; held work is handled as the hand-over handles it today (its plan is reviewed, tasks are refused); with no launcher, or when the start fails or is uncertain, the route's record stands and the output names what failed and the command to run by hand
- 5.4 `govkit/bin/lib/action.mjs`: the commands printed for a hand-over in the short start text, and their heading, no longer say to wait
- 5.5 `govkit/bin/lib/deliver.mjs`: the line that says who reviews names the hand-over command without a wait
- 5.6 `tests/govkit/hand-rereview.test.mjs`: the cases of the Tests section for the two routes, and its assertion on the printed command
- 5.7 `tests/govkit/action-intent.test.mjs`: its assertion on the printed command follows 5.4
- 5.8 `tests/govkit/deliver.test.mjs`: its assertion on the printed command follows 5.5
Proof: `node --test --test-name-pattern "route starts|What will be handed|exact hand line" tests/govkit/hand-rereview.test.mjs tests/govkit/action-intent.test.mjs` passes, and the new cases carry "route starts" in their names
Where: a worker

### 6. The end of a change closes its workers
Realizes: A finished session is closed
Read: `govkit/bin/lib/complete.mjs` (`removeChange`, `finish`), `govkit/bin/lib/action.mjs` (the withdrawn branch of `routeRun`), `govkit/bin/lib/integrate.mjs` (`cleanup`), `govkit/bin/lib/hand.mjs` (where hand-over records are kept, before and after `open`), `tests/govkit/hand-packets.test.mjs` ("C withdrawn archives…"), research entry 32 (point 2)
Actions: none
- 6.1 `govkit/bin/lib/hand.mjs`: one function closes, through the launcher, the session of every hand-over of a change that is not a planner's, reading the records in the change's worktree and in the primary checkout, and returns what it closed and what it could not
- 6.2 `govkit/bin/lib/complete.mjs`: `removeChange` calls it before the worktree is removed, and adds its lines to what was removed and kept; a close that fails stops nothing
- 6.3 `govkit/bin/lib/action.mjs`: the withdrawn route that keeps a branch with commits calls it too, beside its archiving of workspaces
- 6.4 `tests/govkit/hand-packets.test.mjs`: the withdrawn case expects the closes, and one new case runs an acceptance with the stub launcher and expects every worker session closed, no planner's session closed, and the workspace archived after them
Proof: `node --test --test-name-pattern "withdrawn|acceptance closes" tests/govkit/hand-packets.test.mjs` passes
Where: a worker

### 7. The cards and the rule say how a result comes back
Realizes: A hand-over does not hold the session that makes it; A worker's result comes back without anyone acting; A step starts the hand-over that must follow it
Read: `govkit/docs/placement.md`, `govkit/cards/planning.md` (step `conduct-research`), `govkit/cards/execute.md` (step `hand-tasks`), `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/rules/ratings.md` ("What independent means"), the code of tasks 1 to 6 as delivered, research entry 32 (point 5)
Actions: none
- 7.1 `govkit/cards/planning.md`: the research step hands without a wait and says what the session does next: tell the owner the worker's name and expected time, end the turn, go on when the notice comes
- 7.2 `govkit/cards/execute.md`: the step that hands tasks says the same, in place of handing and then waiting
- 7.3 `govkit/cards/plan-review.md`: the card says the reviewer is started by the route that recorded the plan, and what to do when the notice comes
- 7.4 `govkit/cards/delivery-review.md`: the card says the same for a fresh review of the delivery
- 7.5 `govkit/rules/ratings.md`: "What independent means" says the review is handed over and comes back by itself
Proof: `node govkit/bin/check-cards.mjs` passes, and `grep -rn -- "--wait" govkit/cards govkit/rules` prints only lines that say when the host cannot wake a session
Where: a worker
Profile: strong-architect: it writes cards and a rule, which is final wording agents act on

### 8. The documents name the host's operations and the new capability
Realizes: Every host is reached through the same operations; A worker's result comes back without anyone acting; A finished session is closed
Read: `govkit/docs/placement.md`, `govkit/docs/hand-over.md`, `govkit/docs/action-command.md`, `govkit/design.md` ("Capabilities"), `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md` ("What is where"), the cards as task 7 left them, the code of tasks 1 to 6 as delivered, research entry 32 (points 5 and 7)
Actions: none
- 8.1 `govkit/docs/hand-over.md`: the points of the Documentation section; the launcher's operations are described once, here
- 8.2 `govkit/docs/action-command.md`: the rows for `hand` and `route`, and the note on a result that waited
- 8.3 `govkit/design.md`: `sessions` is a row of the capability table
- 8.4 `govkit/trace.md`: a `sessions` section maps its five requirements to the parts that serve them
- 8.5 `govkit/needs.md`: the needs of the cards that task 7 changed are current
- 8.6 `AGENTS.md`: outside the block of the kit's rules, `sessions` is among the concerns that hold at every stage, the count of capabilities is right, and "What is where" names the watcher
Proof: `grep -c "^| " govkit/trace.md` is higher by at least five than at the plan's review, and `grep -n "sessions" govkit/design.md AGENTS.md govkit/trace.md` finds each file
Where: a worker
Profile: strong-architect: it writes documents agents and the owner rely on

### 9. Live runs on this host
Realizes: A worker's result comes back without anyone acting; A hand-over does not hold the session that makes it; A finished session is closed
Read: `govkit/standards/live-check.md`, research entry 30 (the method and the hazards of the trials: the inherited workspace, archive before a project is deleted), `govkit/bin/lib/watch.mjs` and `govkit/bin/lib/hand.mjs` as delivered, `tests/govkit/fixtures.mjs` (how a throwaway repository with the kit is built)
Actions: Starting, messaging, interrupting and closing throwaway sessions in Paseo on this host, and removing the throwaway workspace and project they make; Restarting Paseo's daemon once on this host, at a time the owner names
- 9.1 (no file): a throwaway repository under /tmp is set up as the tests' fixtures do and run with this change's own code; every session is on the cheapest model the host offers and labelled `govkit-live=session-orchestration`; what counts as a pass for each run below is written down before the first run
- 9.2 (no file): a worker finishes: a real session hands a small research question with the kit's command, ends its turn, and after the worker ends it starts a turn by itself and runs the command the notice names; the result is in its drafts and the worker's session is closed with its log readable. One run read at once, at most two fixes of the set-up, then three counted runs
- 9.3 (no file): a worker that errors at its start, and one interrupted in the middle: each is recorded as failed with last words, the handing session is told, and the worker's session is still open. Three counted runs of each
- 9.4 (no file): the handing session is in a long turn when the worker ends: the notice is read after that turn and the turn is not broken into. Three counted runs
- 9.5 (no file): the handing session ignores the notice once (it is told to answer without running a command): it is told again and the telling stops after it runs a kit command; and the handing session is closed before the worker ends: nothing is sent to it, and the next kit command and the status list say first that the result was taken in. Three counted runs of each
- 9.6 (no file): Paseo is restarted once while a worker is out, at the time the owner names: afterwards the result is taken in and the handing session is told, or the next kit command says so first; which of the two happened is recorded. One run
- 9.7 (no file): every session made is archived, the throwaway project and workspace are removed, the folder is deleted; the evidence lists each run with its pass or fail from what the sessions did (their tool calls and the files left), n of m for each case, and what was made and that it is gone
Proof: `paseo ls -a --label govkit-live=session-orchestration --json` lists no session that is not archived, and `paseo project ls --json` names no folder under /tmp
Where: a worker
Profile: normal-planner: the runs need judgment about whether a session reached the moment under test, read from what it did
