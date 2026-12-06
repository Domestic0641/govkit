# Plan model-selection ran the project's full check about seven times, three of them blind reruns after timeouts the planner misread

## Why it matters
Each full run costs 4 to 8 minutes of a shared 4-core host and planner context; AGENTS.md says never rerun a failure to see whether it passes, and three reruns did just that, each on a new guess instead of a measurement

## What was seen
Misread timeout 1: the first start delivery-review was cut by the planner's 2-minute tool limit while its check ran on, and a second start overlapped it; timed out at 300 s, blamed on the overlap. Misread timeout 2: deliver-check --fresh under load 13 on 4 cores; timed out, blamed on load. Misread timeout 3: deliver-check --fresh after waiting for load under 3; timed out with output ending at test 165 again, read as a hung test, which added task 6 and a worker ($0.21) that ran the whole suite on main (447 s) and most files one by one. Real cause: the suite took about 447 s on main against a 300 s limit. Then by design: start delivery-review after the merge (passed 250 s), completion accepted --check on the merge tree (passed), and the route accepted ran it again although --check had just passed.

## Owner's words
"Follow up- why you ran so many checks ?? Seemed excessive and please flag the times out checks you misread"

## Possible approach
On a timed-out check, compare the suite's usual time with the limit before any rerun (the timeout message could print both); treat a timed-out check as a failure under the no-rerun rule, so a rerun needs a stated new cause; let the route accepted reuse the --check result when the merge tree is unchanged

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-06
- session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
- authority: Follow up- why you ran so many checks ?? Seemed excessive and please flag the times out checks you misread
- base: 5b27a5220
- summary: Plan model-selection ran the project's full check about seven times, three of them blind reruns after timeouts the planner misread
- for: review
- seen-in: model-selection
- status: done
- note: done: A: mark it done, overtaken by main 39f097ed4 (a long check passes and is noted, one check at a time, a pass is reused at the merge); its text keeps the three misread timeouts
