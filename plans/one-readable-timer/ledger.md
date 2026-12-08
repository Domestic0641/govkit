# Plan ledger: one-readable-timer

---

entry: 1
kind: approval
record: plan-ledger
plan: one-readable-timer
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Yes to all
base: 6f2bd9a32
summary: A worker that is out shows as one worker and one timer
approved: meaning
checked: 2026-12-08T14:16:25.894Z
recorded: 2026-12-08T14:26:45.596Z

## Approved
The Meaning part of plans/one-readable-timer/plan.md as checked (fingerprint 8bc7816a4080).
## Shown to the owner
### Wanted: A worker that is out shows as one worker and one timer

**Why**

While a worker is out, Paseo's app shows seven timers with names like `govkit-research-20261208140022-3` under its planner and does not show the worker at all, so you cannot see what is running.

**What changes**

- A running worker shows in Paseo's app under the planner that handed it the work, and leaves when its result is filed.
- Each worker that is out has one timer line, not seven, named `check`, then the kind of work, then the change.
- The timed check keeps its times: first at twice the expected time, then every ten minutes, ending an hour after the first.
- Moving the next check, stopping a worker and ending a change leave no timer behind, as now.

**Why this is the least that does it**

One visible worker and one named timer is the least that tells you what is running. Paseo cannot hide a timer, so one line is the fewest there can be while the timed check stays.

**Added requirement, in sessions**

#### Requirement: A worker that is out can be seen
While a worker is out, the host shows the worker and at most one timed check for it, each under a name a person can read.

##### Scenario: A worker is running
- WHEN a session has handed work to a worker on a host that lists a session's workers
- THEN the worker is listed under that session by its role and the change, and is no longer listed once its result is filed

##### Scenario: The timed check
- WHEN a worker is out and its timed check is set
- THEN the host lists one timer for it, named `check`, then the kind of work, then the change, and none once the result is filed, the worker is stopped or the change ends

##### Scenario: The next check is moved
- WHEN the session moves the next check of a worker that is out
- THEN the host still lists one timer for that worker

**Not included**

- Hiding the timer: Paseo lists every active timer of a session, and nothing in its code leaves one out.
- Any change to when a check comes or to what the planner does at one.
- Workers started the old way, without the finish notice, on a host that cannot tell a session.

### Parts affected

- govkit/bin/lib/launch.mjs: a worker started with the finish notice is created without the background mark, so that the host lists it under the session that handed the work on; the timed wake-up of a session is one timer under a given name, which can be moved in place · used by: every hand-over
- govkit/bin/lib/hand.mjs: a hand-over sets one timer named check, then the kind of work, then the change; the check, the move of the next check, the stop and the end of a change keep it to one and remove it; its printed lines name one timer · used by: planning, the reviews and execute
- tests/govkit/: the cases that pin seven wake-ups and their names follow, and cases for the one timer, its name, its move in place and the creation without the background mark are added · used by: the project's check
- govkit/docs/hand-over.md: "The timer" and the launcher's operations say one named timer and how it is moved, and that a worker shows under its planner · used by: whoever changes the launcher

### Tasks

1. One named timer for a worker that is out, and a worker the host lists
   - a worker created with the finish notice is created without the background mark
   - the timed wake-up of a session is ONE timer under the name it is given: first set for the first check and for the later ten-minute times that fall in the same hour, with no limit on its runs and an expiry ten minutes after the last check (an hour after the first); it can be moved in place to a new set of times, and where it cannot be moved (it has ended, or the new time lies past its expiry) it is removed and one new timer is set
   - a hand-over sets that one timer, named `check`, then the kind of work, then the change, and its record holds the one id, the first check and the time the checks end
   - a check that finds the worker still running moves the timer to every ten minutes until the checks end, so that a firing lost to a running turn is followed by the next; the move of the next check moves the same timer; a taken result, a stop and the end of a change remove it; no path leaves two timers for one hand-over
   - the hand-over's printed lines name the one timer and the first check
   - the wake-up cases follow: one timer, its name as given, its times and expiry, the move in place and the fall-back to remove and set; the request for a worker with the notice carries no background mark
   - every case that counted seven wake-ups counts one, and cases are added for the name, for a check that moves the timer to every ten minutes, and for no second timer after a move
   - "The timer" and the launcher's operations say what is now true: one named timer, how it is moved, when it ends, and that a worker shows under its planner
2. One live look on this host
   - in a throwaway repository under /tmp with this change's code, one throwaway session hands a one-line research question with the kit's command; while the worker is out, `paseo schedule ls --all` lists exactly one timer for that session, named `check · research ·` and the change, and `paseo ls -a --json` shows the worker with the handing session as its parent and without the background mark
   - the next check is moved once with the kit's command and still one timer is listed; when the result is filed none is listed and the worker is archived
   - everything made is removed (sessions archived, workspace archived, project deleted, folder deleted), and the evidence lists what was made and that it is gone, with the two listings quoted

### The ratings

- Risk: low: The timed check keeps its times and a result still comes back by the notice or by any kit command; a fault shows at the first hand-over, and reverting undoes it
- Openness: low: The owner chose one named timer and a visible worker; research tried the ways Paseo offers and one fits
- Reach: low: Two functions of the launcher and the hand-over's use of them, their tests and one document

After your yes: it is built by a worker, checked, merged and published as the project's policy says, and you get a report.

### Actions that need your yes

1. Starting and closing two or three throwaway sessions in Paseo on this host, with one timer, in one hidden workspace, and removing them and the workspace and project they make: Paseo is outside the change's branch, and one live look is the only proof that Paseo lists one timer under the new name and a worker without the background mark. On the cheapest model; nothing existing is touched.

### If you say yes

- The wanted item is recorded: A worker that is out shows as one worker and one timer (workers-out-are-visible).
- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
none open
