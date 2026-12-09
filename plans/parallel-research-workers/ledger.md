# Plan ledger: parallel-research-workers

---

entry: 1
kind: plan-review
record: plan-ledger
plan: parallel-research-workers
action: plan-review
route: findings
date: 2026-12-09
session: 01a258fa-15ca-763a-bc67-55d3ab75c72d
authority: none needed
base: 5f61d0705
summary: The plan can deliver the item and its ratings are right, but two task gaps stay open: the guide's "The timer" section would become untrue and no task updates it, and task 3's title change breaks a test that task 3 neither edits nor runs.
reviewer: independent · claude-bridge/claude-opus-5-5
level: review
meaning-unchanged: yes

## Read
- Commit 5f61d0705 (worktree clean). The inputs in the packet: the sessions purpose, the item research-workers-run-side-by-side, sessions requirements R1-R10, research report #80 and the plan, which is not yet approved by the owner and was read as such.
- Read in the repository to check the plan and the report: `govkit/bin/lib/hand.mjs` 28-34 (UNITS, DRAFT), 100-160 (checkouts, isOut, withHandLock, timerName, wakePrompt, researchInputs), 320-460 (handRun: the planning gate, the refusal loop, the id, the title, the timer), 575-700 (handWait, afterTakeIn, takeIn, outFor), 755-891 (handAgain, rewake, handCheck, checkOne); `govkit/bin/lib/action.mjs` 880-890 (route refusal); `govkit/cards/planning.md` 100-120 (32713 bytes); `govkit/docs/hand-over.md` 240-256, 328-360, 858-868; `govkit/PLAN.md` 271; the tests `hand-packets.test.mjs` 40-45, 169-179, 400-436, `hand-return.test.mjs` 24-50, 188-235, `hand-rereview.test.mjs` 488-492, `launch.test.mjs` 142, 337-364; the rule `ratings`.

## Do the tasks carry the whole meaning and nothing more?
- Every scenario of the item has a task. A second worker on other questions: task 1, plus task 2 for "each report kept as its own entry". A question already held: task 1. Two reports come back together: task 2. Tasks and reviews stay one at a time: task 1. A route waits for every worker: task 3.3 and 3.5. Timers told apart: task 3.1 and 3.4. The two rows marked "owner" are shown in the app at acceptance, which suits them because tests use a fake launcher.
- Nothing goes beyond the item except the research worker's session title, which will now carry its question numbers (task 3.1). That is harmless and matches how a task worker is already titled (`execution · tasks 1,2 · <plan>`, hand.mjs 405). See the note below.
- Parts affected names every code file the tasks change. Two gaps: (1) in `govkit/docs/hand-over.md`, "The timer" (328-360) gives the timer name as `check · <kind of work> · <change>` and says that a check finding the worker running moves its timer. Tasks 3.1 and 3.2 change both, but task 4.2 edits only "One worker at a time" and "Not carried" (finding 1). (2) `govkit/PLAN.md` 271 says "one worker at a time for a change" (note).
- The files and functions the tasks name exist: handRun, takeIn, timerName, checkOne, action.mjs worker-out, `tests/govkit/hand-shared.mjs`, and step `conduct-research` with the sentence "The report comes back by itself." at planning.md 114.
- Proofs: each is one test file, or two, filtered by test name, so the size is right. A proof passes only if the new tests carry the names it filters on ("side by side", "taken in together", "timer|route .* refused"). The pattern in task 3 also matches five existing tests whose names mention "timer" and one route test. That is small.
- Task 3 has a gap. It changes the research session title, which `hand-packets.test.mjs:44` (`'research · p1'`) and `hand-return.test.mjs:46` (`worker: research · p1`) assert. Task 3 neither reads nor edits hand-packets.test.mjs, step 3.4 covers only the timer names, and its proof does not run hand-packets. The break would show only at the delivery check (finding 2).
- Where lines: tasks 1-3 go to a worker and task 4 goes to the strong architect because it writes card wording. That is right. Tasks 1 and 2 are lock code, but each is specific enough for an executor.

## Are the Tests and Documentation sections sound?
- Tests: each line names the behaviour, the regression it guards against and the method (a fake-launcher test in the file that already pins that path). That is the cheapest faithful method, and no large test is added. A "held lock" test must release the lock from a child process after a short time rather than wait out the 30-second limit (note). Existing refusal texts are pinned by the tests "fix 4/5/6" (hand-packets 400-436): "then run govkit next p1", "unknown (daemon down)", "result is waiting: run govkit next p1 first". The rewritten refusal must keep them (note).
- Documentation: one document, `govkit/docs/hand-over.md`, with its reader (readers of the guide), its kind (policy) and its point. That is sound as far as it goes, but its point leaves out "The timer" section, which the change makes untrue (finding 1). The card edit in task 4.1 is kit text, budgeted and checked by `check-cards.mjs` and `wc -c`, so it needs no line in Documentation.

## Are the stated risks true, and what was left out?
- "Research workers only read and each writes its own result file in its own folder": true. Each result goes to `.govkit/hand/<id>/result.md`, and the take-in is the only writer of `research.report.md`.
- "Route, stop on giving up, status, check and usage already loop over several workers": true. `outFor` (hand.mjs 678) returns a list, `handCheck` loops over every checkout, and action.mjs 887 names only `outNow[0]`, which task 3.3 fixes.
- "A crashed lock holder loses the lock; a live one is waited for at most half a minute, then refused retry-safe": true of `withHandLock` (hand.mjs 118-131), and the plan reuses that code. Nesting the drafts lock inside the per-hand lock that takeIn already runs under cannot deadlock, because the locks are always taken in the same order.
- "A relaxed gate lets a task or review run beside research": rightly named and tested both ways. Research is handed only from planning and tasks only from execute (UNITS, hand.mjs 28), so the mix is rare, but the gate is unit-blind today, so the test is worth it.
- Paseo showing two timers and two sessions: not checked, as the plan says, and shown to the owner at acceptance.
- Left out:
  - Where the lock per change lives. The gate will read every checkout, so the lock must sit in one place for the change, whichever checkout the hand command is run from (note).
  - Which question is held is judged by its position in `research.question.md`. That assumes the question draft is only appended to while workers are out (note).
  - Under the new rule, a timed firing for A still moves B's timer once B's first check has passed, even when B's check was set later with `hand again` (note).
  - When A's timed check files B's finished result, B's way back is recorded as `check` (checkOne `came`), even though B's own timer never fired (note).
- The research matches the repository on every surface I checked: the gate lines, the take-in append, the unused `taking` flag (written at 653 and cleared at 669, never read), the timer name and the session title. It missed that the session title is pinned in hand-packets:44.

## Can the tasks deliver the meaning and serve the purposes?
- Yes. Per unit, the gate allows research beside research unless a question is held. A lock per change closes the race between two `hand` calls, and a lock over the drafts folder closes the race between two take-ins. Timers carry question numbers, and the route refusal names every worker. Together these deliver every scenario of the item. They serve the sessions purpose (work handed to workers comes back whole) and the cost and owner's-time objectives (research finishes sooner).
- The requirements stay true. R1 and R2 hold per worker, and a next check still lies ahead for every worker out. R7 allows numbers in a role's title, as tasks already have them. R6's timer scenario ("named `check`, then the kind of work, then the change") stays true only if "research 1,2" is read as the kind of work. The plan leaves out rewording R4 of research but does not say how R6 stays true (note). The decision to hold a question while its result waits keeps today's protection of paid work.
- The new lock per change is a short lock around one command. It is not the planner-claim "per-target lock" that the owner left out in step 7f (PLAN.md 92, hand-over.md 863). The guide and the ask should say so, so that it does not read as reversing the owner's decision (note).

## Is the plan's level right?
- Risk middle: agreed. The change relaxes a guard, so the floor is middle. It can be reverted, and a lost report can be recovered by asking again. The reason's claim that a fault "shows at the next check" is too strong: a lost draft entry leaves both hand-overs marked returned, and only reading the draft shows the loss. The other answers still give middle.
- Openness low: agreed. The owner's approved item fixes the behaviour scenario by scenario, including research only and no handing of several workers in one command. The plan's Decisions are mechanics that follow from it, and none is a choice for the owner.
- Reach middle: agreed. hand.mjs is one part that every hand-over and every check depends on, alongside action.mjs, one card and the guide.
- Route: beyond the simple path, with no design choice. The plan is reviewed now, then the owner approves the reviewed plan and accepts the change at the end. That is right.

## What could be improved
- The execute card says "Split them further only for tasks that can run at the same time", which assumes running tasks side by side, and the kit cannot do that · why: it invites a split that the hand-over gate will refuse · seen: govkit/cards/execute.md 22-35, report #80 point 5 · for: execution
- The timed wake-up could name its own hand-over in the command (`govkit next <plan> --timed <id>`), so that a timed check moves only the timer that fired and records `came` truly for the others · why: with several workers out, the plan-wide timed check guesses which timer fired · seen: hand.mjs wakePrompt 137, checkOne `came` and the timer move · for: sessions

## Findings
- [corrected] The guide's section "The timer" will become untrue: it gives the timer name as `check · <kind of work> · <change>` and says a check finding the worker running moves its timer, but tasks 3.1 and 3.2 change both, and task 4.2 and the Documentation section name only "One worker at a time" and "Not carried" · evidence: govkit/docs/hand-over.md 334-353; plan tasks 3.1, 3.2, 4.2 · touches: tasks · why: Task 4 and Documentation now cover the guide's timer section and PLAN.md; task 3 reads, edits and runs the tests that pin the session title
- [corrected] Task 3.1 changes the research session title, which `hand-packets.test.mjs:44` (`'research · p1'`) and `hand-return.test.mjs:46` (`worker: research · p1`) assert, but task 3 neither reads nor edits hand-packets.test.mjs, step 3.4 names only the timer names, and task 3's proof does not run those tests, so the break would show only at the delivery check · evidence: tests/govkit/hand-packets.test.mjs:44, tests/govkit/hand-return.test.mjs:46, hand.mjs 405, plan task 3 · touches: tasks · why: Task 4 and Documentation now cover the guide's timer section and PLAN.md; task 3 reads, edits and runs the tests that pin the session title
- [note] The research session title carrying question numbers goes beyond the item's wording (timers only). It matches how task workers are titled and keeps R7 true, but the ask should tell the owner · evidence: hand.mjs 405; item "What changes"
- [note] Requirement R6's timer scenario ("named `check`, then the kind of work, then the change") stays true only if "research 1,2" counts as the kind of work. Say so in the plan, as is done for R4 of research · evidence: capabilities/sessions.md R6; plan "Not included"
- [note] Say where the lock per change lives: the gate reads every checkout, so the lock must be one file for the change, whichever checkout the hand command runs from · evidence: hand.mjs 105, 357; plan task 1.2
- [note] The rewritten refusal must keep the texts that tests "fix 4/5/6" pin ("then run govkit next p1", "unknown (daemon down)", "result is waiting: run govkit next p1 first") · evidence: tests/govkit/hand-packets.test.mjs 400-436
- [note] Tests of a held lock should have a child process release it after a short time, so the test does not wait out the 30-second limit · evidence: hand.mjs 118-131; plan Tests lines for tasks 1 and 2
- [note] Which question is held is judged by its position in research.question.md. That holds only while the questions draft is appended to and not reordered while workers are out · evidence: hand.mjs researchInputs 145-160
- [note] The risk reason's "it shows at the next check" is too strong: a lost entry leaves both hand-overs returned. The middle rating stands · evidence: hand.mjs takeIn 652-669
- [note] PLAN.md 271 ("one worker at a time for a change") and step 7f's "per-target lock" not carried should be squared with the new short lock and research side by side, in the guide's wording or the ask · evidence: govkit/PLAN.md 92, 271; govkit/docs/hand-over.md 863

---

entry: 2
kind: approval
record: plan-ledger
plan: parallel-research-workers
action: planning
route: plan approved
date: 2026-12-09
session: 01a258fa-15ca-763a-bc67-55d3ab75c72d
authority: Approve and make sure any changes to kit instructions follow the binding rules and are reviewed by the strong architect
base: 8345aaceb
summary: A planner can hand research questions to a second or third worker while the first is still out, as long as no question goes to two workers at once.
approved: meaning
checked: 2026-12-09T04:11:57.398Z
recorded: 2026-12-09T04:14:21.366Z

## Approved
The plan plans/parallel-research-workers/plan.md as reviewed before the ask and put to the owner (the Meaning's fingerprint ede2e00693c4; the plan at 8345aaceb).
## Shown to the owner
### How it will be built

- A planner can hand research questions to a second or third worker while the first is still out, as long as no question goes to two workers at once.
- Every report that comes back is kept whole, even when two come back at the same moment: taking a result into the change's research draft is done under a lock.
- Each research worker's timed check and session are named by its questions, so the two can be told apart in the app, and one worker's check no longer moves the other's timer.
- A route refused while workers are out names every one of them.
- Tasks and reviews stay one worker at a time, and none runs beside research.
- Left out: tasks or reviews side by side, a cap on the number of research workers, handing several workers in one command.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Hand-over gate | `handRun`, the refusal loop | research beside research allowed unless a question is held; every other pair refused as today; reads every checkout; held under a lock per change from the check until the hand-over is written |
| Take-in | `takeIn`, appending to `research.report.md` | read, append and receipt under one lock of the drafts folder |
| Names | `timerName`, the worker's session title | a research worker's carry its question numbers, e.g. `check · research 1,2 · <plan>` |
| Timed check | `checkOne` | moves the timer only of a worker whose own first check has come |
| Route refusal | `action.mjs` worker-out | names every worker out |

### Simpler alternatives considered

- Only relaxing the gate for research: rejected, because two results taken in by two commands at once can lose one (report #80, point 2), two `hand` calls in one turn race past the check, and two timers would carry the same name; each of those breaks a scenario of the item.
- One command that hands several workers (which would avoid the race of two `hand` calls): the item leaves it out; a lock is smaller.

### Risks and assumptions

- Assumes: two research workers only read and each writes its own result file in its own folder (checked: report #80, point 6).
- Assumes: the route, the stop of all workers on giving up, status, the check of every worker and the usage lines already loop over several workers (checked: report #80, point 1).
- Assumes: Paseo shows two timers and two sessions of one change side by side; the fake launcher stands in for it in the tests, and the owner sees them at acceptance (not checked)
- Risk: a lock left by a crashed command stops a hand-over or a take-in → a holder whose process is gone loses the lock, and a live one is waited for at most half a minute, then refused as retry-safe with nothing written.
- Assumes: a question is held by its position in the questions draft, which is appended to and not reordered while workers are out (checked: the card only appends questions; report #80, point 3)
- Risk: a relaxed gate lets a task or review run beside research → tests for both directions of the refusal.

### The ratings

- Risk: middle: It relaxes the one-worker guard of the hand-over and adds locks to the take-in; a fault could lose a report, but it shows at the next check and the kit's tests cover the paths
- Openness: low: The item fixes the behaviour scenario by scenario; the research names the one gate and the draft race, so the design follows from them
- Reach: middle: Four dependent parts in use: the hand command, the take-in and timed check, the route refusal, and one card step with the hand-over guide

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised 2 points; what was done about each is below, and the plan above is the plan as it now stands.

1. Found: The guide's section "The timer" will become untrue: it gives the timer name as check · <kind of work> · <change> and says a check finding the worker running moves its timer, but tasks 3.1 and 3.2 change both, and task 4.2 and the Documentation section name only "One worker at a time" and "Not carried"
   Corrected: Task 4 and Documentation now cover the guide's timer section and PLAN.md; task 3 reads, edits and runs the tests that pin the session title
2. Found: Task 3.1 changes the research session title, which hand-packets.test.mjs:44 ('research · p1') and hand-return.test.mjs:46 (worker: research · p1) assert, but task 3 neither reads nor edits hand-packets.test.mjs, step 3.4 names only the timer names, and task 3's proof does not run those tests, so the break would show only at the delivery check
   Corrected: Task 4 and Documentation now cover the guide's timer section and PLAN.md; task 3 reads, edits and runs the tests that pin the session title

It also left 8 notes for the build, which change nothing you are asked to approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built next, then checked, and you are asked to accept it.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped, and its plan and its review with it.

Say yes to approve and begin.
## What changed
first approval, on the plan as reviewed
## Follow-ups read
- the-start-of-a-delivery-review-runs-ever-20261209 · The start of a delivery review runs every task's proof and the project's check inside one command, for half an hour on a large change, and nothing wakes the session when it ends, so the work stands still until the owner asks (open when the Meaning was checked)
- any-session-can-start-the-planning-of-th-20261209 · Any session can start the planning of the next item, not only a main session in the project's main folder (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-text-a-worker-that-is-out-is-the-sam-20261208 · The text "A worker that is out" is the same in four cards; by the placement guide text that two or more actions judge by belongs in one shared place (a rule, or the preamble every card shares) (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-research-worker-s-valid-result-is-refu-20261208 · A research worker's valid result is refused as not-started by govkit next after planning was started again (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)

---

entry: 3
kind: evidence
record: plan-ledger
plan: parallel-research-workers
action: execute
route: delivered
date: 2026-12-09
session: 01a258fa-15ca-763a-bc67-55d3ab75c72d
authority: none needed
base: 2cd18fe08
summary: Research can be handed beside research on other questions; a per-change lock and exclusive hand folders make two hand calls at once safe.
task: 1
outcome: done
worker: tasks-20261209041431 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs`: `handRun` now reads the hand-overs of every checkout. A research hand-over beside research hand-overs that are out is skipped when its question numbers share none with theirs; if it shares one, or the numbers cannot be read, the refusal is as before and names the worker and its questions (`research, questions 1,2`). Other unit pairs are refused as before. The pinned texts ("then run govkit next p1", "unknown (daemon down)", "result is waiting: run govkit next p1 first") are kept.
- `govkit/bin/lib/hand.mjs`: new `takeLock` (the old `withHandLock` logic, made reusable; `withHandLock` now calls it) and exported `changeLockPath(repo, name)`, a file `govkit-hand-<name>.lock` under the repository's common git folder (falls back to a dotfile under the primary checkout's `.govkit/hand`). `handRun` takes it before the check and releases it right after the record is written (and in a `finally`). The hand folder is made with a non-recursive `mkdirSync`, retrying the suffix on EEXIST, so two in the same second cannot take one id; `ensureExcluded` moved before it.
- `tests/govkit/hand-packets.test.mjs`: five "side by side" tests: a second research worker on other questions starts; a held question is refused naming its worker with nothing started or written; a result waiting / unknown state still holds a question and an ended worker with no result does not; a task or review is refused beside research and research beside a task; a second hand-over waits on a held change lock and then starts.

## Proof observed
`node --test --test-name-pattern "side by side" tests/govkit/hand-packets.test.mjs`: 5 passed, 0 failed. `passed`

## Differs from the task
Research beside a task, and a task or review beside research, are shown with hand-over records planted in the hand folder (`plant` in the test), because `hand` only reaches the gate from one started action, and research and tasks start from different ones. The gate reads records, so the planted ones are what it sees. The lock wait is shown with a child process holding the lock for 600 ms.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: parallel-research-workers
action: execute
route: delivered
date: 2026-12-09
session: 01a258fa-15ca-763a-bc67-55d3ab75c72d
authority: none needed
base: 2cd18fe08
summary: A research result is taken into the draft under one lock of the drafts folder, so two results taken in together are both kept; the `taking` mark is gone.
task: 2
outcome: done
worker: tasks-20261209041431 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs`: in `takeIn`, the read of the draft, the append and the receipt for research and tasks run inside `takeLock(draftsLockPath(dir))`, released in a `finally`. The lock is the file `.start.drafts.lock` in the drafts folder (named `.start.` so that the move of drafts to a worktree leaves it behind). The `taking: true` write and `taking: undefined` are removed; nothing else read `taking`. `draftsLockPath` is exported for the test.
- `tests/govkit/hand-return.test.mjs`: one test, "results taken in together": two research results of one change are taken in and both entries are whole in the draft, in order; then with the drafts lock held by a live child process for 600 ms the third take-in waits, releases the lock and appends (three entries, none overwritten).

## Proof observed
`node --test --test-name-pattern "taken in together" tests/govkit/hand-return.test.mjs`: 1 passed, 0 failed. `passed`

## Differs from the task
The two-process race itself is not run; as the plan's Tests section says, two take-ins one after the other plus a held live lock are the cheapest faithful stand-in. The lock is under `.start.` rather than a plain name, so a move of the drafts never carries it.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: parallel-research-workers
action: execute
route: delivered
date: 2026-12-09
session: 01a258fa-15ca-763a-bc67-55d3ab75c72d
authority: none needed
base: 2cd18fe08
summary: Research timer names and session titles carry their question numbers; a timed check moves only a due worker's timer; a refused route names every worker out.
task: 3
outcome: done
worker: tasks-20261209041431 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/hand.mjs`: `timerName` uses the kind of work with the questions (`check · research 1,2 · p1`); the research session title is `research 1,2 · p1`; both the hand-over output and the rewake use them. In `checkOne` a timed check moves the timer only when the worker's own first check (`firstCheckOf`) has come (or no time lies ahead, as before).
- `govkit/bin/lib/action.mjs`: the `worker-out` route refusal names every worker out with its unit and the stop command for each; the text for exactly one worker is unchanged.
- `tests/govkit/hand-return.test.mjs`: pinned timer names now `research 1`; new test "timers told apart": two research workers' timers are named by their questions, and a timed check moves only the due worker's timer and leaves the other's record as it was. It also asserts that the two sessions started through the stub service are titled `research 1,2 · p1` and `research 3 · p1`.
- `tests/govkit/hand-packets.test.mjs`: the research session title it pins is `research 2 · p1`.
- `tests/govkit/hand-rereview.test.mjs`: the route-refusal test adds a second worker out and finds both named.

## Proof observed
`node --test tests/govkit/hand-return.test.mjs`: 28 passed, 0 failed. `node --test --test-name-pattern "B packet research|route .* refused" tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs`: 2 passed, 0 failed. `passed`

## Differs from the task
- The second worker out in the route-refusal test is a copy of the first's record under another id, since `hand` refuses a second task worker. It is removed before the rest of the test.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] In 'timers told apart' the update call of a moved timer carries no worker name, so the test identifies the moved timer by the worker's record (times changed) rather than by the call · evidence: tests/govkit/hand-return.test.mjs timers told apart

---

entry: 6
kind: evidence
record: plan-ledger
plan: parallel-research-workers
action: execute
route: delivered
date: 2026-12-09
session: 01a258fa-15ca-763a-bc67-55d3ab75c72d
authority: none needed
base: 2cd18fe08
summary: The planning card, the hand-over guide and the kit's plan now say research workers may be out side by side, each on its own questions, while tasks and reviews stay one at a time.
task: 4
outcome: done
worker: tasks-20261209042459 · claude-bridge/claude-fable-5-2

## Done
- `govkit/cards/planning.md`, step `conduct-research` (4.1): added "Questions that do not depend on each other may go to several workers at once, each with its own `--questions`." and removed "The report comes back by itself."; the rest of the step is re-wrapped only. The file is 32794 bytes (from 32713, +81).
- `govkit/docs/hand-over.md` (4.2), reader: readers of the hand-over guide; kind: policy. Checked against the uncommitted code in `govkit/bin/lib/hand.mjs`.
  - "`govkit hand`", the bullet "One worker at a time for a target" is now "One worker at a time for a target, except research": research workers side by side, each holding its own questions; a held question is refused naming its worker; no `--questions` holds every question; tasks and reviews stay one at a time and none beside research, because task workers write in the change's one working folder and a change has one place for the review of its current state; the check and the new record are made under a lock of the change held for that moment.
  - "The check", "Twice changes nothing": two research results that end together are each put into the draft under a lock of the drafts, so both are kept whole.
  - "The timer": a research timer's name carries its questions (`check · research 1,2 · <change>`); a timed check looks at every worker but moves only the timers come due.
  - "Not carried": the per-target lock is said to be the one a planner session held on a target while it worked, and the hand-over's locks, each held for one command, are not it; "several workers out at the same time" now reads task or review workers, with research side by side named and the reason.
- `govkit/PLAN.md` (4.3), reader: sessions working on the kit; kind: policy. The step 7f row adds that research workers may since be out side by side and that the short locks (of a change's hand-overs, of its drafts) last one command and are not the per-target lock. The follow-up line "one worker at a time for a change" now says research questions that do not depend on each other may go to several workers at once, and tasks and reviews stay one worker at a time.

## Proof observed
`node govkit/bin/check-cards.mjs` printed "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems" (exit 0). `wc -c govkit/cards/planning.md` printed 32794, at most 32833. passed

## Differs from the task
No. One addition within 4.2's file: the bullet "Twice changes nothing" in "The check" also says how two results that end together are both kept, since the sentence before it would otherwise read as covering that case with the hand-over's own lock.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The guide's reason for reviews staying one at a time ("a change has one place for the review of its current state") is my wording of the plan's "one review slot", read from the single `independent` field in the start record; the delivery review may want to check the wording · evidence: govkit/bin/lib/hand.mjs 684; govkit/docs/hand-over.md "One worker at a time for a target, except research"
- [note] The step 7f row is a status line of finished work; the addition is marked "Since then" so that it does not read as part of what 7f built · evidence: govkit/PLAN.md 92

---

entry: 7
kind: delivery-review
record: plan-ledger
plan: parallel-research-workers
action: delivery-review
route: passed
date: 2026-12-09
session: 01a258fa-15ca-763a-bc67-55d3ab75c72d
authority: none needed
base: d68ac4118
summary: Passed with four notes: research workers run side by side on separate questions as the item asks, every proof and the project check passed, and nothing unplanned changed.
reviewer: independent · claude-bridge/claude-fable-5-2

## Proofs run
- task 1 · `node --test --test-name-pattern "side by side" tests/govkit/hand-packets.test.mjs` · exit 0 · 6.3 s
    # Subtest: side by side: a second hand-over waits on the change lock held by another process, and then starts
    ok 5 - side by side: a second hand-over waits on the change lock held by another process, and then starts
      ---
      duration_ms: 1549.664832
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
    # duration_ms 6266.405411
- task 2 · `node --test --test-name-pattern "taken in together" tests/govkit/hand-return.test.mjs` · exit 0 · 2.5 s
    # Subtest: results taken in together: two research results of one change are both whole in the draft; a held drafts lock makes a take-in wait and then append
    ok 1 - results taken in together: two research results of one change are both whole in the draft; a held drafts lock makes a take-in wait and then append
      ---
      duration_ms: 2288.746617
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2462.642705
- task 3 · `node --test tests/govkit/hand-return.test.mjs` · exit 0 · 43.1 s
    # Subtest: timers told apart: each research worker's timer and session carry its questions, and a timed check moves only the timer of a worker whose own first check has come
    ok 28 - timers told apart: each research worker's timer and session carry its questions, and a timed check moves only the timer of a worker whose own first check has come
      ---
      duration_ms: 1472.146173
      type: 'test'
      ...
    1..28
    # tests 28
    # suites 0
    # pass 28
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 43095.4078
- task 3 · `node --test --test-name-pattern "B packet research|route .* refused" tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 0 · 2.9 s
    # Subtest: route starts no second reviewer when it is taken again after it was cut short, and a route that is no longer next is refused
    ok 2 - route starts no second reviewer when it is taken again after it was cut short, and a route that is no longer next is refused
      ---
      duration_ms: 2664.527294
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
    # duration_ms 2872.404802
- task 4 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 4 · `wc -c govkit/cards/planning.md` · exit 0 · 0 s
    32794 govkit/cards/planning.md

## Mechanical check
- Size: 8 files changed, +260 -58 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 3): Research beside a task, and a task or review beside research, are shown with hand-over records planted in the hand folder (`plant` in the test), because `hand` only reaches the gate from one started action, and research and tasks start from different ones. The gate reads records, so the planted ones are what it sees. The lock wait is shown with a child process holding the lock for 600 ms., task 2 (entry 4): The two-process race itself is not run; as the plan's Tests section says, two take-ins one after the other plus a held live lock are the cheapest faithful stand-in. The lock is under `.start.` rather than a plain name, so a move of the drafts never carries it., task 3 (entry 5): - The second worker out in the route-refusal test is a copy of the first's record under another id, since `hand` refuses a second task worker. It is removed before the rest of the test., task 4 (entry 6): No. One addition within 4.2's file: the bullet "Twice changes nothing" in "The check" also says how two results that end together are both kept, since the sentence before it would otherwise read as covering that case with the hand-over's own lock.
- Open or note findings in the evidence: 5.1 [note] In 'timers told apart' the update call of a moved timer carries no worker name, so the test identifies the moved timer by the worker's record (times changed) rather than by the call · evidence: tests/govkit/hand-return.test.mjs timers told apart, 6.1 [note] The guide's reason for reviews staying one at a time ("a change has one place for the review of its current state") is my wording of the plan's "one review slot", read from the single `independent` field in the start record; the delivery review may want to check the wording · evidence: govkit/bin/lib/hand.mjs 684; govkit/docs/hand-over.md "One worker at a time for a target, except research", 6.2 [note] The step 7f row is a status line of finished work; the addition is marked "Since then" so that it does not read as part of what 7f built · evidence: govkit/PLAN.md 92
- Project check: `node --test tests/govkit/*.test.mjs` passed · 329.5 s (expected 300 s)
- Ran long: the project's check took 329.5 s (expected 300 s); it passed, and a follow-up is offered
- Proof lines: task 1 b3843efd1922; task 2 4a4d1975c8a5; task 3 ab7b4d8c7935; task 4 39bb289390a9
- Checked on: code 1264ad347ae07c7507f62a6a24b5aa2e9ddbb0f0 · default branch f6d63824d37ab67fca67886a3fc4cd067325a18b · project check passed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4

## What was read and what the check flagged?
Read: the mechanical check, the plan, the item with its six scenarios, research report 80, evidence entries 3 to 6, and the whole diff 8345aaceb..d68ac4118 of the eight changed files (`hand.mjs`, `action.mjs`, the planning card, `hand-over.md`, `PLAN.md` and the three test files), with the surrounding code of `handRun`, `takeIn`, `checkOne`, `firstCheckOf` and `researchInputs`. No test was run. The check flagged "differs from the task" for all four tasks, three note findings in the evidence (5.1, 6.1, 6.2), and the project's check running 329.5 s against 300 s expected (passed). Every proof exited 0. Each "differs" is judged under the tasks below; none changes what a task delivers.

## Is each task delivered as planned?
- Task 1: yes. The refusal loop in `handRun` reads every checkout (`checkouts(repo)`); a research hand-over skips a research hand-over that is out only when both have readable question numbers and share none; unreadable numbers count as held; every other pair of units falls through to the refusals as before, whose pinned texts are kept and now name the questions. With no `--questions` all positions are meant, so any held question refuses. The change lock (`govkit-hand-<name>.lock` under the common git folder) is taken before the check and released after `hand.json` is written, and in a `finally`. The hand folder is made with an exclusive `mkdirSync`. Five "side by side" tests passed (proof exit 0). The differing: research beside a task and a task or review beside research are shown with planted records; sound, since the gate reads records and the two units start from different actions.
- Task 2: yes. In `takeIn` the read of the draft, the append and the receipt (`receiveBody`) run inside `takeLock(draftsLockPath(dir))`, released in a `finally`; `taking` is gone from both writes. The proof passed. The lock file is named `.start.drafts.lock`; `action.mjs` 1782 leaves `.start.` files behind at a move, so the reason given holds. The race itself is not run, as the plan's Tests section allows; the held-lock half of the test would fail on the old code, the two-in-sequence half would not.
- Task 3: yes. `timerName` and the session title carry the question numbers (`check · research 1,2 · p1`, `research 1,2 · p1`); `checkOne` moves a timer at a timed check only when `now` is at or past `firstCheckOf(h)`, which stays the original first check after a move (`firstCheck` is kept by the rewake); the `worker-out` route refusal names every worker with its unit and stop command, and its one-worker text is unchanged. Both proofs passed (28 and 2 tests). The copied record in the route test is a fair stand-in: the refusal reads `outFor`, which is unit-blind.
- Task 4: yes. The card step has the planned sentence and lost "The report comes back by itself."; 32794 bytes, within 32833; `check-cards` reports no problems. The guide and `PLAN.md` are judged under tests and documents below.

## Did anything unplanned change?
No. The eight changed files are each named by a step; `plans/parallel-research-workers/ledger.md` in the diff stat is the change's own record. Inside the files: `withHandLock` was rebuilt on the new `takeLock` with the same behaviour (part of 1.2's "the same kind of lock"); the drafts lock also covers a tasks result, because research and tasks share that branch of `takeIn` (harmless, same file kind); the guide's "Twice changes nothing" gained one sentence on two results ending together, inside the file 4.2 names and true of the code.

Whether the result stays within the item, the plan's listed parts, its ratings and the requirements the item did not name (the packet asks this under a heading of its own, which the submit check does not take):
1. Against the item: the result does each thing under "What changes" (a second or third research worker, a held question refused, every report kept, timers named by questions, tasks and reviews one at a time and never beside research) and none of what is not included: no side-by-side tasks or reviews, no cap, no several workers in one command. The session title also carries the questions; the item names only the timer, but it serves "the owner can tell them apart in the app" and the plan's task 3.1 named it (note below on requirement R7).
2. Against the plan: its tasks and Parts affected stay inside the item; the locks and the timed-check rule are what the item's scenarios "Two reports come back together" and "Timers told apart" need, as report 80 found.
3. Every changed file is in Parts affected. The ratings hold: risk middle (a gate relaxed and two locks, covered by tests), openness low, reach middle (the same four parts). Requirements the item did not name, read in `capabilities/sessions.md`: R1 and R2 hold per worker; R6 "named `check`, then the kind of work, then the change" holds with "research 1,2" as the kind of work, one timer per worker; R7 "its name is its role …, then the change" still begins with the role and ends with the change, as a task worker's title (`execution · tasks 1,2 · <change>`) already does. None is made untrue.

## Was every action taken covered by an approval?
None taken. All four evidence entries say "none" under "Actions that needed a yes"; every task's "Actions:" line is "none" and the plan's section says none. The diff shows only edits to files of this change's branch: no install, push, Windows host or other project.

## Were the planned tests and documents made?
Tests: all three planned groups were written and run by the check. Gate: five tests in `hand-packets.test.mjs` (second worker starts; held question refused with nothing started or written; result waiting and uncertain start still hold, an ended worker without result does not; both directions of the unit refusal; the wait on the change lock, released by a child process after 600 ms). Take-in: one test in `hand-return.test.mjs`. Names, timed check and route: the pinned names updated, "timers told apart" added, and the route test extended to two workers. Each proves a behaviour through `hand`, `handWait`, `handCheck` or `route`, with the fake launcher, and none waits out the half-minute limit.
Documents: `hand-over.md` makes the planned point to its reader and is true of the code: research side by side on own questions, a held question refused naming its worker, no `--questions` meaning every question, tasks and reviews one at a time with the reason, the lock of the change for the moment of the check and the record, the research timer's name, and a timed check moving only timers come due. The reason for reviews (evidence note 6.1), "a change has one place for the review of its current state", is a fair plain wording of the single `independent` slot. `PLAN.md`: the 7f row's addition is marked "Since then" and the follow-up line now says research may go to several workers while tasks and reviews stay one at a time; both true (evidence note 6.2 is sound). The planning card says what 4.1 planned.

## Is each scenario shown by evidence?
- A second worker while the first is out: shown by the first "side by side" test (two hand-overs running, two starts) and by "results taken in together" (each report its own entry). The plan has the owner confirm it.
  To check: in a change with at least two research questions drafted, run `govkit hand <name> --unit research --questions 1` and then `govkit hand <name> --unit research --questions 2`; the app should show two research workers out at once, and after both return `research.report.md` in the change's drafts should hold two entries, one per question.
- A question already held: shown by the proof (refusal names the worker and its questions, no start, no folder written; a waiting result and an uncertain start still hold).
- Two reports come back together: shown by the proof as the plan allows: two take-ins from one state keep both entries whole, and a take-in waits on a drafts lock held by a live process and then appends. The true two-process race is not run.
- Tasks and reviews stay one at a time: shown by the proof with planted records: research refused beside a task, a plan review and a task refused beside research. Research beside a review has no test of its own; the gate's exception needs both units to be research, so it is refused by the same code.
- A route waits for every worker: shown by the proof (two workers out, both named, nothing committed).
- Timers told apart: shown by "timers told apart" (the two timer names and the two session titles). The plan has the owner confirm it.
  To check: with the two workers above out, look at the timers in the app; they should read `check · research 1 · <name>` and `check · research 2 · <name>`, and the two sessions `research 1 · <name>` and `research 2 · <name>`.
The requirement text the item adds ("A change can have several research workers out at the same time, each holding its own questions, and every report they return is kept") is true of what was built.

## What could be improved
- The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings · why: a reviewer must drop or move a section the packet tells it to answer; here its answer was put under "Did anything unplanned change?" · seen: `bin/govkit record submit parallel-research-workers delivery-review --file …/result.md` on 2026-12-09 · for: review

## Findings
- [note] The hand folder is now made before the packet is built, so an unexpected throw between the two (not a launch failure, which removes it) leaves an empty folder; readers skip a folder without `hand.json`, so nothing is blocked · evidence: govkit/bin/lib/hand.mjs 411-418
- [note] The change lock is held across the worker's start, so a second `hand` at the same moment waits for that start and is refused as retry-safe with nothing written if it takes over half a minute; this is the plan's stated limit · evidence: govkit/bin/lib/hand.mjs 377, 477
- [note] A research session's title now has its questions between the role and the change (`research 1,2 · <change>`); requirement R7's scenario lists "its role …, then the change", which a task worker's title already stretches the same way; the plan named R6 but not R7 as not reworded · evidence: govkit/bin/lib/hand.mjs 439; capabilities/sessions.md R7
- [note] In the planning card the line after the added sentence was left unwrapped (about 110 characters); wording and size are as planned · evidence: govkit/cards/planning.md 108

---

entry: 8
kind: completion
record: plan-ledger
plan: parallel-research-workers
action: completion
route: accepted
date: 2026-12-09
session: 01a258fa-15ca-763a-bc67-55d3ab75c72d
authority: Yes
base: 2a39138be
summary: The owner accepted research workers side by side on the proofs, without looking in the app
outcome: accepted

## Scenarios
- research-workers-run-side-by-side · Several research workers can be out for one change at once · A second worker while the first is out: confirmed by owner · observed: not observed: "Yes" (accepted on the proofs; the behaviour runs only after the merge)
- research-workers-run-side-by-side · Several research workers can be out for one change at once · A question already held: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "side by side" tests/govkit/hand-packets.test.mjs` passes
- research-workers-run-side-by-side · Several research workers can be out for one change at once · Two reports come back together: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "taken in together" tests/govkit/hand-return.test.mjs` passes
- research-workers-run-side-by-side · Several research workers can be out for one change at once · Tasks and reviews stay one at a time: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "side by side" tests/govkit/hand-packets.test.mjs` passes
- research-workers-run-side-by-side · Several research workers can be out for one change at once · A route waits for every worker: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "route .* refused" tests/govkit/hand-rereview.test.mjs` passes
- research-workers-run-side-by-side · Several research workers can be out for one change at once · Timers told apart: confirmed by owner · observed: not observed: "Yes" (accepted on the proofs; the behaviour runs only after the merge)

## Waived
none

## Follow-ups raised
- the-project-s-check-ran-long-in-plan-par-20261209 · for review · open
- the-execute-card-says-split-them-further-20261209 · for execution · open
- the-delivery-review-packet-s-entry-to-fi-20261209 · for review · open

## Not accepted
none

## Integrated
- Merged: 2a39138be (change/parallel-research-workers) into main
- sessions: added R11 · Several research workers can be out for one change at once
- Items delivered: research-workers-run-side-by-side
