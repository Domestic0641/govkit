# Tasks

## 1. Helper

- [x] 1.1 In `.openspec-kit/lib/integration-check.mjs`, add `reuse-practice-pass` per design Decision 4 (key set, boolean check, reason `bad-reuse-practice-pass`, parsed `reusePracticePass` default true). Verify: parse tests in 4.1 pass.
- [x] 1.2 Add `decideReuse` and the `practice` option of `runCheck` per Decisions 1-2: condition order (including 1a `practice-unverified`) and reason strings exactly as listed, set equality of digests from `<ref>^1` and `<ref>^2`, the change-bound path regex, `reused` record with `reusedFrom` and `reason`, `reuse: {applied: false, reason}` on fallback, and `exitCodeForStatus('reused') === 0`. Verify: 4.1 tests pass.
- [x] 1.3 In `.openspec-kit/bin/integration-check.mjs`, add `--practice <path>` (requires `--ref`), the usage string, and the Decision 5 text output. Verify: CLI case in 4.1.

## 2. Rehearsal

- [x] 2.1 In `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, add `change` and `checkedTree` to `integrationCheck` per Decision 3, read through the temporary store before removal; update `--help`. Verify: 4.2.

## 3. Workflow and documentation

- [x] 3.1 Update `.openspec-kit/standards/testing-and-evidence.md` (pre-integration bullet and **Rerun**) per Decision 6. Verify: no remaining "never reused" claim contradicts the reuse rule (`grep -n "never reused\|not reused"`).
- [x] 3.2 Update `.agents/skills/osgk-change-complete/SKILL.md` steps 5 and 11 per Decision 6. Verify: same grep; the last sentence of step 11 ("Step 12 integrates only ...") admits `reused`; step 5 names one saved file used by steps 7 and 11.
- [x] 3.3 Update `.openspec-kit/docs/pre-integration-check.md` per the Documentation Plan. Verify: key list, status table and "When the Kit runs it" agree with the delta specs.
- [x] 3.4 Add the new test file's row or mention to `docs/testing.md` in the existing archive-rehearsal / integration-check group. Verify: `node scripts/test-rules.mjs --check` passes.

## 4. Tests

- [x] 4.1 Extend `tests/integration-check.test.mjs` per the Evidence and Acceptance Plan. Verify: `node --import ./tests/support/git-isolation.mjs --test tests/integration-check.test.mjs` passes, every test under 10 s, file under 60 s.
- [x] 4.2 Add `tests/openspec-archive-rehearsal-reuse.test.mjs` (first import `./support/git-isolation.mjs`), register it as `medium` in `TEST_SIZES` and in `INTEGRATION_TEST_FILES` in `scripts/test-inventory.mjs`, no `TEST_LIMITS` entry. Verify: passes alone within medium limits; `node scripts/test-rules.mjs --check` passes.

## 5. Verification

- [x] 5.1 Run the live check in the Evidence and Acceptance Plan and record it in `evidence/live-check.md`. Verify: both acceptance points met.
- [x] 5.2 Record in `evidence.md` why this repository's check stays correct with reuse on (design Risks, first bullet), checking `merge-base` in both run contexts once. Verify: the reasoning cites the observed base in each context.
- [x] 5.3 With evidence final, run `node scripts/pre-integration-check.mjs` and `openspec validate run-each-tree-once --strict`; record results in `evidence.md`. Verify: both pass.
