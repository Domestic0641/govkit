## Context

See `proposal.md` — Why. The current release path in
`scripts/osgk-release-bundle.mjs` validates Pi release binding in
`validatePiReleaseBinding` and then copies committed files into a staging
directory before writing `release-manifest.json` and building the bundle.
`currentReleaseManifest` records a SHA-256 for every managed file taken from
the source commit, and the updater verifies installed files against that
manifest.

The runtime compatibility guard in the extension is unchanged by this change;
it already tolerates release differences inside one compatibility generation
and stops only on a compatibility-generation or contract difference.

## Goals / Non-Goals

**Goals:**

- Extension changes build a candidate without a source binding edit and
  without `pi-release-binding-mismatch`.
- The released bundle recommends the candidate extension release, and the
  bundle and manifest stay internally consistent.
- A compatibility-generation disagreement still stops candidate construction.
- Releases with no Pi-owned delta keep the existing recommendation.

**Non-Goals:**

- Changing the extension's runtime compatibility guard, the protocol schema,
  the compatibility preflight, the installer, or publication.
- Source isolation, DEV channels, or any other part of the declined
  `make-release-preparation-self-contained` packet.
- Automatically pushing or publishing anything.

## Decisions

### 1. Keep only the compatibility-generation agreement as the release-time gate

`validatePiReleaseBinding` keeps resolving the predecessor, detecting whether
Pi-owned surfaces changed, and checking that the protocol compatibility tag and
the extension compatibility tag agree. It stops throwing when the source
checkout's recommended install specification still names the predecessor.
Instead, it returns the recommended install specification to prepare
(`<protocol source>@<candidateTag>`).

Alternative considered: keep the source requirement and have the operator edit
the protocol before each release. That is the current recurring pain and
produces a source commit whose only purpose is release metadata.

Alternative considered: remove the check entirely. Rejected — the
compatibility-generation agreement still protects against shipping a Kit and
extension that will refuse to work together at runtime.

### 2. Prepare the recommendation in the bundle staging, not the source

After managed files are copied into staging, when Pi-owned surfaces changed,
the staged protocol is re-serialized with its `plugin.installSpec` set to the
candidate value. The bundle is the released artifact, so it can carry a
release-specific recommendation that the source commit cannot know. The source
protocol keeps its last released recommendation, which remains meaningful for a
development checkout.

Alternative considered: create a release commit in an isolated checkout with
the bound value (the declined packet's approach). Rejected by the owner as
unnecessary scope.

Alternative considered: leave the recommendation stale. Rejected — the
released Kit would tell users to install the predecessor extension.

### 3. Keep the manifest consistent with the prepared file

The managed-file entry for the protocol path is updated with the SHA-256 of the
prepared bytes before `release-manifest.json` is written. The bundle therefore
verifies against its own manifest, and a mismatch cannot silently appear.

### 4. Preserve the no-change behavior

When no Pi-owned surface changed, no stamping occurs and the source
recommendation is carried into the bundle unchanged.

## Risks / Trade-offs

- [A stamped file whose hash does not match the manifest would break updater
  verification] → Recompute the entry hash from the exact prepared bytes and
  test that the built bundle's manifest matches its contents.
- [Serialization could differ from the committed formatting] → Use the same
  2-space JSON plus trailing newline as the source file, and test the parsed
  value and the hash relationship rather than a byte-for-byte golden file.
- [Stamping the wrong file] → Restrict preparation to the single protocol path
  and assert the other managed files are copied unchanged.
- [The source checkout now shows a "stale" recommendation] → Intended: the
  source recommendation is the last released one; the bundle always carries the
  candidate.

## Migration Plan

No data or configuration migration. The next release prepared after this
change automatically carries its candidate recommendation; no operator edit or
new command is required. Rollback is reverting the release-builder change.

## Documentation Plan

Audience: release maintainers.

- **Release guidance:** Update `docs/release-readiness.md` so candidate
  construction is described as preparing the candidate's recommended Pi install
  specification in the bundle, with no source pre-binding step. Remove the
  stale-recommendation stop from the guidance.
- **Specification:** The `release-readiness` delta in this change owns the
  changed requirement and scenarios.
- **Unchanged surfaces:** `.openspec-kit/config/pi-isolated-review-protocol.json`
  semantics, the extension runtime guard, the Pi package README, and
  `.openspec-kit/docs/install-or-upgrade.md` remain accurate and receive no
  change.
- **Proof:** Extend the existing focused release family in
  `tests/osgk-release-bundle.test.mjs`. No new testing guide is created because
  the family's purpose, risk, and trigger do not change.
