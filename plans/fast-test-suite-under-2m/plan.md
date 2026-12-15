# Plan: fast-test-suite-under-2m

Items: fast-test-suite-under-2m
Risk: middle: Rewrites test files across tests/govkit/ and shared test fixtures to use in-memory pure cores and cached template repositories while preserving test coverage, isolation, and kit behaviour.
Openness: middle: Research #298 profiled the full suite, ranked the 17 slowest files (81.1% of file-time sum), mapped pure-core conversion candidates, and settled the template-repo caching and budget-reconciliation design. · raised: The item allows several distinct optimization approaches (pure-core conversions, template caching, and fixture tuning); Research #298 settled our chosen design.
Reach: high: Touches shared test fixtures (`tests/govkit/fixtures.mjs`, `flow.mjs`, `*-shared.mjs`), up to 18 slow test files in `tests/govkit/`, `govkit.yaml` (if concurrency/budgets are tightened), and `tests/TESTING.md`.

## Executive summary
- Speed up the full `tests/govkit/*.test.mjs` project check from ~327–361 s wall time (962 s file-time sum across 1,146 tests) as close to or under 60 s as attainable without losing test coverage, process isolation, or real-git verification.
- Add a per-process pristine `main` template repository copy in `tests/govkit/fixtures.mjs` for `inRepo`, and extend `built` state caching to the remaining slow files that still rebuild workflow states from scratch per test.
- Convert pure-decision, formatting, and text-composition test cases in the slowest mixed test files (`delivery-gates`, `delivery-results`, `deliver`, `hand-packets`, `hand-return`, `hand-rereview`, `action-corrections`, `action-intent`, `open`, `follow-up`, `record`, `loop-hand`, `loop-cli`) to call the zero-I/O `govkit/bin/lib/*-core.mjs` modules directly in memory, while keeping real-git route, worktree, merge, clone, and fake-service tests intact.
- Reconcile `tests/TESTING.md` with `govkit.yaml` (`file_limit: 150`, `timeout: 360`, default ceiling `1440`, clear stale `deliver.test.mjs` exception) to close open follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`, and tighten `govkit.yaml` budgets only if the measured post-optimization run safely supports lower limits.
- Left out: single-process test isolation (risks cross-file `process.env`/module-cache interference), hard-linked state copies, weakening or deleting real-git shell coverage just to hit a number, and hosted-project refactoring (`hosted-project-refactor-process`).

## Parts affected
- `tests/govkit/fixtures.mjs`: cache one pristine `main` template repo per test process for `inRepo` copies (replacing 4 git subprocesses per call) and optimize `rewritePaths` if profiling shows it is a bottleneck · used by: all `tests/govkit/*.test.mjs` files.
- `tests/govkit/flow.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/action-shared.mjs`: extend plain-argument `built` state builders for reuse across slow test files · used by: real-git workflow tests in `tests/govkit/`.
- `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop-cli.test.mjs`: convert pure-decision/formatting subtests to call `govkit/bin/lib/*-core.mjs` directly in memory and reuse `built` templates for remaining real-git cases · used by: `govkit.yaml` project check and CI.
- `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/delivery-run.test.mjs`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/install.test.mjs`: adopt cached `inRepo`/`built` templates (and split `complete-merge.test.mjs` if needed so no single file caps wall time above the target) while keeping all real-git merge/clone/worktree/install coverage · used by: `govkit.yaml` project check and CI.
- `govkit.yaml`: optionally add `--test-concurrency=4` (only if measured faster on this 4-core host) and lower `check.timeout` / `check.file_limit` to match the measured post-optimization suite · used by: `bin/govkit` delivery checks and `.github/workflows/check.yml`.
- `tests/TESTING.md`: reconcile stale `60 s / 180 s / 720 s` figures and stale `deliver.test.mjs` exception with `govkit.yaml` (resolving `reconcile-the-stale-60-s-180-s-limit-fig-20261215`) · used by: contributors and agents reading testing rules.
- Evidence read: timed full-suite run (`1,146` tests, `327.4 s` wall, `962.0 s` file-time sum, `0` failures), `plans/govkit-pure-cores/test-times.json` (`360.7 s` wall), micro-benchmarks of `inRepo`/`fs.cpSync`/`git commit`/`looks`, `govkit.yaml`, `tests/TESTING.md`, and follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215` (all in Research `#298`).

## Actions that need a yes
- none: all edits stay inside this change's worktree and branch; no external writes, installs, pushes, or limit raises are needed.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Shared fixtures | `tests/govkit/fixtures.mjs` | Lazy per-process pristine `main` template repo copied by `inRepo` instead of `git init/config/add/commit` per call; keep full-copy isolation and cleanup. |
| Shared builders | `tests/govkit/flow.mjs`, `*-shared.mjs` | Plain-data `built` builders reused by slow files (`action-intent`, `hand-*`, `follow-up`, `record`, `complete-*`). |
| Mixed slow tests | 13 slow `tests/govkit/*.test.mjs` files | Pure-decision/formatting cases moved to direct `*-core.mjs` calls; real-git shell cases kept on cached templates. |
| Real-git slow tests | `complete-merge`, `complete-clones-and-checks`, `delivery-run`, `hand-end`, `install` | Use cached templates; split `complete-merge.test.mjs` (105.6 s) if needed so no single file bottlenecks parallel wall time. |
| Budgets & docs | `tests/TESTING.md`, `govkit.yaml` | Reconcile `tests/TESTING.md` with `govkit.yaml` (`reconcile-the-stale-60-s-180-s-limit-fig-20261215`); tune runner concurrency / lower budgets only on measurement. |

## Kit text proof
not applicable: no kit text (cards, rules, preamble, templates, standards, or `govkit/text-limits.txt`) is added, removed, or changed.

## Simpler alternatives considered
- **Template caching and runner tuning alone (no pure-core conversions):** simpler, but Research `#298` estimates it only reaches ~200–250 s wall time because most runtime is spent running dozens of `git` subprocesses inside workflow routes for assertions that only test pure decision/formatting logic.
- **Single-process test isolation (`--test-isolation=none`) or hard-linked state copies:** faster startup/copying, but rejected because test files mutate `process.env`, module caches, and `built` exit hooks, and hard links break per-test filesystem isolation.

## Decisions

### Staged optimization without sacrificing real-git coverage
- **Choice:** Stage the work in three measured passes: (1) pristine `inRepo` template + extended `built` caching + splitting `complete-merge.test.mjs` if it remains the wall-time bottleneck, (2) pure-core conversions of decision/formatting tests in the 13 slowest mixed files, and (3) optional runner concurrency (`--test-concurrency=4`) and budget tightening in `govkit.yaml` + `tests/TESTING.md` reconciliation. Keep all real-git route, worktree, merge, clone, and fake-service tests intact.
- **Why:** Research `#298` showed 17 files account for 81.1% of file-time sum and `complete-merge.test.mjs` alone is 105.6 s (capping wall time regardless of other gains). Staging lets us measure real gains and stop before trading away real-git shell coverage just to chase an arbitrary number.
- **Rejected:** Converting real-git integration tests to mocks or adding a cross-process mutable cache upfront, which risks losing shell-behaviour coverage or introducing parallel-process races.

### Cross-process template cache deferred
- **Choice:** Use per-process template caching (`inRepo` template + `built`) first; only add an atomic read-only cross-process cache if wall time after passes (1)–(2) still leaves substantial duplicate state-building across files.
- **Why:** Per-process caching has zero cross-process race or cleanup risk and already eliminates repeated setup within each file.
- **Rejected:** Building a shared cross-process cache in pass 1, which adds atomic-rename/cleanup complexity for an estimated 5–15 s saving.

## Risks and assumptions
- Assumes: `tests/govkit/code-boundaries.test.mjs` and `tests/govkit/code-limits.txt` pass with all converted pure tests and any split test files (checked: Research `#298` confirmed the 20 `*-core.mjs` modules and 10 allowlisted pure modules are already in place on `main` at `25d06ce74`).
- Assumes: copying a pristine one-commit `main` repo contains no absolute paths inside `.git` that need rewriting (checked: Research `#298` verified plain `git init/config/add/commit` has no absolute paths; `built` continues to run `rewritePaths` for worktree/govkit states).
- Risk: converting a test from real-git to pure-core accidentally drops coverage of a shell-level git or filesystem edge case → only convert assertions that test pure decision, parsing, or formatting logic; keep every test that exercises git refs, worktrees, merges, clones, or subprocesses on real-git fixtures.
- Risk: wall time after all safe optimizations may land between 60 s and 180 s rather than strictly under 60 s → the item explicitly targets "under 60 seconds if attainable (as fast as possible without losing coverage)", so we report the exact measured wall time and never weaken coverage to force <60 s.

## How each scenario is shown
not applicable: `fast-test-suite-under-2m` changes no requirements or scenarios (tests are restructured for speed while kit behaviour stays identical).

## Not included
- Splitting library modules into zero-I/O pure cores (`govkit-pure-cores`, already merged on `main`).
- Packaging the refactoring workflow for hosted projects (`hosted-project-refactor-process`).
- Single-process test isolation or hard-linked state copies.
- Raising any test-suite budget or moving tests to a slow lane.

## Research relied on
- `#298`: Profiled the full suite (327.4 s wall, 962.0 s file-time sum, 1,146 tests), ranked the 17 slowest files (81.1% of file-time sum), classified pure-core vs. template-repo candidates, recommended per-process pristine `inRepo` template + extended `built` caching + staged pure-core conversion, and recorded exact `govkit.yaml` / `tests/TESTING.md` figures and follow-up `reconcile-the-stale-60-s-180-s-limit-fig-20261215`.

## Tasks

### Tests
- Pristine `inRepo` template copy isolation and cleanup (`tests/govkit/built.test.mjs`) · protects against cross-test state leakage or leftover temp dirs when copying a cached pristine `main` repo · cheapest test because it runs in-process on two temp copies · Task 1.
- Pure-core decision/formatting tests across delivery, hand-over, action, open, follow-up, record, and loop suites · protects existing kit decision and formatting behaviour against regressions while removing unnecessary git subprocess setup · cheapest test because each calls zero-I/O `*-core.mjs` functions directly in memory · Tasks 2–4.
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
- 1.6 `tests/govkit/built.test.mjs`: add a focused test verifying `inRepo` copies are isolated from each other and leave no leftover temp directories.
Proof: `node --test tests/govkit/built.test.mjs` passes with 0 failures.
Where: a worker

### 2. Convert pure-decision tests in delivery suites to in-memory core calls
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit/deliver.test.mjs`
Read: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/test-times.mjs`, `tests/govkit/fixtures.mjs`
Mechanical: ineligible: requires classifying pure-decision vs real-git subtests without dropping shell coverage
Actions: none
- 2.1 `tests/govkit/delivery-gates.test.mjs`: convert verdict, correction, preflight, and disposition decision subtests to call `deliver-core.mjs` / `complete-core.mjs` directly on plain strings; keep real-git gate tests on cached templates.
- 2.2 `tests/govkit/delivery-results.test.mjs`: convert inline reporter sample and timing/result decision subtests to call `deliver-core.mjs` / `test-times.mjs` directly in memory.
- 2.3 `tests/govkit/deliver.test.mjs`: convert pure decision/composition subtests (`mechanicalCheck`, `freshDecision`, `verdictFlag`, `chooseProof`, `commandsOf`) to call `deliver-core.mjs` directly; keep real git-diff, project-check, and run-lifecycle tests on real-git fixtures.
Proof: `node --test tests/govkit/delivery-gates.test.mjs tests/govkit/delivery-results.test.mjs tests/govkit/deliver.test.mjs` passes with 0 failures.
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
Proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/hand-rereview.test.mjs` passes with 0 failures.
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
Proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/open.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/record.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/loop-cli.test.mjs` passes with 0 failures.
Where: a worker

### 5. Optimize `complete-merge.test.mjs` and remaining slow real-git suites with cached templates
Realizes: fast-test-suite-under-2m
Write: `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/delivery-run.test.mjs`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/install.test.mjs`
Read: `tests/govkit/fixtures.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/flow.mjs`
Mechanical: ineligible: requires optimizing real-git workflow setup without losing merge/clone/worktree/install coverage
Actions: none
- 5.1 `tests/govkit/complete-merge.test.mjs`: adopt cached `built` templates for repeated reviewed/ready starting states and move any pure-decision subtests to `complete-core.mjs` so this file is no longer a 105 s single-file wall-time bottleneck.
- 5.2 `tests/govkit/complete-clones-and-checks.test.mjs`: adopt cached `built` templates where safe while keeping real clone/remote/check coverage intact.
- 5.3 `tests/govkit/delivery-run.test.mjs`: adopt cached `built` templates where safe while keeping real delivery-run lifecycle coverage intact.
- 5.4 `tests/govkit/hand-end.test.mjs`: adopt cached `built` templates where safe while keeping real hand-end coverage intact.
- 5.5 `tests/govkit/install.test.mjs`: adopt cached `inRepo` template copies where safe while keeping real install/update coverage intact.
Proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/delivery-run.test.mjs tests/govkit/hand-end.test.mjs tests/govkit/install.test.mjs` passes with 0 failures.
Where: a worker

### 6. Reconcile `tests/TESTING.md` with `govkit.yaml` and tune `govkit.yaml` concurrency if measured faster
Realizes: fast-test-suite-under-2m
Write: `tests/TESTING.md`, `govkit.yaml`
Read: `tests/govkit/code-boundaries.test.mjs`
Mechanical: ineligible: updates project testing documentation and check settings
Actions: none
- 6.1 `tests/TESTING.md`: update stale `60 s / 180 s / 720 s` limit figures to match `govkit.yaml` (`file_limit: 150`, `timeout: 360`, default hang ceiling `1,440` or lower if tightened), remove the stale `deliver.test.mjs` 60.8 s exception from Limits list, keep the 2026-12-06 level rationale clearly historical, and note pristine `inRepo` template copying (resolving `reconcile-the-stale-60-s-180-s-limit-fig-20261215`).
- 6.2 `govkit.yaml`: keep limits unchanged or lower `check.timeout` / `check.file_limit` only if supported by measurement; add `--test-concurrency=4` only if a single measured run is faster without contention.
Proof: `node --test tests/govkit/code-boundaries.test.mjs` passes with 0 failures and `tests/TESTING.md` limit figures match `govkit.yaml`.
Where: a worker
