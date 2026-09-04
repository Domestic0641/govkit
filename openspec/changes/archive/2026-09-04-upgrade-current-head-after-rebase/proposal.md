## Why

A normal `git pull --rebase` rewrites an unpushed Governance Kit upgrade checkpoint even when every managed byte remains unchanged. The installed launcher then reports `v2-checkpoint-missing` and cannot upgrade the repository's latest clean commit.

The live Dagster `v1.9.1` Human Acceptance attempt reproduced this after an ordinary rebase and later fast-forward. Users must be able to upgrade current `HEAD` without restoring obsolete ancestry, editing installation records, or avoiding normal Git workflows.

## What Changes

- Preserve the successful bounded rebase implementation and its real Dagster acceptance as historical delivery evidence.
- Record that `simplify-toolkit-setup-and-upgrade` superseded the checkpoint-specific mechanism with current-state manifest recognition, which satisfies the same user outcome without ancestry reconstruction.
- Close the contradicted same-invocation Pi recommendation as superseded here and retain it only under `bind-pi-extension-upgrades-to-releases`.
- Archive this change without applying its obsolete delta to the current accepted specifications.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The historical `toolkit-upgrade` delta is superseded by the accepted current-state architecture and must not update the current specification.

## Impact

The change remains standalone; the active deterministic-action-packets roadmap is unrelated and receives no lifecycle effect. Its delivered v2 predecessor recognizer, focused tests, and old guidance are historical rather than current production owners. Completion changes no implementation or accepted behavior.

`bind-pi-extension-upgrades-to-releases` remains the sole active owner of the separate Pi recommendation outcome.

## Evidence and Acceptance Plan

- **Automated Evidence 1 — bounded checkpoint classification:** Existing Toolkit Sync fixtures prove exact-checkpoint precedence and one linear rebased-equivalent success, then refuse multiple equivalents, merge/non-first-parent lineage, an out-of-bound or missing applied-from baseline, an intervening managed change even when later restored, and a wrong bound state/identity/source.
- **Automated Evidence 2 — retained upgrade safety:** Existing focused Toolkit Sync cases remain authoritative for current managed drift, malformed/public-plan mismatch, source mismatch, assessment/apply replay, approval, checkpoint creation, and `already-current`; rerun the owning test file because recognizer composition changes.
- **Automated Evidence 3 — documentation and structure:** Existing documentation/distribution checks confirm canonical and installed guidance describe latest-clean-HEAD upgrade after content-preserving rebase without implying automatic repair or weakened drift refusal. Strict OpenSpec, inventory, syntax, and diff checks pass.
- **Human Acceptance 1 — real Dagster current-HEAD upgrade:** After separately authorized reviewed publication, the owner runs Dagster's installed launcher at the latest clean commit. Expected: `v1.9.1` or its superseding patch recognizes the rebased v2 installation, presents one ordinary upgrade plan, and changes nothing before explicit `approve`. Limitation: this proves the observed linear Git history and managed state, not arbitrary rewrite shapes.
- **Human Acceptance 2 — downstream Pi handoff:** Preserve the contradicted first-upgrade observation, then record it as superseded in this change because the surviving Pi change owns recommendation composition with the accepted updater architecture.

## Supersession disposition

The confirmed user outcome—ordinary project-history rewriting must not make an unchanged OSGK installation unupgradeable—is now owned more generally by the accepted `simplify-toolkit-setup-and-upgrade` architecture. That architecture compares current managed bytes and manifests and deliberately removed checkpoint ancestry reconstruction. This change therefore has no remaining implementation or specification effect. Its archive uses `skip_specs: true`; the historical delta is removed rather than merged over the accepted replacement contract.
