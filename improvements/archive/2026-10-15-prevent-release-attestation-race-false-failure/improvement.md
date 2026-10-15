# Prevent delayed release attestations from causing false failures

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, release, publication, or other lifecycle authority.

- **Title:** Prevent delayed release attestations from causing false failures
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

The release command can publish an immutable GitHub release successfully and
then report `release-command-failed` because immediate verification runs before
GitHub makes the release attestation available. The operator sees a failure
after the irreversible publication has succeeded, making an unsafe retry of
the full release command appear plausible.

The command should wait for a short, bounded period when an attestation is
still being produced. If verification remains unavailable, it should say that
publication succeeded but verification is unresolved, then provide
verification-only recovery commands. It must not direct the maintainer to
recreate or replace the immutable release.

## Current understanding and evidence

A publication of `v1.13.0` reproduced the failure:

- the command created the release for source commit
  `25d39e24e0ab8a95eabd9c13e7e62a86db300055`, uploaded
  `osgk-release.tar.gz`, published the release, confirmed immutable status, and
  then invoked `gh release verify`;
- immediate verification returned `no attestations for tag v1.13.0` and the
  command reported `release-command-failed`;
- GitHub recorded publication at `2026-09-20T15:23:17Z` and the valid signed
  attestation at `2026-09-20T15:23:18Z`;
- later `gh release verify` and `gh release verify-asset` calls both succeeded;
  and
- the remote asset digest and local candidate digest both equaled
  `sha256:18b793ff574ce28cb1a069007e7d92b61332b401956eaee211b57e00e32cfbfd`.

Direct source inspection explains the timing. `scripts/release.mjs` publishes
the draft with `gh release edit --draft=false --latest`, checks immutable
status, and immediately runs release and asset attestation verification without
retry or delay. Its command wrapper converts any nonzero GitHub CLI result into
the generic `release-command-failed` diagnostic.

The evidence covers one successful GitHub publication and subsequent
verification. It supports the observed availability race but does not establish
a universal attestation delay or guarantee that every missing-attestation
result is transient.

## Exploration, ideas, and options

The smallest complete correction is to retry only the post-publication
attestation checks with a finite delay and limit. The retry should apply only
to a result that can represent temporary attestation unavailability, not to
arbitrary authentication, integrity, tag, asset, or network failures.

If the bounded retry expires, the command should inspect the canonical release
and report that publication succeeded while verification remains unresolved.
The report should preserve the tag, source commit, asset digest, and exact
verification-only recovery commands. It must not recreate the release, upload
a replacement asset, move the tag, or imply that restarting the immutable
release operation is safe.

Treating the first missing-attestation response as terminal preserves a simple
implementation but retains the misleading operator outcome. Retrying every
failed GitHub CLI command would hide unrelated failures and add unnecessary
complexity. A generalized retry framework is therefore not warranted by this
evidence.

## Recommendation and likely value

Add a small bounded retry around release and asset attestation availability,
with focused tests that simulate an initially missing attestation followed by
success and a retry limit that expires. Preserve immediate failure for
non-retryable verification errors. On exhausted retries, reconcile the remote
release state and emit a specific post-publication diagnostic plus
verification-only recovery commands.

This should remove the demonstrated false failure and reduce the risk of
repeating an irreversible action without weakening attestation or asset
integrity checks.

## Related proposals and roadmap fit

The active `make-release-preparation-self-contained` proposal concerns source
selection, isolated candidate preparation, release channels, and Pi identity
binding. It does not cover delayed post-publication attestation availability,
so this packet remains separate and narrowly focused.

The archived `reliable-release-authentication` proposal addressed credentials
becoming unavailable after publication. It established the importance of
reporting a completed publication separately from a later verification failure,
but the cause and correction here are different: authenticated verification
works after GitHub finishes producing the attestation.

The active `deterministic-governance-action-packets` roadmap does not own
release publication behavior. This packet has no current roadmap relationship
and creates none.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not change release approval, publication ordering,
immutability, tag or asset identity, attestation requirements, or integrity
checks. It does not prescribe exact retry intervals before implementation
planning examines GitHub CLI failure details and testability. It does not
authorize an OpenSpec change, implementation, publication, replacement or
removal of `v1.13.0`, push, pull request, merge, or any other external effect.
