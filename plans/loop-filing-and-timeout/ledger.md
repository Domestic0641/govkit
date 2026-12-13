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
