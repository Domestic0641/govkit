# Plan ledger: convergence-hardening

---

entry: 1
kind: approval
record: plan-ledger
plan: convergence-hardening
action: planning
route: plan written
date: 2026-12-13
session: cec6751a-6686-4472-ae2a-bb8123845ce7
authority: Yes
base: a75aba7c2
summary: Unblock delivery convergence and stop wasted review cycles
approved: what is wanted
checked: 2026-12-13T14:55:12.478Z
recorded: 2026-12-13T14:55:21.702Z

## Approved
What is wanted: the item delivery-evidence-convergence, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Fixes concrete defects in evidence gating, draft preservation, packet holds, reuse display, and verification-run cleanup without weakening any verification gate; cleanly revertible and verified by focused tests.
- Openness: low: Each defect has one direct fix traced to a specific function seam in research report 224.
- Reach: middle: Touches action.mjs, deliver.mjs, hand.mjs, complete.mjs, verification-run.mjs, and their tests.

### Item 1 of 2: Unblock delivery convergence and stop wasted review cycles

- Capability: review (existing), execution (existing), completion (existing)
- Depends on: nothing

**Contributes to**

- review: Makes delivery review accept unchanged task evidence after a task revision, gives handed reviewers valid headings, and shows when a background check was reused.
- execution: Preserves completed task evidence across execution cycles and loop stops so finished tasks are not lost or re-filed through extra cycles.
- completion: Removes a finished change's verification record during cleanup so completed plans leave no stale check state behind.
- Objective: Cost and Owner's time — eliminates deadlocks and redundant execute-to-delivery-review cycles while preserving every verification gate.

**Why**

Revising a simple multi-task plan deadlocks delivery review on stale-evidence checks while execution can lose completed task evidence across cycles. Handed delivery reviewers are also given headings that submission refuses, background check reuse is hidden at start, and completed plans leave stale verification records behind.

**What changes**

- Unchanged tasks with verified passing evidence stay valid through delivery review after a later task-only plan revision, instead of triggering a stale-evidence deadlock.
- Execution preserves previously filed task evidence across loop stops and multi-task cycles so completed tasks do not have to be re-filed through extra review rounds.
- Handed delivery-review packets include only the headings that record submission accepts for that plan's path and scope.
- Starting a delivery review explicitly states when a matching passed background check was reused.
- Finishing or removing a change deletes its verification run record along with the rest of its temporary state.

**Why this is the least that does it**

Every item here is a direct defect in the same execution-to-delivery-review convergence loop; fixing only the stale-evidence gate would still leave multi-task cycles losing evidence or bouncing on invalid review-packet headings.

**You will see**

- A revised simple multi-task plan passes delivery review without re-running or re-filing unchanged tasks, and without losing earlier tasks' evidence across a loop stop.
- A handed delivery-review draft filled from its packet passes submission without heading errors, and a reused background check prints a reuse line on review start.
- Removing a completed change leaves no verification run record behind, and the affected execution, review, packet, and cleanup tests pass.

**Not included**

- Changing when a revised simple plan asks the owner for a second approval.
- Changing how check input fingerprints, test timing limits, or the mechanical loop's retry policy work.

### Item 2 of 2: Revise simple plans without unnecessary owner stops

- Capability: owner-approvals (existing), planning (existing)
- Depends on: nothing

**Contributes to**

- owner-approvals: Keeps simple work to one owner approval unless a revision raises ratings, adds an owner-only action, or goes outside the approved item.
- planning: Removes false plan-revision check failures on backticked commands in affected parts and on paths already removed by earlier tasks.
- Objective: Owner's time and Cost — avoids interrupting the owner and burning planner turns on routine in-scope simple-plan revisions.

**Why**

Adding a fix-up task or updating the affected-parts list inside an already-approved simple item currently forces a second owner approval stop. Plan revisions also fail on trivial path-parsing friction when citing backticked commands or files already removed by completed tasks.

**What changes**

- Revising a simple plan's affected parts or tasks while staying within the approved item's scope, ratings, and approved actions proceeds without asking the owner again.
- Simple-plan revisions that raise any rating, add an action requiring owner approval, or step outside the approved item still stop and ask the owner.
- Plan-revision checks accept backticked command examples in affected parts without treating them as repository paths.
- Plan-revision checks allow citing paths that were already deleted by completed tasks on the same branch.

**You will see**

- Adding a fix-up task and its affected file to an in-scope simple plan commits and continues without a second owner approval stop, while raising a rating or adding a restricted action still stops.
- Plan checks accept backticked commands in affected parts and paths removed by completed tasks, and the affected planning and approval-route tests pass.

**Not included**

- Changing approval rules for plans beyond the simple path.
- Automatically selecting done-in-place work or scoped owner waivers (covered by the separate automatic-in-place item).

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted items are recorded, in this order: item 1, Unblock delivery convergence and stop wasted review cycles (delivery-evidence-convergence); item 2, Revise simple plans without unnecessary owner stops (simple-revision-no-extra-stop).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Recommend starting with `delivery-evidence-convergence` first, then `simple-revision-no-extra-stop`. Neither depends on the other, but fixing `delivery-evidence-convergence` first removes the active deadlock and wasted delivery-review cycles on `main` immediately so subsequent changes converge cleanly.

How item 1 goes, the one to begin on: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- update-govkit-docs-action-command-md-del-20261213 · Update govkit/docs/action-command.md deliver-check description to say it runs proofs on a materialized HEAD snapshot rather than the live worktree (open when the Meaning was checked)
- the-test-file-tests-govkit-deliver-test-20261212 · The test file tests/govkit/deliver.test.mjs took 66 s in the run, over its 60 s limit: trim it or let the owner allow it (open when the Meaning was checked)
- reconcile-the-testing-guide-s-repeated-t-20261212 · Reconcile the testing guide's repeated timing figures with the active settings (open when the Meaning was checked)
- worker-hand-over-prompt-says-commit-noth-20261210 · Worker hand-over prompt says 'Commit nothing' without scoping it to the change worktree, blocking live-check workers that must commit inside disposable /tmp/ checkouts (open when the Meaning was checked)
- consider-moving-the-project-s-testing-le-20261210 · Consider moving the project's testing level from growing to large: its everyday run was over the level's figure in three changes in a row: 252.3 s against 180 s, after 242.9 s and 255.6 s (open when the Meaning was checked)
- when-main-moves-while-the-project-s-chec-20261209 · When main moves while the project's check runs, done in place throws away a passing check and runs the whole suite again, though the new main only touched other files (open when the Meaning was checked)
- the-testing-standard-s-paragraph-label-f-20261209 · The testing standard's paragraph label "Flaky tests" now begins with "A slow test or run is reported, never failed", which is not about flaky tests; move the sentence or rename the label in the next trim (open when the Meaning was checked)
- the-route-not-accepted-wrote-none-under-20261209 · The route 'not accepted' wrote 'none' under Not accepted, dropping the [open] reason written in the completion draft, so the owner's reason is no finding (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- the-ask-to-accept-a-change-is-written-by-20261209 · The ask to accept a change is written by the agent and its text is recorded nowhere, unlike the asks about what is wanted and on the plan (open when the Meaning was checked)
- let-the-delivery-check-take-its-run-time-20261209 · Let the delivery check take its run time from a seam (a clock or a given total) so its tests need no real wait (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- choose-the-tests-a-change-runs-from-the-20261209 · Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none (open when the Meaning was checked)
- bring-the-testing-guide-template-s-openi-20261209 · Bring the testing-guide template's opening comment and its "Limits check" line up to date (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-trial-harness-script-that-makes-the-pr-20261209 · A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run (open when the Meaning was checked)
- a-route-done-in-place-that-is-killed-dur-20261209 · A route done in place that is killed during its check leaves its commit on the change's branch; govkit next then says a rating was raised and sends the work to a plan review, and the route refuses not-in-place (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- completion-s-record-can-say-follow-ups-r-20261207 · Completion's record can say 'Follow-ups raised: none' when the change raised one, and a follow-up named to the owner can be missing from the list (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-host-level-publication-setting-that-pr-20261207 · A host-level publication setting that projects inherit, so each project need not set its own (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)
