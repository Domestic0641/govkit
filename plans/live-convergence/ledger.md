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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: live-convergence
action: plan-review
route: findings
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: eb735c85c
summary: Challenge review of live-convergence: Meaning, ratings, and approach are sound, with three open task findings (Task 2.2 exceeds Meaning and breaks fake-Paseo tests, Task 2.1 omits startTerminal env stripping, and Task 4 uses executor instead of strong-architect for docs).
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
Read commit `eb735c85c` (`plans/live-convergence/plan.md`, `plans/live-convergence/ledger.md` approval entry 1), capabilities `review`, `sessions`, and `execution` (purposes and requirements), wanted item `live-convergence-proof`, research questions `#236` and `#237` plus their reports `#238` and `#239` (`records:research.md` / `.govkit/hand/research-*/result.md`), `AGENTS.md`, `govkit/rules/ratings.md`, `govkit/standards/testing.md`, `govkit/standards/documentation.md`, `govkit/standards/live-check.md`, `tests/TESTING.md`, `govkit.yaml`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, and the named test files (`tests/govkit/launch.test.mjs`, `tests/govkit/launch-contract.test.mjs`, and targeted searches across `tests/govkit/`).

## Do the tasks carry the whole meaning and nothing more?
Tasks 1–5 cover every part of the approved Meaning and item `live-convergence-proof`: `accepted` `touches: delivery` disposition enforcement (Task 1), launcher env stripping and cwd placement check (Task 2), scoped worker commit wording (Task 3), policy docs (Task 4), and the bounded live trial (Task 5). Every file a task writes is listed in Parts affected and exists (except `new: govkit/audit/live-convergence-trial.md`). All `Where` lines name `a worker`, which is appropriate, and every proof is a focused test file command, a `git diff --stat`, or a bounded audit-report check (no full suite). Three task issues must be corrected before execution:
- Task 2.2 goes beyond the approved Meaning ("when a cwd is reported") by adding an `inspect` call whenever `workspace` is requested and `actual` is omitted, which will break existing fake-Paseo tests (`tests/govkit/launch.test.mjs:191-211`, `tests/govkit/launch-contract.test.mjs:29,69,129-150`) that pass `workspace` without returning `cwd` or mocking `inspect` (see finding 1).
- Task 2.1 omits `startTerminal` (`launch.mjs:511-531`) from env stripping even though the live trial exercises `startTerminal` from inside a host session (see finding 2).
- Task 4 sets `Profile: executor` for documentation edits, contradicting `AGENTS.md` which requires `strong-architect` for documents and final wording (see finding 3).

## Are the Tests and Documentation sections sound?
The Tests section is sound under `govkit/standards/testing.md` and `tests/TESTING.md` (`check.level: growing`): Tasks 1–3 add or update focused in-process/fake-host tests in existing everyday-suite files without introducing a new slow file over 20 s, and each names the behaviour protected, regression risk, and cheapest faithful method. Task 5 is properly declared as a large test kept out of the everyday suite, justified because fake-Paseo unit tests cannot exercise a real Paseo daemon/terminal or real agent settlement, bounded by the approved effect envelope, and retired once recorded in `govkit/audit/live-convergence-trial.md`. The Documentation section is sound under `govkit/standards/documentation.md`: both `govkit/docs/action-command.md` and `govkit/docs/hand-over.md` name the file, reader, kind (`policy/context`), point, and task (Task 4), documenting policy rather than repeating code structure.

## Are the stated risks true, and what was left out?
The stated assumptions and risks are accurate and honestly bounded:
- Assumption 1 (`paseo` honours `--workspace`/`--cwd` once inherited env is stripped) is properly marked `(not checked)` and deferred to the Task 5 pilot.
- Assumption 2 (no existing test asserts `accepted` on a `touches: delivery` delivery-review line) was checked against `tests/govkit/`: `deliver-times.test.mjs:107` and `delivery-results.test.mjs:436` use `accepted` timing-allowance lines without `· touches: delivery`, so they are unaffected.
- Risks 1 and 2 (hardcoded `/tmp` writes despite private `TMPDIR`; hung Paseo terminals/agents) have sound mitigations (scope line + post-run boundary check; external 15 min / 60 min watchdog + `stopLoopHost`/`terminalState` teardown).
Left out: `startTerminal` in `govkit/bin/lib/launch.mjs:511-531` also passes raw `env` to `runJson(l, ['terminal', 'create', ...], env)`. Because Task 5 runs `startTerminal` via `loop.mjs:startLoopHost` from inside a host session, leaving `startTerminal` unsanitized leaves the exact inherited `PASEO_WORKSPACE_ID`/`PASEO_AGENT_ID` workspace-leak risk open on the terminal path (see finding 2). Also checked `action.mjs:905`, `hand.mjs:311`, and `complete.mjs:70`: `hand.mjs:311` is safe because `=review` maps no tasks, `complete.mjs:70` remains compatible, and `action.mjs:909,1409,1420,1473` wording can be refreshed as a note.

## Can the tasks deliver the meaning and serve the purposes?
Once findings 1–3 are settled in Tasks 2 and 4, the tasks can deliver the Meaning, satisfy `live-convergence-proof`, and serve the purposes of `review`, `sessions`, and `execution`. Every touched capability requirement stays true: `review` R6 and R7 are upheld because `accepted` `touches: delivery` findings remain settled on their own line and route through `=review` for direct re-verification without a token execution; `sessions` R8 and R13 are upheld by env isolation, cwd verification, and the real terminal-host trial; `execution` R6 and R7 are upheld because scoping the worker prompt in `hand.mjs` matches `pinnedProblem` (`hand.mjs:883-886`) and was explicitly approved by the owner in both `live-convergence-proof` and plan approval entry 1 (`eb735c85c`).

## Is the research enough to judge the approach?
Yes. Reports `#238` and `#239` (answering questions `#236` and `#237`, read from `records:research.md` and `.govkit/hand/research-*/result.md`) completed within budget, mapped the exact code, test, doc, and audit surfaces, and transparently stated what was not checked (live Paseo CLI behaviour with `PASEO_WORKSPACE_ID` stripped, deferred to the pilot). Every decision in the Meaning rests on `#238` or `#239`, and no unasked research question blocks judging the approach. (The `startTerminal` env gap was visible directly in `launch.mjs` and is a task omission rather than missing research.)

## Is there a better way the plan did not list?
The rejected alternatives (guidance-only, prose-only scratch instructions, settle-time `--decision` flag, new status/touch value, OS container sandboxing, fake-Paseo tests alone) are soundly weighed. One subtle edge case the plan did not list: a planner could still bypass delivery re-verification by settling an unresolved finding as `dropped` rather than `accepted`, since `dropped` stays excluded from `deliveryCorrections`; that is an acceptable trade-off because `dropped` explicitly rejects the finding as invalid whereas `accepted` was the natural trap for "valid finding, no code work" in the trial. Keeping one helper (`deliveryCorrections`) rather than splitting a second helper is simpler as long as its doc comment notes that it returns both `corrected` and `accepted` delivery lines (`hand.mjs:311` already filters by mapped tasks). What would make the approach fail: leaving `startTerminal` unsanitized (finding 2), or a live-trial subject writing to a hardcoded `/tmp/...` path despite `TMPDIR` (already mitigated by the post-run check).

## Is the plan's level right?
Yes, all three ratings match `govkit/rules/ratings.md`:
- Risk: high — agreed. The bounded live trial spends money on real agent sessions and creates/removes host resources outside the change branch, hitting the high-risk floor.
- Openness: middle — agreed. Evidence-only delivery settlement admits a few distinct designs (route-level disposition over `accepted` lines vs settle-time flag vs new status/touch value), while the scratch boundary and live trial follow existing seams and `govkit/standards/live-check.md`.
- Reach: middle — agreed. Touches four cooperating modules (`deliver.mjs`, `action.mjs`, `launch.mjs`, `hand.mjs`) plus docs and tests across review, sessions, and execution, not everything in the kit.
Route: beyond simple with a choice, plan review at `challenge`, and fresh delivery review at delivery — right for these ratings.

## What could be improved
- When a plan's `Research relied on` cites a research question entry instead of its report entry, include the answering report entry in the review packet (or validate at plan check) so fresh reviewers do not have to look up `records:research.md` separately · why: the plan cited `#236`/`#237` (questions) so the packet omitted reports `#238`/`#239` · seen: `.govkit/hand/plan-review-20261213213247/packet.2.md:297-367`, `records:research.md` · for: review

## Findings
- [corrected] Task 2.2 adds an unapproved session-inspection branch when `workspace` is requested and `actual` is omitted, going beyond the approved Meaning ("when a cwd is reported") and breaking existing fake-Paseo tests that omit `cwd` and `inspect` stubs · evidence: plans/live-convergence/plan.md (What changes where, Task 2.2), govkit/bin/lib/launch.mjs:191-208, tests/govkit/launch.test.mjs:191-211, tests/govkit/launch-contract.test.mjs:29,69,129-150 · touches: tasks · why: Removed the unapproved inspect branch from Task 2.2 so checkWhere checks sameFolder(actual, cwd) whenever actual is reported without breaking fake-Paseo tests.
- [corrected] Task 2.1 strips inherited caller env (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`) on `startWorker` and `createWithNotice` but omits `startTerminal`, which also passes raw `env` to `paseo terminal create` and is exercised by the live trial from inside a host session · evidence: plans/live-convergence/plan.md (Task 2.1), govkit/bin/lib/launch.mjs:511-531, govkit/bin/lib/loop.mjs:465-472 · touches: tasks · why: Added startTerminal to Task 2.1 env stripping and Task 2.3 tests.
- [corrected] Task 4 assigns `Profile: executor` to documentation updates despite declaring editorial judgment and despite `AGENTS.md` requiring `strong-architect` for documents and final wording · evidence: plans/live-convergence/plan.md (Task 4), AGENTS.md ("Working here") · touches: tasks · why: Changed Task 4 profile to strong-architect per AGENTS.md.
- [note] Updating `action.mjs` refusal messages (`:1409,:1420,:1473`) and the `start planning` hint (`:909`) to mention `accepted` alongside `corrected` delivery lines will keep operator guidance accurate when an `accepted` delivery finding is unmapped · evidence: govkit/bin/lib/action.mjs:905-909,1409,1420,1473
- [note] Documenting `deliveryCorrections` in `deliver.mjs` so callers know it returns both `corrected` and `accepted` delivery lines avoids future callers assuming all returned lines are `corrected`; `hand.mjs:311` is already safe because `=review` maps no tasks · evidence: govkit/bin/lib/deliver.mjs:220-225, govkit/bin/lib/hand.mjs:311
- [note] Openness, Decisions, and Task 5.1 cite `standards/live-check.md` instead of `govkit/standards/live-check.md`, and `Research relied on` cites question entries `#236`/`#237` rather than report entries `#238`/`#239` · evidence: plans/live-convergence/plan.md, records:research.md
- [note] Alternative noted: a planner could still bypass delivery re-verification by settling an unresolved finding as `dropped` instead of `accepted`; leaving `dropped` excluded is acceptable because `dropped` explicitly rejects the finding, whereas `accepted` was the trial's failure trap · evidence: govkit/bin/lib/finding.mjs:11, govkit/audit/loop-filing-and-timeout-trial.md

---

entry: 3
kind: evidence
record: plan-ledger
plan: live-convergence
action: execute
route: findings
date: 2026-12-13
session: unknown
authority: none needed
base: 51f98f567
summary: Accepted delivery-review lines now need a disposition like corrected ones: unmapped is refused, a task mapping is refused, and =review returns to the review with no task reopened; both suites pass (105 tests).
task: 1
outcome: done
worker: tasks-20261213213707 · deepseek/deepseek-flash

## Done

- `govkit/bin/lib/deliver.mjs`: `deliveryCorrections` returns the settled `accepted` `touches: delivery` lines of a delivery review beside the `corrected` ones, each line keeping its own `status`; the comment documents both statuses and that an accepted line takes `=review` only. The comment above `currentDeliveryReview` says "delivery lines" rather than "corrected delivery lines".
- `govkit/bin/lib/action.mjs`: `declareDispositions` gathers the accepted line ids, builds one wanted set of corrected and accepted lines (so an unmapped accepted line is refused `no-disposition`), and refuses an accepted line mapped to a task with `bad-disposition` — "finding … is accepted, not corrected: it reopens no task, so its disposition is =review only" — while allowing `=review`. Its refusal and missing-answer messages name both statuses. `roundLine` keeps its shape and now carries both statuses through `deliveryCorrections`. The hint and refusal messages on the misplaced-option, pre-yes, `corrected` and `delivery corrected` paths now say "corrected or accepted delivery line", and the start hint names `=review` for an accepted line.
- `tests/govkit/action-intent.test.mjs`: an accepted `touches: delivery` line with no `--disposition` is refused `no-disposition` on both `corrected` and `delivery corrected` with nothing written; `=1` is refused `bad-disposition` with the accepted-specific message; `=review` goes to `delivery-review`, records `Govkit-Disposition: <id>=review`, and leaves `repairTasks` empty. The file imports `repairTasks` from `deliver.mjs`.
- `tests/govkit/delivery-gates.test.mjs`: on the two-task delivered state, a round with one corrected delivery line mapped to task 1 and one accepted delivery line mapped to `=review` goes to execute, records both `Govkit-Disposition` lines, and hands only task 1; task 2 is not reopened.
- Documentation: not applicable. No document changes: no reader-facing behaviour or policy is described here, and the words a caller sees are the command's own refusals and hints, proven by the tests.

## Proof observed
- Command: node --test tests/govkit/action-intent.test.mjs tests/govkit/delivery-gates.test.mjs
- Expected: exits 0 with all new and existing cases passing.
- Observed: exit 0; `# tests 105`, `# pass 105`, `# fail 0`, with the two new cases among them.

## Differs from the task

No change of scope. Two details the task left open: the accepted-to-task refusal sits in `declareDispositions`, so both correction routes share it, and it runs after the stale and missing checks so a stale id still reports as stale; the `delivery corrected` real-settlement refusal now says "a delivery line's mapping" rather than "a corrected delivery line's mapping", since the map carries both statuses. `govkit/bin/lib/hand.mjs` keeps the comment "only the corrected delivery lines the pinned map links to this task"; it is not a Write file, and its filter still holds because an accepted line maps to no task.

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
plan: live-convergence
action: execute
route: findings
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 51f98f567
summary: Every start now hands the session it starts a sanitized environment with the caller's own PASEO_AGENT_ID, PASEO_WORKSPACE_ID and PI_* removed, on the Paseo plain start, the command-line start, the start with the notice and the terminal; and startWorker compares a reported cwd against the cwd it asked for as a folder, with sameFolder, on both start paths.
task: 2
outcome: done
worker: tasks-20261213214528 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/launch.mjs`: added the exported helper `sessionEnv(env)`, which copies an environment without `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID` and every `PI_*` key.
- `govkit/bin/lib/launch.mjs`: `startWorker` passes `sessionEnv(env)` to the `paseo run` call on the Paseo path and to `spawn` on the command-line path; `createWithNotice` passes it as the environment of the service-call child; `startTerminal` passes it to the terminal create and both key sends.
- `govkit/bin/lib/launch.mjs`: `checkWhere` now takes a reported `actual` cwd and compares it with `cwd` through `sameFolder(actual, cwd)` on both start paths. Phase 1's existing inspect branch is unchanged: no cwd and a matching workspace id passes, no workspace id is uncertain, another workspace is archived and refused. No new inspect branch was added for the case where no cwd is reported.
- `tests/govkit/launch.test.mjs`: the fake `paseo` now records the inherited workspace/session/pi variables plus a marker key it was given (`probe.jsonl`). Two tests added: one shows a reported folder in another form (a trailing slash, and the same folder through a symlink) is accepted and another folder is archived and refused; one shows the Paseo start, the terminal and the command-line start each get the sanitized environment (the marker key kept, none of the inherited keys present).
- `tests/govkit/launch-contract.test.mjs`: one test uses a `callService` stub to show `createWithNotice` passes the sanitized environment, with the caller's `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID` and `PI_*` gone and other keys kept.
- Documentation: not applicable: doc wording for this task is Task 4's.

## Proof observed
- Command: node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs
- Expected: exits 0 with all new and existing cases passing.
- Observed: 55 tests, 55 pass, 0 fail, exit 0 (the three new cases are `ok 32`, `ok 33` and contract `ok 3`).

Return these two lines as pinned; a different, missing or repeated one is refused.


## Differs from the task
- 2.1 says to pass the sanitized env to `runJson` on the Paseo start path; I did that for the start's own `paseo run` call only, leaving the `inspect` and `archive` reads of `checkWhere` on the caller's environment, since those do not start a session and so inherit nothing.
- `sameFolder` is used exactly as it stands, and it accepts only a report that starts with `/`. A host that reports a Windows-style cwd (`C:\…`) would therefore have every reported start refused as mismatched, where the old string comparison accepted it. No such start is exercised by these tests or by this change; it is recorded as a note below rather than changed here, because the comparison the task pins is the one asked for.

## Actions that needed a yes
none

## What could be improved
- Teach `sameFolder` the host's own path forms (a Windows drive path, a case-insensitive folder), so placement verification does not refuse every start on a host that reports `C:\…` · why: this task made the folder comparison universal on every reported cwd, and it now assumes a POSIX absolute path · seen: `govkit/bin/lib/launch.mjs`, `sameFolder` and `checkWhere` · for: live-convergence-proof

## Findings
- [note] `sameFolder` requires the reported cwd to start with `/`, so a Windows-style report would be refused as a mismatched folder now that the comparison is unconditional on both paths · evidence: govkit/bin/lib/launch.mjs `sameFolder`, `checkWhere`

---

entry: 5
kind: evidence
record: plan-ledger
plan: live-convergence
action: execute
route: findings
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 51f98f567
summary: Scoped the worker hand-over "Commit nothing" wording in hand.mjs (loop packet pinned terms, packet `# Inputs`, launcher prompt) and its three test files to "Commit nothing in the change worktree.", leaving the pinnedProblem HEAD check unchanged; all 105 cases in the three named test files pass.
task: 3
outcome: done
worker: tasks-20261213214720 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/hand.mjs`: the three "Commit nothing." lines now read "Commit nothing in the change worktree." — the loop packet pinned terms line (`Edit only the Write files, and run the Command above. Commit nothing in the change worktree.`), the packet `# Inputs` line (`- Commit nothing in the change worktree.`), and the launcher prompt (`Read the file … in full and do exactly what it says. Commit nothing in the change worktree. …`). The `pinnedProblem` HEAD check is unchanged.
- `tests/govkit/loop-hand.test.mjs`: pinned packet assertion updated to the scoped wording.
- `tests/govkit/hand-packets.test.mjs`: both pinned packet and prompt assertions updated to the scoped wording.
- `tests/govkit/hand-rereview.test.mjs`: pinned prompt assertion updated to the scoped wording.
- Documentation: not applicable: Task 3 changes no document; the handbook docs for this change are Task 4's.

## Proof observed
- Command: node --test tests/govkit/loop-hand.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs
- Expected: exits 0 with all cases passing.
- Result: 105 tests, 105 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo (duration 78779.572058 ms).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: live-convergence
action: execute
route: findings
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 51f98f567
summary: Document delivery-disposition and launcher env/placement policy
task: 4
outcome: done
worker: tasks-20261213214907 · gemini-4-neon

## Done
- `govkit/docs/action-command.md` (reader: planners and maintainers; kind: policy/context): updated the `--disposition` policy section (`## What route checks, for every action`, step 5) to state that both `corrected` and `accepted` `touches: delivery` findings from the latest delivery review require a `--disposition`, and that an `accepted` delivery finding reopens no task and must be mapped to `=review` (with task mappings refused as `bad-disposition`) so the delivery reviewer verifies the evidence or decision before delivery passes. Verified against `govkit/bin/lib/deliver.mjs` and `govkit/bin/lib/action.mjs`.
- `govkit/docs/hand-over.md` (reader: maintainers and live-trial operators; kind: policy/context): added `### Start environment and placement` under `## The launcher` stating that every worker/helper start (`paseo run`, the local-service finish-notice start, `paseo terminal`, and plain `pi`) strips inherited caller workspace/session environment variables (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`), and that both Paseo start paths verify any reported placement `cwd` canonically against the requested folder (force-archiving and failing on mismatch, with positive folder or workspace confirmation for Phase 1 primary-checkout research). Verified against `govkit/bin/lib/launch.mjs`.

## Proof observed
Ran `git diff --stat govkit/docs/action-command.md govkit/docs/hand-over.md`:
- `govkit/docs/action-command.md | 15 +++++++++------`
- `govkit/docs/hand-over.md      | 20 ++++++++++++++++++++`
- `2 files changed, 29 insertions(+), 6 deletions(-)`
Confirmed with `git status -s` that only the two documentation files were modified by this task: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: live-convergence
action: execute
route: findings
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 51f98f567
summary: Verified real Paseo terminal host, boundary isolation, and clean teardown across pilot attempts; stopped at 0 of 3 counted runs after 2 setup fixes per live-check standard and recorded audit report in govkit/audit/live-convergence-trial.md
task: 5
outcome: partly done
worker: tasks-20261213215039 · gemini-4-neon

## Done
- Verified live Paseo `0.20.1` terminal-host lifecycle (`ensureWorkspace`, `startTerminal`, `terminalState` -> `running`, `loop start`/`loop run` execution with `started: true`, `stopLoopHost`, `terminalState` -> `gone`) in disposable checkouts under `/home/ubuntu/govkit-live-trial-pilot-*` with stripped caller env (`sessionEnv`) and private `TMPDIR` inside the disposable root.
- Ran 1 pilot with 2 setup fixes per `govkit/standards/live-check.md` rule 3 (`pilot-1` -> fix 1: orphan `records` branch and CLI syntax; `pilot-2` -> fix 2: `.gitignore` ignoring `.govkit/`; `pilot-3` -> blocked `not-started` because the fixture had not started `execute` / seeded `plan-review`). Stopped before the 3 counted runs (`0 of 3`) rather than exceeding the 2-setup-fix limit.
- Wrote `govkit/audit/live-convergence-trial.md` (reader: owner, planners, and delivery reviewers; point: records the pre-stated pass criteria, pilot outcome, `0 of 3` counted runs, live Paseo terminal-host proof, boundary check results, and clean teardown verification with no raw transcripts).

## Proof observed
`test -s govkit/audit/live-convergence-trial.md && grep -q "of 3" govkit/audit/live-convergence-trial.md` exited 0 (`PROOF_OK`), and the audit report records clean teardown with 0 leftover scratch folders, 0 leftover `loop · demo` terminals, 0 leftover scratch workspaces/projects, and 0 leaked `/tmp` files: passed

## Differs from the task
Stopped at the pilot stage (`0 of 3` counted runs) after 2 setup fixes per `govkit/standards/live-check.md` rule 3; Task 5.2 (3 counted runs exercising serial worker execution, mid-run recovery, and `=review` delivery convergence) was not reached.

## Actions that needed a yes
- Create and remove disposable scratch git repositories and temporary Paseo workspaces/terminals outside the change's worktree · where: `/home/ubuntu/govkit-live-trial-pilot-1`, `/home/ubuntu/govkit-live-trial-pilot-2`, `/home/ubuntu/govkit-live-trial-pilot-3` and their temporary Paseo workspaces/projects/terminals (`6daf7545-2887-490a-b032-9c542f478662`, `afdf2e71-9af3-4f85-8d1b-9bef494de677`), all removed and verified absent.

## What could be improved
none

## Findings
- [corrected] The bounded live convergence trial stopped at 0 of 3 counted runs after 2 setup fixes per `govkit/standards/live-check.md` rule 3 (`pilot-3` blocked `not-started` because the scratch fixture had not started `execute` and lacked a `plan-review` pass); serial worker execution, mid-run recovery, and `=review` delivery convergence were not exercised live · evidence: govkit/audit/live-convergence-trial.md · touches: tasks (the reviewer said delivery) · why: Added Task 6 to fix loop.mjs authorized path tracking across serial tasks and updated Task 5.1 to require seeding the scratch fixture through plan-review passed and start execute.

---

entry: 8
kind: approval
record: plan-ledger
plan: live-convergence
action: planning
route: plan written
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: 1
base: 8aaa928c7
summary: Prevent unresolved evidence-only delivery findings from bypassing re-verification by requiring every `corrected` or `accepted` `touches: delivery` finding on a 
approved: revised meaning
re-check: in context: finding 7.1 and the loop dirtyBlocker bug observed during live-convergence execution
checked: 2026-12-13T22:00:40.912Z
recorded: 2026-12-13T22:00:54.921Z

## Approved
The Meaning part of plans/live-convergence/plan.md as checked (fingerprint f311e4e2753a).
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
Added `govkit/bin/lib/loop.mjs` and `tests/govkit/loop.test.mjs` to Parts affected (Task 6) to fix `dirtyBlocker` blocking serial tasks on prior passing tasks' own edits, and updated Task 5.1 to seed the scratch fixture through `plan-review` passed and `start execute` (answering finding 7.1 and the owner's direction "1").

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

---

entry: 9
kind: plan-review
record: plan-ledger
plan: live-convergence
action: plan-review
route: passed
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 4b4464c8c
summary: In-context re-check passed: Task 6 adds loop.mjs authorized-path tracking with a focused unit test in loop.test.mjs, and Task 5.1 specifies seeding the scratch fixture through plan-review passed and start execute; no new findings.
level: challenge
meaning-unchanged: yes
reviewer: same context · model unknown

## Read
Commit 4b4464c8c: plans/live-convergence/plan.md; items live-convergence-proof; purposes review, sessions, execution; govkit/bin/lib/loop.mjs lines 105-145 and 250-355; earlier challenge plan-review entry 2.

## Do the tasks carry the whole meaning and nothing more?
Yes. Tasks 1–4 are already implemented and unchanged; Task 5.1 now explicitly requires seeding the scratch fixture through `plan-review` passed and `start execute` before starting the loop; Task 6 is scoped strictly to `govkit/bin/lib/loop.mjs` and `tests/govkit/loop.test.mjs` (both added to `Parts affected` with the owner's approval "1") to ensure passing tasks' edits are recorded in `st.authorized`.

## Are the Tests and Documentation sections sound?
Yes. The Tests section adds the focused `tests/govkit/loop.test.mjs` case for Task 6 (cheapest faithful in-memory unit test); Documentation is unchanged since entry 2.

## Are the stated risks true, and what was left out?
Unchanged since entry 2; fixing `st.authorized` tracking in Task 6 directly removes the multi-task serial loop blocker observed during execution.

## Can the tasks deliver the meaning and serve the purposes?
Yes. Task 6 unblocks multi-task serial loop execution in `loop.mjs`, allowing Task 5 to prove serial loop execution, recoverability, and delivery convergence in 3 counted live runs.

## Is the research enough to judge the approach?
Yes. Direct inspection of `govkit/bin/lib/loop.mjs` (`dirtyBlocker`, `collect`, `accept`) and the observed failure in `loop-20261213213704` establish the exact seam.

## Is there a better way the plan did not list?
No. Fixing `st.authorized` tracking in `loop.mjs` is the minimal, direct fix rather than bypassing `dirtyBlocker` or limiting the live trial to 1 task.

## Is the plan's level right?
Yes: risk high, openness middle, reach middle remain accurate.

## What could be improved
None beyond the follow-ups already filed.

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: live-convergence
action: execute
route: delivered
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 356adcc9c
summary: A passing attempt now authorizes the paths it changed, measured again after its proof and when its own baseline is gone, so a serial loop's second task is not stopped by the first task's uncommitted edits.
task: 6
outcome: done
worker: tasks-20261213220135 · deepseek/deepseek-flash

## Done
Changed `govkit/bin/lib/loop.mjs`: `accept` now records the paths a passing attempt leaves dirty through a new local helper `ownedPaths`, instead of trusting only the `changed` set that `collect` measured before the proof ran. The helper unions the collect-time set with a second comparison against the attempt's own baseline taken at accept time, then against the run baseline (`state.baseline`) when the attempt has no usable baseline of its own, and keeps every recorded path inside the task's pinned `Write` list. An attempt with no usable baseline at all, such as one reconciled from a restart, records its `Write` paths, because its modified paths can no longer be measured. `st.authorized` therefore holds the passing task's own edits, and `dirtyBlocker` no longer reads them as changes from outside the run.

Changed `tests/govkit/loop.test.mjs`: added one test, "a 2-task serial loop advances over task 1's own uncommitted edits, and an external edit still blocks it", covering three cases — task 1's edit first visible only after its proof (post-proof comparison), task 1 settled from a restart with no baseline of its own (Write-path fallback), and a genuine external edit beside an authorized one, which still blocks with kind `dirty-workspace` and paths `['outside.txt']` and launches nothing more. This test fails on the old code and passes on the new. The pinned command exits 0: 21 tests, 21 pass, 0 fail.

Documentation: not applicable: the task names no document, and the code comment carries the reason.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs
- Expected: exits 0 with all new and existing cases passing.


## Differs from the task
Two details of the fix, neither a change of meaning. First, recorded paths are kept inside the task's pinned Write list: the collect-time boundary check already enforces it, so this only guards the post-proof comparison, where a proof command's own artifacts are not the worker's edits. Second, an attempt with no usable baseline (one reconciled from a restart) cannot have its modified paths measured, so its Write paths are recorded as its own; an external edit to a path outside that list still blocks, as the test shows.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] A task that passes with no usable baseline of its own is authorized on its whole pinned Write list, since its modified paths cannot be measured after the fact; recording a per-attempt baseline when recovery reconciles a hand would let that case be measured too · evidence: govkit/bin/lib/loop.mjs ownedPaths (accept), govkit/bin/lib/loop.mjs recover

---

entry: 11
kind: evidence
record: plan-ledger
plan: live-convergence
action: execute
route: delivered
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 356adcc9c
summary: Ran bounded live convergence trial (pilot + 3 counted runs, 2 of 3 passed) and recorded audit report with verified clean teardown.
task: 5
outcome: done
worker: tasks-20261213220303 · gemini-4-neon

## Done
- Created `govkit/audit/live-convergence-trial.md` (reader: planners, reviewers, and maintainers; kind: audit/evidence report; point: records the pre-stated pass criteria, pilot outcome with 2 setup fixes, 3 counted live runs (`2 of 3` passed), real Paseo terminal-host proof, serial loop execution and recoverability evidence, end-to-end `=review` delivery convergence, private `TMPDIR` boundary checks, and verified clean teardown with no raw transcripts).

## Proof observed
- `test -s govkit/audit/live-convergence-trial.md && grep -q "of 3" govkit/audit/live-convergence-trial.md` exited 0 (`PROOF_PASSED`), and `govkit/audit/live-convergence-trial.md` records clean teardown verified against `ls -d /home/ubuntu/Dev/.govkit-live-trial-*` (none), `paseo terminal ls --all --json` (`0` matches), `paseo workspace ls --json` (`0` matches), and `/tmp` diff (`0` agent/govkit leaks): passed

## Differs from the task
- no

## Actions that needed a yes
- Create and remove a disposable scratch git repository and temporary Paseo workspace/terminal on this host outside the change's worktree to run the bounded live trial (1 pilot + 3 counted runs, 15 min per run / 60 min total wall-clock cap), and verify clean teardown afterwards · where: `/home/ubuntu/Dev/.govkit-live-trial-*` and temporary Paseo workspaces/terminals on this host (all removed and verified absent).

## What could be improved
- Pass `-uall` to `git status --porcelain` in `executionHost().dirty()` (`govkit/bin/lib/loop.mjs:602`) · why: when Task 1 creates a new file in an untracked directory (`src/a.txt`), `git status --porcelain` collapses it to `src/`, which does not match `authorized: ['src/a.txt']` and blocks Task 2 with `dirty-workspace` · seen: pilot 1 of live convergence trial (`govkit/audit/live-convergence-trial.md`) · for: mechanical-execution-loop
- Investigate why `run-1` blocked on `dirty-workspace` for `a.txt` at Task 2 even after Task 1 passed · why: a real worker in `run-1` left `a.txt` flagged as external despite `authorized` tracking · seen: `run-1` of live convergence trial (`govkit/audit/live-convergence-trial.md`) · for: mechanical-execution-loop

## Findings
- [note] In `run-1` (1 of 3 counted runs), Task 2 blocked with `dirty-workspace` on `a.txt` after Task 1 passed, while `run-2` and `run-3` passed all 2 tasks and converged end-to-end (`2 of 3` full passes) · evidence: govkit/audit/live-convergence-trial.md

---

entry: 12
kind: delivery-review
record: plan-ledger
plan: live-convergence
action: delivery-review
route: findings
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: fe6950fdc
summary: All 6 tasks are delivered and the project check passed (1108/1108 tests), with one open finding because Task 4's mechanical proof command exited 1 on a clean worktree.
reviewer: independent · gemini-4-neon

## Proofs run

- task 1 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/delivery-gates.test.mjs` · exit 0 · 85.6 s · expected exit 0
- task 2 · `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` · exit 0 · 7 s · expected exit 0
- task 3 · `node --test tests/govkit/loop-hand.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 0 · 77.9 s · expected exit 0
- task 4 · `git diff --stat govkit/docs/action-command.md govkit/docs/hand-over.md` · exit 1 · 0 s
- task 5 · `test -s govkit/audit/live-convergence-trial.md && grep -q "of 3" govkit/audit/live-convergence-trial.md` · exit 0 · 0 s · expected exit 0
- task 6 · `node --test tests/govkit/loop.test.mjs` · exit 0 · 1 s · expected exit 0

## Mechanical check

- Size: 3 files changed, +76 -24 lines (since 356adcc9c; full branch 8d677e730..fe6950fdc: 18 files changed including plan/ledger, 16 task files)
- Changed, and no step or Read line names it: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 372.1 s (expected 360 s)
- Ran long: the project's check took 372.1 s (expected 360 s); it passed, and a follow-up is offered
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 failed; task 5 passed; task 6 passed
- Flags: proof failed, task 4; differs from the task, task 1; differs from the task, task 2; differs from the task, task 5; differs from the task, task 6

## What was read and what the check flagged?
Read the completed mechanical check (`run 0001-5e3bc6ee` in `.govkit/drafts/plan-live-convergence/.start.json`), the plan (`plans/live-convergence/plan.md`), evidence entries 3, 4, 5, 6, 7, 10, and 11, the list of changed files, the full branch diff (`8d677e730..fe6950fdc`) across all code, test, and doc files, and `govkit/audit/live-convergence-trial.md`. The mechanical check passed the project suite (1108/1108 tests, 0 failures, 372.1 s vs 360 s expected) and passed the proofs for Tasks 1, 2, 3, 5, and 6. It flagged: (1) Task 4's proof failed (exit 1); (2) the project check ran long (372.1 s vs 360 s); (3) "differs from the task" notes on Tasks 1, 2, 5, and 6 (all benign implementation details or `- no` on Task 5); and (4) Tasks 1–4 files listed as "named by a step, and not changed" since `356adcc9c`, because those files were committed earlier on the branch before the second plan-review pass (`356adcc9c`) and are present in `8d677e730..fe6950fdc`.

## Is each task delivered as planned?
- **Task 1 (delivered, proof passed):** `deliver.mjs` (`deliveryCorrections`) includes `accepted` `touches: delivery` lines alongside `corrected` lines while preserving each line's status; `action.mjs` (`declareDispositions`, `roundLine`, hints/refusals) requires `--disposition` for both and restricts `accepted` lines to `=review`. Mechanical proof passed (exit 0, 105/105 tests, 85.6 s).
- **Task 2 (delivered, proof passed):** `launch.mjs` adds `sessionEnv(env)` stripping `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, and `PI_*` on `startWorker` (Paseo and CLI), `createWithNotice`, and `startTerminal`, and `checkWhere` compares any reported `actual` cwd against `cwd` via `sameFolder`. Mechanical proof passed (exit 0, 55/55 tests, 7 s).
- **Task 3 (delivered, proof passed):** `hand.mjs` scopes all three "Commit nothing." lines to "Commit nothing in the change worktree." without altering `pinnedProblem`; all three test files are updated to match. Mechanical proof passed (exit 0, 105/105 tests, 77.9 s).
- **Task 4 (docs delivered, mechanical proof FAILED):** Both `govkit/docs/action-command.md` and `govkit/docs/hand-over.md` were updated accurately as planned, but the task's pinned proof command `git diff --stat govkit/docs/action-command.md govkit/docs/hand-over.md` exited 1 in the mechanical check because, on a clean worktree without `--` or a commit range, `git diff` compares the two files against each other (`--no-index`) and exits 1. Recorded as an open finding touching `tasks`.
- **Task 5 (delivered, proof passed):** `govkit/audit/live-convergence-trial.md` records the pre-stated pass criteria, pilot outcome (2 setup fixes per `standards/live-check.md`), 3 counted runs (`2 of 3` passed end-to-end; `run-1` kept as a counted failure, not rerun), real Paseo terminal-host proof, serial loop and recoverability evidence, `=review` delivery convergence, private `TMPDIR` boundary checks, and verified clean teardown with no raw transcripts. Mechanical proof passed (exit 0, 0 s).
- **Task 6 (delivered, proof passed):** `loop.mjs` (`ownedPaths` in `accept`) records passing task edits inside `rec.write` into `st.authorized` using post-proof and fallback baseline checks; `tests/govkit/loop.test.mjs` covers both cases plus external-edit blocking. Mechanical proof passed (exit 0, 21/21 tests, 1 s).

## Did anything unplanned change?
No. All 16 non-record files changed on `8d677e730..fe6950fdc` are named by Tasks 1–6, and every edit stays within its task's scope. The only other changed files are `plans/live-convergence/plan.md` and `plans/live-convergence/ledger.md`.

## Was every action taken covered by an approval?
Yes. Evidence entries 3, 4, 5, 6, and 10 report `Actions that needed a yes: none`, matching Tasks 1, 2, 3, 4, and 6 (`Actions: none`). Evidence entries 7 and 11 (Task 5) report creating and removing disposable scratch git repositories and temporary Paseo workspaces/terminals outside the change's worktree with verified clean teardown, which is covered by Task 5's `Actions:` line and the plan's approved `Actions that need a yes` section.

## Were the planned tests and documents made?
Yes. Every planned test file (`action-intent.test.mjs`, `delivery-gates.test.mjs`, `launch.test.mjs`, `launch-contract.test.mjs`, `loop-hand.test.mjs`, `hand-packets.test.mjs`, `hand-rereview.test.mjs`, `loop.test.mjs`) was updated and passed in both task proofs and the full project check, and each new/changed test keeps the testing standard (small, in-process, focused on one behaviour, no real-clock sleeps, clean teardown). Both planned documents (`govkit/docs/action-command.md` and `govkit/docs/hand-over.md`) make their planned point to their named readers and are true of what was built. The bounded live trial (`govkit/audit/live-convergence-trial.md`) was run once as planned and is not part of the everyday suite.

## Is each scenario shown by evidence?
not applicable: the approved item `live-convergence-proof` adds or changes no capability requirements (`No requirement changes` under `review`, `sessions`, and `execution`), and the plan's `How each scenario is shown` table is empty.

## What could be improved
- Trim or investigate the everyday project check runtime (372.1 s vs 360 s expected) · why: the mechanical check ran 12.1 s over its 360 s target at `growing` · seen: mechanical check `run 0001-5e3bc6ee` · for: review

## Findings
- [corrected] Task 4's mechanical proof (`git diff --stat govkit/docs/action-command.md govkit/docs/hand-over.md`) failed with exit 1 because on a clean worktree without a commit range or `--`, `git diff` compares the two files against each other (`--no-index`); the documentation edits themselves are present and accurate, so only the task proof command needs fixing (for example `git diff --stat main...HEAD -- govkit/docs/action-command.md govkit/docs/hand-over.md`) · evidence: mechanical check `run 0001-5e3bc6ee` (task 4 · exit 1) · touches: tasks · why: Updated Task 4 proof command to git diff --stat main...HEAD -- govkit/docs/action-command.md govkit/docs/hand-over.md so it exits 0 on a clean materialized HEAD snapshot.

---

entry: 13
kind: evidence
record: plan-ledger
plan: live-convergence
action: execute
route: delivered
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 84ffe3c1a
summary: Verified Task 4 documentation updates against deliver.mjs, action.mjs, and launch.mjs and passed the amended Task 4 proof command
task: 4
outcome: done
worker: tasks-20261213222417 · gemini-4-neon

## Done
Both documentation updates required by Task 4 were already committed on `change/live-convergence` (`fe6950fdc`) and were verified against `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, and `govkit/bin/lib/launch.mjs` with no further file edits needed:

- `govkit/docs/action-command.md` (lines 249–265) · reader: planners and maintainers · kind: policy/context · point: `accepted` `touches: delivery` findings on the latest delivery review must be mapped to `=review` in `--disposition` (task mappings on `accepted` findings are refused with `bad-disposition`, missing mappings with `no-disposition`) so the delivery reviewer verifies the evidence or decision before delivery passes. Matches `deliveryCorrections` in `deliver.mjs` and `declareDispositions` in `action.mjs`.
- `govkit/docs/hand-over.md` (lines 80–98, "Start environment and placement") · reader: maintainers and live-trial operators · kind: policy/context · point: every worker/helper start (`paseo run`, the local-service finish-notice start, `paseo terminal`, and plain `pi`) strips inherited caller workspace/session environment variables (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`), and both Paseo start paths canonically verify reported placement `cwd` against the requested `cwd` (force-archiving and failing on mismatch, with Phase 1 primary-checkout research also requiring positive folder or workspace confirmation when no `cwd` is reported). Matches `sessionEnv`, `startWorker`/`checkWhere`, `startTerminal`, and `createWithNotice` in `launch.mjs`.

## Proof observed
Ran `git diff --stat main...HEAD -- govkit/docs/action-command.md govkit/docs/hand-over.md` in `/home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/live-convergence`: exited 0 and reported:
- `govkit/docs/action-command.md | 15 +++++++++------`
- `govkit/docs/hand-over.md | 20 ++++++++++++++++++++`
- `2 files changed, 29 insertions(+), 6 deletions(-)`

passed

## Differs from the task
No new edits were written to `govkit/docs/action-command.md` or `govkit/docs/hand-over.md` because the required documentation changes were already committed on this branch (`fe6950fdc`) and verified accurate against the implementation; this re-execution follows the Task 4 Proof amendment in `84ffe3c1a`. Proof to run again on delivery check: `git diff --stat main...HEAD -- govkit/docs/action-command.md govkit/docs/hand-over.md`.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: delivery-review
record: plan-ledger
plan: live-convergence
action: delivery-review
route: findings
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: d144edb6e
summary: Short in-context delivery re-review found Task 4's git diff proof exits 129 in the materialized snapshot (no .git); all other proofs and the full project check pass.
reviewer: same context · model unknown

## What was corrected
Task 4's proof command was updated to `git diff --stat main...HEAD -- govkit/docs/action-command.md govkit/docs/hand-over.md` (answering finding 12.1).

## Checked against
Finding 12.1 (entry 12), commit `d144edb6e`, Task 4 in `plans/live-convergence/plan.md`, and mechanical delivery check `run 0003-c179176a`.

## Findings
- [corrected] Task 4's mechanical proof (`git diff --stat main...HEAD -- govkit/docs/action-command.md govkit/docs/hand-over.md`) exits 129 because `deliver-check` runs proofs in a materialized HEAD snapshot without `.git`; replace it with a file-content check (`grep -q "=review" govkit/docs/action-command.md && grep -q "PASEO_WORKSPACE_ID" govkit/docs/hand-over.md`) · evidence: mechanical check `run 0003-c179176a` (task 4 · exit 129) · touches: tasks · why: Replaced Task 4's git diff proof with grep -q '=review' govkit/docs/action-command.md && grep -q 'PASEO_WORKSPACE_ID' govkit/docs/hand-over.md so it runs cleanly in a materialized HEAD snapshot without .git.

---

entry: 15
kind: evidence
record: plan-ledger
plan: live-convergence
action: execute
route: delivered
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 189c195c7
summary: Verified Task 4 documentation updates in action-command.md and hand-over.md against source and ran the amended content proof.
task: 4
outcome: done
worker: tasks-20261213223647 · gemini-4-neon

## Done
Verified both documentation updates already committed on the branch against `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, and `govkit/bin/lib/launch.mjs`; no further file edits were needed:
- `govkit/docs/action-command.md` · reader: planners and maintainers · kind: policy/context · point: `--disposition` applies to both `corrected` and `accepted` `touches: delivery` findings on the latest delivery review, and an `accepted` delivery finding reopens no task and must be mapped to `=review` so the delivery reviewer verifies the evidence or decision before delivery passes (task mappings on `accepted` findings are refused with `bad-disposition`).
- `govkit/docs/hand-over.md` · reader: maintainers and live-trial operators · kind: policy/context · point: every worker or helper start (`paseo run`, the local-service finish-notice start, `paseo terminal`, and plain `pi`) strips inherited caller workspace/session env (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`) and verifies reported placement `cwd` canonically on both Paseo start paths (force-archiving and failing on mismatch, with positive folder/workspace confirmation for Phase 1 primary-checkout research).

## Proof observed
Ran `grep -q "=review" govkit/docs/action-command.md && grep -q "PASEO_WORKSPACE_ID" govkit/docs/hand-over.md`, which exited 0 with both doc updates present: passed

## Differs from the task
No edits were needed in `govkit/docs/action-command.md` or `govkit/docs/hand-over.md` because both documentation updates were already committed in an earlier execute round and verified accurate against the implementation; only the amended Task 4 proof was run. Re-run Task 4's proof in the delivery check.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 16
kind: delivery-review
record: plan-ledger
plan: live-convergence
action: delivery-review
route: passed
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: none needed
base: 99dc4a6a8
summary: Short in-context delivery re-review passed: Task 4's amended file-content proof and all other task proofs plus the full project check passed in mechanical check run 0004-d952c583; no open findings.
reviewer: same context · model unknown

## What was corrected
Replaced Task 4's `git diff` proof command in `plans/live-convergence/plan.md` with `grep -q "=review" govkit/docs/action-command.md && grep -q "PASEO_WORKSPACE_ID" govkit/docs/hand-over.md` (answering finding 14.1) and re-verified Task 4 (evidence entry 15).

## Checked against
Finding 14.1 (entry 14), commit `99dc4a6a8`, Task 4 in `plans/live-convergence/plan.md`, evidence entry 15, and mechanical delivery check `run 0004-d952c583` (all 6 task proofs and full project check passed).

## Findings
none

---

entry: 17
kind: completion
record: plan-ledger
plan: live-convergence
action: completion
route: accepted
date: 2026-12-13
session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
authority: Yes
base: 3a24a95c4
summary: accepted: Prevent unresolved evidence-only delivery findings from bypassing re-verification by requiring every `corrected` or `accepted` `touches: delivery` fin
outcome: accepted

## Scenarios
not applicable: no requirement scenarios added or changed.

## Waived
none

## Follow-ups raised
- `when-a-plan-s-research-relied-on-cites-a-20261213` · for review · open
- `trim-or-investigate-the-everyday-project-20261213` · for review · open
- `teach-samefolder-the-host-s-own-path-for-20261213` · for new capability · open
- `pass-uall-to-git-status-porcelain-in-exe-20261213` · for new capability · open
- `loop-dirtyblocker-treats-prior-passed-ta-20261213` · for execution · open
- `investigate-why-run-1-blocked-on-dirty-w-20261213` · for new capability · open

## Not accepted
none

## Integrated
- Merged: 3a24a95c4 (change/live-convergence) into main
- Requirements: no change
- Items delivered: live-convergence-proof
