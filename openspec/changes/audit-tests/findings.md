# Change Review findings: audit-tests

## Round 1

- **Entry provenance:** automatic, from Change Execute (return approval "Ok approve").
- **Baseline / delivery:** `0b9891bda` (Plan Review stable) .. `bd0303c5c` (`execute:`), branch `change/audit-tests`, clean; 8/8 tasks checked.
- **Coverage / rigor:** `new` / Focused; isolated read-only Stage 1.
- **Reviewer:** requested and observed `pi-reviewer` `claude-bridge/claude-opus-5-5` thinking `high`, as the owner asked. Result usable; no flags.
- **Stage 1 summary:** the code meets the plan. Set-up clones replaced, only the `integration-check` exemption remains with an accurate reason, `exempt-no-reason` and the 600 s lane timeout work, all 23 files run in a tier. No scope or authority drift.

### Stage 2 dispositions

All are implementation or evidence corrections within the confirmed meaning. They go to a new Change Execute; no plan change.

| Finding | Disposition | Correction for the executor |
| --- | --- | --- |
| RF1 AE-5 record misstates its outputs | Accepted | In `evidence.md`, correct the fast-tier lane figure (2.6 s in `osgk-test.txt`) and skip counts (1 fast, 8 integration); rerun the three entry points saving each exit status with its output |
| RF2 more files without a group row | Accepted (D1 treats a missing row as a fix) | Add group rows in `docs/testing.md` for `frame-cli-mode`, `governance-fact-catalog`, `line-endings` and `local-residue`; record `git-isolation` as covered by "Git fixtures"; mark these files `fixed` in the audit table where a row was added |
| RF3 `osgk-release-bundle` row merges two fixtures | Accepted | Describe the candidate snapshot and the separate bare-remote fixture in separate clauses |
| RF4 docs copy inventory facts | Accepted | Drop the size label from the `integration-check` row; replace "Today the only entry is ..." with a pointer to `TEST_LIMITS` |
| RF5 audit not tied to a commit | Accepted | Name the commit or tree the audit checked (the audited files are unchanged at `bd0303c5c`) |

Observations (no action): lane timeout is judged after the run, matching the spec; the duplicated lane scenario is harmless; Human Acceptance 1 stays pending.

- **Route:** implementation correction, new executor; delivery returns here for a `bounded` round 2.
