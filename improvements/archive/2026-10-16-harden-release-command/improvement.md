# Harden the release command

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, release, publication, or other lifecycle authority.

- **Title:** Harden the release command
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Priority:** low
- **Status:** `active`

## Observation and desired outcome

The release command (`scripts/release.mjs`, run through `./osgk-release` or
`osgk-release.cmd`) has two remaining defects. Both can mislead a maintainer
during an irreversible publication.

1. **False failure after a successful publication.** The command publishes
   the immutable release and then verifies its attestation immediately. When
   GitHub has not produced the attestation yet, the command reports
   `release-command-failed` even though publication succeeded. A full retry
   then looks plausible but is unsafe.
2. **Release source comes from the caller's checkout.** The command builds
   from whatever branch and `HEAD` the maintainer has checked out. A pushed
   topic-branch commit can therefore become the latest stable release, and the
   maintainer must manage branches by hand to release `main`.

Desired outcome: the command chooses and isolates the canonical source itself
without changing the maintainer's branch or working tree. After publication,
it reports a delayed attestation as "published, verification unresolved" with
safe verification-only next steps, never as a plain failure.

## Current understanding and evidence

Inspected at canonical `main` `9b27ce27` on 2026-10-15.

**Attestation race.** `publishCandidate` (`scripts/release.mjs`, lines
106–110) runs `gh release edit --draft=false --latest`, checks that the
release is immutable, then immediately runs `gh release verify` and
`gh release verify-asset` with no delay or retry. The `execute` wrapper turns
any nonzero result into `release-command-failed`. These lines date from
2026-09-03, and the file has not changed since 2026-09-08.

The `v1.13.0` publication reproduced the race. GitHub recorded publication at
`2026-09-20T15:23:17Z` and the signed attestation at `2026-09-20T15:23:18Z`.
Verification ran in between, returned `no attestations for tag v1.13.0`, and
the command reported failure. Later `verify` and `verify-asset` calls
succeeded, and the remote and local digests both equaled
`sha256:18b793ff574ce28cb1a069007e7d92b61332b401956eaee211b57e00e32cfbfd`.
The 2026-10-15 improvement audit observed no recurrence across the ten
releases since (`v1.14.0` through `v2.1.3`). The race is rare, but the code
still has the gap.

**Caller-checkout source.** `main()` calls `buildCandidate(process.cwd(), ...)`
(line 130), and `buildReleaseBundle` uses that checkout's `HEAD` when no
source commit is supplied. `ensureRemoteSource` only checks that the commit
exists on GitHub, not that it is on the default branch. The bundle copies
release content from committed Git objects, but these still depend on the
caller's checkout:

- the builder's code and its constants, such as `MINIMUM_PI_VERSION` and the
  manifest `integrationRevision`;
- the dirty-path check (`release-source-dirty`), which inspects the caller's
  working tree; and
- the local predecessor tag, which must have been fetched.

Passing a different `sourceCommit` alone would therefore build one commit's
content with another checkout's tooling.

**Pi release binding is already resolved.** The earlier packet also reported
that stale Pi identities (protocol tag, install specification, extension
self-tag) surfaced late as `pi-release-binding-mismatch`. Three later changes
removed that dependency: `keep-compatible-pi-extensions-working` (2026-09-17),
`automatic-pi-release-recommendation` (2026-09-18), and
`project-scoped-version-pinned-pi-extension` (2026-10-12). Since
`offer-paseo-session-handoffs` (2026-10-15), no Pi protocol file remains
either. `validatePiReleaseBinding` compares no identity with the candidate
tag. It checks only that the bundled entry, extension source, and version
guard agree. The remaining `pi-release-binding-mismatch` reports a real
inconsistency and is out of scope here.

**Specification impact.** The accepted `release-readiness` requirement
"Failed release publication is reconciled through a superseding release"
treats any failed, partial, or ambiguous publication as needing a superseding
release. A published, immutable release whose attestation is only delayed
needs a distinct outcome. The fix therefore needs a specification delta as
well as code.

## Exploration, ideas, and options

- **Retry every failed `gh` command:** rejected. It would hide
  authentication, integrity, tag, and asset failures.
- **Treat the first missing attestation as final:** rejected. It is simple,
  but it keeps the misleading outcome.
- **Refuse to run unless `HEAD` equals a freshly fetched default branch and
  the tree is clean:** a smaller credible fix, but rejected. It still leaves
  branch management to the maintainer, which the desired outcome excludes.
- **DEV and PROD release channels** (from the earlier packet): dropped. No
  evidence shows a need for prerelease builds. Revisit if one appears.
- **Pass `sourceCommit` without isolation:** rejected for the tooling reasons
  above.

## Recommendation and likely value

Make two small, independent corrections in one low-priority change:

1. **Bounded post-publication attestation retry.** Retry only `gh release
   verify` and `gh release verify-asset`, only for a result that indicates
   the attestation is not available yet, with a short fixed delay and a small
   attempt limit. Other verification errors still fail immediately. If the
   limit runs out, report a distinct result such as
   `published-verification-unresolved` with the tag, source commit, bundle
   digest, and the exact verification-only commands to run later. Never
   recreate the release, upload a replacement asset, or move the tag. Amend
   the `release-readiness` failure requirement and the release guide to
   match.
2. **Self-selected, isolated canonical source.** Resolve the canonical
   repository's default branch from GitHub, fetch it and the release tags,
   and add a temporary detached worktree at that exact commit. Run candidate
   construction from inside that worktree so the builder code, constants,
   and cleanliness check all come from the selected commit. Report the
   source commit with the candidate tuple and remove the worktree afterward.
   The maintainer's branch, `HEAD`, index, and working tree stay unchanged.
   Keep every existing gate: tuple display, typed or `--yes` approval,
   remote-source check, immutability, and the Pi contract check.

Focused tests should cover:

- a missing attestation followed by success;
- an exhausted retry limit;
- a non-retryable verification error;
- a build from a non-default caller branch that produces the default-branch
  candidate; and
- a caller checkout left unchanged after both success and failure.

The release guide asks for native Windows evidence when worktree or process
behavior changes, so item 2 needs it.

Value: removes a misleading failure from an irreversible step, and prevents
an accidental stable release from a topic branch, without weakening any
publication gate.

## Related proposals and roadmap fit

This packet consolidates two archived packets, by owner decision in the
2026-10-15 improvement audit:

- [`prevent-release-attestation-race-false-failure`](../../archive/2026-10-15-prevent-release-attestation-race-false-failure/improvement.md)
  supplies the race evidence and retry direction, carried forward unchanged.
- [`make-release-preparation-self-contained`](../../archive/2026-10-15-make-release-preparation-self-contained/improvement.md)
  supplies the source-selection evidence. Its Pi binding and DEV/PROD channel
  parts are dropped, as explained above.

No other active packet covers release behavior. Neither active roadmap
(`cli-agent-actions`, `openspec-and-governed-workflows`) owns release
publication or source selection, so this packet has no roadmap relationship.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This packet does not set the exact retry delay, attempt limit, or the
matching rule for "not available yet". Implementation planning should base
those on observed GitHub CLI output. It does not choose between a linked
worktree and a clone if planning finds a worktree unsuitable on a supported
platform. It does not change release approval, publication order,
immutability, tag or asset identity, attestation requirements, the Pi
contract check, or explicit-tag support. It authorizes no OpenSpec change,
implementation, release, publication, push, pull request, merge, or other
external effect.
