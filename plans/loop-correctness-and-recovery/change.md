# Intent
Items: loop-correctness-and-recovery

## Purpose
- execution, review, planning: Today the execution loop re-dispatches fresh worker sessions for already-completed tasks whenever a later task edits a shared file, reopens multiple original tasks for delivery-review fixes, trips the two-round owner stop across unrelated tasks, and hard-blocks on small non-protected write-list or metadata omissions. This wastes tokens, multiplies worker sessions, and interrupts the owner for routine recoverable issues.

## Ratings & models
Risk: middle: Changes execution-loop verification, write-boundary recovery, delivery-remediation routing, section hashing, and owner-stop round counting; isolated on a branch with fast/slow tests and independent delivery review, keeping protected-surface and proof gates intact
Openness: middle: Exact mechanics for immutable completed tasks with in-code proof refresh, grouped remediation task routing, per-task/per-phase execution round reset, two-layer non-protected Write-list recovery, and fence-aware section-hash metadata exclusion with snapshot-bound compatibility are settled in the plan · raised: The original problem permits retry or planner return, and recovery, grouped remediation, and section-hash migration have genuine design alternatives settled in planning
Reach: high: Touches 12 core govkit/bin/lib modules plus capabilities/execution.md, capabilities/review.md, govkit/rules/findings.md, govkit/text-limits.txt, and 12 fast/slow test files
Models: planner=high.planner, plan-reviewer=high.reviewer, delivery-reviewer=high.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
- Completed, verified tasks stay immutable: when a later task touches a shared file or appends new tasks, stale proofs on unchanged earlier tasks are re-run directly in code instead of spawning a new worker session; only a failing proof triggers a new fix task.
- Post-review delivery findings are dispatched as one new grouped remediation task with per-finding traceability rather than reopening completed original tasks.
- The two-round owner-stop counter for execution resets whenever a task completes and moves to the next task or when the change advances to a new phase, and already-passing task evidence is never stamped as blocked when a later task stops the loop.
- Non-protected write-list misses recover safely without tripping an owner stop or an unnecessary plan review, successful edits from an earlier retry carry into the next task's authorized paths, and non-protected plan metadata edits stay outside the protected meaning hash.

## Definition of Done
- A multi-task loop run where later tasks touch shared files finishes without re-spawning worker sessions for already-completed tasks; stale proofs are refreshed directly in code.
- After a delivery review with findings, one new remediation task fixes the findings while earlier task history stays intact.
- Blocking once on task 1 and succeeding on retry resets the execution stop counter going into task 2, and a non-protected write-list or metadata adjustment recovers without an extra plan review or owner interruption.

## Not included
- Closing non-filed/blocked loop worker sessions and prior loop terminals, running the loop detached with a status log, and slimming task-worker packets (planned next as `loop-hygiene-and-lean-packets`).
- Verification hardening, research `answers:` validation, and cost measurement updates (planned separately after the parallel research-outside-planning change lands).
- Compact owner-ask formatting and visual explorer UI (independent follow-up item).
- Any weakening of protected-surface walls, independent proof checks, or owner-authority stops.

## Depends on
- none

## Capability deltas
- execution: change Worker tasks run through a serial, code-owned execution loop (R7) (6 scenarios)
- review: change A correction goes only as far back as it must (R7) (8 scenarios)
- review: change After two rounds of findings the owner is asked (R8) (8 scenarios)
- planning: No requirement changes: `planning` R9 (*Implementation listings stay outside meaning*) already excludes implementation listings such as affected file lists and kit-text proof rows from protected meaning; this item brings section hashing into alignment with R9.

## Actions that need a yes
- none: none known at intent

## Follow-ups taken up
- reset-the-2-round-owner-stop-counter-per-20261218
- re-run-stale-task-proof-commands-directl-20261217
- do-not-mark-unchanged-earlier-tasks-evid-20261215
- group-post-review-finding-corrections-in-20261217
- dispatch-delivery-review-remediation-as-20261217
- make-loop-write-list-misses-recoverable-20261217
- exclude-non-protected-plan-metadata-part-20261217
- carry-successful-retry-edits-into-the-ne-20261216
- update-stale-profile-names-in-capabiliti-20261217

# Plan

## Executive summary
- Keeps completed, verified tasks immutable across committed completions, same-run draft passes, and planner-side `Where: here` edits: later edits to shared files or appended tasks no longer re-spawn worker sessions for completed tasks; stale `command` proofs are re-run directly in code without duplicating already-valid input-bound proofs, and a failing refresh stops cleanly to raise a new fix task rather than silently reopening the original task.
- Replaces delivery-review task reopening with one new grouped remediation task appended to `## Tasks` and mapped via the existing repeated `--disposition <finding>=<task|review>` flag, with a narrow append-only exception at the reviewed-plan guard and a durable `standingPlan` baseline in `plan-state.mjs` so `delivery corrected` routes without triggering a plan review or owner stop.
- Resets the execution 2-round owner-stop counter whenever a task completes and moves to the next task or when the change advances to a review phase, and prevents already-passing loop task evidence from being stamped `route: blocked` when a later task stops the loop.
- Allows workers on writable tasks (`Write` not `none`) to declare extra non-protected, safe files with a reason in their return (`## Extra files`): when every outside-`Write` path is non-protected, safe, declared with a reason, does not overlap any remaining pending task's `Write:`/`Read:`, and is directly verified by the task's `Proof:` command, the loop accepts the task on passing proof, records the added paths and reasons in ledger evidence, authorizes them for subsequent tasks, and surfaces a consolidated summary for planner review at loop end (and delivery review) with zero extra planner wakes; when any safe non-protected outside-`Write` path is uncovered by `Proof:`, overlaps a later pending task's `Write:`/`Read:`, or is undeclared, the loop leaves work intact and pauses before accepting (`write-scope-miss`) so the planner can review and accept without re-running the worker (no plan review or blocked round); protected, mixed, `Write: none`, unsafe, and uncertain edits remain hard stops; fixes retry baseline precedence in `loop-core.mjs`; and excludes non-protected plan metadata (`Parts affected`, `Kit text proof`, `Research relied on`) from the protected `plan.meaning` hash under a single fence-aware owner (`section-hash.mjs`) with snapshot-bound compatibility for committed approvals.
- Leaves session/terminal cleanup, detached loop logging, and lean worker packets to `loop-hygiene-and-lean-packets`, and preserves all protected-surface walls, `Write: none` enforcement, independent proof checks, and owner-authority stops.

## Decisions

### Separate immutable task completion from in-code proof refresh
- **Choice:** Keep tasks with `done` evidence (both committed `HEAD` completions and same-run draft passes) and unchanged own terms immutable (never re-queued as worker tasks); when a later task or planner-side `Where: here` edit touches a shared file, run the completed task's pinned `Proof:` command directly in code (`worktreeProof` / independent runner) only when the current input-bound result is stale (never duplicating an already-valid run), record fresh independent evidence on pass, and stop with a failure/finding without redispatching if the refreshed proof fails.
- **Why:** Re-spawning full LLM workers for already-completed tasks wastes tokens and multiplies sessions, while skipping refresh on committed, draft, or `Where: here` edits would allow stale evidence to pass.
- **Rejected:** Treating historical completion as permanently fresh without re-running proofs (violates independent current proof) or refreshing only committed completions at loop exit (misses same-run draft passes and final `Where: here` edits).

### One grouped remediation task via `--disposition` with append-only guard and durable `standingPlan`
- **Choice:** Use the existing repeated `--disposition <finding>=<task|review>` option (`govkit.mjs:62,114,218`), add a narrow append-only exception at `action.mjs:989` allowing `delivery corrected` when `# Intent`, protected `plan.meaning`, `## Execution exceptions`, and all prior tasks are unchanged and `## Tasks` appends only the one new grouped remediation task named by the round's `--disposition` mappings (rejecting changed prior terms, modified exceptions, extra unmapped tasks, or reopening completed original tasks), update `plan-state.mjs:121-132,210-226` so `delivery corrected` establishes the new `standingPlan` baseline for next `execute` and `delivery-review`, and update the reopening hint at `action.mjs:552`.
- **Why:** Reuses the existing CLI contract, preserves immutable history of completed tasks, retains 1-to-1 per-finding traceability, and keeps `standingPlan` valid through next `execute` and `delivery-review`.
- **Rejected:** Introducing a new `--fix` flag (not accepted by `govkit.mjs`), reopening completed original tasks (the defect being fixed), or omitting `plan-state.mjs` standing-baseline support (would fail on next `execute`).

### Per-task and per-phase execution counter reset with non-blocked passing evidence
- **Choice:** Record a code-verified passing route/outcome on loop-filed passing task entries that `action.mjs` preserves (instead of overwriting with `route: blocked` on a mixed loop stop), and reset `byCycle.execution` in `finding-core.mjs` when a task completes with passing evidence or when the change advances to a review phase, while keeping `plan-review` and `delivery-review` counters independent and counting consecutive retries on the same task.
- **Why:** Prevents unrelated single blocks on different tasks from tripping the 2-round owner stop and prevents passing tasks from being miscounted as blocked rounds, while preserving the 2-round stop on genuinely stuck tasks and review cycles.
- **Rejected:** Resetting on every evidence entry (would lose duplicate/consecutive-retry counting on the same task) or trusting worker-authored route fields (would weaken provenance).

### Declared non-protected write-list extensions, risk-gated planner review, and retry baseline precedence
- **Choice:** Do not infer worker ownership from snapshot diffs or automatically delete/revert uncommitted files. For loop hands only (keeping ordinary non-loop hands, `Write: none`, unsafe targets, and missing baselines fail-closed), surface structured outside-`Write` diffs (with staged/unstaged status) and any worker-declared `## Extra files` (`- <path>: <reason>`) to `loop-core.mjs`, and run trusted protection checks (`gates-core.mjs` + `govkit/config/gates.yaml`) **first**. Any protected path (including everything under `govkit/` such as `govkit/text-limits.txt`), owner-only surface, `Write: none`, mixed protected/unprotected, pre-existing/concurrent uncertain, or unsafe path remains an immediate hard `blocked` stop with work left intact even on a passing proof. When `Write` is not `none` and every outside-`Write` path is non-protected and safe: (a) if every extra path is declared with a non-empty reason, does **not** overlap any remaining pending task's `Write:` or `Read:` list, and passes a conservative **positive command-to-checked-input proof-coverage rule** (e.g., an unprotected test file under `tests/` actually executed and observed passing by `node --test`, never a merely named inert argument or skipped test; unknown coverage always pauses for review), run independent proof in code, recheck the complete post-proof diff before filing, and on pass accept the task, record extensions in ledger evidence and `st.extensions`, authorize them across loop boundaries, and continue with zero mid-loop wakes so the planner reviews them once at loop end (plus delivery review); (b) if any safe non-protected extra path has unknown/uncovered proof coverage, overlaps a later pending task's `Write:` or `Read:` list, or is undeclared, leave uncommitted work intact and pause before accepting with a recoverable `write-scope-miss` outcome bound to the paused return's original pins and exact scope delta, connected through `loop.mjs`, `action.mjs`, and `finding-core.mjs` so the planner reviews the extra file(s) and reason, runs any needed extra check, and accepts or amends `Write:` without re-running the worker, triggering a plan review, or counting a blocked round. Separately fix `ownedPaths` (`loop-core.mjs:389`) to distinguish durably filed verified passes from unverifiable no-baseline returns and prefer earliest usable task/run baseline ahead of `at?.baseline`.
- **Why:** Eliminates mid-loop wakes on safe, conservatively proof-verified, non-overlapping unprotected omissions while preventing protected edits, uncovered production edits, or later-task collisions from cascading silently through the rest of the loop, and avoids both destructive rollback and wasted worker re-runs.
- **Rejected:** Auto-continuing on protected paths, uncovered production files, named-but-unchecked paths, or later-task overlaps (risks protected breaches, cascading rework, and verification gaps), pausing on every benign unprotected test file actually executed by `Proof:` (unnecessary planner wake), or automatic rollback from snapshot diffs (risks destroying concurrent edits).

### Single-owner fence-aware metadata exclusion and snapshot-bound compatibility for `plan.meaning`
- **Choice:** Make `section-hash.mjs` the single owner of the fence-aware non-protected metadata policy (`protectedPlanMeaning` excluding ONLY `## Parts affected`, `## Kit text proof`, and `## Research relied on`, keeping `# Plan` preamble, all protected sections, and any unknown `##` heading inside protected meaning), and have `plan.mjs` (`approvedOf`) and `action-core.mjs` (`changedParts`) delegate to it for change-format inputs. Export `hashLegacyPlanMeaning` for snapshot-bound verification of committed approvals in `plan-state.mjs` (verifying the stored v1 digest against the committed git snapshot, then comparing `protectedPlanMeaning` of snapshot vs current text; failing closed if missing/tampered). Because `action.mjs:1445` stores `--check`/`yesFor` digests without draft text, legacy check digests fail closed and require a fresh `--check`.
- **Why:** Eliminates duplicated classification lists across modules, prevents unknown headings from hiding protected content, preserves existing committed approvals safely, and never accepts unverified legacy digests without a snapshot.
- **Rejected:** Maintaining three separate exclusion lists in `section-hash.mjs`, `plan.mjs`, and `action-core.mjs`, or accepting old check digests without stored snapshot text.

## Simpler alternatives considered
- Fixing only `pendingTaskList` in `deliver.mjs` without independent in-code proof refresh: rejected because stale proofs on shared files (including same-run draft passes and `Where: here` edits) could pass delivery review unverified.
- Automatic rollback of out-of-scope files during loop retry: rejected because git snapshots do not record authorship and reverting uncommitted files risks destroying concurrent work.
- Dropping `plan.meaning` compatibility and requiring every open plan to re-approve: rejected because snapshot-bound `hashLegacyPlanMeaning` mirrors `hashLegacyIntent` cleanly for committed approvals while failing closed for digest-only checks.

## Risks and assumptions
- Assumes: `govkit/config/gates.yaml` trusted protected-surface prefixes cover all protected paths (checked: `gates-core.mjs:39-41,128,138-146` and `govkit/config/gates.yaml:1-13` read in research `#408`).
- Assumes: Historical ledgers with already-pinned reopened-task trailers remain readable while new delivery-review rounds enforce grouped remediation tasks (checked: `deliver.mjs:127-242` and `action-core.mjs:324-352` mapped in research `#407`).
- Risk: Growing `govkit/bin/lib/action.mjs` (currently 2029 LOC vs 1788 diagnostic limit) → keep all new pure policy/state logic in `action-core.mjs`, `deliver-core.mjs`, `finding-core.mjs`, `section-hash.mjs`, and `loop-core.mjs`, leaving only thin I/O wiring in `action.mjs`, and verify `tests/govkit/code-boundaries.test.mjs`.
- Risk: Changing `plan.meaning` hash could invalidate stored approvals or pending `--check` digests on active plans → committed approvals verify via snapshot-bound `hashLegacyPlanMeaning` against git history; digest-only `--check`/`yesFor` records without draft text fail closed and prompt a fresh `--check`.
- Risk: Non-protected Write-list miss recovery could blur protected boundaries or concurrent edits → never auto-revert uncommitted files; hard-stop with work intact on mixed protected/unprotected paths, pre-existing/concurrent dirt, staged/unstaged uncertainty, `Write: none`, or unsafe targets, with zero partial restore.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| loop-correctness-and-recovery | Worker tasks run through a serial, code-owned execution loop | Completed tasks stay immutable and stale proofs refresh in code | A multi-task run where a later task or final `Where: here` edit touches a shared file or appends new tasks refreshes stale `command` proofs directly in code (for both committed and same-run draft passes, without duplicating valid runs) rather than re-spawning workers, and stops with a failure/finding if a refreshed proof fails | proof |
| loop-correctness-and-recovery | Worker tasks run through a serial, code-owned execution loop | Recoverable non-protected write-list miss and retry continuity | Declared non-protected outside-`Write` edits that do not overlap remaining tasks' `Write:`/`Read:` and are verified by `Proof:` pass without pausing and appear in one consolidated list for planner review at loop end (and delivery review); uncovered, overlapping, or undeclared non-protected misses leave work intact and pause before accepting so the planner can review and accept without re-running the worker (no plan review or blocked round); protected, mixed, `Write: none`, unsafe, and uncertain edits hard-stop; and passing retries carry verified edits into the next task | proof |
| loop-correctness-and-recovery | Worker tasks run through a serial, code-owned execution loop | Profile-bounded cold retries and escalation | A failed attempt on a judgment/tier profile (`low.planner` through `high.reviewer`) returns straight to the planner with zero automatic retries, and timeouts or repeated identical failures also stop immediately | proof |
| loop-correctness-and-recovery | A correction goes only as far back as it must | Grouped remediation task for delivery findings | Multiple delivery-review findings map via `--disposition` to one newly appended remediation task with per-finding traceability and durable `standingPlan` baseline, routing via `delivery corrected` without reopening completed tasks or triggering a plan review | proof |
| loop-correctness-and-recovery | After two rounds of findings the owner is asked | A third round | Two consecutive rounds on the same task during execution or in the same active review cycle stop on the third attempt for the owner, while resolved tasks do not carry over | proof |
| loop-correctness-and-recovery | After two rounds of findings the owner is asked | Execution round count resets on task completion or phase advance | Blocking once on Task 1 and succeeding resets the execution counter going into Task 2 (and on phase advance to review), and passing task evidence committed alongside a later task's block retains its passing outcome | proof |
| loop-correctness-and-recovery | After two rounds of findings the owner is asked | Consecutive execution retries | Successive distinct retry blocks on the same task count once per retry cycle toward the stop, and duplicate reports of one attempt do not count twice | proof |

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay on `change/loop-correctness-and-recovery` with no external pushes, installs, or cross-project writes.

## Not included
- Closing non-filed/blocked loop worker sessions and prior loop terminals, running the loop detached with a status log, and slimming task-worker packets (`loop-hygiene-and-lean-packets`).
- Verification hardening, research `answers:` validation, and cost measurement updates.
- Compact owner-ask formatting and visual explorer UI.
- Any weakening of protected-surface walls, `Write: none` enforcement, independent proof checks, or owner-authority stops.

## Parts affected
- `govkit/bin/lib/section-hash.mjs`: single owner of fence-aware `protectedPlanMeaning` excluding `Parts affected`, `Kit text proof`, and `Research relied on`, plus `hashLegacyPlanMeaning` · used by: `plan-state.mjs`, `plan.mjs`, `action-core.mjs`, `action.mjs`, `deliver-core.mjs`
- `govkit/bin/lib/plan-state.mjs`: add snapshot-bound legacy `plan.meaning` hash verification for committed approvals, and update `standingPlan`/`correctedAt` so `delivery corrected` establishes the new standing plan baseline · used by: `action.mjs`, `advance.mjs`, `inputs.mjs`
- `govkit/bin/lib/plan.mjs`: delegate `approvedOf` change-format metadata exclusions to `section-hash.mjs` · used by: `action.mjs`, `deliver.mjs`, `loop.mjs`
- `govkit/bin/lib/finding-core.mjs`: reset `byCycle.execution` on task completion or phase advance, keep per-task consecutive retry counting and independent review counters, and exclude recoverable non-protected scope-miss yields from blocked-round counting · used by: `action.mjs`, `ledger-state.mjs`, `finding.mjs`, `inputs.mjs`
- `govkit/bin/lib/hand-core.mjs`: surface structured outside-`Write` diffs (with staged/unstaged status) and parse worker-declared `## Extra files` (`- <path>: <reason>`) on loop hands only while keeping non-loop hands, `Write: none`, and unsafe targets fail-closed; document the optional `## Extra files` declaration in loop packets; carry grouped finding lines in remediation packets · used by: `hand.mjs`, `loop.mjs`
- `govkit/bin/lib/hand.mjs`: mark code-verified passing loop task entries with a non-blocked passing outcome/route in `fileLoopEvidence` and persist declared extra-file paths + reasons in filed evidence; forward structured loop scope diffs and grouped remediation finding lines · used by: `loop.mjs`, `action.mjs`
- `govkit/bin/lib/loop-core.mjs`: fix `ownedPaths` baseline precedence for recovered/missing attempt-1 baselines; classify outside-`Write` paths via trusted `gates-core.mjs`, auto-accept declared non-protected extensions on passing proof ONLY when non-overlapping with remaining tasks' `Write:`/`Read:` and directly verified by `Proof:` (recording `st.extensions` and `st.authorized`), pause non-destructively (`write-scope-miss`) before accepting when uncovered, overlapping, or undeclared, and hard-stop protected/mixed/`Write: none`/unsafe/uncertain cases · used by: `loop.mjs`
- `govkit/bin/lib/loop.mjs`: wire trusted protected-surface config (`govkit/config/gates.yaml`), emit consolidated worker-added files + reasons summary at loop end for planner review, handle recoverable `write-scope-miss` planner return and next-admission continuity, run in-code stale proof refresh (committed and draft passes), and dispatch grouped remediation · used by: `govkit.mjs`, `action.mjs`
- `govkit/bin/lib/deliver-core.mjs`: decouple immutable completed tasks from proof freshness and track grouped remediation task repair state · used by: `deliver.mjs`, `action.mjs`
- `govkit/bin/lib/deliver.mjs`: keep unchanged completed tasks immutable across committed completions, same-run draft passes, and `Where: here` edits; refresh stale `command` proofs directly in code without duplicating valid runs; forward candidate tree in `pendingTaskList`; resolve grouped remediation tasks instead of reopening completed tasks · used by: `action.mjs`, `loop.mjs`, `advance.mjs`
- `govkit/bin/lib/action-core.mjs`: delegate `changedParts` change-format exclusions to `section-hash.mjs`, validate repeated `--disposition <finding>=<task|review>` for one newly appended grouped remediation task, and support fail-closed check-digest handling · used by: `action.mjs`
- `govkit/bin/lib/action.mjs`: thin wiring for non-blocked passing loop evidence stamping, recoverable `write-scope-miss` planner routing, refreshed-proof `evidence-stale` acceptance, narrow append-only `delivery corrected` guard (`:989`) and updated hint (`:552`) · used by: `govkit.mjs`, `advance.mjs`
- `govkit/rules/findings.md`: update Delivery settlement bullet to retain only human judgment (implementation vs evidence/decision-only settlement) without directing reopening of unchanged tasks · used by: rendered action cards
- `govkit/text-limits.txt`: lower byte limits for `govkit/rules/findings.md` and affected rendered cards via `node govkit/bin/text-limits.mjs --lower` · used by: `text-limits.mjs` check
- `tests/govkit/section-hash.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`: fast and affected slow regression tests for every changed behaviour · used by: task proofs and `deliver-check`
- Note: `capabilities/execution.md` and `capabilities/review.md` are protected capability specs updated automatically by completion from the approved item `loop-correctness-and-recovery`, not edited by tasks.
- Evidence read: research `#399`, `#407`, `#408`, `#409`, all 9 taken-up follow-ups, `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/finding-core.mjs:1-70`, `govkit/bin/lib/loop-core.mjs:255-535`, `govkit/bin/lib/plan-state.mjs:115-145,205-230`, `govkit/cards/execute.md`, `govkit/rules/findings.md`, `govkit/docs/placement.md:60-100`, `govkit hotspots`, `govkit standard code-design`, and `govkit standard testing`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Section hashing | `section-hash.mjs`, `plan-state.mjs`, `plan.mjs`, `action-core.mjs`, `action.mjs` | Single-owner fence-aware `protectedPlanMeaning` excludes `Parts affected`, `Kit text proof`, `Research relied on`; `hashLegacyPlanMeaning` supports snapshot-bound committed approval compatibility while digest-only checks fail closed |
| Execution rounds & evidence route | `finding-core.mjs`, `hand.mjs`, `action.mjs` | Verified passing loop entries keep passing route on mixed `blocked` stop; `roundsSince` resets `execution` on task completion or phase advance and ignores recoverable scope-miss yields |
| Write-list extensions, recovery & retry continuity | `hand-core.mjs`, `hand.mjs`, `loop-core.mjs`, `loop.mjs`, `action.mjs`, `finding-core.mjs` | Fix `ownedPaths` baseline precedence for recovered attempt-1 baselines; auto-accept declared non-protected `## Extra files` extensions only when non-overlapping with later tasks and verified by `Proof:` (consolidated end-of-loop planner review); pause before accepting (`write-scope-miss`, no worker re-run if approved, no plan review or blocked round) for uncovered, overlapping, or undeclared non-protected misses; hard stops on protected/mixed/`Write: none`/unsafe/uncertain cases |
| Immutable tasks & stale proof refresh | `deliver-core.mjs`, `deliver.mjs`, `loop.mjs`, `action.mjs` | Completed tasks stay immutable across committed, same-run draft, and `Where: here` edits; stale `command` proofs refresh directly in code without duplicating valid runs; failing refresh stops for a new fix task |
| Grouped remediation | `action-core.mjs`, `action.mjs`, `plan-state.mjs`, `deliver-core.mjs`, `deliver.mjs`, `hand-core.mjs`, `hand.mjs`, `loop.mjs` | Existing `--disposition` maps findings to one newly appended remediation task with append-only guard (`action.mjs:989`), durable `standingPlan` baseline (`plan-state.mjs`), grouped packets, and updated hint (`action.mjs:552`) |
| Kit text & limits | `govkit/rules/findings.md`, `govkit/text-limits.txt` | Keep only human judgment (implementation vs evidence/decision-only settlement) in Delivery bullet and lower text limits (`capabilities/*.md` updated by completion) |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/findings.md` | remove | - **Delivery:** under unchanged tasks, name those needing implementation; reserve review for evidence or a decision. | shared rule `findings` | Old wording directed naming existing unchanged tasks to reopen for delivery fixes |
| `govkit/rules/findings.md` | add | - **Delivery:** settle implementation fixes in a new task; reserve review for evidence or a decision. | shared rule `findings` | No command can decide whether a delivery finding needs implementation work or only review evidence or an owner decision; keeps that human judgment without repeating command-enforced grouping |

## Research relied on
- `#399`: Separated correctness/recovery scope from hygiene/packet scope and mapped governing capability requirements and code seams.
- `#407`: Mapped exact `deliver.mjs`/`deliver-core.mjs`/`action.mjs`/`action-core.mjs` seams for immutable completion, in-code proof refresh, `evidence-stale`, and grouped post-review remediation, plus affected slow-lane test pins.
- `#408`: Mapped `finding-core.mjs` `roundsSince`, `hand.mjs`/`action.mjs` pending-entry route stamping, two-layer `hand-core.mjs`/`loop-core.mjs` write-boundary enforcement, retry baseline attribution, and `gates-core.mjs` protected-surface classification.
- `#409`: Mapped `section-hash.mjs` and all `plan.meaning` consumers, snapshot-bound hash compatibility risk, capability/kit-text byte headroom, and `code-boundaries.test.mjs` structural limits.

## Tasks

### Tests
- Single-owner fence-aware `protectedPlanMeaning` excludes `Parts affected`, `Kit text proof`, and `Research relied on` while protecting `# Plan` preamble, all protected sections, and unknown headings, and `approvedOf` agrees · regression would trigger extra plan reviews or weaken approval protection · in-memory unit tests (verified red before fix) in `tests/govkit/section-hash.test.mjs` and `tests/govkit/plan.test.mjs` · Task 1
- Committed legacy v1 `plan.meaning` approvals verify against git snapshots and fail closed when missing/tampered, digest-only `--check`/`yesFor` fails closed requiring a fresh check, and `changedParts` agrees with `protectedPlanMeaning` · regression would break active approvals or accept unverified digests · unit tests in `tests/govkit/check-route.test.mjs` and real-repo route test in `tests/govkit-slow/action-corrections.test.mjs` (real repo needed for git branch commit snapshots and ledger route guards; verified red before fix) · Task 2
- Execution 2-round counter resets on task completion or phase advance, counts consecutive distinct retries on the same task, deduplicates identical attempts, and keeps review counters independent · regression would falsely trip owner stops or lose genuine 3rd-round stops · unit tests in `tests/govkit/loop-cli.test.mjs` and real-repo ledger/gate tests in `tests/govkit-slow/action-corrections.test.mjs` and `tests/govkit-slow/delivery-gates.test.mjs` (real repo needed for ledger commit ancestry and route refusal guards; verified red before fix) · Task 3
- Code-verified passing loop task evidence retains its passing route and is not stamped `route: blocked` when a later task in the same loop run blocks · regression would miscount passing tasks as blocked rounds · real-repo execute-route test in `tests/govkit-slow/loop-hand.test.mjs` (real repo needed for real `fileLoopEvidence` + `route execute blocked` commit stamping; verified red before fix) · Task 4
- Unverifiable unfiled returns with no usable baseline hard-stop (`no-baseline`, updating `tests/govkit/loop.test.mjs:273-281` while retaining `:693-704` for durably filed passes) and `ownedPaths` prefers earliest usable task/run baseline ahead of `at?.baseline` (verified red before fix), with normal empty-delta retry continuity covered as regression in `tests/govkit/loop.test.mjs` and `tests/govkit/loop-integration.test.mjs` · regression would authorize dirty paths unseen on unverified returns or drop retry edits · Task 5
- Declared non-protected `## Extra files` with reasons auto-continue on passing proof ONLY when non-overlapping with remaining tasks' `Write:`/`Read:` and directly verified by `Proof:` (recording `st.extensions` and authorizing subsequent tasks); uncovered production files, files overlapping a remaining task's `Write:`/`Read:`, and undeclared non-protected edits leave work intact and pause before accepting (`write-scope-miss`, zero partial restore); protected, mixed protected/unprotected, pre-existing/concurrent dirt, staged/unstaged uncertainty, `Write: none`, unsafe targets, and ordinary non-loop hands still hard-stop · regression would allow uncovered/overlapping edits to cascade, destroy uncommitted work, or weaken write boundaries · unit tests in `tests/govkit/loop.test.mjs` and real-repo hand-return test in `tests/govkit-slow/hand-return.test.mjs` (real repo needed for real git index/worktree/symlink snapshots; verified red before fix) · Task 6
- Loop end prints consolidated worker-added files + reasons for planner review (zero mid-loop wakes on safe `Proof:`-verified non-overlapping extensions), while uncovered, overlapping, or undeclared `write-scope-miss` pauses before accepting so the planner reviews and accepts/amends `Write:` without re-running the worker, triggering a plan review, or counting a blocked round, alongside genuine hard stops still counting · regression would lose end-of-loop audit visibility or trap scope misses as blocked rounds · real-repo end-to-end test in `tests/govkit-slow/loop-hand.test.mjs` (real repo needed for `route planning corrected`, ledger evidence/round counting, and resumed loop admission; verified red before fix) · Task 7
- Completed tasks remain immutable across committed completions, same-run draft passes, and final `Where: here` edits; stale `command` proofs refresh directly in code without duplicating valid input-bound runs or spawning workers; failing/unknown refreshes stop and raise a failure/finding without reopening; forged/missing proofs still fail closed · regression would re-spawn workers unnecessarily or allow stale proofs to pass · real-repo delivery/gate tests in `tests/govkit-slow/deliver.test.mjs` and `tests/govkit-slow/delivery-gates.test.mjs` (real repo needed for git HEAD/worktree diffs, proof input fingerprints, and ledger ancestry; verified red before fix) · Task 8
- Grouped remediation packet assembly and repair-freshness readers carry all and only mapped finding lines in ordinary, loop, and `Where: here` packets while keeping historical reopened-task ledgers readable · regression would drop finding context or break historical ledgers · real-repo regression tests in `tests/govkit-slow/hand-rereview.test.mjs` and `tests/govkit-slow/deliver.test.mjs` (real repo needed for real hand packets and ledger trailers; existing deduplication/filtering behavior covered as regression ahead of Task 10's red-before-fix route switch) · Task 9
- Repeated `--disposition` maps multiple delivery findings to one newly appended grouped remediation task under a narrow append-only guard (`action.mjs:989`) and durable `standingPlan` (`plan-state.mjs`), rejecting changed prior terms, modified exceptions, extra tasks, or reopening completed tasks, and updating the `hand-rereview.test.mjs:417-429` fixture in the same commit · regression would break next `execute`/`delivery-review` or reopen completed tasks · real-repo route/delivery tests in `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, and `tests/govkit-slow/hand-rereview.test.mjs` (real repo needed for git trailers, standing plan hashes, and multi-round routes; verified red before fix) · Task 10
- Kit-text byte limits and code-boundary structural invariants pass after updating `govkit/rules/findings.md` · regression would break text-limit or pure-module/acyclic-import checks · `node govkit/bin/text-limits.mjs` and `tests/govkit/code-boundaries.test.mjs` · Task 11

### Documentation
- `govkit/rules/findings.md` · planners and reviewers · reference (shared governance rule) · keep only the human distinction between implementation fixes and evidence/decision-only settlement in the Delivery bullet without repeating command-enforced grouping (final wording written in Task 11 under `govkit/text-limits.txt` byte budget) · Task 11

### 1. Single-owner fence-aware protected `plan.meaning` projection and legacy hash helper
Realizes: A correction goes only as far back as it must
Write: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/section-hash.test.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/change-artifact.mjs`, `capabilities/planning.md`
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/section-hash.mjs`: keep `parseChangeSections` returning full `plan.meaning`; add single-owner fence-aware `protectedPlanMeaning` stripping only `## Parts affected`, `## Kit text proof`, and `## Research relied on` (keeping `# Plan` preamble, all protected sections, and any unknown `##` heading inside protected meaning); hash `plan.meaning` from `protectedPlanMeaning` and export `hashLegacyPlanMeaning`.
- 1.2 `govkit/bin/lib/plan.mjs`: delegate `approvedOf` change-format metadata exclusions to `section-hash.mjs` so there is one owner for protected metadata classification.
- 1.3 `tests/govkit/section-hash.test.mjs`: add tests (verified red before fix) for metadata exclusion, fenced headings, `# Plan` preamble and unknown-section protection, and `hashLegacyPlanMeaning`.
- 1.4 `tests/govkit/plan.test.mjs`: add tests (verified red before fix) proving `approvedOf` agrees with `protectedPlanMeaning` on metadata exclusions, fenced headings, and protected/unknown mutations.
Proof: `node --test tests/govkit/section-hash.test.mjs tests/govkit/plan.test.mjs tests/govkit/change-artifact.test.mjs` — all pass
Where: a worker
Profile: executor: self-contained pure projection and unit tests with deterministic command proof

### 2. Wire snapshot-bound legacy `plan.meaning` compatibility across approvals and route checks
Realizes: A correction goes only as far back as it must
Write: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/deliver-core.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/plan-state.mjs`: add snapshot-bound legacy `plan.meaning` hash verification in `verifyApprovalHashes` and approval baseline comparison (verify stored v1 hash via `hashLegacyPlanMeaning` against the committed git snapshot, then compare `protectedPlanMeaning` of snapshot vs current text; fail closed if snapshot is unavailable or tampered).
- 2.2 `govkit/bin/lib/action-core.mjs`: delegate `changedParts` change-format metadata exclusions to `section-hash.mjs` (single owner) and add pure helper distinguishing recoverable committed snapshots from digest-only `--check`/`yesFor` records (`action.mjs:1445` stores digests without draft text, so legacy check digests fail closed and require a fresh `--check`).
- 2.3 `govkit/bin/lib/action.mjs`: wire the single-owner metadata check and fail-closed legacy `--check`/`yesFor` handling without adding pure policy logic to `action.mjs`.
- 2.4 `tests/govkit/check-route.test.mjs`: add tests (verified red before fix) for metadata-only edits preserving `--check`/`yesFor`, protected/unknown-section mutations failing checks, and digest-only legacy checks failing closed.
- 2.5 `tests/govkit-slow/action-corrections.test.mjs`: add tests (verified red before fix) for committed legacy approval verification and settling task findings while updating `Parts affected`, `Kit text proof`, or `Research relied on` via `corrected` without an extra plan review.
Proof: `node --test tests/govkit/check-route.test.mjs tests/govkit-slow/action-corrections.test.mjs` — all pass
Where: a worker
Profile: strong-executor: cross-module snapshot-bound approval verification and digest-only check fail-closed contract across 5 files (3 coupled libs + 2 tests)

### 3. Reset execution 2-round owner-stop counter on task completion or phase advance
Realizes: After two rounds of findings the owner is asked
Write: `govkit/bin/lib/finding-core.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/ledger-state.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/inputs.mjs`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/finding-core.mjs`: update `roundsSince` so `byCycle.execution` resets when a task completes with passing evidence and moves to a new task or when the change advances to a review phase (`delivered` / `delivery-review` / `plan-review`), while preserving consecutive distinct retry counting on the same task, duplicate-attempt deduplication, independent `plan-review` and `delivery-review` counters, and owner-answer reset rules.
- 3.2 `tests/govkit/loop-cli.test.mjs`: add/update tests (verified red before fix) for per-task execution round counting and reset.
- 3.3 `tests/govkit-slow/action-corrections.test.mjs`: update direct `roundsSince` tests (verified red before fix) for per-task reset, phase-advance reset, consecutive same-task retries, duplicate deduplication, and independent review counters.
- 3.4 `tests/govkit-slow/delivery-gates.test.mjs`: add/verify tests (verified red before fix) that owner-answer and third-round stop guards remain intact with per-task/per-phase resets.
Proof: `node --test tests/govkit/loop-cli.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/delivery-gates.test.mjs` — all pass
Where: a worker
Profile: executor: pure ledger-derived counter state machine with deterministic command-run proof

### 4. Preserve passing route on code-verified loop evidence during mixed blocked stops
Realizes: After two rounds of findings the owner is asked
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/loop-core.mjs`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/hand.mjs`: mark code-verified passing loop task evidence in `fileLoopEvidence` with a distinct passing route/outcome marker so it is distinguishable from blocked/unverified pending entries while preserving worker provenance checks.
- 4.2 `govkit/bin/lib/action.mjs`: when stamping pending draft entries on an `execute` `blocked` route, preserve the passing route on code-verified passing loop task entries and stamp `route: blocked` only on genuinely blocked entries.
- 4.3 `tests/govkit-slow/loop-hand.test.mjs`: add end-to-end execute-route test (verified red before fix) where Task 1 passes and Task 2 blocks in one loop run, proving Task 1's entry retains its passing route and is not counted as blocked.
Proof: `node --test tests/govkit-slow/loop-hand.test.mjs` — all pass
Where: a worker
Profile: strong-executor: route-stamping provenance contract between loop filing and action route commit

### 5. Separate recovered verified passes from unverifiable returns in retry attribution
Realizes: Worker tasks run through a serial, code-owned execution loop
Write: `govkit/bin/lib/loop-core.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/loop-core.mjs`: separate **durably filed verified passes** (`h.filed === true || h.state === 'filed'`, preserving `:693-704` restart recovery) from **unverifiable unfiled returns with no usable baseline** (hard-stop `no-baseline` with no filing or next-task launch instead of authorizing dirty `Write` paths unseen); when an earlier usable task/run baseline exists, prefer `loop.state.baseline` ahead of `at?.baseline` whenever `rec.attempts?.[0]?.baseline` is missing/uncomparable.
- 5.2 `tests/govkit/loop.test.mjs`: update the unfiled restart fixture at `:273-281` (verified red before fix) to assert `no-baseline` hard stop with no filing or Task 2 launch, retain `:693-704` for durably filed pass recovery, add red-before-fix test for `ownedPaths` baseline precedence, and keep normal empty-delta retry continuity and unrelated-dirt refusal as regression coverage.
- 5.3 `tests/govkit/loop-integration.test.mjs`: add regression coverage for next-task continuity after a retried task alongside the unverifiable no-baseline hard stop.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit/loop-integration.test.mjs` — all pass
Where: a worker
Profile: executor: focused baseline-precedence and recovery verification fix in loop-core with deterministic command proof

### 6. Handle declared non-protected write-list extensions, pre-filing full-diff check, and non-destructive pause
Realizes: Worker tasks run through a serial, code-owned execution loop
Write: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop-core.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/config/gates.yaml`, `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/hand-core.mjs`: document optional `## Extra files` (`- <path>: <reason>`) in loop packets and parse declared extra-file reasons; for loop hands only (preserving fail-closed `pinnedProblem` on non-loop hands, `Write: none`, unsafe targets/symlinks/gitlinks/read-write overlap, and missing baselines), return structured outside-`Write` diff paths (with staged/unstaged status), declared reasons, and original pin metadata (original `HEAD`, terms, diff hash) without altering or reverting worktree files.
- 6.2 `govkit/bin/lib/hand.mjs`: pass structured loop outside-`Write` diff data and declared reasons to the loop runner, persist accepted declared extra-file paths + reasons in filed ledger evidence, and support one-time validation/filing of a paused return bound to its original pins + reviewed scope delta while preserving all ordinary hand-return guards.
- 6.3 `govkit/bin/lib/loop-core.mjs`: run trusted protection checks (`gates-core.mjs` `protectedSurfaceTouched`) **first** so any protected path (including `govkit/text-limits.txt`), owner-only surface, `Write: none`, mixed protected/unprotected, pre-existing/concurrent dirt, staged/unstaged uncertainty, or unsafe path hard-stops (`blocked`, work left intact, zero partial restore) even on passing proof; auto-continue ONLY when every outside-`Write` path is non-protected, safe, declared with a non-empty reason, non-overlapping with any remaining pending task's `Write:`/`Read:`, and positively verified by the task's `Proof:` command (unknown coverage or named-but-unchecked/skipped paths pause for review); reorder `accept()` (`:402-412`) so a **complete post-proof diff & protection scan runs BEFORE `file()`** (rejecting any new protected or undeclared proof-time drift before filing); include accepted extensions in `authorizedPaths` (`:127-133`) so `Where: here` yields and fresh runs retain them; and pause non-destructively (`write-scope-miss`, retaining original pins and diff hash) for uncovered, overlapping, or undeclared non-protected misses.
- 6.4 `tests/govkit/loop.test.mjs`: add tests (verified red before fix) for (a) a real unprotected positive case (e.g. `tests/govkit/...` executed by `node --test`) auto-continuing and carrying authorization across `Where: here`/fresh-run `authorizedPaths`, (b) a named-but-unchecked/skipped path pausing for review, (c) `govkit/text-limits.txt` (protected) hard-stopping even on passing proof, (d) proof-time protected/undeclared drift rejected BEFORE filing, (e) pause-before-accept `write-scope-miss` on uncovered/overlapping/undeclared non-protected paths, and (f) hard stops with zero rollback on mixed, concurrent, pre-existing dirt, staged/unstaged uncertainty, `Write: none`, and unsafe targets.
- 6.5 `tests/govkit-slow/hand-return.test.mjs`: add tests (verified red before fix) proving ordinary non-loop hands still refuse outside-`Write` edits and unsafe targets while loop hands parse `## Extra files` and surface structured non-protected diffs with work intact.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/hand-return.test.mjs` — all pass
Where: a worker
Profile: strong-executor: two-layer hand/loop declared-extension, pre-filing full-diff check, and non-destructive classification contract across 5 files (3 coupled libs + 2 tests)

### 7. Wire pinned paused-return acceptance, loop-boundary extension persistence, and delivery-review surfacing
Realizes: Worker tasks run through a serial, code-owned execution loop
Write: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/finding-core.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/gates-core.mjs`, `govkit/config/gates.yaml`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/inputs.mjs`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/loop.mjs`: wire trusted protected-surface config (`govkit/config/gates.yaml`), remaining-task `Write:`/`Read:` overlap + positive `Proof:`-coverage checks, and `authorizedPaths` reconstruction from both done tasks' `Write` lists and recorded accepted extensions (`:128`) so `Where: here` yields and fresh runs retain them; surface the consolidated list of all accepted worker-declared extra files and reasons at loop end; and on resume from a paused `write-scope-miss`, verify original pins + exact reviewed scope delta, run validation, independent `Proof:`, and one-time filing, refusing if content/index drifted, `Proof:` or other terms changed, the return was blocked, proof failed, or resume is duplicated.
- 7.2 `govkit/bin/lib/action.mjs`: connect recoverable `write-scope-miss` yield to planner routing so amending ONLY the task's non-protected `Write:` list in `## Tasks` and routing `corrected` resumes execution without triggering a plan review or stamping a `blocked` route, and ensure accepted extra-file paths and reasons reach `delivery-review` inputs as well as the loop summary.
- 7.3 `govkit/bin/lib/finding-core.mjs`: ensure recoverable `write-scope-miss` planner returns do not increment the 2-round execution owner-stop counter, while exhausted retries and genuine hard `blocked` stops continue to count.
- 7.4 `tests/govkit-slow/loop-hand.test.mjs`: add end-to-end tests (verified red before fix) covering (a) real unprotected positive extension auto-continuing, surviving a `Where: here` yield + fresh run, and surfacing paths + reasons in both loop summary and `delivery-review` inputs, (b) `govkit/text-limits.txt` hard-stopping even on passing proof, (c) paused `write-scope-miss` -> planner `Write:` amendment -> `corrected` route -> validated independent proof + one-time filing with zero blocked rounds and zero plan review, and (d) explicit refusals on changed content/index, changed `Proof:`/other terms, blocked return, failed proof, duplicate resume, unrelated dirt, and proof-time drift.
Proof: `node --test tests/govkit-slow/loop-hand.test.mjs` — all pass
Where: a worker
Profile: strong-executor: pinned paused-return acceptance through filing, cross-boundary extension persistence, and delivery-review surfacing

### 8. Keep completed tasks immutable and refresh stale proofs directly in code
Realizes: Worker tasks run through a serial, code-owned execution loop
Write: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/verification-inputs.mjs`, `govkit/bin/lib/proof-results.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/loop-core.mjs`
Verify: command
Actions: none
- 8.1 `govkit/bin/lib/deliver-core.mjs`: decouple immutable task completion from proof freshness for both committed completions and same-run draft passes, tracking whether a completed task's current input-bound proof is already valid or needs in-code refresh.
- 8.2 `govkit/bin/lib/deliver.mjs`: stop re-queuing unchanged completed tasks in `deliveredTasks`/`pendingTaskList` when later tasks or `Where: here` edits touch shared files or append new tasks; forward `pendingTaskList` candidate plan/tree into `deliveredTasks`; add in-code stale `command` proof refresh via `worktreeProof` that skips already-valid input-bound proofs (no duplicate runs), records fresh independent evidence on pass, and stops with a failure/finding on fail without reopening; skip worker re-dispatch for command-free (`structural`/`observation`) tasks.
- 8.3 `govkit/bin/lib/loop.mjs`: invoke in-code stale proof refresh across same-run draft passes and committed completions before finishing or yielding, stopping cleanly with a failure/finding on refresh failure without re-spawning a worker for the completed task.
- 8.4 `govkit/bin/lib/action.mjs`: invoke/verify in-code stale proof refresh for planner-side `Where: here` edits after loop exit and align `evidence-stale` delivery checks (`:760-804`) to accept appended tasks and independently refreshed proofs while keeping forged/stale/missing proofs fail-closed.
- 8.5 `tests/govkit-slow/deliver.test.mjs`: add tests (verified red before fix) for two serial tasks sharing `Write`/proof paths (both committed and same-run draft passes), planner-side `Where: here` last edit, newly appended tasks, no duplicate run when proof inputs are already valid, failed/unknown refresh raising a failure without reopening, command-free mode, and candidate-tree forwarding.
- 8.6 `tests/govkit-slow/delivery-gates.test.mjs`: add tests (verified red before fix) for appended-task non-staleness, refreshed independent proof acceptance across draft and `Where: here` edits, and provenance forgery still failing closed.
Proof: `node --test tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` — all pass
Where: a worker
Profile: strong-executor: unified immutable-completion and in-code proof-refresh contract across 6 coupled files (4 libs + 2 tests)

### 9. Stage grouped remediation packet assembly and repair-freshness readers
Realizes: A correction goes only as far back as it must
Write: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action-core.mjs`
Verify: command
Actions: none
- 9.1 `govkit/bin/lib/deliver-core.mjs`: compute repair task selection and `repairFreshness` supporting multiple findings mapped to one newly appended grouped remediation task (clearing all mapped findings when the remediation task passes) while keeping historical reopened-task ledgers readable.
- 9.2 `govkit/bin/lib/deliver.mjs`: resolve `repairTasks` and `deliver-check` for a grouped remediation task alongside fresh/refreshed proofs for earlier immutable tasks without reopening original tasks.
- 9.3 `govkit/bin/lib/hand-core.mjs`: preserve existing mapped-finding packet filtering (`:198-205,273-275`, covered as regression) and ensure grouped remediation task headers/metadata format cleanly in both ordinary and loop worker packets.
- 9.4 `govkit/bin/lib/hand.mjs`: pass the round's mapped finding lines to the grouped remediation task hand and preserve admission checks.
- 9.5 `govkit/bin/lib/loop.mjs`: dispatch a grouped remediation task through the standard serial loop with its mapped finding lines and without re-running completed original tasks.
- 9.6 `tests/govkit-slow/hand-rereview.test.mjs`: add regression coverage for existing grouped finding-line packet filtering, `repairFreshness` deduplication, and `Where: here` remediation dispatch (reserving red-before-fix proof for Task 10's route switch), keeping legacy tests green ahead of Task 10's enforcement switch.
Proof: `node --test tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/deliver.test.mjs` — all pass
Where: a worker
Profile: strong-executor: staged grouped-remediation readers and packet assembly across 6 coupled files so Task 9 and Task 10 each stay green at their own commits

### 10. Switch `delivery corrected` and mixed `corrected` to append-only grouped remediation via `--disposition` and durable `standingPlan`
Realizes: A correction goes only as far back as it must
Write: `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan-state.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`
Read: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/govkit.mjs`
Verify: command
Actions: none
- 10.1 `govkit/bin/lib/action-core.mjs`: validate repeated `--disposition <finding>=<task|review>` for both `delivery corrected` and mixed task+delivery `corrected` (`action.mjs:1078-1105`) so multiple `corrected` delivery findings map only to the newly appended grouped remediation task, `accepted` findings stay `review`-only, and new delivery-review rounds refuse reopening already-completed original tasks.
- 10.2 `govkit/bin/lib/action.mjs`: add narrow append-only exception at `:989` allowing `delivery corrected` without a plan review ONLY when `# Intent`, protected `plan.meaning`, `## Execution exceptions`, and all prior tasks are unchanged and `## Tasks` appends only the new grouped remediation task named by `--disposition` (rejecting changed prior terms, modified exceptions, or extra unmapped tasks); enforce the same grouped-remediation mapping on mixed `corrected` rounds (`:1078-1105`); pin per-finding round trailers and update the reopening hint at `:552`.
- 10.3 `govkit/bin/lib/plan-state.mjs`: update `standingPlan`/`correctedAt` (`:121-132,210-226`) so `delivery corrected` establishes the new durable standing plan baseline for next `execute` and `delivery-review`.
- 10.4 `tests/govkit-slow/action-corrections.test.mjs`: migrate the reopening fixtures at `:673-752` in the same commit (retaining round and provenance checks) and add tests (verified red before fix) for grouped `--disposition` routing through `delivery corrected` and mixed task+delivery `corrected` into next `execute` and `delivery-review`, `accepted` review-only, refusal to reopen completed original tasks, and rejection of changed prior terms, modified exceptions, or extra tasks.
- 10.5 `tests/govkit-slow/hand-rereview.test.mjs`: migrate the old two-original-task fixture at `:417-429` in the same commit so the suite stays green on the switch.
- 10.6 `tests/govkit-slow/deliver.test.mjs`: add tests (verified red before fix) for grouped remediation completion clearing all mapped findings while original completed tasks stay immutable.
- 10.7 `tests/govkit-slow/delivery-gates.test.mjs`: migrate the reopening fixtures at `:430-487` in the same commit (retaining round and provenance checks) and add tests (verified red before fix) for grouped remediation completeness and next-round isolation.
Proof: `node --test tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs tests/govkit-slow/hand-rereview.test.mjs` — all pass
Where: a worker
Profile: strong-executor: atomic switch of append-only `delivery corrected` guard, `standingPlan` baseline, and fixture migration across 7 files so the suite stays green at its commit

### 11. Update `govkit/rules/findings.md` Delivery settlement judgment under byte limits
Realizes: Worker tasks run through a serial, code-owned execution loop; A correction goes only as far back as it must; After two rounds of findings the owner is asked
Write: `govkit/rules/findings.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`, `govkit/cards/execute.md`
Verify: command
Actions: none
- 11.1 `govkit/rules/findings.md`: rewrite the `Delivery` bullet (final wording chosen here under Documentation standard) to retain only the human distinction between implementation fixes and evidence/decision-only settlement without repeating command-enforced grouping or directing reopening of unchanged tasks, staying at or below the current byte count.
- 11.2 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` so file and rendered byte limits match exact sizes with zero raises.
Proof: `node govkit/bin/text-limits.mjs && node --test tests/govkit/code-boundaries.test.mjs` — exits 0 with all text limits exact and all code-boundary checks passing
Where: a worker
Profile: medium.planner: final rule wording judgment under kit-text R1/R3 and byte-limit constraints

### 12. Fix delivery-review findings (18.1–18.7): test failures, `delivery corrected` section guard, end-to-end loop/refresh wiring, and code-design deduplication
Realizes: Worker tasks run through a serial, code-owned execution loop; A correction goes only as far back as it must; After two rounds of findings the owner is asked
Write: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/deliver.test.mjs`
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/gates-core.mjs`
Verify: command
Actions: none
- 12.1 `govkit/bin/lib/plan-state.mjs`: fix `checkReviewedPlan(..., {forDeliveryCorrected: true})` (`:226`) so `samePlanSections` still enforces unchanged `# Intent`, protected `plan.meaning`, `## Execution exceptions`, and HEAD/worktree equality, exempting only the narrow append-only `## Tasks` delta.
- 12.2 `govkit/bin/lib/action-core.mjs`: move pure `appendOnlyDiff` out of `action.mjs` into `action-core.mjs`, verifying protected sections, prior tasks unchanged, and only the mapped remediation task appended.
- 12.3 `govkit/bin/lib/action.mjs`: call `appendOnlyDiff` from `action-core.mjs`, replace inline `acceptedExtraFilesOf` duplication (`:449-462`) with its single owner (preserving acyclic imports), wire `refreshStaleProofs` for planner-side `Where: here` edits before `execute: delivered`, and wire `resumePausedScopeMiss` when resuming a paused `write-scope-miss` run.
- 12.4 `govkit/bin/lib/loop-core.mjs`: invoke `loop.policy?.refreshCompletedProofs?.()` before marking `st.state = 'finished'` (stopping cleanly on refresh failure without redispatching completed tasks).
- 12.5 `govkit/bin/lib/loop.mjs`: make `loadGatesConfig(repo, {kitRoot})` in `executionPolicy` (`:125`) safe for synthetic non-git `repo` paths (like `'/r'` in `loop.test.mjs`); forward `taken.loopOutside` in `settleThroughHand` (`:247-250`); forward 4th `{acceptedExtraFiles}` argument in `executionPolicy.file` (`:190-195`) to `fileLoopEvidence`; populate conservative `verifiedPaths`/`coveredPaths` in `executionPolicy.proof` from actually executed passing `node --test` files; wire `resumePausedScopeMiss` (`:311`) into production `loop start`/`loop run`; and ensure `refreshCompletedProofs` runs at worker-only loop exit as well as before `Where: here` yield.
- 12.6 `tests/govkit/loop-cli.test.mjs`: update `:379-400` to assert `route: delivered` on `outcome: done` loop entries (matching `hand.mjs:885`).
- 12.7 `tests/govkit/loop.test.mjs`: verify `:586-609` passes with `executionPolicy` and add regression test for `refreshCompletedProofs` at worker-only loop exit.
- 12.8 `tests/govkit-slow/hand-rereview.test.mjs`: fix `:600` to pass the test's scratch repo `wt` (instead of `process.cwd()` which fails in non-git `deliver-check` snapshots) and fix `:636-649` to assert actual `Where: here` refusal as the test title claims.
- 12.9 `tests/govkit-slow/loop-hand.test.mjs`: add end-to-end production wiring tests for `settleThroughHand` -> `loopOutside`, `executionPolicy.file` -> `acceptedExtraFiles` -> `fileLoopEvidence` -> `authorizedPaths`, conservative `verifiedPaths` in `executionPolicy.proof`, and production `resumePausedScopeMiss`.
- 12.10 `tests/govkit-slow/action-corrections.test.mjs`: add tests proving `delivery corrected` rejects mutations to `# Intent`, protected `plan.meaning`, and `## Execution exceptions` even when `## Tasks` is append-only.
- 12.11 `tests/govkit-slow/deliver.test.mjs`: add test proving `action.mjs` invokes `refreshStaleProofs` after planner-side `Where: here` edits.
Proof: `node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop.test.mjs tests/govkit/code-boundaries.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/loop-hand.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/deliver.test.mjs` — all pass
Where: a worker
Profile: strong-executor: grouped remediation of all 7 delivery-review findings (18.1–18.7) across loop, action, plan-state, and affected fast/slow tests

### 13. Finish remaining Task 12 wiring (`refreshStaleProofs`, `resumePausedScopeMiss`) and regression tests
Realizes: Worker tasks run through a serial, code-owned execution loop; A correction goes only as far back as it must
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/deliver.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action-core.mjs`
Verify: command
Actions: none
- 13.1 `govkit/bin/lib/action.mjs`: invoke `refreshStaleProofs` before `execute: delivered` / `evidence-stale` verification when planner-side `Where: here` edits touched shared files after loop exit (keeping `action.mjs` thin).
- 13.2 `govkit/bin/lib/loop.mjs`: call `resumePausedScopeMiss` in production `loop start` / `loop run` when resuming a paused `write-scope-miss` run.
- 13.3 `tests/govkit-slow/hand-rereview.test.mjs`: update lines 636–649 to assert actual `Where: here` refusal as the test title claims.
- 13.4 `tests/govkit-slow/loop-hand.test.mjs`: add end-to-end production wiring tests for `settleThroughHand` -> `loopOutside`, `executionPolicy.file` -> `acceptedExtraFiles` -> `fileLoopEvidence` -> `authorizedPaths`, conservative `verifiedPaths` in `executionPolicy.proof`, and production `resumePausedScopeMiss`.
- 13.5 `tests/govkit-slow/action-corrections.test.mjs`: add tests proving `delivery corrected` rejects mutations to `# Intent`, protected `plan.meaning`, and `## Execution exceptions` even when `## Tasks` is append-only.
- 13.6 `tests/govkit-slow/deliver.test.mjs`: add test proving `action.mjs` invokes `refreshStaleProofs` after planner-side `Where: here` edits.
Proof: `node --test tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/loop-hand.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit/code-boundaries.test.mjs` — all pass
Where: a worker
Profile: strong-executor: focused completion of remaining 2 production wiring calls and 4 slow-lane regression test blocks

### 14. Fix delivery re-review findings (32.1–32.3): `delivery-results` regressions, production loop wiring, and real runtime tests
Realizes: Worker tasks run through a serial, code-owned execution loop; A correction goes only as far back as it must
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action-core.mjs`, `tests/govkit/delivery-results.test.mjs`
Verify: command
Actions: none
- 14.1 `govkit/bin/lib/action.mjs`: at `:1380-1384`, restrict `refreshStaleProofs` to earlier completed tasks only (exclude the `Where: here` task's own drafted evidence); at `:200-201`, pass `{resumeScopeMiss}` into `runLoop(loop, ...)` so `resumePausedScopeMiss` is reachable in production.
- 14.2 `govkit/bin/lib/deliver.mjs`: at `:102,430-455`, pass the full `task.proof` line to `commandsFor` inside `worktreeProof`/`refreshStaleProofs` instead of wrapping `assignment.proof.command` in bare backticks, so `exits N` is honored and quoted non-command prose (like `touch ${marker}`) is never executed.
- 14.3 `govkit/bin/lib/loop.mjs`: at `:196-199`, accept the 4th `extra` arg in `executionPolicy.file(loop, rec, got, extra)` and pass `extra?.acceptedExtraFiles ?? at?.acceptedExtraFiles` to `fileLoopEvidence`; at `:373-380`, return `{...res, lines: ...}` cleanly when `resumeScopeMiss` runs; and at `:165-168`, tighten `executionPolicy.proof` so `verifiedPaths`/`coveredPaths` only includes `node --test` files observed actually executing with passing, non-skipped tests in the runner output (never inert arguments or skipped tests).
- 14.4 `tests/govkit-slow/deliver.test.mjs`: replace the source-text regex grep at `:858-862` with a real runtime test exercising `refreshStaleProofs` / `route execute delivered` after a planner-side `Where: here` edit (no regex grepping of source files).
- 14.5 `tests/govkit-slow/hand-rereview.test.mjs`: update `:637-652` to actually assert `Where: here` refusal (not `pkt3.numbers` equals `[3]`).
- 14.6 `tests/govkit-slow/action-corrections.test.mjs`: replace `:1051-1070` with real `delivery corrected` / `checkReviewedPlan` / `appendOnlyDiff` tests rejecting mutations to `# Intent`, protected `plan.meaning`, and `## Execution exceptions`.
- 14.7 `tests/govkit-slow/loop-hand.test.mjs`: replace `:714-745` with real production wiring tests (no mocked `policy` or `host`) covering `settleThroughHand` -> `loopOutside`, `executionPolicy.file` -> `acceptedExtraFiles` -> `fileLoopEvidence` -> `authorizedPaths`, `executionPolicy.proof` -> conservative `verifiedPaths`, and production `resumePausedScopeMiss`.
Proof: `node --test tests/govkit/delivery-results.test.mjs tests/govkit/code-boundaries.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/loop-hand.test.mjs` — all pass
Where: a worker
Profile: strong-executor: exact line-level production wiring fixes and real runtime tests for delivery re-review findings 32.1–32.3

### 15. Tighten `executionPolicy.proof` single-file `node --test` verification and implement the 3 remaining runtime tests (36.1–36.2)
Realizes: Worker tasks run through a serial, code-owned execution loop; A correction goes only as far back as it must
Write: `govkit/bin/lib/loop.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/loop-core.mjs`
Verify: command
Actions: none
- 15.1 `govkit/bin/lib/loop.mjs`: at `:165-172`, replace whitespace splitting of `command` with strict single-command parsing: only populate `verifiedPaths`/`coveredPaths` when `command.trim()` has NO shell chaining/metacharacters (`&&`, `||`, `;`, `|`, `$(`, backticks, newlines, redirections), invokes `node --test` with ONLY optional `--...` flags and **exactly one** `.test.(c|m)?js` positional argument, and the passing runner output confirms `passedCount > 0` and zero skipped/failed/cancelled/todo tests; for any compound command (e.g. `&& echo foo.test.mjs`), inert argument, or multi-file run, return `[]` so unknown coverage conservatively pauses for planner review.
- 15.2 `tests/govkit-slow/hand-rereview.test.mjs`: rewrite `:637-652` to actually invoke `buildPacket`/`hand` on an in-context `Where: here` remediation task and assert `planner-only` refusal (`hand-core.mjs:158-159,270`) rather than asserting `pkt3.numbers` equals `[3]`.
- 15.3 `tests/govkit-slow/action-corrections.test.mjs`: rewrite `:1052-1072` to directly exercise `appendOnlyDiff` and `checkReviewedPlan(..., {forDeliveryCorrected: true})` / `delivery corrected` rejecting mutations to `# Intent`, protected `plan.meaning`, and `## Execution exceptions` even when `## Tasks` is append-only (not just `verifyApprovalHashes`).
- 15.4 `tests/govkit-slow/loop-hand.test.mjs`: rewrite `:714-746` to directly invoke production `settleThroughHand` (asserting `loopOutside` is forwarded), production `executionPolicy.file` (asserting the 4th `{acceptedExtraFiles}` argument reaches `fileLoopEvidence` and `authorizedPaths`), and production `executionPolicy.proof` (asserting a single plain `node --test <file>` populates `verifiedPaths`, while `&& echo foo.test.mjs`, multi-file runs, and skipped tests return `[]`), without mocking `policy` or `host`.
Proof: `node --test tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/loop-hand.test.mjs tests/govkit/code-boundaries.test.mjs` — all pass
Where: a worker
Profile: strong-executor: 4 focused edits for single-file proof parsing and the 3 remaining real runtime test blocks

# Delivery

## Diff summary
- `- govkit/bin/lib/action-core.mjs: +76 -6`
- `- govkit/bin/lib/action.mjs: +57 -18`
- `- govkit/bin/lib/deliver-core.mjs: +50 -0`
- `- govkit/bin/lib/deliver.mjs: +83 -8`
- `- govkit/bin/lib/finding-core.mjs: +17 -9`
- `- govkit/bin/lib/hand-core.mjs: +40 -3`
- `- govkit/bin/lib/hand.mjs: +60 -22`
- `- govkit/bin/lib/loop-core.mjs: +97 -11`
- `- govkit/bin/lib/loop.mjs: +141 -9`
- `- govkit/bin/lib/plan-state.mjs: +37 -25`
- `- govkit/bin/lib/plan.mjs: +9 -4`
- `- govkit/bin/lib/section-hash.mjs: +25 -1`
- `- govkit/rules/findings.md: +1 -1`
- `- govkit/text-limits.txt: +5 -5`
- `- tests/govkit-slow/action-corrections.test.mjs: +125 -19`
- `- tests/govkit-slow/deliver.test.mjs: +113 -2`
- `- tests/govkit-slow/delivery-gates.test.mjs: +19 -15`
- `- tests/govkit-slow/hand-rereview.test.mjs: +157 -12`
- `- tests/govkit-slow/hand-return.test.mjs: +33 -1`
- `- tests/govkit-slow/loop-hand.test.mjs: +228 -4`
- `- tests/govkit/check-route.test.mjs: +25 -2`
- `- tests/govkit/loop-cli.test.mjs: +8 -2`
- `- tests/govkit/loop-integration.test.mjs: +24 -1`
- `- tests/govkit/loop.test.mjs: +201 -4`
- `- tests/govkit/plan.test.mjs: +12 -0`
- `- tests/govkit/section-hash.test.mjs: +19 -0`

## What the agent proved
- task 1: done — task 1: protected plan meaning projection and legacy hash
- task 2: done — Wired snapshot-bound legacy plan.meaning hash verification, single-owner metadata exclusion in changedParts, and snapshotCheckKind helper; added tests for metadata-only edits, legacy digest fail-closed checks, and corrected flow.
- task 3: done — Verified execution 2-round counter reset on task completion and phase advance in finding-core.mjs with all 89 proof tests passing.
- task 4: done — Preserved passing route on code-verified loop task evidence during mixed execute blocked stops and fixed the new end-to-end test in loop-hand.test.mjs.
- task 5: done — Stop unverifiable returns and retain retry attribution across recovery.
- task 6: done — Implemented declared non-protected write-list extensions, pre-filing full-diff check, and non-destructive pause for loop hands.
- task 7: done — Wired pinned paused-return acceptance, loop-boundary extension persistence, delivery-review surfacing, and fixed usable baseline in loop-hand.test.mjs realHost; all 26 tests pass.
- task 8: done — Keep completed tasks immutable across shared Write edits and appended tasks, refresh stale command proofs in code, and fix the Task 8 slow-test fixtures so all 67 tests pass.
- task 9: done — Staged grouped remediation helpers in deliver-core/deliver and added regression tests in hand-rereview.test.mjs
- task 10: done — Switched `delivery corrected` and mixed `corrected` to append-only grouped remediation via `--disposition` and durable `standingPlan`, and migrated affected slow test fixtures.
- task 11: done — Rewrote the Delivery bullet in govkit/rules/findings.md and lowered govkit/text-limits.txt with zero raises.
- task 12: done — Fixed delivery-review findings across plan-state, action-core, action, loop-core, loop, loop-cli.test, and hand-rereview.test; all 206 tests in the pinned command pass.
- task 12: done — Verified delivery-review findings 18.1–18.7 already resolved in working tree and wired refreshCompletedProofs before loop finished state with regression test
- task 2: done — Verified snapshot-bound legacy plan.meaning compatibility, single-owner metadata exclusion, and fail-closed digest-only checks; all 64 tests pass
- task 3: done — Verified Task 3 (`roundsSince` per-task and phase-advance execution counter resets) is already implemented on the branch and all 89 proof tests pass.
- task 4: done — Verified Task 4 passing route preservation for code-verified loop task evidence on mixed blocked stops
- task 5: done — Verified Task 5 recovery/no-baseline hard stop, ownedPaths baseline precedence, and integration regression coverage; all 54 loop tests pass.
- task 6: done — Verified Task 6 implementation and proof tests (111/111 pass) for declared non-protected write-list extensions, pre-filing full-diff check, and non-destructive pause.
- task 7: done — Task 7 verified against current worktree; all 26 tests in loop-hand.test.mjs pass
- task 8: done — verified Task 8 implementation already present on HEAD; all 67 tests in deliver.test.mjs and delivery-gates.test.mjs pass
- task 9: done — Verified grouped remediation packet assembly, repair-freshness readers, and regression coverage are already in place and passing
- task 10: done — Verified Task 10 grouped remediation implementation and ran pinned slow test suite (131/131 pass).
- task 13: done — Fixed task 3 Where: here syntax in hand-rereview.test.mjs and verified all 139 tests in the pinned proof command pass.
- task 12: done — Verified all Task 12 delivery-review fixes (12.1–12.11) are present and the pinned test suite passes (210/210).
- task 14: done — Fixed delivery-results regressions, production loop wiring for acceptedExtraFiles/resumeScopeMiss/conservative verifiedPaths, and replaced weak test assertions.
- task 2: done — Verified snapshot-bound legacy plan.meaning compatibility, single-owner metadata exclusions, fail-closed legacy check handling, and all 65 tests pass
- task 3: done — Verified Task 3 implementation and proof tests pass (90/90)
- task 4: done — Task 4 already implemented and verified passing in loop-hand.test.mjs
- task 7: done — Verified Task 7 wiring and tests in loop.mjs, action.mjs, finding-core.mjs, and loop-hand.test.mjs are already in place and passing (27/27)
- task 8: done — Task 8 implementation and tests verified already present and passing (68/68)
- task 9: done — Verified grouped remediation packet assembly, repair-freshness readers, and regression tests; all 63 tests pass.
- task 10: done — Verified task 10 grouped remediation implementation and all 133 affected slow tests pass.
- task 13: done — Verified Task 13 wiring (13.1/13.2 already in place) and updated hand-rereview.test.mjs to assert actual planner-only Where: here refusal (13.3); all 139 pinned tests pass.
- task 15: done — Tightened executionPolicy.proof single-file node --test parsing in loop.mjs and replaced the three remaining runtime tests in hand-rereview, action-corrections, and loop-hand test suites.
- task 15: done — Verified Task 15 single-file node --test proof parsing and the three remaining runtime tests; all 96 tests pass
- delivery check: passed

## Human acceptance
1. loop-correctness-and-recovery · Worker tasks run through a serial, code-owned execution loop · Dispatching a worker task (): no row in the plan
2. loop-correctness-and-recovery · Worker tasks run through a serial, code-owned execution loop · Verifying a worker task return (): no row in the plan
3. loop-correctness-and-recovery · Worker tasks run through a serial, code-owned execution loop · Completed tasks stay immutable and stale proofs refresh in code (proof): A multi-task run where a later task or final `Where: here` edit touches a shared file or appends new tasks refreshes stale `command` proofs directly in code (for both committed and same-run draft passes, without duplicating valid runs) rather than re-spawning workers, and stops with a failure/finding if a refreshed proof fails
4. loop-correctness-and-recovery · Worker tasks run through a serial, code-owned execution loop · Recoverable non-protected write-list miss and retry continuity (proof): Declared non-protected outside-`Write` edits that do not overlap remaining tasks' `Write:`/`Read:` and are verified by `Proof:` pass without pausing and appear in one consolidated list for planner review at loop end (and delivery review); uncovered, overlapping, or undeclared non-protected misses leave work intact and pause before accepting so the planner can review and accept without re-running the worker (no plan review or blocked round); protected, mixed, `Write: none`, unsafe, and uncertain edits hard-stop; and passing retries carry verified edits into the next task
5. loop-correctness-and-recovery · Worker tasks run through a serial, code-owned execution loop · Profile-bounded cold retries and escalation (proof): A failed attempt on a judgment/tier profile (`low.planner` through `high.reviewer`) returns straight to the planner with zero automatic retries, and timeouts or repeated identical failures also stop immediately
6. loop-correctness-and-recovery · Worker tasks run through a serial, code-owned execution loop · Yielding to the planner (): no row in the plan
7. loop-correctness-and-recovery · A correction goes only as far back as it must · A finding is written (): no row in the plan
8. loop-correctness-and-recovery · A correction goes only as far back as it must · A correction within the meaning (): no row in the plan
9. loop-correctness-and-recovery · A correction goes only as far back as it must · A correction that changed the meaning (): no row in the plan
10. loop-correctness-and-recovery · A correction goes only as far back as it must · A delivery-only finding (): no row in the plan
11. loop-correctness-and-recovery · A correction goes only as far back as it must · Grouped remediation task for delivery findings (proof): Multiple delivery-review findings map via `--disposition` to one newly appended remediation task with per-finding traceability and durable `standingPlan` baseline, routing via `delivery corrected` without reopening completed tasks or triggering a plan review
12. loop-correctness-and-recovery · A correction goes only as far back as it must · A finding that changes the meaning (): no row in the plan
13. loop-correctness-and-recovery · A correction goes only as far back as it must · Related symptoms appear (): no row in the plan
14. loop-correctness-and-recovery · A correction goes only as far back as it must · No implementation remains (): no row in the plan
15. loop-correctness-and-recovery · After two rounds of findings the owner is asked · A third round (proof): Two consecutive rounds on the same task during execution or in the same active review cycle stop on the third attempt for the owner, while resolved tasks do not carry over
16. loop-correctness-and-recovery · After two rounds of findings the owner is asked · Every unsupervised retry counts (): no row in the plan
17. loop-correctness-and-recovery · After two rounds of findings the owner is asked · Execution round count resets on task completion or phase advance (proof): Blocking once on Task 1 and succeeding resets the execution counter going into Task 2 (and on phase advance to review), and passing task evidence committed alongside a later task's block retains its passing outcome
18. loop-correctness-and-recovery · After two rounds of findings the owner is asked · The owner answers (): no row in the plan
19. loop-correctness-and-recovery · After two rounds of findings the owner is asked · Owner words recorded for another reason (): no row in the plan
20. loop-correctness-and-recovery · After two rounds of findings the owner is asked · No separate counter (): no row in the plan
21. loop-correctness-and-recovery · After two rounds of findings the owner is asked · Consecutive execution retries (proof): Successive distinct retry blocks on the same task count once per retry cycle toward the stop, and duplicate reports of one attempt do not count twice
22. loop-correctness-and-recovery · After two rounds of findings the owner is asked · Progress survives an answer (): no row in the plan

## Follow-ups raised
- none

## What acceptance does
- Merge change/loop-correctness-and-recovery into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.
