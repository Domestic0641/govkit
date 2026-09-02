## Why

A normal `git pull --rebase` rewrites an unpushed Governance Kit upgrade checkpoint even when every managed byte remains unchanged. The installed launcher then reports `v2-checkpoint-missing` and cannot upgrade the repository's latest clean commit.

The live Dagster `v1.9.1` Human Acceptance attempt reproduced this after an ordinary rebase and later fast-forward. Users must be able to upgrade current `HEAD` without restoring obsolete ancestry, editing installation records, or avoiding normal Git workflows.

## What Changes

- Recognize one verifiably equivalent rebased v2 checkpoint when the original exact checkpoint is absent from current ancestry.
- Require the recorded applied-from commit to remain an ancestor, intervening commits to leave managed surfaces unchanged, and the rebased checkpoint to reproduce the exact operation path set, state blob, and managed identities.
- Preserve exact-checkpoint precedence and every dirty, malformed, ambiguous, source-mismatch, state-drift, and managed-drift refusal.
- Explain that ordinary product commits and rebases remain upgradeable when Kit-managed state is unchanged.
- Add focused Toolkit Sync regression evidence and resume the real Dagster upgrade only after reviewed publication.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `toolkit-upgrade`: Recognize a clean current repository after its valid v2 Kit checkpoint was rebased without managed-content change.

## Impact

The change is standalone; the active deterministic-action-packets roadmap is unrelated and receives no lifecycle effect. It affects v2 predecessor recognition in `.openspec-kit/bin/toolkit-sync.mjs`, its existing focused tests, installed upgrade/recovery guidance, and the accepted `toolkit-upgrade` contract. It does not alter installation writes, approval, checkpoint creation, source acquisition, Pi mutation, publication, or Dagster until later Human Acceptance.

The published `bind-pi-extension-upgrades-to-releases` change remains independently reviewed; only its Dagster Human Acceptance is blocked on this prerequisite correction.

## Evidence and Acceptance Plan

- **Automated Evidence 1 — bounded checkpoint classification:** Existing Toolkit Sync fixtures prove exact-checkpoint precedence and one linear rebased-equivalent success, then refuse multiple equivalents, merge/non-first-parent lineage, an out-of-bound or missing applied-from baseline, an intervening managed change even when later restored, and a wrong bound state/identity/source.
- **Automated Evidence 2 — retained upgrade safety:** Existing focused Toolkit Sync cases remain authoritative for current managed drift, malformed/public-plan mismatch, source mismatch, assessment/apply replay, approval, checkpoint creation, and `already-current`; rerun the owning test file because recognizer composition changes.
- **Automated Evidence 3 — documentation and structure:** Existing documentation/distribution checks confirm canonical and installed guidance describe latest-clean-HEAD upgrade after content-preserving rebase without implying automatic repair or weakened drift refusal. Strict OpenSpec, inventory, syntax, and diff checks pass.
- **Human Acceptance 1 — real Dagster current-HEAD upgrade:** After separately authorized reviewed publication, the owner runs Dagster's installed launcher at the latest clean commit. Expected: `v1.9.1` or its superseding patch recognizes the rebased v2 installation, presents one ordinary upgrade plan, and changes nothing before explicit `approve`. Limitation: this proves the observed linear Git history and managed state, not arbitrary rewrite shapes.
- **Human Acceptance 2 — downstream Pi handoff:** After the approved Dagster Kit upgrade, the same invocation prints the separately actionable Pi extension recommendation without executing it. This resumes, but does not infer, the paused Pi change acceptance.
