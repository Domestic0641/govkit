# Evidence

## 1.1 Alone-measurement (design D5)

- **Claim:** each unpaused `tests/*.test.mjs` file, run alone three times, with the median kept; no paused file runs.
- **Command:** for each unpaused file, `node --import ./tests/support/git-isolation.mjs --test <file>` three times, wall-clock timed (`/tmp/osgk-meas/alone.sh`, recorded in `evidence/measurement/alone-raw.txt`; the file list is `evidence/measurement/alone-files.txt`). The list is every `tests/*.test.mjs` minus `PAUSED_TEST_FILES`, 22 files; none of the 9 paused files ran.
- **Quiet host:** the script waited for a 1-minute load average under 1.0 with no other `node --test` running: met after 120 s at load 0.96 (`evidence/measurement/alone-quiet.txt`). Host `instance-20260507-2257`, 4 CPUs, Node v22.23.3, 2026-11-15. The per-run load column reads about 2.0 during the run; the other sessions on this VPS and the measurement itself contribute to that, so treat times as upper-ish bounds.
- **Result:** all 66 runs exited 0. Times are whole-process wall-clock including Node start-up; the enforced lane times (task 3.3) use top-level test durations instead.

| File | Median alone (s) | Runs (s) |
| --- | --- | --- |
| tests/agent-action-runtime-platform.test.mjs | 0.32 | 0.32, 0.32, 0.33 |
| tests/confirm-frame-eval.test.mjs | 0.15 | 0.15, 0.15, 0.15 |
| tests/distribution-boundary.test.mjs | 0.14 | 0.14, 0.15, 0.14 |
| tests/documentation-target-review.test.mjs | 0.21 | 0.21, 0.27, 0.21 |
| tests/external-advisory-publication.test.mjs | 0.89 | 0.89, 0.89, 0.9 |
| tests/frame-cli-mode.test.mjs | 0.17 | 0.17, 0.17, 0.17 |
| tests/git-isolation.test.mjs | 0.21 | 0.21, 0.23, 0.21 |
| tests/governance-fact-catalog.test.mjs | 1.15 | 1.2, 1.15, 1.14 |
| tests/governed-publication-policy.test.mjs | 0.15 | 0.15, 0.15, 0.16 |
| tests/governed-workspace.test.mjs | 4.13 | 4.07, 4.35, 4.13 |
| tests/guidance-evaluation-harness.test.mjs | 0.31 | 0.31, 0.32, 0.31 |
| tests/improvement-organization.test.mjs | 0.23 | 0.23, 0.22, 0.23 |
| tests/integration-check.test.mjs | 4.05 | 3.9, 4.05, 4.22 |
| tests/line-endings.test.mjs | 0.15 | 0.15, 0.15, 0.17 |
| tests/local-residue.test.mjs | 0.14 | 0.16, 0.14, 0.14 |
| tests/openspec-feature-policy.test.mjs | 4.82 | 5.39, 4.71, 4.82 |
| tests/openspec-runtime.test.mjs | 0.44 | 0.45, 0.44, 0.44 |
| tests/osgk-release-bundle.test.mjs | 7.78 | 7.78, 6.87, 8.24 |
| tests/pi-trust.test.mjs | 0.16 | 0.16, 0.16, 0.17 |
| tests/pre-integration-selection.test.mjs | 1.12 | 1.13, 1.12, 1.09 |
| tests/roadmap-organization.test.mjs | 0.18 | 0.19, 0.18, 0.18 |
| tests/target-creation-check.test.mjs | 1.12 | 1.09, 1.12, 1.2 |
| **Sum of medians** | 28.0 | |

- **Limitation:** alone times are not the enforced condition (parallel, grouped by size); limits and the 20 s gate come from the lane runs in task 3.3. The slowest unpaused file alone is `osgk-release-bundle` at about 7.8 s.

## 2.1 Sizes and provisional limits

- **Claim:** every unpaused test file has a size; `TEST_LIMITS` holds only files that break a static rule.
- **Sizing rule:** `medium` when the file imports `child_process` or the Git isolation helper (or measured over 1 s), otherwise `small`: 10 small, 12 medium. Transitive spawning is not checked statically; the lane run (task 3.3) and the 2 s small timeout cover it.
- **Limits:** no file measured over the 60 s file default (slowest 7.8 s), so there are no `fileSeconds` entries. Four files run `git clone` and carry `exempt: ['clone']`: `external-advisory-publication`, `governed-workspace`, `integration-check`, `osgk-release-bundle` (real clone calls, verified by reading the matching lines).
- **Check:** `import('./scripts/test-inventory.mjs')` succeeds, `validateTestInventory()` returns `true`, `node scripts/test-rules.mjs --check` exits 0 (merge base has no `TEST_LIMITS`, so the ratchet starting state applies).

## 2.2 Rules module, static check and tests

- **Claim (Evidence table rows 1, 2, 3):** each static rule (`no-size`, `large-size`, `stale-size`, `small-spawn`, `nested-runner`, `clone`, `ratchet` including starting state, rename-as-new, lowered/removed pass, `ratchet-base-unresolved`) fires on a violating input and not on a clean or exempted one; the pure timing function reports over-budget, fails over-timeout, honours `fileSeconds`, and reports the lane without failing; the real repository passes.
- **Command:** `node --test tests/test-rules.test.mjs` → 21 pass, 0 fail, 0.23 s wall (limit 2 s). `node scripts/test-rules.mjs --check` → `static check passed`, exit 0.
- **Note:** the test file assembles forbidden patterns from pieces so the static check does not flag the file itself.
- **Limitation:** the `./osgk-test` warning path for an unresolved base is in the runner (`runTests`), not the pure function; it is observed in task 3.2.

## 3.1 Timing reporter and shared runner

- **Claim:** the runner (`runTests` in `scripts/test-rules.mjs`) runs the static check, refuses unsized files, runs one `node --test` per size with `--test-timeout` (2000 ms small, 20000 ms medium), reads per-file time from `scripts/test-timing-reporter.mjs` output, and prints the lane line.
- **Command:** `runTests({files: ['tests/test-rules.test.mjs'], ...})` → prints `running 1 small file(s), 2 s timeout per test`, `tests/test-rules.test.mjs: 0.0 s of 60 s`, `lane: 0.2 s of 300 s budget (reporting only)`; exit 0.
- **Fallback:** when no timing line exists for a selected file, the runner names it (`no timing recorded for <file>; its file limit was not checked`); per-test timeouts still apply. Covered by the unit test "a file with no timing is named".

## 3.2 Entry points use the runner

- **Claim (Evidence table rows 4, 6, 7):** `./osgk-test`, `./osgk-test --integration` and `node scripts/pre-integration-check.mjs` run under the rules and report timings; a file without a size is refused even with `OSGK_RUN_HEAVY=1`; no paused file runs.
- **Runs (outputs under `evidence/runs/`):**
  - `osgk-test.txt`: 10 small + 5 medium files, exit 0, lane 2.0 s.
  - `osgk-test-integration.txt`: 6 medium files (8 paused skipped), exit 0, lane 9.7 s.
  - `pre-integration-check.txt`: full suite in the staged tree, 11 small + 12 medium files (9 paused skipped), exit 0, lane 15.5 s of 300 s. An earlier unstaged run chose skip mode (only plan paths staged), so the output was regenerated after staging.
  - Paused files never ran: each output shows the `paused tests: skipped N heavy file(s)` line; no task sets `OSGK_RUN_HEAVY=1` except the refusal demonstration below.
- **Refusals (`evidence/runs/refusals.txt`):** (A) unresolved base with `failOnUnresolvedBase: false` (the `./osgk-test` setting) warns and runs, exit 0. (B) the same with `true` (pre-integration setting) prints `ratchet-base-unresolved` and runs no tests, exit 1. (C) a temporary untracked `tests/zz-temp-unsized.test.mjs` (removed afterwards, never committed) makes `./osgk-test` print `no-size` and run no tests, exit 1. (D) `OSGK_RUN_HEAVY=1 ./osgk-test --integration` refuses all 8 paused files in that tier by name and runs no tests, exit 1.
- **Method note:** the base-unresolved cases inject a resolver that returns `null` instead of deleting `refs/remotes/origin/HEAD`, which is shared with other checkouts.
- **Limitation:** the 2 unreported tests in the pre-integration run's medium group are skipped tests, not failures (`fail 0`).

## 3.3 Lane measurement and final limits (design D5)

- **Claim:** three enforced-style lane runs (small group then medium group, parallel within a group, `--test-timeout` 2000/20000 ms, the timing reporter) give per-file and per-test times; limits and the 20 s gate use these.
- **Raw output:** `evidence/measurement/lane-tests-raw.jsonl` (one JSON line per top-level test, plus one `{lane}` line per run) and `evidence/measurement/lane-raw.txt` (load at the start of each run: 0.83, 1.59, 1.73; the later two include the tail of my own previous run, so conditions were mostly quiet, not fully). An earlier set of three runs started at load 2.5-3.3 and was discarded and replaced by these after waiting 300 s for load under 1.0.
- **Result:** 522 top-level tests, 0 failures; lane wall-clock 12.0, 12.1, 12.7 s against the 300 s budget. Slowest single test 5.3 s (`openspec-feature-policy`, "isolated OpenSpec canaries…"), well under the 20 s gate, so no return to planning. Per-file time (sum of top-level tests) by run:

| File | Run 1 (s) | Run 2 (s) | Run 3 (s) | Max (s) |
| --- | --- | --- | --- | --- |
| tests/agent-action-runtime-platform.test.mjs | 0.20 | 0.19 | 0.20 | 0.20 |
| tests/confirm-frame-eval.test.mjs | 0.01 | 0.01 | 0.01 | 0.01 |
| tests/distribution-boundary.test.mjs | 0.03 | 0.02 | 0.02 | 0.03 |
| tests/documentation-target-review.test.mjs | 0.10 | 0.10 | 0.11 | 0.11 |
| tests/external-advisory-publication.test.mjs | 0.87 | 0.81 | 0.85 | 0.87 |
| tests/frame-cli-mode.test.mjs | 0.01 | 0.01 | 0.01 | 0.01 |
| tests/git-isolation.test.mjs | 0.08 | 0.08 | 0.09 | 0.09 |
| tests/governance-fact-catalog.test.mjs | 1.30 | 1.26 | 1.27 | 1.30 |
| tests/governed-publication-policy.test.mjs | 0.03 | 0.03 | 0.03 | 0.03 |
| tests/governed-workspace.test.mjs | 3.95 | 3.89 | 4.00 | 4.00 |
| tests/guidance-evaluation-harness.test.mjs | 0.18 | 0.17 | 0.19 | 0.19 |
| tests/improvement-organization.test.mjs | 0.16 | 0.17 | 0.16 | 0.17 |
| tests/integration-check.test.mjs | 3.96 | 3.90 | 4.07 | 4.07 |
| tests/line-endings.test.mjs | 0.00 | 0.00 | 0.00 | 0.00 |
| tests/local-residue.test.mjs | 0.00 | 0.00 | 0.00 | 0.00 |
| tests/openspec-feature-policy.test.mjs | 5.10 | 4.99 | 5.31 | 5.31 |
| tests/openspec-runtime.test.mjs | 0.34 | 0.31 | 0.33 | 0.34 |
| tests/osgk-release-bundle.test.mjs | 4.82 | 4.88 | 5.27 | 5.27 |
| tests/pi-trust.test.mjs | 0.05 | 0.04 | 0.04 | 0.05 |
| tests/pre-integration-selection.test.mjs | 1.03 | 0.95 | 1.29 | 1.29 |
| tests/roadmap-organization.test.mjs | 0.09 | 0.10 | 0.13 | 0.13 |
| tests/target-creation-check.test.mjs | 1.02 | 1.04 | 1.11 | 1.11 |
| tests/test-rules.test.mjs | 0.01 | 0.01 | 0.01 | 0.01 |

- **Final limits:** every file's maximum (5.3 s at most) is far below the 60 s default, so no `fileSeconds` entry is warranted. Setting one would add a ratchet entry for no gain. Final `TEST_LIMITS` therefore holds only the four `clone` exemptions from task 2.1.
- **Explaining the rise from 175 s to 520 s (for `docs/testing.md`):** the unpaused lane now takes about 12 s (about 28 s with each file run alone, Node start-up included). The 2026-11-12 paused files accounted for the rest of the 520 s; their pre-pause times are the ones recorded in `docs/testing.md` and were not re-run. What stays unknown: the exact per-file split of the 175 s figure on 2026-11-02, and the cost of module load time, which the sum of top-level durations excludes.

## 3.4 Paused-tests wording

- **Claim:** `scripts/paused-tests.mjs` no longer suggests running paused files.
- **Check:** `./osgk-test --integration` stderr now reads `paused tests: skipped 8 heavy file(s); they stay unrun until they are fixed or deleted`; no `OSGK_RUN_HEAVY` text. Exit 0. The header comment now states the owner's decision and that the runner refuses unsized files. The `evidence/runs/` outputs from task 3.2 pre-date this rewording and still show the old line.

## 4.1 Documentation

- **Claim:** `docs/testing.md` states the binding rules per the Documentation Plan and no longer advises running paused files.
- **Changes:** intro points to "Test rules" first; new group row `test-rules`; new "Test rules" section (causes, sizes and budgets, budget versus timeout, entry rule and limits list, static rules and their limitation, how the entry points run) with a "Measurements, 2026-11" subsection (summary, date, host, no table); "Paused heavy tests" now records the owner's 2026-11-15 decision, states that no check covers those areas meanwhile and that the runner refuses unsized files; the "run by hand" and "undo the pause" advice is removed.
- **Check:** `node --test tests/documentation-target-review.test.mjs` → 2 pass, 0 fail. `grep` finds `OSGK_RUN_HEAVY` once in the doc, only to say the runner refuses paused files even with it set.
- **Departure from the plan:** the measurements subsection names the `test-rules` change's `evidence.md` in plain text instead of linking it, because the change moves to `openspec/changes/archive/<date>-test-rules/` on completion and a link to the active path would break; the date is unknown now.
- **Same-context rewrite:** `docs/testing.md` additions and the reworded comments in `scripts/paused-tests.mjs`, `osgk-test` and `scripts/pre-integration-check.mjs` were written in plain terms and re-read against the documentation rules (what a rule is, its number and its reason; no unexplained abbreviations; one claim per sentence). No meaning of the accepted plan was changed by the rewrite.

## 5.1 Delivery closure

- **Claim:** the change validates and the full change lane passes with the rules enforced.
- **Commands and results:** `openspec validate test-rules --strict` → `Change 'test-rules' is valid`. `node scripts/pre-integration-check.mjs` on the staged delivery → full suite, 11 small + 12 medium files (9 paused skipped), 59 + 115 tests, 0 failures, generated-catalog check passed, exit 0; `lane: 12.6 s of 300 s budget (reporting only)` (`evidence/runs/pre-integration-check-final.txt`). `git diff --cached --check` clean after trailing whitespace in captured Git hints was stripped from the saved logs.
- **Limitation:** the limits ratchet compared against a merge base with no `TEST_LIMITS` (starting state), so the add/raise/widen failure paths are proved by unit tests, not by a real branch comparison.

## Pre-integration check (before the `execute:` commit)

```text
pre-integration check: pass
tree: 4ee4ac494a9532221aee780025bb7a01c4f18ff4
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 13027ms
output tail:
test-rules: lane: 12.8 s of 300 s budget (reporting only)
pre-integration check: mode=full base=b438a26b567961648e517c6201eb2b55138a8753 (docs/testing.md is outside the untested paths)
```

The recorded tree is the staged delivery before this record was added.

## Change Review round 1 corrections (RF1–RF7)

- **RF1:** deleted the stray `item.` line in `docs/testing.md` ("Entry rule and the limits list").
- **RF2:** the Measurements paragraph now says the alone figure (about 28 s) covers the 22 unpaused files then present, and the lane figure (about 12 s) covers 23 files with `tests/test-rules.test.mjs` added.
- **RF3:** `resolveBaseLimits` no longer imports the base inventory. New pure `parseBaseLimits(text)` finds the `TEST_LIMITS` literal and evaluates only that literal in an empty `node:vm` context (JSON round trip), returning `'absent'` when there is no export and `null` when the value is not a plain literal. The temporary directory and file write are gone. `docs/testing.md` states that the rest of the inventory may import anything and that `TEST_LIMITS` must stay a plain literal. Unit test: `parseBaseLimits` (an inventory with an import, empty literal, absent, non-literal, call inside the literal).
- **RF4:** the `--check` main guard now compares `realpathSync` paths, as `scripts/pre-integration-check.mjs` does. Observed: running the script through an absolute symlink in `/tmp` prints `static check passed`.
- **RF5:** `docs/testing.md` says a `ratchet` failure has no override: fix the test, or change the limits through a governed plan that edits the rule; the `ratchet` bullet points to it. The title is now "Test rules, test groups and proportional maintenance" (Documentation Plan).
- **RF6:** `RE_NESTED` now also matches `import test, {run} from 'node:test'`. New rule `stale-limit` flags `TEST_LIMITS` entries for missing or paused files. Unit tests added for each; both are listed in the docs' static-check list.
- **RF7 (disclosed departure, no effect):** lane runs 2 and 3 of task 3.3 started at load 1.59 and 1.73, which did not meet D5's quiet-host rule. No `fileSeconds` limit was set from them, and the slowest single test (5.3 s) is far below the 20 s gate, so no limit or gate decision depends on those runs.
- **Checks:** `node --test tests/test-rules.test.mjs` → 23 pass, 0 fail; `node scripts/test-rules.mjs --check` → `static check passed`; `./osgk-test` → exit 0, lane 2.6 s of 300 s.

## Pre-integration check (round 1 corrections, before the `execute:` commit)

```text
pre-integration check: pass
tree: 2199c4c73ccced902838fe8eefc160e62977025f
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 13164ms
output tail:
test-rules: lane: 13.0 s of 300 s budget (reporting only)
pre-integration check: mode=full base=b438a26b567961648e517c6201eb2b55138a8753 (docs/testing.md is outside the untested paths)
```

The recorded tree is the staged correction before this record was added. It supersedes the earlier `pass` record for the corrected tree.

## Change Complete: origin item and practice archive

- **Origin item:** `roadmaps/test-suite-standards/roadmap.md` Item 1 (`test-rules`). Target T = `b438a26b567961648e517c6201eb2b55138a8753`. The file at T equals the branch file. Preparation-entry bytes were preserved before the edit.
- **Edit unit:** the single line `- **Status:** Proposed.` is replaced by `- **Status:** Done; [test-rules](../../openspec/changes/archive/2026-11-15-test-rules/).`
- **Practice archive:** `openspec-archive-rehearsal.mjs --change test-rules --target-ref b438a26b5 --run-integration-check --roadmap-file roadmaps/test-suite-standards/roadmap.md` returned `passed`. No whitespace findings and no `specCombination` mismatch.

```text
pre-integration check: pass
tree: df12b89af9ac0f1bad4dce3f9702fc0f3de9cba8
target: b438a26b567961648e517c6201eb2b55138a8753
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 17677ms
```

## Change Complete: archive result

- **Archive:** `node .openspec-kit/bin/openspec-native.mjs archive test-rules --json --yes` ran once. Archived as `openspec/changes/archive/2026-11-15-test-rules`; `specsUpdated: true`; 7 requirements added to the new capability `openspec/specs/repository-test-limits/spec.md`; none modified, removed or renamed; no warnings.
- **Comparison:** `openspec-archive-rehearsal.mjs --change test-rules --compare-synced <saved rehearsal JSON>` returned `passed`; no archive divergence.
- **State:** the active `openspec/changes/test-rules/` no longer exists. No incoming links to the active path exist and the archived change has no repository-relative Markdown links, so no link rewrite was needed.
- **Roadmap:** the only roadmap write is the Item 1 Status entry in `roadmaps/test-suite-standards/roadmap.md`, now `Done; [test-rules](../../openspec/changes/archive/2026-11-15-test-rules/)`. Other items are Proposed, so no roadmap output beyond this entry arises. The Done edit alone is not a material consequence, so no Roadmap Develop follow-up.
- **Paseo workspace:** `wks_fc5d69f0ce48f4fa` and its worktree are retained.
