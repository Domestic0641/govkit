# Tasks

## 1. Set-up clones (design D2)

- [ ] 1.1 `tests/external-advisory-publication.test.mjs`: replace the peer clone; remove its `TEST_LIMITS` entry. Record before-and-after time and test count; confirm one existing failure case still fails on a broken input (temporary, not committed). Return to planning per D2 if the clone is behaviour under test.
- [ ] 1.2 `tests/governed-workspace.test.mjs`: same for the receiver clone.
- [ ] 1.3 `tests/osgk-release-bundle.test.mjs`: same for both clones, using D2's alternates snapshot for line 17; check `git worktree list` and the source's refs are unchanged after the run.
- [ ] 1.4 Check: `node scripts/test-rules.mjs --check` passes with only the `integration-check` entry left, and `./osgk-test --integration` passes.

## 2. Rules

- [ ] 2.1 Add the reason rule (design D3) and lane timeout with D4's three line forms to `scripts/test-rules.mjs`; add D3's `reason` to the `integration-check` entry; update the `scripts/test-rules.mjs` and `osgk-test` comments (D4); update existing `tests/test-rules.test.mjs` lane assertions and exemption fixtures (D3, D4) and add cases for Automated Evidence 1 and 2. Check: `node --test tests/test-rules.test.mjs` and `node scripts/test-rules.mjs --check` pass.

## 3. Audit (design D1)

- [ ] 3.1 Audit all 23 unpaused files against D1's checklist; add `pi-trust` to `FAST_TEST_FILES` and `integration-check` to `INTEGRATION_TEST_FILES`; make any other local fixes D1 permits; write the 23-row table in `evidence.md`. Return to planning per D1 when a fix is larger.

## 4. Documentation and closure

- [ ] 4.1 Update `docs/testing.md` per the Documentation Plan (audit summary only, no per-file table). Check: `tests/documentation-target-review.test.mjs` passes.
- [ ] 4.2 Run `./osgk-test`, `./osgk-test --integration`, `node scripts/pre-integration-check.mjs` and `openspec validate audit-tests --strict`; save outputs under `evidence/runs/` and record them in `evidence.md` against Automated Evidence 1-5. Expected: all pass; each lane line shows the 300 s budget and 600 s timeout; no paused file runs.
