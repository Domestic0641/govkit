# Plan ledger: loop-and-check-fixes

---

entry: 1
kind: approval
record: plan-ledger
plan: loop-and-check-fixes
action: planning
route: plan written
date: 2026-12-13
session: 96bd4470-f16a-4c49-b1a6-5ab10c8fb89a
authority: Yes
base: 55b2ad1b9
summary: Reuse passed delivery checks and clean up check timers
approved: what is wanted
checked: 2026-12-13T13:04:57.205Z
recorded: 2026-12-13T13:05:10.284Z

## Approved
What is wanted: the item delivery-check-reuse, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Fixes background reuse and wake-up timer cleanup without weakening any verification gate or check identity; reverting undoes it cleanly and tests verify both behaviors.
- Openness: low: One clear fix: reuse matching passed runs on delivery-review start, pass prior results to backgroundCheck, and store/remove the check wake-up timer id.
- Reach: middle: Touches deliver.mjs, verification-run.mjs, action.mjs, complete.mjs, and their tests.

### Item 1 of 2: Reuse passed delivery checks and clean up check timers

- Capability: review (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- review: Makes background delivery checks actually reuse a matching passed result when delivery review starts, as already promised.
- sessions: Ensures delivery-check wake-up timers are tracked and removed when the check ends or the change ends.
- Objective: Cost and Owner's time — stops repeated 5–6 minute full test runs and lingering wake-up schedules from blocking delivery review.

**Why**

When a background delivery check finishes and passes, starting delivery review ignores the kept result and launches a brand-new check in a loop. Meanwhile, the check's wake-up timer is never stored or removed, so stale schedules keep firing after the check and even after the change finishes.

**What changes**

- Starting delivery review when a matching passed background check already exists reuses that result instead of starting a new check generation.
- Background delivery checks receive any prior matching check results so unchanged proofs and project checks are reused.
- The wake-up timer created for a background delivery check is recorded and removed when the check finishes, when the review passes, or when the change ends.
- Automated tests cover reusing a passed background check on a second delivery-review start and removing the check's wake-up timer at check end and change end.

**Why this is the least that does it**

Both the reuse gap and the unremoved wake-up timer live in the same background delivery-check lifecycle; fixing only reuse would still leave stale timers firing, and fixing only timers would still leave delivery review looping on new checks.

**You will see**

- After a background delivery check passes, running `govkit start delivery-review <plan>` reuses the passed result immediately without starting another check.
- No `check · <plan>` wake-up schedule remains firing after the check finishes or the change completes.
- The affected delivery-run and review tests pass.

**Not included**

- Changing how check input fingerprints are computed.
- Changing foreground delivery-check reuse or worker hand-over timers.

### Item 2 of 2: Keep the execution loop waiting past one minute

- Capability: execution (existing), sessions (existing)
- Depends on: nothing

**Contributes to**

- execution: Lets the serial mechanical execution loop wait for workers across their full time budget while preserving real timeout and failure detection.
- sessions: Keeps the planner asleep during ordinary worker progress instead of waking it on false launch-unknown blockers after one minute.
- Objective: Owner's time and Outcome — makes the mechanical execution loop usable for real tasks that run longer than 60 seconds.

**Why**

The mechanical execution loop waits on each worker using a wait call that is killed after 60 seconds by the launcher's fixed process limit. Any healthy worker that takes longer than one minute is misreported as an unknown launch failure, aborting the loop and waking the planner prematurely.

**What changes**

- Waiting for a worker in the mechanical execution loop continues across bounded wait calls for the full configured wait budget instead of being killed after 60 seconds.
- A bounded wait call that reaches its per-call limit while the worker is still running is treated as still running rather than an unknown launch failure.
- Real worker timeouts (exceeding the full wait budget) and real launch failures still block the loop as before.
- Automated tests verify that a worker outliving a single bounded wait call is waited on again until it finishes, without being declared launch-unknown.

**You will see**

- Running `govkit loop run <plan>` on a task that takes longer than 60 seconds waits for the worker to finish instead of exiting with `blocked (launch-unknown): paseo wait timed out`.
- The affected loop and launcher contract tests pass.

**Not included**

- Changing the global 60-second limit on other launcher CLI calls.
- Changing how the loop dispatches tasks, runs proofs, or retries failures.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted items are recorded, in this order: item 1, Reuse passed delivery checks and clean up check timers (delivery-check-reuse); item 2, Keep the execution loop waiting past one minute (loop-wait-timeout).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Recommend starting with `delivery-check-reuse` first, then `loop-wait-timeout`. Neither depends on the other, but fixing `delivery-check-reuse` first restores normal delivery review on `main` without needing `GOVKIT_SELF_COMMIT`.

How item 1 goes, the one to begin on: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- update-govkit-docs-action-command-md-del-20261213 · Update govkit/docs/action-command.md deliver-check description to say it runs proofs on a materialized HEAD snapshot rather than the live worktree (open when the Meaning was checked)
- prove-the-terminal-host-against-a-real-p-20261213 · Prove the terminal host against a real Paseo terminal and a long-running process, since the two-call create-then-type gap and `capture` were only checked in help text (open when the Meaning was checked)
- the-test-file-tests-govkit-deliver-test-20261212 · The test file tests/govkit/deliver.test.mjs took 66 s in the run, over its 60 s limit: trim it or let the owner allow it (open when the Meaning was checked)
- reconcile-the-testing-guide-s-repeated-t-20261212 · Reconcile the testing guide's repeated timing figures with the active settings (open when the Meaning was checked)
- guard-disposable-trial-starts-against-an-20261212 · Guard disposable trial starts against an inherited Paseo workspace (open when the Meaning was checked)
- check-that-the-selected-live-launcher-ca-20261212 · Check that the selected live launcher can use the verified scratch workspace and report spend before launching (open when the Meaning was checked)
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- a-hand-left-unresolved-by-an-interrupted-20261212 · A hand left unresolved by an interrupted launch is settled only by a person looking in the host and stopping it; a later check cannot tell "no worker started" from "a worker started and is gone" (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- add-a-way-to-reconcile-an-uncertain-plan-20261211 · Add a way to reconcile an uncertain planner hand with confirmed host evidence (open when the Meaning was checked)
- consider-moving-the-project-s-testing-le-20261210 · Consider moving the project's testing level from growing to large: its everyday run was over the level's figure in three changes in a row: 252.3 s against 180 s, after 242.9 s and 255.6 s (open when the Meaning was checked)
- the-thrown-error-for-a-refused-start-rea-20261209 · The thrown error for a refused start reads "Error: Error: Model … not found" when printed with its type, since Paseo's own line already begins `Error:` (open when the Meaning was checked)
- the-testing-standard-s-paragraph-label-f-20261209 · The testing standard's paragraph label "Flaky tests" now begins with "A slow test or run is reported, never failed", which is not about flaky tests; move the sentence or rename the label in the next trim (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- let-the-delivery-check-take-its-run-time-20261209 · Let the delivery check take its run time from a seam (a clock or a given total) so its tests need no real wait (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- bring-the-testing-guide-template-s-openi-20261209 · Bring the testing-guide template's opening comment and its "Limits check" line up to date (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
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
