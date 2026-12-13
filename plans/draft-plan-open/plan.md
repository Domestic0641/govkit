# Plan: draft-plan-open

Items: draft-plan-open
Risk: low: Single-condition guard in record-cmd.mjs; easily reverted, immediately caught by focused tests, and does not weaken any check.
Openness: low: Owner specified the exact condition and fallback; one obvious answer.
Reach: low: Touches only record-cmd.mjs plan-draft branch and its focused test in tests/govkit/record.test.mjs.

## Parts affected
- `govkit/bin/lib/record-cmd.mjs`: in `recordNewRun` (`kind === 'plan'`), require `existsSync(p)` alongside `stage === 'open'` before returning the "Meaning is approved" message, so open change branches without a plan file fall through to `draftPlan` · used by: `govkit record new <name> plan` and `tests/govkit/record.test.mjs`
- `govkit/bin/lib/action.mjs`: in `readyToPlan`, allow `stage === 'open'` when the branch's plan file (`join(repo, planFile(t.name))`) does not exist yet so `draftPlan` can draft Meaning on a pre-open change branch · used by: `draftPlan` and `tests/govkit/record.test.mjs`
- `govkit/bin/lib/hand.mjs`: in `previousAttempt` / `retryProblem`, ignore prior failed hand-overs whose `assignment.commit` differs from the current `assignment.commit`, so a task revised in a new commit after `execute: findings` starts a fresh attempt chain instead of failing with `retry-boundary` · used by: `govkit hand --unit tasks` and `tests/govkit/loop-hand.test.mjs`
- `tests/govkit/record.test.mjs`: add focused tests for `recordNew` (`kind: 'plan'`) on an open change branch both without and with an existing plan file · used by: `node --test tests/govkit/record.test.mjs`
- `tests/govkit/loop-hand.test.mjs`: add focused test verifying that retrying a revised eligible task after a new commit succeeds instead of refusing with `retry-boundary`, while same-commit term drift still refuses · used by: `node --test tests/govkit/loop-hand.test.mjs`
- Evidence read: none bears on this work — `record-cmd.mjs`, `action.mjs`, and `hand.mjs` were verified directly in the source.

## Actions that need a yes
- none: all edits stay on the change's own branch and require no listed owner-only action.

## Kit text proof

not applicable: no kit text changes


## Tasks

### 1. Guard open-branch plan drafting on plan file existence and reset retry-boundary across commits
Realizes: draft-plan-open
Write: `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/loop-hand.test.mjs`
Read: none
Mechanical: ineligible: bin/govkit on main hits retry-boundary on revised task 1 until this fix merges
Actions: none
- 1.1 govkit/bin/lib/record-cmd.mjs: in `recordNewRun`'s `kind === 'plan'` branch, compute `const p = join(repo, planFile(t.name))` and return the "Meaning is approved" response only when `stage === 'open' && existsSync(p)`; otherwise fall through to the `--items` check and `draftPlan`.
- 1.2 govkit/bin/lib/action.mjs: in `readyToPlan`, allow `stage === 'open'` when `!existsSync(join(repo, planFile(t.name)))` (keeping the `plan-exists` refusal when the plan file exists), and compute `wt` for that open-without-plan case the same way as `stage === 'meaning'`.
- 1.3 tests/govkit/record.test.mjs: add focused tests showing that `recordNew` for `kind: 'plan'` on an open change branch without a plan file drafts the plan's Meaning instead of claiming Meaning is approved, and that when the plan file exists on an open change branch it still reports that Meaning is approved and returns the plan file path.
- 1.4 govkit/bin/lib/hand.mjs: in `previousAttempt` (called by `retryProblem`), ignore prior failed hand-overs whose `h.assignment.commit` differs from the current `assignment.commit` (when both are present), so a revised task committed after `execute: findings` starts a fresh attempt chain instead of refusing with `retry-boundary`.
- 1.5 tests/govkit/loop-hand.test.mjs: add a focused test showing that an eligible task revised on a new commit after a failed attempt is not refused by `retry-boundary`, while same-commit pinned-term drift is still refused.
Proof: `node --test tests/govkit/record.test.mjs tests/govkit/loop-hand.test.mjs` exits 0 with the new tests passing.
Where: a worker
Profile: cheap-executor: small mechanical guards and focused tests verified by a command.
