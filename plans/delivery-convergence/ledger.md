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
