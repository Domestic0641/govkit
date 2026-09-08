## Why

Release candidate construction currently takes the Pi validation predecessor from the historical compatibility list. That list intentionally ends at `v1.9.7`, so a `v1.10.2` candidate is compared with `v1.9.7` instead of the current canonical predecessor, `v1.10.1`. The result is a false `pi-release-binding-mismatch` even though no Pi-owned surface changed after `v1.10.1`.

The owner observed this failure while starting a patch release and approved this standalone plan after confirming that the compatibility catalog remains necessary for supported historical upgrades. This change restores the accepted release-readiness contract; it does not change that contract.

## What Changes

- Rename the release builder's historical tag allowlist from `SUPPORTED_TAGS` to `SUPPORTED_COMPATIBILITY_TAGS` so its compatibility-only responsibility is explicit.
- Reuse the canonical predecessor already resolved by the release version-selection path, retain its peeled immutable commit identity, and pass both tag and commit explicitly into release-bundle construction and Pi validation.
- Preserve the fixed historical compatibility catalog, its generated manifests, and unsupported-legacy refusal behavior.
- Preserve the Pi gate: a real Pi-owned delta still requires the protocol tag, derived install specification, and extension self-tag to identify the candidate release.
- Add focused regression evidence for an unchanged Pi surface after the canonical predecessor and for a changed Pi surface with matching and mismatching candidate identities.
- Exercise candidate construction without publication to prove the operator-visible failure is removed.

Smaller-looking fixes do not solve the problem. Advancing an unchanged Pi pin violates accepted behavior. Adding newer releases to the historical compatibility allowlist expands a separate support promise and fails again after the next release. Hard-coding `v1.10.1` merely moves the failure forward once.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The accepted `release-readiness` specification already requires comparison with the canonical predecessor and preservation of the existing Pi pin when no Pi-owned delta exists. This implementation correction therefore uses `skip_specs: true` and creates no delta specification.

## Impact

Expected implementation is limited to `scripts/release.mjs`, `scripts/osgk-release-bundle.mjs`, and focused release-bundle tests. No runtime dependency, public API, historical compatibility promise, Pi package identity, documentation contract, release artifact, tag, or remote state changes as part of delivery. The release command continues reading canonical tags but performs no new remote mutation.

The change is standalone. The active deterministic-governance-action-packets roadmap concerns communication and CLI experiments, and its active change has no ownership or dependency relationship with this release correction. No active improvement packet supplies or gains scope.

## Evidence and Acceptance Plan

### Automated Evidence 1: Canonical predecessor is used

Run focused deterministic tests showing that release selection supplies the actual canonical stable predecessor tag and peeled commit to bundle construction and Pi validation. Local Git must resolve the tag to that exact commit, and the check must not recover either value from `SUPPORTED_COMPATIBILITY_TAGS`.

### Automated Evidence 2: Unchanged Pi pin is preserved

Exercise the `v1.10.1` to `v1.10.2` case against the repository state in which no Pi-owned surface changed after `v1.10.1`. Candidate construction must pass while the protocol and extension remain pinned to `v1.10.1`.

### Automated Evidence 3: Changed Pi surfaces remain guarded

Exercise changed Pi-owned surfaces with matching and mismatching candidate identities. Matching protocol tag, install specification, and extension self-tag must pass; a stale or inconsistent identity must still fail with `pi-release-binding-mismatch`.

### Automated Evidence 4: Compatibility catalog is unchanged

Run the focused catalog checks and inspect the generated catalog identity set. The supported tags and pre-tag source commits must remain unchanged apart from the internal constant rename.

### Automated Evidence 5: Candidate build completes without publication

Run the real local candidate-build path for a non-publishing `v1.10.2` candidate from the reviewed source state. It must produce a valid deterministic bundle and manifest without creating or publishing a Git tag or GitHub Release.

### Automated Evidence 6: Invalid predecessor evidence fails closed

Exercise lower-level bundle calls with omitted, malformed, locally unresolved, and local/remote-mismatched predecessor identities. Each must return its intended coded diagnostic before creating a bundle, tag, or publication effect.

### Automated Evidence 7: Repository validation remains green

Run strict OpenSpec validation, the focused release tests, directly affected broader release checks justified by the shared boundary, and `git diff --check`. Reuse unaffected platform and updater evidence where their code and assumptions remain unchanged.

### Human Acceptance 1: Patch-release preparation no longer demands a false Pi bump

After Change Review, present the owner with the candidate-build result and the preserved Pi identities. The owner confirms that an ordinary patch candidate with no Pi delta proceeds locally without requiring a `v1.10.2` Pi pin and without publication.

## Confirmed planning authority

The owner approved this refined scope and sequence in the initiating conversation on 2026-09-08 with “ok approve this.” Planning may create and validate this complete standalone plan, checkpoint it with an `initiate:` commit, and enter Plan Review Preflight automatically. That approval grants no implementation, Pi pin change, release creation, publication, roadmap mutation, acceptance, or completion authority.
