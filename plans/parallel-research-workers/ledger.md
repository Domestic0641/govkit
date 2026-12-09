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
