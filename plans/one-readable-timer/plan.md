# Plan: one-readable-timer

Items: workers-out-are-visible
Risk: low: The timed check keeps its times and a result still comes back by the notice or by any kit command; a fault shows at the first hand-over, and reverting undoes it
Openness: low: The owner chose one named timer and a visible worker; research tried the ways Paseo offers and one fits
Reach: low: Two functions of the launcher and the hand-over's use of them, their tests and one document

## Parts affected
- `govkit/bin/lib/launch.mjs`: a worker started with the finish notice is created without the background mark, so that the host lists it under the session that handed the work on; the timed wake-up of a session is one timer under a given name, which can be moved in place · used by: every hand-over
- `govkit/bin/lib/hand.mjs`: a hand-over sets one timer named `check`, then the kind of work, then the change; the check, the move of the next check, the stop and the end of a change keep it to one and remove it; its printed lines name one timer · used by: planning, the reviews and execute
- `tests/govkit/`: the cases that pin seven wake-ups and their names follow, and cases for the one timer, its name, its move in place and the creation without the background mark are added · used by: the project's check
- `govkit/docs/hand-over.md`: "The timer" and the launcher's operations say one named timer and how it is moved, and that a worker shows under its planner · used by: whoever changes the launcher
- Evidence read: the research report of this plan (how the seven wake-ups are made, which tests pin them, live trials on Paseo 0.20.1 of one heartbeat with a list of minutes, of `paseo heartbeat update`, and of two children that differ only in the background mark; the app's code for its lists); the owner's screenshot of 2026-12-08 (seven "Heartbeat" lines and no worker).

## Actions that need a yes
- Starting and closing two or three throwaway sessions in Paseo on this host, with one timer, in one hidden workspace, and removing them and the workspace and project they make: Paseo is outside the change's branch, and one live look is the only proof that Paseo lists one timer under the new name and a worker without the background mark. On the cheapest model; nothing existing is touched.

## Tasks

### 1. One named timer for a worker that is out, and a worker the host lists
Realizes: A worker that is out can be seen
Read: `govkit/bin/lib/launch.mjs` (`createAgentRequest`, `cronAt`, `wakeTimes`, `setWakeup`, `removeWakeup`), `govkit/bin/lib/hand.mjs` (`handRun` where the wake-up is set and its lines printed, `wakePrompt`, `wakeTimesOf`, `firstCheckOf`, `dropWakeups`, `handAgain`, `rewake`, `handCheck`, the end of a change), `tests/govkit/launch.test.mjs` (the `setWakeup` cases), `tests/govkit/launch-contract.test.mjs`, `tests/govkit/hand-return.test.mjs` (every case that counts seven), `tests/govkit/hand-shared.mjs` (the fake Paseo), `govkit/docs/hand-over.md` ("The timer"), the research report of this plan in the research record on the records branch (its sections 2 and 4: which cron lines Paseo takes, that a timer has no start time, that `paseo heartbeat update --cron` moves one in place and cannot change its expiry, that a dropped firing is counted)
Actions: Starting and closing two or three throwaway sessions in Paseo on this host, with one timer, in one hidden workspace, and removing them and the workspace and project they make
- 1.1 `govkit/bin/lib/launch.mjs`: a worker created with the finish notice is created without the background mark
- 1.2 `govkit/bin/lib/launch.mjs`: the timed wake-up of a session is ONE timer under the name it is given: first set for the first check and for the later ten-minute times that fall in the same hour, with no limit on its runs and an expiry ten minutes after the last check (an hour after the first); it can be moved in place to a new set of times, and where it cannot be moved (it has ended, or the new time lies past its expiry) it is removed and one new timer is set
- 1.3 `govkit/bin/lib/hand.mjs`: a hand-over sets that one timer, named `check`, then the kind of work, then the change, and its record holds the one id, the first check and the time the checks end
- 1.4 `govkit/bin/lib/hand.mjs`: a check that finds the worker still running moves the timer to every ten minutes until the checks end, so that a firing lost to a running turn is followed by the next; the move of the next check moves the same timer; a taken result, a stop and the end of a change remove it; no path leaves two timers for one hand-over
- 1.5 `govkit/bin/lib/hand.mjs`: the hand-over's printed lines name the one timer and the first check
- 1.6 `tests/govkit/launch.test.mjs`: the wake-up cases follow: one timer, its name as given, its times and expiry, the move in place and the fall-back to remove and set; the request for a worker with the notice carries no background mark
- 1.7 `tests/govkit/hand-return.test.mjs`: every case that counted seven wake-ups counts one, and cases are added for the name, for a check that moves the timer to every ten minutes, and for no second timer after a move
- 1.8 `govkit/docs/hand-over.md`: "The timer" and the launcher's operations say what is now true: one named timer, how it is moved, when it ends, and that a worker shows under its planner
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/hand-end.test.mjs` passes
Where: a worker

### 2. One live look on this host
Realizes: A worker that is out can be seen
Read: the research report of this plan (its method: one hidden workspace, always name the workspace, the session's id in the environment of the kit's command), `tests/govkit/fixtures.mjs` (how a throwaway repository with the kit is built), `govkit/bin/lib/hand.mjs` as task 1 left it
Actions: Starting and closing two or three throwaway sessions in Paseo on this host, with one timer, in one hidden workspace, and removing them and the workspace and project they make
- 2.1 (no file): in a throwaway repository under /tmp with this change's code, one throwaway session hands a one-line research question with the kit's command; while the worker is out, `paseo schedule ls --all` lists exactly one timer for that session, named `check · research ·` and the change, and `paseo ls -a --json` shows the worker with the handing session as its parent and without the background mark
- 2.2 (no file): the next check is moved once with the kit's command and still one timer is listed; when the result is filed none is listed and the worker is archived
- 2.3 (no file): everything made is removed (sessions archived, workspace archived, project deleted, folder deleted), and the evidence lists what was made and that it is gone, with the two listings quoted
Proof: the evidence quotes the two listings of 2.1 with one timer line and the worker's `background: false`, and `paseo schedule ls --all` after 2.3 lists no timer the run made
Where: a worker

### 3. A timer near the end of an hour comes again too
Realizes: A worker that is out can be seen
Read: the ledger's delivery review entry (its first open finding and its note on `rewake`), `govkit/bin/lib/launch.mjs` (`timerTimes`, `setWakeup`, the move in place), `govkit/bin/lib/hand.mjs` (`rewake`), `tests/govkit/launch.test.mjs` (the wake-up cases), `tests/govkit/hand-return.test.mjs`, the research report of this plan in the research record on the records branch (section 2: a timer takes an IANA time zone, a cron line is a cross product of its fields and has no start time)
Actions: none
- 3.1 `govkit/bin/lib/launch.mjs`: the one timer first set for a hand-over always carries the first check and at least two later ten-minute times, whatever minute of the hour the first check falls on, and no time before the first check; one way that keeps one line is to write the line in a time zone whose clock is half an hour off the host's when the first check falls in the second half of the hour, so that the first check and the times after it lie in one clock hour of that zone; its expiry stays ten minutes after the last check
- 3.2 `govkit/bin/lib/hand.mjs`: before a new timer is set in place of an old one, the removal of the old one is checked, and where it failed the hand-over's record keeps the old id and says so, so that no hand-over is left with two timers unknown to its record
- 3.3 `tests/govkit/launch.test.mjs`: cases for a first check at minute 57, at minute 30 and across midnight: each line holds the first check and at least two later ten-minute times as real moments, and none earlier
- 3.4 `tests/govkit/hand-return.test.mjs`: one case: a removal that fails leaves the old id in the record and sets no second timer
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/hand-return.test.mjs` passes
Where: a worker

