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

---

entry: 2
kind: evidence
record: plan-ledger
plan: convergence-hardening
action: execute
route: delivered
date: 2026-12-13
session: unknown
authority: none needed
base: e83fd1f1c
summary: The evidence gate accepts an unchanged task's evidence after a plan-only revision, and a regression test shows it while forged, changed-code and changed-task evidence stay refused.
task: 1
outcome: done
worker: tasks-20261213145540 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`: `passEvidenceGate` now computes `deliveredTasks(repo, t.name)` once before the task loop. When the review base is not an ancestor of the entry's `base`, the entry is accepted only if its base is an ancestor of `HEAD`, the task is in `deliveredTasks`, and its base is at or after the plan's first write (`writtenFirst`). The four existing refusals and the stale-base refusal are unchanged; only the stale-base condition gained this second way to stand.
- `tests/govkit/delivery-gates.test.mjs`: two regression tests. `buildRevised` delivers the plan, raises reach, passes a fresh plan review on the plan alone, then takes a task-only `corrected` commit, so both plan-only commits sit after the task's evidence. The first test shows that unchanged evidence now passes the delivery route. The second shows a forged (root) base, a code change after the evidence, and a changed task after the evidence are still refused.

## Proof observed
- Command: node --test tests/govkit/delivery-gates.test.mjs
- Expected: exits 0 with the revised-plan unchanged-evidence test and existing evidence-gate refusals passing.
Observed: exit 0, 19 tests, 19 passed, 0 failed. The new unchanged-evidence test fails with the previous `action.mjs` (checked by reverting the file, running only that test, and restoring the change).

## Differs from the task
The planned clause `codeId(repo, t.name, base) === codeId(repo, t.name, 'HEAD')` cannot hold for a delivered task: an evidence entry's `base` is the commit before the execute route, so it does not contain the code that task delivered. I confirmed this in the revised state: `codeId(base) !== codeId(HEAD)` because the evidence commit itself adds `search.txt`, and `deliveredTasks` still reports task 1 delivered. With the literal clause the pinned regression test failed `evidence-stale`. The taken predicate therefore lets `deliveredTasks` hold the task's terms and the code at the commit that added the entry against `HEAD`, and keeps the forged/unrelated refusal by requiring the base to be an ancestor of `HEAD` and at or after the plan's first write (`writtenFirst`), which refuses the existing root-base case. `codeId` is not imported, since the condition that would use it was not taken.
The test also records a fresh plan review after the evidence, because a `corrected` commit alone does not move `reviewedPlan` past a passed plan review; the review and the correction are both plan-only, and both sit between the evidence and the pass.

## Actions that needed a yes
none

## What could be improved
- A plan-only revision could record which commit added each evidence entry, so a forged base is refused against that fact rather than a first-write floor · why: the entry's `base` alone cannot tell a genuine pre-work base from a forged one, which is why the planned `codeId(base)` condition could not be used · seen: task 1 of convergence-hardening, where `codeId(base) !== codeId(HEAD)` for a genuine entry · for: records

## Findings
none

---

entry: 3
kind: evidence
record: plan-ledger
plan: convergence-hardening
action: execute
route: delivered
date: 2026-12-13
session: cec6751a-6686-4472-ae2a-bb8123845ce7
authority: none needed
base: e83fd1f1c
summary: a later start of execute keeps the evidence already filed in the draft, and a later filing is appended to it
task: 2
outcome: done
worker: tasks-20261213150737 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`, in `startRun`'s draft loop: when the `plan-ledger` `evidence` draft is regenerated and the existing file parses as a ledger with answered entries (non-empty `summary`), those entries are kept as they are and the fresh skeleton follows them; a file that does not parse or holds no answered entry is made anew as before. Other drafts and non-ledger files keep their old behaviour.
- `govkit/bin/lib/hand.mjs`, in `appendEntries`: a draft counts as `untouched` only when it is absent, or its sha1 still matches `started.drafts?.[draftFile].sha1` and no parsed entry in it has a non-empty `summary`; a draft already holding filed entries is concatenated to instead of replaced.
- `tests/govkit/loop-hand.test.mjs`: new regression test "task evidence filed by the loop survives a later start of execute and a later filing, without loss or duplication" — files task 1 evidence through `fileLoopEvidence`, restarts with `start execute --fresh`, checks the filed entry is kept once before one fresh skeleton, files a second entry, and checks neither entry is lost or duplicated and their order holds.

## Proof observed
- Command: node --test tests/govkit/loop-hand.test.mjs
- Expected: exits 0 with the evidence-preservation regression test passing.
- Result: 7 tests pass, 0 fail. The new test also fails (1 fail) with the two source edits reverted, so it is a real regression test for this behaviour.

## Differs from the task
no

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
plan: convergence-hardening
action: execute
route: delivered
date: 2026-12-13
session: cec6751a-6686-4472-ae2a-bb8123845ce7
authority: none needed
base: e83fd1f1c
summary: Handed review packets now make their skeleton with the draft holds, and the packet test checks the headings against the plan's own delivery draft and record submit's heading check.
task: 3
outcome: done
worker: tasks-20261213150859 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/hand.mjs`: `holdsOfDraft` is imported from `./action.mjs`, and the packet skeleton for both single-entry units and `tasks` units passes `{holds: holdsOfDraft(repo, t, DRAFT[unit])}` to `newEntry`. A plan with ratings now gets a handed delivery-review skeleton with the same due headings as the delivery draft the command made for it; a plan without ratings keeps holds `null` and the old full template.

`tests/govkit/hand-packets.test.mjs`: a new test builds a plan rated low/low/high (beyond the simple path), passes its independent plan review and delivery, starts the delivery review and hands it. It asserts the handed skeleton's `##` headings equal the plan delivery draft's headings in order, that the simple-work-only section is absent, and that, filled as a worker leaves it, the entry passes `validateEntry` with `holdsOfDraft` for the plan's path and scope with no heading refused.

## Proof observed
- Command: node --test tests/govkit/hand-packets.test.mjs
- Expected: exits 0 with the packet-heading alignment assertion passing.
- Observed: `# tests 63`, `# pass 63`, `# fail 0`, exit 0. The new packet-heading alignment assertion passes. Run again after temporarily removing the holds option from the skeleton: the new assertion failed (`not ok 1`), so it covers the change; the option was restored and the file run again, passing 63 of 63.

Return these two lines as pinned; a different, missing or repeated one is refused.


## Differs from the task
No. The rated plan for the test is built from the shared `HPLAN` fixture with the ratings and the Parts affected and Actions sections a rated plan needs, because the plain fixture has no ratings and its draft headings would not differ.

## Actions that needed a yes
None.

## What could be improved
None.

## Findings
None.

---

entry: 5
kind: evidence
record: plan-ledger
plan: convergence-hardening
action: execute
route: delivered
date: 2026-12-13
session: cec6751a-6686-4472-ae2a-bb8123845ce7
authority: none needed
base: e83fd1f1c
summary: The delivery-review start prints the reuse line when it reuses a passed background check, and the stored check is unchanged.
task: 4
outcome: done
worker: tasks-20261213151706 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: `initiateCheck`'s `held.state === 'passed'` reuse branch now builds the reuse notice as its own `reuse` field and returns it alongside `dc`, leaving `dc` (and so `dc.text`) untouched; its `output` still carries the same text.
- `govkit/bin/lib/action.mjs`: the delivery-review start keeps the whole `initiateCheck` result and puts `reuse` at the top of `## Mechanical check`, before the stored check's own text, when it is present.
- `tests/govkit/delivery-run.test.mjs`: the background-check reuse test now asserts the second start prints `Reused: the check of this code already passed (run <id>); no new check was started.` ahead of its check text, and that the stored `deliverCheck` record is still the passed one it was before the start.
- Documentation: not applicable: the printed line already exists in the check's own output; only its placement in the start changed.

## Proof observed
- Command: node --test tests/govkit/delivery-run.test.mjs
- Expected: exits 0 with the reuse-line assertion passing.
- Observed: exit 0; 26 tests, 26 pass, 0 fail, including the reuse test with the new `Reused:` assertion.

## Differs from the task
The reuse test already asserted `## Mechanical check\n\nTasks: all.` on the second start's output. Because the reuse line now sits first, that assertion was tightened to expect the `Reused:` line before `Tasks: all.`; it is the same test and the same behaviour, only the expected text moved.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The worktree also holds uncommitted changes in `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs` (ledger merge and evidence gate), `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/hand-packets.test.mjs` and `tests/govkit/loop-hand.test.mjs` that this unit did not make; they were already present and are left as they are. · evidence: `git status --porcelain` at base e83fd1f1c

---

entry: 6
kind: evidence
record: plan-ledger
plan: convergence-hardening
action: execute
route: delivered
date: 2026-12-13
session: cec6751a-6686-4472-ae2a-bb8123845ce7
authority: none needed
base: e83fd1f1c
summary: task 5: verification run storage is removed when a change ends, and kept with its reason while a check may still be running
task: 5
outcome: done
worker: tasks-20261213151817 · deepseek/deepseek-flash

## Done
Added `forget(repo, {name})` to `govkit/bin/lib/verification-run.mjs`: it runs under `under(repo, name, ...)`, returns `{removed: false, why}` while the record's state is one of the blocking states (`starting`, `running`, `uncertain`) or the claim is held by another process, and otherwise removes `dirOf(repo, name)` recursively and returns `{removed: true}`. A storage that is already gone returns `{removed: false}` with no reason, so a finished change reports nothing false on a later call.

`govkit/bin/lib/complete.mjs`: imports `forget` and calls it in `removeChange` after `cleanup(...)`, against the primary checkout; a removal is recorded in `removed` as `the verification run of <plan>`, a blocking run or a held claim in `kept` with its reason, and a thrown error in `kept` without stopping the rest of the cleanup.

Tests: `tests/govkit/delivery-run.test.mjs` extends the `removeChange` test (the check wake-up one) — it finds the run storage beside the record, asserts it exists before `removeChange`, then asserts `readRun(...) === null` and that the storage directory is gone afterwards. `tests/govkit/complete-merge.test.mjs` updates the `removed:` output assertion of the cut-call finish to include `the verification run of p1`; that route's storage does exist there, so the item is a real removal.

## Proof observed
- Command: node --test tests/govkit/delivery-run.test.mjs tests/govkit/complete-merge.test.mjs
- Expected: exits 0 with both cleanup assertions passing.
- Observed: 63 tests, 63 pass, 0 fail, exit 0 (delivery-run 26/26, complete-merge 37/37); the two new assertions in the `removeChange` test pass, and the updated `removed:` assertion matches. The command was run once, on the final code; nothing it covers changed afterwards.

## Differs from the task
No. One detail made explicit: `forget` returns `{removed: false}` with no reason when no storage is kept, so a change that never kept a run reports no removal line and a second finish of an ended change still says "Nothing was changed".

## Actions that needed a yes
none

## What could be improved
- A refused verification-run cleanup is never retried · why: `removeChange` runs once, so storage kept for a check that was starting, running or uncertain stays on disk for good, and only `runNames` for status would show it · seen: `forget` in `govkit/bin/lib/verification-run.mjs` · for: delivery-evidence-convergence

## Findings
none
