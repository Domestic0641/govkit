# Plan: loop-dirty-and-draft

Items: loop-dirty-and-draft
Risk: low: Targeted bug fixes to loop dirty-path tracking, recovery authorization, and draft-evidence queue selection; external-edit guard stays intact and covered by focused unit and CLI tests
Openness: low: One clear intended behaviour for each of the three bugs with no design choice
Reach: low: Touches only three execution-loop library modules (loop.mjs, deliver.mjs, action.mjs) and two loop test files under execution R7

## Parts affected
- `govkit/bin/lib/loop.mjs`: normalize trailing slashes in `writeBoundary`/`withinWrite`/`dirtyBlocker`, pass `-uall --no-renames` in `executionHost().dirty()`, authorize recovered passed tasks in `recover()`, and accept seeded `authorized` paths at loop start · used by: `govkit loop` execution engine and `tests/govkit/loop.test.mjs`
- `govkit/bin/lib/deliver.mjs`: export `draftEvidence(repo, name)` and count non-repair draft `done` evidence entries in `pendingTaskList` · used by: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/loop.mjs`, and `tests/govkit/deliver.test.mjs`
- `govkit/bin/lib/action.mjs`: pass draft evidence into `pendingTasks` and seed `authorized` at `loop start` from dirty paths inside completed draft tasks' `Write` lists · used by: `govkit loop start`, `govkit next`, `govkit start execute`, and `tests/govkit/loop-cli.test.mjs`
- `tests/govkit/loop.test.mjs`: add focused tests for folder-prefix matching, untracked-directory expansion, and recovery authorization · used by: `node --test tests/govkit/loop.test.mjs`
- `tests/govkit/loop-cli.test.mjs`: add focused tests for draft-evidence queue selection, seeded authorization of completed draft tasks' edits, and blocking unrelated dirty files · used by: `node --test tests/govkit/loop-cli.test.mjs`
- Evidence read: research report in `.govkit/drafts/plan-loop-dirty-and-draft/research.report.md`, follow-ups `loop-dirtyblocker-treats-prior-passed-ta-20261213` and `pass-uall-to-git-status-porcelain-in-exe-20261213`, and `govkit/audit/live-convergence-trial.md`.

## Actions that need a yes
- none: all edits stay inside the change branch and tests run locally without pushing, installing software, or touching other projects.

## Kit text proof
not applicable: no kit text changes

## Tasks

### 1. Fix loop dirty-path matching, untracked directory expansion, and recovery authorization
Realizes: loop-dirty-and-draft
Write: `govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/loop.mjs`: normalize trailing slashes in a shared `under(p, f)` path-matching helper used by `writeBoundary`, `withinWrite`, and `dirtyBlocker`; update `executionHost().dirty()` to pass `-uall` and `--no-renames` to `git status --porcelain`; update `recover()` to add `ownedPaths(loop, rec, rec.attempts.at(-1))` to `st.authorized` whenever a task is reconciled as `passed`; accept optional `authorized` in `emptyLoop` and `policy?.authorized?.({plan, repo, mode})` in `engine()`.
- 1.2 `tests/govkit/loop.test.mjs`: add focused tests proving that `dirtyBlocker` and `writeBoundary` match folder entries with or without trailing slashes while still blocking unrelated paths, `executionHost().dirty()` expands new files in an untracked directory individually so an authorized file does not block while an unauthorized sibling still blocks, and `recover()` authorizes a reconciled passed task's edits so the next task advances without a `dirty-workspace` stop.
Proof: `node --test tests/govkit/loop.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: cheap-executor: bounded bug fix in loop.mjs with focused unit test proof

### 2. Count draft done evidence in loop queue selection and seed authorized paths at loop start
Realizes: loop-dirty-and-draft
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/loop-cli.test.mjs`
Read: `govkit/bin/lib/target.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/records.mjs`
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/deliver.mjs`: export `draftEvidence(repo, name)` to read answered `evidence` entries from `<draftDir>/plan-ledger.evidence.md`, and update `pendingTaskList` so non-repair tasks whose latest `extra` evidence entry has `outcome: done` are treated as done while non-done entries remain pending and named repairs remain governed by `repairFreshness`.
- 2.2 `govkit/bin/lib/action.mjs`: pass `draftEvidence(repo, name)` into `pendingTaskList` in `pendingTasks`, and in `loopCommand` `start` seed `authorized` with the current dirty worktree paths that fall under the `Write` lists of tasks already completed in draft evidence, leaving unrelated dirty paths unauthorized.
- 2.3 `govkit/bin/lib/loop.mjs`: pass `draftEvidence(repo, name)` into `pendingTaskList` in `executionPolicy().tasks()` and expose `authorized` on `executionPolicy()` using the same dirty-paths-under-completed-draft-tasks rule.
- 2.4 `tests/govkit/loop-cli.test.mjs`: add focused tests proving that `loopTasks`, `loopQueue`, and `loop start` skip an earlier ineligible task whose draft evidence records `outcome: done` and queue the remaining eligible tasks, that uncommitted edits inside that completed draft task's `Write` list are seeded into `authorized` so the first looped task advances, and that an unrelated dirty file outside completed tasks' `Write` lists still blocks with `dirty-workspace`.
Proof: `node --test tests/govkit/loop-cli.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: cheap-executor: bounded queue-selection and start-authorization fix with focused CLI test proof
