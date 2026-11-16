# Tasks: fix-work-return-to-change-executor

## 1. Helper

- [x] 1.1 In `.openspec-kit/lib/session-handoff/paseo.mjs`, add `workPlannerLabel` and `findWorkPlanners` exactly as design Decisions 1 and 2.
- [x] 1.2 Add `sameRepository` with an injectable `gitCommonDir` (version-independent `rev-parse --git-common-dir`), make `findWorkPlanners` filter to the repository before counting, and change `deliverToPlanner` to take a planner lookup, as design Decisions 2 and 3. The change route keeps its current lookup and exact-worktree check.
- [x] 1.3 In `returnToWorkPlanner`, use `findWorkPlanners` for the returning cwd's repository. Leave the `planner-not-found` fallback start unchanged.
- [x] 1.4 Confirm that Paseo accepts `osgk-work-planner-<id>=yes` as a label (key with the work-id characters) and that `ls --label` filters on it. Use only the helper's own `mark-planner --work-id` on this executor session against a real daemon, then `paseo ls --label`. If Paseo rejects the key, stop and return to planning.
- [x] 1.5 Add `ensureWorkPlanner` to `startLifecycle` as design Decision 4, immediately before `launchSession`; refuse with `work-planner-not-registered`.
- [x] 1.6 In `markPlanner`, remove the role-conflict check and apply `osgk-work-planner-<id>=yes` for `--work-id`, as design Decision 5.

## 2. Tests

- [x] 2.1 Change the fake runner as design Decision 6. Add E1 and E3 tests and update the E2 test in `tests/session-handoff.test.mjs`; keep E4 cases passing. Update existing work-start tests that now need a registered planner or a caller identity, without weakening what they assert.

## 3. Documentation

- [x] 3.1 Edit `.openspec-kit/standards/harness-workspaces.md` as the design Documentation Plan says. No other documents.

## 4. Evidence

- [x] 4.1 Run E5 and record E1–E5 results in `openspec/changes/fix-work-return-to-change-executor/evidence.md`.
