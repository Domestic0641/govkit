# Intent
Items: upstream-limit-warnings

## Purpose
- kit-text, execution, review: Mechanical guards for code line counts, kit-text byte limits, and per-file test runtimes currently stay silent during planning and execution, then hard-block delivery review or completion. Shifting them to warn earlier on touched files keeps the protection against unmitigated growth without interrupting workflow at the end of a change.

## Ratings & models
Risk: middle: Relaxes late hard-stops for kit-text shrink, plan-approved kit-text raises, and slow test files while preserving hard blocks on unapproved growth, test failures, and hangs
Openness: low: Exact three guards, failure/warning modes, and post-proof execution warning behavior are settled by the item
Reach: high: Touches core govkit library modules (action, complete, deliver, deliver-core, loop, loop-core, text-size-core), new shared warning modules, code-boundaries check, and kit-text R2 + review R9
Models: planner=high.planner, plan-reviewer=high.reviewer, delivery-reviewer=high.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
- Task execution warns immediately after a passing proof when files touched by that task exceed code line limits, kit-text byte limits (over or under), or the per-file test time limit.
- Kit-text limit checks warn rather than fail when text was trimmed and limits can be lowered, while still blocking unapproved growth; planned kit-text growth already approved in the plan does not trigger a second completion stop.
- Code-surface line-limit warnings highlight newly-over touched files instead of burying them in repo-wide background noise.
- Slow test files over the per-file runtime limit warn during execution and auto-offer a follow-up at delivery review instead of bouncing the change back as a blocking finding.

## Definition of Done
- A task that touches an over-limit code file, kit-text file, or slow test file prints a non-blocking warning in its task result immediately after proof passes.
- Trimming kit text without running `--lower`, or completing a change whose kit-text growth was already approved in the plan, no longer blocks delivery review or completion.
- A slow test file surfaces a warning and offered follow-up rather than halting delivery review.

## Not included
- Removing any of the three growth guards or raising existing limits in `code-limits.txt` or `text-limits.txt`.
- Splitting existing oversized modules or test files (covered by `split-oversized-bin-modules` and `split-oversized-test-files`).

## Depends on
- none

## Capability deltas
- kit-text: change Kit text cannot grow without the owner's yes (R2) (4 scenarios)
- execution: No requirement changes: adding non-blocking post-task growth warnings on touched files fits within the existing execution loop (R7).
- review: change The delivery check shows what the tests cost (R9) (4 scenarios)

## Actions that need a yes
- none: none known at intent

## Follow-ups taken up
- none

# Plan

## Executive summary
- Extract a shared pure warning module (`limit-warnings-core.mjs`) and thin I/O adapter (`limit-warnings.mjs`) so both worker-loop and in-context (`Where: here`) passing tasks print non-blocking warnings immediately after proof passes when touched files newly cross code line limits, change kit-text byte limits (over or under), or exceed the per-file test time limit.
- Change `text-limits.mjs --check` and the real project-check assertion in `tests/govkit/text-limits.test.mjs` to warn and exit 0 when kit text shrinks (`under`), while still failing on `over`, `missing`, and `stale` entries; bind exact named `file`, `card`, and `start` limits at plan approval so plan-approved growth completes without a second completion stop while unplanned, excess, or moved-base raises still stop.
- Remove the delivery-review `slow-file` hard-stop so new or changed slow test files warn during execution and auto-offer a deduplicated follow-up at delivery review instead of blocking `passed`, while keeping functional test failures and hangs as hard blocks.
- Keep all existing limits unchanged and leave splitting oversized modules or test files to their own items (`split-oversized-bin-modules`, `split-oversized-test-files`).

## Decisions

### Dedicated warning module pair instead of growing overgrown modules
- **Choice:** Place pure code-line comparison (`parseCodeLimits`, `countLines`, `checkCodeLines`), exact named kit-text limit partitioning (`partitionLimitChanges`), proof timing filtering (`extractProofFileTimes`), and warning formatting in `new: govkit/bin/lib/limit-warnings-core.mjs` and its filesystem/git I/O shell in `new: govkit/bin/lib/limit-warnings.mjs`, keeping edits to overgrown modules (`action.mjs`, `complete.mjs`, `deliver.mjs`, `loop-core.mjs`, `loop.mjs`) to thin call sites.
- **Why:** `action.mjs`, `complete.mjs`, `deliver.mjs`, `loop-core.mjs`, and `loop.mjs` are already over their ratcheted line limits (`tests/govkit/code-limits.txt`), and `code-boundaries.test.mjs` and execution warnings need one shared owner for code-line limit comparison (`code-design` rules 1, 2, 4).
- **Rejected:** Adding the new comparison and formatting logic directly into `loop.mjs`, `deliver.mjs`, and `complete.mjs`, which would duplicate `code-boundaries.test.mjs` parsing and further grow already-overgrown modules.

### Exact named file, card, and start limit binding at plan approval
- **Choice:** Compute exact projected `file`, `card`, and `start` limits from default-branch kit text plus the plan's `Kit text proof` rows (`projectedLimits` in `text-size.mjs`), show every named raised/added/removed entry with its old (`from`) and new (`to`) sizes in `fillApproval` (`## Shown to the owner` and recorded in the approval entry), and partition actual merged limit changes in `complete.mjs` and `action.mjs` by exact entry name, matching `from` base limit, and `to <= approved.to` (only when the latest plan-ledger approval entry holds owner words and matches the current `plan.meaning` hash).
- **Why:** Satisfies `kit-text` R2 strictly: every raised limit is named with old and new sizes, an unrelated stage raised within budget or a moved base with a different `from` limit is rejected, stale or mismatched authority is rejected, and mixed covered/uncovered raises record separate owner words without weakening ordinary acceptance gates.
- **Rejected:** A pooled rendered-growth byte budget across stages, which would allow growth in one file to authorize an unrelated card or start stage without naming it.

### Keep stale kit-text entries blocking while shrinking warns
- **Choice:** Define `isWithinLimits(r)` as `!r.over.length && !r.missing.length && !r.stale.length` and `hasShrinkWarnings(r)` as `r.under.length > 0`, updating both `text-limits.mjs --check` and the real project-check test `tests/govkit/text-limits.test.mjs` so only `under` (smaller text) warns while `over`, `missing`, and `stale` still fail.
- **Why:** `kit-text` R2 relaxes checks only when text gets smaller; leaving a stale limit line for a deleted file non-blocking would allow a removed file to return later under the old limit without a new-file approval.
- **Rejected:** Treating `stale` entries as warnings alongside `under`.

### Real per-file timing for supported multi-file Node proofs
- **Choice:** In `worktreeProof`, pass a temporary `GOVKIT_TEST_TIMES` path in `env` (cleaned up in `finally`), and for simple `node --test ...` commands without existing `--test-reporter` flags (when `govkit/examples/test-times.mjs` is available) attach `--test-reporter=tap --test-reporter-destination=stdout --test-reporter=<times-reporter> --test-reporter-destination=stdout` so both single-file and multi-file Node test proofs write exact per-file JSON; when no reporter JSON is produced, return `times: null` without attributing whole-run wall-clock time to any file.
- **Why:** Most tasks run multi-file `node --test a.test.mjs b.test.mjs` proofs without a reporter configured; attaching the reporter preserves normal TAP output while producing accurate per-file timings for touched files and avoiding false attribution when timings are unavailable.
- **Rejected:** Setting `GOVKIT_TEST_TIMES` alone with a single-file wall-clock fallback, which misses multi-file `node --test` proofs and risks misattributing whole-run duration.

## Simpler alternatives considered
- Reusing `code-boundaries.test.mjs` TAP output by running it after every task: rejected because it scans the entire repository, produces noisy pre-existing overages, and couples execution to a test file instead of a shared pure library module.
- Suppressing slow-file blocking only in `action.mjs` without updating `deliver.mjs` / `deliver-core.mjs`: rejected because `deliver-core.mjs` would still inject slow files into the delivery-review draft's `## Findings` and `offerSlow` would fail to auto-offer follow-ups for new or changed slow files.

## Risks and assumptions
- Assumes: `tests/govkit/code-limits.txt` and `govkit/text-limits.txt` are optional in hosted projects that install govkit, so `limit-warnings.mjs` silently skips any check whose limit file is absent (checked: `text-size-core.mjs` treats missing lists as null and `code-limits.txt` exists only in this repo)
- Risk: `change/verification-hardening-and-research-citations` is open on a sibling branch and also edits `action.mjs`, `deliver.mjs`, `deliver-core.mjs`, and `loop.mjs` → keeping our edits to those shared files thin and localized minimizes merge conflicts; rebase before merge if it lands first.
- Risk: Relaxing `text-limits.mjs --check` on shrink could let limits drift above actual sizes if authors forget `--lower` → non-blocking warnings print on every task pass and `--check` run with the exact `--lower` command, while unapproved growth, missing entries, and stale entries still hard-fail.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| upstream-limit-warnings | Kit text cannot grow without the owner's yes | Text gets smaller | `node govkit/bin/text-limits.mjs --check` and `tests/govkit/text-limits.test.mjs` exit 0 and print a non-blocking warning naming the smaller entry and suggesting `--lower`, and passing tasks (loop or `Where: here`) print the same warning; `over`, `missing`, and `stale` still fail. | proof |
| upstream-limit-warnings | Kit text cannot grow without the owner's yes | A limit is raised | Exact named `file`, `card`, and `start` limit raises approved at plan approval merge without a second `limit-raised` completion stop (recording the plan-approval owner words); unplanned, excess, unrelated-stage, or moved-base raises still stop and ask the owner by name with old and new sizes. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | A new or changed test file over its limit | Task execution (loop or `Where: here`) prints a non-blocking slow-test warning after the passing proof using per-file timings, and delivery review reports the slow file, auto-offers a deduplicated follow-up, and allows `passed` without blocking. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | An old file over its limit | Delivery check reports the untouched slow test file and auto-offers a deduplicated follow-up without blocking `passed`. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | A new test file over its limit | Replaced by `A new or changed test file over its limit`: no longer blocks delivery review as a finding; warns during execution and auto-offers a follow-up. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | No times reported | Removed as a separate R9 scenario when simplifying R9; existing `test-times.mjs` behavior when no per-file times are reported remains intact and does not block or falsely attribute whole-run time. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | An allowance is still valid | Removed as a separate R9 scenario because slow test files no longer block delivery review and therefore need no blocking-finding allowance to pass. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | Measurements are not comparable | Removed as a separate R9 scenario when simplifying R9; existing `test-times.mjs` comparison reporting remains intact. | proof |

## Execution exceptions
- task 6: (antigravity, gemini-4-neon, low) — final wording for documentation, AGENTS.md, and tests/TESTING.md per AGENTS.md

## Actions that need a yes
- none: all edits stay on `change/upstream-limit-warnings` and no always-ask action is required.

## Not included
- Removing any of the three growth guards or raising existing limits in `tests/govkit/code-limits.txt`, `govkit/text-limits.txt`, or `govkit/start-limits.txt`.
- Splitting existing oversized modules or test files (covered by `split-oversized-bin-modules` and `split-oversized-test-files`).
- Editing kit-text cards, rules, records, or standards (no kit-text files are modified).

## Parts affected
- `new: govkit/bin/lib/limit-warnings-core.mjs`: pure code-line limit parsing/comparison (`parseCodeLimits`, `countLines`, `checkCodeLines`), exact named plan-approved kit-text limit partitioning (`partitionLimitChanges`), proof timing filtering (`extractProofFileTimes`), and warning formatting · used by: `limit-warnings.mjs`, `complete.mjs`, `action.mjs`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/limit-warnings.test.mjs`
- `new: govkit/bin/lib/limit-warnings.mjs`: thin I/O adapter collecting non-blocking post-proof warnings (code lines, kit text, test file times) for touched files · used by: `loop.mjs`, `action.mjs`
- `govkit/bin/lib/text-size-core.mjs`: add `isWithinLimits` (over/missing/stale blocking, under warning) and `hasShrinkWarnings` predicates and clarify warning text in `describe` · used by: `text-size.mjs`, `text-limits.mjs`, `tests/govkit/text-limits.test.mjs`
- `govkit/bin/lib/text-size.mjs`: re-export `isWithinLimits` and `hasShrinkWarnings` and add `projectedLimits(repo, ref, rows)` computing exact projected `file`, `card`, and `start` byte limits from planned `Kit text proof` rows · used by: `text-limits.mjs`, `plan-state.mjs`
- `govkit/bin/text-limits.mjs`: warn and exit 0 on `under` under `--check`, fail on `over`/`missing`/`stale`, and check post-lowering state on `--lower --check` · used by: CLI users, `loop.mjs`, `tests/govkit/text-limits.test.mjs`
- `govkit/bin/lib/plan-state.mjs`: show exact named projected `file`/`card`/`start` limits in `fillApproval`, record them on the approval entry, and add `approvedKitGrowth(repo, plan, ledgerEntries)` binding current owner-approved meaning hash and named limits · used by: `complete.mjs`, `action.mjs`
- `govkit/bin/lib/complete.mjs`: apply `partitionLimitChanges` across preflight, start display, report, ask, `onlyLimit`, final merge guard, and mixed covered/uncovered attribution · used by: `action.mjs`, `tests/govkit-slow/complete-merge.test.mjs`
- `govkit/bin/lib/action.mjs`: use `partitionLimitChanges` in Gate 7 veto/`onlyLimitSimple`, remove `slow-file` hard-stop on `delivery-review` `passed`, and emit post-proof warnings on in-context (`Where: here`) task proof filing without duplicating proof runs · used by: `govkit.mjs`, `tests/govkit-slow/deliver-times.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit/loop.test.mjs`
- `govkit/bin/lib/deliver.mjs`: inject `test-times.mjs` reporter for simple `node --test` proofs and capture `GOVKIT_TEST_TIMES` in `worktreeProof`, supply `GOVKIT_CODE_BASELINE` to gitless check snapshots, stop emitting slow-file `openLines`, and extend `offerSlow` to auto-offer deduplicated follow-ups for new, changed, and old slow test files · used by: `loop.mjs`, `action.mjs`, `tests/govkit-slow/deliver-times.test.mjs`
- `govkit/bin/lib/deliver-core.mjs`: stop injecting slow test files as blocking findings in the delivery-review draft · used by: `deliver.mjs`, `tests/govkit/delivery-results.test.mjs`
- `govkit/bin/lib/test-times.mjs`: add summary helper for touched vs old slow test follow-ups · used by: `deliver.mjs`, `tests/govkit/test-times.test.mjs`
- `govkit/bin/lib/loop-core.mjs`: call optional `postProofWarnings` hook in `accept` and print non-blocking warning lines in `runLoop` immediately after a passing task · used by: `loop.mjs`, `tests/govkit/loop.test.mjs`
- `govkit/bin/lib/loop.mjs`: wire `collectPostProofWarnings` into `executionPolicy` · used by: `action.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
- `tests/govkit/code-boundaries.test.mjs`: reuse `parseCodeLimits`, `countLines`, and `checkCodeLines` from `limit-warnings-core.mjs` with git/`GOVKIT_CODE_BASELINE` before-counts so newly-crossed files sort first while touched pre-existing overages still warn · used by: fast test suite
- `new: tests/govkit/limit-warnings.test.mjs`: unit tests for `limit-warnings-core.mjs` · used by: fast test suite
- `tests/govkit/text-limits.test.mjs`: update real project-check assertion (`isWithinLimits`) and CLI `--check` / `--lower --check` coverage (shrink passes with warning; over/missing/stale fail) · used by: fast test suite
- `tests/govkit/delivery-results.test.mjs`: update slow-file delivery-review draft assertion (warning, not blocking finding) · used by: fast test suite
- `tests/govkit/loop.test.mjs`: add post-proof non-blocking warning assertions for loop acceptance, in-context (`Where: here`) proofs, real multi-file `node --test` timing capture, touched-file filtering, and missing timing · used by: fast test suite
- `tests/govkit-slow/complete-merge.test.mjs`: add tests for exact plan-approved vs unplanned/excess/unrelated-stage/moved-base/mixed kit-text growth at completion and verify ordinary owner acceptance still stops the merge · used by: slow test suite
- `tests/govkit-slow/deliver-times.test.mjs`: update tests to verify slow new/changed test files warn, auto-offer a deduplicated follow-up, and pass delivery review without blocking · used by: slow test suite
- `govkit/docs/placement.md`: single maintained source for kit-text size-limit policy (warning-on-shrink, blocking stale/over/missing, exact plan-approved growth at completion) · used by: contributors editing kit text
- `AGENTS.md`: shorten the `govkit/text-limits.txt` bullet under "Editing the kit" to link to `govkit/docs/placement.md` instead of repeating policy · used by: agents working in this repo
- `tests/TESTING.md`: replace obsolete slow-test settlement instruction (lines 62–65) with non-blocking warning and auto-offered follow-up behavior · used by: contributors writing tests
- Evidence read: research reports `#435` (code seams, headroom, timing and loop reporting) and `#436` (capability specs, exact current limits, test pins, and open-plan overlap), plan-review findings 1.1–1.9, plus direct inspection of `text-limits.mjs`, `text-size-core.mjs`, `plan-state.mjs`, `complete.mjs`, `deliver.mjs`, `action.mjs`, `loop.mjs`, `loop-core.mjs`, `govkit/examples/test-times.mjs`, and `govkit/docs/placement.md`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| `limit-warnings-core.mjs` | new pure module | Code-line limit parsing/comparison (`checkCodeLines`), exact named `partitionLimitChanges`, proof timing filtering, warning formatting |
| `limit-warnings.mjs` | new I/O adapter | `collectPostProofWarnings` checking touched code, kit-text, and slow test files |
| `text-size-core.mjs`, `text-size.mjs`, `text-limits.mjs` | `isWithinLimits`, `projectedLimits`, CLI `--check` | Warn and exit 0 on `under`; fail on `over`/`missing`/`stale`; check post-lowering state on `--lower --check`; project exact named limits |
| `plan-state.mjs`, `complete.mjs`, `action.mjs` | `fillApproval`, `approvedKitGrowth`, preflight/report/ask/merge/Gate 7 | Show & bind exact named file/card/start limits at plan approval; partition covered vs uncovered across all completion seams |
| `deliver.mjs`, `deliver-core.mjs`, `action.mjs`, `test-times.mjs` | `deliverCheck`, `offerSlow`, `delivery-review` route | Remove `slow-file` hard-stop and blocking draft finding; auto-offer follow-up for new, changed, and old slow test files; pass `GOVKIT_CODE_BASELINE` to check snapshots |
| `deliver.mjs`, `loop-core.mjs`, `loop.mjs`, `action.mjs` | `worktreeProof`, `accept`, `runLoop`, `Where: here` delivery | Capture real per-file timings for multi-file `node --test` proofs; print non-blocking post-proof warnings on both loop and `Where: here` routes |
| `code-boundaries.test.mjs`, `placement.md`, `AGENTS.md`, `tests/TESTING.md` | structural check & docs | Share `checkCodeLines` with baseline ordering; maintain size policy in `placement.md` with link from `AGENTS.md`; update `tests/TESTING.md` |

## Kit text proof
not applicable: no kit-text files under `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/`, or `govkit/preamble/` are added, edited, or removed.

## Research relied on
- `#435`: mapped exact code seams, line-limit headroom, `text-limits.mjs` / `complete.mjs` / `deliver.mjs` / `action.mjs` / `loop-core.mjs` / `loop.mjs` signatures, and confirmed code-line checks already warn-only.
- `#436`: mapped `capabilities/kit-text.md` R2, `capabilities/review.md` R9, `capabilities/execution.md` R7, exact zero-headroom kit-text budgets, fast/slow regression test pins, doc references, and sibling-branch overlap with `verification-hardening-and-research-citations`.

## Tasks

### Tests
- Code-line newly-over vs pre-existing ordering (`checkCodeLines`), exact named `partitionLimitChanges` (covered, excess, unrelated stage within budget, moved base, stale authority, mixed), proof timing filtering (missing timing without false attribution), and warning formatting · regression could bury newly-over files or approve unrelated/unplanned kit-text raises · in-process unit test `tests/govkit/limit-warnings.test.mjs` + `tests/govkit/code-boundaries.test.mjs` · Task 1
- Real project-check assertion (`tests/govkit/text-limits.test.mjs:16-19`) and CLI `--check` / `--lower --check`: trimmed checkout passes with warning while over, missing, and stale entries fail · regression could keep shrink delivery-blocking or let deleted files keep reusable limits · fast CLI/unit test `tests/govkit/text-limits.test.mjs` · Task 2
- Exact named plan-approved kit-text growth completes without a second `limit-raised` stop while unplanned, excess, unrelated-stage, moved-base, or stale-authority raises still block, mixed covered/uncovered raises record separate owner words, and ordinary owner acceptance still stops the merge · regression could double-stop planned growth, silently merge unplanned raises, or bypass ordinary acceptance · git-merge lifecycle test `tests/govkit-slow/complete-merge.test.mjs` (needs real git merge/worktree lifecycle) · Task 3
- Slow new/changed test file warns in delivery check, auto-offers a deduplicated follow-up, and passes `delivery-review` on both normal and simple paths while failures/hangs still block · regression could re-block delivery review or drop follow-up offers · fast draft test `tests/govkit/delivery-results.test.mjs` + repo lifecycle test `tests/govkit-slow/deliver-times.test.mjs` (needs real check runner & follow-up filing) · Task 4
- Passing task on both loop acceptance and in-context (`Where: here`) routes prints non-blocking post-proof warnings for newly-over code files, kit-text over/under, and real multi-file `node --test` per-file timings (filtered to touched files, no duplicate proof run, no false attribution when timing is missing) · regression could hide upstream warnings, double-run proofs, or misattribute timings · fast test `tests/govkit/loop.test.mjs` (+ regression check `tests/govkit-slow/loop-hand.test.mjs`) · Task 5

### Documentation
- `govkit/docs/placement.md` · contributors editing kit text · policy/user guide · single maintained source stating that `--check` warns on `under` (suggesting `--lower`) and fails on `over`/`missing`/`stale`, and that exact named raises approved at plan approval merge without a second completion stop while unplanned/excess raises still ask at completion · Task 6
- `AGENTS.md` · agents working in this repo · policy/user guide · shorten the `govkit/text-limits.txt` bullet under "Editing the kit" to point to `govkit/docs/placement.md` instead of repeating the policy · Task 6
- `tests/TESTING.md` · contributors writing tests · policy/user guide · replace the obsolete slow-test settlement instruction (lines 62–65) with the non-blocking execution warning and delivery-review auto-offered follow-up behavior · Task 6

### 1. Shared pure limit-warnings core and code-boundaries baseline highlight
Realizes: Kit text cannot grow without the owner's yes; The delivery check shows what the tests cost
Write: `new: govkit/bin/lib/limit-warnings-core.mjs`, `tests/govkit/code-boundaries.test.mjs`, `new: tests/govkit/limit-warnings.test.mjs`
Read: `tests/govkit/code-limits.txt`, `govkit/bin/lib/text-size-core.mjs`
Verify: command
Actions: none
- 1.1 `new: govkit/bin/lib/limit-warnings-core.mjs`: implement pure `parseCodeLimits`, `countLines`, `DEFAULT_CODE_LINE_LIMIT`, `checkCodeLines` (classifying `newlyOver`, `grewOver`, `alreadyOver`), `partitionLimitChanges` (exact named `file`/`card`/`start` matching with `from` base check and `to <= approved.to`), `extractProofFileTimes` (filtering reporter JSON to touched/verified paths and returning `null` when missing), and `formatLimitWarnings` with zero I/O imports.
- 1.2 `tests/govkit/code-boundaries.test.mjs`: reuse `parseCodeLimits`, `countLines`, and `checkCodeLines` from `limit-warnings-core.mjs`; read baseline line counts from `GOVKIT_CODE_BASELINE` when set or git `merge-base`/`HEAD` when `.git` is available (falling back cleanly to caps-only in gitless snapshots), sorting newly-crossed files first while touched pre-existing overages still warn.
- 1.3 `new: tests/govkit/limit-warnings.test.mjs`: verify red then green for `checkCodeLines` ordering (newly-crossed first, touched pre-existing overages still warn), `partitionLimitChanges` (exact covered, excess, unrelated stage within budget, moved base, mixed covered/uncovered, missing approval), `extractProofFileTimes` (touched filtering, missing timing with no false attribution), and `formatLimitWarnings`.
Proof: `node --test tests/govkit/limit-warnings.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: defines the shared pure warning, baseline comparison, and exact approval-partitioning contracts consumed across completion, delivery, loop, and structural tests

### 2. Kit-text shrink warnings in text-limits CLI and project check
Realizes: Kit text cannot grow without the owner's yes
Write: `govkit/bin/lib/text-size-core.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/text-limits.mjs`, `tests/govkit/text-limits.test.mjs`
Read: `govkit/text-limits.txt`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/text-size-core.mjs`: add `isWithinLimits(r)` (`!r.over.length && !r.missing.length && !r.stale.length`) and `hasShrinkWarnings(r)` (`r.under.length > 0`), keeping `isClean(r)` intact and `stale` blocking; clarify shrink warning wording in `describe(r)`.
- 2.2 `govkit/bin/lib/text-size.mjs`: re-export `isWithinLimits` and `hasShrinkWarnings`.
- 2.3 `govkit/bin/text-limits.mjs`: under `--check`, exit 1 when `!isWithinLimits(r)` (over, missing, or stale), print a non-blocking warning and exit 0 when only `under`, and evaluate post-lowering `l.left` when `--lower --check` is passed.
- 2.4 `tests/govkit/text-limits.test.mjs`: update the real project-check assertion (lines 16–19) to `isWithinLimits` and verify red-then-green that a trimmed checkout passes with warning without `--lower` while `over`, `missing`, and `stale` entries fail, and `--lower --check` exits 0 after lowering.
Proof: `node --test tests/govkit/text-limits.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: updates text-size predicates, CLI exit-code handling, and real project-check assertion across four files while keeping stale entries blocking

### 3. Show exact named kit-text limits at plan approval and honor them at completion
Realizes: Kit text cannot grow without the owner's yes
Write: `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit-slow/complete-merge.test.mjs`
Read: `govkit/bin/lib/limit-warnings-core.mjs`, `govkit/bin/lib/text-size-core.mjs`, `tests/govkit/gates-core.test.mjs`, `tests/govkit/advance.test.mjs`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/text-size.mjs`: add `projectedLimits(repo, ref, rows)` applying planned `Kit text proof` add/remove rows to default-branch kit text and measuring exact projected `file`, `card`, and `start` limits against `ref`.
- 3.2 `govkit/bin/lib/plan-state.mjs`: show exact named projected raises/additions/removals (`from` → `to`) in `fillApproval` (`## Shown to the owner` and approval record) and add `approvedKitGrowth(repo, plan, ledgerEntries)` returning `{ownerWords, limits}` only from the latest plan-ledger approval entry with owner words matching the current `plan.meaning` hash (rejecting stale or mismatched authority).
- 3.3 `govkit/bin/lib/complete.mjs`: apply `partitionLimitChanges` consistently across preflight (`evaluateCompletionGates` / `textLimitRaiseRequested`), start display (`## Kit text limits`), report, ask, `onlyLimit`, final merge guard, and completion/autoReport attribution (attributing covered entries to plan-approval owner words and uncovered entries to completion `--owner` words).
- 3.4 `govkit/bin/lib/action.mjs`: use `partitionLimitChanges` with `approvedKitGrowth` in `hasGate7Veto` and `onlyLimitSimple` so covered raises do not trigger Gate 7 limit vetoes while ordinary non-limit acceptance requirements still stop the merge.
- 3.5 `tests/govkit-slow/complete-merge.test.mjs`: verify red-then-green that exact named plan-approved raises complete without a second `limit-raised` stop (recording plan-approval owner words), while unrelated-stage raises within budget, moved-base raises, excess raises, stale/mismatched authority, mixed covered/uncovered raises (with separate owner words), and ordinary acceptance gates all enforce correctly.
Proof: `node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit/gates-core.test.mjs tests/govkit/advance.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: binds exact named file/card/start limits across plan approval, completion preflight/report/ask/merge, and Gate 7 seams

### 4. Non-blocking slow-test warning, follow-up offer, and snapshot code baseline at delivery review
Realizes: The delivery check shows what the tests cost
Write: `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit-slow/deliver-times.test.mjs`
Read: `tests/govkit/test-times.test.mjs`, `govkit/bin/lib/limit-warnings-core.mjs`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/test-times.mjs`: add a follow-up summary helper covering both touched (new/changed) and untouched (old) over-limit test files.
- 4.2 `govkit/bin/lib/deliver.mjs`: stop populating blocking slow-file `openLines`, extend `offerSlow` to auto-offer a deduplicated follow-up for all over-limit test files in `dc.over` (new, changed, and old) with accurate `seen`/`why` wording, and pass `GOVKIT_CODE_BASELINE` (before line counts for touched JS files at `base`) into the gitless delivery-check snapshot env.
- 4.3 `govkit/bin/lib/deliver-core.mjs`: stop injecting slow test files into the delivery-review draft's `## Findings` as blocking open findings while keeping them visible in the delivery check output.
- 4.4 `govkit/bin/lib/action.mjs`: remove the `slow-file` refusal on `delivery-review` `passed` (and `findings` slow-line injection) for both normal and simple paths while keeping functional test failures and hangs blocking.
- 4.5 `tests/govkit/delivery-results.test.mjs`: update assertions so a slow new/changed test file appears in the check output without becoming a blocking finding in the review draft.
- 4.6 `tests/govkit-slow/deliver-times.test.mjs`: verify red-then-green that a new or changed slow test file warns, auto-offers a deduplicated follow-up, and passes `delivery-review` on both normal and simple paths while functional failures and hangs still fail.
Proof: `node --test tests/govkit/test-times.test.mjs tests/govkit/delivery-results.test.mjs tests/govkit-slow/deliver-times.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: removes slow-file blocking across six tightly coupled delivery, action, and fast/slow test files while preserving failure and hang stops

### 5. Post-proof execution warnings for loop and in-context tasks with real multi-file timing
Realizes: Kit text cannot grow without the owner's yes; The delivery check shows what the tests cost
Write: `new: govkit/bin/lib/limit-warnings.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/limit-warnings-core.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/test-times.mjs`, `govkit/examples/test-times.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Verify: command
Actions: none
- 5.1 `new: govkit/bin/lib/limit-warnings.mjs`: implement `collectPostProofWarnings(repo, {changed, baseline, proof, config})` checking touched JS files against `tests/govkit/code-limits.txt` and baseline line counts, touched kit-text files against `govkit/text-limits.txt` (over, under, missing, stale), and per-file proof timings filtered to touched/verified files against `config.times.fileLimit` when `perFileApplies(level)` holds, skipping absent limit files and missing timings cleanly.
- 5.2 `govkit/bin/lib/deliver.mjs`: in `worktreeProof`, pass a temporary `GOVKIT_TEST_TIMES` path in `env` (cleaned up in `finally`), attach `govkit/examples/test-times.mjs` alongside TAP stdout reporter for simple `node --test ...` commands without existing `--test-reporter` flags, and return `{..., times}` (`null` when no reporter JSON was written, never falsely attributing whole-run time).
- 5.3 `govkit/bin/lib/loop-core.mjs`: invoke optional `loop.policy?.postProofWarnings` in `accept`, attach `warnings` to the accepted result (and attempt record when non-empty) without blocking, and print each warning line in `runLoop` immediately after the task-passed line.
- 5.4 `govkit/bin/lib/loop.mjs`: wire `collectPostProofWarnings` into `executionPolicy`.
- 5.5 `govkit/bin/lib/action.mjs`: emit non-blocking post-proof warnings on the in-context (`Where: here`) task proof-filing path without running any proof twice.
- 5.6 `tests/govkit/loop.test.mjs`: verify red-then-green that passing tasks on both loop acceptance and in-context (`Where: here`) routes print non-blocking warnings for newly-over code files, kit-text over/under, and real multi-file `node --test` per-file timings (with touched-file filtering and missing timing producing no false attribution, and no duplicate proof run).
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: integrates new I/O adapter with real multi-file Node reporter capture in `worktreeProof` and both loop and `Where: here` reporting paths

### 6. Update size-limit and testing documentation
Realizes: Kit text cannot grow without the owner's yes; The delivery check shows what the tests cost
Write: `govkit/docs/placement.md`, `AGENTS.md`, `tests/TESTING.md`
Read: `govkit/bin/text-limits.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/deliver.mjs`
Verify: observation
Actions: none
- 6.1 `govkit/docs/placement.md`: update "The size limits" as the single maintained source stating that `--check` fails on over/missing/stale and warns on under (suggesting `--lower`), and that exact named raises approved at plan approval merge without a second completion stop while unplanned/excess raises still ask at completion.
- 6.2 `AGENTS.md`: shorten the `govkit/text-limits.txt` bullet under "Editing the kit" to point to `govkit/docs/placement.md` instead of repeating the policy.
- 6.3 `tests/TESTING.md`: replace the obsolete slow-test settlement instruction (lines 62–65) with the non-blocking execution warning and delivery-review auto-offered follow-up behavior.
Proof: `node govkit/bin/text-limits.mjs --check` exits 0 and all three documents accurately match implemented R2 and R9 behavior without duplicating policy.
Where: a worker
Profile: low.planner: final wording for documentation, AGENTS.md, and tests/TESTING.md per AGENTS.md

### 7. Delivery-review remediation: full code baseline, sleep-free loop tests, and projectedLimits/fillApproval coverage
Realizes: Kit text cannot grow without the owner's yes; The delivery check shows what the tests cost
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/text-size.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/text-limits.test.mjs`, `tests/govkit/code-boundaries.test.mjs`
Read: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/limit-warnings-core.mjs`, `tests/govkit/limit-warnings.test.mjs`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/deliver.mjs`: build `GOVKIT_CODE_BASELINE` from all `govkit/bin/**/*.mjs` files at `base` (not only added/changed files), so untouched pre-existing over-limit files are classified as `alreadyOver` rather than `newlyOver` inside `deliverCheck`.
- 7.2 `tests/govkit/code-boundaries.test.mjs`: add/verify coverage confirming a `GOVKIT_CODE_BASELINE` containing untouched pre-existing over-limit files classifies them as `alreadyOver` while newly-crossed files classify as `newlyOver`.
- 7.3 `tests/govkit/loop.test.mjs`: remove all `setTimeout(r, 1300)` real-clock sleeps in the new post-proof warning tests (`SLOW_TEST` and the three tests using it), replacing them with instant tests (scripted `GOVKIT_TEST_TIMES` output or instant real `node --test` reporter capture with no sleep).
- 7.4 `govkit/bin/lib/text-size.mjs`: key `projectedLimits` in-memory cache on the resolved commit SHA (`commitOf(repo, ref) ?? ref`) rather than the symbolic ref string.
- 7.5 `tests/govkit/text-limits.test.mjs`: add automated tests exercising `projectedLimits(repo, ref, rows)` and `fillApproval`'s limit-projection path against a fixture holding a real kit copy, verifying exact projected `file`, `card`, and `start` limits appear in `## Shown to the owner` and `kit text limit:` lines in `## Approved`.
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit/loop.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures and no real-clock sleeps.
Where: a worker
Profile: strong-executor: fixes three delivery-review findings across five files (deliver baseline, sleep-free loop tests, projectedLimits/fillApproval coverage)

# Delivery

## Diff summary
- `- AGENTS.md: +2 -4`
- `- govkit/bin/lib/action.mjs: +14 -22`
- `- govkit/bin/lib/complete.mjs: +23 -12`
- `- govkit/bin/lib/deliver-core.mjs: +2 -3`
- `- govkit/bin/lib/deliver.mjs: +33 -16`
- `- govkit/bin/lib/limit-warnings-core.mjs: +86 -0`
- `- govkit/bin/lib/limit-warnings.mjs: +61 -0`
- `- govkit/bin/lib/loop-core.mjs: +6 -2`
- `- govkit/bin/lib/loop.mjs: +5 -0`
- `- govkit/bin/lib/plan-state.mjs: +37 -3`
- `- govkit/bin/lib/test-times.mjs: +7 -0`
- `- govkit/bin/lib/text-size-core.mjs: +7 -4`
- `- govkit/bin/lib/text-size.mjs: +51 -4`
- `- govkit/bin/text-limits.mjs: +9 -3`
- `- govkit/docs/placement.md: +10 -6`
- `- tests/TESTING.md: +4 -4`
- `- tests/govkit-slow/complete-merge.test.mjs: +65 -0`
- `- tests/govkit-slow/deliver-times.test.mjs: +37 -26`
- `- tests/govkit/code-boundaries.test.mjs: +46 -28`
- `- tests/govkit/delivery-results.test.mjs: +13 -0`
- `- tests/govkit/limit-warnings.test.mjs: +60 -0`
- `- tests/govkit/loop.test.mjs: +86 -2`
- `- tests/govkit/text-limits.test.mjs: +91 -10`

## What the agent proved
- task 1: done — Added the pure limit-warnings core, moved the code-boundaries line-limit check onto it with a baseline, and added its tests; the pinned command passes.
- task 2: done — Task 2 done: text-limits --check now fails only on over, missing or stale; under only warns; --lower --check judges the post-lowering state.
- task 3: done — Task 3: exact named kit-text limit changes are shown at plan approval and honoured at completion
- task 4: done — Slow new or changed test files now warn and are offered as one deduplicated follow-up, and no longer block delivery-review; the delivery-check snapshot gets GOVKIT_CODE_BASELINE.
- task 5: done — Passing loop tasks and the in-context delivered route now print non-blocking limit warnings (newly over code files, kit text over/under/missing/stale, touched slow test files from real per-file timings); two new tests were red without the wiring and green with it.
- task 6: done — updated size-limit and slow-test documentation in placement.md, AGENTS.md, and tests/TESTING.md
- task 7: done — Full code baseline, sleep-free loop warning tests, commit-keyed projectedLimits cache, and projectedLimits/fillApproval tests.
- delivery check: passed

## Human acceptance
1. upstream-limit-warnings · Kit text cannot grow without the owner's yes · Text over its limit (): no row in the plan
2. upstream-limit-warnings · Kit text cannot grow without the owner's yes · Text gets smaller (proof): `node govkit/bin/text-limits.mjs --check` and `tests/govkit/text-limits.test.mjs` exit 0 and print a non-blocking warning naming the smaller entry and suggesting `--lower`, and passing tasks (loop or `Where: here`) print the same warning; `over`, `missing`, and `stale` still fail.
3. upstream-limit-warnings · Kit text cannot grow without the owner's yes · A limit is raised (proof): Exact named `file`, `card`, and `start` limit raises approved at plan approval merge without a second `limit-raised` completion stop (recording the plan-approval owner words); unplanned, excess, unrelated-stage, or moved-base raises still stop and ask the owner by name with old and new sizes.
4. upstream-limit-warnings · Kit text cannot grow without the owner's yes · A new file of kit text (): no row in the plan
5. upstream-limit-warnings · The delivery check shows what the tests cost · Each file is timed (): no row in the plan
6. upstream-limit-warnings · The delivery check shows what the tests cost · The change's cost is shown (): no row in the plan
7. upstream-limit-warnings · The delivery check shows what the tests cost · A new or changed test file over its limit (proof): Task execution (loop or `Where: here`) prints a non-blocking slow-test warning after the passing proof using per-file timings, and delivery review reports the slow file, auto-offers a deduplicated follow-up, and allows `passed` without blocking.
8. upstream-limit-warnings · The delivery check shows what the tests cost · An old file over its limit (proof): Delivery check reports the untouched slow test file and auto-offers a deduplicated follow-up without blocking `passed`.
9. upstream-limit-warnings · The delivery check shows what the tests cost · A new test file over its limit (proof): Replaced by `A new or changed test file over its limit`: no longer blocks delivery review as a finding; warns during execution and auto-offers a follow-up.
10. upstream-limit-warnings · The delivery check shows what the tests cost · No times reported (proof): Removed as a separate R9 scenario when simplifying R9; existing `test-times.mjs` behavior when no per-file times are reported remains intact and does not block or falsely attribute whole-run time.
11. upstream-limit-warnings · The delivery check shows what the tests cost · An allowance is still valid (proof): Removed as a separate R9 scenario because slow test files no longer block delivery review and therefore need no blocking-finding allowance to pass.
12. upstream-limit-warnings · The delivery check shows what the tests cost · Measurements are not comparable (proof): Removed as a separate R9 scenario when simplifying R9; existing `test-times.mjs` comparison reporting remains intact.

## Follow-ups raised
- none

## What acceptance does
- Merge change/upstream-limit-warnings into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.
