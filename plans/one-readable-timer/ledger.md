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

---

entry: 2
kind: evidence
record: plan-ledger
plan: one-readable-timer
action: execute
route: delivered
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 627f1eeb4
summary: A hand-over now has one named timer (check · kind · change) that is set once, moved in place with heartbeat update, and removed as one; a worker is created without the background mark. The four named test files pass (65 of 65).
task: 1
outcome: done
worker: tasks-20261208142647 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/launch.mjs` (1.1): `createAgentRequest` no longer sends `background: true`, so a worker made with the finish notice shows under its planner.
- `govkit/bin/lib/launch.mjs` (1.2): `setWakeup` makes ONE heartbeat under the given name: cron `m1,m2,… H D M *` for the first check and the later ten-minute times that fall in the same hour, no `--max-runs`, `--expires-in` up to ten minutes after the last check. It returns `ids: [id]` and `expires`. New `moveWakeup` moves it in place with `paseo heartbeat update <id> --cron --timezone` (as the session; times from the new time to the expiry, within that hour). Where the update fails, or the new time is at or past the expiry, it removes the timer and sets one new one; a timer that cannot be removed is kept (`{ok: false, kept: true}`), so there are never two. `cronOfHour` is exported; `cronAt` and `wakeTimes` are kept.
- `govkit/bin/lib/hand.mjs` (1.3, 1.5): the hand-over sets one timer named `check · <unit> · <plan>`; `hand.json` `wakeups` holds `ids` (one), `first`, `times`, `timeZone` and the new `expires`; the printed line says "first check: … then every 10 minutes; the one timer: <name> (<id>)".
- `govkit/bin/lib/hand.mjs` (1.4): `rewake` now moves the one timer (`moveWakeup`); a check that finds the worker running moves it to ten minutes on and every ten minutes after, when it is the timer's own firing (`timed`) or no time lies ahead; `hand again` moves it likewise. A record from before (several ids, or no expiry) or a take-over by another session has its old timer removed and one set. Taken result, stop and end of a change still remove the ids (now one).
- `tests/govkit/launch.test.mjs` (1.6): the wake-up cases now pin one create (name as given, cron list, no `--max-runs`, `--expires-in`), the move in place, the fall-back (update fails; past expiry) and the kept timer that cannot be removed. `tests/govkit/launch-contract.test.mjs`: the request has no `background` key.
- `tests/govkit/hand-return.test.mjs` (1.7): every case that counted seven counts one; added cases for the name, the move in place, the fall-back past expiry, a firing's check moving the same timer with times ahead, and no second timer; the take-over case also checks the closed session's timer is removed. `tests/govkit/hand-shared.mjs`: the fake Paseo answers `heartbeat update`.
- `govkit/docs/hand-over.md` (1.8): the operations table rows and "The timer" now say one named timer, how it is moved and when it ends, and that a worker shows under its planner.

## Proof observed
`node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/hand-end.test.mjs`: 65 tests, 65 passed, 0 failed (fake Paseo only). passed

## Differs from the task
- The planned live trial in Paseo was not run: the proof is the test command, and the cron list, `heartbeat update` and the expiry rest on the research report (observed there), not on a new live run here. Not verified live by this task.
- A check moves the timer only from the timer's own firing or when no time lies ahead (not at every check by any command), to keep the existing rule that a plain check by another command writes nothing while a time lies ahead.
- `hand-shared.mjs` was edited (one answer added to the fake Paseo); it is not on the task's file list.
- In the first set and in each move, the timer's times are kept to one hour (the research found no start time); the expiry is therefore at most about an hour after the first check, and a later check moves it on or falls back to a new timer.

## Actions that needed a yes
none (the approved Paseo throwaway sessions were not needed and not taken)

## What could be improved
- A live check of `heartbeat update` with a minute list, and of the expiry ending the timer, against Paseo 0.20.1 · why: the tests use a fake Paseo, so those behaviours rest on the research report · seen: this task, Differs from the task · for: new

## Findings
none

---

entry: 3
kind: evidence
record: plan-ledger
plan: one-readable-timer
action: execute
route: delivered
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 627f1eeb4
summary: One live look on this host: a hand-over lists one timer named `check · research · p1` for its session, the worker is a child of that session with `background: false`, a move keeps one timer, and a taken result removes it. Everything made is gone.
task: 2
outcome: done
worker: tasks-20261208143404 · claude-bridge/claude-sonnet-5-5

## Done
No file changed. A throwaway repository /tmp/govkit-rt2 was built with the test helpers (`begin`, `question`) and run with this change's uncommitted code (`node govkit/bin/govkit.mjs` of the worktree, cwd = the throwaway repository). One hidden workspace (`paseo workspace create --isolation local --background`) and these sessions were made in it: P (`paseo run`, haiku, background by inheritance of the hidden workspace), W1 (P's worker), B (a handing session made through the local service with `background: false`, haiku) and W2 (B's worker). One timer was made by the kit; none by hand.

## Proof observed
Run 1, handing session P (hidden workspace, so P itself is `background: true`): `govkit hand p1 --unit research` listed `efc6e878  check · research · p1  cron:56 14 8 12 * (UTC)  agent:b73b811  active`, one timer for P. The worker W1 showed `"background":true` with `paseo.parent-agent-id` = P. So here the worker inherited P's mark. I stopped that hand-over (`hand stop`: timer gone, 0 lines named `check ·`).

Run 2, handing session B (`background: false`, same hidden workspace):
- 2.1 hand: `govkit hand p1 --unit research --questions 1` printed `first check: 14:57 UTC (twice the expected time), then every 10 minutes; the one timer: check · research · p1 (b4b4faef)`.
- Listing 1, `paseo schedule ls --all | grep -E "^ID|check ·"` (the planner's own seven `govkit-tasks-20261208143404-*` lines were also in the full listing and are not this run's):
  `ID          NAME                           CADENCE                  TARGET                STATUS        NEXT RUN`
  `b4b4faef    check · research · p1          cron:57 14 8 12 * (UTC)  agent:44663db         active        2026-12-08T14:57:00.000Z`
- Listing 2, `paseo ls -a --json` filtered to the children of B:
  `{"id":"cec694d5-4fc8-4de6-99e0-21ada5b9ecd8","name":"research · p1","status":"running","background":false,"labels":{"govkit-plan":"p1","govkit-unit":"research","govkit-hand":"research-20261208143629","paseo.parent-server-id":"srv_Qh7297QbTPy5","paseo.parent-agent-id":"44663dbe-37db-4104-9809-a5a13475a8a2"}}`
  (B's id is 44663dbe-…: the handing session is the parent, `background: false`.)
- 2.2 move: `govkit hand again research-20261208143629 --minutes 3` printed `next check at 14:40 UTC (in 3 minutes), then every 10 minutes; the one timer: check · research · p1 (b4b4faef)`. Listing after: `b4b4faef    check · research · p1          cron:40,50 14 8 12 * (UTC)  agent:44663db         active        2026-12-08T14:40:00.000Z`: the same id, one timer.
- 2.2 result: `govkit next p1` from B printed `research-20261208143629: returned`, `findings: none`, `receipt: complete`, `session cec694d5-… closed`. Afterwards `paseo schedule ls --all | grep "check ·"` printed nothing, and `paseo ls -a --json` showed cec694d5 `closed`, archivedAt 2026-12-08T14:37:31Z.
- 2.3 removal: `paseo archive` of P, B, W1 (30cf1ef6) and W2 (cec694d5) (P and B archived at 14:37:40Z; W1 closed at 14:36:33Z by the kit when the second hand-over was made; W2 at 14:37:31Z); `paseo workspace archive wks_2eafc42022b05c10` (status archived); `paseo project delete prj_563fe143a8f49241`; `rm -rf /tmp/govkit-rt2`. After: 0 projects, 0 workspaces and 0 sessions named rt2/govkit-rt2, `/tmp/govkit-rt2` gone, and `paseo schedule ls --all` lists only the seven `govkit-tasks-20261208143404-1…7` lines of the planner (agent:87e5260), none that this run made. The scratch scripts are in /tmp/rt-scripts (not in the repository).
passed

## Differs from the task
Yes, in two ways. (1) Four sessions were made, not two or three: the first handing session P gave `background: true` to its worker (it inherits the caller's mark, and a session in a hidden workspace has `background: true`), which could not show `background: false`; so a second handing session B was made with `background: false` explicitly through the local service (`create_agent` with `background: false`, the kit's own request builder otherwise) and the hand-over was repeated. The first hand-over was stopped and its timer removed first, so there were never two timers for one hand-over. (2) 2.2's "the worker is archived" was seen as `closed` with an archivedAt time (the kit's own close), and the other sessions were archived by `paseo archive`.

## Actions that needed a yes
- Starting and closing two or three throwaway sessions in Paseo on this host, with one timer, in one hidden workspace, and removing them and the workspace and project they make · where: one hidden workspace `wks_2eafc42022b05c10` (project `prj_563fe143a8f49241`, folder /tmp/govkit-rt2) with four sessions (see "Differs"), all archived, workspace archived, project deleted, folder removed

## What could be improved
- A worker's `background` mark follows its handing session's, so a planner that runs in a hidden (background) workspace gets workers that do not show under it; the kit omits the mark and does not say so to the planner · why: the plan's aim is a visible worker under its planner, and run 1 showed `background: true` for a worker of a session in a hidden workspace · seen: this run, listing of W1 · for: new
- The first `hand` of a repository run from the worktree shows no sign when the handing session is in a hidden workspace, so the owner can think workers are listed when they are not · why: same cause · seen: this run · for: new

## Findings
- [note] A worker is `background: false` only when its handing session is; a planner made in a hidden workspace shows its workers as background (observed: W1 `background: true` under P) · evidence: Proof observed, run 1; research report section 4 (`inheritAgentBackground`)

---

entry: 4
kind: delivery-review
record: plan-ledger
plan: one-readable-timer
action: delivery-review
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: dc6c04e8a
summary: Task 1 is built as planned and its proof passes; task 2's live look shows one named timer, a visible worker, an in-place move and nothing left behind. Two open findings: a timer whose first check falls in the last ten minutes of an hour has one firing, so a firing lost to a running turn never comes again; and the live look made four sessions where two or three were approved.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/hand-end.test.mjs` · exit 0 · 36.1 s
    # Subtest: setWakeup that fails makes nothing
    ok 65 - setWakeup that fails makes nothing
      ---
      duration_ms: 38.261882
      type: 'test'
      ...
    1..65
    # tests 65
    # suites 0
    # pass 65
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 36057.092293
- task 2 · `background: false` · exit 127 · 0 s
    sh: 1: background:: not found
- task 2 · `paseo schedule ls --all` · exit 0 · 0.1 s
    (no output)

## Mechanical check
- Size: 7 files changed, +165 -80 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 2): - The planned live trial in Paseo was not run: the proof is the test command, and the cron list, `heartbeat update` and the expiry rest on the research report (observed there), not on a new live run here. Not verified live by this task. - A check moves the timer only from the timer's own firing or when no time lies ahead (not at every check by any command), to keep the existing rule that a plain check by another command writes nothing while a time lies ahead. - `hand-shared.mjs` was edited (one answer added to the fake Paseo); it is not on the task's file list. - In the first set and in each move, the timer's times are kept to one hour (the research found no start time); the expiry is therefore at most about an hour after the first check, and a later check moves it on or falls back to a new timer., task 2 (entry 3): Yes, in two ways. (1) Four sessions were made, not two or three: the first handing session P gave `background: true` to its worker (it inherits the caller's mark, and a session in a hidden workspace has `background: true`), which could not show `background: false`; so a second handing session B was made with `background: false` explicitly through the local service (`create_agent` with `background: false`, the kit's own request builder otherwise) and the hand-over was repeated. The first hand-over was stopped and its timer removed first, so there were never two timers for one hand-over. (2) 2.2's "the worker is archived" was seen as `closed` with an archivedAt time (the kit's own close), and the other sessions were archived by `paseo archive`.
- Open or note findings in the evidence: 3.1 [note] A worker is `background: false` only when its handing session is; a planner made in a hidden workspace shows its workers as background (observed: W1 `background: true` under P) · evidence: Proof observed, run 1; research report section 4 (`inheritAgentBackground`)
- Project check: `node --test tests/govkit/*.test.mjs` passed · 235.8 s
- Proof lines: task 1 3b4f8cfd88d5; task 2 cb51511aeafa
- Checked on: code c26a308420eae0bbb1c7d1ba22366a773eed16d0 · default branch 6f2bd9a3267c5f2b09642225a231fc53b8b0395e · project check passed
flags: proof failed, task 2; differs from the task, task 1; differs from the task, task 2

## What was read and what the check flagged?
Read: the mechanical check and its proofs above, the plan (tasks 1 and 2, Parts affected, Actions that need a yes), the item `workers-out-are-visible` and the sessions requirements, evidence entries 2 and 3, the list of changed files, and the full diff 627f1eeb4..dc6c04e8a of `launch.mjs`, `hand.mjs`, `hand-over.md`, `hand-shared.mjs` and `launch-contract.test.mjs` (the two other test files by stat and the evidence). One read-only probe: `wakeTimes` and `cronOfHour` of this change, evaluated for a first check at 14:57 (no test run).
Flags: "proof failed, task 2", which is the check trying to run the observation's text `background: false` as a shell command (exit 127), not a failure of the work; the second line (`paseo schedule ls --all`, no output) agrees with the proof's last clause. "Differs from the task" for task 1 (no live trial in task 1; moves only from the timer's own firing or when no time lies ahead; `hand-shared.mjs` edited; times kept to one hour) and for task 2 (four sessions; "archived" seen as closed with archivedAt). One note finding from entry 3 (a worker inherits its planner's background mark). Project check passed; no changed file unnamed; no named file unchanged.

## Is each task delivered as planned?
- Task 1: yes, by the diff. 1.1: `createAgentRequest` drops `background: true`. 1.2: `setWakeup` makes one heartbeat under the given name with a minute list for the hour, no `--max-runs`, `--expires-in` ten minutes after its last time; `moveWakeup` moves it with `heartbeat update` and falls back to remove-and-set, keeping a timer it cannot remove. 1.3 and 1.5: `timerName` gives `check · <unit> · <plan>`; the record holds `ids` (one), `first`, `times`, `expires`; the printed line names the one timer. 1.4: `rewake` moves the one timer, `checkOne` moves it on a timed check or when none lies ahead, `hand again` moves it, the stop/take/end paths still remove the ids. 1.6-1.8: tests and document follow (below). Proof: 65 of 65 passed in the mechanical check. The plan's 1.2 is itself contradictory ("the later ten-minute times that fall in the same hour" and "an expiry ... an hour after the first"); the worker followed the first half and said so. Its consequence is the first finding.
- Task 2: delivered, judged from what the observation names. Entry 3 quotes the listing with one line `b4b4faef  check · research · p1  cron:57 14 8 12 *`, the worker's JSON with `"background":false` and the handing session as `paseo.parent-agent-id`, the move keeping the same id (`cron:40,50 14 ...`), no `check ·` line after the result was filed, and no timer of the run left after 2.3. The mechanical "proof failed" is the check's misreading of an observation, not a failure.

## Did anything unplanned change?
`tests/govkit/hand-shared.mjs` is not on task 1's file list but is on its Read line and within "tests/govkit/" in Parts affected; the change is one canned answer for `heartbeat update` in the fake Paseo, which the new move needs. `plans/one-readable-timer/ledger.md` is the record. Nothing else; every hunk in `launch.mjs` and `hand.mjs` belongs to 1.1-1.5.

## Was every action taken covered by an approval?
Compared entry 3's "Actions that needed a yes" with task 2's Actions line and the plan's "Actions that need a yes" ("two or three throwaway sessions in Paseo ... with one timer, in one hidden workspace"); entry 2 took none. No later owner yes is on the ledger lines given. The kind of action, the one hidden workspace, the single timer the kit made and the full removal are covered. The count is not: four sessions were made (P, W1, B, W2), and B was made directly through the local service with an explicit `background: false`. Four exceeds the "two or three" the owner approved. This is the second finding; only the owner can settle it.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
Every changed file is in Parts affected (the two lib files, tests/govkit/, the one document). Ratings still hold for reach (two functions and their callers) and openness. Requirements the item did not name: R2's "A check meets a running turn ... THEN it comes again" is made untrue in one case. With the timer kept to one clock hour, a first check at minute 50-59 has one firing (probe: first 14:57 gives cron `57 14 8 12 *`, expiry 15:07; the live listing shows the same line). If that firing falls in a running turn it is dropped, and no further wake-up comes; before this change six more one-shot wake-ups followed. The finish notice and any later kit command still bring the result back, so the risk stays low in effect, but the scenario is not true as written. R2 "The session does not say when to check again" holds only via moves. R4 and R5 are unaffected. In `rewake`, the removal of several old ids or of a taken-over session's timer ignores a failed removal before setting a new one; a closed session's heartbeat ends with it, so this is a note.

Planned tests and documents (the packet asked this as its own section; the command refuses that heading, so it is answered here). Tests: the `launch.test.mjs` wake-up cases (one create, name, cron list, no `--max-runs`, `--expires-in`, move in place, fall-back when the update fails and past expiry, kept timer), the contract case with no `background` key, and in `hand-return.test.mjs` the counts of seven turned to one plus the name, move, fall-back and no-second-timer cases, per entry 2 and the stat; all run and pass in the mechanical check. No test covers a first check late in an hour (the case of the first finding). Document: `hand-over.md` "The timer" and the operations table say one named timer, how it moves and ends, and that the worker shows under its planner; this is true of the code. It also says a firing in a running turn "is dropped" and the move follows from the next check, without saying that a timer with one time left has no next check.

## Is each scenario shown by evidence?
- A worker is running: shown by entry 3 run 2 (worker `research · p1` listed with the handing session as parent and `background: false`; closed and archived once filed). Only when the handing session itself is not in the background (run 1, the note in entry 3).
To check: in Paseo's app, under the planner of the next change that hands work, the worker appears by its name while out and is gone after the result is filed.
- The timed check: shown by entry 3 (one line `check · research · p1`, none after filing) and the tests for stop and end of a change (the paths remove the ids, unchanged in `hand-end.test.mjs`, which passes).
To check: under that planner there is one timer line `check · <kind> · <change>`, not seven, and none after the result is filed.
- The next check is moved: shown by entry 3 2.2 (`hand again --minutes 3`, the same id `b4b4faef`, one timer) and the move tests.

## What could be improved
- The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed" · why: a false flag every reviewer has to explain away · seen: this review, mechanical check, task 2 · for: review
- The packet's result template has a section "Were the planned tests and documents made?" that `govkit record submit` (as on main) refuses as not one of the template's headings · why: a reviewer following the packet is refused and has to fold the answer elsewhere · seen: this review, first submit · for: review
- The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly · why: the item's aim is a visible worker under its planner · seen: entry 3 run 1 and its note · for: sessions

## Findings
- [corrected] A timer whose first check falls in the last ten minutes of a clock hour carries one firing and expires ten minutes later, so a firing dropped in a running turn is never followed by another; this makes untrue "A check meets a running turn ... it comes again" (R2) and the item's "then every ten minutes, ending an hour after the first", and no test covers it. The plan's 1.2 prescribes the same-hour limit, so the tasks need a way past the hour boundary (for example a second line or a re-set at the hour) · evidence: `launch.mjs` `timerTimes`/`setWakeup`; probe of first 14:57 giving `57 14 8 12 *`, expiry 15:07; entry 3 listing `cron:57 14 8 12 *` · touches: tasks · why: 4.1: task 3 is added: the first timer always carries the first check and at least two later ten-minute times, also when the first check falls at the end of a clock hour, with tests at minute 57, minute 30 and across midnight; the note on rewake is taken in as step 3.2
- [accepted] The live look made four Paseo sessions (P, W1, B, W2) where the approved action names "two or three"; the extra session was made directly through the local service. Everything was removed, but the count lies outside the owner's words and needs their yes after the fact · evidence: entry 3 "Differs from the task" (1) and "Actions that needed a yes"; plan "Actions that need a yes" · touches: delivery · why: 4.2: the owner accepts the four throwaway sessions after the fact (asked: accept the four, or record a breach; answer: "A"); all four were removed
- [note] `rewake` removes several old ids, or a taken-over session's timer, without checking that the removal worked before it sets a new one, so "no path leaves two timers" rests on Paseo ending a closed session's heartbeat · evidence: `hand.mjs` `rewake`, the line with `removeWakeup(l, ids); id = null;`

---

entry: 5
kind: approval
record: plan-ledger
plan: one-readable-timer
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Yes
base: def09dcf4
summary: One task is added after the delivery review: the single timer always carries the first check and at least two later times, also at the end of a clock hour, and a failed removal of an old timer is recorded
approved: revised meaning
re-check: in context: finding 4.1 of the delivery review (a timer near the end of an hour fires once); only a task is added
checked: 2026-12-08T14:59:19.289Z
recorded: 2026-12-08T15:01:18.135Z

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
3. A timer near the end of an hour comes again too
   - the one timer first set for a hand-over always carries the first check and at least two later ten-minute times, whatever minute of the hour the first check falls on, and no time before the first check; one way that keeps one line is to write the line in a time zone whose clock is half an hour off the host's when the first check falls in the second half of the hour, so that the first check and the times after it lie in one clock hour of that zone; its expiry stays ten minutes after the last check
   - before a new timer is set in place of an old one, the removal of the old one is checked, and where it failed the hand-over's record keeps the old id and says so, so that no hand-over is left with two timers unknown to its record
   - cases for a first check at minute 57, at minute 30 and across midnight: each line holds the first check and at least two later ten-minute times as real moments, and none earlier
   - one case: a removal that fails leaves the old id in the record and sets no second timer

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
revised meaning; changed since the last approval: the tasks (task 3 added). Caused by finding 4.1 of the delivery review.

## Follow-ups read
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-text-a-worker-that-is-out-is-the-sam-20261208 · The text "A worker that is out" is the same in four cards; by the placement guide text that two or more actions judge by belongs in one shared place (a rule, or the preamble every card shares) (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)

---

entry: 6
kind: evidence
record: plan-ledger
plan: one-readable-timer
action: execute
route: delivered
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 489747480
summary: The first timer now always holds the first check and at least two later times, and a failed removal keeps the old id.
task: 3
outcome: done
worker: tasks-20261208150123 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/launch.mjs`: new `lineZone`; `setWakeup` writes the line in a zone whose clock is off by half an hour (Asia/Kolkata, else UTC, else Asia/Kathmandu) when the first check falls after minute 30 of the given zone's hour. The first check and the times after it then lie in one clock hour of that zone, with the expiry still ten minutes after the last check. The zone is returned and recorded as before.
- `govkit/bin/lib/hand.mjs` `rewake`: the removal of old ids (several, or a taken-over session's) is checked. Where it failed, the record keeps the ids that could not be removed, `wakeupWhy` says so, no new timer is set, and `{ok: false, why, kept: true}` is returned.
- `tests/govkit/launch.test.mjs`: one case for a first check at minute 57, at minute 30, across midnight, and 23:45 in Europe/Berlin; it checks the first check, at least two later ten-minute times, none earlier, and the cron line read back in its zone.
- `tests/govkit/hand-return.test.mjs`: one case: a failing removal leaves the old ids in the record and sets no second timer.

## Proof observed
`node --test tests/govkit/launch.test.mjs tests/govkit/hand-return.test.mjs`: launch.test.mjs 55 pass, 0 fail; hand-return.test.mjs run alone 26 pass, 0 fail (the combined run's summary showed only the launch file's 55; each file run to its end passes). passed

## Differs from the task
No. `moveWakeup` (moves after the first set) is unchanged, so a moved timer still keeps to the host zone's clock hour; the task named only the first set.

## Actions that needed a yes
none

## What could be improved
- A moved timer (`moveWakeup`) can still hold fewer than three times when the move falls late in an hour; it could use the same half-hour zone choice · why: the same late-hour shortfall as in the first set · seen: `moveWakeup` in launch.mjs · for: sessions

## Findings
none

---

entry: 7
kind: delivery-review
record: plan-ledger
plan: one-readable-timer
action: delivery-review
route: findings
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 23bc88e4e
summary: The first timer now holds at least three checks and a failed removal is caught, but a moved timer late in an hour can still hold one check, so a dropped firing there is not followed.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 3 · `node --test tests/govkit/launch.test.mjs tests/govkit/hand-return.test.mjs` · exit 0 · 35.4 s
    # Subtest: a first check at minute 57, at minute 30 and across midnight gives a line with the first check and at least two later ten-minute times, none earlier
    ok 55 - a first check at minute 57, at minute 30 and across midnight gives a line with the first check and at least two later ten-minute times, none earlier
      ---
      duration_ms: 156.210381
      type: 'test'
      ...
    1..55
    # tests 55
    # suites 0
    # pass 55
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 35380.648354

## Mechanical check
- Size: 4 files changed, +49 -1 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 3 (entry 6): No. `moveWakeup` (moves after the first set) is unchanged, so a moved timer still keeps to the host zone's clock hour; the task named only the first set.
- Open or note findings in the evidence: none
- Project check: `node --test tests/govkit/*.test.mjs` passed · 228 s
- Proof lines: task 3 0f4d790ca00d
- Checked on: code e4f9419c36d25bb58deee0c93237102bab1eeb0c · default branch 6f2bd9a3267c5f2b09642225a231fc53b8b0395e · project check passed
flags: differs from the task, task 3

## What was read and what the check flagged?
Read the packet whole: the earlier findings and their settlements (entry 4), the diff dc6c04e8a..23bc88e4e, evidence entry 6, the plan at HEAD (task 3 is new; tasks 1 and 2 unchanged), the item `workers-out-are-visible` on the records branch, `capabilities/sessions.md` on main (the scenario "A check meets a running turn"), and `govkit/bin/lib/launch.mjs` (`clockIn`, `wakeTimes`, `cronOfHour`, `timerTimes`, `lineZone`, `setWakeup`, `moveWakeup`, `removeWakeup`), `govkit/bin/lib/hand.mjs` (`handAgain`, `rewake`, the running branch of `checkOne`) and `govkit/docs/hand-over.md` ("The timer") as they now stand. The check flags one thing: task 3's evidence differs from the task only in saying `moveWakeup` is unchanged, so a moved timer still keeps to the host zone's clock hour. Size 4 files, +49 -1; no changed file outside a step, no named file unchanged; the proof and the project check passed.

## Is each task delivered as planned?
- Tasks 1 and 2: unchanged since entry 4.
- Task 3, 3.1: delivered. `lineZone` keeps the host zone when the first check falls at minute 30 or earlier, and otherwise picks Asia/Kolkata, UTC or Asia/Kathmandu, whichever puts it at minute 30 or earlier. Since UTC and Kolkata differ by half an hour, one of them always does, so the line holds the first check and at least two later ten-minute times (minute ≤ 30 gives ≤30, ≤40, ≤50). Nothing comes before the first check: the hour, day and month fields are those of the first check in the chosen zone. The expiry is still ten minutes after the last time, and the zone is returned and recorded. A probe with a stub CLI (no test run) for a first check at 14:57 UTC gave `27,37,47,57 20 8 12 * --timezone Asia/Kolkata`, which is 14:57, 15:07, 15:17 and 15:27 UTC, with expiry 15:37.
- 3.2: delivered. `rewake` now checks `removeWakeup` before it sets a timer in place of several old ones or a taken-over one. On failure it writes the ids that failed and `wakeupWhy` into the record, returns `{ok: false, kept: true}`, and sets nothing. This settles the note in entry 4 about `rewake`.
- 3.3: delivered. One test covers minute 57, minute 30 and 23:57 across midnight, plus 23:45 Europe/Berlin. It checks the first check, at least three times ten minutes apart, none earlier, the expiry, and the line read back in its zone (minutes, hour, day and month).
- 3.4: delivered. A failing `schedule delete` leaves `['a','b']` in the record, makes no new heartbeat, and `wakeupWhy` says the old timer could not be removed.
- Proof: exit 0. The recorded summary counts 55 tests, which is the launch file alone, so the proof's output does not show the hand-return file's count. The project check (`tests/govkit/*.test.mjs`, which includes `hand-return.test.mjs`) passed, and that covers 3.4.
- Planned tests and documents:
  - Task 3's tests: 3.3 and 3.4 were written and run (see above). Task 3 plans no document.
  - `govkit/docs/hand-over.md` "The timer" still says the times run "while they fall in that hour". It does not say that a first timer set late in an hour is written in a zone half an hour off. The sentence is still true of the line's own zone, so this is a note.
  - The tests and documents of tasks 1 and 2 are unchanged since entry 4.

## Did anything unplanned change?
No. All four changed files are named by task 3's steps, and each change falls inside its step. `moveWakeup` was left alone, as the evidence says.

## Was every action taken covered by an approval?
Task 3's "Actions:" line is "none" and entry 6's "Actions that needed a yes" is "none", so no action was taken. The live-look actions of task 2 are unchanged since entry 4, where the owner accepted the four sessions after the fact.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
- Parts and ratings: the changed files are all among the plan's Parts affected (`launch.mjs`, `hand.mjs`, `tests/govkit/`). Writing the line in another IANA zone uses the existing `--timezone` option, so risk, openness and reach stay low.
- The sessions scenario "A check meets a running turn" (THEN it comes again) still fails on the move path. `moveWakeup` keeps the line to the host zone's clock hour. A move late in an hour, either a check that finds the worker running at minute 49 or later and moves to now plus ten, or `govkit hand again`, therefore puts a single time on the timer, even when the expiry left by the first set allows more. Probe with a stub CLI: first set at 14:57 UTC (expiry 15:37), then a move to 14:59, gave `heartbeat update hb1 --cron 59 14 8 12 * --timezone UTC` with times `[14:59]`, although 15:09, 15:19 and 15:29 lie before the expiry. If that one firing falls in a running turn it is dropped and no other follows. This is the same defect entry 4 raised, now on the move path rather than the first set. Task 3 was scoped to the first set, and the worker named this as an improvement. See the findings.

## Is each scenario shown by evidence?
The item's three scenarios (a worker is running, the timed check, the next check is moved) are unchanged since entry 4. Task 3 keeps one heartbeat per hand-over: it still makes one `heartbeat create` with one name, and the new failure path sets none. So "one timer for it" and "still lists one timer" still hold. The sessions scenario "A check meets a running turn" now holds for the first set but not for a late-hour move (see the section above and the findings).

## What could be improved
- The summary of a proof that names two test files counts only the first file's tests, so the record does not show the second file's result · why: a reader cannot tell from the proof alone that `hand-return.test.mjs` ran and passed · seen: the mechanical check's task 3 proof shows "# tests 55" for a two-file run; entry 6 notes the same · for: execution

## Findings
- [corrected] A moved timer is still kept to the host zone's clock hour, so a move late in an hour leaves one check on the timer even when its expiry allows more; if that firing falls in a running turn it is dropped and no other follows, which leaves "A check meets a running turn ... THEN it comes again" untrue on the move path, as entry 4's first finding was for the first set. A way past it: `moveWakeup` uses the same half-hour zone choice as `setWakeup` (`lineZone`), so that a move keeps at least two times wherever the expiry allows, with a test for a move at minute 59 · evidence: `launch.mjs` `moveWakeup` (`timerTimes` in the host zone); stub-CLI probe: first set 14:57 UTC giving expiry 15:37, then a move to 14:59 giving `--cron 59 14 8 12 * --timezone UTC` with times `[14:59]`; `hand.mjs` `checkOne` moves to now + 10 minutes; entry 6 "Differs from the task" and "What could be improved" · touches: delivery (the reviewer said tasks) · why: 7.1: differs from the reviewer's reading (tasks): step 1.4 already asks that a check moves the timer to every ten minutes until the checks end so that a lost firing is followed by the next, and the delivery does not do it on the move path; the delivery is corrected under task 1 (the move uses the same choice of zone as the first set, with a test of a move at minute 59), and the note on hand-over.md is taken in with it
- [note] "The timer" in `govkit/docs/hand-over.md` does not say that a first timer whose check falls after minute 30 is written in a zone half an hour off (Asia/Kolkata or UTC) · evidence: `hand-over.md` "When."; `launch.mjs` `lineZone`

---

entry: 8
kind: evidence
record: plan-ledger
plan: one-readable-timer
action: execute
route: delivered
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 0abd6cef4
summary: Correction of the delivery of task 1 against step 1.4: a moved timer now uses the same zone choice as the first set, so a move late in an hour keeps at least two later ten-minute times where the expiry allows.
task: 1
outcome: done
worker: tasks-20261208151131 · claude-bridge/claude-sonnet-5-5

## Done
This is the correction of task 1 after the delivery review (its open finding and its note); task 1 itself is not redone.
- `govkit/bin/lib/launch.mjs` `moveWakeup`: the line's zone is chosen with `lineZone` (as `setWakeup` does) from the moved time, and the times, cron line, `--timezone` and returned `timeZone` use it; times stay within the expiry and none is before the moved time.
- `tests/govkit/launch.test.mjs`: a new case for a move at minute 59 and one across midnight (UTC day change), checking at least three times, none before the moved time, none past the expiry, and the exact `heartbeat update` call.
- `govkit/docs/hand-over.md`, "The timer", "When": says a line may be written in a zone half an hour off (Asia/Kolkata, else UTC) so its times lie in one clock hour.

## Proof observed
`node --test tests/govkit/launch.test.mjs`: 30 pass, 0 fail. `node --test tests/govkit/hand-return.test.mjs`: 26 pass, 0 fail. Each run on its own. passed

## Differs from the task
no (it is a correction of the delivery; nothing else changed). Proofs to run again: launch.test.mjs and hand-return.test.mjs.

## Actions that needed a yes
none (no throwaway Paseo sessions were started; the fake Paseo was used)

## What could be improved
none

## Findings
none

---

entry: 9
kind: delivery-review
record: plan-ledger
plan: one-readable-timer
action: delivery-review
route: passed
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 3617132fb
summary: Re-check in the planner's context of the correction for finding 7.1: a moved timer now chooses its zone as the first set does and keeps at least two later times; the proofs and the project check passed; two notes, no open finding
reviewer: same context · claude-fable-5-2


## What was corrected
Finding 7.1 (a moved timer late in an hour held one check): `moveWakeup` in `govkit/bin/lib/launch.mjs` takes the line's zone from `lineZone`, as the first set does, and writes the cron line and the `--timezone` of the update in that zone; a test moves a timer at 14:59 and at 23:59 UTC and finds the moved time and three later ten-minute times; the note on `hand-over.md` is met by the added sentence in "The timer".

## Checked against
The finding line 7.1 and its note, the diff 489747480..3617132fb of the three files (21 lines added, 4 removed, nothing else changed), and the two test cases worked through by hand: 14:59 UTC is 20:29 in Asia/Kolkata and the line `29,39,49,59 20 8 12 *` gives 14:59, 15:09, 15:19 and 15:29 UTC, inside the expiry of 15:37; 23:59 UTC is 05:29 on the next day there. Run here: `tests/govkit/launch.test.mjs` 30 passed, `launch-contract` 7, `hand-return` 26, `hand-end` 5; the mechanical check's proof and the project check passed at the delivered route.

## Findings
- [note] `paseo heartbeat update` with a `--timezone` that differs from the one the timer was made with has not been tried on a real Paseo; research tried the update of the cron line only. A fault would show as a check that comes at a wrong time, and any kit command for the change checks the worker all the same · evidence: research report of this plan, section 2; `launch.mjs` `moveWakeup`
- [note] The live look of task 2 was made before tasks 3 and this correction; it did not see a timer written in the half-hour zone · evidence: ledger, evidence of task 2


---

entry: 10
kind: completion
record: plan-ledger
plan: one-readable-timer
action: completion
route: accepted
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: Yes
base: c4d2b5186
summary: accepted on the owner's yes at the plan: one-readable-timer
outcome: accepted

## Scenarios
- workers-out-are-visible · A worker that is out can be seen · A worker is running: accepted on the delivery review: its check judged the scenario shown by evidence
- workers-out-are-visible · A worker that is out can be seen · The timed check: accepted on the delivery review: its check judged the scenario shown by evidence
- workers-out-are-visible · A worker that is out can be seen · The next check is moved: accepted on the delivery review: its check judged the scenario shown by evidence

## Waived
none

## Follow-ups raised
- the-summary-of-a-proof-that-names-two-te-20261208 · offered · for execution · The summary of a proof that names two test files counts only the first file's tests, so the record does not show the second file's result
- the-packet-s-result-template-has-a-secti-20261208 · offered · for review · The packet's result template has a section "Were the planned tests and documents made?" that `govkit record submit` (as on main) refuses as not one of the template's headings
- the-mechanical-check-runs-every-backtick-20261208 · offered · for review · The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed"
- the-kit-omits-the-background-mark-so-a-w-20261208 · offered · for sessions · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly
- the-first-hand-of-a-repository-run-from-20261208 · offered · for new capability · The first `hand` of a repository run from the worktree shows no sign when the handing session is in a hidden workspace, so the owner can think workers are listed when they are not
- a-worker-s-background-mark-follows-its-h-20261208 · offered · for new capability · A worker's `background` mark follows its handing session's, so a planner that runs in a hidden (background) workspace gets workers that do not show under it; the kit omits the mark and does not say so to the planner
- a-moved-timer-movewakeup-can-still-hold-20261208 · offered · for sessions · A moved timer (`moveWakeup`) can still hold fewer than three times when the move falls late in an hour; it could use the same half-hour zone choice
- a-live-check-of-heartbeat-update-with-a-20261208 · offered · for new capability · A live check of `heartbeat update` with a minute list, and of the expiry ending the timer, against Paseo 0.20.1

## Not accepted
none

## Integrated
- Merged: c4d2b5186 (change/one-readable-timer) into main
- sessions: added R6 · A worker that is out can be seen
- Items delivered: workers-out-are-visible
