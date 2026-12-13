# Plan: draft-plan-open

Items: draft-plan-open
Risk: low: Single-condition guard in record-cmd.mjs; easily reverted, immediately caught by focused tests, and does not weaken any check.
Openness: low: Owner specified the exact condition and fallback; one obvious answer.
Reach: low: Touches only record-cmd.mjs plan-draft branch and its focused test in tests/govkit/record.test.mjs.

## Parts affected
- `govkit/bin/lib/record-cmd.mjs`: in `recordNewRun` (`kind === 'plan'`), require `existsSync(p)` alongside `stage === 'open'` before returning the "Meaning is approved" message, so open change branches without a plan file fall through to `draftPlan` · used by: `govkit record new <name> plan` and `tests/govkit/record.test.mjs`
- `govkit/bin/lib/action.mjs`: in `readyToPlan`, allow `stage === 'open'` when the branch's plan file (`join(repo, planFile(t.name))`) does not exist yet so `draftPlan` can draft Meaning on a pre-open change branch · used by: `draftPlan` and `tests/govkit/record.test.mjs`
- `tests/govkit/record.test.mjs`: add focused tests for `recordNew` (`kind: 'plan'`) on an open change branch both without and with an existing plan file · used by: `node --test tests/govkit/record.test.mjs`
- Evidence read: none bears on this work — both guards (`record-cmd.mjs` and `action.mjs`) were verified directly in the source.

## Actions that need a yes
- none: all edits stay on the change's own branch and require no listed owner-only action.

## Kit text proof

not applicable: no kit text changes


## Tasks

### 1. Guard open-branch plan drafting on plan file existence
Realizes: draft-plan-open
Write: `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/record.test.mjs`
Read: none
Mechanical: eligible
Actions: none
- 1.1 govkit/bin/lib/record-cmd.mjs: in `recordNewRun`'s `kind === 'plan'` branch, compute `const p = join(repo, planFile(t.name))` and return the "Meaning is approved" response only when `stage === 'open' && existsSync(p)`; otherwise fall through to the `--items` check and `draftPlan`.
- 1.2 govkit/bin/lib/action.mjs: in `readyToPlan`, allow `stage === 'open'` when `!existsSync(join(repo, planFile(t.name)))` (keeping the `plan-exists` refusal when the plan file exists), and compute `wt` for that open-without-plan case the same way as `stage === 'meaning'`.
- 1.3 tests/govkit/record.test.mjs: add focused tests showing that `recordNew` for `kind: 'plan'` on an open change branch without a plan file drafts the plan's Meaning instead of claiming Meaning is approved, and that when the plan file exists on an open change branch it still reports that Meaning is approved and returns the plan file path.
Proof: `node --test tests/govkit/record.test.mjs` exits 0 with the new open-branch plan drafting tests passing.
Where: a worker
Profile: cheap-executor: small mechanical guard and focused test verified by a command.
