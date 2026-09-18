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
  candidate and the manifest entry hash equals the prepared bytes.
- **Command:** `node --test tests/osgk-release-bundle.test.mjs`
- **Result:** Pass (12 tests, 0 failures). The source checkout no longer needs
  to pre-bind the release.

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

## Human Acceptance 1: A real release needs no manual binding edit

- **Status:** Pending. Not yet observed; Change Review owns the acceptance
  request and the owner observation.
- **Required observation:** The owner prepares the next release from `main`
  after a Pi extension change and receives a candidate tuple without editing
  the protocol's recommended install specification.
- **Limitation:** If the next release does not include a Pi extension change,
  the observation cannot be produced; the limitation is recorded instead of
  building artificial apparatus.

## Related correction during execution

- **EXEC-CORRECTION-1:** The integration suite exposed a latent test defect.
  `tests/pi-isolated-review.test.mjs` asserted the preflight's "current" case
  against the compatibility **floor** tag, while the protocol's recommended
  release had already advanced to `v1.12.1` (commit `55380a86`). The case now
  compares against the recommended release, matching the accepted
  floor/recommendation separation. No product behavior changed; the focused
  Pi test family passes again.

## Limitations

- The source checkout's recommended install specification remains the last
  released value by design; the built bundle carries the candidate.
- Publication authority and the release commit push approval are unchanged.
- No release, publication, or remote effect was performed during execution.
