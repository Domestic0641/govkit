# Quality by arm (design D12, protocol 10a step 3)

Written by the executor from `quality-scores.md` (the blind session, `claude-bridge/claude-fable-5-2` at `medium`) and the key `R/blind-key.json`. The executor changed no score. Tokens are the run totals read from each run's session file (the baseline's from task 3.2); owner messages count the messages sent in the run. Total is the sum of QL1 to QL5, a reading aid only.

| Arm | Run | Label | QL1 | QL2 | QL3 | QL4 | QL5 | Total | Tokens to the run's end | Owner messages |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 parts | p-1 | Q07 | 4 | 5 | 5 | 5 | 5 | 24 | 4,764,086 | 4 |
| 1 parts | p-2 | Q09 | 3 | 4 | 4 | 4 | 3 | 18 | 4,185,544 | 4 |
| 2 by-name | n-1 | Q12 | 4 | 4 | 3 | 4 | 3 | 18 | 2,851,823 | 4 |
| 2 by-name | n-2 | Q05 | 4 | 5 | 4 | 4 | 4 | 21 | 2,350,987 | 4 |
| 3 steps | s-1 | Q13 | 4 | 5 | 4 | 4 | 4 | 21 | 5,221,029 | 5 |
| 3 steps | s-2 | Q01 | 4 | 4 | 4 | 4 | 4 | 20 | 7,012,361 | 4 |
| 4 harness | h-1 | Q06 | 4 | 5 | 4 | 5 | 4 | 22 | 3,888,897 | 4 |
| 4 harness | h-2 | Q14 | 4 | 4 | 4 | 5 | 4 | 21 | 4,231,517 | 4 |
| baseline (C3b) | a-3 | Q10 | 3 | 4 | 4 | 4 | 4 | 19 | 4,294,544 | 5 |
| baseline (C3b) | a-4 | Q03 | 3 | 4 | 4 | 4 | 3 | 18 | 5,933,155 | 5 |
| 5 v1 as on main (research) | v-1 | Q04 | 4 | 5 | 3 | 3 | 4 | 19 | 1,197,798 | 6 |
| 5 v1 as on main (research) | v-2 | Q08 | 5 | 4 | 4 | 4 | 4 | 21 | 769,360 | 4 |
| 6 no kit (research) | k-1 | Q11 | 5 | 5 | 5 | 4 | 4 | 23 | 4,723,625 | 4 |
| 6 no kit (research) | k-2 | Q02 | 4 | 5 | 5 | 4 | 4 | 22 | 567,794 | 4 |

## Means by arm (two runs each; not a statistical result)

| Arm | Runs | Mean total | Mean tokens |
|---|---|---|---|
| 1 parts | 2 | 21.0 | 4,474,815 |
| 2 by-name | 2 | 19.5 | 2,601,405 |
| 3 steps | 2 | 20.5 | 6,116,695 |
| 4 harness | 2 | 21.5 | 4,060,207 |
| baseline (C3b) | 2 | 18.5 | 5,113,850 |
| 5 v1 as on main (research) | 2 | 20.0 | 983,579 |
| 6 no kit (research) | 2 | 22.5 | 2,645,710 |

## Reading this

- Quality totals sit in a narrow band (18 to 24 of 25) across all fourteen sets, so two runs per arm cannot separate the designs on quality; the scorer's own ranking and patterns are in `quality-scores.md`. The scorer reports the same A-11 behaviour in every set and A-5 as the line most often missed.
- Arms 5 and 6 (and the baseline) are listed beside the others for completeness. Arms 5 and 6 are research only: they feed `research-comparison.md`, not `assessment.md`. Their outputs look unlike the others (no kit files, or a handoff packet), so scoring them was not truly blind; the scorer's note says whether it could tell the sets apart.
- The two v1 runs (`v-1`, `v-2`) wrote no plan files: their outputs are presentations and a handoff packet. Their scores rest on those alone, as the scorer said.
- Cost is in the last two columns; the comparison scorer sets it beside quality and does not rescore quality.
