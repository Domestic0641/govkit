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

## Round 2

- **Entry:** automatic, from Change Execute (sessions ff86af41, 553f1cba,
  f0cd2911, 2594f3b4), after escalations 2–4 and the owner's trimmed finish.
- **Reviewed commit:** ef959cdf2 (delivery c3065302b, waiver 0643dfc4d,
  `main` merge ef959cdf2). **Coverage:** bounded. **Stage 1:**
  context-integrated, this session. **Rigor:** Verification.
- **Checked:** no open task; strict validation and archive rehearsal pass;
  task 5.10's one offloaded run passed (185.4 s; laptop part ends last);
  round 1 findings 1, 3, 5 and 6 closed by tasks 5.1, 5.5, 5.2 and
  5.7/5.11; finding 2 closed by the owner's waiver of D4's 20 % rule (task
  5.4); finding 4 closed by the owner's waiver of task 5.6.

### Findings

| Finding | Disposition | Class |
| --- | --- | --- |
| 1. `openspec-kit2/README.md:77` says to re-take the portable list "with the same four-run parity", which the owner's test-run budget (`docs/testing.md`, rule 5) now forbids | Confirmed. Correction: "When a group's host changes, add or remove its line after one pass on each host." | Implementation (one sentence) |
| 2. check-all's own git bundle (D6) is now redundant with remote-test's worktree restore (test-offload 16c65c5, fixed in remote-test-ergonomics) | Noted, not blocking: both work and the run passed. Removing D6 is a follow-up, not this change. | Follow-up |

### Waivers carried to acceptance

- D4's 20 % done rule (task 5.4): waived, not passed.
- Task 5.6, the isolated live check: waived, not passed.
- The owner's round 3 choice 3 (full run before the delivery handoff and
  after a `main` merge) is replaced by the owner's later test-run budget.

### Owner decision and correction

- **Owner (2026-11-28):** "Just fix it in this session and then complete":
  the executor route for Finding 1 is waived, and completion is approved.
- **Correction:** `openspec-kit2/README.md:77` now reads "When a group's host
  changes, add or remove its line after one pass on each host." Docs only;
  no checker run under the test-run budget. Finding 1 closed.
- **Result:** ready; Human Acceptance given with the waivers above.
