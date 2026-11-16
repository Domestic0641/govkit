# Timings

Before (task 0.1, `evidence/profile.md`, `evidence/lane-baseline.log`): the four files took 147 + 154 + 94 + 39.5 = about 435 s alone; the lane had 84 tests in 12.7 s because they were paused.

After (lane run on the loaded 4-CPU host, `evidence/lane-after.log`; file time = sum of top-level test durations):

| File | Seconds |
| --- | --- |
| `tests/branch-cleanup-families.test.mjs` | 9.2 |
| `tests/branch-cleanup.test.mjs` | 11.4 |
| `tests/default-branch-integration-lineage.test.mjs` | 8.4 |
| `tests/default-branch-integration-removal.test.mjs` | 8.3 |
| `tests/default-branch-integration.test.mjs` | 8.1 |
| `tests/openspec-archive-rehearsal-captured-evidence.test.mjs` | 13.3 |
| `tests/openspec-archive-rehearsal-combination.test.mjs` | 6.8 |
| `tests/openspec-archive-rehearsal-conflicts.test.mjs` | 12.3 |
| `tests/openspec-archive-rehearsal-divergence.test.mjs` | 9.2 |
| `tests/openspec-archive-rehearsal-eof-and-final.test.mjs` | 9.5 |
| `tests/openspec-archive-rehearsal-hints-and-check.test.mjs` | 12.2 |
| `tests/openspec-archive-rehearsal-roadmap-evidence.test.mjs` | 13.4 |
| `tests/openspec-archive-rehearsal.test.mjs` | 11.7 |
| `tests/openspec-archive-transaction.test.mjs` | 7.2 |

Summed file time: 141.0 s against the 100 s target: missed. Those times were measured with files running in parallel on 4 CPUs; run alone the same files sum to about 112 s (6.7+6.8+6.9+9.8+7.7+9.6+10.4+8.0+5.7+10.1+10.5+11.7+8.5+5.9 transaction) and the longest single test is 6.2 s. Lane: 60.0 s for 161 tests (budget 300 s, timeout 600 s). The guidance of about 40 s for the lane is missed (60.0 s): the lane now runs 77 more tests and the rebuilt files run alongside each other on 4 CPUs. Reported for Human Acceptance, not a failure. No over-budget line names these files; no `TEST_LIMITS` entry.

Why 13 files: the runner's `--test-timeout` (20 s for medium) also covers a whole file, so the first lane run failed three files that took 20 s or more even though every test was fast. Each former file was split by test (Decision 6) until each is about 12 s or less alone; fixtures moved to `tests/support/`.
