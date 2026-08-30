## Why

Recognized-current upgrade currently rejects a repository when a later project
commit changes only project-owned content outside the marked Governance Kit
block in root `AGENTS.md`. That behavior contradicts the established ownership
boundary and blocked the real Dagster ETL upgrade from v1.2.0 to v1.3.0 even
though its installed provenance, managed block, and every other managed surface
remained intact.

## What Changes

- Make recognized-current assessment validate the canonical marked
  `AGENTS.md` block independently from the surrounding project-owned content.
- Permit later project commits to edit content outside that block without
  causing managed-surface drift, while continuing to require a clean target
  and trustworthy installed provenance.
- Preserve all project-owned bytes outside the block when upgrade replaces the
  block, and bind assessment and replay to the exact complete pre-upgrade input
  and planned result.
- Continue to reject missing, duplicate, malformed, ambiguous, or modified
  managed blocks and drift in every genuinely managed, generated, projected,
  configuration, plan, or state surface.
- Correct installed-state and assessment evidence so the managed-block
  identity is represented without claiming ownership of the entire file.
- Add focused regression and real-workflow evidence for the observed Dagster
  ETL shape, alongside existing install, upgrade, already-current, refusal,
  recovery, and release checks.
- Update maintainer and installed-user upgrade documentation where it currently
  implies that the whole `AGENTS.md` file must remain unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `toolkit-upgrade`: Recognized-current validation and upgrade preserve the
  established managed-block-only ownership boundary for root `AGENTS.md`.

## Impact

- **Implementation:** `.openspec-kit/bin/toolkit-sync.mjs` and its installed
  state, assessment-manifest, replay, and managed-identity handling.
- **Tests:** focused toolkit-sync fixtures, repository-root command coverage,
  and a disposable real-project upgrade check based on the Dagster ETL state.
- **Documentation:** `.openspec-kit/docs/getting-started.md`,
  `.openspec-kit/docs/toolkit-setup.md`, and source-maintainer release or setup
  guidance only where needed to describe the corrected boundary.
- **Accepted behavior:** one complete `toolkit-upgrade` requirement is modified;
  installation's existing tracked-project-`AGENTS.md` merge behavior remains
  unchanged.
- **Dependencies and boundaries:** exact OpenSpec 1.8.0 and the existing
  incoming-source installer remain authoritative. This change does not add a
  messy-upgrade engine, infer ownership, repair contradictory provenance,
  weaken clean-state checks, modify the Dagster ETL repository, publish a
  release, or adopt the active variant-upgrades improvement packet.

## Evidence and Acceptance Plan

### Automated Evidence 1: Project-owned edits no longer invalidate recognized-current upgrade

- **Check:** Build a faithful v2 installed fixture, commit a change only before
  the marked `AGENTS.md` block, run the real assessment and approved apply path,
  and compare the complete pre- and post-upgrade file outside the markers.
- **Expected result:** Assessment recommends upgrade, replay binds the exact
  input, apply replaces exactly one canonical block, every surrounding byte is
  preserved, and the resulting checkpoint and installed state verify.

### Automated Evidence 2: Managed and ambiguous states remain fail-closed

- **Check:** Exercise changed block content, missing or duplicate markers,
  malformed boundaries, changed kit files, managed state or public-plan drift,
  generated/projection drift, dirty targets, and assessment-to-apply changes.
- **Expected result:** Each unsupported or drifting state stops before mutation
  with its stable diagnostic, while no project-owned edit is misreported as a
  managed-surface change.

### Automated Evidence 3: Existing setup and release behavior remains coherent

- **Check:** Run focused toolkit-sync and bootstrap tests, fast and integration
  inventories, strict OpenSpec validation, distribution checks, links, and
  `git diff --check`.
- **Expected result:** Clean install, ordinary upgrade, already-current,
  recovery, release qualification, payload boundaries, and generated workflow
  behavior remain green without a parallel installer or provenance format.

### Automated Evidence 4: The real blocked workflow succeeds safely

- **Check:** In a disposable clone of the clean Dagster ETL checkpoint that
  exposed the defect, invoke the corrected canonical installer through its
  assessment, exact approval, apply, checkpoint, and repeat-invocation path.
- **Expected result:** The real project-owned infrastructure rule is preserved
  byte-for-byte, v1.3.0-or-later managed content is installed, the clone is
  clean at one verified upgrade commit, repeat invocation reports
  `already-current`, and the actual Dagster ETL checkout and remotes remain
  unchanged.

### Human Acceptance 1: Owner confirms the corrected ownership boundary

- **Observation or decision:** Review the focused diff and disposable Dagster
  ETL result, including the project-owned prefix, replaced managed block,
  installed-state evidence, and retained refusal cases.
- **Expected result:** The owner confirms that upgrade owns only the marked
  block, preserves project instructions, and has not weakened provenance or
  drift protection for other managed surfaces.
- **Timing:** After automated evidence and independent Change Review, before
  completion or release publication.

The primary real-use scenario starts with the same supported command a Dagster
ETL maintainer used: invoke the incoming canonical installer against a clean,
recognized-current project whose later commit changed only project-owned root
instructions. The system must assess, disclose, apply, checkpoint, and verify
the upgrade without requiring the maintainer to remove or reproduce those
instructions.
