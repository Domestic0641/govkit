# Design: move-conversion-kit-checkpoint

## Context

- **Old checkpoint:** `fdc4dc43`, named in `workspace/STATUS.md` and in the
  header comments of each `sources.txt`.
- **New checkpoint:** `T = 64424a6f`, which is this change's base and
  `main` when planned.
- **What moved:** measured with `git diff fdc4dc43 64424a6f` on the paths
  listed in each ledger's `sources.txt`.

| Ledger | Files changed | Hunks (`-U0`) | Checker at `T` before the move |
| --- | --- | --- | --- |
| planning | 1 (`osgk-change-initiate` skill) | 1 | 0 problems, 26 warnings (the AU12 rows, which A2 owns) |
| frame | 12 (helpers, model roles, `harness-workspaces`, `operations-and-handoffs`, `governed-review` and `governed-work` specs) | 97 | 14 problems, all "not in ledger" |
| change | 1 (`osgk-change-update` skill) | 1 | 1 problem: `testing-and-evidence.md#Run the project's declared pre-integration check` not in ledger |

The 14 frame problems and the 1 change problem are drift: the sources gained
statements after `fdc4dc43`. The pre-move counts that apply are therefore
those at `fdc4dc43`: 0 problems in all three ledgers and 26 planning
warnings.

There are 15 archived changes in the range, from
`2026-10-28-bootstrap-openspec-kit2` to
`2026-10-31-check-integration-before-archive`.

## Goals and non-goals

- **Goal:** prove that nothing in the range was missed. Every source hunk is
  cited by a row, and every archived change has one disposition.
- **Non-goal:** new design, rewriting drafts, or ledgers for the review,
  execute or complete workflows.

## Credible baselines and what was kept

- **Simpler baseline (rejected):** bump the checkpoint line and re-read only
  the changed files, with no register and no audit. It cannot show that
  nothing was missed, and the roadmap's real-use proof requires that.
- **Kept, and why:**
  - **Register:** archived changes also alter files outside the ledger
    sources, such as review, execute and complete text and runtime code. Only
    a per-change disposition shows that those were considered.
  - **Independent audit:** the converter's own pass cannot also be its
    check. The roadmap names a fresh-session audit.
  - **Conditional classifier:** used only when plain rules leave rows
    unresolved, so it costs nothing when unneeded.
- **Removed:** live behaviour checks, because the workspace is non-normative.
  The evidence record says "no behaviour change expected".

## Decisions

### D1. Sittings and models

Each sitting ends in one commit on this branch.

1. **Converter** (this change's Execute session, worker default, Opus 5.5
   medium):
   - diff each ledger's sources;
   - run pass 1 (inventory) and pass 2a (plain classification) rows for each
     hunk;
   - add the superseded and removed marks;
   - write the register and the brief section;
   - update `STATUS.md` and the `sources.txt` headers.
2. **Classifier.** Runs only if rows remain at `review`. It is a work launch
   at Opus 5.5 high and resolves those rows. Owner-level conflicts go to A3
   as held items. Stop and recommend a rerun at Fable 5.1, for owner
   approval, if either of these exceeds a handful (about five):
   - conflicts;
   - rows that need new catalogue entries.
3. **Auditor.** A work launch in a fresh session at Opus 5.5 high. It fixes
   nothing. It samples register entries and rows against the diffs and
   reports misses or findings in `workspace/conversion/drift/audit.md`.
4. **Remediation.** Runs only if the audit has findings. It is the Execute
   worker at Opus 5.5 medium and fixes each finding.

Sittings 2 and 3 are work launches. Work launches are unmapped, so each uses
`session-handoff.mjs` with the explicit pair named above and asks the owner
before it launches.

### D2. Row and locator rules

Use the mapping brief's existing pass 1 and 2a vocabulary and the decision
register. Locators keep their file#heading form at `T`.

- An unchanged locator carries forward with no edit.
- A changed or new statement gets a new row citing `T`. Any row it replaces
  is marked `superseded by <new row>`.
- A removed statement's row is marked `removed from kit`.
- Each row added in this change cites its source hunk (file and `T` line
  range), so the audit can trace each hunk to its row.

### D3. Register format

`workspace/conversion/drift/register.md` has one table row per archived change:
change name, files it touched, disposition (one of the five), and a reason or
row/held-item reference. "No agent-behaviour content" always carries its
reason.

### D4. Drafts

Where a moved source feeds an existing draft (`workspace/drafts/`), add a
named held item to that draft or its held list, pointing to the new row. Do
not rewrite draft text.

### D5. Model overlay

`model-roles.yaml` in this change sets two worker tiers:

- default: `claude-bridge/claude-opus-5-5` at medium;
- first-line: `claude-bridge/claude-opus-5-5` at high.

Planner and plan-reviewer inherit host defaults. Checked at planning time:
`loadProfiles`/`selectPair` resolve Execute's default tier from the change
layer, and the model ID is in `paseo provider models pi`.

## Risks and trade-offs

- **Many frame spec additions may need new catalogue entries.** The
  sitting 2 threshold stops escalation drift.
- **Rows can look "plain" while hiding a conflict.** The audit samples
  against the raw diff, not against the converter's summary.

## Evidence and Acceptance Plan

| ID | Claim | Proof |
| --- | --- | --- |
| AE-1 | Checker is clean | `node workspace/bin/check-mapping.mjs planning\|frame\|change` each report 0 problems; planning stays at 26 warnings, or each difference is explained by a new row |
| AE-2 | Every hunk is cited | A recorded hunk list (`git diff -U0 fdc4dc43 64424a6f -- <sources>`, 99 hunks at planning time) where each hunk names its row(s) or carry-forward reason |
| AE-3 | Register is complete | `register.md` has exactly the 15 archived change names in the range, each with one allowed disposition |
| AE-4 | Audit | The fresh-session audit reports no misses, or every finding is remediated and re-checked |
| AE-5 | Boundaries held | `git diff --name-only 64424a6f` shows only `roadmaps/action-framework-conversion/workspace/` and this change folder, and no roadmap files |
| AE-6 | Validation | `openspec validate move-conversion-kit-checkpoint --strict` and `git diff --check` pass |
| BE-1 | Agent behaviour | No behaviour change expected: the workspace is non-normative and no installed agent reads it |

Results go in `evidence.md` in this change.

### Tests and verification proportionality

No tests are added. The existing checker and git diffs are the proof.

### Effect envelope

Writes are limited to the workspace paths and this change folder. There are
two owner-approved work launches (classifier if needed, and auditor) on this
host. No Windows host actions. No publication beyond the `balanced` policy's
required checkpoints.

## Documentation Plan

| ID | Target | Change |
| --- | --- | --- |
| DP-1 | `workspace/docs/mapping-brief.md` | New "Checkpoint move" method section under §9 Passes, describing the method used here (D2, D3, the sittings) so later moves reuse it |
| DP-2 | `workspace/STATUS.md` | Checkpoint line names `64424a6f`; add a short "Checkpoint move fdc4dc43 → 64424a6f" entry like the earlier one |
| DP-3 | `workspace/conversion/drift/register.md` | New register (D3) |
| DP-4 | `workspace/conversion/*/sources.txt` headers | Name `64424a6f` instead of `fdc4dc43` |

All targets are non-normative working files.
