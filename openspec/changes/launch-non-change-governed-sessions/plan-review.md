# Plan Review

## Round 1 — Preflight (automatic entry from Change Initiate)

- **Entry provenance:** automatic, from Change Initiate checkpoint `bcfad7bb`.
- **Branch / base:** `change/launch-non-change-governed-sessions`, base `main@f5fed02a`; clean worktree.
- **Complete-plan readiness:** passed; `isPlanningComplete: true`; strict validation passed; `skip_specs` absent with `governed-work` deltas present.
- **Practice archive:** `specs-invalid` on `openspec/specs/governed-work/spec.md`: after merge, the two MODIFIED requirements exceeded 500 characters (strict warning).

### Finding PR1-1 — merged requirement text too long

- **Source:** practice archive.
- **Disposition:** accepted; plan defect within protected meaning.
- **Correction class:** bounded; routed to Change Update in this session.
- **Correction:** shortened "Covered lifecycle handoffs…" without changing meaning; moved the `--workspace` and cwd-check rule with its two scenarios from "Agents use the helper first…" into a new ADDED requirement "Direct launches name the workspace and verify the cwd". Same obligations, same scenarios.
- **Coverage note:** no substantive Stage 1 had run, so the corrected checkpoint is still reviewed as coverage `new`.
