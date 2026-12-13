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
