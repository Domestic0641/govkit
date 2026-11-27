# Change Review: speed-up-slow-checkers

## Round 1

- **Entry:** automatic, from Change Execute (session e2ed3364).
- **Reviewed commit:** f7c741d13ee3626f8d975bd9ee22e338f34595ba.
  **Baseline:** 08f59f082b6ddec749258b04aaad6f4ce8237f8f.
- **Coverage:** new. **Stage 1:** isolated, pi-reviewer,
  claude-bridge/claude-opus-5-5 at low (observed); validation passed.
- **Stage 2:** presiding planner session.

### Stage 2 dispositions

| Finding | Disposition | Class | Route |
| --- | --- | --- | --- |
| 1. The laptop part, not this VPS's, sets the run's length | Confirmed: in `evidence/4.5-runA.log` the laptop child reports 149.4 s (`:367`); sync and `npm ci` add about 31 s (38.6 s measured in task 3.1); the parent total is 180.1 s (`:469`). Four runs at VPS loads 1.31–3.65 all took 180.1–180.2 s, which fits a laptop-bound run. | Implementation and evidence correction. | New executor (tasks 5.1, 5.5). |
| 2. Phase 2's stop rule is claimed but not met | Accepted. The rework set was drawn from the wrong part, and actions:7 was set aside for an authority reason. Phase 2 is not complete. The owner has already approved its new goal: every group portable, with a git bundle for the laptop copy ("all of this should be done", then "yes", 2026-11-27). | Plan change already owner-approved. | Plan Review Stage 2 here, Change Update, then a new executor. |
| 3. Failed eligible runs were left out of the proof | Accepted: every eligible attempt is recorded beside the claim; an eligible failure counts against it. The `interface 3` failure at load 2.92 is diagnosed in phase 2. | Bounded. | New executor (task 5.5). |
| 4. The live check read the change's `tasks.md` | Accepted: rerun it where the change folder can't be reached. | Bounded. | New executor (task 5.6). |
| 5. The result-line rule is trusted from the laptop | Accepted: the child returns each unit's real result line and the parent matches it here. | Bounded. | New executor (task 5.2). |
| 6. Laptop scratch folders left behind | Accepted: remove `~/work/s7clone`, `~/work/s7stale`, `~/work/s8clone`. | Bounded, inside the envelope. | New executor (task 5.7). |

Not ready for acceptance.
