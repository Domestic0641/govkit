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
- Extract a shared pure warning module (`limit-warnings-core.mjs`) and thin I/O adapter (`limit-warnings.mjs`) so task execution prints non-blocking warnings immediately after a passing proof when touched files newly cross code line limits, change kit-text byte limits (over or under), or exceed the per-file test time limit.
- Change `text-limits.mjs --check` to warn and exit 0 when kit text shrinks (while still failing on unapproved growth or missing limits), and let completion honor planned kit-text growth already approved by the owner at plan approval without a second completion stop.
- Remove the delivery-review `slow-file` hard-stop so new or changed slow test files warn during execution and auto-offer a deduplicated follow-up at delivery review instead of blocking `passed`, while keeping functional test failures and hangs as hard blocks.
- Keep all existing limits unchanged and leave splitting oversized modules or test files to their own items (`split-oversized-bin-modules`, `split-oversized-test-files`).

## Decisions

### Dedicated warning module pair instead of growing overgrown modules
- **Choice:** Place pure code-line, kit-text approval matching, proof-timing extraction, and warning formatting in `new: govkit/bin/lib/limit-warnings-core.mjs` and its filesystem/git I/O shell in `new: govkit/bin/lib/limit-warnings.mjs`, keeping edits to overgrown modules (`action.mjs`, `complete.mjs`, `deliver.mjs`, `loop-core.mjs`, `loop.mjs`) to thin call sites.
- **Why:** `action.mjs`, `complete.mjs`, `deliver.mjs`, `loop-core.mjs`, and `loop.mjs` are already over their ratcheted line limits (`tests/govkit/code-limits.txt`), and `code-boundaries.test.mjs` and execution warnings need one shared owner for code-line limit comparison (`code-design` rules 1, 2, 4).
- **Rejected:** Adding the new comparison and formatting logic directly into `loop.mjs`, `deliver.mjs`, and `complete.mjs`, which would duplicate `code-boundaries.test.mjs` parsing and further grow already-overgrown modules.

### Binding plan-approved kit-text growth to actual merged limit changes
- **Choice:** At completion and Gate 7, allow `text-limits.txt` / `start-limits.txt` raises without a second owner stop only when a current owner-approved plan-ledger entry exists and every raised file entry stays within the plan's approved `Kit text proof` growth (and rendered `card`/`start` raises stay within the total approved positive kit-text bytes), with no unplanned additions or removals; record the plan-approval owner words on the completion entry.
- **Why:** Honors the owner's plan approval without creating a loophole for unplanned or excess kit-text growth, and preserves R2's audit trail of owner words for every raised limit.
- **Rejected:** Skipping the completion limit check whenever a plan has any `Kit text proof` table, which would silently merge unplanned or excess raises.

### Capturing per-file test timings during task proofs
- **Choice:** Have `worktreeProof` pass a temporary `GOVKIT_TEST_TIMES` path in `env` (cleaned up in `finally`) and record elapsed wall-clock seconds, then extract per-file times from the reporter JSON when present or from TAP `# duration_ms` / elapsed seconds for single-file `node --test <file>` proofs.
- **Why:** Task proofs commonly run `node --test <single-file>` directly without the project's full check wrapper; supporting both the reporter JSON and single-file TAP/elapsed timing ensures slow touched test files warn reliably during execution without mutating user proof commands.
- **Rejected:** Injecting `--test-reporter` flags into arbitrary task proof commands, which could break non-Node or custom proof commands.

## Simpler alternatives considered
- Reusing `code-boundaries.test.mjs` TAP output by running it after every task: rejected because it scans the entire repository, produces noisy pre-existing overages, and couples execution to a test file instead of a shared pure library module.
- Suppressing slow-file blocking only in `action.mjs` without updating `deliver.mjs` / `deliver-core.mjs`: rejected because `deliver-core.mjs` would still inject slow files into the delivery-review draft's `## Findings` and `offerSlow` would fail to auto-offer follow-ups for new or changed slow files.

## Risks and assumptions
- Assumes: `tests/govkit/code-limits.txt` and `govkit/text-limits.txt` are optional in hosted projects that install govkit, so `limit-warnings.mjs` silently skips any check whose limit file is absent (checked: `text-size-core.mjs` treats missing lists as null and `code-limits.txt` exists only in this repo)
- Risk: `change/verification-hardening-and-research-citations` is open on a sibling branch and also edits `action.mjs`, `deliver.mjs`, `deliver-core.mjs`, and `loop.mjs` → keeping our edits to those shared files thin and localized minimizes merge conflicts; rebase before merge if it lands first.
- Risk: Relaxing `text-limits.mjs --check` on shrink could let limits drift above actual sizes if authors forget `--lower` → non-blocking warnings print on every task pass and `--check` run with the exact `--lower` command, while unapproved growth and missing entries still hard-fail.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| upstream-limit-warnings | Kit text cannot grow without the owner's yes | Text gets smaller | `node govkit/bin/text-limits.mjs --check` exits 0 and prints a non-blocking warning naming the smaller entry and suggesting `--lower`, and task execution prints the same warning after a passing proof. | proof |
| upstream-limit-warnings | Kit text cannot grow without the owner's yes | A limit is raised | Planned kit-text growth already approved at plan approval merges without a second `limit-raised` completion stop (recording the plan-approval owner words); unplanned or excess raises still stop and ask the owner by name with old and new sizes. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | A new or changed test file over its limit | Task execution prints a non-blocking slow-test warning after the passing proof, and delivery review reports the slow file, auto-offers a deduplicated follow-up, and allows `passed` without blocking. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | An old file over its limit | Delivery check reports the untouched slow test file and auto-offers a deduplicated follow-up without blocking `passed`. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | A new test file over its limit | Replaced by `A new or changed test file over its limit`: no longer blocks delivery review as a finding; warns during execution and auto-offers a follow-up. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | No times reported | Removed as a separate R9 scenario when simplifying R9; existing `test-times.mjs` behavior when no per-file times are reported remains intact and does not block. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | An allowance is still valid | Removed as a separate R9 scenario because slow test files no longer block delivery review and therefore need no blocking-finding allowance to pass. | proof |
| upstream-limit-warnings | The delivery check shows what the tests cost | Measurements are not comparable | Removed as a separate R9 scenario when simplifying R9; existing `test-times.mjs` comparison reporting remains intact. | proof |

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay on `change/upstream-limit-warnings` and no always-ask action is required.

## Not included
- Removing any of the three growth guards or raising existing limits in `tests/govkit/code-limits.txt`, `govkit/text-limits.txt`, or `govkit/start-limits.txt`.
- Splitting existing oversized modules or test files (covered by `split-oversized-bin-modules` and `split-oversized-test-files`).
- Editing kit-text cards, rules, records, or standards (no kit-text files are modified).

## Parts affected
- `new: govkit/bin/lib/limit-warnings-core.mjs`: pure code-line limit parsing/comparison (`parseCodeLimits`, `countLines`, `checkCodeLines`), plan-approved kit-text limit matching (`unapprovedLimitChanges`), proof timing extraction, and warning formatting · used by: `limit-warnings.mjs`, `complete.mjs`, `action.mjs`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/limit-warnings.test.mjs`
- `new: govkit/bin/lib/limit-warnings.mjs`: thin I/O adapter collecting non-blocking post-proof warnings (code lines, kit text, test file times) for touched files · used by: `loop.mjs`
- `govkit/bin/lib/text-size-core.mjs`: add `isWithinLimits` and `hasShrinkWarnings` predicates and clarify warning text in `describe` · used by: `text-size.mjs`, `text-limits.mjs`, `tests/govkit/text-limits.test.mjs`
- `govkit/bin/lib/text-size.mjs`: re-export `isWithinLimits` and `hasShrinkWarnings` · used by: `text-limits.mjs`
- `govkit/bin/text-limits.mjs`: warn and exit 0 on shrink/stale under `--check`, fail only on over/missing, and check post-lowering state on `--lower --check` · used by: CLI users, `loop.mjs`, `tests/govkit/text-limits.test.mjs`
- `govkit/bin/lib/plan-state.mjs`: add `approvedKitGrowth` reading owner-approved plan-ledger entry and planned `Kit text proof` sizes · used by: `complete.mjs`, `action.mjs`
- `govkit/bin/lib/complete.mjs`: consult `unapprovedLimitChanges` so plan-approved kit-text growth completes without a second `limit-raised` stop while recording the plan-approval owner words · used by: `action.mjs`, `tests/govkit-slow/complete-merge.test.mjs`
- `govkit/bin/lib/action.mjs`: use `unapprovedLimitChanges` in Gate 7 veto check and remove the `slow-file` hard-stop on `delivery-review` `passed` · used by: `govkit.mjs`, `tests/govkit-slow/deliver-times.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs`
- `govkit/bin/lib/deliver.mjs`: capture `GOVKIT_TEST_TIMES` and elapsed seconds in `worktreeProof`, stop emitting slow-file `openLines`, and extend `offerSlow` to auto-offer deduplicated follow-ups for new, changed, and old slow test files · used by: `loop.mjs`, `action.mjs`, `tests/govkit-slow/deliver-times.test.mjs`
- `govkit/bin/lib/deliver-core.mjs`: stop injecting slow test files as blocking findings in the delivery-review draft · used by: `deliver.mjs`, `tests/govkit/delivery-results.test.mjs`
- `govkit/bin/lib/test-times.mjs`: add summary helper for touched vs old slow test follow-ups · used by: `deliver.mjs`, `tests/govkit/test-times.test.mjs`
- `govkit/bin/lib/loop-core.mjs`: call optional `postProofWarnings` hook in `accept` and print non-blocking warning lines in `runLoop` immediately after a passing task · used by: `loop.mjs`, `tests/govkit/loop.test.mjs`
- `govkit/bin/lib/loop.mjs`: wire `collectPostProofWarnings` into `executionPolicy` · used by: `action.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
- `tests/govkit/code-boundaries.test.mjs`: reuse `parseCodeLimits` and `countLines` from `limit-warnings-core.mjs` and highlight newly-over touched files ahead of pre-existing overages · used by: fast test suite
- `new: tests/govkit/limit-warnings.test.mjs`: unit tests for `limit-warnings-core.mjs` · used by: fast test suite
- `tests/govkit/text-limits.test.mjs`: update `--check` shrink/stale warning assertions and `--lower --check` coverage · used by: fast test suite
- `tests/govkit/delivery-results.test.mjs`: update slow-file delivery-review draft assertion (warning, not blocking finding) · used by: fast test suite
- `tests/govkit/loop.test.mjs`: add post-proof non-blocking warning assertions for code lines, kit text, and slow test files · used by: fast test suite
- `tests/govkit-slow/complete-merge.test.mjs`: add tests for plan-approved vs unplanned/excess kit-text growth at completion · used by: slow test suite
- `tests/govkit-slow/deliver-times.test.mjs`: update tests to verify slow new/changed test files warn, auto-offer a follow-up, and pass delivery review without blocking · used by: slow test suite
- `govkit/docs/placement.md`: update "The size limits" to reflect warning-on-shrink and plan-approved growth at completion · used by: contributors editing kit text
- `AGENTS.md`: update "Editing the kit" bullet on `govkit/text-limits.txt` · used by: agents working in this repo
- Evidence read: research reports `#435` (code seams, headroom, timing and loop reporting) and `#436` (capability specs, exact current limits, test pins, and open-plan overlap), plus direct inspection of `text-limits.mjs`, `text-size-core.mjs`, `complete.mjs`, `deliver.mjs`, `action.mjs`, `loop.mjs`, `loop-core.mjs`, and `govkit/docs/placement.md`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| `limit-warnings-core.mjs` | new pure module | Code-line limit parsing/newly-over classification, `unapprovedLimitChanges`, proof timing extraction, warning formatting |
| `limit-warnings.mjs` | new I/O adapter | `collectPostProofWarnings` checking touched code, kit-text, and slow test files |
| `text-size-core.mjs`, `text-size.mjs`, `text-limits.mjs` | `isWithinLimits`, CLI `--check` | Warn and exit 0 on under/stale; fail only on over/missing; check post-lowering state on `--lower --check` |
| `plan-state.mjs`, `complete.mjs`, `action.mjs` | `approvedKitGrowth`, merge guard, Gate 7 | Skip second `limit-raised` stop when merged limit changes stay within owner-approved plan growth |
| `deliver.mjs`, `deliver-core.mjs`, `action.mjs`, `test-times.mjs` | `deliverCheck`, `offerSlow`, `delivery-review` route | Remove `slow-file` hard-stop and blocking draft finding; auto-offer follow-up for new, changed, and old slow test files |
| `deliver.mjs`, `loop-core.mjs`, `loop.mjs` | `worktreeProof`, `accept`, `runLoop`, `executionPolicy` | Capture proof timings and print non-blocking post-proof warnings immediately after passing tasks |
| `code-boundaries.test.mjs`, `placement.md`, `AGENTS.md` | structural check & docs | Reuse shared code-line parser, highlight newly-over touched files, align docs with R2 |

## Kit text proof
not applicable: no kit-text files under `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/`, or `govkit/preamble/` are added, edited, or removed.

## Research relied on
- `#435`: mapped exact code seams, line-limit headroom, `text-limits.mjs` / `complete.mjs` / `deliver.mjs` / `action.mjs` / `loop-core.mjs` / `loop.mjs` signatures, and confirmed code-line checks already warn-only.
- `#436`: mapped `capabilities/kit-text.md` R2, `capabilities/review.md` R9, `capabilities/execution.md` R7, exact zero-headroom kit-text budgets, fast/slow regression test pins, doc references, and sibling-branch overlap with `verification-hardening-and-research-citations`.

## Tasks

### Tests
- Code-line newly-over classification, `unapprovedLimitChanges` boundary cases, proof timing extraction, and warning formatting · regression could bury newly-over files in noise or approve unplanned kit-text raises · in-process unit test `tests/govkit/limit-warnings.test.mjs` · Task 1
- `text-limits.mjs --check` warns and exits 0 on shrink/stale while failing on over/missing, and `--lower --check` checks post-lowering state · regression could re-introduce shrink failures or drop growth blocking · fast CLI test `tests/govkit/text-limits.test.mjs` · Task 2
- Plan-approved kit-text growth completes without a second `limit-raised` stop while unplanned or excess growth still blocks · regression could double-stop planned growth or silently merge unplanned raises · git-merge lifecycle test `tests/govkit-slow/complete-merge.test.mjs` (needs real git merge/worktree lifecycle) · Task 3
- Slow new/changed test file warns in delivery check, auto-offers a deduplicated follow-up, and passes `delivery-review` on both normal and simple paths while failures/hangs still block · regression could re-block delivery review or drop follow-up offers · fast draft test `tests/govkit/delivery-results.test.mjs` + repo lifecycle test `tests/govkit-slow/deliver-times.test.mjs` (needs real check runner & follow-up filing) · Task 4
- Passing task in execution loop prints non-blocking post-proof warnings for newly-over code files, kit-text over/under, and slow test files without failing the task · regression could hide upstream warnings or turn them into proof failures · fast in-process loop test `tests/govkit/loop.test.mjs` (+ regression check `tests/govkit-slow/loop-hand.test.mjs`) · Task 5

### Documentation
- `govkit/docs/placement.md` · contributors editing kit text · policy/user guide · state that `text-limits.mjs --check` fails on over/missing and warns on under/stale (suggesting `--lower`), and that planned raises approved at plan approval do not require a second stop at completion while unplanned raises still do · Task 6
- `AGENTS.md` · agents working in this repo · policy/user guide · align the `govkit/text-limits.txt` bullet under "Editing the kit" with warning-on-shrink and plan-approved raises · Task 6

### 1. Shared pure limit-warnings core and code-boundaries highlight
Realizes: Kit text cannot grow without the owner's yes; The delivery check shows what the tests cost
Write: `new: govkit/bin/lib/limit-warnings-core.mjs`, `tests/govkit/code-boundaries.test.mjs`, `new: tests/govkit/limit-warnings.test.mjs`
Read: `tests/govkit/code-limits.txt`, `govkit/bin/lib/text-size-core.mjs`
Verify: command
Actions: none
- 1.1 `new: govkit/bin/lib/limit-warnings-core.mjs`: implement pure `parseCodeLimits`, `countLines`, `DEFAULT_CODE_LINE_LIMIT`, `checkCodeLines` (distinguishing `newlyOver`, `grewOver`, `alreadyOver`), `unapprovedLimitChanges`, `extractProofFileTimes`, and `formatLimitWarnings` with zero I/O imports.
- 1.2 `tests/govkit/code-boundaries.test.mjs`: import `parseCodeLimits` and `countLines` from `limit-warnings-core.mjs` and highlight newly-over touched files ahead of pre-existing repo-wide overages in diagnostics.
- 1.3 `new: tests/govkit/limit-warnings.test.mjs`: verify red then green for code-line newly-over vs pre-existing classification, `unapprovedLimitChanges` (covered, excess, unplanned add/remove, missing approval), proof timing extraction, and warning formatting.
Proof: `node --test tests/govkit/limit-warnings.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: defines the shared pure warning and approval-matching contracts consumed by completion, delivery, loop, and structural tests

### 2. Kit-text shrink warnings in text-limits CLI
Realizes: Kit text cannot grow without the owner's yes
Write: `govkit/bin/lib/text-size-core.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/text-limits.mjs`, `tests/govkit/text-limits.test.mjs`
Read: `govkit/text-limits.txt`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/text-size-core.mjs`: add `isWithinLimits(r)` (`!r.over.length && !r.missing.length`) and `hasShrinkWarnings(r)` (`r.under.length > 0 || r.stale.length > 0`), keeping `isClean(r)` intact, and clarify shrink/stale warning wording in `describe(r)`.
- 2.2 `govkit/bin/lib/text-size.mjs`: re-export `isWithinLimits` and `hasShrinkWarnings`.
- 2.3 `govkit/bin/text-limits.mjs`: under `--check`, exit 1 only when `!isWithinLimits(r)`, print a non-blocking warning and exit 0 when only under/stale, and evaluate post-lowering `l.left` when `--lower --check` is passed.
- 2.4 `tests/govkit/text-limits.test.mjs`: update `--check` assertions so under/stale exits 0 with warning, over/missing exits 1, and `--lower --check` exits 0 when only under/stale existed.
Proof: `node --test tests/govkit/text-limits.test.mjs` passes with 0 failures.
Where: a worker
Profile: executor: localized predicate addition, CLI exit-code change, and matching unit test updates

### 3. Honor plan-approved kit-text growth at completion
Realizes: Kit text cannot grow without the owner's yes
Write: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit-slow/complete-merge.test.mjs`
Read: `govkit/bin/lib/limit-warnings-core.mjs`, `govkit/bin/lib/text-size-core.mjs`, `tests/govkit/gates-core.test.mjs`, `tests/govkit/advance.test.mjs`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/plan-state.mjs`: add `approvedKitGrowth(repo, plan, ledgerEntries)` returning `{ownerWords, sizes}` when the plan ledger holds a current owner-approved plan entry for the plan's `Kit text proof`, or `null` otherwise.
- 3.2 `govkit/bin/lib/complete.mjs`: filter merged limit changes through `unapprovedLimitChanges`; when all changes are covered by `approvedKitGrowth`, omit the second `limit-raised` stop and record the plan-approval owner words on the completion entry; when unapproved or excess changes remain, keep refusing with `limit-raised` until `--owner` words are supplied.
- 3.3 `govkit/bin/lib/action.mjs`: use `unapprovedLimitChanges` with `approvedKitGrowth` in `hasGate7Veto` and `onlyLimitSimple` so already-approved planned kit-text growth does not trigger a Gate 7 veto.
- 3.4 `tests/govkit-slow/complete-merge.test.mjs`: add red-then-green tests confirming plan-approved kit-text growth completes without a second `limit-raised` stop (recording plan-approval owner words) while unplanned or excess growth still blocks with `limit-raised`.
Proof: `node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit/gates-core.test.mjs tests/govkit/advance.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: wires approval-binding logic across overgrown completion and Gate 7 seams without weakening unplanned-growth protection

### 4. Non-blocking slow-test warning and follow-up at delivery review
Realizes: The delivery check shows what the tests cost
Write: `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit-slow/deliver-times.test.mjs`
Read: `tests/govkit/test-times.test.mjs`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/test-times.mjs`: add a follow-up summary helper covering both touched (new/changed) and untouched (old) over-limit test files.
- 4.2 `govkit/bin/lib/deliver.mjs`: stop populating blocking slow-file `openLines` and extend `offerSlow` to auto-offer a deduplicated follow-up for all over-limit test files in `dc.over` (new, changed, and old) with accurate `seen`/`why` wording.
- 4.3 `govkit/bin/lib/deliver-core.mjs`: stop injecting slow test files into the delivery-review draft's `## Findings` as blocking open findings while keeping them visible in the delivery check output.
- 4.4 `govkit/bin/lib/action.mjs`: remove the `slow-file` refusal on `delivery-review` `passed` (and `findings` slow-line injection) for both normal and simple paths while keeping functional test failures and hangs blocking.
- 4.5 `tests/govkit/delivery-results.test.mjs`: update assertions so a slow new/changed test file appears in the check output without becoming a blocking finding in the review draft.
- 4.6 `tests/govkit-slow/deliver-times.test.mjs`: verify red-then-green that a new or changed slow test file warns, auto-offers a deduplicated follow-up, and passes `delivery-review` on both normal and simple paths while failures and hangs still fail.
Proof: `node --test tests/govkit/test-times.test.mjs tests/govkit/delivery-results.test.mjs tests/govkit-slow/deliver-times.test.mjs` passes with 0 failures.
Where: a worker
Profile: executor: bounded removal of slow-file refusal, extending offerSlow to all over-limit files, and updating pinned tests

### 5. Post-proof execution warnings for code lines, kit text, and test times
Realizes: Kit text cannot grow without the owner's yes; The delivery check shows what the tests cost
Write: `new: govkit/bin/lib/limit-warnings.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/limit-warnings-core.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/test-times.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Verify: command
Actions: none
- 5.1 `new: govkit/bin/lib/limit-warnings.mjs`: implement `collectPostProofWarnings(repo, {changed, baseline, proof, config})` checking touched JS files against `tests/govkit/code-limits.txt` and baseline line counts, touched kit-text files against `govkit/text-limits.txt` (over, under, missing, stale), and per-file proof timings against `config.times.fileLimit` when `perFileApplies(level)` holds, skipping absent limit files cleanly.
- 5.2 `govkit/bin/lib/deliver.mjs`: in `worktreeProof`, pass a temporary `GOVKIT_TEST_TIMES` file in `env` (cleaned up in `finally`), measure elapsed seconds via `clock`, read reporter JSON if written, and return `times` and `elapsedSeconds` on the proof result.
- 5.3 `govkit/bin/lib/loop-core.mjs`: invoke optional `loop.policy?.postProofWarnings` in `accept`, attach `warnings` to the accepted result (and attempt record when non-empty) without blocking, and print each warning line in `runLoop` immediately after the task-passed line.
- 5.4 `govkit/bin/lib/loop.mjs`: wire `collectPostProofWarnings` into `executionPolicy`.
- 5.5 `tests/govkit/loop.test.mjs`: add red-then-green tests confirming a passing task that touches a newly-over code file, a kit-text file (over or under), or a slow test file passes and prints non-blocking warnings immediately after the passing task line.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: integrates new I/O adapter with `worktreeProof` timing capture and `loop-core`/`loop.mjs` post-proof reporting

### 6. Update size-limit documentation
Realizes: Kit text cannot grow without the owner's yes
Write: `govkit/docs/placement.md`, `AGENTS.md`
Read: `govkit/bin/text-limits.mjs`, `govkit/bin/lib/complete.mjs`
Verify: observation
Actions: none
- 6.1 `govkit/docs/placement.md`: update "The size limits" so it states that `--check` fails on over/missing and warns on under/stale (suggesting `--lower`), and that planned kit-text raises approved at plan approval merge without a second stop at completion while unplanned raises still ask at completion.
- 6.2 `AGENTS.md`: update the `govkit/text-limits.txt` bullet under "Editing the kit" to match warning-on-shrink and plan-approved raises.
Proof: `node govkit/bin/text-limits.mjs --check` exits 0 and both documents accurately describe the implemented R2 behavior.
Where: a worker
Profile: executor: two localized documentation paragraph updates matching implemented R2 behavior
