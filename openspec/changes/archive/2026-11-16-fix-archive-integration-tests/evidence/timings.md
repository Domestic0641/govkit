# Timings

Before (task 0.1, `evidence/profile.md`, `evidence/lane-baseline.log`): the four files took 147 + 154 + 94 + 39.5 = about 435 s alone; the lane had 84 tests in 12.7 s because the files were paused.

After (`./osgk-test --integration`, full output in `evidence/lane-final.log`, host load average 1-3 before the run; file time = the runner's per-file line, files running in parallel on 4 CPUs). All 22 files:

| File | Seconds |
| --- | --- |
| `tests/branch-cleanup-families.test.mjs` | 7.8 |
| `tests/branch-cleanup-removal.test.mjs` | 4.6 |
| `tests/branch-cleanup.test.mjs` | 5.3 |
| `tests/default-branch-integration-lineage.test.mjs` | 7.6 |
| `tests/default-branch-integration-removal.test.mjs` | 7.8 |
| `tests/default-branch-integration.test.mjs` | 7.3 |
| `tests/openspec-archive-rehearsal-captured-evidence.test.mjs` | 5.8 |
| `tests/openspec-archive-rehearsal-combination.test.mjs` | 7.0 |
| `tests/openspec-archive-rehearsal-conflicts.test.mjs` | 7.7 |
| `tests/openspec-archive-rehearsal-declared-check.test.mjs` | 7.1 |
| `tests/openspec-archive-rehearsal-divergence.test.mjs` | 3.5 |
| `tests/openspec-archive-rehearsal-eof-retry.test.mjs` | 7.5 |
| `tests/openspec-archive-rehearsal-final-check.test.mjs` | 2.0 |
| `tests/openspec-archive-rehearsal-hints-and-check.test.mjs` | 4.8 |
| `tests/openspec-archive-rehearsal-invalid-evidence.test.mjs` | 7.0 |
| `tests/openspec-archive-rehearsal-mixed-endings.test.mjs` | 5.5 |
| `tests/openspec-archive-rehearsal-recovery.test.mjs` | 4.9 |
| `tests/openspec-archive-rehearsal-restoration.test.mjs` | 5.5 |
| `tests/openspec-archive-rehearsal-roadmap-evidence.test.mjs` | 6.6 |
| `tests/openspec-archive-rehearsal-roadmap-tracked.test.mjs` | 6.1 |
| `tests/openspec-archive-rehearsal.test.mjs` | 5.5 |
| `tests/openspec-archive-transaction.test.mjs` | 6.6 |

Summed file time: **133.5 s across 22 files**, against the 100 s target. The target is missed. The sum is inflated by the parallel run; the same tests run alone sum to about 90 s of test time plus about 0.3 s of start-up per file. Longest single test about 6.2 s.

Per group against the design's per-group guidance (design.md, Time target):

| Group | Files | Summed seconds | Guidance | Result |
| --- | --- | --- | --- | --- |
| `branch-cleanup` | 3 | 17.7 | 20 | within |
| `default-branch-integration` | 3 | 22.7 | 25 | within |
| `openspec-archive-rehearsal` | 15 | 86.5 | 40 | over by 46.5 |
| `openspec-archive-transaction` | 1 | 6.6 | 15 | within |

The whole miss comes from the rehearsal group: its 42 tests run alone sum to about 70 s before the split and each of its 15 files pays Node and runtime start-up and fixture set-up again.

Lane: 56.4 s of the 300 s budget (timeout 600 s) for 161 tests (159 pass, 0 fail, 2 skipped). The lane guidance of about 40 s is missed. Both misses go to Human Acceptance and are not treated as failures. No over-budget line names these files; no `TEST_LIMITS` entry.

Why 22 files: the runner's `--test-timeout` (20 s for medium) also covers a whole file, so the 60 s per-file limit is unreachable (`scripts/test-rules.mjs:187`). The first lane run failed three files that took 20 s; a second layout with files of 10-12 s alone failed twice more under a loaded host (load average about 6 from other sessions). The final layout keeps every file at 7.8 s or less in the lane run (about 2.5x margin). The owner accepted this layout as the design's Decision 6 fallback (findings.md, Round 1, CR2 decision "a"); the runner defect is to be captured as a separate improvement. Fixtures are in `tests/support/`.


## CR5 re-measurement (rehearsal files reduced from 15 to 12)

Change Review CR5 found the rehearsal group at 86.5 s against 40 s. The rehearsal tests were rebuilt to run fewer `rehearse()`/CLI calls (each costs about 1.3 s: three runtime spawns of 350-470 ms) and to call `checkTree` in-process on a committed archive stand-in (`prepareArchive` in `tests/support/rehearsal-fixture.mjs`) for the whitespace, hint, preserved-evidence and EOF-boundary claims. Measured with `./osgk-test --integration`, host load average about 1 before the run, full output in `evidence/lane-final.log` (replaces the earlier run). 26 medium files ran, 0 failures.

| Group | Files | Summed seconds before | Summed seconds now | Guidance |
| --- | --- | --- | --- | --- |
| `branch-cleanup` | 3 | 17.7 | 17.8 | 20 |
| `default-branch-integration` | 3 | 22.7 | 20.8 | 25 |
| `openspec-archive-rehearsal` | 12 | 86.5 | 53.6 | 40 |
| `openspec-archive-transaction` | 1 | 6.6 | 6.2 | 15 |
| All | 19 | 133.5 | 98.4 | about 100 |

Rehearsal files now (seconds): captured-evidence 4.2, combination 5.1, conflicts 5.0, eof-retry 6.4, final-check 2.7, hints-and-check 4.3, mixed-endings 4.1, recovery 3.5, restoration 5.8, roadmap-evidence 5.3, roadmap-tracked 5.0, `openspec-archive-rehearsal` 2.2. Longest file 6.4 s, so the 20 s whole-file timeout keeps about 3x margin.

Lane: 43.0 s (was 56.4 s) for the 26 files. Result: total about 100 s met (98.4 s); rehearsal group 53.6 s against 40 s not met (over by 13.6 s); lane 43.0 s against about 40 s not met (over by 3 s). Further cuts would delete real-archive coverage, because each remaining file's time is dominated by the runtime spawns inside the tests that exercise real archives.

Claim changes: only AE-7 is deleted. Merged onto one run: CLI + function roadmap conflict (roadmap-evidence, roadmap-tracked), accepted + ordinary captured-evidence views, EOF eligible/ambiguous/CR LF change artifacts, restoration and divergence (now one test in restoration), declared-check cases (into hints-and-check). Moved in-process (`checkTree` on a stand-in): whitespace hints, preserved-evidence validation, standalone final check, whitespace EOF diagnostic. The conflict-classification `rehearse()` repeats and the "same requirement" combination mode are covered by the classification tests (judgment class) rather than a second real rehearsal.

### Owner decision on the residual (CR5)

The owner accepted the residual: rehearsal group 53.6 s against 40 s guidance and lane 43.0 s against about 40 s guidance. Both targets are recorded as **waived**, not passed. Source: the owner waiver recorded in `findings.md` Round 3 ("I'll waive it", 2026-11-16, planner session). The total target (98.4 s against about 100 s) is met. No real-archive coverage is deleted.
