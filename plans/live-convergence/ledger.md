# Plan ledger: live-convergence

---

entry: 1
kind: approval
record: plan-ledger
plan: live-convergence
action: planning
route: plan written
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: Yes
base: 8d677e730
summary: Prevent unresolved evidence-only delivery findings from bypassing re-verification by requiring every `corrected` or `accepted` `touches: delivery` finding on a 
approved: meaning
checked: 2026-12-13T21:32:24.145Z
recorded: 2026-12-13T21:32:42.219Z

## Approved
The Meaning part of plans/live-convergence/plan.md as checked (fingerprint a8c76772cccf).
## Shown to the owner
### How it will be built

- Prevent unresolved evidence-only delivery findings from bypassing re-verification by requiring every `corrected` or `accepted` `touches: delivery` finding on a `delivery-review` entry to be mapped in `--disposition` (`=<task>` for code fixes, or `=review` so the delivery reviewer verifies the evidence/decision before the change can pass).
- Guard disposable trial starts in `launch.mjs` by stripping inherited caller workspace/session environment variables (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`) on worker/helper starts and enforcing workspace/cwd placement verification unconditionally when a cwd is reported.
- Scope the worker hand-over prompt's "Commit nothing" instruction in `hand.mjs` to the change worktree so live-check workers can commit inside disposable scratch checkouts while keeping the change-worktree HEAD pin intact.
- Run a bounded live trial (1 pilot with at most 2 setup fixes, then 3 counted runs, 15-minute per-run / 60-minute total wall-clock cap, private `TMPDIR` inside the disposable checkout, verified clean teardown) to prove real Paseo terminal-host execution, serial loop execution, recoverability, and end-to-end delivery convergence, recorded in `govkit/audit/live-convergence-trial.md`.
- Left out: shipping a general scratch-trial CLI command or hiding/removing scratch runs (`scratch-runs-leave-nothing`), re-fixing already-landed loop filing receipt or wait-timeout code, and promising a per-run dollar spend cap.

### What changes where

| Part | Where | What changes |
|---|---|---|
| `deliver.mjs` | `deliveryCorrections` / delivery-disposition helper | Include `accepted` `touches: delivery` lines of the current `delivery-review` entry in the lines requiring disposition (`=review` only for `accepted`; `=review` or `=<task>` for `corrected`). |
| `action.mjs` | `declareDispositions` | Require every `corrected` and `accepted` `touches: delivery` line of the current delivery review to be mapped in `--disposition`; refuse unmapped `accepted` lines and refuse mapping `accepted` to a code task. |
| `launch.mjs` | `startWorker` (Paseo & CLI), `createWithNotice`, placement check | Build a sanitized child env without inherited `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*` for launched workers/helpers; check `actual` vs `cwd` unconditionally when `actual` is reported. |
| `hand.mjs` | loop packet, `# Inputs`, launcher prompt (3 sites) | Scope "Commit nothing" to "Commit nothing in the change worktree." |
| Live trial | `govkit/audit/live-convergence-trial.md` | Bounded live trial (1 pilot + 3 counted runs, 15 min/run, 60 min total, private `TMPDIR` inside disposable root) proving real Paseo terminal host, serial loop, recoverability, convergence, and clean teardown. |

### Simpler alternatives considered

- Guidance-only in `govkit/rules/findings.md` and `govkit/cards/planning.md`: rejected because the `loop-filing-and-timeout` live trial already had the guidance hint in `action.mjs:909` and `rules/findings.md:13`, yet two of three counted runs still marked the unresolved evidence finding `accepted` and bypassed re-verification.
- Prose-only scratch trial instructions without stripping inherited env in `launch.mjs`: rejected because `rules-trimmed-trial.md` showed inherited `PASEO_WORKSPACE_ID` caused a trial launch to reuse the caller's workspace before the agent even read the prompt.

### Risks and assumptions

- Assumes: `paseo` CLI honours `--workspace`/`--cwd` cleanly once inherited `PASEO_WORKSPACE_ID` and `PASEO_AGENT_ID` are stripped, to be verified in the pilot run of the bounded live trial (not checked)
- Assumes: Existing tests that settle delivery-review findings as `accepted` (if any) can map them to `=review` without changing their intent (checked: research report #236 found no existing test asserting `accepted` on a delivery-review line).
- Risk: A live trial subject could still write to a hardcoded absolute `/tmp/...` path despite private `TMPDIR` → mitigated by the scope instruction and a post-run boundary check that fails the run and cleans up any leaked file.
- Risk: Real Paseo terminal or agent sessions in the bounded live trial could hang or run long → mitigated by the external 15-minute per-run / 60-minute total wall-clock watchdog and `stopLoopHost` + `terminalState` teardown verification.

### The ratings

- Risk: high: Includes a paid, unrecoverable bounded live trial running real agent sessions and Paseo terminals on the host, plus changes to delivery-finding settlement and launcher environment/workspace handling.
- Openness: middle: Evidence-only delivery finding settlement has a design choice (route-level disposition over accepted delivery findings vs settle-time flag vs new status/touch value), while the scratch boundary and live-trial method are constrained by existing seams and `standards/live-check.md`.
- Reach: middle: Touches multiple cooperating modules across review, sessions, and execution (`deliver.mjs`, `action.mjs`, `launch.mjs`, `hand.mjs`, docs, and tests).

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### Actions that need your yes

1. Create and remove a disposable scratch git repository and temporary Paseo workspace/terminal on this host outside the change's worktree to run the bounded live trial (1 pilot + 3 counted runs, 15 min per run / 60 min total wall-clock cap), and verify clean teardown afterwards.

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
- wait-for-mechanical-delivery-check-to-fi-20261213 · Wait for mechanical delivery check to finish before launching fresh delivery reviewer (open when the Meaning was checked)
- update-govkit-docs-action-command-md-del-20261213 · Update govkit/docs/action-command.md deliver-check description to say it runs proofs on a materialized HEAD snapshot rather than the live worktree (open when the Meaning was checked)
- include-a-real-code-edit-repair-case-in-20261213 · Include a real code-edit repair case in focused proofs for repair-gate changes (open when the Meaning was checked)
- hold-and-release-commits-should-not-inva-20261213 · Hold and release commits should not invalidate a passing fresh delivery review (open when the Meaning was checked)
- do-not-flag-pre-implementation-red-basel-20261213 · Do not flag pre-implementation red-baseline tasks as evidence-stale after a narrow plan re-review (open when the Meaning was checked)
- the-test-file-tests-govkit-deliver-test-20261212 · The test file tests/govkit/deliver.test.mjs took 66 s in the run, over its 60 s limit: trim it or let the owner allow it (open when the Meaning was checked)
- reconcile-the-testing-guide-s-repeated-t-20261212 · Reconcile the testing guide's repeated timing figures with the active settings (open when the Meaning was checked)
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- a-hand-left-unresolved-by-an-interrupted-20261212 · A hand left unresolved by an interrupted launch is settled only by a person looking in the host and stopping it; a later check cannot tell "no worker started" from "a worker started and is gone" (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- add-a-way-to-reconcile-an-uncertain-plan-20261211 · Add a way to reconcile an uncertain planner hand with confirmed host evidence (open when the Meaning was checked)
- consider-moving-the-project-s-testing-le-20261210 · Consider moving the project's testing level from growing to large: its everyday run was over the level's figure in three changes in a row: 252.3 s against 180 s, after 242.9 s and 255.6 s (open when the Meaning was checked)
- the-thrown-error-for-a-refused-start-rea-20261209 · The thrown error for a refused start reads "Error: Error: Model … not found" when printed with its type, since Paseo's own line already begins `Error:` (open when the Meaning was checked)
- the-testing-standard-s-paragraph-label-f-20261209 · The testing standard's paragraph label "Flaky tests" now begins with "A slow test or run is reported, never failed", which is not about flaky tests; move the sentence or rename the label in the next trim (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- let-the-delivery-check-take-its-run-time-20261209 · Let the delivery check take its run time from a seam (a clock or a given total) so its tests need no real wait (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- choose-the-tests-a-change-runs-from-the-20261209 · Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none (open when the Meaning was checked)
- bring-the-testing-guide-template-s-openi-20261209 · Bring the testing-guide template's opening comment and its "Limits check" line up to date (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-trial-harness-script-that-makes-the-pr-20261209 · A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)
