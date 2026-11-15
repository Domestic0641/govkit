# Tasks

## 1. Rules

- [ ] 1.1 Add the reason rule (design D3) and lane timeout (design D4) to `scripts/test-rules.mjs`; add a `reason` to the `integration-check` entry in `scripts/test-inventory.mjs` using D3's text; add cases to `tests/test-rules.test.mjs` for each Evidence row about reasons and the lane. Check: `node --test tests/test-rules.test.mjs` passes and `node scripts/test-rules.mjs --check` fails for the three unreasoned clone entries until task 2 removes them (expected).

## 2. Set-up clones (design D2)

- [ ] 2.1 `tests/external-advisory-publication.test.mjs`: replace the peer clone; remove its `TEST_LIMITS` entry. Record before-and-after time and test count; confirm one existing failure case still fails on broken input. Return to planning per D2 if the clone is behaviour under test.
- [ ] 2.2 `tests/governed-workspace.test.mjs`: same for the receiver clone.
- [ ] 2.3 `tests/osgk-release-bundle.test.mjs`: same for both clones, including D2's worktree clean-up check.
- [ ] 2.4 Check: `node scripts/test-rules.mjs --check` passes with only the `integration-check` entry left.

## 3. Audit (design D1)

- [ ] 3.1 Audit all 23 unpaused files; make any local fixes D1 permits; write the table in `evidence.md`. Return to planning per D1 when a fix is larger.

## 4. Documentation and closure

- [ ] 4.1 Update `docs/testing.md` per the Documentation Plan, with the audit table from 3.1 and times from this task's lane run. Check: `tests/documentation-target-review.test.mjs` passes.
- [ ] 4.2 Run `./osgk-test`, `./osgk-test --integration`, `node scripts/pre-integration-check.mjs` and `openspec validate audit-tests --strict`; save outputs under `evidence/runs/` and record them in `evidence.md`. Expected: all pass; the lane line shows the 300 s budget and 600 s timeout; no paused file runs.
