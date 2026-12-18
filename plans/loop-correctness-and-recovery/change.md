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
- Keeps completed, verified tasks immutable: later edits to shared files or appended tasks no longer re-spawn worker sessions for completed tasks; stale `command` proofs are re-run directly in code, and a failing refresh stops cleanly to raise a new fix task rather than silently reopening the original task.
- Replaces delivery-review task reopening with one new grouped remediation task appended to `## Tasks` (with per-finding `--fix` traceability and independent proof), routing via `delivery corrected` without triggering a plan review or owner stop.
- Resets the execution 2-round owner-stop counter whenever a task completes and moves to the next task or when the change advances to a review phase, and prevents already-passing loop task evidence from being stamped `route: blocked` when a later task stops the loop.
- Makes non-protected, safe `Write`-list misses in the execution loop recoverable (reverting stray out-of-scope edits for a bounded retry or returning to the planner for a non-protected `Write:` update without a plan review or owner-stop round), carries verified in-bound edits across retries into the next task's authorized paths, and excludes non-protected plan metadata (`Parts affected`, `Kit text proof`, `Research relied on`) from the protected `plan.meaning` hash with snapshot-bound compatibility.
- Leaves session/terminal cleanup, detached loop logging, and lean worker packets to `loop-hygiene-and-lean-packets`, and preserves all protected-surface walls, `Write: none` enforcement, independent proof checks, and owner-authority stops.

## Decisions

### Separate immutable task completion from in-code proof refresh
- **Choice:** Keep tasks with committed `done` evidence and unchanged terms immutable (never re-queued as worker tasks); when a later task edits a shared file, run the completed task's pinned `Proof:` command directly in code (`worktreeProof` / independent runner) to refresh evidence, and raise a new failure/finding if the refreshed proof fails.
- **Why:** Re-spawning full LLM workers for already-completed tasks wastes tokens and multiplies sessions, while skipping proof refresh would allow stale evidence to pass.
- **Rejected:** Treating historical completion as permanently fresh without re-running proofs (violates independent current proof) or reopening completed tasks on every shared-file edit (the defect being fixed).

### One grouped remediation task for post-delivery-review findings
- **Choice:** Append one new remediation task to `## Tasks` per delivery-review round and map all `corrected` delivery findings for that round to it via `--fix <finding>=<new-task>` trailers (keeping `accepted` findings on `review`), allowing `delivery corrected` without a plan review when `# Intent` and protected `plan.meaning` are unchanged and existing completed tasks are untouched.
- **Why:** Preserves immutable history of completed tasks, retains 1-to-1 per-finding disposition and traceability, and avoids fragmenting small surgical fixes across multiple cold worker sessions.
- **Rejected:** Reopening multiple completed original tasks (the defect being fixed) or dropping per-finding disposition trailers (loses traceability and `accepted` review-only guards).

### Per-task and per-phase execution counter reset with non-blocked passing evidence
- **Choice:** Record a code-verified passing route/outcome on loop-filed passing task entries that `action.mjs` preserves (instead of overwriting with `route: blocked` on a mixed loop stop), and reset `byCycle.execution` in `finding-core.mjs` when a task completes with passing evidence or when the change advances to a review phase, while keeping `plan-review` and `delivery-review` counters independent and counting consecutive retries on the same task.
- **Why:** Prevents unrelated single blocks on different tasks from tripping the 2-round owner stop and prevents passing tasks from being miscounted as blocked rounds, while preserving the 2-round stop on genuinely stuck tasks and review cycles.
- **Rejected:** Resetting on every evidence entry (would lose duplicate/consecutive-retry counting on the same task) or trusting worker-authored route fields (would weaken provenance).

### Two-layer recovery for non-protected Write-list misses and initial-baseline retry continuity
- **Choice:** Surface structured outside-`Write` diffs from loop hands to `loop-core.mjs`/`loop.mjs` (keeping ordinary non-loop hands fail-closed), classify every outside-`Write` path against trusted `gates-core.mjs` + `govkit/config/gates.yaml`, keep protected/owner-only/`Write: none`/unsafe edits as hard stops, and for purely non-protected safe misses revert only the stray file(s) to the pre-attempt snapshot for a bounded cold retry or return cleanly to the planner for a non-protected `Write:` update without a plan review or owner-stop round. Separately preserve the task's attempt-1 pre-launch baseline so passing retries (including empty-delta retries) carry all verified in-bound `Write` edits into subsequent tasks and resumed runs.
- **Why:** Both `hand-return` (`pinnedProblem`) and `loop-core` (`writeBoundary`) currently hard-stop before classification, and attempt-local snapshots drop earlier retry edits on empty-delta passes.
- **Rejected:** Relaxing only `loop-core.mjs` (blocked earlier by `hand.mjs` `pinnedProblem`), silently accepting out-of-scope edits (weakens pinned `Write` authority), or loosening unrelated-dirt checks.

### Fence-aware metadata denylist and snapshot-bound compatibility for `plan.meaning`
- **Choice:** Keep `parseChangeSections` returning full `plan.meaning` for existing readers, compute the `plan.meaning` digest from a new fence-aware `protectedPlanMeaning` projection that excludes ONLY `## Parts affected`, `## Kit text proof`, and `## Research relied on` (keeping `# Plan` preamble, all protected sections, and any unknown `##` heading inside protected meaning), and add `hashLegacyPlanMeaning` for snapshot-bound verification of previously stored approval/`--check`/`yesFor` hashes (verifying the old digest against the recorded snapshot, then comparing `protectedPlanMeaning` of snapshot vs current text; failing closed if no snapshot is available).
- **Why:** Aligns section hashing with `planning` R9 without allowing unknown headings to hide protected content or breaking already-approved changes.
- **Rejected:** Whitelisting only a subset of headings (risks silently excluding `# Plan` preamble or custom headings) or accepting old hashes against untrusted current text without a recorded snapshot.

## Simpler alternatives considered
- Fixing only `pendingTaskList` in `deliver.mjs` without independent in-code proof refresh: rejected because stale proofs on shared files could pass delivery review unverified, violating independent current proof.
- Dropping `plan.meaning` compatibility and requiring every open plan to re-approve: rejected because snapshot-bound `hashLegacyPlanMeaning` mirrors the existing `hashLegacyIntent` pattern with minimal code and avoids disrupting active changes.
- Relaxing `writeBoundary` in `loop-core.mjs` alone: rejected because `hand.mjs` `pinnedProblem` rejects outside-`Write` diffs before `loop-core.mjs` even receives the return.

## Risks and assumptions
- Assumes: `govkit/config/gates.yaml` trusted protected-surface prefixes cover all protected paths (checked: `gates-core.mjs:39-41,128,138-146` and `govkit/config/gates.yaml:1-13` read in research `#404`).
- Assumes: Historical ledgers with already-pinned reopened-task trailers remain readable while new delivery-review rounds enforce grouped remediation tasks (checked: `deliver.mjs:127-242` and `action-core.mjs:324-352` mapped in research `#403`).
- Risk: Growing `govkit/bin/lib/action.mjs` (currently 2029 LOC vs 1788 diagnostic limit) → keep all new pure policy/state logic in `action-core.mjs`, `deliver-core.mjs`, `finding-core.mjs`, `section-hash.mjs`, and `loop-core.mjs`, leaving only thin I/O wiring in `action.mjs`, and verify `tests/govkit/code-boundaries.test.mjs`.
- Risk: Changing `plan.meaning` hash could invalidate pending `--check` or stored approvals on active plans → snapshot-bound `hashLegacyPlanMeaning` verifies old digests against the recorded snapshot and fails closed if missing.
- Risk: Reverting stray out-of-scope files could clobber unrelated work if baseline attribution is wrong → revert strictly to the pre-attempt snapshot only for paths outside `Write` that changed during that attempt, never touching pre-existing dirt or in-bound `Write` files, and fail closed on missing/unreadable baselines.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| loop-correctness-and-recovery | Worker tasks run through a serial, code-owned execution loop | Completed tasks stay immutable and stale proofs refresh in code | A multi-task run where a later task edits a shared file or appends new tasks refreshes stale `command` proofs directly in code without re-spawning worker sessions for completed tasks, and stops with a failure/finding if a refreshed proof fails | proof |
| loop-correctness-and-recovery | Worker tasks run through a serial, code-owned execution loop | Recoverable non-protected write-list miss and retry continuity | A non-protected outside-`Write` edit in the loop reverts cleanly for a bounded retry or returns to the planner for a `Write:` update without a plan review or owner-stop round, protected/`Write: none` edits still hard-stop, and passing retry edits remain authorized for the next task | proof |
| loop-correctness-and-recovery | Worker tasks run through a serial, code-owned execution loop | Profile-bounded cold retries and escalation | `capabilities/execution.md` R7 names current judgment/tier profiles (`low.planner` through `high.reviewer`) instead of retired profile names and preserves zero-retry stops for them | proof |
| loop-correctness-and-recovery | A correction goes only as far back as it must | Grouped remediation task for delivery findings | Multiple delivery-review findings map to one newly appended remediation task with per-finding `--fix` traceability and independent proof, routing via `delivery corrected` without reopening completed tasks or triggering a plan review | proof |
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
- `govkit/bin/lib/section-hash.mjs`: add fence-aware `protectedPlanMeaning` excluding `Parts affected`, `Kit text proof`, and `Research relied on`, plus `hashLegacyPlanMeaning` · used by: `plan-state.mjs`, `action-core.mjs`, `action.mjs`, `deliver-core.mjs`
- `govkit/bin/lib/plan-state.mjs`: add snapshot-bound legacy `plan.meaning` hash verification in approval checks · used by: `action.mjs`, `advance.mjs`, `inputs.mjs`
- `govkit/bin/lib/plan.mjs`: align `approvedOf` metadata exclusions with `protectedPlanMeaning` · used by: `action.mjs`, `deliver.mjs`, `loop.mjs`
- `govkit/bin/lib/finding-core.mjs`: reset `byCycle.execution` on task completion or phase advance while keeping per-task consecutive retry counting, deduplication, and independent review counters · used by: `action.mjs`, `ledger-state.mjs`, `finding.mjs`, `inputs.mjs`
- `govkit/bin/lib/hand-core.mjs`: allow loop hands to report structured outside-`Write` diffs for classification and permit same-terms retry after clean stray-file revert, while keeping ordinary hands and unsafe targets fail-closed; carry grouped finding lines in remediation packets · used by: `hand.mjs`, `loop.mjs`
- `govkit/bin/lib/hand.mjs`: mark code-verified passing loop task entries with a non-blocked passing outcome/route in `fileLoopEvidence`; pass structured loop scope diffs and grouped remediation finding lines · used by: `loop.mjs`, `action.mjs`
- `govkit/bin/lib/loop-core.mjs`: classify outside-`Write` paths via trusted protected-surface policy, revert safe non-protected stray edits for bounded retry or recoverable planner yield, and preserve attempt-1 baseline for retry edit continuity across tasks and restarts · used by: `loop.mjs`
- `govkit/bin/lib/loop.mjs`: wire trusted protected-surface classification, stray-file revert, in-code stale proof refresh, and grouped remediation dispatch · used by: `govkit.mjs`, `action.mjs`
- `govkit/bin/lib/deliver-core.mjs`: decouple immutable completed tasks from proof freshness, and track grouped remediation task repair state · used by: `deliver.mjs`, `action.mjs`
- `govkit/bin/lib/deliver.mjs`: keep unchanged completed tasks immutable when later tasks edit shared files or append tasks, refresh stale `command` proofs directly in code, forward candidate tree in `pendingTaskList`, and resolve grouped remediation tasks instead of reopening completed tasks · used by: `action.mjs`, `loop.mjs`, `advance.mjs`
- `govkit/bin/lib/action-core.mjs`: align `changedParts` metadata exclusions, validate grouped remediation `--fix` dispositions mapping findings to a new remediation task, and support snapshot-bound legacy meaning checks · used by: `action.mjs`
- `govkit/bin/lib/action.mjs`: thin wiring for non-blocked passing loop evidence stamping, snapshot-bound meaning checks, refreshed-proof `evidence-stale` acceptance, and `delivery corrected` with an appended grouped remediation task · used by: `govkit.mjs`, `advance.mjs`
- `govkit/rules/findings.md`: replace Delivery bullet with grouped-fix-task wording (17 bytes shorter) · used by: rendered action cards
- `govkit/text-limits.txt`: lower byte limits for `govkit/rules/findings.md` and affected rendered cards via `node govkit/bin/text-limits.mjs --lower` · used by: `text-limits.mjs` check
- `tests/govkit/section-hash.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`: fast and affected slow regression tests for every changed behaviour · used by: task proofs and `deliver-check`
- Note: `capabilities/execution.md` and `capabilities/review.md` are protected capability specs updated automatically by completion from the approved item `loop-correctness-and-recovery`, not edited by tasks.
- Evidence read: research `#399`, `#403`, `#404`, `#405`, all 9 taken-up follow-ups, `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/finding-core.mjs:1-70`, `govkit/cards/execute.md`, `govkit/rules/findings.md`, `govkit/docs/placement.md:60-100`, `govkit hotspots`, `govkit standard code-design`, and `govkit standard testing`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Section hashing | `section-hash.mjs`, `plan-state.mjs`, `plan.mjs`, `action-core.mjs`, `action.mjs` | Fence-aware `protectedPlanMeaning` excludes `Parts affected`, `Kit text proof`, `Research relied on`; `hashLegacyPlanMeaning` supports snapshot-bound compatibility |
| Execution rounds & evidence route | `finding-core.mjs`, `hand.mjs`, `action.mjs` | Verified passing loop entries keep passing route on mixed `blocked` stop; `roundsSince` resets `execution` on task completion or phase advance |
| Write-list recovery & retry continuity | `hand-core.mjs`, `hand.mjs`, `loop-core.mjs`, `loop.mjs` | Trusted protected-surface check; revert & retry or recoverable planner yield for safe non-protected misses; attempt-1 baseline persisted for passing retries |
| Immutable tasks & stale proof refresh | `deliver-core.mjs`, `deliver.mjs`, `loop.mjs`, `action.mjs` | Completed tasks stay immutable; stale `command` proofs refresh directly in code without spawning workers; failing refresh stops for a new fix task |
| Grouped remediation | `action-core.mjs`, `action.mjs`, `deliver-core.mjs`, `deliver.mjs`, `hand-core.mjs`, `hand.mjs`, `loop.mjs` | `delivery corrected` accepts one appended remediation task with `--fix` per-finding traceability instead of reopening completed original tasks |
| Kit text & limits | `govkit/rules/findings.md`, `govkit/text-limits.txt` | Shorten Delivery rule bullet for grouped fix task and lower text limits (`capabilities/*.md` are updated by completion from the approved item) |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/findings.md` | remove | - **Delivery:** under unchanged tasks, name those needing implementation; reserve review for evidence or a decision. | shared rule `findings` | Old wording required naming existing unchanged tasks to reopen for delivery fixes |
| `govkit/rules/findings.md` | add | - **Delivery:** add one grouped fix task for code fixes; reserve review for evidence or a decision. | shared rule `findings` | Matches grouped remediation task requirement while cutting 17 bytes |

## Research relied on
- `#399`: Separated correctness/recovery scope from hygiene/packet scope and mapped governing capability requirements and code seams.
- `#403`: Mapped exact `deliver.mjs`/`deliver-core.mjs`/`action.mjs`/`action-core.mjs` seams for immutable completion, in-code proof refresh, `evidence-stale`, and grouped post-review remediation, plus affected slow-lane test pins.
- `#404`: Mapped `finding-core.mjs` `roundsSince`, `hand.mjs`/`action.mjs` pending-entry route stamping, two-layer `hand-core.mjs`/`loop-core.mjs` write-boundary enforcement, retry baseline attribution, and `gates-core.mjs` protected-surface classification.
- `#405`: Mapped `section-hash.mjs` and all `plan.meaning` consumers, snapshot-bound hash compatibility risk, capability/kit-text byte headroom, and `code-boundaries.test.mjs` structural limits.

## Tasks

### Tests
- Metadata-only edits (`Parts affected`, `Kit text proof`, `Research relied on`) leave `plan.meaning` unchanged while protected sections, `# Plan` preamble, and unknown headings still change it, and `approvedOf` aligns with those exclusions · regression would trigger extra plan reviews or weaken approval protection · in-memory unit tests in `tests/govkit/section-hash.test.mjs` and `tests/govkit/plan.test.mjs` · Task 1
- Legacy v1 `plan.meaning` approvals and `--check`/`yesFor` records verify against recorded snapshots and fail closed when snapshots are missing or tampered, while metadata-only edits preserve `--check` and route `corrected` without an extra plan review · regression would break active plans or weaken approval protection · `tests/govkit/check-route.test.mjs` and `tests/govkit-slow/action-corrections.test.mjs` · Task 2
- Execution 2-round counter resets on task completion or phase advance, counts consecutive distinct retries on the same task, deduplicates identical attempts, and keeps review counters independent · regression would falsely trip owner stops or lose genuine 3rd-round stops · `tests/govkit/loop-cli.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, and `tests/govkit-slow/delivery-gates.test.mjs` · Task 3
- Code-verified passing loop task evidence retains its passing route and is not stamped `route: blocked` when a later task in the same loop run blocks · regression would miscount passing tasks as blocked rounds · `tests/govkit-slow/loop-hand.test.mjs` · Task 4
- Passing retries (including empty-delta retries) carry verified attempt-1 in-bound `Write` edits into subsequent tasks and resumed runs without loosening unrelated-dirt checks or failing open on missing baselines · regression would falsely block subsequent tasks on earlier retry edits · `tests/govkit/loop.test.mjs` and `tests/govkit/loop-integration.test.mjs` · Task 5
- Non-protected outside-`Write` edits in the loop revert cleanly for a bounded retry or yield recoverably without plan review or owner-stop round, while protected, `Write: none`, unsafe, and ordinary non-loop hand edits still hard-stop · regression would hard-block on minor misses or weaken write boundaries · `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, and `tests/govkit-slow/loop-hand.test.mjs` · Task 6
- Completed tasks remain immutable when later tasks edit shared files or append new tasks; stale `command` proofs refresh directly in code without spawning workers; failing/unknown refreshes stop and raise a failure/finding without silently reopening completed tasks; forged/unverified evidence still fails closed · regression would re-spawn workers unnecessarily or allow stale proofs to pass · `tests/govkit-slow/deliver.test.mjs` and `tests/govkit-slow/delivery-gates.test.mjs` · Task 7
- Delivery-review findings map to one newly appended grouped remediation task via `--fix` trailers without reopening completed tasks or triggering a plan review; `accepted` findings stay review-only; `deliver-check` verifies the remediation task and refreshed proofs; historical reopened-task ledgers stay readable · regression would reopen completed tasks or lose finding traceability · `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, and `tests/govkit-slow/delivery-gates.test.mjs` · Task 8
- Ordinary and loop worker packets for a grouped remediation task carry all and only its mapped finding lines and dispatch cleanly without re-running completed original tasks · regression would drop finding context or re-dispatch completed tasks · `tests/govkit-slow/hand-rereview.test.mjs` · Task 9
- Kit-text byte limits and code-boundary structural invariants pass after updating `govkit/rules/findings.md` · regression would break text-limit or pure-module/acyclic-import checks · `node govkit/bin/text-limits.mjs` and `tests/govkit/code-boundaries.test.mjs` · Task 10

### Documentation
- `govkit/rules/findings.md` · planners and reviewers · shared rule · update Delivery settlement bullet to name one grouped fix task instead of reopening unchanged tasks · Task 10

### 1. Add fence-aware protected `plan.meaning` projection and legacy hash helper
Realizes: A correction goes only as far back as it must
Write: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/section-hash.test.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/change-artifact.mjs`, `capabilities/planning.md`
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/section-hash.mjs`: keep `parseChangeSections` returning full `plan.meaning`; add fence-aware `protectedPlanMeaning` stripping only `## Parts affected`, `## Kit text proof`, and `## Research relied on` (keeping `# Plan` preamble, all protected sections, and any unknown `##` heading inside protected meaning); hash `plan.meaning` from `protectedPlanMeaning` and export `hashLegacyPlanMeaning`.
- 1.2 `govkit/bin/lib/plan.mjs`: align `approvedOf` so `Research relied on` is excluded alongside `Parts affected` and `Kit text proof`.
- 1.3 `tests/govkit/section-hash.test.mjs`: add tests (verified red first) for metadata exclusion, fenced headings, `# Plan` preamble and unknown-section protection, and `hashLegacyPlanMeaning`.
- 1.4 `tests/govkit/plan.test.mjs`: add/update tests for `approvedOf` metadata exclusion alignment including `Research relied on`.
Proof: `node --test tests/govkit/section-hash.test.mjs tests/govkit/plan.test.mjs tests/govkit/change-artifact.test.mjs` — all pass
Where: a worker
Profile: strong-executor: fence-aware section projection and legacy hash contract

### 2. Wire snapshot-bound legacy `plan.meaning` compatibility across approvals and route checks
Realizes: A correction goes only as far back as it must
Write: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/deliver-core.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/plan-state.mjs`: add snapshot-bound legacy `plan.meaning` hash verification in `verifyApprovalHashes` and approval baseline comparison (verify stored hash via `hashLegacyPlanMeaning` against the recorded snapshot, then compare `protectedPlanMeaning` of snapshot vs current text; fail closed if snapshot is unavailable).
- 2.2 `govkit/bin/lib/action-core.mjs`: align `changedParts` metadata exclusions with `protectedPlanMeaning` and add pure helper for snapshot-bound checked/`yesFor` meaning comparison.
- 2.3 `govkit/bin/lib/action.mjs`: wire snapshot-bound legacy meaning comparison for `--check` and `yesFor` without adding pure policy logic to `action.mjs`.
- 2.4 `tests/govkit/check-route.test.mjs`: add tests (verified red first) for metadata-only edits preserving `--check`/`yesFor` and snapshot-bound legacy check verification/fail-closed behavior.
- 2.5 `tests/govkit-slow/action-corrections.test.mjs`: add test that settling task findings while updating `Parts affected`, `Kit text proof`, or `Research relied on` routes `corrected` without triggering an extra plan review.
Proof: `node --test tests/govkit/check-route.test.mjs tests/govkit-slow/action-corrections.test.mjs` — all pass
Where: a worker
Profile: strong-executor: snapshot-bound approval and check-route compatibility across plan-state and action

### 3. Reset execution 2-round owner-stop counter on task completion or phase advance
Realizes: After two rounds of findings the owner is asked
Write: `govkit/bin/lib/finding-core.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/ledger-state.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/inputs.mjs`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/finding-core.mjs`: update `roundsSince` so `byCycle.execution` resets when a task completes with passing evidence and moves to a new task or when the change advances to a review phase (`delivered` / `delivery-review` / `plan-review`), while preserving consecutive distinct retry counting on the same task, duplicate-attempt deduplication, independent `plan-review` and `delivery-review` counters, and owner-answer reset rules.
- 3.2 `tests/govkit/loop-cli.test.mjs`: add/update tests for per-task execution round counting and reset.
- 3.3 `tests/govkit-slow/action-corrections.test.mjs`: update direct `roundsSince` tests (verified red first) for per-task reset, phase-advance reset, consecutive same-task retries, duplicate deduplication, and independent review counters.
- 3.4 `tests/govkit-slow/delivery-gates.test.mjs`: verify owner-answer and third-round stop guards remain intact with per-task/per-phase resets.
Proof: `node --test tests/govkit/loop-cli.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/delivery-gates.test.mjs` — all pass
Where: a worker
Profile: strong-executor: pure ledger-derived counter state machine in finding-core

### 4. Preserve passing route on code-verified loop evidence during mixed blocked stops
Realizes: After two rounds of findings the owner is asked
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/loop-core.mjs`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/hand.mjs`: mark code-verified passing loop task evidence in `fileLoopEvidence` with a distinct passing route/outcome marker so it is distinguishable from blocked/unverified pending entries while preserving worker provenance checks.
- 4.2 `govkit/bin/lib/action.mjs`: when stamping pending draft entries on an `execute` `blocked` route, preserve the passing route on code-verified passing loop task entries and stamp `route: blocked` only on genuinely blocked entries.
- 4.3 `tests/govkit-slow/loop-hand.test.mjs`: add end-to-end execute-route test (verified red first) where Task 1 passes and Task 2 blocks in one loop run, proving Task 1's entry retains its passing route and is not counted as blocked.
Proof: `node --test tests/govkit-slow/loop-hand.test.mjs` — all pass
Where: a worker
Profile: strong-executor: route-stamping provenance between hand loop filing and action route commit

### 5. Preserve attempt-1 baseline so passing retry edits carry into subsequent loop tasks
Realizes: Worker tasks run through a serial, code-owned execution loop
Write: `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/loop-core.mjs`: separate the task's initial pre-attempt baseline (attempt 1) from each retry's pre-attempt baseline so `ownedPaths` and `accept` attribute and persist all verified in-bound `Write` edits relative to attempt 1 even when a passing retry has an empty delta against its immediate baseline, failing closed on missing or unreadable baselines.
- 5.2 `govkit/bin/lib/loop.mjs`: persist and restore attempt-1 baseline and cumulative authorized paths across loop restarts without loosening unrelated-dirt checks.
- 5.3 `tests/govkit/loop.test.mjs`: add tests (verified red first) for failed-edit then empty-delta passing retry carrying attempt-1 edits into the next task, proof-time edits, restart continuity, and fail-closed missing baseline.
- 5.4 `tests/govkit/loop-integration.test.mjs`: extend real hand+loop integration test to verify next-task continuity after a retried task.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit/loop-integration.test.mjs` — all pass
Where: a worker
Profile: strong-executor: multi-attempt baseline attribution and restart persistence in loop-core/loop

### 6. Make non-protected Write-list misses recoverable across hand and loop layers
Realizes: Worker tasks run through a serial, code-owned execution loop
Write: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/config/gates.yaml`, `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/hand-core.mjs`: for loop hands only (preserving fail-closed `pinnedProblem` on non-loop hands, `Write: none`, unsafe targets/symlinks/gitlinks/read-write overlap, and missing baselines), return structured outside-`Write` diff paths for loop classification and allow same-terms retry after stray non-protected files are cleanly reverted to baseline.
- 6.2 `govkit/bin/lib/hand.mjs`: pass structured loop outside-`Write` diff data back to the loop runner while preserving all ordinary hand-return guards.
- 6.3 `govkit/bin/lib/loop-core.mjs`: classify outside-`Write` paths via trusted protected-surface policy (`gates-core.mjs` `protectedSurfaceTouched`); keep protected, owner-only, `Write: none`, and unsafe edits as hard stops; for safe non-protected misses, revert only the stray out-of-scope file(s) to the pre-attempt snapshot and either run a bounded cold retry naming the reverted path(s) or yield recoverably to the planner for a non-protected `Write:` update without triggering a plan review or owner-stop round.
- 6.4 `govkit/bin/lib/loop.mjs`: wire trusted protected-surface config (`govkit/config/gates.yaml`), targeted stray-file revert to pre-attempt snapshot, and recoverable scope-miss yield.
- 6.5 `tests/govkit/loop.test.mjs`: add tests (verified red first) for safe non-protected miss revert+retry, recoverable planner yield without blocked round, and hard stops on protected/`Write: none`/unsafe edits.
- 6.6 `tests/govkit-slow/hand-return.test.mjs`: verify ordinary non-loop hands still refuse outside-`Write` edits and unsafe targets while loop hands surface structured non-protected diffs.
- 6.7 `tests/govkit-slow/loop-hand.test.mjs`: verify end-to-end loop write-list miss recovery with real git snapshots.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/loop-hand.test.mjs` — all pass
Where: a worker
Profile: strong-executor: two-layer hand/loop write-boundary classification and safe revert/retry recovery

### 7. Keep completed tasks immutable and refresh stale proofs directly in code
Realizes: Worker tasks run through a serial, code-owned execution loop
Write: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/verification-inputs.mjs`, `govkit/bin/lib/proof-results.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/loop-core.mjs`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/deliver-core.mjs`: decouple immutable task completion from proof freshness so completed tasks with unchanged own terms stay completed and track whether their proof needs in-code refresh.
- 7.2 `govkit/bin/lib/deliver.mjs`: stop re-queuing unchanged completed tasks in `deliveredTasks`/`pendingTaskList` when later tasks edit shared files or append new tasks; forward `pendingTaskList` candidate plan/tree into `deliveredTasks`; add in-code stale `command` proof refresh using `worktreeProof` / independent proof execution that records refreshed independent evidence on pass and raises a clean failure/finding on fail without reopening the original task; skip worker re-dispatch for command-free (`structural`/`observation`) completed tasks.
- 7.3 `govkit/bin/lib/loop.mjs`: invoke in-code stale proof refresh before completing a loop run or yielding, stopping cleanly with a failure/finding if a refreshed proof fails instead of spawning a worker for the completed task.
- 7.4 `govkit/bin/lib/action.mjs`: align `evidence-stale` delivery checks (`:760-804`) to accept unchanged completed tasks when new tasks are appended or when stale proofs have been independently refreshed in code, while keeping forged/stale/missing proof checks fail-closed.
- 7.5 `tests/govkit-slow/deliver.test.mjs`: update/add tests (verified red first) for two serial tasks sharing `Write`/proof paths, immutable completed tasks, newly appended tasks, in-code stale proof refresh pass, failed/unknown refresh raising a failure without reopening, command-free mode, and candidate-tree forwarding.
- 7.6 `tests/govkit-slow/delivery-gates.test.mjs`: add tests for appended-task non-staleness, refreshed independent proof acceptance, and provenance forgery still failing closed.
Proof: `node --test tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` — all pass
Where: a worker
Profile: strong-executor: separates immutable completion from proof freshness across deliver-core, deliver, loop, and action delivery gates

### 8. Route post-review delivery findings to one newly appended grouped remediation task
Realizes: A correction goes only as far back as it must
Write: `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/gates-core.mjs`, `govkit/bin/govkit.mjs`
Verify: command
Actions: none
- 8.1 `govkit/bin/lib/action-core.mjs`: validate `--fix <finding>=<task>` dispositions so multiple `corrected` delivery findings can map to one newly appended grouped remediation task, `accepted` findings stay `review`-only, and new delivery-review rounds refuse reopening already-completed original tasks.
- 8.2 `govkit/bin/lib/action.mjs`: allow `delivery corrected` without a plan review when `# Intent` and protected `plan.meaning` are unchanged and `## Tasks` appends the new grouped remediation task without mutating completed original tasks; pin per-finding round trailers cleanly.
- 8.3 `govkit/bin/lib/deliver-core.mjs`: compute repair task selection and `repairFreshness` for the round's grouped remediation task (satisfying all mapped findings once the remediation task passes) while keeping historical reopened-task ledgers readable.
- 8.4 `govkit/bin/lib/deliver.mjs`: resolve `repairTasks` and `deliver-check` for the grouped remediation task alongside fresh/refreshed proofs for earlier immutable tasks without reopening original tasks.
- 8.5 `tests/govkit-slow/action-corrections.test.mjs`: add tests (verified red first) for multiple corrected delivery findings grouped to one new remediation task, `accepted` review-only, refusal to reopen completed original tasks, and mixed/partial declaration refusals.
- 8.6 `tests/govkit-slow/deliver.test.mjs`: add tests for grouped remediation task completion clearing all mapped findings while original completed tasks stay immutable.
- 8.7 `tests/govkit-slow/delivery-gates.test.mjs`: add tests for grouped remediation completeness and next-round isolation.
Proof: `node --test tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` — all pass
Where: a worker
Profile: strong-executor: grouped remediation routing, traceability trailers, and repair freshness across action and deliver

### 9. Assemble and dispatch grouped remediation packets in hand and loop
Realizes: A correction goes only as far back as it must
Write: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 9.1 `govkit/bin/lib/hand-core.mjs`: include all and only the finding lines mapped to the grouped remediation task in both ordinary and loop worker packets.
- 9.2 `govkit/bin/lib/hand.mjs`: pass the round's mapped finding lines to the grouped remediation task hand and preserve admission checks.
- 9.3 `govkit/bin/lib/loop.mjs`: dispatch the grouped remediation task through the standard serial loop with its mapped finding lines and without re-running completed original tasks.
- 9.4 `tests/govkit-slow/hand-rereview.test.mjs`: add tests (verified red first) for grouped finding lines in ordinary and loop packets, no unrelated finding lines, and planner-only `Where: here` remediation.
Proof: `node --test tests/govkit-slow/hand-rereview.test.mjs` — all pass
Where: a worker
Profile: strong-executor: grouped finding packet assembly and dispatch across hand-core, hand, and loop

### 10. Update kit-text findings rule under byte limits and verify code boundaries
Realizes: Worker tasks run through a serial, code-owned execution loop; A correction goes only as far back as it must; After two rounds of findings the owner is asked
Write: `govkit/rules/findings.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`, `govkit/cards/execute.md`
Verify: command
Actions: none
- 10.1 `govkit/rules/findings.md`: replace the `Delivery` bullet with `- **Delivery:** add one grouped fix task for code fixes; reserve review for evidence or a decision.` (17 bytes shorter).
- 10.2 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` so file and rendered byte limits match exact sizes with zero raises.
Proof: `node govkit/bin/text-limits.mjs && node --test tests/govkit/code-boundaries.test.mjs` — exits 0 with all text limits exact and all code-boundary checks passing
Where: a worker
Profile: medium.planner: exact rule wording alignment under kit-text byte limits
