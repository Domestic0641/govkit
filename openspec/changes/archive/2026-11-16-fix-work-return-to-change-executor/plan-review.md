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

## Round 2 (bounded, context-integrated)

- **Coverage / rigor:** `bounded` / Focused; Stage 1 in this session, no helper
  call. Checkpoint under review `7170145c`; practice archive `passed`.
- **Inspection:** Round 1 corrections are present and consistent across the
  proposal, design Decisions 1–6, spec delta, tasks and Evidence Plan. No
  `osgk-work-planner=<id>` spelling remains outside the quoted confirmation
  and the rejected-alternative text.
- **Finding R2-1 (medium, accepted, bounded):** E4 said all existing
  work-return tests pass unchanged, but (a) `world()` directories are not Git
  repositories, so the new repository filter needs an injected `gitCommonDir`
  in the existing tests, and (b) the work-route `planner-wrong-worktree` case
  (test line 2459) now behaves as `planner-not-found`, so with `--approval`
  it starts one fresh planner. That is consistent with the corrected spec (a
  planner in another repository is not this work's planner) but must be
  stated. Correction: E4 rewritten to name the stub and both changed
  expectations. Outcome and protected meaning unchanged.
- **Result:** after R2-1, no item needs disposition. Plan stable.

### Acceptance preview

- Automated Evidence: E1–E5 as in the design's Evidence and Acceptance Plan,
  recorded in `evidence.md`. Task 1.4 makes one real-daemon label write on the
  executor's own session through `mark-planner --work-id`.
- Human Acceptance: none planned; acceptance is by Change Review of E1–E5.
- Execution authority: the owner's "approve." on the confirmed plan covers
  Change Execute once this review returns the plan stable (proposal,
  Confirmed meaning).

## Round 3 (from Change Review round 1, finding 1)

- **Coverage:** bounded; Stage 1 in this session.
- **Disposition:** plan defect accepted. The Documentation Plan's `mark-planner` bullet is corrected to describe adding a planner, the resulting `planner-ambiguous`, and how to avoid it; task 5.1 and 5.2 added. Behaviour, spec and evidence plan unchanged. Plan stable.
