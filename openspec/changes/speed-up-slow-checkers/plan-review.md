# Plan Review: speed-up-slow-checkers

## Round 1

- **Entry:** automatic, from Change Initiate.
- **Reviewed commit:** 7578a2fba562e40c84f6f0ccd8ec1bd91897706d.
- **Baseline:** 08f59f082b6ddec749258b04aaad6f4ce8237f8f.
- **Coverage:** new. **Rigor:** Focused (test-content rework that must not weaken any proof).
- **Practice archive:** `passed` (no paths, no whitespace findings).
- **Stage 1:** isolated, run by pi-reviewer with claude-bridge/claude-opus-5-5 at medium reasoning (requested and observed). The result passed validation with no problems.
- **Stage 2:** presiding planner session.

### Stage 2 dispositions

| Finding | Disposition | Correction class | Route |
| --- | --- | --- | --- |
| 1. The run is limited by total work, not by its slowest units | Accepted. Confirmed: the unit times in the predecessor's `evidence/full-run-after-fixes.log` add up to 1,122.6 s on 4 workers; without execute, 1,063.4 s / 4 ≈ 266 s, plus 59 s alone ≈ 325 s. Steps 1 and 2 alone give about 280 s, not 190–230 s. Reaching 240 s needs roughly 165 s or more of total unit time removed. | Protected meaning: baselines, the group-selection rule and the value of step 1 (question A). | Owner, then Change Update. |
| 2. Turning off the 60 s limit inside check-all proves less | Accepted. A full check-all run enforces "alone in under 60 seconds" today; under D2 nothing routine would. | Protected meaning: outcome wording and what a check proves (question B). | Owner, then Change Update. |
| 3. The group 9 guard's replacement tests only the pure function | Accepted if step 1 stays: group 9 also runs `node()` on a stub that prints a harness name and asserts the finding reaches the pending list. | Bounded. | Change Update, after question A. |
| 4. The step-3 scope is inconsistent | Accepted. Actions 26 (50.6 s) and records 8 (44.0 s) are over 40 s outside check-complete; the editable files name only `check-complete.mjs`. | Protected meaning: editable files (question A). | Owner, then Change Update. |
| 5. "Load below 4" does not support a target that depends on total work | Accepted. On 4 cores, outside load inflates a work-bound run almost directly. | Protected meaning: acceptance condition (question C). | Owner, then Change Update. |
| 6. Stale text in code comments and refusal texts | Accepted: `check-execute.mjs:4`, `:7`; `check-interface.mjs:18`, `:846–847` and group 9's name; check-all's `execute` refusal text. | Bounded. | Change Update. |
| 7. Precision: "alone" wording in task 1.4; flag stripping not needed; per-group dedup | Accepted. | Bounded. | Change Update. |

Not stable. Expected Change Update coverage: bounded, in this session.

### Pending owner decision

- **A. What step 3 reworks, and whether step 1 stays.** Recommended:
  profile every group of every checker, and rework the groups that save the
  most total time until the projected total unit time is about 900 s or
  less, starting with check-complete 12, 17, 10 and 15. Still exclude
  check-session 12. Add `check-actions.mjs`, `check-records.mjs` and
  `check-session.mjs` (not group 12) to the editable files. Drop step 1 (the
  check-interface split): it removes no work and adds start-up per group.
  Group 9 then stays as it is, and Finding 3 falls away. Its groups may
  still be reworked in place if they are among the largest.
- **B. check-execute's 60 s limit.** Recommended: in a full run,
  check-execute runs in the parallel set with the limit off and its time is
  printed as a note. `check-all execute` and a direct run keep the limit.
  The Outcome and README say so plainly. The alternative, keeping it alone at
  the end, costs about 45 s of the target.
- **C. The quiet-host condition.** Recommended: start each timed run only
  when the 1-minute load is below 1, and record the load.
