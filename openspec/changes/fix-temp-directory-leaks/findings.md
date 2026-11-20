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
