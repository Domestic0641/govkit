# Change Review findings: fix-temp-directory-leaks

## Round 1 (2026-11-20)

- **Entry:** automatic return from Change Execute; delivered tip `203b6fcab`,
  baseline `a255c6c53`.
- **Coverage / rigor:** `new` / Focused. Stage 1 was isolated
  (`pi-reviewer`, session `de5768e9-35e7-4c9d-987e-15cba836363d`), result
  `review-collected`, format validation clean, no flags.
- **Presiding checks of the reviewer's limitations:** `native-fixture.mjs:90`
  is unchanged, and the `:35` hook keeps its environment-restore and capture
  duties (only the `rm` moved to `fileTempDir`). `docs/testing.md`
  `## Temporary folders` does not mention the `osgk-test-logs` exemption.

| Finding | Disposition | Route |
| --- | --- | --- |
| 1. The guard exempts `osgk-test-logs` everywhere; D5 did not provide for it | Possible plan change (guard contract) | Plan Review Stage 2 in this planner (`plan-review.md` round 3) |
| 2. The `pi-extension-fixture` `mkdtemp` shim cleans up two callers per file, not per test | Accepted as a bounded deviation. D1 says "prefer"; the folders are still removed, and the per-run folder covers killed processes. The deviation is disclosed in `evidence.md`. | None |
| 3. No retained test for the printed guard line | Accepted as planned (D5: no new seam; E3 one-off run) | None |

## Round 2 (2026-11-20)

- **Entry:** automatic return from Change Execute; delivered tip
  `85159d446`, compared with `3b45a993b`.
- **Coverage / rigor:** `bounded` / Verification. Stage 1 ran in this
  session.
- **Stage 1:** the delta is only task 7.1 (`docs/testing.md` guard bullet,
  `tasks.md`, `evidence.md`). The new sentence matches D5 and
  `leftoverTempEntries`. No new finding.
- **Presiding verification (outside the runner, so without the per-run
  folder):** `TMPDIR=<private> node --test` on `tests/test-rules.test.mjs`,
  `tests/default-branch-integration.test.mjs`,
  `tests/default-branch-integration-lineage.test.mjs`,
  `tests/openspec-preflight.test.mjs` and
  `tests/documentation-target-review.test.mjs`: 81 pass, 0 fail, and 0
  entries left in the private `TMPDIR`. This directly confirms D1, D2 and D3
  for these files. Strict validation is valid, and the static test-rules check
  passed.
- **Outcome:** supported within tested conditions. Test runs, successful
  integration, and integration that fails before its worktree exists leave no
  new `osgk-*` entry except `osgk-test-logs`. A failed merge still retains and
  reports its recovery worktree.
- **Limitations kept:** the full pre-integration check (run by Change
  Complete); Node 20; Windows. Findings 2 and 3 from round 1 are accepted
  deviations.
- **Human Acceptance:** the plan has no Human Acceptance label. The owner
  approves completion. The draft `release-notes.md` needs the owner's
  confirmation before any use; completion publishes nothing.
- **Result:** stable; ready for acceptance.
