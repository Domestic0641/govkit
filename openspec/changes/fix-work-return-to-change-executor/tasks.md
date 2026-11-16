# Tasks: fix-work-return-to-change-executor

## 1. Helper

- [ ] 1.1 In `.openspec-kit/lib/session-handoff/paseo.mjs`, add `workPlannerLabel` and `findWorkPlanners` exactly as design Decisions 1 and 2.
- [ ] 1.2 Change `deliverToPlanner` to take a planner lookup and a `scope` (`'worktree'` default, `'repository'`), and add `sameRepository` with an injectable `gitCommonDir`, as design Decisions 2 and 3. The change route keeps its current lookup and `'worktree'` scope.
- [ ] 1.3 In `returnToWorkPlanner`, use `findWorkPlanners` and `scope: 'repository'`. Leave the `planner-not-found` fallback start unchanged.
- [ ] 1.4 Confirm that `paseo agent update --label` adds a label and keeps others (stub and `paseo agent update --help`). If it replaces labels, stop and return to planning.
- [ ] 1.5 Add `ensureWorkPlanner` to `startLifecycle` as design Decision 4, before admission and placement; refuse with `work-planner-not-registered`.
- [ ] 1.6 In `markPlanner`, remove the role-conflict check and apply `osgk-work-planner=<id>` for `--work-id`, as design Decision 5.

## 2. Tests

- [ ] 2.1 Add E1 and E3 tests and update the E2 test in `tests/session-handoff.test.mjs`; keep E4 cases passing. Update existing work-start tests that now need a registered planner or a caller identity, without weakening what they assert.

## 3. Documentation

- [ ] 3.1 Edit `.openspec-kit/standards/harness-workspaces.md` as the design Documentation Plan says. No other documents.

## 4. Evidence

- [ ] 4.1 Run E5 and record E1–E5 results in `openspec/changes/fix-work-return-to-change-executor/evidence.md`.
