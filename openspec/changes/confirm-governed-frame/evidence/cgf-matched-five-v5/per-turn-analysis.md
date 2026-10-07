# Per-turn usage and observed work

| Arm | Turn | Model attempts | Tools | Uncached input | Cached input | Output | Total tokens | Elapsed s |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| A | 1 | 6 | 5 | 21,362 | 32,384 | 324 | 54,070 | 29.82 |
| A | 2 | 1 | 0 | 348 | 12,800 | 135 | 13,283 | 7.17 |
| A | 3 | 3 | 2 | 5,715 | 40,576 | 290 | 46,581 | 15.43 |
| A | 4 | 1 | 0 | 387 | 18,432 | 322 | 19,141 | 12.22 |
| A | 5 | 2 | 1 | 663 | 37,760 | 81 | 38,504 | 8.62 |
| B | 1 | 5 | 4 | 20,429 | 15,744 | 278 | 36,451 | 27.93 |
| B | 2 | 1 | 0 | 780 | 8,064 | 59 | 8,903 | 3.17 |
| B | 3 | 5 | 4 | 27,256 | 41,472 | 316 | 69,044 | 27.00 |
| B | 4 | 1 | 0 | 664 | 18,176 | 203 | 19,043 | 7.82 |
| B | 5 | 4 | 3 | 5,316 | 80,384 | 185 | 85,885 | 22.12 |
| C | 1 | 8 | 7 | 29,391 | 52,352 | 439 | 82,182 | 61.54 |
| C | 2 | 3 | 2 | 885 | 42,624 | 200 | 43,709 | 38.75 |
| C | 3 | 6 | 5 | 10,825 | 112,768 | 424 | 124,017 | 33.13 |
| C | 4 | 4 | 3 | 3,126 | 101,504 | 411 | 105,041 | 22.48 |
| C | 5 | 4 | 3 | 4,375 | 115,456 | 254 | 120,085 | 23.98 |

## Observations and hypotheses

B versus A: initial tools -1, changed Turns 3/5 +2 each: net +3. Historical A performs no CGF native validation; current B adds native validation and fresh preparation. Current Roadmap/Change Review skill reads larger (18,602/24,301 characters vs 16,042/19,968); current changed-state preparation results approximately 16,500 characters each. This is a version/policy comparison, not injection isolation.

C versus B: nine additional calls = initial manual preparation +1, shared workflow rules read +1, separate branch checks +4, fixture rereads +2, same-context rewrite skill read +1. B initially projects 16,545 characters and subsequent thin projections 1,744–1,746 characters. C preparation remains in ordinary tool history; B private projection retires after valid state, but its changed-state manual preparation also remains tool history.

B has 53.83% fewer total native tokens than C but 12.02% MORE uncached input; estimated cost only 13.55% lower. Cached usage is repeated request consumption, not unique source size. B versus A: 27.83% more total tokens, 91.20% more uncached input and 64.14% higher estimated cost. Costs are SDK estimates, not invoices.

Hypotheses, NOT established causes: private projection retirement reduces repeated history burden; changing injected context may reduce prefix-cache reuse; fewer compliant-rule reads/shorter footers contribute apparent B savings; single run/ordered schedule/model/provider latency contributes elapsed-time variation. No request-level causal decomposition or provider cache acceptance evidence.

Core five meanings/native B/C frame outcomes pass. Footer method/format nonconformance remains separate counterevidence; do not assume reduced work is compliant savings. Exact conformance severity, task scope and proportionate remediation should be independently assessed, not predetermined by this report.
