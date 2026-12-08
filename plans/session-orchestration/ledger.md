# Plan ledger: session-orchestration

---

entry: 1
kind: approval
record: plan-ledger
plan: session-orchestration
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Yes
base: 8bde219f4
summary: A session that hands work to a worker no longer waits for it: it tells you the worker's name and how long it should take, and ends its turn, so you can talk to 
approved: meaning
checked: 2026-12-08T00:31:19.429Z
recorded: 2026-12-08T00:31:27.384Z

## Approved
The Meaning part of plans/session-orchestration/plan.md as checked (fingerprint 2c61be9b39e8).
## Shown to the owner
### How it will be built

- A session that hands work to a worker no longer waits for it: it tells you the worker's name and how long it should take, and ends its turn, so you can talk to it.
- With each hand-over the kit starts a small watcher program. When the worker stops for any reason, the watcher takes the result into the records itself, closes the worker's session if the result is good, and sends the handing session one line that waits behind your conversation.
- The line is sent again, a few times at most, until a kit command of that session shows it picked the result up. If the session cannot be reached, the result is already safe, and every kit command for the change says so first.
- Recording that a plan is written starts its fresh reviewer, and recording a delivery starts its fresh reviewer when one is due. Tasks are still handed by the planner's own command.
- At acceptance or withdrawal every worker session of the change is closed. A failed worker's session stays open until then or until the work is handed again.
- The kit reaches a host through one named set of operations. A host that cannot send a message or close a session keeps working as today, and a test that every adapter must pass is added. No new adapter is built.
- Before you are asked to accept: counted live runs on this host of a worker that finishes, one that crashes, one that is interrupted, a planner that is busy, a planner that is closed, and Paseo restarted.
- Left out: where sessions sit and what main sessions are called, scratch runs, and the ask for simple work. They are the three other items you approved, and each is planned after this one is delivered.

### What changes where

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

### Simpler alternatives considered

- Use Paseo's own finish notice. It is durable and survives a restart, but it is reachable only from an agent's tools, not from a command, so a model would have to ask for it at each hand-over and would still have to take the result in itself: the two steps the old kit lost.
- Have the worker send the message as its last step. No extra program, but a worker that crashes or is interrupted sends nothing, and this is how the old kit missed a return.
- Only drop the wait, and let the planner look when you next write. Nothing new to build, but you would have to nudge it, which is what you asked to end.

### Risks and assumptions

- Assumes: a message sent to an idle Paseo session starts a turn, and one sent to a busy session is read after its turn (checked: live trials, research entry 30)
- Assumes: an archived session keeps its log and can be revived (checked: live trials, research entry 30)
- Assumes: the watcher and the planner never write the same draft at the same moment, because the planner does not write a result draft while its worker is out; this is inferred from the code, a test of two takers and the lock covers the take-in, and the live runs cover the rest (not checked)
- Assumes: a queued notice survives a restart of Paseo; it is one of the live runs, and if it does not survive, the next kit command still shows the result (not checked)
- Risk: the watcher takes a result in while the action that handed it is no longer started → the take-in is refused as today, the result stays waiting, and the notice says which command to run.
- Risk: a session is closed while someone still needs it → only a worker whose result was taken in is closed, and closing is undone by sending it a message.
- Risk: the notice starts a turn in a planner you have left for the day, and it carries on with work you did not expect → it carries on only to the next stop the rules already name, and held work is not built.
- Risk: the live runs leave sessions or a project behind on this host → each run removes what it made, and the last task lists what it made and shows it gone.
- Risk: a route that starts a reviewer fails to start it → the route's record is already committed, the failure is printed with the command to run by hand, as today.

### The ratings

- Risk: middle: Reverting undoes it and a broken hand-over shows at the first use or in the live runs; no check or guard is weakened; but every hand-over of every change rides on it, and a result taken in wrongly or a session closed too early would cost a worker's work
- Openness: high: The owner brought an open problem: the return could be made by a watcher, by the worker, or by the host's own notice, and each part had several workable answers
- Reach: high: It changes the launcher and the hand-over that every action of every change uses, two routes, completion, four cards and a rule

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

1. Starting, messaging, interrupting and closing throwaway sessions in Paseo on this host, and removing the throwaway workspace and project they make, for the live runs of the last task: Paseo is outside the change's branch, and the runs are the proof you asked for. Only sessions the runs made are touched, each on the cheapest model and labelled for this change.
2. Restarting Paseo's daemon once on this host, for the live run "Paseo restarted": it interrupts every session running on the host at that moment, so it is done only at a time you name, or by you.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
none open

---

entry: 2
kind: plan-review
record: plan-ledger
plan: session-orchestration
action: plan-review
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 6d11f509b
summary: The watcher design is workable and the ratings are right, but the return has holes the plan neither closes nor proves (a dead watcher, a worker that never stops, a route taken while a worker is out, the take-in's output, a planner that now writes while the watcher writes), the research missed Paseo's own durable wake-up (heartbeat), and the live-run task cannot do its restart run as written; 11 open findings.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
The packet whole at 6d11f509b: the purpose `sessions`, the item sessions-run-themselves, research entry 30, the plan (Meaning and tasks 1 to 9), the rules and the two standards. Beyond it: research entry 32 on the records branch (the tasks cite it; the packet did not carry it); `govkit/bin/lib/launch.mjs` whole; `hand.mjs` (`handRun`, `handPlanningOn`, `handWait`, `status`); `target.mjs` (`updateStart`); `record-cmd.mjs` (`receive`); `follow-up.mjs` (`fileImprovements`); `action.mjs` (`handedWork`, the uses of hands); `bin/govkit`; `govkit.yaml`; `tests/TESTING.md` (budgets); `govkit/rules/ratings.md`; `govkit/standards/live-check.md`; the two cards' hand-over steps; every file that says `--wait` or `hand wait`; and, on this host, the help text of `paseo`, `paseo send`, `paseo wait`, `paseo heartbeat`, `paseo schedule`, `paseo terminal` (0.20.1; help only, nothing was started, sent or changed) and the file list of the installed server's schedule and heartbeat code. The owner's added focus (the return of a result: the watcher, the notice, the pick-up; what proof it needs; which alternatives to consider) was applied throughout. No test was run.

## Do the tasks carry the whole meaning and nothing more?
Each of the 18 scenarios has a task: the hand-over that does not hold (tasks 3, 7), the return (2, 3, 4), the routes (5), closing (2, 6), the host's operations (1). The files and functions the tasks name exist at this commit (checked: `launch.mjs`, `hand.mjs`, `action.mjs` `handedWork`/`autoStart`/`planNeedsFresh`, `complete.mjs`, `deliver.mjs`, the three test lines near 609, 394 and "C withdrawn", `hand-shared.mjs`, research entry 32). `autoStart` already lets a hand start the review action, so task 5 can do what it says.

What does not hold:
- Parts affected leaves out two files that tasks change: `govkit/bin/lib/deliver.mjs` (5.5) and `govkit/docs/action-command.md` (8.2). See finding 10.
- The item says the session "says the worker's name and how long it should take". No task says where the expected time comes from, and nothing uses it. See finding 3.
- The take-in today prints what the planner needs (findings, an incomplete receipt and how to complete it, follow-ups filed, cost, last words and the retry line). The watcher runs it in the background and no task keeps or shows that output. See finding 6.
- Task 9 cannot be done as written by a worker: its restart run stops the worker itself. Its Proof shows only that the runs were cleaned up. See finding 9.
- Proofs: tasks 1 to 6 each name one or two test files or a name pattern, which is the right size. Task 7's and task 8's proofs are a card check and greps: they show the text is present, not that it is right; the delivery review reads the wording, so this is acceptable (note). The Where lines all send the work to a worker, and tasks 7 to 9 name a profile with a reason; that is right.
- A cheap executor can do tasks 1, 5 and 6 as written. Tasks 2 to 4 leave the choices that decide whether the return is safe to the executor (what "alive" means for a watcher, the pause between notices, the watcher's environment, what is locked); findings 2, 5 and the notes name them.

## Are the Tests and Documentation sections sound?
Tests: each line names the behaviour, the risk, the method and the task, and almost all are small in-process tests on the existing stubs, which is right. Three faults:
- The part of the watcher most likely to break is not tested at all: that `govkit hand` starts it as a process of its own, returns at once, and the watcher outlives the command (3.5). Every watcher test is an in-process call. The suite already has a real-process test (`action-intent.test.mjs`, the concurrent `draft` case), so one small real-process case fits. See finding 7.
- The take-in is tested for two takers, but not against the writer the plan itself names as unchecked: the planning session writing the same draft while the watcher takes a result in. See finding 5.
- The plan expects `hand-packets.test.mjs` (43 to 57 s) to go over the 60 s file budget and says that "fails nothing". `tests/TESTING.md` lists no file over 60 s, and the testing standard leaves allowing a test over its budget to the owner, on a measurement. The everyday run is at about 160 s of 180 s. Putting the cases of tasks 2 and 6 in a new file avoids the question. See finding 11.
Documentation: each document names its file, reader, kind and point, and the points are right. `govkit/docs/example-agent-run.md` (lines 88 to 89, the usage of `hand`) will be stale and is not named (note).

## Are the stated risks true, and what was left out?
The stated assumptions, tested:
- "A message to an idle session starts a turn; one to a busy session is read after its turn": supported by the trials of entry 30. But `paseo send --help` says the default from a person is `interrupt`, while entry 30 reports the default from a plain process as "steer-like". Task 1.3 names the behaviour explicitly, which is the right defence; it must hold in every environment the send is made from (note).
- "The watcher and the planner never write the same draft at the same moment, because the planner does not write a result draft while its worker is out": this is not true any more once the planner is free, which is the purpose of the change. A planner that is talking to the owner while a research worker is out can write a research report of its own into `research.report.md`; one that does a small task itself while a tasks worker is out writes `plan-ledger.evidence.md`. The take-in reads, appends and writes that file with no lock (`hand.mjs` 506 to 515, `receive` 591), and files follow-ups by commits on the records branch (`fileImprovements`). The lock of task 2.2 is per hand-over and keeps out a second taker only. Finding 5.
- "A queued notice survives a restart": honestly marked unchecked, and covered by a live run, but see finding 9 on whether that run can be made.
- "The take-in is refused as today when the action is no longer started, the result stays waiting": true of the code (`not-started`), but the damage is not limited as claimed. See the first risk left out.
- "The notice starts a turn in a planner you have left… it carries on only to the next stop": true as far as the rules go; routes now also start reviewers, so a change can run from the plan's review to the acceptance ask with no one present. That is the intent and is bounded by the owner stops.

Risks left out:
1. A route taken while a worker is out. Today the planner is blocked in `--wait`; afterwards it is free, and no route checks for a hand that is out (`action.mjs` reads hands only for usage). If planning takes `plan written` while its research worker is out, the drafts folder is removed and planning is no longer started: the result can never be taken in, and every command then says "a result waits" for ever. Finding 4.
2. The watcher dies while the worker is out (killed, out of memory, a reboot, a restart that takes the process group). Nothing then wakes the planner: its turn has ended and it waits for a notice that never comes. The owner sees nothing unless they ask. "The next kit command takes it in" does not help, because no one is prompted to run one. Finding 1 and finding 2.
3. "Not alive" judged by a recorded process id. After a reboot, which is the case task 4.2 exists for, the id may belong to another process; the result would then be neither taken in nor announced. Finding 2.
4. A worker that never stops (a hung tool call). Today `hand wait` gives up after 540 s and the planner sees "still running"; afterwards the watcher waits without limit and no one is told. Finding 3.
5. The notice arrives between two turns of a conversation: the planner has asked the owner something and is idle. The message then starts a turn, the planner carries on, and may put a new ask before the owner has answered the first, so a "yes" can land on the wrong question. The item says the notice "never interrupts" the conversation; the design can only promise not to break into a turn. Finding 8.
6. Planning handed on to a new session while a worker is out: the notice goes to the old session, which is no longer the owner of the change and would "carry on" (note).

The research against the repository: entry 30's list of surfaces matches what I read; entry 32 fills the detail the tasks need. One surface was not examined: the host's own commands other than `run`, `send`, `wait`, `archive`, `workspace` and `project`. See the next section.

## Can the tasks deliver the meaning and serve the purposes?
In the main, yes: a program that takes the result in, a queued message that starts the handing session's turn, and a take-in by the next command are together enough for the common case, and the choice to judge by the result file rather than by the host's status is right (entry 30 shows an interrupt looks like a finish). Closing by archive loses nothing. The seam is the existing launcher and needs only the four operations.

The purpose's success line is "never prompts a session to pick up a result". The tasks do not deliver that in four cases the plan does not name or prove: a dead watcher, a worker that never stops, a route taken past a worker that is out, and a result whose take-in output the planner never sees (findings 2, 3, 4, 6). In each the owner ends up nudging or digging, which is the fault the item exists to end.

Other capabilities' requirements stay true: `execution` ("gives it back to the planning session", "commits nothing") is served better than before; `distribution`'s refusal when an agent runs in a worktree is untouched; `review`'s fresh reviewer is unchanged, only who starts it. No requirement outside `sessions` is made untrue. One scenario of `sessions` is worded past what is built: "The handing session cannot be reached… THEN the result stays taken in" is not so when the host is down and the watcher has died; it is taken in by the next command (note).

## Is the research enough to judge the approach?
Not quite. It is enough to reject the worker's own message (the old kit's lost return) and to show that a queued send works and gives no receipt. It is not enough for the decisions "How the handing session is told" and "When no watcher is alive", because it rests on the statement "Paseo has no command-line notify" and that statement was made without looking at three commands this host's Paseo offers (seen in `paseo --help`, 0.20.1):
- `paseo heartbeat create <prompt> --cron … --max-runs <n> --expires-in <d>`: "a recurring prompt for this agent", kept by the daemon in its schedule store, and deletable. That is the host's own durable, repeated wake-up of the calling session, reachable from a command.
- `paseo schedule`: recurring runs of a new agent.
- `paseo terminal create`: a terminal kept by the daemon in a workspace (entry 30 itself notes that terminals survive a restart), in which a watcher could run where the owner can see it.

The question that must be answered first: can a heartbeat, created by the hand-over command for the handing session and deleted at pick-up, carry the repeat of the notice and the wake-up after a restart or a dead watcher; and how is it delivered to a session that is busy, idle, archived or restarted (does it wait for the turn, does it revive an archived session, what does each firing cost)? If it works, the watcher keeps what only a program can do (the take-in, the close and the first, prompt notice) and the host does the repeating, which removes the watcher's send loop and closes the dead-watcher hole. If it does not, the plan should say why. A short trial under the approved live-run actions, or reading the installed schedule code, answers it.

Also unasked: whether a watcher started from a session's command survives the end of that session's turn and a restart of the daemon on this host (finding 2), and what a session sees when the sender of a message is itself (the watcher inherits the planner's `PASEO_AGENT_ID`, so it sends "as" the session it sends to; entry 30's sends were from another session or a plain process). Entry 32 is relied on by tasks 5 to 8 and is not listed under "Research relied on" (note).

## Is there a better way the plan did not list?
The three listed alternatives are rightly rejected as whole answers: the host's finish notice is not reachable from a command, the worker's own message is the old fault, and dropping the wait alone leaves the nudge. What was not listed:
1. **The host repeats, the watcher only takes in** (heartbeat, above). The strongest candidate, because it replaces the weakest part of the design, an unsupervised process that must live for hours and resend, with something the host keeps and restores. Finding 1.
2. **Any kit command re-arms a missing watcher.** Task 4.2 already detects "worker ended, watcher gone". The same check can start a new watcher when the worker is still out. It is a few lines, not "machinery at boot", and narrows the dead-watcher hole to "until the next command"; it does not close it alone. Part of finding 2.
3. **The worker's last command as the fast path, the watcher as the net.** A reviewer already ends by running `govkit record submit`; that command could trigger the take-in and the notice at once, and the watcher would cover only a worker that stops without it. It removes the polling delay but adds a second path to keep right; not worth it unless polling proves slow or costly (note).
4. **`paseo wait <id>` instead of polling `inspect`.** The watcher as planned polls every 5 s for as long as the worker runs: about 700 starts of the Paseo command per hour for each hand-over. A blocking wait, checked against the result file when it returns (entry 30 shows why), is cheaper; or a longer interval (note).
5. **An explicit pick-up** (`govkit hand wait <id>`, which today prints the result) instead of "any kit command". The plan's choice is defensible because the command prints the line first, so the session has seen it. It is sound only if that first line carries what the take-in printed (finding 6).

What would make the approach fail: the watcher not outliving the command or the turn on some host or harness (a process group or a control group killed at the end of a tool call); the watcher dying unnoticed; a pick-up recorded for a session that did not in fact read the result; and a planner that, freed, moves on past a worker that is still out.

## Is the plan's level right?
- **Risk: middle. Agreed.** Undone by a revert: yes. Noticed at once: mostly, at the first hand-over; a return that silently never comes is the exception and is what the findings are about. What rides on it: every hand-over of every change. No check or guard is removed (the `worker-out` refusals go only where the result has already been taken in). Neither floor for high applies: the daemon restart touches other sessions on this host but is a named action at a time the owner chooses, and a mistake costs repeatable work, not data, money beyond a few model turns, or anything published.
- **Openness: high. Agreed.** Three families of answer for the return, and several for each of telling, repeating, picking up and closing; this review found two more.
- **Reach: high. Agreed.** The launcher and the hand-over are used by every action; with `deliver.mjs` and `action-command.md` added (finding 10) it is higher still, not lower.
- The route (a fresh review at the level challenge, then build, delivery review and the owner's acceptance) follows from these and is right.

## What could be improved
- The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them · why: the owner approves live runs without knowing what they may cost, and a reviewer has to notice the gap by hand · seen: `govkit/standards/live-check.md` point 7 against task 9 of plan session-orchestration, which gives run counts and no cap · for: planning

## Findings
- [corrected] 1. The research did not examine Paseo's own durable wake-up, so two decisions rest on an untested "the host cannot": `paseo heartbeat create` (a recurring prompt for the calling session, kept by the daemon, with a run limit and an expiry) could carry the repeat of the notice and the wake-up after a restart or a dead watcher, and `paseo terminal` could host the watcher where the owner sees it; answer first whether a heartbeat made at the hand-over and deleted at pick-up works, and how it reaches a busy, archived or restarted session, then keep or change "How the handing session is told" and "When no watcher is alive" with the reason · evidence: `paseo --help`, `paseo heartbeat create --help`, `paseo terminal --help` on this host (0.20.1); research entry 30, Question 2 point 7 ("no notify option") · touches: meaning · why: 2.1: research entry 34 tried the heartbeat; it is now the timed check that wakes the handing session when no result is filed by the expected time, and the watcher is dropped
- [corrected] 2. A watcher that dies while its worker is out is silent, and "alive" judged by a recorded process id is wrong after a reboot: nothing wakes the planner, no scenario or live run covers it, and a reused id would leave the result neither taken in nor announced; judge liveness by a stamp the watcher renews (or the id with its start time), let any kit command including `status` start a new watcher for a hand whose worker is still out, add a watcher test for a stale record, and add a counted live run in which the watcher is killed while the worker is out, with what the owner then sees written down as the pass · evidence: tasks 3.5, 4.2 and 9; decision "When no watcher is alive" · touches: meaning (the reviewer said tasks) · why: 2.2: differs from the reviewer's reading (tasks): the watcher is dropped, so nothing of the kit's own has to stay alive; Paseo's finish notice and Paseo's timer wake the session, and its own command files the result
- [corrected] 3. A worker that never stops is not handled, and the "how long it should take" the item promises has no source: the watcher waits without limit where `hand wait` today gives up after 540 s and tells the planner, so a hung worker becomes a silent stall and a process that never ends; say where the expected time comes from, and what the watcher does when the worker is still running well past it (one notice that it is still out, and an end to its own wait), as a scenario · evidence: item "What changes" first bullet; requirement "A worker's result comes back without anyone acting" has no such scenario; `hand.mjs` 458 to 468; tasks 3.1 and 3.5 · touches: meaning · why: 2.3: the expected time comes from recorded times of earlier workers, the timer wakes the session at that time and repeats, and the session is shown a running worker's time and last lines and moves the next check or stops it; the item has the scenarios
- [corrected] 4. Once the hand-over no longer blocks, nothing stops the handing session from taking a route while its worker is out: the route removes the drafts and ends the action, after which the take-in is refused for good and every command reports a waiting result that can never be taken; a route (other than `blocked`, `findings` and `withdrawn`) should refuse while a hand of its action is out or returned and not taken, naming the hand, and the risk line that says the result "stays waiting" should say how it is ever taken · evidence: `action.mjs` reads hands only at 459, 649 and 1206; `hand.mjs` `not-started` refusal at 488; plan Risks, fifth line · touches: meaning (the reviewer said tasks) · why: 2.4: differs (tasks): a scenario and a decision were added; a route other than blocked, findings and withdrawn is refused while a worker of its action is out (task 5.4)
- [corrected] 5. The assumption that the planner writes no result draft while its worker is out stops being true when the planner is free: the take-in appends to `research.report.md` or `plan-ledger.evidence.md` unlocked and commits follow-ups on the records branch, while the planner may write the same draft or commit; the per-hand lock of task 2.2 does not cover it; put the draft's read, append and write under a lock that the planner's own record commands take too (or have the take-in refuse and wait when the draft changed under it), and plan one test of a take-in against a concurrent `record submit` on the same draft · evidence: `hand.mjs` 506 to 515, `record-cmd.mjs` 591, `follow-up.mjs` 169; plan "Risks and assumptions", third line, marked not checked · touches: meaning (the reviewer said tasks) · why: 2.5: differs (tasks): only the handing session's own commands file a result, so no second writer touches its drafts; a lock on the hand-over keeps two checks from filing twice (task 4.1)
- [corrected] 6. The take-in's output is lost: it holds the findings, an incomplete receipt with the rows to answer and the command to run, the follow-ups filed or not filed, the cost, and for a failure the last words and how to hand again; the watcher runs it where no one reads it, the notice is one line, and `hand wait` on a taken hand prints one line; keep the output in the hand's record and have the pick-up (task 4.3) print it once, in full, to the handing session · evidence: `hand.mjs` 521 to 524 and 456; `govkit/docs/action-command.md` line 42; tasks 3.2, 4.1 to 4.4 · touches: meaning (the reviewer said tasks) · why: 2.6: differs (tasks): the command that files the result is run by the handing session and prints what the take-in prints, in full (task 4.2)
- [corrected] 7. No planned test starts the watcher as a real process: task 3.5 (the hand-over starts it detached, returns at once, and it outlives the command) is the step most likely to fail (inherited output pipes hold the command open; a harness may kill the process group) and is covered only by the live runs on one host; add one real-process case with the stub launcher: the command returns within seconds, the watcher's process is alive after it, the hand is taken when the stub worker ends, and the test leaves no process behind · evidence: Tests section, the watcher line ("in-process calls"); task 3.5; the precedent at `tests/govkit/action-intent.test.mjs` 534 · touches: tasks · why: 2.7: no process of the kit's own is started any more, so there is none to test; the hand-over's return at once, its notice and its timer are tested on the stub (task 2)
- [corrected] 8. The notice can break into a conversation between turns: sent to a session that is idle because it has asked the owner something, it starts a turn, and the planner may carry on and put a second ask before the first is answered; task 7 should have the cards say what a session does when the notice comes while an ask of its own is open (take the result in, do only what does not depend on the answer, put no new ask, repeat the open one), task 9 should count a run of that case, and the item's "never interrupts it" should be read as "never breaks into a turn" · evidence: research entry 30, Question 2 point 3(a); scenario "The handing session is busy"; item "What changes", second bullet; AGENTS.md rule 5 ("a yes is taken only for the decision it answers") · touches: meaning (the reviewer said tasks) · why: 2.8: differs (tasks): the item says a notice does not end or restart a turn and has the scenario for an open ask; the cards say it (task 8.1) and live cases count it (task 10.5)
- [corrected] 9. Task 9 cannot be done as written and does not prove what it is for: (a) the restart of 9.6 interrupts the worker doing the task and the planner that handed it (entry 30 did not try it for that reason), so that run needs a script that runs outside the daemon and records what happened, or the owner, and a task line that says so; (b) no line says what count is a pass (3 of 3?) or what follows a failed run; (c) the live-check standard asks for a cost cap and the plan gives none; (d) the Proof shows only that everything was removed, not the results; (e) the cases of findings 2 and 8 are missing; (f) the sessions under test run the cheapest model, which proves the host's mechanics but not that a planner on the profile in real use acts on the notice, so say that the first real change is that proof or add one run on that profile · evidence: task 9 and its Proof line; `govkit/standards/live-check.md` points 4, 6 and 7; research entry 30 ("this session itself runs under the daemon, so it was not tried") · touches: tasks · why: 2.9: the restart run is a script outside Paseo, written by task 11 and started by the planning session at the owner's time; a case passes when every counted run passes and a failed run is a finding; the runs stop at 15 dollars; the proof is the table of results; the cases of a lost notice, a hung worker and an open ask are counted; runs are made on the profile this repository takes requests in on
- [corrected] 10. Parts affected leaves out two files the tasks change: `govkit/bin/lib/deliver.mjs` (task 5.5) and `govkit/docs/action-command.md` (task 8.2), and `tests/TESTING.md` if finding 11 is settled by a limit; the ratings do not change · evidence: plan "Parts affected" against tasks 5.5 and 8.2 · touches: meaning · why: 2.10: deliver.mjs and action-command.md are in Parts affected
- [corrected] 11. The plan accepts that `tests/govkit/hand-packets.test.mjs` may go over its 60 s budget; the testing guide lists no file over it and the standard leaves that allowance to the owner on a measurement; put the new cases of tasks 2 and 6 in a new file with their own fixtures, and say what the everyday run (about 160 s of 180 s) is expected to become · evidence: Tests section, last line; `tests/TESTING.md` lines 30 to 39; testing standard, "What the owner decides" · touches: tasks · why: 2.11: no new case goes into hand-packets.test.mjs; three new files hold them, and the Tests section says what the everyday run is expected to become and that no budget is raised
- [note] Alternative: the worker's last kit command (`govkit record submit` for a review) triggers the take-in and the notice at once, with the watcher as the net for a worker that stops without it; faster, but a second path to keep right; not recommended unless polling proves slow · evidence: packet, "Result to fill", last paragraph
- [note] Alternative: the watcher waits with `paseo wait <id>` and then judges by the result file, instead of an `inspect` every 5 s for the worker's whole run (about 700 starts of the Paseo command an hour for each hand-over); or a longer interval · evidence: `hand.mjs` 463 to 468; `paseo wait --help`
- [note] The watcher inherits the planner's `PASEO_AGENT_ID` and `PASEO_WORKSPACE_ID`, so its send would be made "as" the session it is sent to, and entry 30 never tried a session's send to itself; task 1.3 or 3.5 should name the environment the send runs in (the same from a session, a terminal and a later command), and the first live run should check it · evidence: research entry 30, Question 2 points 1 and 3; `paseo send --help` (the default differs for an agent and a person)
- [note] Task 3.3 leaves the pause between notices open; it must be long enough for a sent message to show as a running turn (a second send while the first has not yet started a turn would stack), and a minute or more costs nothing · evidence: task 3.3
- [note] `govkit hand --unit planning` while a worker is out leaves the notice addressed to the old planner, which no longer owns the change; refuse it while a worker is out, or re-address the hand-over · evidence: `hand.mjs` `handPlanningOn`; task 2.1
- [note] Task 6.1 closes sessions at the end of a change but does not stop a watcher that is still alive for it; it would run on in a worktree that has been removed · evidence: tasks 3.5 and 6.1
- [note] Printed texts that still say to wait are named only in part: `retryLine` (`hand.mjs` 445), the `Then: govkit hand wait` line (365), the two status lines (556, 560) and `govkit/docs/example-agent-run.md` lines 88 to 89; research entry 32, point 5, has the list · evidence: research entry 32
- [note] The scenario "The handing session cannot be reached" says the result "stays taken in"; with the host down and the watcher gone it is taken in by the next command, which the plan's own decision says; the wording could follow the decision at the next revision · evidence: item, requirement 2, fifth scenario; decision "When no watcher is alive"
- [note] "Research relied on" does not list entry 32, which tasks 5 to 8 tell the worker to read · evidence: plan, "Research relied on" and the Read lines of tasks 5 to 8
- [note] Task 5.2 moves the mechanical check (minutes) into the `delivered` route; a route cut short by a tool's time limit after its commit must be safe to take again, which the Tests line for task 5 could say · evidence: research entry 32, point 1 ("checkFor … minutes"); task 5.2

---

entry: 3
kind: approval
record: plan-ledger
plan: session-orchestration
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Appprve
base: b32e5d2cf
summary: The Meaning is rewritten after the plan review and on the owner's direction: Paseo's finish notice tells the handing session, a timed check by that session is the net, its own command files the result, the expected time comes from recorded times, and no watcher is built
approved: revised meaning
re-check: fresh reviewer: more than half of the Meaning is replaced, so the plan is new and its review is a first review
checked: 2026-12-08T03:34:21.546Z
recorded: 2026-12-08T03:37:16.740Z

## Approved
The Meaning part of plans/session-orchestration/plan.md as checked (fingerprint d470669bd9f4).
## Shown to the owner
### How it will be built

- A session that hands work to a worker no longer waits for it: it tells you the worker's name and how long it should take, and ends its turn, so you can talk to it.
- The normal way back is Paseo's own finish notice. The kit starts the worker with the notice switched on; when the worker finishes, errors or is stopped, Paseo tells the handing session within about two seconds, with the worker's last reply. Nothing is asked of the worker. The handing session then runs one command, which files the result, closes the worker's session and prints what the worker found.
- If no result has been filed when the expected time has passed, Paseo's own timer wakes the handing session, and it checks the worker with the same command. A finished result is filed, a worker that stopped without one is recorded as failed, and for one still running the session sees how long it has run and its last lines, and says when to check again or stops it. The command always sets the next check itself; after six checks it offers only to stop the worker or to tell you.
- The expected time comes from evidence: the kit records how long each worker really took, and how its result came back, and uses those times; until five of a kind are recorded it uses starting figures measured on this change (research 10 minutes, a review 20).
- No program of the kit's own runs in between, and nothing depends on the worker remembering a last step. The filing is done by the command the handing session runs; the waking is Paseo's.
- A session cannot record the end of a step while a worker it handed for that step is out.
- Recording that a plan is written starts its fresh reviewer, and recording a delivery starts its fresh reviewer when one is due. Tasks are still handed by the planner's own command.
- At acceptance or withdrawal every worker session of the change is closed and its timers removed. A failed worker's session stays open until then or until the work is handed again.
- The kit reaches a host through one named set of operations. A host that has no finish notice or no timer keeps working as today, and a test that every adapter must pass is added. No new adapter is built.
- Before you are asked to accept: counted live runs on this host of a worker that finishes, one that crashes, one whose notice is lost, one that hangs, a planner that is busy, one with a question to you open, one that is closed, and Paseo restarted. The two steps that depend on a model (a planner acting on the notice, and on the timer) are run ten times each, the others three; every counted run must pass, and the runs stop at 15 dollars.
- Left out: where sessions sit and what main sessions are called, scratch runs, and the ask for simple work. They are the three other items you approved, and each is planned after this one is delivered.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Hand-over | `govkit hand <name> --unit …` | Returns at once with the worker's name and its expected time; `--wait` stays for a host without the notice or the timer and for anyone who asks for it |
| Expected time | the hand-over | The time by which three of four recorded workers of that kind were back, once five are recorded; before that a starting figure (research 10 minutes, a plan review 20, a delivery review 20, tasks 20); or the minutes given with the hand-over. The output says which it is |
| The notice | Paseo, asked for when the worker is started | The worker is started through the service Paseo's own agent tools use, with the handing session named as the one to tell. When the worker finishes, errors or is stopped, Paseo puts a notice with the worker's last reply into the handing session, which starts a turn when it is idle and is read within a running turn. The worker shows under its planner in Paseo's lists |
| The check | any kit command for the change by the handing session, and `govkit status` | For each worker of the change: a result that is in form from a worker that has stopped is filed, the worker's session closed, and what it found printed in full; a worker that stopped without a result is recorded as failed with its last words; a worker still running is shown with its time against the expected time and its last lines. It decides by the worker's state and its result file, never by the notice's text |
| The timer | a timed wake-up Paseo keeps for the handing session (its heartbeat) | Set at the hand-over to fire at the expected time and then every ten minutes, six times at most; its prompt names the same one command; removed when the result is filed or the worker stopped; ends by itself when the session is closed; a firing that meets a running turn is dropped, which is why it repeats |
| Check again, or stop | the handing session, after a check that found the worker running | Nothing needs doing: the next check is set. `govkit hand again <id> --minutes <n>` moves it (it still repeats); `govkit hand stop <id>` interrupts the worker, records the hand-over as failed and leaves its session open. After the sixth check the command prints only these two choices: stop, or tell the owner |
| Moving on too early | every route except `blocked`, `findings` and `withdrawn` | Refused while a worker handed for that action is out, naming the worker |
| How it came back | the route that commits a filed result | Records the worker's kind, its minutes from start to its end, and whether the result was filed after the notice, at a timed check, or by a later command, so later hand-overs can use the time and a failing notice shows |
| Routes | `plan written`, `delivered` | Start the fresh reviewer when one is due, and print the worker's name; held work still has its plan reviewed, as today |
| Closing | a filed result; the end of a change | The worker's session is archived (log kept, can be revived); a failed one is kept until the work is handed again or the change ends |
| Host | the launcher | Operations: start, start with a finish notice, state, last words, usage, name, workspace, close, stop, timed wake-up, own session. Each adapter lists the ones it has; plain `pi` has no notice, no close, no stop, no timed wake-up, no name and no workspace |

### Simpler alternatives considered

- The worker's last command sends its planner a message (this plan's earlier draft). It works, but it depends on the worker remembering a last step, and says nothing when a worker crashes; Paseo's notice needs nothing from the worker and reports a crash as fast as a finish.
- A waiter kept alive by the operating system, one per worker. Tried live: it reacts in under a second and runs with no model, but it is lost at a reboot unless a permanent service is installed on the host, and it works on Linux only.
- A watcher program of the kit's own (the plan as first approved), or a cheap session started by Paseo's schedule at each check. The first must stay alive for as long as a worker runs, and the plan review found five holes in it; the second fires only on the minute, leaves a workspace and a closed session behind each time, and loses a firing across a restart.

### Risks and assumptions

- Assumes: a plain program can start a Paseo session with the finish notice through the local service, and the notice reaches the handing session within seconds when the worker finishes, errors or is stopped (checked: live trials, research report on Paseo's finish notice)
- Assumes: the notice put into a running turn does not end or restart that turn (checked: one live trial, research report on Paseo's finish notice)
- Assumes: Paseo's heartbeat starts a turn in an idle session, is dropped by a running turn, ends when the session is closed, and can be removed by a command of that session (checked: live trials, the research report on Paseo's heartbeat)
- Assumes: the notice and the heartbeat are restored after a restart of Paseo; both are read from Paseo's source, and it is the one live run of task 11 (not checked)
- Assumes: an archived session keeps its log and can be revived (checked: live trials, research entry 30)
- Risk: the service the notice is asked through is not Paseo's command line, and an update of Paseo changes it → the launcher falls back to `paseo run` and says so, the timed check still brings every result back, the contract test names the call, and the record of how each result came back shows the notice failing.
- Risk: the owner sets a password on Paseo and the service refuses the kit → the same fall-back; the kit says what it was refused.
- Risk: a notice is lost (a closed planner gets none; a restart at the wrong moment) → the timed check at the expected time, and every kit command for the change, file the result.
- Risk: every check lands in a running turn and is dropped → six firings ten minutes apart, and any kit command the session runs for the change checks the workers first.
- Risk: a check costs a turn of the planner each time while a worker is merely slow → at most six, the first not before the expected time, and the times recorded correct the expected time.
- Risk: the first expected times are wrong, since they rest on ten hand-overs of one change → they are starting figures, replaced after five recorded workers of a kind, and the output says which it used.
- Risk: a notice arrives while you are talking to the planner and distracts it from your question → the cards say what it then does (finish what it was doing, file the result, ask nothing new); ten live runs count it.
- Risk: a notice or a check starts a turn in a planner you have left for the day, and it carries on with work you did not expect → it carries on only to the next stop the rules already name, and held work is not built.
- Risk: a session is closed while someone still needs it → only a worker whose result was filed is closed, and closing is undone by sending it a message.
- Risk: the live runs leave sessions, timers or a project behind on this host → each run removes what it made, and the evidence lists what was made and shows it gone.
- Risk: a route that starts a reviewer fails to start it → the route's record is already committed, the failure is printed with the command to run by hand, as today.

### The ratings

- Risk: middle: Reverting undoes it and a broken hand-over shows at the first use or in the live runs; no check or guard is weakened; but every hand-over of every change rides on it, and a result taken in wrongly or a session closed too early would cost a worker's work
- Openness: high: The owner brought an open problem: the return could be made by a watcher, by the worker, or by the host's own notice, and each part had several workable answers
- Reach: high: It changes the launcher and the hand-over that every action of every change uses, two routes, completion, four cards and a rule

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

1. Starting, messaging, interrupting and closing throwaway sessions in Paseo on this host, and removing the throwaway workspace and project they make, for the live runs of tasks 10 and 11: Paseo is outside the change's branch, and the runs are the proof you asked for. Only sessions the runs made are touched, each labelled for this change; all are on the cheapest model except one run on the profile this repository takes requests in on. The runs stop at 15 dollars in all.
2. Restarting Paseo's daemon once on this host, for the live run "Paseo restarted": it interrupts every session running on the host at that moment, this one included, so it is done by a script that runs outside Paseo and writes down what happened, started only at a time you name, or by you.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
revised meaning; changed since the last approval: Executive summary, Parts affected, Actions that need a yes, What changes where, Simpler alternatives considered, Decisions, Risks and assumptions, How each scenario is shown, Not included, Research relied on
## Follow-ups read
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
