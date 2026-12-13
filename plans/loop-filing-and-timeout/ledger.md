# Plan ledger: loop-filing-and-timeout

---

entry: 1
kind: approval
record: plan-ledger
plan: loop-filing-and-timeout
action: planning
route: plan written
date: 2026-12-13
session: 01a27065-3107-7757-ae27-cc4e680d9477
authority: Apppfe and ensure that the live test uses deepseek 4.1 flash
base: e21c10531
summary: Accept real filing receipts in the mechanical loop. A successful filing advances to the next task; a refused filing still blocks without advancing.
approved: meaning
checked: 2026-12-13T17:52:16.950Z
recorded: 2026-12-13T17:52:41.036Z

## Approved
The Meaning part of plans/loop-filing-and-timeout/plan.md as checked (fingerprint 638e7d0d04e1).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. How should govkit tell a delivery repair that still needs work from an evidence-only correction?**

- Recommended: Require an explicit choice at the delivery corrected route. For each corrected delivery finding, the planner names the approved task to reopen or says it is ready for review. No choice means no transition.
- Other options, not recommended: Add an evidence value or work field to each finding settlement: makes the distinction earlier, but requires changing ledger or settlement handling and still needs a way to resolve already-settled findings. Rely on guidance alone: less code, but an ambiguous settlement can still silently bounce.
- Why: This stops the observed silent return to review, including for findings already settled under the old rules. It leaves touches as meaning, tasks or delivery, names real work without rewriting the approved plan, and records why execution was reopened.

### How it will be built

- Accept real filing receipts in the mechanical loop. A successful filing advances to the next task; a refused filing still blocks without advancing.
- Make the planner explicitly say what each corrected delivery finding still needs. Reopen only the named approved tasks for an implementation repair, even if old evidence says they are done. Return straight to review for evidence or a decision only if there is no work left. Apply the same distinction on simple and beyond-simple work.
- Keep the approved plan and the worker's write and proof limits intact. A real plan amendment still belongs in planning. Missing or contradictory repair instructions stop with a next step rather than going through an empty execution or review.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Loop filing | Filing-policy adapter | Treat fresh and already-filed receipts as success; report a refusal or thrown error as a filing blocker. Prove the real policy moves between two tasks and cannot advance on a refusal. |
| Correction route | Planning after delivery findings | Require a disposition keyed by finding ID for corrected delivery lines in the current review: review-only or one or more existing approved task numbers. Missing, unknown or contradictory choices stop. Parse the delimited touches field, not prose. Keep dropped lines and notes from selecting work; accepted lines can carry a decision but do not themselves reopen implementation or grant new authority. |
| Repair work | Execute, hands, loop and delivery | Pin the mapping on the correction route and apply it only to that round. Do not reuse pre-correction evidence for named tasks. Hand each named task its linked findings under its original files, actions and proof; reuse other evidence only if it still holds. Do not return to review until the required repair has fresh, verified delivery evidence. |
| Guidance | Findings rule and route help | Keep the distinction between task amendments, unchanged-plan implementation and evidence in one rule; let the command print syntax and repair instructions. Check both worker renders and all affected planning renders. |

### Simpler alternatives considered

- Infer repair from a missing code diff or evidence. Rejected: a missing diff fits both an outstanding code fix and a valid evidence-only settlement, and old evidence can still mark every task done in both cases.

### Risks and assumptions

- Assumes: old done evidence stays valid when the approved task and code did not change (checked: exact-seam report 230 and the recorded correction at convergence-hardening ledger entry 8)
- Risk: a planner wrongly declares evidence-only or maps a finding to a task whose scope cannot fix it → show and record the choice with the finding; reject structurally invalid choices and keep stage, task and evidence guards. Review still judges the substance. A needed plan change goes back through the applicable planning approval; simple work does not gain an unapproved task edit.
- Risk: rendering or guidance diverges from the command → the command is the source for dispositions and refusal remedies; measure the findings rule, both worker projections and all affected planning projections. The scratch trial replays an all-delivered correction: real planners must tell repair from evidence without relabelling a code fix as a plan edit.
- Risk: a previously blocked loop stays blocked → no automatic recovery of old runs is promised; the fix applies to a fresh run.

### The ratings

- Risk: middle: Touches execution loop filing contract, simple-path delivery-corrected routing, and kit text; owner requested an independent plan review against the end-to-end convergence objective.
- Openness: middle: Each defect has a direct seam verified by research against main e21c10531. · raised: Distinguishing outstanding implementation from evidence-only work on delivery corrected admits materially different designs (new touches value vs route flag vs guidance).
- Reach: middle: Changes the loop receipt, delivery-correction routing, evidence selection and hand inputs, plus focused tests and guidance.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 18023 words now, 17998 words planned (−25 words, −0.1%)
- govkit/rules/findings.md: 217 words now, 207 words planned (−10 words, −4.6%)
- govkit/cards/planning.md: 2048 words now, 2033 words planned (−15 words, −0.7%)

Removed to pay for it:
- govkit/rules/findings.md: "A finding is anything a review, a worker or the owner raises against the work." (15 words)
- govkit/rules/findings.md: "- **Delivery:** take delivery corrected." (5 words)
- govkit/cards/planning.md: "A finding that touches a purpose, a wanted item or the meaning sends the work back through the stop that approved it." (22 words)

### Actions that need your yes

1. Run the slow-lane live check in a disposable local Git project, with up to five fresh planner sessions total (up to three setup attempts and three counted runs, reusing a successful setup run as the first counted run); cap the whole check at 30 minutes and US$3. Start no other agents inside the trial; use no real project data, external remote, or production settings. Remove only the trial's temporary repository and session/project resources at the end.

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
- update-govkit-docs-action-command-md-del-20261213 · Update govkit/docs/action-command.md deliver-check description to say it runs proofs on a materialized HEAD snapshot rather than the live worktree (open when the Meaning was checked)
- an-unapproved-review-first-plan-cannot-s-20261213 · An unapproved review-first plan cannot switch to ask-first when openness rises (open when the Meaning was checked)
- the-test-file-tests-govkit-deliver-test-20261212 · The test file tests/govkit/deliver.test.mjs took 66 s in the run, over its 60 s limit: trim it or let the owner allow it (open when the Meaning was checked)
- reconcile-the-testing-guide-s-repeated-t-20261212 · Reconcile the testing guide's repeated timing figures with the active settings (open when the Meaning was checked)
- catch-plan-tasks-that-hand-edit-requirem-20261212 · Catch plan tasks that hand-edit requirements applied by completion (open when the Meaning was checked)
- worker-hand-over-prompt-says-commit-noth-20261210 · Worker hand-over prompt says 'Commit nothing' without scoping it to the change worktree, blocking live-check workers that must commit inside disposable /tmp/ checkouts (open when the Meaning was checked)
- consider-moving-the-project-s-testing-le-20261210 · Consider moving the project's testing level from growing to large: its everyday run was over the level's figure in three changes in a row: 252.3 s against 180 s, after 242.9 s and 255.6 s (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-testing-standard-s-paragraph-label-f-20261209 · The testing standard's paragraph label "Flaky tests" now begins with "A slow test or run is reported, never failed", which is not about flaky tests; move the sentence or rename the label in the next trim (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- let-the-delivery-check-take-its-run-time-20261209 · Let the delivery check take its run time from a seam (a clock or a given total) so its tests need no real wait (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- choose-the-tests-a-change-runs-from-the-20261209 · Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none (open when the Meaning was checked)
- bring-the-testing-guide-template-s-openi-20261209 · Bring the testing-guide template's opening comment and its "Limits check" line up to date (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-trial-harness-script-that-makes-the-pr-20261209 · A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: loop-filing-and-timeout
action: plan-review
route: findings
date: 2026-12-13
session: 01a27065-3107-7757-ae27-cc4e680d9477
authority: none needed
base: 62f2389bd
summary: Findings: pin the actual loop queue and repair evidence gate, close the alternate route, include the hand regression, correct guidance and resolve live-trial authority and risk before building.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Read
At 62f2389bd I read the recorded approval, loop-filing-receipt, execution, review and planning purposes and requirements, kit-text requirements, research 228 and 230, Meaning and all seven tasks.
Checked the checkpoint note on records, convergence-hardening ledger, CLI, action, loop, hand, finding, deliver and completion paths, relevant tests, cards, placement, ratings, testing guide, scratch instructions and live-check standard. No tests run.

## Do the tasks carry the whole meaning and nothing more?
Not yet. All listed writes are in Parts and the files exist. The adapter and two real filings address both halves of the receipt contract. The reviewed test-only checkpoint is bounded, separately authorized and appropriately planner-only. The route work names the right policy but does not prove the actual queue or all ways into review. Parts omits a test that must change. The live trial is not a small low-risk planner edit. See findings below.

## Are the Tests and Documentation sections sound?
The old-runtime assertions, pre-code checkpoint and focused green groups justify separating tests and implementation. Real Git is needed for receipts, route identity and reuse; pure classification belongs in memory. The existing scratch plan's second task is ineligible, so the two-task variant needs two eligible tasks. The user reference names its reader and purpose. The shared judgment belongs in the rule and the two duplicate removals plus definition trim are reasonable; the new card sentence fails placement. The trial has an exact model, caps and observable pass criteria but conflicting runner instructions.

## Are the stated risks true, and what was left out?
Yes, humans can misclassify work; structural checks cannot read intent. Reuse depends on assignment and code, not a done label alone. Blocked runs remain blocked. Byte checks cannot establish that the rendered route is usable. Missing risks: an alternate planning route can skip selection, the engine can run a different queue than announced, and a previously genuine proof can predate this repair. These are not covered by inspecting a hand packet.

## Can the tasks deliver the meaning and serve the purposes?
The approved cross-path distinction serves the item's simple case and review R7 without amending approved tasks. A policy adapter preserves execution R7 and the planned checkpoint supports review R10. Without the corrections below, work can be repeated or skipped, defeating the execution and review purposes. No requirement change is needed to fix those gaps.

## Is the research enough to judge the approach?
Enough for the receipt and the choice to ask explicitly: the real return shapes and the zero-edit correction are documented and match the code. The proposed unchanged-plan refusal in report 230 would miss the actual delivery-labelled bounce. The reports do not establish the expanded design's queue, alternate route or proof freshness; the repository checks below identify where to close those gaps. The trial's runner conflict remains unresolved.

## Is there a better way the plan did not list?
No simpler reliable replacement for the approved choice. A diff cannot distinguish missing evidence from work, and changing settlement format alone strands old settlements. For dispatch, use the already computed remaining tasks rather than adding a second repair selector; see the loop finding.

## Is the plan's level right?
Risk high, not middle: code is reversible but a mistaken paid trial affects money and cannot be undone; the ratings floor has no dollar threshold. Openness middle is right: a few credible ways to collect the distinction, not an undefined problem. Reach middle is reasonable: a few linked execution, correction and verification paths, not all kit operations. Keep ask-first and challenge; high risk requires fresh delivery review.

## What could be improved
none

## Findings
- [corrected] Pin the computed pending queue at real loop start and prove actual dispatch and saved-state adoption when only the second eligible task is reopened. Packet assertions alone miss rerunning the first task or an empty queue behind an already-done ineligible task. Use the existing pending selection at engine creation rather than recomputing eligibility from the full plan. · evidence: action.mjs:365–374 computes tasks but does not pass them to engine; loop.mjs:97,503–520 seeds from the full HEAD prefix; tasks 2.2 and 5.4–5.5 · touches: tasks · why: Use the computed pending queue at loop admission; pin second-only dispatch and adoption in the real start and recovery paths, including a delivered ineligible predecessor.
- [corrected] Close the reviewed-path bypass for a corrected delivery finding. Exercise the same unchanged plan through plain corrected, including a mixed plan amendment and outstanding delivery repair, and require a safe next step that preserves outstanding work. · evidence: action.mjs:1344–1377 permits corrected on unchanged reviewed meaning, returning straight to review when old evidence holds; tasks 5.1–5.3 restrict dispositions to delivery corrected and leave other routes unchanged · touches: tasks · why: Require disposition on every route that could leave delivery findings behind; preserve approved task amendments on corrected and require the same mapping for a mixed correction.
- [corrected] Specify and test the round boundary at execute delivered and the passing verdict, not only deliveredTasks. With two mapped repairs, submit just one, then try a pre-round base copied into a new entry and an incomplete outcome; none may clear the outstanding repair. Prove a later round does not inherit the old mapping. · evidence: action.mjs:1122–1146 accepts afterReview independently of done, 1432–1448 uses allDelivered to skip a missing draft, and deliver.mjs:216–230 compares terms and code without outcome or correction epoch; tasks 2.1 and 5.4 do not pin these paths · touches: tasks · why: Pin current-round done outcome, proof, and base at both delivery gates; prove partial, pre-round and incomplete evidence cannot clear repairs, and a later round does not inherit the map.
- [corrected] Include the existing re-review hand regression in Parts, Tests, permitted writes and the reviewed checkpoint. Supply its explicit mapping and retain its packet assertion. · evidence: tests/govkit/hand-rereview.test.mjs:171–192 settles delivery and takes the now-forbidden unqualified route; task 2 cannot edit it · touches: tasks · why: Name hand-rereview.test.mjs in the revised parts and checkpoint; supply its explicit disposition and retain the packet assertion.
- [corrected] Replace the card proof row saying the check resolves its destination: that just describes a command and leaves the nominal execute arrow misleading. Put the actual destination in command output and use the shared judgment to distinguish an unchanged-plan code fix from a task amendment, including what to do on simple work where corrected is unavailable. · evidence: kit-text R1 and R3, planning.md:215–222, findings.md Tasks bullet, Kit text proof and task 6.2 · touches: tasks · why: Remove the proposed card instruction, show the actual destination in command output, and keep the planning-versus-delivery judgment in the shared findings rule.
- [corrected] Resolve who may run the paid trial before assigning it here. The specific model and budget approval is real but the binding Growing paragraph says agents never run the slow lane. Obtain an explicit governing resolution or use a permitted runner and independent observation; ensure the scratch kit is the changed tree, not the test-only checkpoint. · evidence: testing standard Growing, tests/TESTING.md Lanes, tests/scratch-trial/README.md:17 archives HEAD, tasks 3 and 7, approval entry 1 · touches: meaning (the reviewer said tasks) · why: Revise the Meaning to ask for a one-trial planner-only waiver, retain the exact model and existing limits, require a source snapshot of the changed tree and keep independent observation.
- [corrected] Raise risk to high and require fresh delivery review. The paid trial is a real monetary effect even in a disposable checkout; an erroneous launch spends money a revert cannot recover. · evidence: ratings Risk high floor, Actions that need a yes, task 7 and review R4 · touches: meaning · why: Record risk high for the irreversible paid trial and require fresh delivery review before acceptance.

---

entry: 3
kind: approval
record: plan-ledger
plan: loop-filing-and-timeout
action: planning
route: plan written
date: 2026-12-13
session: 01a27065-3107-7757-ae27-cc4e680d9477
authority: Yes
base: dfe138169
summary: Accept real filing receipts in the mechanical loop. A successful filing advances to the next task; a refused filing still blocks without advancing.
approved: revised meaning
re-check: fresh reviewer: close the challenge findings on bypasses, evidence freshness and trial authority before execution
checked: 2026-12-13T17:56:33.950Z
recorded: 2026-12-13T18:06:05.407Z

## Approved
The Meaning part of plans/loop-filing-and-timeout/plan.md as checked (fingerprint be6969007a36).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. May the planner run this one paid DeepSeek V4.1 Flash trial, despite the general rule that agents do not run the slow lane and planner-local tasks must be low risk?**

- Recommended: Allow only the planner to set up, run and clean up the already approved Linux scratch trial. Verify the exact model, a snapshot of the changed implementation and enforceable caps before launch. A fresh delivery reviewer checks the observed result. No model substitution, extra authority or larger budget.
- Other options, not recommended: Have you run the trial under the same limits and return the evidence for independent review. This avoids an exception but requires your time and access to the scratch setup.
- Why: The project guide assigns this trial to the planner, but the binding standards and fresh-worker rule would otherwise prevent that. A one-trial exception resolves the conflict without changing any standing rule.

### How it will be built

- Accept real filing receipts in the mechanical loop. A successful filing advances to the next task; a refused filing still blocks without advancing.
- Make the planner explicitly say what each corrected delivery finding still needs. Reopen only the named approved tasks for an implementation repair, even if old evidence says they are done. Return straight to review for evidence or a decision only if there is no work left. Apply the same distinction on simple and beyond-simple work.
- Keep the approved plan and the worker's write and proof limits intact. A real plan amendment still belongs in planning. Missing or contradictory repair instructions stop with a next step rather than going through an empty execution or review.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Loop filing | Filing-policy adapter | Treat fresh and already-filed receipts as success; report a refusal or thrown error as a filing blocker. Prove two real filings advance, a refusal blocks, and a repair run dispatches and recovers only the pending queue, not the full plan. |
| Correction route | Planning after delivery findings | Require a disposition keyed by finding ID for corrected delivery lines in the current review: review-only or one or more existing approved task numbers. Missing, unknown or contradictory choices stop on either correction route. If a reviewed change has both a task amendment and a delivery repair, its planning correction must carry the repair mapping as well. Use only the delimited field and corrected lines to select work. |
| Repair work | Execute, hands, loop and delivery | Pin the mapping on the correction route and apply it only to that round. Do not reuse pre-correction evidence for named tasks. Hand each named task its linked findings under its original files, actions and proof; reuse other evidence only if it still holds. Reject partial repair, incomplete outcomes and pre-round evidence at both the delivered route and the passing verdict. Do not reuse the mapping in a later round. |
| Guidance | Findings rule and route help | Keep the distinction between task amendments, unchanged-plan implementation and evidence in one rule; let the command print syntax and repair instructions. Print the actual next action from the command, and check both worker renders and all affected planning renders. |

### Simpler alternatives considered

- Infer repair from a missing code diff or evidence. Rejected: a missing diff fits both an outstanding code fix and a valid evidence-only settlement, and old evidence can still mark every task done in both cases.

### Risks and assumptions

- Assumes: old done evidence stays valid when the approved task and code did not change (checked: exact-seam report 230 and the recorded correction at convergence-hardening ledger entry 8)
- Risk: a planner wrongly declares evidence-only or maps a finding to a task whose scope cannot fix it → show and record the choice with the finding; reject structurally invalid choices and keep stage, task and evidence guards. Review still judges the substance. A needed plan change goes back through the applicable planning approval; simple work does not gain an unapproved task edit.
- Risk: rendering or guidance diverges from the command → the command is the source for dispositions and refusal remedies; measure the findings rule, both worker projections and all affected planning projections. The scratch trial replays an all-delivered correction: real planners must tell repair from evidence without relabelling a code fix as a plan edit.
- Risk: a wrong launch spends money that a revert cannot recover → risk is high, verify the exact model and all caps before any launch, and require independent delivery review.
- Risk: a previously blocked loop stays blocked → no automatic recovery of old runs is promised; the fix applies to a fresh run.

### The ratings

- Risk: high: Touches execution loop filing contract, simple-path delivery-corrected routing, and kit text; owner requested an independent plan review against the end-to-end convergence objective. · raised: The approved paid live trial spends money that reverting cannot recover; delivery needs a fresh reviewer.
- Openness: middle: Each defect has a direct seam verified by research against main e21c10531. · raised: Distinguishing outstanding implementation from evidence-only work on delivery corrected admits materially different designs (new touches value vs route flag vs guidance).
- Reach: middle: Changes the loop receipt, delivery-correction routing, evidence selection and hand inputs, plus focused tests and guidance.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 18023 words now, 17986 words planned (−37 words, −0.2%)
- govkit/rules/findings.md: 217 words now, 202 words planned (−15 words, −6.9%)
- govkit/cards/planning.md: 2048 words now, 2026 words planned (−22 words, −1.1%)

Removed to pay for it:
- govkit/rules/findings.md: "A finding is anything a review, a worker or the owner raises against the work." (15 words)
- govkit/rules/findings.md: "- **Delivery:** take delivery corrected." (5 words)
- govkit/rules/findings.md: "- **Tasks:** correct them in planning and take corrected." (9 words)
- govkit/rules/findings.md: "Use plan written --unchanged with a reason for wording-only edits to the Meaning." (13 words)
- govkit/cards/planning.md: "A finding that touches a purpose, a wanted item or the meaning sends the work back through the stop that approved it." (22 words)

### Actions that need your yes

1. Run the slow-lane live check in a disposable local Git project, with up to five fresh planner sessions total (up to three setup attempts and three counted runs, reusing a successful setup run as the first counted run); cap the whole check at 30 minutes and US$3. Start no other agents inside the trial; use no real project data, external remote, or production settings. Remove only the trial's temporary repository and session/project resources at the end. The planner alone may orchestrate this one trial as an exception to the slow-lane and planner-local work rules; no exception applies to any other work. Every live session must use DeepSeek V4.1 Flash with no substitution.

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

The loop queue, alternate correction route, repair evidence and guidance findings (2.1–2.5) sharpen the same design. The trial-runner conflict and irreversible spend (2.6–2.7) require a one-trial approval and fresh delivery review. The model and existing trial limits are unchanged.

## Follow-ups read
- update-govkit-docs-action-command-md-del-20261213 · Update govkit/docs/action-command.md deliver-check description to say it runs proofs on a materialized HEAD snapshot rather than the live worktree (open when the Meaning was checked)
- an-unapproved-review-first-plan-cannot-s-20261213 · An unapproved review-first plan cannot switch to ask-first when openness rises (open when the Meaning was checked)
- the-test-file-tests-govkit-deliver-test-20261212 · The test file tests/govkit/deliver.test.mjs took 66 s in the run, over its 60 s limit: trim it or let the owner allow it (open when the Meaning was checked)
- reconcile-the-testing-guide-s-repeated-t-20261212 · Reconcile the testing guide's repeated timing figures with the active settings (open when the Meaning was checked)
- catch-plan-tasks-that-hand-edit-requirem-20261212 · Catch plan tasks that hand-edit requirements applied by completion (open when the Meaning was checked)
- worker-hand-over-prompt-says-commit-noth-20261210 · Worker hand-over prompt says 'Commit nothing' without scoping it to the change worktree, blocking live-check workers that must commit inside disposable /tmp/ checkouts (open when the Meaning was checked)
- consider-moving-the-project-s-testing-le-20261210 · Consider moving the project's testing level from growing to large: its everyday run was over the level's figure in three changes in a row: 252.3 s against 180 s, after 242.9 s and 255.6 s (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-testing-standard-s-paragraph-label-f-20261209 · The testing standard's paragraph label "Flaky tests" now begins with "A slow test or run is reported, never failed", which is not about flaky tests; move the sentence or rename the label in the next trim (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- let-the-delivery-check-take-its-run-time-20261209 · Let the delivery check take its run time from a seam (a clock or a given total) so its tests need no real wait (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- choose-the-tests-a-change-runs-from-the-20261209 · Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none (open when the Meaning was checked)
- bring-the-testing-guide-template-s-openi-20261209 · Bring the testing-guide template's opening comment and its "Limits check" line up to date (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-trial-harness-script-that-makes-the-pr-20261209 · A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: loop-filing-and-timeout
action: plan-review
route: findings
date: 2026-12-13
session: 01a27065-3107-7757-ae27-cc4e680d9477
authority: none needed
base: d12ff79dd
summary: Findings: all seven entry 2 findings are resolved, but task 2 omits the existing third-round delivery-corrected test in action-corrections.test.mjs that will break under the new disposition requirement.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
At d12ff79dd I read the revised Meaning and Tasks, approval entry 3, entry 2 findings and settlements, and research 228 and 230.
Checked `action.mjs`, `loop.mjs`, `deliver.mjs`, `render.mjs`, `rules/findings.md`, `cards/planning.md`, `capabilities/kit-text.md`, `standards/testing.md`, `standards/live-check.md`, `standards/documentation.md`, `rules/ratings.md`, `tests/TESTING.md`, `tests/scratch-trial/README.md`, and existing `delivery corrected` / `corrected` callers in `tests/govkit/` (`hand-rereview.test.mjs`, `action-corrections.test.mjs`, `delivery-gates.test.mjs`, `open.test.mjs`, `render.test.mjs`). No tests run.

## Do the tasks carry the whole meaning and nothing more?
Almost. Every Write path in tasks 1–7 is now listed in Parts affected, including `tests/govkit/hand-rereview.test.mjs` and `new: govkit/audit/loop-filing-and-timeout-trial.md`. Tasks 2.1–2.4 and 5.1–5.7 now pin the computed pending queue at real loop admission and recovery, close the plain `corrected` bypass on unchanged plans, require the disposition map on mixed corrections, enforce current-round `done` evidence and post-correction base at both `execute delivered` and `passEvidenceGate`, and include `hand-rereview.test.mjs` in task 2 and the task 3 checkpoint. Task 7 now materializes the changed worktree candidate with a mechanical digest check rather than archiving HEAD, and its `Where: here` exception is expressly approved by the owner in entry 3. One task-level gap remains: `tests/govkit/action-corrections.test.mjs:316-345` settles a `delivery-review` finding (`touches: delivery`) and takes `delivery corrected` without `--disposition`, and is neither named in task 2.1 nor writable in task 5 (see finding 1).

## Are the Tests and Documentation sections sound?
Yes, apart from finding 1. The Tests section adds `hand-rereview.test.mjs` and covers current-round completion, passing verdict, and loop admission/recovery under the focused `delivery disposition` pattern. Kit text proof removes the `planning.md` card addition and keeps the shared `Tasks` and `Delivery` judgments in `govkit/rules/findings.md` with net byte reduction, meeting `kit-text` R1–R3. Documentation names file, reader, kind and point for each file. The live-check task matches the live-check standard and the owner's one-trial slow-lane waiver in approval entry 3.

## Are the stated risks true, and what was left out?
The added risk for irreversible paid-trial spend is accurate and matched by Risk: high, pre-launch model and cap checks, and fresh delivery review. The three risks left out in entry 2 (plain `corrected` bypass, loop queue mismatch, and pre-round or incomplete evidence at both delivery gates) are now covered in the Meaning and Tasks. No further Meaning risk is missing; the remaining gap is the omitted existing test fixture in finding 1.

## Can the tasks deliver the meaning and serve the purposes?
Yes, once finding 1 is fixed. The revised Meaning and Tasks preserve execution R7, review R5–R7 and R10, planning R11, and kit-text R1–R3. Approval entry 3 provides the owner's explicit governing resolution for the one-trial planner-only slow-lane exception and fresh delivery review.

## Is the research enough to judge the approach?
unchanged since entry 2

## Is there a better way the plan did not list?
unchanged since entry 2

## Is the plan's level right?
Yes. Risk is now `high` (meeting the ratings high floor for irreversible monetary spend in the paid trial, requiring fresh delivery review), Openness `middle`, and Reach `middle`. All three ratings and reasons are right, and the revised Meaning was approved by the owner in entry 3.

## What could be improved
none

## Findings
- [corrected] Update the existing third-round delivery-corrected test in tests/govkit/action-corrections.test.mjs:316-345 in task 2 (and align guard order with task 5.3). That test settles delivery-review finding 6.1 as touches: delivery, asserts owner-action on unqualified corrected and delivery corrected at line 328, and takes delivery corrected with --owner and no disposition at line 339; the earlier instruction to update affected delivery-settlement fixtures was dropped in the task 2 revision, task 2.5 only runs the delivery disposition pattern, and task 5 cannot edit the checkpointed test file. · evidence: tests/govkit/action-corrections.test.mjs:318-345, govkit/bin/lib/action.mjs:1357-1428, plan tasks 2.1, 2.5, 3.1, 5.3 · touches: tasks · why: Keep the third-round owner gate ahead of disposition refinement, require a valid review disposition after the owner answers, and include the existing fixture in the focused test group and test-only checkpoint.
