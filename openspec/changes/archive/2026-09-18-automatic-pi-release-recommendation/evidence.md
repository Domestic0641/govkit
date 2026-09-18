# Evidence

Delivery evidence for `automatic-pi-release-recommendation`. Human Acceptance
remains pending Change Review and is not claimed here.

## Automated Evidence 1: Extension changes build with the candidate recommendation

- **Claim:** With Pi-owned surfaces changed and the source checkout recommending
  the predecessor release, candidate construction succeeds, prepares the
  candidate recommendation in the staged bundle, and keeps the manifest hash
  consistent with the prepared file.
- **Method:** `tests/osgk-release-bundle.test.mjs`. The binding test builds a
  temporary repository whose extension changed while its protocol still
  recommends `v1.12.0`, and asserts `validatePiReleaseBinding` returns
  `changed: true` with `recommendedInstallSpec` naming `v1.13.0`. The
  preparation test runs `preparePiReleaseRecommendation` against a staged
  protocol and manifest entry and asserts the staged `installSpec` becomes the
  candidate and the manifest entry hash equals the prepared bytes. The
  success-path test builds a complete candidate bundle with predecessor
  `v1.12.0` and candidate `v1.13.0`, then reads the produced archive and
  asserts the bundled protocol recommends the candidate and the written
  `release-manifest.json` entry hash equals the prepared protocol bytes. It
  skips with an explicit environment reason when the host has no usable `tar`,
  the undeclared prerequisite tracked by `make-windows-launcher-diagnostics-accurate`.
- **Command:** `node --test tests/osgk-release-bundle.test.mjs`
- **Result:** Pass (13 tests, 0 failures). The source checkout no longer needs
  to pre-bind the release, and the complete builder path is observed.

## Automated Evidence 2: Compatibility-generation disagreement still fails

- **Claim:** A project protocol and extension that identify different
  compatibility generations still fail candidate construction with
  `pi-release-binding-mismatch`.
- **Method:** The same focused binding test commits an extension tagged
  `v1.11.0` against a protocol tagged `v1.12.0` and asserts the coded failure.
- **Result:** Pass. The generation gate is unchanged; only the source
  recommendation requirement was removed.

## Automated Evidence 3: Releases without a Pi change preserve the recommendation

- **Claim:** When no Pi-owned surface changed from the predecessor, no
  preparation occurs and the bundled protocol keeps the existing recommended
  release.
- **Method:** `validatePiReleaseBinding` returns `changed: false` for an
  unchanged surface, and `preparePiReleaseRecommendation` returns the manifest
  unchanged without touching the staged protocol.
- **Result:** Pass. The no-change path is preserved.

## Human Acceptance 1: The automatic recommendation is accepted from bundle-level evidence

- **Status:** Accepted by the owner on 2026-09-18.
- **Accepted result:** The owner accepts the delivered behavior from the
  corrected bundle-level evidence: a release candidate built with a changed
  Pi-owned surface and a stale source recommendation produces a bundle whose
  protocol recommends the candidate and whose manifest hash matches the
  prepared protocol.
- **Deferred real-use observation:** A production release cannot exercise this
  before the change is integrated and a later release changes the Pi extension
  again; that observation is future evidence, not a completion blocker.

## Related correction during execution

- **EXEC-CORRECTION-1:** The integration suite exposed a latent test defect.
  `tests/pi-isolated-review.test.mjs` asserted the preflight's "current" case
  against the compatibility **floor** tag, while the protocol's recommended
  release had already advanced to `v1.12.1` (commit `55380a86`). The case now
  compares against the recommended release, matching the accepted
  floor/recommendation separation. No product behavior changed; the focused
  Pi test family passes again.

## Change Review local verification

Commands were re-run against the exact reviewed checkpoint
`290020aae5ac3909aff84679f0ba852730146689` during consumption of the external
Stage 1 packet, resolving Review Finding `CR-S1-003`.

- `openspec status --change automatic-pi-release-recommendation --json` →
  `isPlanningComplete: true`, `isComplete: true`.
- `openspec validate automatic-pi-release-recommendation --strict` → valid.
- `openspec show automatic-pi-release-recommendation --json --deltas-only` →
  `deltaCount: 1`, `release-readiness` MODIFIED.
- `git diff --check` → clean.
- `node --test tests/osgk-release-bundle.test.mjs tests/pi-isolated-review.test.mjs`
  → 33 pass, 0 fail.
- `./osgk-test` → 19 pass, 0 fail (includes `documentation-target-review`).
- `./osgk-test --integration` → 102 pass, 0 fail.
- Trial success build from this checkpoint with predecessor `v1.12.0` and
  candidate `v1.13.0`: bundled protocol `installSpec` becomes
  `git:github.com/Domestic0641/openspec-governance-kit@v1.13.0`, and the
  manifest entry hash equals the prepared protocol bytes.
- **Limitation:** the trial build was a local observation, not yet a retained
  test; Review Finding `CR-S1-002` tracks adding it.

## Limitations

- The source checkout's recommended install specification remains the last
  released value by design; the built bundle carries the candidate.
- Publication authority and the release commit push approval are unchanged.
- No release, publication, or remote effect was performed during execution.

## Change Complete

- **Archive transaction:** `openspec archive automatic-pi-release-recommendation
  --json --yes` returned structured success with no warnings: `archivedAs:
  2026-09-18-automatic-pi-release-recommendation`, `specsUpdated: true`, one
  modified requirement.
- **Accepted specification:** `openspec/specs/release-readiness/spec.md` now
  prepares the candidate recommendation in the built bundle, keeps the
  compatibility-generation agreement check, and no longer fails candidate
  construction on a stale source recommendation.
- **Archive-link inventory:** the change contained no supported Markdown links
  or images, and no Markdown link outside it referenced its active path; no
  rewrites were required.
- **Roadmap effect:** none. The change is standalone; no roadmap item, status,
  or pointer changed.
- **Validation:** `openspec validate --all --strict` reports 21 passed, 0
  failed.
- **Completion checkpoint:** the `complete:` commit on this branch is the
  completion descendant of accepted delivery `b4d0a5a3`.
- **Integration and publication:** direct no-fast-forward integration into
  `main` under the recorded `balanced` policy; the exact merge, publication,
  and cleanup result is reported in the completion handoff.
