# Plan: parallel-research-workers

Items: research-workers-run-side-by-side
Risk: middle: It relaxes the one-worker guard of the hand-over and adds locks to the take-in; a fault could lose a report, but it shows at the next check and the kit's tests cover the paths
Openness: low: The item fixes the behaviour scenario by scenario; the research names the one gate and the draft race, so the design follows from them
Reach: middle: Four dependent parts in use: the hand command, the take-in and timed check, the route refusal, and one card step with the hand-over guide

## Executive summary
- A planner can hand research questions to a second or third worker while the first is still out, as long as no question goes to two workers at once.
- Every report that comes back is kept whole, even when two come back at the same moment: taking a result into the change's research draft is done under a lock.
- Each research worker's timed check and session are named by its questions, so the two can be told apart in the app, and one worker's check no longer moves the other's timer.
- A route refused while workers are out names every one of them.
- Tasks and reviews stay one worker at a time, and none runs beside research.
- Left out: tasks or reviews side by side, a cap on the number of research workers, handing several workers in one command.

## Parts affected
- `govkit/bin/lib/hand.mjs`: the gate on a second hand-over (per unit, over every checkout, with a held-question check and a lock per change), the take-in into the research draft (under a lock of the drafts folder), the timer and session names of a research worker, and which timers a timed check moves · used by: `govkit hand`, `govkit next`, `govkit hand wait`, every command that checks workers first
- `govkit/bin/lib/action.mjs`: the route's refusal while workers are out names all of them · used by: `govkit route`
- `govkit/cards/planning.md`: the research step says independent questions may go to several workers at once · used by: every planning session
- `govkit/docs/hand-over.md`: "One worker at a time for a target", "The timer" and "Not carried" say research may run side by side and the rest stays one at a time · used by: readers of the guide
- `govkit/PLAN.md`: the lines that say one worker at a time for a change and that the per-target lock is not carried are squared with research side by side and the short lock · used by: sessions reading the kit's plan
- `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/hand-rereview.test.mjs`: tests of the new behaviour, and the timer names they pin today · used by: the project's check
- Evidence read: the research report on one worker at a time (#80), which read the code paths, the tests that pin them with their run times, and the two follow-ups the item takes up; no run log bears on it, since nothing runs side by side today.

## Actions that need a yes
- none: the work edits the kit's code, one card, one guide and its tests in this change; no Windows host, install, push outside the publishing setting or other project is involved.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Hand-over gate | `handRun`, the refusal loop | research beside research allowed unless a question is held; every other pair refused as today; reads every checkout; held under a lock per change from the check until the hand-over is written |
| Take-in | `takeIn`, appending to `research.report.md` | read, append and receipt under one lock of the drafts folder |
| Names | `timerName`, the worker's session title | a research worker's carry its question numbers, e.g. `check · research 1,2 · <plan>` |
| Timed check | `checkOne` | moves the timer only of a worker whose own first check has come |
| Route refusal | `action.mjs` worker-out | names every worker out |

## Simpler alternatives considered
- Only relaxing the gate for research: rejected, because two results taken in by two commands at once can lose one (report #80, point 2), two `hand` calls in one turn race past the check, and two timers would carry the same name; each of those breaks a scenario of the item.
- One command that hands several workers (which would avoid the race of two `hand` calls): the item leaves it out; a lock is smaller.

## Decisions

### A question is held while its worker is out or its result waits
- **Choice:** a research worker holds its questions while it is running, while its start is uncertain, and while its result waits to be taken in; a hand-over naming any held question is refused, naming the worker and its questions. With no `--questions`, all questions are meant, so the hand-over is refused when any is held, and the refusal suggests `--questions`.
- **Why:** it keeps a paid result from being thrown away, as today's gate does, and needs no mark written on the question draft.
- **Rejected:** handing only the questions not held when none are named: it silently changes what the planner asked for.

### A lock per change around the hand-over, and one per drafts folder around the take-in
- **Choice:** the same kind of lock the hand-over already uses (a file holding the process id, a dead holder loses it, at most half a minute's wait), once around the check-and-write of a hand-over and once around the read-append-receipt of a draft.
- **Why:** it reuses tested code and closes both races the research found.
- **Rejected:** a lock over all of `govkit next`: it would also stall unrelated checks.

### A timed check moves only the timers that have come due
- **Choice:** at a timed check, a running worker's timer is moved only when its own first check has come.
- **Why:** the wake-up names the change, not the worker, so today one worker's firing moves every other worker's timer, pulling a fresh worker's first check forward.
- **Rejected:** naming the worker in the wake-up command: it changes the command's interface for no gain in the item.

## Risks and assumptions
- Assumes: two research workers only read and each writes its own result file in its own folder (checked: report #80, point 6).
- Assumes: the route, the stop of all workers on giving up, status, the check of every worker and the usage lines already loop over several workers (checked: report #80, point 1).
- Assumes: Paseo shows two timers and two sessions of one change side by side; the fake launcher stands in for it in the tests, and the owner sees them at acceptance (not checked)
- Risk: a lock left by a crashed command stops a hand-over or a take-in → a holder whose process is gone loses the lock, and a live one is waited for at most half a minute, then refused as retry-safe with nothing written.
- Assumes: a question is held by its position in the questions draft, which is appended to and not reordered while workers are out (checked: the card only appends questions; report #80, point 3)
- Risk: a relaxed gate lets a task or review run beside research → tests for both directions of the refusal.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| research-workers-run-side-by-side | Several research workers can be out for one change at once | A second worker while the first is out | Two research workers of one change out at once in the app, and both reports in the change's research afterwards | owner |
| research-workers-run-side-by-side | Several research workers can be out for one change at once | A question already held | A second hand-over of a question already out is refused, naming the worker that holds it, and nothing starts | proof |
| research-workers-run-side-by-side | Several research workers can be out for one change at once | Two reports come back together | Two reports that end together are both in the research, each whole | proof |
| research-workers-run-side-by-side | Several research workers can be out for one change at once | Tasks and reviews stay one at a time | A task or review handed while research is out (or the other way round) is refused as today | proof |
| research-workers-run-side-by-side | Several research workers can be out for one change at once | A route waits for every worker | A route taken while workers are out is refused, naming each of them | proof |
| research-workers-run-side-by-side | Several research workers can be out for one change at once | Timers told apart | Each research worker's timer in the app is named by its questions | owner |

## Not included
- Tasks or reviews run side by side, a cap on the number of research workers, and handing several workers in one command (the item's own boundary).
- The plan-free hand-over (item general-hand-over, delivered) keeps its own state and is not touched.
- Rewording requirement R6 of sessions: its timer "named `check`, then the kind of work, then the change" stays true with "research 1,2" as the kind of work.
- Rewording requirement R4 of research ("a research worker", singular): it stays true per worker.

## Research relied on
- `#80`: one unit-blind refusal in `handRun` is the only gate; the take-in appends with no lock over the draft; nothing marks a question as handed; two timers would share one name and a timed check moves every worker's timer; the route layer already loops over every worker.

## Tasks

### Tests
- Research beside research on other questions starts, a held question is refused naming its worker, and tasks or reviews are refused beside research and research beside them · a loosened gate letting units mix or a question go twice · one fake-launcher test per case in the file that already pins the gate; a held lock is released by a child process after a short time, so no test waits out the half-minute limit · task 1
- Two results of one change taken in by two take-ins both land whole in the research draft, and a held draft lock makes the second wait · the lost entry of the two-process race · a fake-launcher test with two hand-overs and a lock held by a live process, cheapest faithful stand-in for a real race, the lock released by a child process after a short time · task 2
- A research timer and session carry their question numbers, a timed check leaves a not-yet-due worker's timer alone, and the route refusal names every worker · two timers with one name, one worker's firing moving another's, a refusal naming one of two · extend the existing timer and route tests · task 3

### Documentation
- `govkit/docs/hand-over.md` · readers of the hand-over guide · policy · research workers may be out side by side, each on its own questions; tasks and reviews stay one at a time, and why (one working folder, one review slot); a research timer is named by its questions and a timed check moves only timers come due · task 4
- `govkit/PLAN.md` · sessions working on the kit · policy · one worker at a time now holds for tasks and reviews only, and the short locks are not the per-target lock left out · task 4

### 1. The hand-over lets research run beside research on other questions
Realizes: Several research workers can be out for one change at once
Read: `govkit/bin/lib/hand.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-shared.mjs`
Actions: none
- 1.1 `govkit/bin/lib/hand.mjs`: the refusal loop in `handRun` reads the hand-overs of every checkout; a research hand-over beside research hand-overs that are out is refused only when it names a question one of them holds (running, start uncertain, or result waiting), and the refusal names that worker and its questions; every other pair of units is refused as today; the refusal texts that existing tests pin ("then run govkit next p1", "unknown (daemon down)", "result is waiting: run govkit next p1 first") are kept
- 1.2 `govkit/bin/lib/hand.mjs`: from that check until the hand-over's record is written, the hand-over holds a lock per change, one file under the repository's common git folder so that every checkout of the change finds the same one, so two `hand` calls made at once cannot both pass it, and a hand-over's folder is made so that two in the same second cannot take one id
- 1.3 `tests/govkit/hand-packets.test.mjs`: tests show a second research worker on other questions starting, a held question refused with nothing started, a task or review refused beside research, research refused beside a task, and a second hand-over waiting on a held change lock
Proof: `node --test --test-name-pattern "side by side" tests/govkit/hand-packets.test.mjs` passes
Where: a worker

### 2. Two results taken in together are both kept whole
Realizes: Several research workers can be out for one change at once
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/hand-return.test.mjs`
Actions: none
- 2.1 `govkit/bin/lib/hand.mjs`: in `takeIn`, the read of the research draft, the append and the receipt run under one lock of the drafts folder, and the unused `taking` mark is gone
- 2.2 `tests/govkit/hand-return.test.mjs`: a test files two research results of one change and finds both entries whole in the draft, and one with the drafts lock held by a live process shows the take-in waiting and then appending, not overwriting
Proof: `node --test --test-name-pattern "taken in together" tests/govkit/hand-return.test.mjs` passes
Where: a worker

### 3. Each research worker is told apart, and a route names every worker out
Realizes: Several research workers can be out for one change at once
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/hand.mjs`: a research worker's timer name and session title carry its question numbers
- 3.2 `govkit/bin/lib/hand.mjs`: a timed check moves the timer only of a running worker whose own first check has come
- 3.3 `govkit/bin/lib/action.mjs`: the route refused while workers are out names every one of them, each with its unit
- 3.4 `tests/govkit/hand-return.test.mjs`: the timer names and session titles it pins carry the question numbers, and a test shows a timed check leaving a not-yet-due worker's timer as it was
- 3.5 `tests/govkit/hand-packets.test.mjs`: the research session title it pins carries the question numbers
- 3.6 `tests/govkit/hand-rereview.test.mjs`: the route-refusal test has two workers out and finds both named
Proof: `node --test tests/govkit/hand-return.test.mjs` passes, and `node --test --test-name-pattern "B packet research|route .* refused" tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs` passes
Where: a worker

### 4. The card and the guide say research may run side by side
Realizes: Several research workers can be out for one change at once
Read: `govkit/cards/planning.md`, `govkit/docs/hand-over.md`, `govkit/PLAN.md`, `govkit/docs/placement.md`
Actions: none
- 4.1 `govkit/cards/planning.md`: step `conduct-research` says that questions that do not depend on each other may go to several workers at once, each with its own `--questions`; this cannot be held by a command, because the planner decides how to split the questions before any command runs; the sentence "The report comes back by itself." is removed to pay for it, as Notes, "A worker that is out", says the same; the file grows from 32713 bytes by at most 120
- 4.2 `govkit/docs/hand-over.md`: "One worker at a time for a target" and "Not carried" say research workers may be out side by side, each holding its own questions, and that tasks and reviews stay one at a time, with the reason; "The timer" gives a research timer's name with its questions and says a timed check moves only timers come due
- 4.3 `govkit/PLAN.md`: the step 7f line and the line on one worker at a time for a change agree with research side by side and the short locks
Proof: `node govkit/bin/check-cards.mjs` passes, and `wc -c govkit/cards/planning.md` prints at most 32833
Where: a worker
Profile: strong-architect: it writes card wording
