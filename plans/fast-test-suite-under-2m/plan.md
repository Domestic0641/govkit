# Plan: fast-test-suite-under-2m

Items: fast-test-suite-under-2m
Risk: middle: Rewrites test files across tests/govkit/ and shared fixtures to use in-memory pure cores and cached template repos while preserving coverage and isolation.
Openness: middle: The item allows several distinct optimization approaches (pure-core conversions, template caching, and fixture tuning); Research #298 settled our chosen design.
Reach: high: Touches shared test fixtures (`tests/govkit/fixtures.mjs`, `flow.mjs`, `*-shared.mjs`), `tests/govkit/built.test.mjs`, 18 slow test files in `tests/govkit/`, and `tests/TESTING.md`.

## Executive summary
- Speed up the full `tests/govkit/*.test.mjs` project check from ~327–361 s wall time (962 s file-time sum across 1,146 tests) to under 120 s (and as close to or under 60 s as attainable) without losing test coverage, process isolation, or real-git boundary verification.
- Add a per-process pristine `main` template repository copy in `tests/govkit/fixtures.mjs` for `inRepo`, skip redundant `pristine()` git checks on fresh `inRepo` copies, and cache full stage snapshots (`planned`, `executed`, `delivered`, `reviewed`) in shared builders.
- **Replace** (not duplicate) redundant real-git decision, formatting, and refusal tests in the slowest mixed test files (`complete-merge`, `complete-clones-and-checks`, `deliver`, `delivery-gates`, `delivery-results`, `delivery-run`, `hand-packets`, `hand-return`, `hand-rereview`, `hand-end`, `action-corrections`, `action-intent`, `open`, `follow-up`, `record`, `loop-hand`, `loop-cli`) with direct in-memory `govkit/bin/lib/*-core.mjs` / `proof-results.mjs` tests, while keeping focused real-git boundary tests (worktrees, refs, merges, clones, fake-service) on cached stage snapshots.
- Reconcile `tests/TESTING.md` with `govkit.yaml` (`file_limit: 150`, `timeout: 360`, default ceiling `1,440`, clear stale `deliver.test.mjs` exception) to close open follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`.
- Left out: changing `govkit.yaml` or CI concurrency settings, splitting `complete-merge.test.mjs` into a new file, single-process test isolation, hard-linked state copies, weakening real-git boundary coverage, and hosted-project refactoring (`hosted-project-refactor-process`).

## Parts affected
- `tests/govkit/fixtures.mjs`: cache one pristine `main` template repo per test process for `inRepo` copies (replacing 4 git subprocesses per call) · used by: all `tests/govkit/*.test.mjs` files.
- `tests/govkit/built.test.mjs`: add tests verifying per-case `inRepo` isolation/cleanup (including on failure) and process-exit cleanup of the cached pristine template repo · used by: `govkit.yaml` project check and CI.
- `tests/govkit/flow.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/action-shared.mjs`: extend plain-argument `built` state builders for reuse across slow test files · used by: real-git workflow tests in `tests/govkit/`.
- `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop-cli.test.mjs`: convert pure-decision/formatting subtests to call `govkit/bin/lib/*-core.mjs` / `proof-results.mjs` directly in memory and reuse `built` templates for remaining real-git cases · used by: `govkit.yaml` project check and CI.
- `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/delivery-run.test.mjs`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/install.test.mjs`: adopt cached `inRepo`/`built` templates (and move any pure-decision subtests in `complete-merge.test.mjs` to `complete-core.mjs`) while keeping all real-git merge/clone/worktree/install coverage · used by: `govkit.yaml` project check and CI.
- `tests/TESTING.md`: reconcile stale `60 s / 180 s / 720 s` figures and stale `deliver.test.mjs` exception with `govkit.yaml` (resolving `reconcile-the-stale-60-s-180-s-limit-fig-20261215`) · used by: contributors and agents reading testing rules.
- Evidence read: timed full-suite run (`1,146` tests, `327.4 s` wall, `962.0 s` file-time sum, `0` failures), `plans/govkit-pure-cores/test-times.json` (`360.7 s` wall), micro-benchmarks of `inRepo`/`fs.cpSync`/`git commit`/`looks`, `govkit.yaml`, `tests/TESTING.md`, and follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215` (all in Research `#298`).

## Actions that need a yes
- none: all edits stay inside this change's worktree and branch; no external writes, installs, pushes, or limit raises are needed.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Shared fixtures | `tests/govkit/fixtures.mjs`, `tests/govkit/built.test.mjs` | Lazy per-process pristine `main` template repo copied by `inRepo` instead of `git init/config/add/commit` per call; isolation and cleanup tests in `built.test.mjs`. |
| Shared builders | `tests/govkit/flow.mjs`, `*-shared.mjs` | Plain-data `built` builders reused by slow files (`action-intent`, `hand-*`, `follow-up`, `record`, `complete-*`). |
| Mixed slow tests | 13 slow `tests/govkit/*.test.mjs` files | Pure-decision/formatting cases moved to direct `*-core.mjs` / `proof-results.mjs` calls; real-git shell cases kept on cached templates. |
| Real-git slow tests | `complete-merge`, `complete-clones-and-checks`, `delivery-run`, `hand-end`, `install` | Use cached templates (plus pure-decision moves in `complete-merge`) while keeping all real-git coverage. |
| Testing docs | `tests/TESTING.md` | Reconcile `tests/TESTING.md` with `govkit.yaml` (`reconcile-the-stale-60-s-180-s-limit-fig-20261215`) and document pristine `inRepo` template copying. |

## Kit text proof
not applicable: no kit text (cards, rules, preamble, templates, standards, or `govkit/text-limits.txt`) is added, removed, or changed.

## Simpler alternatives considered
- **Template caching alone (no pure-core conversions):** simpler, but Research `#298` estimates it only reaches ~200–250 s wall time because most runtime is spent running dozens of `git` subprocesses inside workflow routes for assertions that only test pure decision/formatting logic.
- **Single-process test isolation (`--test-isolation=none`) or hard-linked state copies:** faster startup/copying, but rejected because test files mutate `process.env`, module caches, and `built` exit hooks, and hard links break per-test filesystem isolation.

## Decisions

### Combined optimization measured once at delivery
- **Choice:** Apply per-process pristine `inRepo` template + extended `built` caching, pure-core conversions of decision/formatting subtests across the slowest mixed files, and `tests/TESTING.md` reconciliation in one change, letting the single delivery project check measure the combined wall-time result. Keep `govkit.yaml` and CI untouched and keep all real-git route, worktree, merge, clone, and fake-service tests intact.
- **Why:** Research `#298` showed 17 files account for 81.1% of file-time sum. Workers and planners do not run intermediate full-suite checks (`test-operations` standard), and hardcoding `--test-concurrency=4` in `govkit.yaml` would alter CI (Node 20.11, untested).
- **Rejected:** Running intermediate full-suite measurements during execution, converting real-git integration tests to mocks, or hardcoding `--test-concurrency=4` in `govkit.yaml`.

### Cross-process template cache deferred
- **Choice:** Use per-process template caching (`inRepo` template + `built`) rather than a cross-process shared cache.
- **Why:** Per-process caching has zero cross-process race or cleanup risk and already eliminates repeated setup within each file.
- **Rejected:** Building a shared cross-process cache now, which adds atomic-rename/cleanup complexity for an estimated 5–15 s saving.

## Risks and assumptions
- Assumes: `tests/govkit/code-boundaries.test.mjs` and `tests/govkit/code-limits.txt` pass with all converted pure tests (checked: Research `#298` confirmed the 20 `*-core.mjs` modules and 10 allowlisted pure modules are already in place on `main` at `25d06ce74`).
- Assumes: copying a pristine one-commit `main` repo contains no absolute paths inside `.git` that need rewriting (checked: Research `#298` verified plain `git init/config/add/commit` has no absolute paths; `built` continues to run `rewritePaths` for worktree/govkit states).
- Risk: converting a test from real-git to pure-core accidentally drops coverage of a shell-level git or filesystem edge case → only convert assertions that test pure decision, parsing, or formatting logic; keep every test that exercises git refs, worktrees, merges, clones, or subprocesses on real-git fixtures.
- Risk: wall time after all safe optimizations may land between 60 s and 180 s rather than strictly under 60 s → the item explicitly targets "under 60 seconds if attainable (as fast as possible without losing coverage)", so we report the exact measured wall time at delivery and never weaken coverage to force <60 s.

## How each scenario is shown
not applicable: `fast-test-suite-under-2m` changes no requirements or scenarios (tests are restructured for speed while kit behaviour stays identical).

## Not included
- Splitting library modules into zero-I/O pure cores (`govkit-pure-cores`, already merged on `main`).
- Packaging the refactoring workflow for hosted projects (`hosted-project-refactor-process`).
- Changing `govkit.yaml` concurrency or budgets, or splitting `complete-merge.test.mjs` into a new file.
- Single-process test isolation or hard-linked state copies.

## Research relied on
- `#298`: Profiled the full suite (327.4 s wall, 962.0 s file-time sum, 1,146 tests), ranked the 17 slowest files (81.1% of file-time sum), classified pure-core vs. template-repo candidates, recommended per-process pristine `inRepo` template + extended `built` caching + pure-core conversion, and recorded exact `govkit.yaml` / `tests/TESTING.md` figures and follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`.

## Tasks

### Tests
- Pristine `inRepo` template copy isolation and cleanup (`tests/govkit/built.test.mjs`) · protects against cross-test state leakage or leftover temp dirs (including on failure and process exit) when copying a cached pristine `main` repo · cheapest test because it runs in-process and in a short child process · Task 1.
- Pure-core decision/formatting tests across delivery, hand-over, action, open, follow-up, record, and loop suites · protects existing kit decision and formatting behaviour against regressions while removing unnecessary git subprocess setup · cheapest test because each calls zero-I/O `*-core.mjs` / `proof-results.mjs` functions directly in memory · Tasks 2–4.
- Retained real-git lifecycle tests on cached templates (`complete-merge`, `complete-clones-and-checks`, `delivery-run`, `hand-end`, `install`, and real-git portions of mixed files) · protects git refs, worktrees, merges, clones, and subprocess boundaries · cheapest faithful test because git/worktree behaviour requires a real repository; template caching removes repeated setup cost · Task 5.

### Documentation
- `tests/TESTING.md` · contributors and agents running or editing tests · policy and context · reconcile stale `60 s / 180 s / 720 s` figures and stale `deliver.test.mjs` exception with `govkit.yaml` (resolving follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`), and document the pristine `inRepo` template copy · Task 6.

### 1. Cache pristine `inRepo` template repo and extend shared `built` builders
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/action-shared.mjs`, `tests/govkit/built.test.mjs`
Read: none
Mechanical: ineligible: requires fixture caching design, isolation verification, and cleanup guarantees
Actions: none
- 1.1 `tests/govkit/fixtures.mjs`: lazily build one pristine one-commit `main` template repository per test process (removed on process exit) and have `inRepo` copy it via `fs.cpSync` instead of running `git init/config/add/commit` per call; keep full-copy isolation and `rmSync` cleanup.
- 1.2 `tests/govkit/flow.mjs`: ensure shared workflow builders accept plain-data arguments so `built` caches them across cases in the same file.
- 1.3 `tests/govkit/complete-shared.mjs`: ensure shared review/completion builders use plain-data `built` caching where safe.
- 1.4 `tests/govkit/hand-shared.mjs`: ensure shared hand-over builders use plain-data `built` caching where safe.
- 1.5 `tests/govkit/action-shared.mjs`: ensure shared action builders use plain-data `built` caching where safe.
- 1.6 `tests/govkit/built.test.mjs`: add tests verifying per-case `inRepo` isolation and cleanup (including on failure) and process-exit cleanup of the cached pristine template repo using the child-process pattern already in `built.test.mjs`.
Proof: `node --test tests/govkit/built.test.mjs` passes with 0 failures.
Where: a worker

### 2. Convert pure-decision tests in delivery suites to in-memory core calls
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit/deliver.test.mjs`
Read: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/proof-results.mjs`, `govkit/bin/lib/test-times.mjs`, `tests/govkit/fixtures.mjs`
Mechanical: ineligible: requires classifying pure-decision vs real-git subtests without dropping shell coverage
Actions: none
- 2.1 `tests/govkit/delivery-gates.test.mjs`: convert verdict, correction, preflight, and disposition decision subtests to call `deliver-core.mjs` / `complete-core.mjs` directly on plain strings; keep real-git gate tests on cached templates.
- 2.2 `tests/govkit/delivery-results.test.mjs`: convert inline reporter sample and timing/result decision subtests to call `deliver-core.mjs` / `test-times.mjs` directly in memory.
- 2.3 `tests/govkit/deliver.test.mjs`: convert pure decision/composition subtests (`mechanicalCheck`, `freshDecision`, `verdictFlag`, `chooseProof` in `deliver-core.mjs`; `commandsOf` in `proof-results.mjs`) to direct in-memory calls; keep real git-diff, project-check, and run-lifecycle tests on real-git fixtures.
Proof: `node --test tests/govkit/delivery-results.test.mjs` passes with 0 failures.
Where: a worker

### 3. Convert pure-decision tests in hand-over suites to in-memory core calls and `built` templates
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Read: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/finding-core.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/fixtures.mjs`
Mechanical: ineligible: requires classifying pure-decision vs fake-service/real-git subtests
Actions: none
- 3.1 `tests/govkit/hand-packets.test.mjs`: convert packet composition, splitting, size, and format subtests to call `hand-core.mjs` directly; move remaining real-git cases onto cached `built` templates.
- 3.2 `tests/govkit/hand-return.test.mjs`: convert result parsing, expected time, close decision, and pinned snapshot subtests to call `hand-core.mjs` directly; keep fake-`paseo` hand-flow tests on real-git fixtures.
- 3.3 `tests/govkit/hand-rereview.test.mjs`: convert pure rereview decision/packet subtests to call `hand-core.mjs` directly; keep real-git rereview lifecycle tests on cached `built` templates.
Proof: `node --test tests/govkit/hand-rereview.test.mjs` passes with 0 failures.
Where: a worker

### 4. Convert pure-decision tests in action, open, follow-up, record, and loop suites
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop-cli.test.mjs`
Read: `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/follow-up-core.mjs`, `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/loop-core.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`
Mechanical: ineligible: requires classifying pure-decision vs real-git subtests across 7 files
Actions: none
- 4.1 `tests/govkit/action-corrections.test.mjs`: convert remaining pure `nextDecision`, `reviewedPlanRefusal`, and route/disposition decision subtests to call `action-core.mjs`; keep route/commit/worktree tests on real-git fixtures.
- 4.2 `tests/govkit/action-intent.test.mjs`: convert pure start-admission and items decision subtests to call `action-core.mjs`; move remaining manual `inRepo` chains onto cached `built` templates.
- 4.3 `tests/govkit/open.test.mjs`: convert pure decision/input/refusal subtests to call cores; keep worktree/open route tests on cached templates.
- 4.4 `tests/govkit/follow-up.test.mjs`: convert listing, similarity, format, and count subtests to call `follow-up-core.mjs`; keep records-branch commit tests on real-git fixtures.
- 4.5 `tests/govkit/record.test.mjs`: convert validation and formatting subtests to call `record-core.mjs` / `records-core.mjs`; keep git-backed record tests on cached templates.
- 4.6 `tests/govkit/loop-hand.test.mjs`: convert pure queue/policy/attempt subtests to call `loop-core.mjs` / `action-core.mjs`.
- 4.7 `tests/govkit/loop-cli.test.mjs`: convert pure CLI formatting/policy subtests to call `loop-core.mjs` / `action-core.mjs`.
Proof: `node --test tests/govkit/record.test.mjs` passes with 0 failures.
Where: a worker

### 5. Optimize `complete-merge.test.mjs` and remaining slow real-git suites with cached templates
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/delivery-run.test.mjs`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/install.test.mjs`
Read: `tests/govkit/fixtures.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/flow.mjs`, `govkit/bin/lib/complete-core.mjs`
Mechanical: ineligible: requires optimizing real-git workflow setup without losing merge/clone/worktree/install coverage
Actions: none
- 5.1 `tests/govkit/complete-merge.test.mjs`: adopt cached `built` templates for repeated reviewed/ready starting states and move any pure-decision subtests to `complete-core.mjs`.
- 5.2 `tests/govkit/complete-clones-and-checks.test.mjs`: adopt cached `built` templates where safe while keeping real clone/remote/check coverage intact.
- 5.3 `tests/govkit/delivery-run.test.mjs`: adopt cached `built` templates where safe while keeping real delivery-run lifecycle coverage intact.
- 5.4 `tests/govkit/hand-end.test.mjs`: adopt cached `built` templates where safe while keeping real hand-end coverage intact.
- 5.5 `tests/govkit/install.test.mjs`: adopt cached `inRepo` template copies where safe while keeping real install/update coverage intact.
Proof: `node --test tests/govkit/install.test.mjs` passes with 0 failures.
Where: a worker

### 6. Reconcile `tests/TESTING.md` with `govkit.yaml`
Realizes: fast-test-suite-under-2m
Write: `tests/TESTING.md`
Read: `govkit.yaml`, `tests/govkit/code-boundaries.test.mjs`
Mechanical: ineligible: updates project testing documentation
Actions: none
- 6.1 `tests/TESTING.md`: update stale `60 s / 180 s / 720 s` limit figures to match `govkit.yaml` (`file_limit: 150`, `timeout: 360`, default hang ceiling `1,440`), remove the stale `deliver.test.mjs` 60.8 s exception from Limits list, keep the 2026-12-06 level rationale clearly historical, and note pristine `inRepo` template copying (resolving `reconcile-the-stale-60-s-180-s-limit-fig-20261215`).
Proof: `node --test tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
Where: a worker

### 7. Skip redundant `pristine()` git calls on fresh `inRepo` copies and add cached stage-snapshot builders
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/action-shared.mjs`, `tests/govkit/built.test.mjs`
Read: none
Mechanical: ineligible: requires careful pristine-token tracking and stage-snapshot caching without breaking isolation
Actions: none
- 7.1 `tests/govkit/fixtures.mjs`: track a pristine token/set for fresh `inRepo` copies (invalidated when `built` mutates or when a repo is not in the fresh set) so `built(repo, ...)` skips `pristine(repo)`'s 3 extra `git` subprocesses on untouched `inRepo` copies while still verifying `pristine(repo)` for non-fresh repos.
- 7.2 `tests/govkit/flow.mjs`: add cached stage-snapshot builders (`planned`, `executed`, `delivered`, `reviewed`) via `built()` so real-git tests copy a pre-built stage instead of replaying full workflow history per test.
- 7.3 `tests/govkit/complete-shared.mjs`: add cached `readyCompletion` / `reviewed` stage-snapshot builders via `built()`.
- 7.4 `tests/govkit/hand-shared.mjs`: add cached hand-over stage-snapshot builders via `built()`.
- 7.5 `tests/govkit/action-shared.mjs`: add cached action stage-snapshot builders via `built()`.
- 7.6 `tests/govkit/built.test.mjs`: verify fresh `inRepo` copies skip redundant `pristine()` checks while modified repos still trigger `pristine()` rejection.
Proof: `node --test tests/govkit/built.test.mjs` passes with 0 failures.
Where: a worker

### 8. Replace redundant real-git decision tests in complete and delivery suites with pure-core tests and stage snapshots
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/delivery-results.test.mjs`
Read: `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/proof-results.mjs`, `govkit/bin/lib/test-times.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/flow.mjs`
Mechanical: ineligible: requires auditing and replacing redundant real-git decision tests without losing real-git boundary coverage
Actions: none
- 8.1 `tests/govkit/complete-merge.test.mjs`: replace redundant real-git decision/refusal/formatting tests with direct `complete-core.mjs` tests, and move remaining real-git merge tests onto cached `readyCompletion`/`reviewed` stage snapshots.
- 8.2 `tests/govkit/complete-clones-and-checks.test.mjs`: replace redundant real-git decision tests with `complete-core.mjs` tests, and move remaining clone/worktree tests onto cached stage snapshots.
- 8.3 `tests/govkit/deliver.test.mjs`: replace redundant real-git decision/composition tests with direct `deliver-core.mjs` / `proof-results.mjs` tests, keeping focused real-git boundary tests on cached stage snapshots.
- 8.4 `tests/govkit/delivery-gates.test.mjs`: replace redundant real-git verdict/preflight/disposition tests with direct `deliver-core.mjs` / `complete-core.mjs` tests, keeping focused real-git gate tests on cached stage snapshots.
- 8.5 `tests/govkit/delivery-results.test.mjs`: replace redundant real-git reporter/timing tests with direct `deliver-core.mjs` / `test-times.mjs` tests.
Proof: `node --test tests/govkit/delivery-gates.test.mjs` passes with 0 failures.
Where: a worker

### 9. Replace redundant real-git decision tests in hand-over and delivery-run suites with pure-core tests and stage snapshots
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/delivery-run.test.mjs`
Read: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/finding-core.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/flow.mjs`
Mechanical: ineligible: requires replacing redundant real-git decision tests while preserving fake-service and lifecycle boundary tests
Actions: none
- 9.1 `tests/govkit/hand-packets.test.mjs`: replace redundant real-git packet composition/splitting/size tests with direct `hand-core.mjs` tests, keeping focused real-git tests on cached stage snapshots.
- 9.2 `tests/govkit/hand-return.test.mjs`: replace redundant real-git result-parsing/close-decision tests with direct `hand-core.mjs` tests, keeping focused fake-`paseo` lifecycle tests on cached stage snapshots.
- 9.3 `tests/govkit/hand-rereview.test.mjs`: replace redundant real-git rereview decision tests with direct `hand-core.mjs` tests, keeping focused real-git tests on cached stage snapshots.
- 9.4 `tests/govkit/hand-end.test.mjs`: move remaining real-git hand-end tests onto cached stage snapshots.
- 9.5 `tests/govkit/delivery-run.test.mjs`: replace pure run-state/decision tests with `deliver-core.mjs` tests and move remaining real-git lifecycle tests onto cached stage snapshots.
Proof: `node --test tests/govkit/hand-packets.test.mjs` passes with 0 failures.
Where: a worker

### 10. Replace redundant real-git decision tests in action, open, follow-up, record, and loop suites with pure-core tests and stage snapshots
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop-cli.test.mjs`
Read: `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/follow-up-core.mjs`, `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/loop-core.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/action-shared.mjs`
Mechanical: ineligible: requires replacing redundant real-git decision tests across 7 files while preserving git/worktree boundary tests
Actions: none
- 10.1 `tests/govkit/action-corrections.test.mjs`: replace redundant real-git decision/refusal tests with direct `action-core.mjs` tests, keeping focused route/commit/worktree boundary tests on cached stage snapshots.
- 10.2 `tests/govkit/action-intent.test.mjs`: replace redundant real-git admission/items decision tests with direct `action-core.mjs` tests, keeping focused real-git tests on cached stage snapshots.
- 10.3 `tests/govkit/open.test.mjs`: replace redundant real-git refusal/input tests with direct core tests, keeping focused worktree/open route tests on cached stage snapshots.
- 10.4 `tests/govkit/follow-up.test.mjs`: replace redundant real-git listing/similarity/format tests with direct `follow-up-core.mjs` tests, keeping focused records-branch commit tests on cached stage snapshots.
- 10.5 `tests/govkit/record.test.mjs`: replace redundant real-git validation/formatting tests with direct `record-core.mjs` / `records-core.mjs` tests, keeping focused git-backed tests on cached stage snapshots.
- 10.6 `tests/govkit/loop-hand.test.mjs`: replace redundant real-git queue/policy/attempt tests with direct `loop-core.mjs` / `action-core.mjs` tests.
- 10.7 `tests/govkit/loop-cli.test.mjs`: replace redundant real-git CLI formatting/policy tests with direct `loop-core.mjs` / `action-core.mjs` tests.
Proof: `node --test tests/govkit/action-corrections.test.mjs` passes with 0 failures.
Where: a worker
