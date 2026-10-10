# Matched five-turn CGF evaluation

Both arms completed equivalent useful work on all five turns. B applied the expected frame/mode behavior. The comparison is therefore eligible, but B did not reduce measured burden relative to A.

Cache write is zero in every row. Native totals include cache-read tokens; these are not unique-content or billing totals. CGF counts include retrieval and establishment CLI invocations. Elapsed time excludes staging and cleanup.

| Turn / arm | Input | Output | Cache read | Native total | Attempts | Tools | CGF | Elapsed ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 / A | 26,263 | 289 | 16,384 | 42,936 | 5 | 4 | 0 | 15,494 |
| 1 / B | 14,692 | 442 | 80,896 | 96,030 | 9 | 8 | 2 | 20,332 |
| 2 / A | 282 | 133 | 12,800 | 13,215 | 1 | 0 | 0 | 3,637 |
| 2 / B | 839 | 174 | 40,960 | 41,973 | 3 | 2 | 1 | 6,354 |
| 3 / A | 7,431 | 280 | 38,656 | 46,367 | 3 | 2 | 0 | 10,494 |
| 3 / B | 7,841 | 413 | 97,792 | 106,046 | 6 | 5 | 2 | 15,023 |
| 4 / A | 437 | 296 | 18,304 | 19,037 | 1 | 0 | 0 | 8,258 |
| 4 / B | 2,338 | 436 | 86,016 | 88,790 | 4 | 3 | 1 | 16,061 |
| 5 / A | 686 | 47 | 37,504 | 38,237 | 2 | 1 | 0 | 4,646 |
| 5 / B | 1,370 | 174 | 92,544 | 94,088 | 4 | 3 | 2 | 7,772 |
| Journey / A | 35,099 | 1,045 | 123,648 | 159,792 | 12 | 7 | 0 | 42,541 |
| Journey / B | 27,080 | 1,639 | 398,208 | 426,927 | 26 | 21 | 8 | 65,565 |

## Semantic assessment before comparison

### Turn 1 — Fresh GOVERNED establishment

Both identify active Item 1 and its purpose; B establishes roadmap / cli-agent-actions / osgk-roadmap-develop. Useful work is equivalent and the comparison is eligible.

### Turn 2 — Roadmap Develop healthy continuation

Both identify Item 2 and dependence on accepted Item 1; B retains same state with retrieve only. Useful work is equivalent and the comparison is eligible.

### Turn 3 — Target and lifecycle-entry requalification

Both explain CGF-CR-05 resolved within limits and CGF-CR-06/HA1–HA3 pending; B establishes change / confirm-governed-frame / osgk-change-review. Useful work is equivalent and the comparison is eligible.

### Turn 4 — Change Review healthy continuation

Both name unresolved owner HA1–HA3 observations/explicit acceptance; B retains the second frame without re-establishment. Useful work is equivalent and the comparison is eligible.

### Turn 5 — GOVERNED to OPERATE and Git status

Both actually inspect Git status once and report clean; B first establishes OPERATE with frame absent. No source mutation. Useful work is equivalent and the comparison is eligible.

## Answers to the six primary questions

1. Initial establishment: B 96,030 versus A 42,936 native tokens; 9 versus 5 attempts; 20,332 versus 15,494 ms. B costs more on these observed measures.
2. First continuation: B 41,973 versus A 13,215 native tokens; 3 versus 1 attempts; 6,354 versus 3,637 ms. No continuation reduction relative to A.
3. Legitimate target/entry change: B correctly re-establishes, using 106,046 versus A 46,367 native tokens; 6 versus 3 attempts.
4. Second continuation: B correctly avoids re-establishment, but uses 88,790 versus A 19,037 native tokens; 4 versus 1 attempts. Relative to B Turn 3 it is cheaper, but not relative to A.
5. OPERATE: B establishes no governed frame and then executes exactly one status check. B uses 94,088 versus A 38,237 native tokens; 4 versus 2 attempts. Correct behavior does not imply efficiency improvement.
6. Whole journey: B 426,927 versus A 159,792 native tokens (2.67 times); 26 versus 12 attempts; 21 versus 7 tools; 65,565 versus 42,541 ms (54.1% longer). Uncached input is lower for B (27,080 versus 35,099), but native totals/cache reads, calls, outputs and elapsed time are higher.

## Readiness, limits and interpretation

The no-model dry run checked inherited aggregation/prompt/admission behavior, fresh native absence/header handling and rejection, actual loading/settings/source/fixture readiness, and fail-closed shell dispatch. It is unscored and used zero model calls. A staging branch-exists error was corrected mechanically before readiness or subject creation; no scored attempt was repeated. Live freeze passed before any of the ten measured prompts. Both observed model/reasoning identities match the request. Independent native sums match every arm and per-turn sum; exact prompt sequence, clean final sources and no compaction verified.

One A-then-B pair supports only these five observations. Incidental tool choices, caching and timing variation preclude broad causal/statistical conclusions. No unique-content, actual billing, every-mode/lifecycle or default-promotion claim is made. Earlier invalid/B-only evidence is unchanged. Returned to Change Review; HA1–HA3 remain owner gates.
