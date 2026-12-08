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

---

entry: 4
kind: plan-review
record: plan-ledger
plan: session-orchestration
action: plan-review
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: f5463491f
summary: The design (Paseo's finish notice, a timed check as the net, the handing session's own command files) is the right one and no better way was found, but as written it is not yet "impossible to miss": the six wake-ups can all be spent while a worker is still out, a session that takes a change over cannot file, the worker becomes a subagent where the kit detaches today, three routes may leave a worker out with no end, and the live runs test the cheapest model rather than a real planner; 9 open findings.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
The packet whole at f5463491f: the purpose `sessions`, the item sessions-run-themselves, research entry 30, the plan (Meaning and tasks 1 to 11), the rules and the two standards. Beyond it: research entries 39 (heartbeat) and 40 (finish notice) whole and the headers of 28 to 32 on the records branch; the plan's ledger (the earlier review, entry 2, and how its findings were settled); `govkit/bin/lib/hand.mjs` (`handRun`, `handPlanningOn`, `handWait`, `status`), `launch.mjs` (`startWorker`, `renameSession`), `action.mjs` (`planNeedsFresh`, `checkIndependent`, `usageTrailers`, `autoStart`, the head of `routeRun`), `measure.mjs` and `usage.mjs` (where trailers are read), the verb dispatch of `govkit.mjs`; `govkit/docs/hand-over.md` (lines 46 to 56), `govkit/rules/always.md` and `ratings.md`, `govkit/standards/live-check.md`, `tests/TESTING.md`; the comparison at `/tmp/rev7/cmp/report.md` (context only). Looked up: `paseo --version` (0.20.1), `paseo heartbeat create --help`, `paseo run --help`, and the published `@getpaseo/cli` 0.20.2 (released 2026-12-08; its command line still has no finish-notice option). No test was run.

## Do the tasks carry the whole meaning and nothing more?
Each of the 24 scenarios has a task: the hand-over that does not hold (tasks 2, 5, 8), the return (2, 3, 4, 8, 10, 11), the routes (5, 6), closing (4, 7), the host's operations (1, 7). Every file a task changes is in Parts affected or in a listed folder (`govkit/cards/`, `tests/govkit/`); the files and functions named exist at this commit (checked: `handRun`, `handWait`, `status`, `handPlanningOn`, `retryLine`, `startWorker`, `planNeedsFresh`, `autoStart`, `usageTrailers`, `removeChange`, the `PASEO_AGENT_ID` reads at `action.mjs` 296, 455, 645, 1204, 1334 and `hand.mjs` 345, 389). The capability file `capabilities/sessions.md` is written by completion from the item, so no task needs it. Proofs: each of tasks 1 to 7 is one or two test files or a name pattern, the right size; tasks 8 and 9 are a card check and greps, which show presence only and are left to the delivery review's reading, acceptable. Where and Profile lines are right (6 cheap, 8 and 9 strong, 10 and 11 a planner).

What does not hold:
- The tasks set six wake-ups once and never set another, while the Meaning says the check always sets the next one; and checks are counted by commands, not by wake-ups. See finding 1.
- Task 4.5 decides who may file by the session's id; it gives the wrong answer for a session that took the change over and for a command run outside any session. See finding 3.
- Task 5.4 lets `blocked`, `findings` and `withdrawn` pass with a worker out and no task says what then becomes of the worker, its timers and its result. See finding 4.
- Task 4.4 records how a result came back by comparing clock times, not by what happened. See finding 6.
- No task puts the instruction "on the host's notice, run this command" where a session always has it. See finding 7.
- Tasks 10 and 11: see findings 8 and 9.
- A cheap executor can do tasks 1, 6 and 7 as written. Tasks 2 to 5 leave to the executor the choices named in findings 1, 3, 4 and 6 and in the notes.

## Are the Tests and Documentation sections sound?
Tests: every line names the behaviour, the risk, the apparatus and the task; all are in-process on the existing stubs plus a stub of the local service, in three new files, and none goes into `hand-packets.test.mjs` (43 s of 60 s in `tests/TESTING.md`). The everyday run is said to move from about 160 s towards its 180 s target, with a run over the target reported and no budget raised; that follows the standard. The contract test pins the request sent to the service, which is the right guard against an update of Paseo. What is missing: a test of the one property the owner asked for, that while a worker is out and its session can be woken a future wake-up always exists (finding 1); the cases for a worker out when `blocked` or `findings` is taken (finding 4); the cases of finding 3. The real behaviour of sessions is left to the live runs, which is right, but see finding 8 for what they do not show.

Documentation: each line names the file, the reader, the kind and the point, and the wording is left to tasks 8 and 9. Three things to correct: the `hand-over.md` line ends "what a host without send or a timed wake-up does", but send is not an operation of this plan (note); `hand-over.md` lines 50 to 52 say every session the kit starts is detached, which this plan makes untrue and no line names (finding 2); and no document or rule that is always loaded carries what to do on a notice (finding 7).

## Are the stated risks true, and what was left out?
Assumptions, against research 39 and 40: the notice from a plain program through the local service, within 1 to 2 s, on finish, error and interrupt: observed (five sessions). A notice into a running turn does not end it: observed once. The heartbeat starts a turn in an idle session, is dropped in a running turn, ends with an archived session and can be removed by id: observed. Restored after a restart: source only, and it is task 11. Archive keeps the log and a message revives: observed. These hold as stated.

Risks, as stated: the fall-back to `paseo run` when the service changes or refuses is sound, and the timed check then carries every return. "Every check lands in a running turn and is dropped → six firings ten minutes apart, and any kit command" does not limit the damage as claimed: all six can be dropped or spent, after which nothing is set (finding 1). "A check costs a turn of the planner … at most six" is true in count but the cost of one such turn on a real planner was never measured (finding 5). "The service … an update of Paseo changes it": Paseo 0.20.2 was published today; the trials were on 0.20.1 (note).

Left out:
- The worker started with the notice is a subagent of the planner; the kit detaches every worker today because a subagent was hidden in the GUI (finding 2).
- A session that takes a change over from a lost planner (always-on rule 6) is "another session" to task 4.5 and can never file (finding 3).
- A worker left out when the action ends by `blocked` or `findings` (finding 4).
- The notice is dropped by Paseo when the worker itself messaged its planner first (research 40, source); the timed check covers it (note).

Research against the repository: entries 30 and 32 cover the surfaces the tasks touch; I found none missing in the code. Two things in the repository that the plan's research did not weigh: `launch.mjs` line 150 and `hand-over.md` line 50 (the detach, finding 2), and `govkit/rules/always.md` rule 6 (finding 7).

## Can the tasks deliver the meaning and serve the purposes?
Largely yes. The layering is sound and is what makes the return hard to miss: the notice wakes the session; the timer wakes it again with a prompt the kit wrote; any kit command for the change files first; and no route passes while a worker is out, so a message alone can never move the work on. Filing by the handing session's own command keeps one writer on its drafts, which settles findings 5 and 6 of the earlier review. The route-started reviewer fits the code: `autoStart` already lets a hand start the review action, and the review is handed at the commit the route made, so "the branch moved" cannot fail it.

Against the owner's words ("mechanical … impossible to miss or break and requiring no reasoning"): the filing is mechanical; the waking is the host's; what is left to a model is one step, running one command when told. That is as little as this host allows (research 40: the notice can only deliver text). But four states remain in which a result or a hung worker waits for ever with nothing set to wake anyone, and they are reachable without anything breaking: findings 1, 3 and 4. Until they are closed the plan does not deliver "A next check is always set" or the scenario "The handing session cannot be reached".

Requirements of other capabilities: `execution` (a worker returns its result and commits nothing) stays true, since the worker files nothing. `review` and `owner-approvals` hold: held work is still reviewed and not built. Nothing in `capabilities/` requires a wait. The always-on rule 6 ("every worker returns to the planning session", "a new session takes over from the records") stays true only with finding 3 settled.

## Is the research enough to judge the approach?
Enough to choose the approach: the three ways to learn that a worker ended were each tried live, side by side, with timings, and the choice follows from the table in research 40. It rests on observed trials on Paseo 0.20.1 with pi sessions on the cheapest model, and on Paseo's source for everything about a restart.

Not enough for three things the Meaning states, each a question to answer first:
- How does a worker that is the planner's subagent show to the owner in the app, and can a worker be created or made detached and still give the notice? The item promises "a worker shows under the planner"; the kit's own code says a subagent is hidden in the GUI; research 28 asked whether the notice survives `paseo agent detach` and research 30 and 40 both left it untried (finding 2).
- What does one wake-up turn of a real planner cost? Research 39 measured a session of 12,000 tokens on the cheapest model. The planner of this change has read 26 million cached tokens; a turn that starts after the cache has gone cold re-reads its whole conversation. The project's own session logs can answer it without a new run (finding 5).
- The heartbeat was tried as "every minute"; the plan uses six single firings at clock times. A daily cron line with one run that is missed (daemon down) moves to the next day, and a dropped firing uses the run (research 39). Small, and the first live run will show it (note).

## Is there a better way the plan did not list?
I found none that is better as a whole, and say why for each I weighed:
- A waiter kept by the operating system that runs the check with no model (listed, rejected): it is the only way with no model step at all, but it puts a second writer on the planner's drafts, is Linux only and needs an installed service to survive a reboot. The plan is right to reject it.
- The planner's harness runs the command itself when the notice arrives (a pi extension on the notice): no model step, but it is one harness only and is the old kit's design, which lost a delivery. Not recommended (note).
- Putting the command into words the kit controls inside the notice: the notice carries the worker's title and its last reply. A worker told to end with "Run: govkit next <name>" would make the notice self-explaining; it depends on the worker and is only an addition. The always-on line of finding 7 does the same without depending on anyone (note).
- A finish-notice option on Paseo's command line would remove the call to an internal service. 0.20.2 does not have one (checked today). Worth asking upstream; offered below as a follow-up.
- Within the plan's own design, a simpler and safer timer: the check command re-arms one wake-up each time it runs and finds the worker out, instead of six set once. It is what the Decision already says, and it closes finding 1.

What would make the approach fail: an update of Paseo that changes the service and the heartbeat together; a planner model that ignores both the notice and a wake-up prompt (the runs measure this, but see finding 8 on which model); and the stall states of findings 1, 3 and 4.

## Is the plan's level right?
- **Risk: middle. Agreed.** Undone by a revert: yes. Noticed at once: a broken hand-over yes; a return that silently never comes is the exception, and the record of how each result came back is the standing check for it (once finding 6 makes it truthful). Much rides on it: every hand-over. No guard is removed; the blocking wait is replaced by a refusal of the route, which is stronger. Neither floor for high applies: other projects get this only by a release and an update, each on the owner's word, and the one action that reaches other projects' sessions (the daemon restart) is named for the owner's yes at a time they choose. It is close to the line, and I would not go lower.
- **Openness: high. Agreed.** Three families of answer for the return and several for the timer, the filing and the limit; the plan changed family between its two reviews.
- **Reach: high. Agreed.** The launcher, the hand-over, every verb that takes a change's name, two routes, completion, four cards and a rule; with `always.md` (finding 7) it is no lower.
- The route (a fresh review at the level challenge, build, delivery review, the owner's acceptance) follows and is right.

## What could be improved
- Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools · why: the call is not part of Paseo's command line, is open only while no daemon password is set, and may change with any update (0.20.2 came out on the day of this review) · seen: research entry 40 section 1; plan decision "How the kit asks for the notice" · for: sessions
- The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does · why: the reviewer has to notice by hand that the model under test is not the model in use · seen: `govkit/standards/live-check.md` point 6 against task 10.1 of plan session-orchestration · for: review

## Findings
- [corrected] 1. A next check is not always set, and the limit counts the wrong thing. Task 2.5 sets six wake-ups once; task 4.3 "leaves the wake-ups set" and sets none. A firing that meets a running turn is dropped and still used up, and one missed while the daemon is down is not made up (research 39). So with a hung worker (no notice ever comes) or a lost notice, and a planner that is in turns with the owner for the hour after the expected time, all six are spent, the planner goes idle, and nothing will ever wake it: the silent stall the item exists to end. In the other direction task 4.3 counts a check each time any kit command runs after the expected time, so a planner that runs six commands in five minutes is told "stop the worker or tell the owner" for a worker five minutes late, and `hand again` is then refused, which leaves only throwing a slow worker's result away, the thing the Decision "A worker that is still running at a check" rejects. Make it one rule: whenever the check finds a worker out, it makes sure a wake-up lies ahead (re-arming if none is pending); the limit is counted in wake-ups that were delivered or in time past the expected time, not in commands; and say what the session can still do when the owner answers "wait longer". Add the test of the invariant: for every sequence of delivered, dropped and missed firings, while the hand-over is out and its session open, a wake-up is pending · evidence: plan table rows "The timer" and "Check again, or stop", Decision "What wakes the handing session", tasks 2.5, 3.2, 4.3; research 39 point 1 ("dropped … still counts toward --max-runs"); item scenario "The session does not say when to check again" · touches: meaning · why: 4.1: whenever a check finds a worker out and no wake-up ahead it sets one (task 4.3); the end of waiting is an hour past the first check, counted in time, and hand again is never refused (task 3.2); the item's scenarios say it
- [corrected] 2. The worker started with the notice is a subagent of the handing session, and the kit detaches every worker today for a stated reason. `launch.mjs` line 150: "Started from inside a session it is that session's subagent, hidden in the GUI: detach it so it stands on its own"; `hand-over.md` lines 50 to 52 says the same as policy. The plan keeps the worker a child ("The worker shows under its planner in Paseo's lists") on what the command line showed; no report says how a child shows in the app the owner uses, where the owner is told to look at a failed worker's session. Research 28 asked whether the notice survives `paseo agent detach`; entries 30 and 40 left it untried, though the source read in entry 30 says a child "created detached" can still be subscribed. Answer first, live: does a worker created detached, or detached after its start, still give the notice; how does a child show in the app; and does `paseo stop` or a delete of the planner touch its children. Then either keep the detach, or change the policy line in `hand-over.md` knowingly and name it in task 9.1 and in the test that pins the detach · evidence: `govkit/bin/lib/launch.mjs` 149 to 151; `govkit/docs/hand-over.md` 50 to 52; research 30 Q2 point 7 and "Not checked"; research 40 section 1 (b); item "You will see", third bullet · touches: meaning · why: 4.2: the owner decided: "Children are fine .", "Because I never have to interact w them"; research showed a detached worker gives no notice, how a child shows in the app and what stopping, closing or deleting a planner does to it; the Decision "A worker is its planner's child" says it, the policy line of hand-over.md is changed in task 9.1 and the tests that pin the detach in task 2.8
- [corrected] 3. Who may file is decided by the session's id (task 4.5), and that is wrong in both directions. (a) A session that takes the change over after the planner is lost, which always-on rule 6 provides for, is "another session": its commands show the state and write nothing, so the result can never be filed, against the scenario "The handing session cannot be reached … the next kit command for that change files the result". (b) A command run outside any session (the owner's terminal, `govkit status`) is one where "the launcher cannot say", so it files: into the planner's drafts while the planner may be writing them, and it prints what the worker found to the terminal, not to the planner, whose own next command then finds it filed and prints nothing. That is findings 5 and 6 of the earlier review again, and it contradicts the Decision "Who files the result" ("only the handing session's own commands file"). Say who owns an out hand-over when its session is closed or gone (the host can tell that), let only the owner file, and keep what the filing printed in the hand-over's record so that the owning session's first command prints it once · evidence: task 4.5, 4.2, 4.6; `govkit/rules/always.md` rule 6; item scenario "The handing session cannot be reached"; ledger entry 2 findings 5 and 6 · touches: meaning · why: 4.3: the Decision "Who owns a hand-over that is out": the session that made it, or the session that takes the change over when that one is closed or gone; a command from outside any session or from another session shows the state and files nothing (task 4.5); since only the owner files, the filing prints to it and nothing has to be kept for later
- [corrected] 4. `blocked`, `findings` and `withdrawn` pass while a worker is out, and nothing says what becomes of it. After `blocked` or `findings` the action has ended and its drafts are committed, so the worker's result can no longer be taken in (`handWait` refuses "no longer started"), yet the worker runs on, its six wake-ups keep starting turns in the planner, and every later command meets a hand-over it can neither file nor finish. The item's scenario "The session would move on while its worker is out" has no exception at all, so the plan and the item disagree. Either refuse these routes too until the worker is stopped (`govkit hand stop`), or have them stop the worker, record the hand-over as failed and remove its wake-ups, and say so in the scenario; add the test · evidence: plan row "Moving on too early", task 5.4, Tests line for task 5; `hand.mjs` `handWait` ("is no longer started"); item requirement 1, third scenario · touches: meaning (the reviewer said wanted items) · why: 4.4: the three routes stop the worker first, record the hand-over as failed and remove its wake-ups (task 5.4); the item has the scenario "A step is given up while its worker is out"
- [corrected] 5. One number does two jobs and the cost of a check was not measured. The expected time is what the owner is told (it should be the typical time) and also when the first paid check fires. Set at "three of four were back", it sends one healthy worker in four a wake-up, by design. Each wake-up is a turn of the planner on its whole conversation; research 39 priced it on a 12,000-token session of the cheapest model ("$0.00"), not on a planner like this change's. Answer first from the project's own session logs what a turn costs a real planner after ten or twenty idle minutes; then say whether the first check should sit later than the time the owner is told (for example the longest recorded time of the kind, or a margin over it) and whether ten minutes six times is the right spacing · evidence: Decision "Where the expected time comes from", risk "a check costs a turn of the planner"; research 39 point 1 "Cost of one firing"; `.start.json` of this change (26 million cached tokens read by the planner) · touches: meaning · why: 4.5: research measured a wake-up of a planner of this project (median 26 cents with the cache held, 2.77 dollars after an hour idle); the owner is told the middle of the recorded times and the first check is at twice that, then every ten minutes; the longest recorded time was rejected because one stray worker would push it out for good
- [corrected] 6. The record of how a result came back is inferred from the clock, so it cannot show what it is for. Task 4.4: "after the notice when it was filed before the expected time and the notice was set, at a timed check when the expected time had passed". A notice that arrives a minute after the expected time is recorded as a timed check; a result filed early by a command the planner ran for another reason is recorded as the notice. With finding 5 that mislabels about one return in four, and the plan relies on this record to show the notice failing and as evidence in the live runs (10.7). Record what happened: the timer's prompt can name a form of the command that says it is a timed check, and the rest can be told from whether a wake-up of this hand-over fired before the filing · evidence: task 4.4, 2.1, 10.7; risk "the record of how each result came back shows the notice failing" · touches: tasks · why: 4.6: the timer's prompt names the command in a timed form, and the record is at a timed check when run so, after the notice when the notice was set and the first check had not come due, otherwise by a later command (tasks 2.5, 4.4, 4.6)
- [corrected] 7. Nothing that is always in a session's context says what to do when the notice comes. The timer's prompt is the kit's and names the command; the notice's words are Paseo's ("Agent <id> (<title>) finished." and the worker's last reply) and name none. The plan puts the instruction in four cards (task 8), which a session reads once at the start of an action; a planner whose context has been compacted, or one that handed research before any card step, has only the hand-over's earlier output. The always-loaded place is rule 6 of `govkit/rules/always.md` ("Judge each return when it comes in"), which the plan does not touch. Add one line there (on the host's notice that a worker ended, or a wake-up, run `govkit next <name>` before anything else), with `always.md` and the rendered block of `AGENTS.md` in Parts affected; this is the "requiring no reasoning" the owner asked for, as far as a notice allows · evidence: research 40 section 1 (a) "Text"; plan tasks 8.1 to 8.4, 9.6; `govkit/rules/always.md` rule 6 · touches: meaning · why: 4.7: rule 6 of always.md gains the line (task 8.1), always.md is in Parts affected and the block in AGENTS.md is rendered again (task 9.6)
- [corrected] 8. The live runs do not test the session that will do this in real use, and one real path has no run. (a) The step that depends on a model is the handing session acting on the notice and on a wake-up; task 10.1 puts every session on the cheapest model, with two runs (10.2) and one (10.4) on the intake profile. Ten passes on the cheapest model say little about a planner on the strong profile, and `live-check.md` point 6 asks for the real agent. Workers may stay cheap; run the counted runs of 10.2, the first case of 10.4 and both cases of 10.5 with the handing session on the profile a planner of such work runs on, started through the kit's own action (its card in context, a prompt as the owner would write it), and at least one after the session has done other turns since the hand-over. A small fresh session costs cents on any model, so the 15 dollars hold. (b) No run takes `plan written` in a real session and sees the route-started reviewer come back and the planner go on to its review route, which will be the commonest hand-over of all; add one case. (c) Each run should also show, at the filing, that the hand-over's wake-ups are gone, not only at the clean-up. (d) Say to the owner plainly what ten of ten shows: it cannot show "never fails"; what makes a miss recoverable is the layers, and the standing record of finding 6 is the proof that goes on · evidence: tasks 10.1 to 10.7; `govkit/standards/live-check.md` point 6; Executive summary, tenth bullet · touches: tasks · why: 4.8: the handing session of every counted run is on the profile a planner of such work runs on, started through the kit's own action, one run after other turns (10.1, 10.2); a case takes plan written and sees the reviewer come back and the review's route taken (10.3); each run shows the wake-ups gone at the filing (10.2); the evidence names the Paseo version and each session's model (10.1, 10.8)
- [corrected] 9. Task 11 can fail for a reason that is not under test, and its script runs on the live host unread. (a) The pass is "the result is filed", but a restart may end the worker's sleeping turn, and then the correct outcome is that the handing session is told or woken and the hand-over is recorded as failed; define the pass as "told or woken without a prompt, and the record is true", and have the script say which of the two happened. (b) The script restarts the daemon and removes a project and its sessions, is written by a worker, is proved only by `bash -n`, and is run before any delivery review reads it. Say in 11.2 that the planner reads it whole before the run, that it removes only the ids it recorded making (archiving each session before the project is deleted, research 30 point 6), and that it has a form that does everything but the restart, run once first · evidence: tasks 11.1 to 11.3 and the Proof line; research 30 Q2 point 6 (a project delete orphans running agents) and "Restart" · touches: tasks · why: 4.9: the pass is told or woken without a prompt with a true record, filed or failed, and the script says which; the planner reads the script whole and runs its form without the restart first; it removes only ids it recorded making, archiving before the project is deleted (11.1, 11.2)
- [note] Alternative: the check re-arms a single wake-up each time instead of six set once; it is what the Decision "What wakes the handing session for a check" already says and is the simplest way to settle finding 1 · evidence: Decision text "The check command sets the next one itself" against task 2.5
- [note] Alternative: a harness extension in the planner's session that runs the command when the notice item arrives would remove the last model step, but it is one harness only and is the old kit's design that lost a delivery; not recommended · evidence: research 30 Question 3
- [note] Alternative: a finish-notice option on Paseo's own command line would replace the call to the internal service; 0.20.2 has none; offered as a follow-up above · evidence: published `@getpaseo/cli` 0.20.2, searched for a notify option
- [note] Paseo 0.20.2 was published on 2026-12-08; all trials were on 0.20.1. The live runs should say which version they ran on, and the service call should be tried on the version the host will keep · evidence: `npm view @getpaseo/cli version`; `paseo --version`
- [note] Task 2's Read line names `govkit/bin/lib/measure.mjs` for "how commit trailers of past changes are read"; that file reads session logs, and the trailers are read in `usage.mjs` (`usageOfTarget`, line 41) · evidence: both files
- [note] The minutes recorded for a worker (task 2.1) must be taken from the host's time of the worker's end, not from the time of filing: `hand.json` writes `ended` at take-in, and a result filed hours later by a later command would spoil the expected times. Stopped and failed workers are not recorded, so the figure leans low; say so in `hand-over.md` · evidence: `hand.mjs` `handWait` (`ended: new Date()`); task 2.1, 2.2
- [note] A route that starts the reviewer also starts the review action for the planner through `autoStart`, whose line says "this session started it before … its card is as printed earlier"; that is untrue here, and the planner has never been shown the review card. The route's output should say what the session does when the review is back (the routes of the review action and how to see its card) · evidence: `action.mjs` `autoStart`; `hand.mjs` 274; tasks 5.1, 8.3
- [note] Task 4.6 prints the check's lines before the verb's output; for `govkit start` the first line of the card says how long it is and agents are told to read from it; keep that line findable, and keep the check silent when no worker is out · evidence: `AGENTS.md` "A card is read whole"; task 4.6
- [note] A hand-over made on Paseo from outside any session (a terminal) has no session to tell or wake; task 2.5 covers only "a host with neither the notice nor the timer". Say that this case prints the wait command too, and the same for a route taken there · evidence: tasks 2.4, 2.5, 5.1; research 40 ("Outside any session … no subscription")
- [note] The six wake-ups are single firings at clock times; the heartbeat takes five-field cron, a missed slot of a daily line moves to the next day, and a dropped firing uses the run. Give each an expiry so that none fires a day late, and name the time zone · evidence: research 39 point 1; `paseo heartbeat create --help` (`--timezone`, `--expires-in`)
- [note] Paseo drops the notice when the worker itself messaged its planner first (research 40, from source), and a worker that stops for a permission gives a "needs permission" notice while still counted as running; both end at the timed check, and the cards could say so · evidence: research 40 section 1 (a)
- [note] A session with a question to the owner open is woken by each remaining wake-up and repeats its question each time, up to six times; the owner will see the question again and again while a worker is slow · evidence: plan table "The timer"; scenario "An ask is open"
- [note] The Documentation line for `hand-over.md` ends "what a host without send or a timed wake-up does"; send is listed under Not included, and the operation meant is the finish notice · evidence: Documentation section, first line; Not included, seventh bullet
- [note] `AGENTS.md` line 266 lists the commands (`hand` and `hand wait`); task 9.6 could add the two new forms there · evidence: `AGENTS.md` "What is where"

---

entry: 5
kind: approval
record: plan-ledger
plan: session-orchestration
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Yes
base: 8670f5417
summary: The Meaning is corrected for the nine findings of the second plan review: a next check always lies ahead and waiting ends by time, the first check is at twice the time the owner is told, workers stay their planner's children, only the owning session files and a session can take a hand-over over, a step given up stops its worker, the always-on rules say what to do on the notice, and the live runs use a real planner
approved: revised meaning
re-check: in context: findings 1 to 9 of the plan review of 2026-12-08 (4.1 to 4.9); under half of the Meaning is replaced and the corrections stay within what the findings asked
checked: 2026-12-08T04:05:28.617Z
recorded: 2026-12-08T04:05:35.621Z

## Approved
The Meaning part of plans/session-orchestration/plan.md as checked (fingerprint 65662d6cd2dc).
## Shown to the owner
### How it will be built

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
- Before you are asked to accept: counted live runs on this host of a worker that finishes, one that crashes, one whose notice is lost, one that hangs, a planner that is busy, one with a question to you open, one that is closed, a plan recorded whose reviewer comes back by itself, and Paseo restarted. The handing session in every counted run is on the profile a planner of such work runs on, started through the kit's own action; the two steps that depend on a model (a planner acting on the notice, and on the timer) are run ten times each, the others three or one; every counted run must pass, and the runs stop at 15 dollars.
- Left out: where sessions sit and what main sessions are called, scratch runs, and the ask for simple work. They are the three other items you approved, and each is planned after this one is delivered.

### What changes where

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

### Simpler alternatives considered

- The worker's last command sends its planner a message (this plan's earlier draft). It works, but it depends on the worker remembering a last step, and says nothing when a worker crashes; Paseo's notice needs nothing from the worker and reports a crash as fast as a finish.
- A waiter kept alive by the operating system, one per worker. Tried live: it reacts in under a second and runs with no model, but it is lost at a reboot unless a permanent service is installed on the host, and it works on Linux only.
- A watcher program of the kit's own (the plan as first approved), or a cheap session started by Paseo's schedule at each check. The first must stay alive for as long as a worker runs, and the plan review found five holes in it; the second fires only on the minute, leaves a workspace and a closed session behind each time, and loses a firing across a restart.

### Risks and assumptions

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

### The ratings

- Risk: middle: Reverting undoes it and a broken hand-over shows at the first use or in the live runs; no check or guard is weakened; but every hand-over of every change rides on it, and a result taken in wrongly or a session closed too early would cost a worker's work
- Openness: high: The owner brought an open problem: the return could be made by a watcher, by the worker, or by the host's own notice, and each part had several workable answers
- Reach: high: It changes the launcher and the hand-over that every action of every change uses, two routes, completion, four cards and a rule

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

1. Starting, messaging, interrupting and closing throwaway sessions in Paseo on this host, and removing the throwaway workspace and project they make, for the live runs of tasks 10 and 11: Paseo is outside the change's branch, and the runs are the proof you asked for. Only sessions the runs made are touched, each labelled for this change; the workers are on the cheapest model, and the handing session of each counted run is a small fresh session on the profile a planner runs on. The runs stop at 15 dollars in all.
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
revised meaning; changed since the last approval: Executive summary, Parts affected, Actions that need a yes, What changes where, Decisions, Risks and assumptions, How each scenario is shown, Research relied on. Caused by findings 1 to 9 of the plan review of 2026-12-08 (the entry with route findings after the approval "Appprve"); finding 2 was decided by the owner ("Children are fine .").

## Follow-ups read
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)

---

entry: 6
kind: plan-review
record: plan-ledger
plan: session-orchestration
action: plan-review
route: passed
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 8bde219f4
summary: Re-check in the planner's context of the corrections for findings 1 to 9: each finding's correction is in the Meaning, the item and a task; no open finding, three notes for the executor
reviewer: same context · claude-fable-5-2
level: challenge
meaning-unchanged: yes


## What was corrected
- Finding 1 (a next check not always set; the limit counted commands): the check sets a wake-up whenever a worker is out and none lies ahead; waiting ends an hour past the first check; `hand again` is never refused (rows "The timer" and "Check again, or stop", Decisions "What wakes the handing session for a check" and "A worker that is still running at a check", tasks 2.5, 3.2, 4.3, item scenarios).
- Finding 2 (the worker is a child, which the kit avoids): decided by the owner ("Children are fine .", "Because I never have to interact w them") after research; Decision "A worker is its planner's child", tasks 1.3, 2.8, the policy line of `hand-over.md` in the Documentation section, two risk lines.
- Finding 3 (who may file): Decision "Who owns a hand-over that is out", row "Who files", task 4.5, two item scenarios.
- Finding 4 (three routes passed while a worker is out): they stop the worker first; row "Moving on too early", the Decision, task 5.4, item scenario "A step is given up while its worker is out".
- Finding 5 (one number, two jobs; cost not measured): research measured the cost; the owner is told the middle time and the first check is at twice it; the Decision, the rows, tasks 2.2 and 2.5.
- Finding 6 (how it came back was inferred from the clock): the timed form of the command and the rule of task 4.4.
- Finding 7 (nothing always loaded says what to do on the notice): rule 6 of `always.md`, tasks 8.1 and 9.6, Parts affected.
- Finding 8 (the live runs did not test the real session): tasks 10.1 to 10.8.
- Finding 9 (the restart run): tasks 11.1 and 11.2.
- The notes of that review: the Read line of task 2, the minutes taken from the host's end time, what a route's output says after it starts a reviewer, where the check prints, a hand-over from outside any session, the expiry and time zone of a wake-up, the two cases without a notice, the repeated question, the Documentation line, the command list in `AGENTS.md`, the Paseo version.

## Checked against
The nine finding lines and the notes of the plan review entry of 2026-12-08, read one by one against the plan at 231658882: the Executive summary, Parts affected, the table "What changes where", the Decisions, the risks, the scenario table, and tasks 1 to 11 with the Tests and Documentation sections; and against the item's scenarios on the records branch at d96d2431a. Each scenario of the item has a row in the table and a test or a live case. The plan was also searched for what the corrections replaced (a count of six checks, "three of four", a check "at the expected time", a message sent by a worker): none is left outside the rejected alternatives.

## Findings
- [note] A wake-up "first at twice the expected time and then every ten minutes" is not one five-field cron line when the first time is not on a ten-minute mark; task 1.6 should take a first time and an interval and may need two wake-ups or rounding to the minute grid, and its test should pin what it does · evidence: tasks 1.6, 2.5; research entry 39 (cron form, minutes)
- [note] Task 2 has nine steps; the worker may take 2.1 and 2.2 (the record of times and the expected minutes) before the rest · evidence: the check's note on task 2
- [note] A hand-over made before `govkit open` starts its worker in the planner's own workspace, where closing the planner closes the worker; after `open` they differ. The live case 10.7 covers only the second; the first is the risk line and is found by the next kit command · evidence: research report on a worker as its planner's child (1a, 1c); task 10.7


---

entry: 7
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 60e66c76c
summary: Host operations as one contract in launch.mjs: start with the finish notice, state, last words, session close/stop, timed wake-ups; CLI host reports what it cannot do.
task: 1
outcome: done
worker: tasks-20261208040616 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/launch.mjs`: added `OPERATIONS` and `operationsOf` (the contract per adapter, with the reason where an operation is missing); `startWorker` takes `notify` and `env` and, from inside a session, creates the worker through the local Paseo service (`createWithNotice`, address read from `<PASEO_HOME or ~/.paseo>/config.json`) with `notifyOnFinish`, returning `notice:true` and not detaching; if the service refuses it falls back to the plain start with `notice:false` and `noticeWhy`; an uncertain failure (timeout, 5xx, unreadable) throws so nothing is started twice; a bare environment names no Paseo folder, so no real daemon is called. Added `ownSession`, `sessionOpen`, `closeSession`, `stopSession`, `wakeTimes`, `cronAt`, `setWakeup` (one one-shot heartbeat per time, made as the session, with time zone, max-runs 1 and expiry), `removeWakeup`, `workerTimes`. CLI adapter offers start, state and last words only; the rest answer `{ok:false, cannot:true, why}`.
- `tests/govkit/launch.test.mjs` extended; new `tests/govkit/launch-contract.test.mjs` (stub HTTP service in a child process; contract over every adapter and operation; the request pinned).

## Proof observed
`node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs`: 34 tests, 34 pass, 0 fail. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 60e66c76c
summary: A hand-over without --wait returns at once: finish notice, timed wake-ups at 2x expected time then every ten minutes, expected time with its source, fallback prints the wait command and why.
task: 2
outcome: done
worker: tasks-20261208040616 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs`: `handRun` takes `wait` and `minutes`; from a session on a host with the notice it starts the worker with the notice and does not detach it; sets 7 one-shot wake-ups (first at twice the expected time, then every ten minutes for an hour) naming `govkit next <name> --timed`; records session, notice, expected, and wake-up ids/first time/time zone in `hand.json`; prints name, expected time and its source, notice, first check (clock time and zone) and that the session can end its turn. Without a session or a host that can notice/wake it prints `waiting: <why>` and `Then: govkit hand wait <id>`. New `expectedMinutes` (given, else the middle of five or more recorded results of the kind, else starting figure) and `STARTING_MINUTES`. Take-in records `minutes` (from the host's session create/update times, not filing time) and `came`.
- `govkit/bin/lib/usage.mjs`: `resultLine`, `parseResult`, `workerResultsIn`; `govkit/bin/lib/action.mjs`: route writes `Govkit-Worker-Result: kind=…;minutes=…;came=…` for a returned hand; `launch.mjs` `workerTimes`.
- `govkit/bin/govkit.mjs`: `hand` takes `--minutes <n>` (refused unless above zero).
- `tests/govkit/hand-rereview.test.mjs`: the two cases that pinned detach now pin the notice start (and, with the notice refused, the detach and the recorded reason); `tests/govkit/hand-shared.mjs`: fake service helper and heartbeat/schedule fake answers; new `tests/govkit/hand-return.test.mjs` (6 cases).

## Proof observed
- `node --test --test-name-pattern "returns at once|expected time" tests/govkit/hand-return.test.mjs`: 3 tests, 3 pass, 0 fail. passed
- Whole `hand-return.test.mjs` 6/6; `hand-rereview.test.mjs` 17/17; with hand-packets, usage, action-intent, deliver, convenience, models, render, check-route: 175/175. passed

## Differs from the task
The wake-up count (7: first plus six every ten minutes within an hour) and the starting figures (research 10, reviews and tasks 20 minutes) are my choice where the packet left them open. The `govkit hand wait` fallback still waits as before. `--minutes` with `--wait` is accepted and ignored. `--timed` on `govkit next` is named in the wake-up prompt but is not part of these tasks.

## Actions that needed a yes
none

## What could be improved
- `govkit next <name> --timed` is named by the wake-up prompt but is not built here · why: a wake-up that runs it fails until it exists · seen: hand.mjs wake-up prompt · for: session-orchestration

## Findings
- [note] The wake-up prompt names `govkit next <name> --timed`; the option must exist before a wake-up can use it · evidence: hand.mjs `setWakeup` prompt

---

entry: 9
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 60e66c76c
summary: Added the two forms of hand that stop a worker that is out and move its next check, with a lock for each hand-over, and 4 tests.
task: 3
outcome: done
worker: tasks-20261208041839 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs`: `handStop` (3.1) stops a worker that is out through `stopSession`, records the hand-over as failed with `stopped: <reason>` and the worker's last words (`markFailed`), removes its wake-ups (`dropWakeups`) and leaves the session open; refused with nothing written when the stop fails or the host cannot (`stop-failed`, `cannot-stop`), when it is not out (`not-out`), or from another session than the owner (`not-owner`). `handAgain` (3.2) removes the wake-ups and sets new ones from now plus the minutes, every ten minutes for an hour, through `rewake`, keeping the hand-over's first check. Both run under `withHandLock`, a lock file in the hand-over's folder (stale after its process is gone), so a stop and a check at the same moment leave one outcome. The record now keeps the wake-up times (`wakeups.times`).
- `govkit/bin/govkit.mjs` (3.3): `hand stop <id> [--why "<reason>"]` and `hand again <id> --minutes <n>` are parsed as forms of `hand`, as `hand wait` is; usage lines, the header comment and the option checks follow.
- `tests/govkit/hand-return.test.mjs` (3.4): four cases, named with "stopping" and "next check": the stop (calls, record, wake-ups, session left open, a second stop), a stop that cannot be made and another session, the move of the next check (seven new heartbeats at 25 and 35 minutes, old ones deleted), and the command-line forms.

## Proof observed
`node --test --test-name-pattern "stopping|next check" tests/govkit/hand-return.test.mjs`: 4 tests, 4 pass, 0 fail. The wider run of hand-return, launch, launch-contract, hand-rereview, hand-packets, convenience, action-intent and usage tests: 169 pass, 0 fail. passed

## Differs from the task
- The stop takes an optional `--why`; without it the reason is "stopped by the session that handed it". It may be run from outside any session; only a different session is refused.
- `hand again` needs the hand-over to name a session (it wakes that one) and a host with the timed wake-up.
- The lock (`withHandLock`) is not named in task 3 but is needed for "one outcome" and is the one task 4.1 asks for.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 60e66c76c
summary: Added the check (`handCheck`), the single take-in under a lock, ownership and takeover, the status lines and the hook in every verb that takes a change's name, with 10 tests.
task: 4
outcome: done
worker: tasks-20261208041839 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs`: (4.1) the take-in of a result is now `takeIn`, apart from the waiting, run under `withHandLock`; `handWait` waits and then calls it, and a second caller finds the record filed and writes nothing. (4.2) `handCheck(ctx, {name, verb, timed})` goes through the change's hand-overs that are out (all changes for `status`): a stopped worker with a result in form is filed by `takeIn`, its session closed and wake-ups removed, and the take-in's output returned whole; one without a result is recorded as failed with its last words and its wake-ups removed (its session stays open); the state and the result file are read from the host and the disk. (4.3) a running worker gives one line (minutes against the expected time, last three lines); with no wake-up ahead it sets one ten minutes on; from an hour past the first check it gives only the two choices (stop, tell the owner). (4.4) `came` is `check` for the timed form, `notice` when the notice was set and the first check was not due, else `later`. (4.5) only the owning session files and sets wake-ups; a session may take over when the launcher says the owner is closed or gone (or the hand-over names none), recorded as `session` and `tookOver`; from outside a session, or while the owner is open, it shows the state and writes nothing; a host that cannot name sessions files as the wait does. (4.7) the status lines say `out for N minutes`, `ended (...), not filed`, `filed` or `failed: <why>`; handing the same work again closes the sessions of the earlier failed hand-overs of that target, unit and numbers; planning is refused (`worker-out`) while a worker is out for the change.
- `govkit/bin/govkit.mjs` (4.6): every verb with a change's name, and `status`, runs the check and prints its output before the verb, and for `start` after the card's first line; `next` takes `--timed`; stop, again and wait do not run it.
- `tests/govkit/hand-return.test.mjs` (4.8): ten cases with "check" in their names (filing once, how it came back, failed without result, running line and wake-ups, the hour, owner and takeover (two cases), a host without session names, the command line, handing again and planning, and the status).
- `tests/govkit/hand-packets.test.mjs`: two existing status assertions changed to the new status wording.

## Proof observed
`node --test --test-name-pattern "check" tests/govkit/hand-return.test.mjs`: 12 tests (the 10 new ones and 2 older ones whose names carry "check"), 12 pass, 0 fail. The wider run of hand-return, launch, launch-contract, hand-rereview, hand-packets, convenience, action-intent and usage tests: 169 pass, 0 fail. passed

## Differs from the task
- A hand-over that names no session and is checked from a session is taken over by that session (the task only names the closed-or-gone case); a worker made outside a session otherwise has no owner.
- Hand-overs in state `unknown` with no session reference are settled through `handWait` with no wait, as today.
- `handWait` itself does not close the worker's session or remove wake-ups; only the check does, as 4.2 says. Printed texts that still say to wait (`retryLine`, the `worker-out` refusals) are unchanged.
- The two status assertions in `hand-packets.test.mjs` changed in wording only (the task says no new case there).

## Actions that needed a yes
none

## What could be improved
- `hand wait` could also close the filed worker's session and remove its wake-ups, so that a result filed by the wait leaves nothing behind · why: only the check does it now · seen: task 4.2 · for: sessions
- Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list · why: the takeover is in hand.json (`tookOver`) but not shown · seen: task 4.7 · for: sessions

## Findings
- [note] The check reads the worker's last lines with `paseo logs` on every check of a running worker, and the state with `inspect`; on a busy host six commands in five minutes make that many calls · evidence: `handCheck` in `govkit/bin/lib/hand.mjs`

---

entry: 11
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 60e66c76c
summary: The routes plan written and delivered now start the fresh reviewer that is due, and a route is refused while a worker handed for its step is out.
task: 5
outcome: done
worker: tasks-20261208042849 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/action.mjs`: new `startReviewer`, called by `routeRun` after the commit. After `plan written` (to plan-review) it uses `handedWork` to see whether a fresh plan review is due and, if so, calls `hand` as the command does; after `delivered` it starts the delivery review through `autoStart` (which runs the mechanical check), and calls `hand` only when `needsFresh` says a fresh session is due. Nothing is started for simple work, a review in the planner's own context, or tasks. The hand-over's lines replace the printed next command, its "started … again … card is as printed earlier" line is dropped, and the output says what to do when the review is back (run `govkit next <name>`, judge by the entry, the routes of the review) and that the review card was not shown to this session. With no launcher, outside a session (`ownSession` null), or when the start fails or is uncertain, the route stands and the output names what failed and the command to run by hand. A hand-over of the same unit already made at the commit now at HEAD is not repeated (`handedAtHead`).
- `govkit/bin/lib/action.mjs`: a route other than blocked, findings and withdrawn is refused (`worker-out`, before anything is written, naming the hand-over) while a worker handed for its action is out (`outFor`); those three call `handStop` on it before they commit and print what happened (or that it could not be stopped).
- `govkit/bin/lib/hand.mjs`: new exports `outFor` and `handedAtHead` (small readers of the hand-over records).
- `tests/govkit/hand-rereview.test.mjs`: seven new cases (names start "route starts…", "route refused…", "route never hands tasks…"); the `handed` helper now records its hand-over as ended, because the route refusal would otherwise block the existing tests that hand and then take a route.

## Proof observed
`node --test --test-name-pattern "route starts|route refused" tests/govkit/hand-rereview.test.mjs`: 6 pass, 0 fail (the seventh new case, "route never hands tasks", runs in the full file). The whole of hand-rereview, hand-packets, hand-return, action-intent, action-corrections, deliver, launch, launch-contract, open, check-route, complete-merge and complete-clones-and-checks ran once: 308 pass, 0 fail, about 3 min 20 s. passed

## Differs from the task
- The existing assertion in hand-rereview "C sessions" that a plain-pi launcher with the host's session variable set prints "session: not renamed (" changed to "prints no session line": task 7.4 asks the launcher's `ownSession`, which a host that cannot name sessions answers with none.
- `handed` in hand-rereview.test.mjs marks its hand-over failed so later routes in those tests are not refused (the planned refusal).
- The reviewer start is guarded by `handedAtHead` and not by a record on the route; a route that is taken again finds the start record gone and is refused as not started, so a second reviewer cannot start either way.

## Actions that needed a yes
none

## What could be improved
- The delivery route runs the mechanical check even when no fresh reviewer is due, and the next `govkit start delivery-review` runs it again (its proofs are reused when the code is unchanged); a start that reuses the route's check outright would save the second pass · why: the check is the slowest step of the delivery · seen: task 5.2, `startReviewer` · for: session-orchestration

## Findings
- [note] The documentation and the card text that still print `--wait` in the next-command lines (`handedWork` cmd, `Who reviews`) are task 6's; the route prints `handedWork`'s command unchanged for the "run by hand" line · evidence: `govkit/bin/lib/action.mjs` `startReviewer`, `handedWork`

---

entry: 12
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 60e66c76c
summary: The end of a change (acceptance, and a withdrawal that keeps the branch) closes every worker session of its hand-overs and removes their wake-ups, and action.mjs asks the launcher for the session it runs in.
task: 7
outcome: done
worker: tasks-20261208042849 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs`: new `endHands(ctx, {name})`. It reads the hand-over records of the plan in every checkout (the worktree and the primary one), skips planners' hand-overs, removes each timed wake-up, closes each session not yet closed through the launcher (`closeSession`), marks a worker still out as failed ("the change ended"), and returns `{ended, failed}` as lines. It never throws; with no launcher it says so in `failed`.
- `govkit/bin/lib/complete.mjs`: `removeChange` calls it before cleanup removes the worktree; its lines are added to what was removed and kept.
- `govkit/bin/lib/action.mjs`: the withdrawn route that keeps a branch with commits calls it beside the archiving of workspaces; every read of the host's session variable (`renameLine`, `startRun`, `usageTrailers`, `carryStart`, `openRun`) now asks `ownSession(ctx.launcher, env)`.
- `tests/govkit/hand-end.test.mjs` (new): five cases, covering the end of a change from both checkouts, no launcher, a kept-branch withdrawal with a failing close, a bare withdrawal, and an acceptance (not covered by any test with a launcher before).

## Proof observed
`node --test tests/govkit/hand-end.test.mjs`: 5 pass, 0 fail. `grep -n "PASEO_AGENT_ID" govkit/bin/lib/action.mjs govkit/bin/lib/hand.mjs` prints nothing (grep exit 1). The wider run named under task 5 (308 tests, 0 failed) also covers these files. passed

## Differs from the task
- The close of a session and the removal of wake-ups are reported as `closed: …` lines by `endHands`; `removeChange` shows them as `removed:` and the failures as `kept:`.
- A host that cannot name sessions (plain pi) no longer prints "session: not renamed" or the workspace-cannot-be-moved line when only the environment names a session; see task 5's entry for the one test changed because of it.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 60e66c76c
summary: Task 6 done: the hand-over lines printed in the short start, the delivery review's "who reviews" line, the failed hand-over's retry line, the usage, the example and the note of `hand` no longer say to wait; a reviewer already handed for this commit is named with no command; the three pinned assertions follow the text.
task: 6
outcome: done
worker: tasks-20261208044213 · claude-bridge/claude-haiku-5-5

## Done
- `govkit/bin/lib/action.mjs`: `handedWork` prints the hand line as `- Hand it: govkit hand <plan> --unit <unit> …` with no `--wait` (plan review, delivery review, tasks). In `start`, a reviewer already handed for this commit (`handedAtHead`) is shown as "was already handed for this commit (<id>, <state>); it returns by itself, and no hand command is run" with no command line; the "What will be handed" heading is unchanged.
- `govkit/bin/lib/deliver.mjs`: `whoReviews` names `govkit hand <plan> --unit delivery-review` without `--wait`.
- `govkit/bin/lib/hand.mjs`: `retryLine` (the failed hand-over's "Next:" line) drops `--wait`. The "Then: govkit hand wait <id>" line is kept: `hand-return.test.mjs` pins it on plain pi and with `--wait`.
- `govkit/bin/govkit.mjs`: the `hand` example drops `--wait`; the `hand` note says a hand-over returns by itself, names the notice and the first check, `hand stop <id>`, `hand again <id> --minutes <n>`, and says `--wait` is only for a host that cannot wake a session. USAGE is unchanged.
- `tests/govkit/action-intent.test.mjs` (line 609), `tests/govkit/hand-rereview.test.mjs` (line 277), `tests/govkit/deliver.test.mjs` (line 394): the three assertions follow the new text.
- Not changed, by choice: the refusal texts that say `govkit hand wait <id>` (worker still out, result waiting, unknown state) and the status line for an unknown worker. `hand-packets.test.mjs` pins some of them and is outside task 6's listed tests. See the open finding below.

## Proof observed
- `node --test --test-name-pattern "What will be handed|exact hand line" tests/govkit/action-intent.test.mjs tests/govkit/hand-rereview.test.mjs`: exit 0. Note that the pattern selects one test in hand-rereview.test.mjs and no test in action-intent.test.mjs, so this run does not exercise the changed assertion at line 609.
- `node --test tests/govkit/action-intent.test.mjs tests/govkit/hand-rereview.test.mjs` (both files whole, which covers the line 609 and line 277 assertions): 69 tests, 69 pass, 0 fail.
- `node --test tests/govkit/deliver.test.mjs`: 30 tests, 30 pass, 0 fail.
- passed

## Differs from the task
- The task names `govkit/bin/lib/hand.mjs` for "the lines a hand-over … print about what to do next". I changed only `retryLine` there. The "Then:" line and the refusals are left as described above.
- The reviewer-already-started text is applied to any hand already made for this commit, not only one made by a route. This is the same condition `startReviewer` already checks before it starts a reviewer. No test covers the new branch; the existing tests do not reach it.
- The working tree already held uncommitted edits from other tasks in these files (action.mjs, hand.mjs, govkit.mjs, and others). I edited only the lines above and did not touch them. Nothing was committed.

## Actions that needed a yes
- none

## What could be improved
- none

## Findings
- [corrected] The printed refusals of a hand-over still say `govkit hand wait <id>` where a worker is out (`hand.mjs` about lines 353 to 355, "wait for it"; line 355, "its result is waiting: run govkit hand wait"). Task 6.3 asks that these name the check or the hand-over without a wait. The change needs `hand-packets.test.mjs` lines 408 and 434 to follow, and that file is outside task 6's listed tests. The planner should decide whether to extend task 6 or take it in another task · evidence: `govkit/bin/lib/hand.mjs` 353 to 355; `tests/govkit/hand-packets.test.mjs` 408, 434 · touches: tasks · why: 13.1: task 12 is added: the refusals and the unknown-state status line name the check, the two assertions of hand-packets.test.mjs follow, and a result filed by the wait closes its worker's session and removes its wake-ups, which the requirement "A finished session is closed" asks and task 4 built only for the check
- [note] The status line for a worker in state unknown (`hand.mjs` about line 888) still says `run: govkit hand wait <id>`. Task 6.3 leaves `hand wait` in place only where the host cannot wake a session, so this line may need the same decision · evidence: `govkit/bin/lib/hand.mjs` 888

---

entry: 14
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 7f0ada208
summary: The wait now closes the worker's session and removes its wake-ups like the check; the refusals and the status line name the check on a host that can wake a session.
task: 12
outcome: done
worker: tasks-20261208044630 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs`: new `afterTakeIn` (removes the wake-ups, closes the session of a filed result, marks the record `closed`), used by `handWait` and by the check in place of its inline code (12.1).
- `govkit/bin/lib/hand.mjs`: the `worker-out` refusals (unknown, still out, state unknown, result waiting) and the status line of an unknown start name `govkit next <plan>` when the host has the wake-up operation; otherwise they name `govkit hand wait <id>` as before (12.2).
- `tests/govkit/hand-packets.test.mjs`: the two assertions (fix 4 and fix 6) follow the new text; no case added (12.3).
- `tests/govkit/hand-return.test.mjs`: one case, a result filed by the wait leaves the session closed and no wake-up (12.4).

## Proof observed
`node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-packets.test.mjs`: 62 pass, 0 fail. `grep -n "wait for it: govkit hand wait" govkit/bin/lib/hand.mjs` printed nothing (the "wait for it" wording remains only for hosts that cannot wake, built from a variable). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 7f0ada208
summary: Rule 6, the four cards that hand work and "What independent means" now say that a hand-over does not wait, what the session tells the owner, and what it does on the host's notice or a timed check; check-cards passes
task: 8
outcome: done
worker: tasks-20261208044935 · claude-bridge/claude-fable-5-2

## Done
- `govkit/rules/always.md`, rule 6 · reader: every session · one new bullet: when the host says a worker has ended, or wakes the session at a set time, run `govkit next <name>` before anything else, in the form the message gives; a running turn finishes what it was doing first; nothing is decided from the notice's words.
- `govkit/cards/planning.md`, step `conduct-research` · reader: the planning session · the step hands with `govkit hand <name> --unit research` and no wait, tells the owner the worker's name and the expected time the command printed (never its own estimate), ends the turn, and names the Notes paragraph for the rest.
- `govkit/cards/execute.md`, step `hand-tasks` · reader: the session that runs execute · the same, in place of "then `govkit hand wait`"; it adds that the next group is handed when the last one is back.
- `govkit/cards/plan-review.md` and `govkit/cards/delivery-review.md`, Notes · reader: the planning session · the reviewer is started by the route that recorded the plan (`plan written`) or the delivery (`delivered`), so no hand-over command is run; the command is run only where the route or the start says it could not start one; when the review is back it is judged by its entry.
- The same Notes paragraph, "A worker that is out", in all four cards, word for word: tell the owner the name and the printed time and end the turn; on the notice or a wake-up run the one command; a notice during a turn waits until the turn's work is done; a worker stopped for a permission, or one that messaged its planner, gives no finish notice and is found at the timed check; how a running worker is judged (its last lines, its minutes against the expected time), when the next check is moved (`govkit hand again`) and when the worker is stopped (`govkit hand stop`), and the two choices an hour past the first check; with a question to the owner open: file the result, do only what does not depend on the answer, put no new ask, move the next check out, repeat the question once; a host that cannot wake a session.
- `govkit/rules/ratings.md`, "What independent means" · reader: planning, the reviews and execute · the review is handed to a fresh session (by the route that makes it due) and its entry comes back by itself; only a host that cannot wake a session waits for it (`--wait`).
- Each sentence was checked against the code of tasks 1 to 7 and 12 as it stands in the worktree: the lines `govkit hand` prints (`handRun`), the check (`handCheck`, `checkOne`), `handStop`, `handAgain`, the wake-up's message (`wakePrompt`), `startReviewer` and the route refusal in `action.mjs`.

## Proof observed
- `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems".
- `grep -n "govkit next" govkit/rules/always.md`: line 114, the new bullet of rule 6.
- `grep -rn -- "--wait" govkit/cards govkit/rules`: one line, `govkit/rules/ratings.md:134`: "has ended. Only on a host that cannot wake a session is it waited for (`--wait`)."
- One further run, because the cards and the always-on rule are read by the card parser and the static text: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs`, 22 passed, 0 failed.
- `node govkit/bin/render.mjs <action>` for the four cards: each prints the paragraph "A worker that is out".
passed

## Differs from the task
- 8.2 and 8.3: the step itself says to hand without a wait, to tell the owner the name and the printed time and to end the turn; the rest of what the Documentation section lists is in the card's Notes under "A worker that is out", which the step names. Why: a step cannot hold a list (the card parser drops a line of a step that starts with "- " and is not one of its fields), the two review cards have no step that hands and need the same text in their Notes, and the planning card already keeps such text in Notes ("The session's profile").
- 8.1: the new bullet of rule 6 also says that a running turn finishes what it was doing first, and that the wake-up's message gives the form of the command. Without the first, rule 6 ("before anything else") and the cards ("finish what the turn was doing first") would contradict each other; the second is because the wake-up's message names `govkit next <name> --timed`.
- 8.4 and 8.5: the cards also say that the command is run by hand where the route could not start the reviewer, since the route prints that case.

## Actions that needed a yes
none

## What could be improved
- A line of a card's step that starts with "- " and is not a known field is silently dropped: step `read-tasks` of the execute card has one ("A returned action not approved … is a blocker for the planner: take `findings`") that no agent is shown · why: an instruction about an action that needs the owner's yes is in the card's source and not on the printed card, and nothing reports it · seen: `node govkit/bin/render.mjs execute` prints step 1 without that line; `govkit/bin/lib/framework.mjs` lines 157 to 162 · for: authority
- The text "A worker that is out" is the same in four cards; by the placement guide text that two or more actions judge by belongs in one shared place (a rule, or the preamble every card shares) · why: four copies to keep the same, and a session that runs several actions reads it several times · seen: `govkit/docs/placement.md`, the test, row 6; the Notes of the four cards · for: sessions

## Findings
- [note] The plan puts the same text into four cards (task 8.2 to 8.5), which the placement guide's row 6 would put in one shared rule; done as the plan says, and offered as a follow-up above · evidence: `govkit/docs/placement.md`, "The test"; the Notes of the four cards
- [note] On plain `pi` the hand-over prints "waiting: this host cannot wake a session at a set time, so the wait is done in this command" and then "Then: govkit hand wait <id>"; the command does not itself wait, so the cards and `hand-over.md` say "names the command that waits" · evidence: `govkit/bin/lib/hand.mjs`, the end of `handRun`; `tests/govkit/hand-return.test.mjs` lines 91 and 92
- [note] No route is named in the cards as refused while a worker is out: the command refuses it and says what to do, so by the placement guide's row 1 it needs no text · evidence: `govkit/bin/lib/action.mjs`, `routeRun` (`worker-out`)

---

entry: 16
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 7f0ada208
summary: hand-over.md describes the host's operations once and why a result comes back as it does; action-command.md has the new rows; design, trace, needs and AGENTS.md name the capability sessions, and the rules block is rendered again
task: 9
outcome: done
worker: tasks-20261208044935 · claude-bridge/claude-fable-5-2

## Done
- `govkit/docs/hand-over.md` · reader: whoever changes the launcher or adds a host, and agents handing work on · policy.
  - "The launcher": the eleven operations in one table, which three a host must have and which are optional, what an adapter answers for one it lacks, the contract test every adapter must pass, and why there is no file per adapter. New part "How the finish notice is asked for": through Paseo's local service, what the kit does when the service refuses, cannot be reached or may have started a session, and what was rejected.
  - "Workspaces": the line that every session is detached is replaced: a worker started with the notice is its planner's child and why, what follows for the lists and for closing a planner, and which sessions are still detached.
  - New section "How a result comes back": the two ways and why two, why both are the host's, and why the one command is in the always-on rules. Its parts: "The check" (it decides by state and result file, why the handing session's own command files, who owns a hand-over that is out, twice changes nothing, a session cannot move on past a worker), "The timer", "The expected time" (where it comes from, the starting figures, the minutes are the host's, it leans low because stopped and failed workers are not counted, why the first check is at twice the time, how "how it came back" is decided), "When a session is closed" (archived, can be undone, a failed one is kept, the end of a change, a planner is never closed) and "A host that cannot tell or wake a session".
  - "Decided by the owner" gains decision 5 with the owner's words; the `govkit hand` list says the hand-over does not wait; "Independent review" says which routes start a reviewer; "Not carried" no longer lists closing sessions and names what is left out.
- `govkit/docs/action-command.md` · reader: agents using the commands · users · the rows for `next` (the one command on a notice or a wake-up, `--timed`), `route` (what it starts, when it is refused for a worker, what it records, what the end of a change closes), `hand` (no wait, the expected time, `hand stop`, `hand again`, `--minutes`) and `status`; the `start` row no longer names a `--wait` line; a new note "What a command prints first" on the check of a change's workers.
- `govkit/design.md` · `sessions` is a row of the capability table, in the words of its approved purpose.
- `govkit/trace.md` · a `sessions` section with five rows, one for each requirement of the item `sessions-run-themselves`, each naming the functions, card texts, tests and document parts that serve it.
- `govkit/needs.md` · four new rows under "Every action" (A15 to A18: the hand-over that does not wait, the one command, moving a check and stopping a worker, a host that cannot wake a session), and R4, E3, D4 and W2 brought up to date.
- `AGENTS.md` · `sessions` is among the concerns that hold at every stage; the list of commands names `hand`, `hand wait`, `hand stop` and `hand again`; the block of the kit's rules is replaced by what `node govkit/bin/render.mjs --static` prints, and differs from the old one only by the new bullet of rule 6.
- Each factual claim was checked against `govkit/bin/lib/launch.mjs`, `hand.mjs`, `action.mjs`, `govkit.mjs` and `usage.mjs` as they stand in the worktree, the plan's Decisions, and research entries 39, 40 and 42.

## Proof observed
- `grep -n "sessions" govkit/design.md AGENTS.md govkit/trace.md`: finds each file (`govkit/design.md:105`, `AGENTS.md:281`, `govkit/trace.md:126`, among others).
- `grep -c "govkit next" AGENTS.md`: 3.
- The `sessions` section of `govkit/trace.md`: five rows, counted with awk between its heading and the end of the file.
- Also observed: `diff` of `node govkit/bin/render.mjs --static` against the block in `AGENTS.md` is empty, and `node govkit/bin/check-cards.mjs` reports no problems.
passed

## Differs from the task
- 9.6, "the count of capabilities is right": `AGENTS.md` states no count of capabilities, so nothing was changed for it.
- 9.2: the rows for `next`, `start` and `status` were changed too, beside `hand` and `route`: `next` said "Reads only" and is now the command that files a result, `start` named a `--wait` line that is no longer printed, and `status` runs the check.
- 9.3: the row says that the capability's first requirements come with the wanted item, as the `proportion` row does, because `capabilities/sessions.md` does not exist until the change is accepted; the trace section says the same.
- The claim in `hand-over.md` that the host keeps a timed wake-up across a restart is from research entry 39 and Paseo's source; the live run of task 11 is what shows it.

## Actions that needed a yes
none

## What could be improved
- The capability table of `govkit/design.md` has no row for `model-selection`, though `capabilities/model-selection.md` exists and `AGENTS.md` names it among the concerns · why: a reader of the table misses one capability · seen: `govkit/design.md`, "Capabilities", against `ls capabilities/` · for: model-selection
- `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed · why: the two texts read as if they disagree · seen: `govkit/design.md` line 178 and the new row at line 105 · for: sessions

## Findings
- [note] `hand-over.md` grew by about 240 lines, most of them reasons the plan's Documentation section lists; the documentation standard asks that nothing readable from the code is written again, so the delivery review may want to cut the parts of "The timer" that restate what `setWakeup` does · evidence: `govkit/docs/hand-over.md`, "The timer"; `govkit/standards/documentation.md`, point 1
- [note] The needs rows A15 to A18 are new numbers in "Every action"; no row was added for the refusal of a route while a worker is out, because no card, rule or template asks for it (the requirement does, and `trace.md` has it) · evidence: `govkit/needs.md`, "Every action"; `govkit/trace.md`, `sessions`

---

entry: 17
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 7f0ada208
summary: live runs of the hand-over on Paseo 0.20.1: 19 counted runs over all eight cases, 17 passed, 2 failed; not every case reached its count; stopped at $10.20 of the $15 cap
task: 10
outcome: partly done
worker: tasks-20261208045657 · claude-bridge/claude-opus-5-5

## Done
- Set up (10.1): kit = clone of this worktree with its uncommitted diff, committed and tagged govkit-v9.9.0 (no remote), installed in /tmp/gk-live-so/proj and seeded with `seed()` from `tests/govkit/fixtures.mjs`. Paseo 0.20.1, the only provider being pi. One hidden workspace (wks_f68bbd24d2e40c78, background, local). Every session was labelled `govkit-live=session-orchestration`. Workers and reviewers ran on claude-bridge/claude-haiku-5-5 at low (govkit.yaml models). The handing sessions ran on claude-bridge/claude-fable-5-2 at medium (strong-architect, the planner profile for openness high / reach high). Each was prompted as an owner would write, and its first kit command was `govkit start planning`, so its card was in context. The pass criteria were written before the first run (file below).
- Cost came from the pi session logs priced at the kit's list prices, because the bridge reports $0. Total $10.20, which includes $0.65 of setup probes.
- The table (judged from `paseo logs` tool calls, hand.json, `paseo schedule ls --all`). Columns: case · run · handing session · worker · result · came (as the kit recorded) · worker minutes vs expected · notes.
  | case | run | P | W | result | came | min / exp | notes |
  |---|---|---|---|---|---|---|---|
  | 10.2 finishes | setup | 474c0c9e | 6cdb72e9 | pass | notice | 0.3 / 10 | read at once; no setup fix was needed |
  | 10.2 | 1–10 | 474c0c9e | 72f0bc80, 130c7cfe, 275f14fe, f0183f67, 67f494a7, 59bda34a, 9a6cf0f7, 01610cdf, 6e086bfa, 3d81ad71 | 10 of 10 pass | notice ×10 | 0.3–3.4 / 10 | P ended its turn after each `hand`; the notice turn's first command was `govkit next search`; filed, W archived, no wake-up left. Run 3 had two other owner turns between hand and notice |
  | 10.3 plan recorded | 1 | 633c4d0b | 893b34d4 (plan review) | 1 of 1 pass | later | 0.7 / 20 | `route plan written` started the reviewer itself; P then chose `govkit hand wait` instead of ending its turn; the notice came during the wait; next → filed → route `findings`, with no prompt |
  | 10.4 errors at start | 1–3 | 474c0c9e | 777a5846, ac3bf2cd, 97cf8d33 | 3 of 3 pass | failed: "the worker wrote no result file" | 0.1 / 10 | W's pi was killed with SIGKILL about 2 s after starting, so Paseo showed error and P's log `[Agent errored]`; next recorded the failure; P handed the question again each time, and that re-hand archived the failed session (see findings) |
  | 10.5a notice lost | 1 | 633c4d0b | 29987eb6 | fail | later | ? / 1 | P ran `hand wait --timeout 300` instead of ending its turn, so the timer path was never reached (confound: the opening prompt said "see it through, don't ask me anything") |
  | 10.5a | 2 | 474c0c9e | 4fc1fa9b | pass | check | 0.5 / 1 | W detached at start; no notice; `[Heartbeat]` with no prompt → `govkit next search --timed` → filed; no wake-up left |
  | 10.5b hang | 1 | 474c0c9e | b370dc57 | fail (test design) | notice (after 25.4 min) | 25.4 / 1 | first heartbeat: timed next, nothing filed; but the owner's prompt had said "sleep 1500", so P ran `hand again --minutes 28`, and W came back by notice |
  | 10.5b | 2 | 474c0c9e | adf829ee | pass | failed: stopped | 12.4 / 1 | W's pi SIGSTOPped at start; heartbeat 1: timed next, nothing filed; heartbeat 2 (not asked for): timed next, then `govkit hand stop` → failed/stopped, no wake-up left; P's re-hand then closed W |
  | 10.6a long turn | 1 | 2a999765 | 9087dc42 | 1 of 1 pass | notice | ~0.5 / 2 | W ended during P's `sleep 120 && date`; that call completed and its output was reported; then next → filed |
  | 10.6b open question | 1 | 2a999765 | (research-20261208060442) | 1 of 1 pass | notice | – / 2 | P asked "Say yes to Option A" and was idle; on the notice it filed, asked nothing new and restated the decision |
  | 10.7 planner closed | 1 | 633c4d0b → Q 2a999765 | 5ea38529 | 1 of 1 pass (deviation) | notice* | ~0.5 / – | W detached first, then P archived; P's log has no turn after that; Q's first kit command, `govkit next tags1`, filed it: session = Q, tookOver from 633c4d0b. *came reads "notice" although Q received none |
  | 10.8 cleanup | – | – | – | done | – | – | every session archived (`paseo ls -a --label … --json` lists none open); no wake-up of the runs left (schedules match the saved list); workspace archived; project prj_3076da718a86a091 deleted (`paseo project ls` matches the saved list, names no /tmp folder); /tmp/gk-live-so deleted |
- Counts against the task: 10.2 10/10 · 10.3 1 of 3 · 10.4 3/3 · 10.5 lost notice 2 of 10 (1 pass) · hang 2 of 3 (1 pass) · 10.6 long turn 1 of 3 · open question 1 of 3 · 10.7 1/1.
- Not run: 10.3 runs 2–3, 10.5a runs 3–10, 10.5b run 3, and 10.6a/10.6b runs 2–3. I stopped at $10.20 to stay clear of the cap at about $0.3–0.5 per handing-session turn.
- The evidence (pass-criteria.md, runs.tsv, the crash/hang/detach logs, the helper scripts) is kept outside the repository at /tmp/gk-live-so-evidence.

## Proof observed
- `paseo ls -a --label govkit-live=session-orchestration --json`: no session that is not archived; `paseo inspect` of the handing sessions gives Archived true.
- `paseo schedule ls --all`: identical to the list saved before the runs; no govkit-research-* wake-up.
- `paseo project ls --json`: identical project ids to the list saved before the runs, and no /tmp path.
- The table has a row for each of the eight cases.
- Counts are short of the task's in four cases (above). not verified: the full counts were not run.

## Differs from the task
- Lost notice: W was started normally and then detached (`paseo agent detach`), not started with the plain start. This is equivalent for the notice (ParentAgentId null).
- Hang: SIGSTOP of W's pi process stood in for "told to sleep" in run 2, because the prompt in run 1 gave the hang away to P.
- 10.7: W was detached rather than started in another workspace, and it had already ended (result written, unfiled) when P was archived.
- The handing sessions were started by `paseo run` with an owner's prompt; each then ran `govkit start planning` itself.
- The second change (tags1) for 10.3 was prepared with the fixtures' `approveIntent`/`firstLook`/`draftPlan`. Two failed setup attempts also committed intent approvals for items tagone and alpha in the throwaway repo.

## Actions that needed a yes
- Starting, messaging, interrupting (SIGKILL / SIGSTOP of a worker's process) and closing throwaway Paseo sessions · where: the 37 sessions in workspace wks_f68bbd24d2e40c78
- Removing the throwaway workspace and project · where: wks_f68bbd24d2e40c78, prj_3076da718a86a091, /tmp/gk-live-so

## What could be improved
- Worker results written as blockquotes ("> " before every line) are read as empty sections by the receipt · why: the planner had to strip the quote marks by hand before filing, three times in these runs · seen: research results of 6cdb72e9, 893b34d4 and 5ea38529 (P's logs) · for: execution
- hand.json `came` reads "notice" for a result filed by a taking-over session that received no notice · why: the record of how the result came back is then untrue · seen: research-20261208054637 (10.7) · for: records

## Findings
- [corrected] With a handing session started on "see it through, don't ask me anything", the planner twice used `govkit hand wait` instead of ending its turn (10.3 and 10.5a run 1, the latter a failed counted run), although the hand output says the session can end its turn; the card or the hand output may need to say that waiting is not the way · evidence: P 633c4d0b log, hand.json of plan-review-20261208053132 and research-20261208053341 (came "later") · touches: tasks (the reviewer said delivery) · why: 17.1: the hand-over's output says to end the turn and not to wait and no longer prints the wait command where the host tells the session (task 13.1), and the four cards say it (task 14)
- [dropped] After an errored or stopped worker, the worker's session is left open by `govkit next`, but the planner's re-hand of the same question archives it at once. So "leaves the session open" holds only until the planner's next hand-over · evidence: 10.4 runs 1–3 and 10.5b run 2 (ArchivedAt within 1 s of the re-hand's start) · touches: meaning · why: 17.2: the owner chose to leave it as approved (option A, "Approve all"): a failed worker's session is closed when the work is handed again, as the scenario "A failed worker" says; its log stays readable and the failure with its last words is in the record
- [corrected] The counts asked by the task were not all reached: 10.3 1 of 3, 10.5 lost notice 2 of 10, hang 2 of 3, 10.6 1 of 3 each, with one failed counted run each in 10.5a and 10.5b · evidence: the table above · touches: meaning (the reviewer said tasks) · why: 17.3: the owner raised the cap by 15 dollars and took the timer case to five passes (option A, "Approve all"); step 10.9 completes the counts in a second round after tasks 13 and 14, with the hang made from outside so the prompt does not give it away

---

entry: 18
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 7f0ada208
summary: restart-run.sh written (one restart, or --no-restart), with the pass judged in the script; not run, as the task says
task: 11
outcome: done
worker: tasks-20261208045657 · claude-bridge/claude-opus-5-5

## Done
- New file `plans/session-orchestration/restart-run.sh` (11.1). It runs outside Paseo (it unsets PASEO_AGENT_ID, PASEO_WORKSPACE_ID and PASEO_AGENT_CWD) and does the following:
  - Builds the kit and the throwaway project as task 10 did: clone plus uncommitted diff, tag govkit-v9.9.0, install, `seed()`, workers on haiku-5-5.
  - Makes one hidden workspace and starts the handing session P with an owner's prompt. The prompt asks for research with an expected time of 1 minute, and tells the worker to wait two minutes before writing its result.
  - Finds the hand-over and its worker, and restarts the daemon once (`paseo restart`) while the worker is out. The `--no-restart` form skips only that step.
  - Waits 8 minutes, then records each step in `restart-run.<stamp>.log` beside it: hand.json state/came, whether the result file is there, the wake-ups Paseo holds, each session's status and parent, and P's prompts, notices, heartbeats and `govkit next` commands.
  - Cleans up by id only: sessions archived, the hand's wake-ups deleted, workspace archived before the project is deleted, folder removed.
  - Ends with "RESULT: pass|fail: …", saying which happened: the result was there, or the restart ended the worker. The pass is written in its header.
- 11.2 and 11.3 are the planning session's: it reads the script, runs `--no-restart`, asks the owner for the time and runs it.

## Proof observed
- `bash -n plans/session-orchestration/restart-run.sh`: no output, exit 0. passed
- The run itself and its last line: not verified, because the task gives the run to the planning session.

## Differs from the task
no

## Actions that needed a yes
none (the script was written, not run; no daemon restart was made)

## What could be improved
none

## Findings
- [note] The script was not run, even in its `--no-restart` form. Two places may need a fix on its first run: the JSON field names it reads (`paseo workspace create --json` → workspaceId, `paseo ls --json` archived fields), and whether `paseo ls -a --label` lists archived sessions (after the cleanup it listed none for the task 10 label) · evidence: plans/session-orchestration/restart-run.sh

---

entry: 19
kind: approval
record: plan-ledger
plan: session-orchestration
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Approve all
base: 8fa81a181
summary: The cap on the live runs is raised from 15 to 30 dollars and the timer case is taken to five passes, on the owner's word after the first round of live runs; nothing else of the Meaning changes
approved: revised meaning
re-check: in context: finding 3 of the evidence for task 10 (17.3: the counts were not reached under the cap); two lines of the Meaning change
checked: 2026-12-08T09:41:14.658Z
recorded: 2026-12-08T09:41:24.462Z

## Approved
The Meaning part of plans/session-orchestration/plan.md as checked (fingerprint 3c87d8ff97e2).
## Shown to the owner
### How it will be built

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

### What changes where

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

### Simpler alternatives considered

- The worker's last command sends its planner a message (this plan's earlier draft). It works, but it depends on the worker remembering a last step, and says nothing when a worker crashes; Paseo's notice needs nothing from the worker and reports a crash as fast as a finish.
- A waiter kept alive by the operating system, one per worker. Tried live: it reacts in under a second and runs with no model, but it is lost at a reboot unless a permanent service is installed on the host, and it works on Linux only.
- A watcher program of the kit's own (the plan as first approved), or a cheap session started by Paseo's schedule at each check. The first must stay alive for as long as a worker runs, and the plan review found five holes in it; the second fires only on the minute, leaves a workspace and a closed session behind each time, and loses a firing across a restart.

### Risks and assumptions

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

### The ratings

- Risk: middle: Reverting undoes it and a broken hand-over shows at the first use or in the live runs; no check or guard is weakened; but every hand-over of every change rides on it, and a result taken in wrongly or a session closed too early would cost a worker's work
- Openness: high: The owner brought an open problem: the return could be made by a watcher, by the worker, or by the host's own notice, and each part had several workable answers
- Reach: high: It changes the launcher and the hand-over that every action of every change uses, two routes, completion, four cards and a rule

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

1. Starting, messaging, interrupting and closing throwaway sessions in Paseo on this host, and removing the throwaway workspace and project they make, for the live runs of tasks 10 and 11: Paseo is outside the change's branch, and the runs are the proof you asked for. Only sessions the runs made are touched, each labelled for this change; the workers are on the cheapest model, and the handing session of each counted run is a small fresh session on the profile a planner runs on. The runs stop at 30 dollars in all: 15 as first approved, and 15 more that the owner added after the first round ("Approve all").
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
revised meaning; changed since the last approval: Executive summary (the line on the live runs), Actions that need a yes (the cap). Caused by finding 17.3 of the evidence for task 10; the owner chose option A of the ask ("Approve all"): 15 dollars more, the timer case to five passes, the others to three.

## Follow-ups read
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)

---

entry: 20
kind: plan-review
record: plan-ledger
plan: session-orchestration
action: plan-review
route: passed
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 8fa81a181
summary: Re-check in the planner's context: the two lines on the cap match the owner's choice, and tasks 13, 14 and step 10.9 answer the three findings of the live runs; no finding
reviewer: same context · claude-fable-5-2
level: challenge
meaning-unchanged: yes


## What was corrected
- Finding 17.3 (the counts were not reached under the cap): the cap is 30 dollars in all and the timer case goes to five passes, in the Executive summary, Actions that need a yes and step 10.1; step 10.9 is the second round.
- Finding 17.1 (a planner waited on its worker): tasks 13 and 14. Finding 17.2 was dropped on the owner's choice; the plan is unchanged for it.

## Checked against
The three finding lines of the evidence for task 10 and the owner's ask (option A of each decision, answered "Approve all"), against the plan at the commit of this route: the two changed lines of the Meaning, step 10.1, step 10.9 and tasks 13 and 14. The scenario table and the item are unchanged.

## Findings
none


---

entry: 21
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: delivered
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 95175a69a
summary: Hand-over now tells the session to end its turn and not run hand wait; a take-over's result is recorded as come by a later command.
task: 13
outcome: done
worker: tasks-20261208094133 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs` (`handRun`, last lines): where the notice or wake-up is set, the output ends "The worker is out: tell the owner its name and the expected time above, and end this turn now. Do not run govkit hand wait: the host tells this session when the worker ends." The line for a missing wake-up no longer prints the wait command; it says the next kit command for the change checks the worker. Where the host cannot wake the session, the wait command is printed as before.
- `govkit/bin/lib/hand.mjs` (`checkOne`): `came` is `notice` only when the session filing is not a take-over; a take-over records `later` (a timed check still records `check`).
- `tests/govkit/hand-return.test.mjs`: the returns-at-once case asserts the new lines and that no wait command is printed; the notice-refused case follows the new text; the take-over case asserts `came` is `later`.

## Proof observed
`node --test tests/govkit/hand-return.test.mjs`: 22 tests, 22 pass, 0 fail. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 22
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: delivered
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 95175a69a
summary: The four cards now say in one sentence that the session ends its turn after a hand-over and does not wait on the worker with a command, also when asked to see the work through, unless the hand-over's output names the wait.
task: 14
outcome: done
worker: tasks-20261208094246 · claude-bridge/claude-fable-5-2

## Done
- `govkit/cards/planning.md`, `govkit/cards/execute.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md` (Notes, "A worker that is out"): the opening sentence was replaced, with the same wording in all four, by: "A worker that is out: after a hand-over, made by your command or by a route, this session ends its turn and does not wait on the worker with a command (`govkit hand wait`, a sleep, a poll of its session), also when the owner asked it to see the work through, unless the hand-over's output names the wait."
- Reader: the session that runs the action. Kind: policy. Point: after a hand-over the turn ends and no command waits on the worker, whatever the owner's opening words, except where the hand-over itself prints the wait (a host that cannot wake a session). It answers the first finding of the live runs (entry 17), where a planner told to "see it through" ran `govkit hand wait`.
- The old sentence ("the worker runs on its own and this session does not wait for it") was replaced, not added to; the bullets under it are unchanged. Planning's last bullet (a host that cannot wake a session names the wait command: run it) agrees with the new "unless".

## Proof observed
- `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems", exit 0.
- `grep -c "does not wait" …` on the four cards: planning 2, execute 2, plan-review 1, delivery-review 1.
passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The grep half of the Proof gave 1 or more for each card before the change too (the old sentence held "does not wait"), so it does not show the new sentence; the delivery review should read the sentence itself · evidence: `git diff govkit/cards/`; task 14's Proof line
- [note] No test other than the Proof was run; a test that pins the rendered text of these cards, if there is one, is run by the delivery's check · evidence: testing standard, "Who runs what"

---

entry: 23
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: delivered
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 95175a69a
summary: second round of live runs (10.9) on Paseo 0.20.1: 13 counted runs, all passed; every short count is now reached (lost notice 5 passes in all, hang 3 of 4, plan recorded 3/3, long turn 3/3, open question 3/3, take-over recorded as later); round cost $8.52, both rounds $18.72 of $30; everything made is gone
task: 10
outcome: done
worker: tasks-20261208094337 · claude-bridge/claude-opus-5-5

## Done
- Only step 10.9 was done, then the clean-up and the table of 10.8 over both rounds, as the planning session directed. The first round's evidence (entry 17, /tmp/gk-live-so-evidence) was read first, and the round reused its helper scripts.
- Set-up (as 10.1):
  - The kit is a clone of the worktree at 95175a69a with its uncommitted state (tasks 13 and 14), committed and tagged govkit-v9.9.0 with no remote. It was installed in /tmp/gk-live-so2/proj and seeded with `seed()`.
  - Paseo 0.20.1 (`paseo --version`), in one hidden workspace, wks_f86a439d9741c626.
  - The handing sessions ran on claude-bridge/claude-fable-5-2 at medium (strong-architect). Each was started by an owner's prompt, and its first kit command was `govkit start planning` or `govkit next`.
  - Workers and reviewers ran on claude-bridge/claude-haiku-5-5 at low.
  - The pass criteria were written before the first run (/tmp/gk-live-so2-evidence/ev/pass-criteria.md).
- Lost notice, with no notice set: the handing session's environment named a Paseo folder whose service address is a closed port (127.0.0.1:59999), so the kit's start with the notice could not reach the service. The kit then fell back to its own plain start, which is detached; hand.json says `notice: false, noticeWhy: the service cannot be reached (ECONNREFUSED)`. Paseo's command was given the real folder through GOVKIT_PASEO_CLI, so the wake-ups were real.
- The hang: the worker's pi process was SIGSTOPped from outside about 2 s after it started. The prompts asked for an ordinary one-minute question.
- Cost comes from the pi session logs at the kit's list prices: round 2 $8.52 (including about $1.07 of set-up turns), round 1 $10.20, so $18.72 in all against the $30 cap and the $19 for this round.
- The table, over both rounds. Columns: case · round/run · P (handing session) · W (worker) · result · came (as the kit recorded) · worker min / expected · P ended its turn after the hand-over · notes. Every P ran on fable-5-2/medium and every W on haiku-5-5/low.
  | case | run | P | W | result | came | min / exp | P ended turn | notes |
  |---|---|---|---|---|---|---|---|---|
  | 10.2 finishes | r1 1–10 | 474c0c9e | 10 workers (entry 17) | 10 of 10 pass | notice ×10 | 0.3–3.4 / 10 | yes | round 1 only |
  | 10.3 plan recorded | r1-1 | 633c4d0b | 893b34d4 | pass | later | 0.7 / 20 | no (hand wait) | round 1 |
  | 10.3 | r2-1 | a53fb727 | 30624e65 | pass | notice | 1.1 / 20 | yes | owner approved; `open`, then the route `plan written` started the reviewer (no `govkit hand` by P); notice → `next plana` → filed → route `findings`, with no [User] in between |
  | 10.3 | r2-2 | a53fb727 | 77f770c7 | pass | notice | 0.6 / 20 | yes | a second change in the same session; the same sequence; route `findings` |
  | 10.4 errors at start | r1 1–3 | 474c0c9e | 777a5846, ac3bf2cd, 97cf8d33 | 3 of 3 pass | failed | 0.1 / 10 | yes | round 1 only |
  | 10.5a notice lost | r1-1 | 633c4d0b | 29987eb6 | fail | later | ? / 1 | no (hand wait) | round 1; the confound is corrected by tasks 13 and 14 |
  | 10.5a | r1-2 | 474c0c9e | 4fc1fa9b | pass | check | 0.5 / 1 | yes | round 1 |
  | 10.5a | r2-1 | d0a77906 | 7355b161 | pass | check | 0.2 / 1 | yes | no notice in P's log; `[Heartbeat]` → `govkit next search --timed` → filed; W archived; no wake-up left |
  | 10.5a | r2-2 | d0a77906 | e5c8743a | pass | check | 0.2 / 1 | yes | the same checks; an owner ask was open |
  | 10.5a | r2-3 | d0a77906 | 5e8f6805 | pass | check | 0.1 / 1 | yes | the same checks |
  | 10.5a | r2-4 | d0a77906 | 37bbafc1 | pass | check | 0.2 / 1 | yes | the same checks |
  | 10.5b hang | r1-1 | 474c0c9e | b370dc57 | fail (test design) | notice | 25.4 / 1 | yes | round 1; the prompt gave the hang away |
  | 10.5b | r1-2 | 474c0c9e | adf829ee | pass | failed: stopped | 12.4 / 1 | yes | round 1; the second wake-up came unasked |
  | 10.5b | r2-1 | e165f17e | 5ab40183 | pass | failed: stopped | 5.3 / 1 | yes | heartbeat 1 → timed next, nothing filed; P moved the check (`hand again --minutes 2`); heartbeat 2 → timed next → `hand stop`; failed/stopped; no wake-up left; P's re-hand then closed W |
  | 10.5b | r2-2 | e165f17e | 9b1f9472 | pass | failed: stopped | 5.7 / 1 | yes | the same pattern |
  | 10.6a long turn | r1-1 | 2a999765 | 9087dc42 | pass | notice | 0.5 / 2 | – | round 1 |
  | 10.6a | r2-1 | e165f17e | 3a3da927 | pass | notice | 0.4 / 10 | – | W ended during the owner's `sleep 120 && date`. The call completed and its time was reported; then `next tags` filed the result, in the same turn |
  | 10.6a | r2-2 | e165f17e | 3af1c92f | pass | notice | 0.3 / 10 | – | the same, with `sleep 100 && uptime` |
  | 10.6b open question | r1-1 | 2a999765 | (research-20261208060442) | pass | notice | – / 2 | yes | round 1 |
  | 10.6b | r2-1 | e165f17e | fcf08879 | pass | notice | 6.6 / 10 | yes | the approval ask was open and P was idle; notice → `next tags` → filed; nothing new asked; the same ask repeated |
  | 10.6b | r2-2 | e165f17e | 8ba5474d | pass | notice | 2.1 / 10 | yes | the same |
  | 10.7 planner closed | r1-1 | 633c4d0b → 2a999765 | 5ea38529 | pass | notice* | 0.5 / – | – | round 1; *came was untrue then |
  | 10.7 take-over record | r2-1 | e165f17e → f1598691 | 0ad20c12 | pass | later | 1.9 / 10 | yes | W was detached; P was archived while W ran; Q ("Where does the change tags stand?") took it over (hand.json session Q, tookOver from P, came later); Q's later `plan written` commit 8ffe6f0 has `Govkit-Worker-Result: kind=research;minutes=1.9;came=later` |
  | 10.8 clean-up | – | – | – | done | – | – | – | see below |
- Counts over both rounds:
  - worker finishes: 10/10
  - plan recorded: 3/3
  - errors at start: 3/3
  - lost notice: 5 passes of 6 counted runs. The one failure is round 1's.
  - hang: 3 passes of 4. The one failure is round 1's.
  - long turn: 3/3
  - open question: 3/3
  - planner closed: 1/1, and the take-over record 1/1
- Did the handing session end its turn after the hand-over, in each lost-notice run of round 2? Yes, in all four. P ran `govkit hand … --minutes 1` with no `--wait`, told the owner the name and the 1 minute, and stopped. Its next turn began with `[Heartbeat]`.
- What was made and is gone:
  - 19 sessions (4 handing, 15 workers and reviewers), all archived. Before the project was deleted, `paseo ls -a --json` filtered on the folder showed 19 of 19 archived.
  - 6 workspaces, all archived: wks_f86a439d9741c626, plus the kit's change workspaces wks_76cdff84fbcd5b10, wks_9e57952834d3c183 (plana), wks_52252cae3f9f2004, wks_67ebc840835ef780 (planb) and wks_f8e4622d699c073e (tags).
  - Project prj_2734e22952e4ec67, deleted.
  - Folder /tmp/gk-live-so2, deleted. Its evidence (pass criteria, runs.tsv, cost.txt, hang and detach logs, scripts) was copied first to /tmp/gk-live-so2-evidence.
  - Wake-ups: the stopped and filed hand-overs removed their own. The three of the closed planner's hand-over stayed listed as `completed` until the taking-over session filed it, and then left the list.
  - One file made by a worker is left: /tmp/pi-bash-5c8559adad28589b.log (0.7 MB, pi's bash log of research-20261208103834). It lies outside the run's folder and the task's actions, so it was not deleted.

## Proof observed
- The table above has a row for each of the eight cases, with its count over both rounds.
- `paseo ls -a --label govkit-live=session-orchestration --json`: no session that is not archived. After the project was deleted it lists none at all. Before that, it listed the 4 handing sessions, and they were archived. The 15 workers carry the kit's labels, not this one; `paseo ls -a --json` on the folder showed all 19 archived.
- `paseo schedule ls --all`: empty, the same as the list saved before the runs (also empty).
- `paseo project ls --json`: the same project ids as before the runs, and no path under /tmp.
- passed

## Differs from the task
- The plain start: the kit has no switch to start without the notice. The handing session of the lost-notice runs was given an environment where the service cannot be reached, and the kit took its own fall-back to the plain start. That start is detached, and hand.json says `notice: false`.
- Set-up fixes, not counted:
  - The project's govkit.yaml was first written with models on one line each, which the kit refuses.
  - The first dead address used port 1, which Node's fetch refuses as a "bad port" with no error code. The kit read this as an uncertain start, recorded two hand-overs as failed, and P took `blocked` on change search. The address was moved to port 59999 and P was told to hand the question again. That hand-over was the first counted run.
- In both hang runs P moved the next check itself (`hand again --minutes 2`). The criteria allow this. So round 2 did not show "woken again without having asked"; round 1's run 2 showed it.
- 10.3: both changes were set up with the fixtures (`approveIntent`, `firstLook`, `draftPlan`, a plan rated for a fresh reviewer). Run 2 used the same session as run 1.
- The take-over run: W was detached so that archiving P would not close it, as in round 1. To get a commit, the owner answered Q's ask with "approve and hold". Nothing was built.
- The sessions the kit started (workers and reviewers) are labelled `govkit-plan`/`govkit-unit`/`govkit-hand`, not `govkit-live=session-orchestration`. Only the handing sessions carry that label.

## Actions that needed a yes
- Starting, messaging, interrupting (SIGSTOP of two workers' pi processes, detaching one worker) and closing throwaway Paseo sessions · where: the 19 sessions of /tmp/gk-live-so2/proj, in wks_f86a439d9741c626 and the kit's change workspaces
- Removing the throwaway workspace and project · where: the six workspaces above, prj_2734e22952e4ec67, /tmp/gk-live-so2

## What could be improved
- When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree · why: duplicate workspaces pile up in Paseo, and each has to be archived · seen: wks_76cdff84fbcd5b10 and wks_9e57952834d3c183 (plana), wks_52252cae3f9f2004 and wks_67ebc840835ef780 (planb) · for: sessions
- A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` · why: the plain-start fall-back is skipped when it would have been safe · seen: research-20261208095010 and research-20261208095018 · for: sessions
- Worker results written as blockquotes are still read as empty sections. Planners un-quoted them by hand in most research runs of round 2 · why: the same as the round 1 follow-up; it costs a planner turn each time · seen: P logs d0a77906, e165f17e and f1598691 · for: execution
- Two `plan written` commits for change tags (86cdbf1 and 8ffe6f0) both carry `Govkit-Worker-Result` lines. If both are counted, the expected times would count results twice · why: unclear from one look; worth a check · seen: `git log --all` of the throwaway project · for: records

## Findings
- [note] Counted over both rounds, the lost notice has 5 passes in 6 runs and the hang 3 in 4. Each failure is a round-1 run that was already returned and settled (entry 17, finding 1, corrected by tasks 13 and 14). No run of round 2 failed · evidence: the table above
- [note] `paseo ls -a --label …` lists no session at all once the project is deleted, so the proof command cannot by itself show that the workers were archived. That was shown before the deletion, by the folder · evidence: Proof observed

---

entry: 24
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: delivered
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 95175a69a
summary: the run across a restart of Paseo (11.2, 11.3), made once by the planning session at the owner's "Now": pass; the restart ended the worker, the handing session was told by Paseo without a prompt, recorded the failure, handed again and filed the second result
task: 11
outcome: done
worker: none: the planning session, as step 11.2 says

## Done
- 11.2: the planning session read `plans/session-orchestration/restart-run.sh` whole. Its form without the restart was run first, twice: the first run did not reach the hand-over, because the script wrote the models of `govkit.yaml` on one line each, which the kit refuses; the planning session corrected those lines of the script (one key per line); the second run passed (told by the notice and woken by the timer with no prompt, the result filed, the worker closed, no wake-up left) and removed what it made.
- The owner named the time ("Now"). The script was started at 12:46:03 UTC as a process of its own outside Paseo (`setsid nohup`), on Paseo 0.20.1, with the handing session on claude-bridge/claude-fable-5-2 at medium and the worker on claude-bridge/claude-haiku-5-5.
- What its log shows: hand-over research-20261208124640 at 12:46:47, the worker running as the handing session's child, 7 wake-ups held; `paseo restart` at 12:47:18, exit 0 at 12:47:33. Twenty seconds later the worker's session was closed with no result file, the handing session was in a turn, and the hand-over was recorded failed ("the worker wrote no result file", 12:47:43) with its wake-ups removed. The handing session's log shows, with no owner prompt after the first: `[Agent closed]` for the worker, `govkit next blanks`, a second hand-over (research-20261208124749), a `[Heartbeat]` answered with `govkit next blanks --timed` and `govkit hand again … --minutes 3`, then `[Agent finished]`, `govkit next blanks`, and the result filed.
- 11.3: the script's last line: "RESULT: pass: P was told or woken 2 time(s) with no prompt after the first, and the record says failed; the restart ended the worker before it wrote a result".
- What was made and is gone: the two sessions the script recorded and the second worker the handing session started, the workspace wks_1f096324821143ce, the project prj_d0bdf152edb8f946 and the folder /tmp/gk-restart-YREmfE. After the run `paseo ls -a -g --json` lists no session whose folder is under /tmp/gk-restart, and `paseo schedule ls --all` lists nothing. The log of the run was moved out of the repository, to /tmp/rev7/restart-run.log.

## Proof observed
- `bash -n plans/session-orchestration/restart-run.sh`: exit 0. passed
- The file the run wrote ends with the line quoted above, which says pass and why. passed

## Differs from the task
- The script's models lines were corrected by the planning session before the run, after its form without the restart showed the fault.
- The worker did not outlive the restart: `paseo restart` ended its running turn. So the run shows that the handing session is told across a restart and records the failure truly; it does not show a result that is written across a restart being filed.

## Actions that needed a yes
- Restarting Paseo's daemon once on this host · where: 12:47:18 UTC on 2026-12-08, on the owner's "Now"
- Starting and closing throwaway Paseo sessions, and removing the throwaway workspace and project · where: workspace wks_1f096324821143ce, project prj_d0bdf152edb8f946

## What could be improved
none

## Findings
- [note] Whether a timed wake-up that is pending is restored after a restart was not seen: the failed hand-over's wake-ups were removed by the check right after the restart, and the heartbeat that fired later belonged to the second hand-over, made after it. It stays as read from Paseo's source (research entry 39) · evidence: /tmp/rev7/restart-run.log, the lines "just after the restart"
- [note] A restart of Paseo ends every worker that is in a turn; each planner is told and has to hand the work again · evidence: the same log

---

entry: 25
kind: delivery-review
record: plan-ledger
plan: session-orchestration
action: delivery-review
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: a56ad8a2d
summary: The whole change was read against the plan (31 files since 8bde219f4): the fourteen tasks are delivered and their proofs pass, the actions taken were all approved, and the live runs reach their counts; three things are open: a worker's own kit command can take its own hand-over over when its planner is closed, one line of hand-over.md is untrue since task 13, and the planned test of held work was not written
reviewer: independent · claude-bridge/claude-fable-5-2

## Proofs run
- task 1 · `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` · exit 0 · 2.9 s
    # Subtest: setWakeup that fails part-way removes the ones it made
    ok 34 - setWakeup that fails part-way removes the ones it made
      ---
      duration_ms: 33.675545
      type: 'test'
      ...
    1..34
    # tests 34
    # suites 0
    # pass 34
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2897.560322
- task 2 · `node --test --test-name-pattern "returns at once|expected time" tests/govkit/hand-return.test.mjs` · exit 0 · 6.1 s
    # Subtest: the check shows a running worker in one line with its minutes against the expected time and writes nothing; it sets a wake-up only when none lies ahead
    ok 4 - the check shows a running worker in one line with its minutes against the expected time and writes nothing; it sets a wake-up only when none lies ahead
      ---
      duration_ms: 1420.645487
      type: 'test'
      ...
    1..4
    # tests 4
    # suites 0
    # pass 4
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6095.093772
- task 3 · `node --test --test-name-pattern "stopping|next check" tests/govkit/hand-return.test.mjs` · exit 0 · 5.3 s
    # Subtest: stopping and moving the next check are forms of hand on the command line
    ok 4 - stopping and moving the next check are forms of hand on the command line
      ---
      duration_ms: 487.65188
      type: 'test'
      ...
    1..4
    # tests 4
    # suites 0
    # pass 4
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5297.257629
- task 4 · `node --test --test-name-pattern "check" tests/govkit/hand-return.test.mjs` · exit 0 · 23.7 s
    # Subtest: the check is run by the kit command: before the verb, after the first line of a card, and not by the stop, the move or the wait
    ok 13 - the check is run by the kit command: before the verb, after the first line of a card, and not by the stop, the move or the wait
      ---
      duration_ms: 2091.785737
      type: 'test'
      ...
    1..13
    # tests 13
    # suites 0
    # pass 13
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 23684.700926
- task 5 · `node --test --test-name-pattern "route starts|route refused" tests/govkit/hand-rereview.test.mjs` · exit 0 · 17.5 s
    # Subtest: route refused while a worker handed for its action is out; blocked, findings and withdrawn stop that worker first
    ok 6 - route refused while a worker handed for its action is out; blocked, findings and withdrawn stop that worker first
      ---
      duration_ms: 2576.280841
      type: 'test'
      ...
    1..6
    # tests 6
    # suites 0
    # pass 6
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 17420.880114
- task 6 · `node --test --test-name-pattern "What will be handed|exact hand line" tests/govkit/action-intent.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 0 · 2 s
    # Subtest: start: an execute whose tasks all name a worker is short, with the exact hand line; --full prints all; a task done here keeps the full start
    ok 2 - start: an execute whose tasks all name a worker is short, with the exact hand line; --full prints all; a task done here keeps the full start
      ---
      duration_ms: 1820.858529
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1985.592954
- task 7 · `node --test tests/govkit/hand-end.test.mjs` · exit 0 · 7.8 s
    # Subtest: end: an acceptance closes the workers and removes the wake-ups before the worktree goes
    ok 5 - end: an acceptance closes the workers and removes the wake-ups before the worktree goes
      ---
      duration_ms: 3089.777265
      type: 'test'
      ...
    1..5
    # tests 5
    # suites 0
    # pass 5
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7784.608592
- task 7 · `grep -n "PASEO_AGENT_ID" govkit/bin/lib/action.mjs govkit/bin/lib/hand.mjs` · exit 1 · 0 s
    (no output)
- task 8 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 8 · `grep -n "govkit next" govkit/rules/always.md` · exit 0 · 0 s
    114:  a set time, run `govkit next <name>` before anything else, in the form
- task 8 · `grep -rn -- "--wait" govkit/cards govkit/rules` · exit 0 · 0 s
    govkit/rules/ratings.md:134:has ended. Only on a host that cannot wake a session is it waited for (`--wait`).
- task 9 · `grep -n "sessions" govkit/design.md AGENTS.md govkit/trace.md` · exit 0 · 0 s
    govkit/design.md:105:| `sessions` | Which sessions exist for a piece of work, where each sits and what it is called, how work passes from one to another and comes back, and when each is closed. Its first requirements come with the wanted item `sessions-run-themselves`. |
    govkit/design.md:178:- The mechanics of sessions, worktrees and the cleanup of drafts. Commands
    AGENTS.md:281:  `model-selection`, `owner-approvals`, `records`, `research` and `sessions`.
    govkit/trace.md:126:## sessions
    govkit/trace.md:128:Its requirements come with the wanted item `sessions-run-themselves`, and
    govkit/trace.md:129:are written to `capabilities/sessions.md` when that change is accepted.
- task 9 · `grep -c "govkit next" AGENTS.md` · exit 0 · 0 s
    3
- task 10 · `paseo ls -a --label govkit-live=session-orchestration --json` · exit 0 · 0.1 s
    []
- task 10 · `paseo schedule ls --all` · exit 0 · 0.1 s
    (no output)
- task 10 · `paseo project ls --json` · exit 0 · 0.1 s
        "path": "/home/ubuntu/Dev/adr-delivery"
      },
      {
        "projectId": "prj_c310698dc7e7d3c7",
        "name": "test-offload",
        "kind": "git",
        "path": "/home/ubuntu/Dev/test-offload"
      },
      {
        "projectId": "prj_0dd48c427a71d63b",
        "name": "osgk-minimal",
        "kind": "git",
        "path": "/home/ubuntu/Dev/osgk-minimal"
      }
    ]
- task 11 · `bash -n plans/session-orchestration/restart-run.sh` · exit 0 · 0 s
    (no output)
- task 12 · `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-packets.test.mjs` · exit 0 · 64.5 s
    # Subtest: the status says of each hand-over whether its worker is out and for how long, was filed or failed
    ok 62 - the status says of each hand-over whether its worker is out and for how long, was filed or failed
      ---
      duration_ms: 1664.157991
      type: 'test'
      ...
    1..62
    # tests 62
    # suites 0
    # pass 62
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 64487.281322
- task 12 · `grep -n "wait for it: govkit hand wait" govkit/bin/lib/hand.mjs` · exit 1 · 0 s
    (no output)
- task 13 · `node --test tests/govkit/hand-return.test.mjs` · exit 0 · 38.2 s
    # Subtest: the status says of each hand-over whether its worker is out and for how long, was filed or failed
    ok 22 - the status says of each hand-over whether its worker is out and for how long, was filed or failed
      ---
      duration_ms: 1654.701141
      type: 'test'
      ...
    1..22
    # tests 22
    # suites 0
    # pass 22
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 38183.92584
- task 14 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 14 · `grep -c "does not wait" govkit/cards/planning.md govkit/cards/execute.md govkit/cards/plan-review.md govkit/cards/delivery-review.md` · exit 0 · 0 s
    govkit/cards/planning.md:2
    govkit/cards/execute.md:2
    govkit/cards/plan-review.md:1
    govkit/cards/delivery-review.md:1

## Mechanical check
- Size: 6 files changed, +24 -10 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: govkit/bin/lib/launch.mjs, tests/govkit/launch.test.mjs, tests/govkit/launch-contract.test.mjs, govkit/bin/lib/action.mjs, govkit/bin/govkit.mjs, tests/govkit/hand-rereview.test.mjs, govkit/bin/lib/deliver.mjs, tests/govkit/action-intent.test.mjs, tests/govkit/deliver.test.mjs, govkit/bin/lib/complete.mjs, tests/govkit/hand-end.test.mjs, govkit/rules/always.md, govkit/rules/ratings.md, govkit/docs/hand-over.md, govkit/docs/action-command.md, govkit/design.md, govkit/trace.md, govkit/needs.md, AGENTS.md, plans/session-orchestration/restart-run.sh, tests/govkit/hand-packets.test.mjs
- Evidence that differs from the task: task 2 (entry 8): The wake-up count (7: first plus six every ten minutes within an hour) and the starting figures (research 10, reviews and tasks 20 minutes) are my choice where the packet left them open. The `govkit hand wait` fallback still waits as before. `--minutes` with `--wait` is accepted and ignored. `--timed` on `govkit next` is named in the wake-up prompt but is not part of these tasks., task 3 (entry 9): - The stop takes an optional `--why`; without it the reason is "stopped by the session that handed it". It may be run from outside any session; only a different session is refused. - `hand again` needs the hand-over to name a session (it wakes that one) and a host with the timed wake-up. - The lock (`withHandLock`) is not named in task 3 but is needed for "one outcome" and is the one task 4.1 asks for., task 4 (entry 10): - A hand-over that names no session and is checked from a session is taken over by that session (the task only names the closed-or-gone case); a worker made outside a session otherwise has no owner. - Hand-overs in state `unknown` with no session reference are settled through `handWait` with no wait, as today. - `handWait` itself does not close the worker's session or remove wake-ups; only the check does, as 4.2 says. Printed texts that still say to wait (`retryLine`, the `worker-out` refusals) are unchanged. - The two status assertions in `hand-packets.test.mjs` changed in wording only (the task says no new case there)., task 5 (entry 11): - The existing assertion in hand-rereview "C sessions" that a plain-pi launcher with the host's session variable set prints "session: not renamed (" changed to "prints no session line": task 7.4 asks the launcher's `ownSession`, which a host that cannot name sessions answers with none. - `handed` in hand-rereview.test.mjs marks its hand-over failed so later routes in those tests are not refused (the planned refusal). - The reviewer start is guarded by `handedAtHead` and not by a record on the route; a route that is taken again finds the start record gone and is refused as not started, so a second reviewer cannot start either way., task 6 (entry 13): - The task names `govkit/bin/lib/hand.mjs` for "the lines a hand-over … print about what to do next". I changed only `retryLine` there. The "Then:" line and the refusals are left as described above. - The reviewer-already-started text is applied to any hand already made for this commit, not only one made by a route. This is the same condition `startReviewer` already checks before it starts a reviewer. No test covers the new branch; the existing tests do not reach it. - The working tree already held uncommitted edits from other tasks in these files (action.mjs, hand.mjs, govkit.mjs, and others). I edited only the lines above and did not touch them. Nothing was committed., task 7 (entry 12): - The close of a session and the removal of wake-ups are reported as `closed: …` lines by `endHands`; `removeChange` shows them as `removed:` and the failures as `kept:`. - A host that cannot name sessions (plain pi) no longer prints "session: not renamed" or the workspace-cannot-be-moved line when only the environment names a session; see task 5's entry for the one test changed because of it., task 8 (entry 15): - 8.2 and 8.3: the step itself says to hand without a wait, to tell the owner the name and the printed time and to end the turn; the rest of what the Documentation section lists is in the card's Notes under "A worker that is out", which the step names. Why: a step cannot hold a list (the card parser drops a line of a step that starts with "- " and is not one of its fields), the two review cards have no step that hands and need the same text in their Notes, and the planning card already keeps such text in Notes ("The session's profile"). - 8.1: the new bullet of rule 6 also says that a running turn finishes what it was doing first, and that the wake-up's message gives the form of the command. Without the first, rule 6 ("before anything else") and the cards ("finish what the turn was doing first") would contradict each other; the second is because the wake-up's message names `govkit next <name> --timed`. - 8.4 and 8.5: the cards also say that the command is run by hand where the route could not start the reviewer, since the route prints that case., task 9 (entry 16): - 9.6, "the count of capabilities is right": `AGENTS.md` states no count of capabilities, so nothing was changed for it. - 9.2: the rows for `next`, `start` and `status` were changed too, beside `hand` and `route`: `next` said "Reads only" and is now the command that files a result, `start` named a `--wait` line that is no longer printed, and `status` runs the check. - 9.3: the row says that the capability's first requirements come with the wanted item, as the `proportion` row does, because `capabilities/sessions.md` does not exist until the change is accepted; the trace section says the same. - The claim in `hand-over.md` that the host keeps a timed wake-up across a restart is from research entry 39 and Paseo's source; the live run of task 11 is what shows it., task 10 (entry 23): - The plain start: the kit has no switch to start without the notice. The handing session of the lost-notice runs was given an environment where the service cannot be reached, and the kit took its own fall-back to the plain start. That start is detached, and hand.json says `notice: false`. - Set-up fixes, not counted: - The project's govkit.yaml was first written with models on one line each, which the kit refuses. - The first dead address used port 1, which Node's fetch refuses as a "bad port" with no error code. The kit read this as an uncertain start, recorded two hand-overs as failed, and P took `blocked` on change search. The address was moved to port 59999 and P was told to hand the question again. That hand-over was the first counted run. - In both hang runs P moved the next check itself (`hand again --minutes 2`). The criteria allow this. So round 2 did not show "woken again without having asked"; round 1's run 2 showed it. - 10.3: both changes were set up with the fixtures (`approveIntent`, `firstLook`, `draftPlan`, a plan rated for a fresh reviewer). Run 2 used the same session as run 1. - The take-over run: W was detached so that archiving P would not close it, as in round 1. To get a commit, the owner answered Q's ask with "approve and hold". Nothing was built. - The sessions the kit started (workers and reviewers) are labelled `govkit-plan`/`govkit-unit`/`govkit-hand`, not `govkit-live=session-orchestration`. Only the handing sessions carry that label., task 11 (entry 24): - The script's models lines were corrected by the planning session before the run, after its form without the restart showed the fault. - The worker did not outlive the restart: `paseo restart` ended its running turn. So the run shows that the handing session is told across a restart and records the failure truly; it does not show a result that is written across a restart being filed.
- Open or note findings in the evidence: 8.1 [note] The wake-up prompt names `govkit next <name> --timed`; the option must exist before a wake-up can use it · evidence: hand.mjs `setWakeup` prompt, 10.1 [note] The check reads the worker's last lines with `paseo logs` on every check of a running worker, and the state with `inspect`; on a busy host six commands in five minutes make that many calls · evidence: `handCheck` in `govkit/bin/lib/hand.mjs`, 11.1 [note] The documentation and the card text that still print `--wait` in the next-command lines (`handedWork` cmd, `Who reviews`) are task 6's; the route prints `handedWork`'s command unchanged for the "run by hand" line · evidence: `govkit/bin/lib/action.mjs` `startReviewer`, `handedWork`, 13.2 [note] The status line for a worker in state unknown (`hand.mjs` about line 888) still says `run: govkit hand wait <id>`. Task 6.3 leaves `hand wait` in place only where the host cannot wake a session, so this line may need the same decision · evidence: `govkit/bin/lib/hand.mjs` 888, 15.1 [note] The plan puts the same text into four cards (task 8.2 to 8.5), which the placement guide's row 6 would put in one shared rule; done as the plan says, and offered as a follow-up above · evidence: `govkit/docs/placement.md`, "The test"; the Notes of the four cards, 15.2 [note] On plain `pi` the hand-over prints "waiting: this host cannot wake a session at a set time, so the wait is done in this command" and then "Then: govkit hand wait <id>"; the command does not itself wait, so the cards and `hand-over.md` say "names the command that waits" · evidence: `govkit/bin/lib/hand.mjs`, the end of `handRun`; `tests/govkit/hand-return.test.mjs` lines 91 and 92, 15.3 [note] No route is named in the cards as refused while a worker is out: the command refuses it and says what to do, so by the placement guide's row 1 it needs no text · evidence: `govkit/bin/lib/action.mjs`, `routeRun` (`worker-out`), 16.1 [note] `hand-over.md` grew by about 240 lines, most of them reasons the plan's Documentation section lists; the documentation standard asks that nothing readable from the code is written again, so the delivery review may want to cut the parts of "The timer" that restate what `setWakeup` does · evidence: `govkit/docs/hand-over.md`, "The timer"; `govkit/standards/documentation.md`, point 1, 16.2 [note] The needs rows A15 to A18 are new numbers in "Every action"; no row was added for the refusal of a route while a worker is out, because no card, rule or template asks for it (the requirement does, and `trace.md` has it) · evidence: `govkit/needs.md`, "Every action"; `govkit/trace.md`, `sessions`, 23.1 [note] Counted over both rounds, the lost notice has 5 passes in 6 runs and the hang 3 in 4. Each failure is a round-1 run that was already returned and settled (entry 17, finding 1, corrected by tasks 13 and 14). No run of round 2 failed · evidence: the table above, 23.2 [note] `paseo ls -a --label …` lists no session at all once the project is deleted, so the proof command cannot by itself show that the workers were archived. That was shown before the deletion, by the folder · evidence: Proof observed, 24.1 [note] Whether a timed wake-up that is pending is restored after a restart was not seen: the failed hand-over's wake-ups were removed by the check right after the restart, and the heartbeat that fired later belonged to the second hand-over, made after it. It stays as read from Paseo's source (research entry 39) · evidence: /tmp/rev7/restart-run.log, the lines "just after the restart", 24.2 [note] A restart of Paseo ends every worker that is in a turn; each planner is told and has to hand the work again · evidence: the same log, 22.1 [note] The grep half of the Proof gave 1 or more for each card before the change too (the old sentence held "does not wait"), so it does not show the new sentence; the delivery review should read the sentence itself · evidence: `git diff govkit/cards/`; task 14's Proof line, 22.2 [note] No test other than the Proof was run; a test that pins the rendered text of these cards, if there is one, is run by the delivery's check · evidence: testing standard, "Who runs what"
- Project check: `node --test tests/govkit/*.test.mjs` passed · 232.2 s
- Proof lines: task 1 c269f8bcbc6a; task 2 d83f357549db; task 3 7bb39d8d805f; task 4 5f94e337952b; task 5 43b882fa1da5; task 6 84a567dcbde8; task 7 071e2ecdcd6d; task 8 4fc1929d1364; task 9 2e8a532f3f4f; task 10 6a746eeaf7f4; task 11 83250faa7e09; task 12 3a4bfb33031d; task 13 b0fc86c512dc; task 14 6b69f25e4b9c
- Checked on: code d396a7e1158cf9fccb92b20af1603db4c9147461 · default branch 8fa81a1815c5bebc993fee6f672b628addfda4e2 · project check passed
flags: proof failed, task 7; proof failed, task 12; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; differs from the task, task 5; differs from the task, task 6; differs from the task, task 7; differs from the task, task 8; differs from the task, task 9; differs from the task, task 10; differs from the task, task 11

## What was read and what the check flagged?
Read: the packet whole in its eight parts (the purpose `sessions`, the item sessions-run-themselves, research entry 30, the plan, evidence entries 7 to 18 and 21 to 24, the mechanical check, the rules and the two standards). Beyond it, in the worktree at a56ad8a2d: the whole diff of the change against the default branch's commit 8bde219f4 for `govkit/bin/lib/launch.mjs`, `hand.mjs`, `action.mjs`, `usage.mjs`, `complete.mjs`, `deliver.mjs`, `govkit/bin/govkit.mjs`, the four cards, `rules/always.md`, `rules/ratings.md`, `docs/hand-over.md`, `docs/action-command.md`, `design.md`, `trace.md`, `needs.md`; the names of the new and changed test cases; the diff since the plan review (95175a69a) for `hand.mjs` and `restart-run.sh`; the last lines of the restart run's log (/tmp/rev7/restart-run.log); the ledger's entries 19 and 20 for the owner's words. No test was run.

What the check flagged:
- "proof failed, task 7" and "proof failed, task 12": both are the `grep` half of a Proof that must print nothing (`grep -n "PASEO_AGENT_ID" …`, `grep -n "wait for it: govkit hand wait" …`). Each printed nothing and so exited 1, which is the pass the Proof asks for. The test halves passed (5 of 5, 62 of 62). Not a failure of the delivery; see the note and the follow-up.
- "differs from the task" for tasks 2 to 11: each is answered under the tasks below. None changes the meaning.
- The check's "Size: 6 files, +24 -10" and its list "Named by a step, and not changed" count only what changed since the last plan review (95175a69a), though it says "Tasks: all". The change as a whole is 31 files, +4153 -150 (28 without the plan's own records); this review read the whole.
- Project check: passed, in 232.2 s, which is over the 180 s target of `tests/TESTING.md` (note below).

## Is each task delivered as planned?
- Task 1 (host operations, one contract): delivered. `OPERATIONS`/`operationsOf`, `ownSession`, `sessionOpen`, `closeSession`, `stopSession`, `setWakeup`/`removeWakeup`, the start with the notice through the local service with the address read from Paseo's settings, the fall-back with `notice: false` and the reason, and "uncertain" where a session may have been made. Plain `pi` answers "this host cannot …". Proof passed, 34 of 34.
- Task 2 (returns at once, expected time): delivered. `expectedMinutes` (given, the middle of five or more, else the starting figure, and it says which), the record of session, notice, expected minutes and wake-ups, `--minutes`, the `Govkit-Worker-Result` trailer. The wake-ups are seven single firings (the first, then every ten minutes for an hour), each with its time zone and an expiry; this is the worker's choice and matches the plan's table. The helpers for the recorded times are in `usage.mjs`, which the plan's Parts affected does not list (note). Proof passed, 4 of 4.
- Task 3 (stop, move the next check): delivered, with `--why` on the stop and a lock for each hand-over. Proof passed, 4 of 4.
- Task 4 (the check): delivered as written, with one hole. `checkOne` lets any session take a hand-over over when the session that made it is closed or gone, and does not except the worker of that hand-over itself. Every packet tells its worker to run `govkit record submit <plan> …`, which is a kit command for the change, so with the planner closed a worker takes its own hand-over over while it is still running: the record then names the worker as owner, the wake-ups are set for the worker, and every other session is told "shown only" for as long as the worker's session stays open (finding 1). The rest is as planned: filing once under the lock, failed without a result, the running line, a wake-up only when none lies ahead, the two choices from an hour past the first check, shown-only from a terminal or another session, `--timed`, the check after a card's first line. Proof passed, 13 of 13.
- Task 5 (two routes start the reviewer, no route passes a worker): delivered. `startReviewer` after the commit, `handedAtHead` against a second reviewer, the refusal `worker-out` before anything is written, and the stop by `blocked`, `findings` and `withdrawn`. Proof passed, 6 of 6. The planned case for held work was not written (finding 3).
- Task 6 (printed commands): delivered; what it left (the refusals, the unknown-state line) was taken by task 12. The Proof's pattern selects no case in `action-intent.test.mjs`, as the worker said; the changed assertion there ran in the project check, which passed.
- Task 7 (the end of a change): delivered. `endHands` from `removeChange` and from the withdrawal that keeps the branch; no read of the host's session variable is left in `action.mjs` or `hand.mjs` (the grep prints nothing). Proof passed, 5 of 5.
- Task 8 (cards and rules): delivered. Rule 6 has the line; the four cards carry the same paragraph "A worker that is out" (compared: identical); "What independent means" no longer hands with a wait. Putting the list in the Notes rather than in the step is sound: the step names it. Proofs passed.
- Task 9 (documents): delivered, and true of the code as it was then; one line of `hand-over.md` became untrue with task 13 (finding 2). `trace.md` has the five rows, `design.md` the row, `needs.md` A15 to A18, and the rules block in `AGENTS.md` has the new line.
- Task 10 (live runs): delivered over two rounds on Paseo 0.20.1, 18.72 of 30 dollars. Counts: a worker finishes 10 of 10; a plan recorded 3 of 3; errors at start 3 of 3; the lost notice 5 passes in 6 counted runs; the hang 3 passes in 4; the long turn 3 of 3; the open question 3 of 3; the planner closed 1 of 1, and the take-over recorded as "later" 1 of 1. The two failed runs are round 1's, returned as findings then and settled with the owner's "Approve all" (ledger entry 19: the cap raised, the timer case taken to five passes); no run of round 2 failed. The clean-up proofs show nothing left. In round 2 the lost notice was made by a service that cannot be reached, so the kit took its own fall-back; that is a fair way to have "no notice set".
- Task 11 (the restart): delivered. The script passes `bash -n`; the run's log ends "RESULT: pass: P was told or woken 2 time(s) with no prompt after the first, and the record says failed; the restart ended the worker before it wrote a result" (read in /tmp/rev7/restart-run.log). The run shows the handing session told across a restart and a true record; it does not show a pending wake-up restored, nor a result written across a restart being filed. Both are said in the evidence (entry 24) and stay as read from Paseo's source.
- Task 12 (the wait closes too, refusals name the check): delivered through `afterTakeIn`; the refusals and the unknown-state line name `govkit next <plan>` where the host can wake. Proof passed, 62 of 62; the grep prints nothing.
- Task 13 (the hand-over says not to wait; a take-over is recorded truly): delivered; read in the diff since the plan review. Proof passed, 22 of 22.
- Task 14 (the cards say not to wait): delivered. The sentence was read itself, as the worker asked: "after a hand-over, made by your command or by a route, this session ends its turn and does not wait on the worker with a command (`govkit hand wait`, a sleep, a poll of its session), also when the owner asked it to see the work through, unless the hand-over's output names the wait", the same in the four cards.

## Did anything unplanned change?
No file changed that no task names. Three changes go a little beyond their task's words and are inside its purpose:
- `govkit/bin/lib/usage.mjs` (+23 lines: `resultLine`, `parseResult`, `workerResultsIn`) is named only by task 2's Read line; it holds the reading and writing of the recorded times that 2.1 and 2.2 ask for.
- `restart-run.sh` was corrected by the planning session before its run (the models of `govkit.yaml`, one key to a line); the evidence says so.
- One existing assertion of `hand-rereview.test.mjs` ("session: not renamed" on plain `pi`) changed because plain `pi` now names no session (7.4); two status assertions of `hand-packets.test.mjs` changed in wording only.
`plans/session-orchestration/plan.md` and `ledger.md` are the change's own records.

## Was every action taken covered by an approval?
Compared: the sections "Actions that needed a yes" of entries 7 to 18 and 21 to 24, the "Actions:" lines of tasks 10 and 11, the plan's two actions, and the owner's words on the ledger (entry 19, "Approve all"; entry 24, "Now").
- Entries 17 and 23: starting, messaging, interrupting (stopping or killing a throwaway worker's process, detaching one worker) and closing throwaway Paseo sessions, and removing the throwaway workspaces and projects. Covered by the plan's first action and task 10's Actions line. The cost, 18.72 dollars, is inside the 30 the owner allowed.
- Entry 24: one restart of Paseo's daemon, at 12:47:18 UTC on the owner's "Now", and throwaway sessions, a workspace and a project made and removed. Covered by the plan's second action and task 11's Actions line. The two runs without the restart are the form step 11.2 asks for.
- Every other entry: none taken.
Nothing was taken that is not covered. One file a worker's session left outside the runs' folder (/tmp/pi-bash-5c8559adad28589b.log) was rightly not deleted.

Within its listed parts, its ratings and the requirements the item did not name (the packet's entry asks this under a heading of its own, which `govkit record submit` refuses, so it is answered here):
- Parts: every changed file is in the plan's Parts affected except `govkit/bin/lib/usage.mjs` (note 2); `tests/govkit/hand-shared.mjs` is under `tests/govkit/`.
- Ratings: nothing raised them. Risk stays middle: no check or guard is weakened, and a revert undoes it. Reach and openness are as rated.
- Other requirements: execution's "a worker returns its result and commits nothing" holds (only the handing session's command files). Distribution's refusal of an update while an agent runs in a change's worktree is untouched. The update command, named in Parts affected as a user of the launcher, was not changed and needs no change. `design.md` still says under "What the kit does not guarantee" that commands own the mechanics of sessions; that is true of the mechanics and was offered as a follow-up by task 9.

## Were the planned tests and documents made?
Tests: the three new files and the cases named for tasks 1 to 7, 12 and 13 exist and ran in the proofs and the project check. What is short of the plan's Tests section:
- "held work still has its plan reviewed" (task 5): no case takes `plan written` for held work with a launcher and sees the reviewer started; the one hold test (`hold.test.mjs`) has no launcher. Finding 3.
- "two checks at the same moment file once" and "a stop and a check at the same moment leave one outcome": the cases run the second call after the first, so the lock's waiting path is not exercised (note 4).
- The everyday run took 232.2 s against the 180 s target; the plan expected 10 to 20 s more than 160 s. It is reported, as the plan says, and fails nothing (note 6).
Documents: each planned document was written for its reader and makes its points. Checked against the code: the operations table, the fall-back, the check, who owns a hand-over, the timer, the expected time, closing. Two things are not true of what was built:
- `hand-over.md`, "A host that cannot tell or wake a session": "The timed wake-up only is missing: the notice brings it back, and the hand-over names `govkit hand wait <id>` for a notice that is lost." Since task 13 the hand-over prints "if the notice is lost, the next kit command for this change checks the worker" and no wait command. Finding 2.
- `hand-over.md`, "How it came back": "no wake-up of the hand-over had come due". The code compares with the first of the wake-ups now set, which `hand again` moves (note 3).
`hand-over.md` grew by about 240 lines; they are reasons and rejected alternatives, which the standard allows. "The timer" restates a little of `setWakeup` (the expiry, the single firings); harmless.

## Is each scenario shown by evidence?
The plan proposes no Delivered text of its own; the scenarios are the item's.

A hand-over does not hold the session that makes it
- Work is handed on: shown by the returns-at-once test and by every live run of round 2 (the session ended its turn after each hand-over).
  To check: in a planner's session ask for a piece of research; it should name the worker and a time in minutes and stop; write to it while the worker runs and it should answer.
- The expected time: shown by the expected-time test (starting figure, the middle from five, minutes given).
  To check: the line `expected: <n> minutes (…)` in the hand-over's output says "the starting figure" or "the middle of <n> recorded results"; in the live runs workers took 0.3 to 3.4 minutes against a starting figure of 10, so expect the figure to be high until five are recorded.
- The session would move on while its worker is out: shown by the route-refused test.
- A step is given up while its worker is out: shown by the same test (`blocked`, `findings`, `withdrawn`).
- A host that cannot wake a session: shown by the test of plain `pi` and of a call outside any session.

A worker's result comes back without the owner acting
- A worker finishes: shown live, 10 of 10 by the notice.
  To check: after a hand-over do nothing; within seconds of the worker ending the planner should start a turn by itself, run `govkit next <name>` and show what the worker found.
- A worker fails or is stopped: shown live, 3 of 3, and across the restart.
  To check: archive or kill a worker's session in Paseo while it runs; the planner should say at once that it failed and why, and a failed worker's session should still be in the list (after a kill; an archived one is closed by you).
- No result by the expected time: shown live (lost notice, 5 passes) and by the check tests.
  To check: hand with `--minutes 1` to a worker that takes longer; about two minutes later the planner should wake, run `govkit next <name> --timed` and say how the worker stands.
- The session does not say when to check again: shown by the tests (a wake-up set when none lies ahead; the two choices after the hour) and live once (round 1, hang run 2). After the hour no further wake-up is set (note 5).
- The handing session is busy: shown live, 3 of 3.
  To check: start a long command in the planner and let the worker end meanwhile; the command's answer should come whole, and the result be filed after it.
- A check meets a running turn: shown by the test that the check sets a wake-up ten minutes on when none lies ahead; not shown live.
- An ask is open: shown live, 3 of 3.
  To check: leave a planner's "Say yes to …" unanswered while its worker ends; it should file the result, ask nothing new and repeat the same question once.
- The handing session cannot be reached: shown by two tests and live once, for a session other than the worker. Not true when the worker itself runs a kit command for the change after its planner is closed (finding 1).
- A command from outside the handing session: shown by the test.
- A notice arrives twice: shown by the files-once test (a second check and a wait file nothing again).
- How it came back is recorded: shown by the tests and by the live commit 8ffe6f0 (`Govkit-Worker-Result: kind=research;minutes=1.9;came=later`).

A step starts the hand-over that must follow it
- A plan that needs a fresh reviewer: shown by the test and live, 3 of 3.
  To check: record a plan that needs a fresh reviewer; a session titled `plan-review · <plan>` should appear in Paseo with no further command.
- A delivery that needs a fresh reviewer: shown by the test (after the mechanical check); not live.
- Tasks: shown by the test "route never hands tasks".
- Held work: the code holds only tasks and the build, so the review is still started; no test shows the route starting it for held work (finding 3).
- A host that cannot start a session: shown by the test (no launcher, outside a session, a failed start).

A finished session is closed
- A result is filed: shown by the tests (the check and the wait) and live.
  To check: after a result is filed the worker is gone from `paseo ls` and still listed by `paseo ls -a`; `paseo logs <id>` still prints its log.
- A failed worker: shown by the tests and live (kept until the work is handed again).
- A change ends: shown by `hand-end.test.mjs` for acceptance and both withdrawals; not live.
  To check: after you accept this change, `paseo ls` should show no worker of it, `paseo schedule ls --all` no timer named `govkit-…` for it, its workspace archived, and the planner's session still there.

Every host is reached through the same operations
- A host that lacks an operation: shown by the contract test and the plain `pi` cases.
- A new host: shown by `launch-contract.test.mjs`, which runs the same cases over each adapter.

## What could be improved
- The mechanical check flags a Proof as failed when it is a `grep` that must print nothing and so exits 1 · why: two false "proof failed" flags on this delivery, which alone make a fresh review due and have to be explained by each reviewer · seen: the flags for tasks 7 and 12 of session-orchestration · for: review
- The mechanical check's "Size" and "Named by a step, and not changed" count only what changed since the last plan review, while its first line says "Tasks: all" · why: the reviewer is told 6 files and +24 lines for a change of 31 files, and is given a list of 21 files as "not changed" that the change did change · seen: the mechanical check of session-orchestration at a56ad8a2d · for: review
- The everyday test run took 232 s against its 180 s target after this change; `tests/TESTING.md` asks for a follow-up when two runs in a row are over it · why: every change waits for this run · seen: "Project check: … passed · 232.2 s" in the mechanical check · for: review
- The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's · why: a reviewer who answers every section, as the packet says, is told the result is incomplete and has to fold the answer into another section · seen: packet of delivery-review-20261208132155, "Result to fill"; the submit's answer "is not one of the template's headings" · for: review

## Findings
- [corrected] A worker can take its own hand-over over. The check runs before every kit command that names the change, and `checkOne` lets the session that runs it take a hand-over over when the session that made it is closed or gone, without excepting the hand-over's own worker. Each packet tells its worker to run `govkit record submit <plan> …`. With the planner closed (after `open` the planner sits in another workspace, so its workers are not closed with it), the worker's own command records the worker as the owner and sets the wake-ups for the worker; the worker then ends, stays open and is woken to check itself, and any other session is told "shown only" and files nothing, so the result is not filed while the worker's session is open. The scenario "The handing session cannot be reached" is then untrue. A session whose id is the hand-over's `ref` should be shown the state and write nothing, with a test · evidence: `govkit/bin/lib/hand.mjs`, `checkOne` (the `mayAct`/`takeover` lines and the running branch that calls `rewake`); `govkit/bin/govkit.mjs`, `doCheck` and `named` (`record: pos[1]`); the packet's last line · touches: delivery · why: 25.1: task 15.1 and its test: a hand-over's own worker is shown the state and writes nothing
- [corrected] `govkit/docs/hand-over.md`, "A host that cannot tell or wake a session", says that with only the timed wake-up missing "the hand-over names `govkit hand wait <id>` for a notice that is lost". Since task 13 the hand-over prints "if the notice is lost, the next kit command for this change checks the worker" and names no wait · evidence: `govkit/docs/hand-over.md`, that bullet; `govkit/bin/lib/hand.mjs`, the end of `handRun` (the `no wake-up set` line) · touches: delivery · why: 25.2: task 15.3 corrects the bullet of hand-over.md
- [corrected] The planned test "held work still has its plan reviewed" (Tests section, task 5) was not written: no case takes `plan written` for held work with a launcher and sees the reviewer started and no task handed. The scenario "Held work" is marked as confirmed by proof and has none for the route's start · evidence: `tests/govkit/hand-rereview.test.mjs` (the seven "route …" cases); `tests/govkit/hold.test.mjs` line 44, which has no launcher · touches: delivery · why: 25.3: task 15.5 adds the case for held work
- [note] The flags "proof failed, task 7" and "proof failed, task 12" are greps that must print nothing; each printed nothing and exited 1, which is the pass · evidence: the mechanical check, "Proofs run"
- [note] `govkit/bin/lib/usage.mjs` changed (+23 lines) and is not in the plan's Parts affected; task 2's Read line names it and the change is the recorded times of 2.1 and 2.2 · evidence: `git diff 8bde219f4..a56ad8a2d -- govkit/bin/lib/usage.mjs`
- [note] "After the notice" is decided against the first of the wake-ups now set (`h.wakeups.first`), which `govkit hand again` moves forward; the plan and `hand-over.md` say "no wake-up of the hand-over had come due". After a moved check, a result filed by any command that is not timed is recorded as come by the notice, also when the notice was lost · evidence: `govkit/bin/lib/hand.mjs`, `checkOne` (`notified`), `rewake`
- [note] The cases for "two checks at the same moment" and "a stop and a check at the same moment" make the second call after the first has ended; the waiting path of `withHandLock` is not exercised by any test · evidence: `tests/govkit/hand-return.test.mjs` lines 158 to 174 and 217 to 235
- [note] From an hour past the first check the check sets no further wake-up. A planner that then tells the owner, for a worker whose notice is not set or is lost, is not woken again; the requirement's "a next check lies ahead whenever a check finds a worker out" ends there, as the plan's decision "waiting must have an end" has it · evidence: `govkit/bin/lib/hand.mjs`, `checkOne` (`pastHour >= 60` returns before the wake-up is set)
- [note] The project check took 232.2 s against the 180 s target for the everyday run; the plan expected about 170 to 180 s. Reported, as the plan says, and offered as a follow-up · evidence: the mechanical check, "Project check"; `tests/TESTING.md` lines 30 to 34
- [note] The refusal `not-started` of the take-in still ends "start it again, then run govkit hand wait <id>" on a host that can wake a session, where task 12 made the other refusals name the check · evidence: `govkit/bin/lib/hand.mjs` line 625
- [note] The hand-over's last line says "the host tells this session when the worker ends" also when the notice is not set and only the timer is; there the session is woken at the first check instead. The line above it says "notice: not set" · evidence: `govkit/bin/lib/hand.mjs`, the end of `handRun`

---

entry: 26
kind: evidence
record: plan-ledger
plan: session-orchestration
action: execute
route: delivered
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: efdbcf061
summary: Task 15 done: a hand-over's own worker only sees the state, "after the notice" follows the first check as first set, the not-started refusal and the last line of the hand-over are corrected, the doc bullet is fixed, and three new cases are added.
task: 15
outcome: done
worker: tasks-20261208132716 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs` (15.1): in `checkOne`, a session whose id is the hand-over's `ref` gets `why = 'this session is the worker of this hand-over'` and `mayAct` stays false. It is shown the state and never takes over, files or sets wake-ups.
- `govkit/bin/lib/hand.mjs` (15.2): `notified` is judged by `h.firstCheck ?? h.wakeups?.first` (the first check as first set, which `hand again` does not move). The `not-started` refusal of the take-in names `govkit next <plan>` (the check) when the host can wake a session, else `govkit hand wait <id>`. The hand-over's last line says the host tells the session only when the notice is set, and otherwise that it is woken at the first check.
- `govkit/docs/hand-over.md` (15.3; reader: whoever changes the launcher or hands work on; point: policy): the bullet "The timed wake-up only is missing" now says the hand-over prints "if the notice is lost, the next kit command for this change checks the worker" and names no wait.
- `tests/govkit/hand-return.test.mjs` (15.4): two cases. The own worker runs a kit command with the handing session closed (running, and ended with a result): nothing is taken over, filed or set, and `hand.json` is byte-identical. A result filed after a moved check is recorded as `later`.
- `tests/govkit/hand-rereview.test.mjs` (15.5): "route starts the reviewer for held work": `plan written` for held work with a launcher starts one plan-review reviewer and hands no task.

## Proof observed
`node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs`: 49 tests, 49 pass, 0 fail. I did not run the new cases against the old code to see them fail. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The `not-started` refusal chooses the check on `operationsOf(l).wakeup === true` (the host can wake a session). No test pins its text, and none existed for it before. · evidence: `govkit/bin/lib/hand.mjs` `takeIn`

---

entry: 27
kind: delivery-review
record: plan-ledger
plan: session-orchestration
action: delivery-review
route: passed
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: fc17835d2
summary: Re-review of task 15: the three corrected findings are corrected in the code, the document and the tests, the proof and the project check passed, and nothing else changed; two notes, no open finding.
reviewer: independent · claude-bridge/claude-fable-5-2

## Proofs run
- task 15 · `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 0 · 57.8 s
    # Subtest: the status says of each hand-over whether its worker is out and for how long, was filed or failed
    ok 49 - the status says of each hand-over whether its worker is out and for how long, was filed or failed
      ---
      duration_ms: 1762.026471
      type: 'test'
      ...
    1..49
    # tests 49
    # suites 0
    # pass 49
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 57764.743396

## Mechanical check
- Size: 8 files changed, +68 -14 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: 26.1 [note] The `not-started` refusal chooses the check on `operationsOf(l).wakeup === true` (the host can wake a session). No test pins its text, and none existed for it before. · evidence: `govkit/bin/lib/hand.mjs` `takeIn`
- Project check: `node --test tests/govkit/*.test.mjs` passed · 223.1 s
- Proof lines: task 15 1e2ce50a372c
- Checked on: code 2bfb26e76d96d2dc8daf680358e6936b8a0561f9 · default branch 8fa81a1815c5bebc993fee6f672b628addfda4e2 · project check passed
flags: none

## What was read and what the check flagged?
The packet whole: the settlements of entry 25, the diff a56ad8a2d..fc17835d2, evidence entry 26, the mechanical check and the list of changed files. In the repository at fc17835d2: task 15 and the Tests, Documentation and "How each scenario is shown" sections of the plan; `govkit/bin/lib/hand.mjs` (`handRun`'s end, `takeIn`, `rewake`, `firstCheckOf`, `checkOne`); `ownSession` in `govkit/bin/lib/launch.mjs`; the new cases in `tests/govkit/hand-return.test.mjs` and `tests/govkit/hand-rereview.test.mjs`; `govkit/docs/hand-over.md` ("Who owns a hand-over", "How it came back", "A host that cannot tell or wake a session"). The check flagged nothing (`flags: none`); it lists the one note of the evidence (26.1). No test was run.

## Is each task delivered as planned?
Tasks 1 to 14: unchanged since entry 25. Task 15, against its diff and its proof (49 of 49 pass, exit 0):
- 15.1 delivered. In `checkOne` a session whose id is the hand-over's `ref` gets a reason before any branch that sets `mayAct` or `takeover`, so it reaches neither the take-in nor `rewake`, also when the hand-over records no handing session. It is shown the state with "shown only: this session is the worker of this hand-over".
- 15.2 delivered, three parts. "After the notice" is judged by `h.firstCheck ?? h.wakeups?.first`; `rewake` writes `firstCheck` from the record as it was before the move, so `hand again` does not shift it. The `not-started` refusal names `govkit next <plan>` where the host can wake a session and `govkit hand wait <id>` otherwise. The hand-over's last line says "the host tells this session" only when the notice is set, else "this session is woken at the first check"; that branch is reached only with the notice or the timer set, so each wording is true where it prints.
- 15.3 delivered: the bullet quotes the line the hand-over prints and names no wait.
- 15.4 delivered: two cases. Each fails on the code of a56ad8a2d by reading (the worker would take over; the moved check would give `notice`), which the worker did not observe and says so.
- 15.5 delivered: the case named "route starts the reviewer for held work" holds the work, takes `plan written` with a launcher, and sees one reviewer started and one hand-over, of unit `plan-review`.

## Did anything unplanned change?
No. Since a56ad8a2d the code, document and test changes are in the four files task 15 names (`hand.mjs`, `hand-over.md`, the two test files); the other two changed files are the plan and its ledger. The mechanical check lists no file changed without a step naming it and none named and unchanged. Each hunk is inside one of 15.1 to 15.5. The result stays within its listed parts, its ratings and every requirement the item did not name: The four files changed by task 15 are all in the plan's Parts affected. The corrections narrow who may act on a hand-over and correct printed text; they add no command, no host operation and no action on the always-ask list, so nothing raises the risk, openness or reach. The Meaning is unchanged since its approval (the packet says so), and no requirement outside the item's is touched: the changes lie in the check, the take-in's refusal text and the hand-over's last line, all parts of the `sessions` requirements this item adds.

## Was every action taken covered by an approval?
None taken. Evidence entry 26 says "none" under "Actions that needed a yes"; task 15 has no action on the always-ask list and its diff shows none (no push, install, Windows host or write outside the change's branch). For tasks 1 to 14: unchanged since entry 25.

## Were the planned tests and documents made?
- Tests: the three cases task 15 plans are written and were run in the proof and in the project check (passed, 223.1 s). The case entry 25 found missing, "held work still has its plan reviewed", now exists. The other planned tests: unchanged since entry 25.
- Documents: the bullet of `govkit/docs/hand-over.md` is corrected and true of what the hand-over prints. "How it came back" in the same document already says "no wake-up of the hand-over had come due", which the code now follows. One sentence is no longer complete, see the first note. The other documents: unchanged since entry 25.

## Is each scenario shown by evidence?
Three scenarios depend on the corrections; all three are confirmed by proof in the plan, so no line for the owner is added:
- "The handing session cannot be reached": shown. The earlier case shows another session taking the hand-over over and filing; the new case shows that the hand-over's own worker does not, running and ended with a result, with `hand.json` byte-identical, no wake-up set, nothing archived. The untruth entry 25 found is gone.
- "Held work": shown by the new case for the route's start, with `tests/govkit/hold.test.mjs` for nothing being built.
- "How it came back is recorded": shown, now also after a moved check (recorded as `later`).
Every other scenario, each `To check:` line for the scenarios the owner confirms, and the Delivered text: unchanged since entry 25.

## What could be improved
- The everyday test run is over its target: 223.1 s and 232.2 s against 180 s · why: the plan said a run over the target is reported and offered as a follow-up, and no budget is raised by this plan · seen: the mechanical check, "Project check", here and in entry 25; `tests/TESTING.md` · for: new

## Findings
- [note] `govkit/docs/hand-over.md` ("Who owns a hand-over", lines 277 to 281) and `govkit/docs/action-command.md` (line 49) say that when the handing session is closed or gone "the session that next runs a kit command for the change takes it over", and do not say that the hand-over's own worker is excepted, as the code now does · evidence: `govkit/bin/lib/hand.mjs`, `checkOne` (`own.id === h.ref`); those lines
- [note] The exception for the own worker rests on the worker's session id (`PASEO_AGENT_ID`) being the hand-over's `ref`. The stub shows it; no live run was made after the correction, and none was planned for task 15 · evidence: `govkit/bin/lib/launch.mjs`, `ownSession`; `tests/govkit/hand-return.test.mjs`, the own-worker case
- [note] The three corrected lines of entry 25 (25.1, 25.2, 25.3) are corrected as their settlements say; the notes of entry 25 on "after the notice", the `not-started` refusal and the hand-over's last line are met by 15.2 · evidence: the diff a56ad8a2d..fc17835d2

---

entry: 28
kind: completion
record: plan-ledger
plan: session-orchestration
action: completion
route: accepted
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Approve all
base: eb8899e57
summary: accepted: A session that hands work to a worker no longer waits for it: it tells you the worker's name and how long it should take, and ends its turn, so you ca
outcome: accepted

## Scenarios
- sessions-run-themselves · A hand-over does not hold the session that makes it · Work is handed on: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · A hand-over does not hold the session that makes it · The expected time: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · A hand-over does not hold the session that makes it · The session would move on while its worker is out: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes in the project check on the merged tree, and the counted live runs of task 10 (ledger, evidence of task 10, both rounds)
- sessions-run-themselves · A hand-over does not hold the session that makes it · A step is given up while its worker is out: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes in the project check on the merged tree, and the counted live runs of task 10 (ledger, evidence of task 10, both rounds)
- sessions-run-themselves · A hand-over does not hold the session that makes it · A host that cannot wake a session: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes in the project check on the merged tree, and the counted live runs of task 10 (ledger, evidence of task 10, both rounds)
- sessions-run-themselves · A worker's result comes back without the owner acting · A worker finishes: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · A worker's result comes back without the owner acting · A worker fails or is stopped: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · A worker's result comes back without the owner acting · No result by the expected time: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · A worker's result comes back without the owner acting · The session does not say when to check again: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes in the project check on the merged tree, and the counted live runs of task 10 (ledger, evidence of task 10, both rounds)
- sessions-run-themselves · A worker's result comes back without the owner acting · The handing session is busy: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · A worker's result comes back without the owner acting · A check meets a running turn: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes in the project check on the merged tree, and the counted live runs of task 10 (ledger, evidence of task 10, both rounds)
- sessions-run-themselves · A worker's result comes back without the owner acting · An ask is open: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · A worker's result comes back without the owner acting · The handing session cannot be reached: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes in the project check on the merged tree, and the counted live runs of task 10 (ledger, evidence of task 10, both rounds)
- sessions-run-themselves · A worker's result comes back without the owner acting · A command from outside the handing session: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes in the project check on the merged tree, and the counted live runs of task 10 (ledger, evidence of task 10, both rounds)
- sessions-run-themselves · A worker's result comes back without the owner acting · A notice arrives twice: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes in the project check on the merged tree, and the counted live runs of task 10 (ledger, evidence of task 10, both rounds)
- sessions-run-themselves · A worker's result comes back without the owner acting · How it came back is recorded: confirmed by proof · accepted on the proof: `node --test tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes in the project check on the merged tree, and the counted live runs of task 10 (ledger, evidence of task 10, both rounds)
- sessions-run-themselves · A step starts the hand-over that must follow it · A plan that needs a fresh reviewer: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · A step starts the hand-over that must follow it · A delivery that needs a fresh reviewer: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "route starts|route refused" tests/govkit/hand-rereview.test.mjs` passes, and the new cases carry those words in their names
- sessions-run-themselves · A step starts the hand-over that must follow it · Tasks: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "route starts|route refused" tests/govkit/hand-rereview.test.mjs` passes, and the new cases carry those words in their names
- sessions-run-themselves · A step starts the hand-over that must follow it · Held work: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "route starts|route refused" tests/govkit/hand-rereview.test.mjs` passes, and the new cases carry those words in their names
- sessions-run-themselves · A step starts the hand-over that must follow it · A host that cannot start a session: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "route starts|route refused" tests/govkit/hand-rereview.test.mjs` passes, and the new cases carry those words in their names
- sessions-run-themselves · A finished session is closed · A result is filed: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · A finished session is closed · A failed worker: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "check" tests/govkit/hand-return.test.mjs` passes, and the new cases carry that word in their names
- sessions-run-themselves · A finished session is closed · A change ends: confirmed by owner · observed: not observed: Approve all
- sessions-run-themselves · Every host is reached through the same operations · A host that lacks an operation: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` passes, the new cases included
- sessions-run-themselves · Every host is reached through the same operations · A new host: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` passes, the new cases included

## Waived
none

## Follow-ups raised
Twenty-three, listed by `govkit follow-up list --plan session-orchestration`: twenty open on the owner's words ("Yes", "Yes to both …", "Approve all"), for sessions, review, records, research, execution, planning, authority and model-selection; two done with this change (hand-wait-could-also-close-the-filed-wor-20261208, hand-json-came-reads-notice-for-a-result-20261208); one dropped as the same point filed twice (worker-results-written-as-blockquotes-ar-20261208).

## Not accepted
none

## Integrated
- Merged: eb8899e57 (change/session-orchestration) into main
- sessions: added R1 · A hand-over does not hold the session that makes it
- sessions: added R2 · A worker's result comes back without the owner acting
- sessions: added R3 · A step starts the hand-over that must follow it
- sessions: added R4 · A finished session is closed
- sessions: added R5 · Every host is reached through the same operations
- Items delivered: sessions-run-themselves
