# Plan ledger: delivery-convergence

---

entry: 1
kind: approval
record: plan-ledger
plan: delivery-convergence
action: planning
route: plan written
date: 2026-12-12
session: 01a26b5c-62f1-73a7-9e4f-e5447f509651
authority: Yes
base: b043cf298
summary: See every reported failure, not just the end of the log, and diagnose related failures together before asking for a fix.
approved: meaning
checked: 2026-12-12T18:00:11.999Z
recorded: 2026-12-12T18:00:24.665Z

## Approved
The Meaning part of plans/delivery-convergence/plan.md as checked (fingerprint c685d7b27091).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should a check be reused only when the kit can show the inputs that matter are the same?**

- Recommended: Yes. Keep a result only when the kit can verify what it checked and that the relevant inputs still match. Recheck only the parts that lost valid evidence.
- Other options, not recommended: Reuse just because the code looks unchanged; the settings, base or expected result could have changed.
- Why: A change must not pass using weaker settings from its own branch or a result that did not check what will merge.

**2. May the planner locally commit only the reviewed regression tests before implementation, and may the trial worker make only the fixture commits needed for the capped replay?**

- Recommended: Yes, for this change only. Record the regression tests and what they show on the current code before building. Replay the recorded case in a disposable local copy; a worker may commit there, never in the real project. Inspect the first run before continuing, allow at most two setup fixes, and stop after three counted runs, five total attempts or US$15 in model costs. Judge what the agent did, not what it said.
- Other options, not recommended: Skip the test-only commit or rely on a simulated notice instead of observing the agent.
- Why: This keeps the tests independent of the implementation and proves the agent can diagnose before repair and recover a missed check notice without your help.

### How it will be built

- See every reported failure, not just the end of the log, and diagnose related failures together before asking for a fix.
- Carry forward verified results, review judgments and approvals that still apply; if only evidence or a decision was missing, go straight back to review.
- Count each real retry once and show what changed or recurred, even after you answer or the session restarts.
- Report timing within ranges you explicitly allow without asking again, and catch foreseeable merge and requirement problems before calling the delivery ready.
- Let long checks run in the background and return automatically, without treating an unfinished, lost or out-of-date result as a pass.
- Keep the existing independent review, approval and merge safeguards; do not change current time budgets or automate execution retries.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Proofs and failures | Check report | Keep every reported failure from both supported formats and mark incomplete output. Run only clear commands; verify observations independently. |
| Check lifecycle | Verification status | Check a fixed copy outside the changing folder. Show when it waits, runs, finishes or no longer applies; recover the result after interruption. |
| Cumulative review | Reviewer’s evidence | Show the full delivery and what changed since review. Explain what was reopened and give the reviewer direct access to the actual approval and earlier evidence. |
| Corrections | Findings and retry history | Diagnose related failures together, settle each on its evidence and retain what happened between retries. Return directly to review when no implementation remains. |
| Timing | Measured results and allowances | Keep the named file, range and scope you approved. Show contention, disclose when comparisons are uncertain, and consolidate repeated warnings for one cause. |
| Readiness | Delivery and final merge | Report predictable merge, requirement, approval and evidence problems together before passing the delivery. Check again before merging. |

### Simpler alternatives considered

- Keep only a longer log and make review guidance stricter: easier to ship, but still loses checks on interruption and catches predictable refusals after review.
- Rerun all proofs and the project check at each step: simpler to reason about, but repeats valid work for evidence-only corrections and on acceptance.
- Use one mutable result slot or an external job service: a slot cannot distinguish competing or stale attempts; a service adds dependencies and deployment work without removing the need to validate the result.

### Risks and assumptions

- Assumes: The default branch supplies check settings and the recorded case can be replayed locally (checked: the verification research and the recorded findings and timing decision).
- Assumes: The host can wake the responsible session without a second agent running the check (checked: earlier wake-up trials; the new path still needs proof).
- Risk: An old, duplicate or unfinished result could pass → check which inputs it covers, keep a durable result and verify it again before merging.
- Risk: Missing diagnostics could look complete → say what is missing and require fresh evidence when reuse is unsafe.
- Risk: Other work lands before acceptance → check again against the updated default branch without weakening checks or widening the change.
- Risk: Raw output includes private information → keep diagnostics private and bounded, and label removed details rather than claiming a complete record.

### The ratings

- Risk: high: A bad snapshot, reuse or recovery decision could allow unverified changes to merge and might not be detected by ordinary review.
- Openness: middle: Several workable persistence, identity, notification and completion-readiness designs needed a choice.
- Reach: high: The plan joins proof interpretation, project checks, review packets and corrections, completion integration and recoverable session notifications.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 18121 words now, 18121 words planned (0 words, 0.0%)
- govkit/rules/findings.md: 217 words now, 217 words planned (0 words, 0.0%)

Removed to pay for it:
- govkit/rules/findings.md: "take delivery corrected to execute, then re-check it." (8 words)

### Actions that need your yes

1. Write and locally commit temporary fixtures, and remove only the files and synthetic repositories this change creates in a unique ignored trial folder inside its own worktree. The replay needs real local Git states, with no remote, publication, install, live data, hosted project or Windows action. Run changed sources directly. Only the named fixture setup task and synthetic workflow may make fixture-only commits; no handed worker commits the actual change.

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
- the-test-file-tests-govkit-deliver-test-20261212 · The test file tests/govkit/deliver.test.mjs took 66 s in the run, over its 60 s limit: trim it or let the owner allow it (open when the Meaning was checked)
- guard-disposable-trial-starts-against-an-20261212 · Guard disposable trial starts against an inherited Paseo workspace (open when the Meaning was checked)
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- add-a-way-to-reconcile-an-uncertain-plan-20261211 · Add a way to reconcile an uncertain planner hand with confirmed host evidence (open when the Meaning was checked)
- consider-moving-the-project-s-testing-le-20261210 · Consider moving the project's testing level from growing to large: its everyday run was over the level's figure in three changes in a row: 252.3 s against 180 s, after 242.9 s and 255.6 s (open when the Meaning was checked)
- when-main-moves-while-the-project-s-chec-20261209 · When main moves while the project's check runs, done in place throws away a passing check and runs the whole suite again, though the new main only touched other files (open when the Meaning was checked)
- the-thrown-error-for-a-refused-start-rea-20261209 · The thrown error for a refused start reads "Error: Error: Model … not found" when printed with its type, since Paseo's own line already begins `Error:` (open when the Meaning was checked)
- the-testing-standard-s-paragraph-label-f-20261209 · The testing standard's paragraph label "Flaky tests" now begins with "A slow test or run is reported, never failed", which is not about flaky tests; move the sentence or rename the label in the next trim (open when the Meaning was checked)
- the-route-not-accepted-wrote-none-under-20261209 · The route 'not accepted' wrote 'none' under Not accepted, dropping the [open] reason written in the completion draft, so the owner's reason is no finding (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- the-ask-to-accept-a-change-is-written-by-20261209 · The ask to accept a change is written by the agent and its text is recorded nowhere, unlike the asks about what is wanted and on the plan (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- let-the-delivery-check-take-its-run-time-20261209 · Let the delivery check take its run time from a seam (a clock or a given total) so its tests need no real wait (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- bring-the-testing-guide-template-s-openi-20261209 · Bring the testing-guide template's opening comment and its "Limits check" line up to date (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-route-done-in-place-that-is-killed-dur-20261209 · A route done in place that is killed during its check leaves its commit on the change's branch; govkit next then says a rating was raised and sends the work to a plan review, and the route refuses not-in-place (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-entry-a-delivery-review-packet-gives-20261208 · The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- completion-s-record-can-say-follow-ups-r-20261207 · Completion's record can say 'Follow-ups raised: none' when the change raised one, and a follow-up named to the owner can be missing from the list (open when the Meaning was checked)
- a-host-level-publication-setting-that-pr-20261207 · A host-level publication setting that projects inherit, so each project need not set its own (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: delivery-convergence
action: plan-review
route: findings
date: 2026-12-12
session: 01a26b5c-62f1-73a7-9e4f-e5447f509651
authority: none needed
base: 1b68ddf19
summary: Keep the approach; close the missing research-input path, correct the testing basis and separate proofs that depend on later work.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Read
At 1b68ddf19: review, completion and sessions purposes and requirements, kit-text requirements, delivery-convergence item, approved Meaning, Tasks and approval ledger; packet research 153 and records:research.md entries 154, 155, 167, 208 and 209 (targeted reading).
Checked the cited case, ratings, planning and execution cards, testing guide, settings, reporter, live standard, plan parser, hand-over and wake paths, delivery, findings, route, integration and completion code.

## Do the tasks carry the whole meaning and nothing more?
All named edits fit the listed files or folders; existing Read paths resolve and the three absent test files are earlier creations. All work is handed; judgment and final wording are not left to cheap execution. Results, run identity, review, timing, routing and merge tasks track the scenario groups, but the packet producer loses citations before the planned consumer reads them. The focused commands are bounded by file or group, but one group spans two different implementation stages. See findings below.

## Are the Tests and Documentation sections sound?
The synthetic cases, fake time, minimal real Git boundaries, old-code checkpoint and one broad check fit the risks. Correct the guide claim and proof ordering below. The operator document and shared rule name their readers and points. The removal leaves routing to the command; the short addition concerns cross-action human judgment, not a mechanical test or a second copy of a record field. No growth is authorized. The live observations are separate from the mechanical replay; retain the approved fixture-only limits.

## Are the stated risks true, and what was left out?
The trusted settings exist; the recorded case supports a synthetic replay, not a claim that all historical failures occurred together. Current run summaries and scratch merge operations justify the stale-result, lost-detail and moving-base risks. Private bounded artifacts limit disclosure only if summaries and retrieval also respect that boundary. Existing timers support recovery in principle, not proof of delivery after a restart. An omitted failure window is a crash after claiming but before launching or arming a wake; exercise that boundary under the planned recovery cases. A claim alone proves neither liveness nor success.

## Can the tasks deliver the meaning and serve the purposes?
Yes after the corrections. Grouped diagnosis retains individual settlement, attempt history preserves real stops, and evidence-only resumption still checks unfinished tasks. Pending reading is not a verdict. The fresh-review and over-half rules, owner acceptance or simple approval, exact item application and final guarded ref update must still hold. Shared readiness must distinguish checks possible before a pass from the later acceptance itself: acceptedRun currently requires a passed route. Keeping the terminal result independent of notice delivery serves sessions without a second supervising worker.

## Is the research enough to judge the approach?
Yes for the design. The ledger replay, parser observations, follow-up classification, checkpoint constraints, identity and route audits support it. Code confirms consecutive evidence is coalesced, the packet uses parsed citations, and buildMerge writes a scratch worktree and reads candidate settings. The later reports correct the incomplete picture from the packet alone. Static host research does not establish automatic return; the real missed-notice trial and foreground fallback are essential. The research identified the citation defect but the task list does not pin its repair.

## Is there a better way the plan did not list?
Longer logs do not restore lost work; rerunning everything violates selective reuse; a mutable slot cannot fence late writers and an external service adds authority and deployment cost. A smaller implementation can reuse the existing conditional correction-target pattern rather than add another route. No simpler end-to-end replacement found. A key derived before applying relevant requirement edits, or a wake treated as evidence, would defeat the design.

## Is the plan's level right?
Agree: risk high because a false pass can silently reach other projects and reverting the kit would not undo those merges; openness middle because the specified outcomes and existing host and ledger boundaries leave a few viable storage and recovery strategies; reach high because verification, review dispatch, records, correction and final integration depend on one another. Beyond simple with a choice, approval before fresh challenge review, fresh delivery review and owner acceptance are appropriate.

## What could be improved
none

## Findings
- [corrected] Ensure all research bullets reach first and repeat reviewers, with a multi-bullet packet regression checking a later citation. Assign the parser fix or another complete citation source explicitly; adding locators for the parsed list alone still drops evidence. · evidence: govkit/bin/lib/plan.mjs parsePlan takes firstBullet, hand.mjs reviewInputs iterates plan.research.cited; this very packet contains only report 153 of six. The authority task (8.1) and packet tests do not address the lossy input, despite the taken-up parseplan follow-up. · touches: tasks · why: Task 8 now names the complete-citation parser fix and review packet source; the pre-code packet regression checks later citations in both first and repeat packets without altering Meaning.
- [corrected] Apply the existing project testing guide instead of declaring it absent. Record the applicable size, fixture, lane and cost rules, using current settings for temporary numeric limits rather than the older figures in the guide. · evidence: Tests says no filled guide; tests/TESTING.md explicitly binds this repository, classifies disposable Git tests as medium, specifies built and its exceptions and requires reasons for new files expected over 20 s alone. Testing standard, The testing guide. · touches: tasks · why: Tests now applies tests/TESTING.md size, copied/fresh fixture, lane and cost rules with current authoritative configuration and no budget or Meaning change.
- [corrected] Separate the run-lifecycle proof from host notification and recovery, or explicitly hand the dependent work together before proving it. Give the notification implementation a focused proof that fails if lost-notice recovery is absent. · evidence: the restart tests (2.1) put notice loss and single consumption in lifecycle; the run task (6) requires that entire group green before the host and filing work (7), whose proof selects only verdict in a different file. A fake host exercising the run alone cannot prove the later adapter wiring. · touches: tasks · why: The durable lifecycle and adapter notification tests are separate; the notification task proves dropped-notice recovery, single take-in and the verdict gate together at its actual boundary.
- [note] Reuse the existing conditional target selection for the no-work case, keeping the default execute route for real corrections; check the displayed next action as well as the saved target. · evidence: govkit/cards/planning.md lists execute for both correction routes but govkit/bin/lib/action.mjs:1146-1148 already overrides the target for corrected.
