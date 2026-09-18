## 1. Prepare the candidate recommendation in the release builder

- [ ] 1.1 In `scripts/osgk-release-bundle.mjs`, change the Pi release binding validation to require only the compatibility-generation agreement, return the candidate recommended install specification, and stop failing on a stale source recommendation.
- [ ] 1.2 When Pi-owned surfaces changed, stamp the candidate recommended install specification into the staged protocol and update that managed file's manifest hash from the prepared bytes before the manifest is written.
- [ ] 1.3 Preserve the existing recommendation unchanged when no Pi-owned surface changed.

## 2. Extend focused release evidence

- [ ] 2.1 Add coverage for a Pi surface change with a stale source recommendation: candidate construction succeeds, the built bundle's protocol recommends the candidate, and the bundle manifest hash matches the prepared file.
- [ ] 2.2 Confirm a compatibility-generation disagreement still fails with `pi-release-binding-mismatch`.
- [ ] 2.3 Confirm a release with no Pi-owned surface change preserves the existing recommendation.

## 3. Update release guidance

- [ ] 3.1 Update `docs/release-readiness.md` to describe the automatic candidate recommendation and remove the source pre-binding requirement.

## 4. Validate the delivered change

- [ ] 4.1 Run the focused release test family and strict OpenSpec validation.
- [ ] 4.2 Run `git diff --check` and the repository documentation link/structure checks for the changed guidance.
