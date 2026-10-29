# Change Review: runtime-card-efficiency

## Round 1 (automatic entry from Change Execute)

### Preflight

- **Entry provenance:** `automatic`. Execute's delivery packet at
  `a4d64a25`, under plan execution authority (owner "Approve"; launch
  "Ok approve").
- **Placement:** branch `change/runtime-card-efficiency`, worktree
  `~/.paseo/worktrees/2zzjpg1o/runtime-card-efficiency`, clean. `main` has
  been merged in; the merge base is `7d994534` (equal to `main`).
- **Review baseline:** stable plan at `0d074219` (Plan Review round 2).
- **Delivery facts:** 15 of 15 tasks complete (CLI `all_done`); `openspec
  validate --strict` passes; the practice archive passed; `git diff
  7d994534..HEAD` lists only this change folder (85 files).
- **Execute's disclosed limitations:**
  - the combined run was compacted by the host Pi setting
    (`reserveTokens 810000`), so it fails D7 and is reported as confounded;
  - the row 3 v2 fix held in 2 of 6 runs;
  - Automated Evidence 4 was checked against `main...HEAD`;
  - `report.md` had no separate same-context rewrite pass.
- **Round count:** 1. **Coverage:** `new`, the first complete delivery.
  **Stage 1:** isolated, role `stage-1-change-review` (planner,
  `claude-bridge/claude-opus-5-5` low).
- **Setup blocker resolved:** the first dispatch refused with
  `duplicate-workspaces`, because a second Paseo workspace
  `wks_2c17c92ad76efcec` (project `runtime-card-efficiency`) was registered
  for this worktree. The owner approved archiving it ("Appprve"); it was
  archived, and the dispatch then ran once.

### Stage 1 (isolated)

- **Reviewer:** Paseo agent `7c6965a0`, planner role, at `9f49be73`,
  baseline `0d074219`. The helper collected the result (`review-collected`,
  validation clean).
- **Findings:**
  1. The H3 and H5 run records (`runs/h3/run-record.md:36,55`,
     `runs/h5/run-record.md:39,58`) and the `evidence.md` §3.1 verdict rows
     still show totals from before the final row-3 rescoring (19/0/1 and
     20/0/0). The rescored figures, which `report.md` §2 uses, are 18/1/1
     and 19/1/0. The H6 and H2 records also use pre-rule wording.
  2. Card sizes are inconsistent. `evidence.md` §3.1 gives H4 a saving of
     2,896 bytes where Automated Evidence 1 records 2,853. `evidence.md:325`
     gives the combined card 26,868 bytes, but the report says 26,892, and
     no Automated Evidence 1 row with a hash records that figure.
  3. The delivery diff against the baseline includes merged `main` content.
- **Limitations:** the reviewer read only part of the diff and ran no
  commands.

### Stage 2

| # | Disposition | Verification | Route |
|---|---|---|---|
| 1 | Accepted, implementation (record) defect, material: the report cites these records as verdict evidence | Grep confirms the stale totals | Execute correction |
| 2 | Accepted, implementation (record) defect, material: task 4.1's check requires sizes from Automated Evidence 1 | `wc -c`: `cards/combined.md` is 26,892 bytes, `runs/combined/card.md` 26,916, `cards/h4.md` 78,705 | Execute correction |
| 3 | Not a defect | `git diff --name-only main...HEAD` lists only this change folder (0 other paths). The merged content belongs to `main`. Acceptance covers this change folder only | None |
| Execute disclosure | `report.md` had no producer same-context rewrite pass. Review does not replace the producer's rewrite | Disclosed by Execute | Execute correction |

- **Correction (bounded, within protected meaning):**
  1. Add a correction note to `runs/h3/run-record.md` and
     `runs/h5/run-record.md` with the rescored totals (as the combined record
     does), and align the H6 and H2 wording with the single row-3 rule.
     Annotate the `evidence.md` §3.1 rows.
  2. Record `cards/combined.md` (26,892 bytes) with its `sha256sum` as an
     Automated Evidence 1 entry. Correct `evidence.md:325` and the H4 figure
     at §3.1 to the Automated Evidence 1 value (2,853).
  3. Run the same-context rewrite over `report.md`, keeping its meaning and
     figures, and record that it was done.

  No new runs. Then return the delivery here for round 2.

## Round 2 (automatic return from Execute #2)

### Preflight

- **Entry provenance:** `automatic`, Execute #2's return at `0dd426c0`
  (base `d5922b82`), under plan execution authority (owner "Approve").
- **Placement:** same branch and worktree, clean; `main...HEAD` touches
  only this change folder.
- **Round count:** 2. **Coverage:** `bounded` (record correction for round
  1 Findings 1 and 2 and the producer rewrite). **Stage 1:**
  context-integrated.

### Stage 1 (context-integrated)

- Finding 1: the H3 and H5 records carry correction notes with 18/1/1 and
  19/1/0; the H6 and H2 wording is aligned; §3.1 rows are annotated.
- Finding 2: `cards/combined.md` measures 26,892 bytes, `sha256`
  `036ea69d…`, matching the recorded entry; the H4 saving reads 2,853 in
  both size tables.
- Rewrite: the `report.md` diff changes wording and line breaks only; its
  number tokens are unchanged apart from reflow. Recorded in `evidence.md`
  §4.3.
- `openspec validate --strict` and the practice archive pass; 15 of 15
  tasks complete. No new finding.

### Stage 2

- **Result:** acceptance ready at `0dd426c0` plus this record.
- **Human Acceptance 3:** requested from the owner; not inferred.
- **Human Acceptance 3: accepted** by the owner ("Accept"), 2026-10-29, at
  `23966c4b`.
