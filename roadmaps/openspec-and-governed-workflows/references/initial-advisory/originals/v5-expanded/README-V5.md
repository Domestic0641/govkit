# OSGK task hierarchy review - V5

**Source:** `Domestic0641/openspec-governance-kit`, Git commit `e1dd8392ddf6c9d4097fcd691a1320675e4e9153` (read-only; no GitHub writes).

**Status:** Review proposal. V5 revises only the proposed `Structure delivery tasks` section of `.openspec-kit/standards/planning-and-exploration.md` and the proposed `rules.tasks` of `openspec/config.yaml`. Change Boundaries and Change Initiate remain byte-for-byte as in V4.

**OpenSpec versions checked:** OSGK-pinned `v1.8.0` and GitHub latest `v1.14.1` (released 2026-10-06). The upstream `spec-driven` template in both versions uses numbered group headings and task checkboxes. v1.8.0's `src/utils/task-progress.ts` parses indented checkbox subtasks; v1.14.1 further requires per-checkbox verification text and that each group complete its own needed tests and documentation.

**Native semantics:** Task group headings are not tracked as checklist tasks. Nested checkboxes are tracked individually. Parent checkbox completion and verification of the combined result are not automatically inferred from checked subtasks. `rules.tasks` influences instructions when OpenSpec generates tasks; it does not enforce correctness or add separate verification metadata.

**Avoid duplicating governance:** The Planning standard owns full task quality and lifecycle boundaries. Native `openspec/config.yaml` contains only compact artifact-generation guidance. Change Initiate uses the existing direct references; Plan Review applies existing independent completeness checks. The config belongs to the OSGK source project and is not automatically installed into Dagster or other consumer projects.

**Minimal success checks:** Assess a broad telemetry-like proposal and a Dagster-like composite task before adopting. Check that (1) multi-step task groups are coherent and checkable, (2) independent parts are tracked, (3) task checkboxes specify a faithful verification path/expected result, (4) each group completes its necessary tests/docs, and (5) genuine combined integration is not substituted with unrelated component passes. No new permanent test harness required.

**Package:** The combined redline PDF includes all four complete documents, with untouched pages preserved. Version-specific Markdown/patches are provided for the two edited candidates. `v4-to-v5` patches isolate exactly what changed in this revision.
