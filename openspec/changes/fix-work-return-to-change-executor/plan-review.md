# Plan Review: fix-work-return-to-change-executor

## Round 1 (automatic from Change Initiate)

- **Entry provenance:** automatic, from Change Initiate in this planner session.
- **Baseline:** `initiate:` checkpoint `42c74d45`; reviewed checkpoint `1d240d7f`.
- **Readiness:** schema reports `isPlanningComplete: true`; strict validation passes.
- **Practice archive (Preflight):** first run on `42c74d45` returned
  `specs-invalid` (two merged `governed-work` requirements over 500 characters).
  Corrected as a bounded wording fix in the `update:` commit `1d240d7f`
  (shortened requirement text; scenarios unchanged). Rerun: `passed`.
- **Coverage / rigor:** `new` / Focused (helper routing that decides which
  session receives a packet). Isolated Stage 1 dispatched with
  `start --kind plan --coverage new --round 1`; reviewer from the configured
  `stage-1-plan-review` role. Result `completed`, validation clean, usable.

### Stage 1 findings and Stage 2 dispositions

| Finding | Severity | Disposition | Correction |
| --- | --- | --- | --- |
| 1. A fixed-key label lets a session plan only one work id; a new start silently replaces it. Confirmed: `paseo agent update --help` says `--label` "Add/set". | high | Accepted | Label becomes `osgk-work-planner-<id>=yes` (design Decision 1); stub models same-key replacement (Decision 6); E1 second-id case; task 1.4 checks Paseo accepts the key. |
| 2. Lookup not limited to the repository; spec and design disagree on filter-then-count. | medium | Accepted | Filter to the Git repository before counting (Decision 2); refuse a start whose caller is outside the target's repository (Decision 4); spec scenarios aligned; E3 cases. |
| 3. Label written before checks that can still refuse the start. | low-medium | Accepted | `ensureWorkPlanner` moves to immediately before `launchSession` (Decision 4, task 1.5); E1 case. |
| 4. Docs don't tell a launching executor it inherits the end-turn duty. | low-medium | Accepted | Documentation Plan adds that statement. |
| 5. "Only close-source and return address…" reads as excluding the self-label. | low | Accepted | Requirement states that labelling the caller itself is not addressing. |
| 6. `--path-format=absolute` needs Git 2.31+. | low | Accepted | Version-independent `--git-common-dir` resolution (Decision 3). |

All corrections preserve the confirmed outcome (launcher receives the return,
same-repository returns, existing planners kept, fail-closed start); they
correct realization only. Correction class: bounded, within protected
meaning; applied through Change Update in this session. Expected coverage of
the next round: `bounded`, context-integrated Stage 1.
