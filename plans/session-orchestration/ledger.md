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
