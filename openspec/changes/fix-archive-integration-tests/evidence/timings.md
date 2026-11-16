# Timings

Before (task 0.1, `evidence/profile.md`, `evidence/lane-baseline.log`): the four files took 147 + 154 + 94 + 39.5 = about 435 s alone; the lane had 84 tests in 12.7 s because the files were paused.

After (final `./osgk integration-check run`, `evidence/integration-check-final.log`, host load 2-4; file time = sum of top-level test durations, files running in parallel on 4 CPUs):

| File | Seconds |
| --- | --- |
| `tests/openspec-archive-rehearsal-captured-evidence.test.mjs` | 5.8 |
| `tests/openspec-archive-rehearsal-combination.test.mjs` | 6.8 |
| `tests/openspec-archive-rehearsal-conflicts.test.mjs` | 7.4 |
| `tests/openspec-archive-rehearsal-declared-check.test.mjs` | 7.0 |
| `tests/openspec-archive-rehearsal-divergence.test.mjs` | 3.5 |
| `tests/openspec-archive-rehearsal-eof-retry.test.mjs` | 7.4 |
| `tests/openspec-archive-rehearsal-final-check.test.mjs` | 1.9 |
| `tests/openspec-archive-rehearsal-hints-and-check.test.mjs` | 4.7 |
| `tests/openspec-archive-rehearsal-invalid-evidence.test.mjs` | 7.3 |
| `tests/openspec-archive-rehearsal-mixed-endings.test.mjs` | 5.5 |
| `tests/openspec-archive-rehearsal-recovery.test.mjs` | 4.9 |
| `tests/openspec-archive-rehearsal-restoration.test.mjs` | 5.5 |
| `tests/openspec-archive-rehearsal-roadmap-evidence.test.mjs` | 6.8 |
| `tests/openspec-archive-rehearsal-roadmap-tracked.test.mjs` | 6.4 |
| `tests/openspec-archive-rehearsal.test.mjs` | 5.6 |
| `tests/openspec-archive-transaction.test.mjs` | 6.8 |

Summed file time: 93.3 s across 16 files, against the 100 s target (the target covered the four original files; the same tests run alone sum to about 90 s of test time plus about 0.3 s start-up per file; this table is inflated by parallel runs). Longest single test 6.2 s. Lane: 57.6 s (budget 300 s, timeout 600 s) for 161 tests. The lane guidance of about 40 s is missed; reported for Human Acceptance, not treated as a failure. No over-budget line names these files; no `TEST_LIMITS` entry.

Why 16 files: the runner's `--test-timeout` (20 s for medium) also covers a whole file. The first lane run failed three files that took 20 s; a second layout with files of 10-12 s alone failed twice more under a loaded host (load average about 6 from other sessions). The final layout keeps every file at 7.5 s or less alone (about 2.7x margin). Fixtures are in `tests/support/`.
