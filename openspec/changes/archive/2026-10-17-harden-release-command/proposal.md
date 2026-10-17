# Proposal

## Why

The release command (`scripts/release.mjs`, run through `./osgk-release` or
`osgk-release.cmd`) can mislead a maintainer during an irreversible step:

- **Delayed attestation.** After it publishes the immutable release, the command
  verifies the attestation immediately (`publishCandidate`, lines 106–110). If
  GitHub has not produced the attestation yet, the command reports
  `release-command-failed` even though publication succeeded. This happened with
  `v1.13.0`. GitHub recorded publication at `2026-09-20T15:23:17Z` and the
  attestation at `15:23:18Z`, and verification in between returned
  `no attestations for tag v1.13.0`. A full retry then looks plausible but is
  unsafe.
- **Wrong source.** `main()` builds from `process.cwd()` (line 130), so the
  candidate comes from whatever branch and `HEAD` the maintainer has checked
  out. A pushed topic-branch commit can become the latest stable release. The
  builder code, its constants and the dirty-tree check also come from that
  checkout.

## What Changes

1. **Bounded retry after publication.** Only `gh release verify` and
   `gh release verify-asset` are retried, and only when the output means "the
   attestation is not available yet". The retry uses a short fixed delay and a
   small attempt limit (design Decision 1). If the limit runs out, the command
   returns a distinct result, `published-verification-unresolved`, with the tag,
   source commit, bundle digest and the exact verification commands to run later.
   It never recreates the release, replaces the asset or moves the tag. This
   result means "published, verification pending". If the later commands
   still fail, the case is a failed publication needing a superseding release.
   Any other verification error still fails immediately.
2. **The command picks and isolates its own source.** It asks GitHub for the
   canonical repository's default branch, fetches that branch and the release
   tags, and creates a temporary detached worktree at that commit. It runs the
   candidate build inside that worktree, so the build code, constants and
   clean-tree check all come from the selected commit. The candidate summary
   shows the source commit, and the worktree is removed afterwards. The
   maintainer's branch, `HEAD`, index, working tree and existing tags stay
   unchanged. Missing release tags may be added, but a conflicting local tag
   stops the command instead of being overwritten.
3. **Publishing still binds the approved source.** Today the maintainer pins
   the source by checking out the reviewed commit. Once the command selects
   its own source, `--publish --yes` must name the approved source commit with
   `--source <sha>`. The command refuses if that commit is missing or no longer
   matches the default branch. This keeps the existing approval binding. The
   interactive path is unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `release-readiness`: the failed-publication requirement now excludes a
  published immutable release whose attestation is only delayed. New
  requirements give that case its own outcome, make the release command select
  and isolate the canonical default-branch source, and bind non-interactive
  publication to the approved source commit.

This changes accepted behaviour; `skip_specs` does not apply.

## Impact

- Code: `scripts/release.mjs` and focused cases in
  `tests/osgk-release-bundle.test.mjs`. `scripts/osgk-release-bundle.mjs` is
  unchanged; its existing CLI entry is reused.
- Documentation: `docs/release-readiness.md`.
- Windows: one focused native test run on the `work-laptop` MCP host, with `rdp`
  as the fallback (task 4.1). Nothing is installed.
- No release, tag, upload or publication happens as part of this change.

## Authority, origin and boundaries

- **Owner objective:** in session 4f08663 (2026-10-16) the owner said "Please
  launch them as parallel sessions", directing parallel GOVERNED changes for the
  active bug packets. This change adopts `improvements/bugs/harden-release-command/`.
- **Confirmation:** the owner answered "standalone; yes; yes you can use rdp or
  worklaptop mcp. (worklaptop may be better bc rdp is busy)" to the
  protected-meaning preview in Pi session `01a1464d-dd4d-760a-80e4-61ab966a2483`
  (Paseo agent `fee788c5-a3ca-49a8-8996-00fd712be6a7`). That answer approved the
  standalone route, confirmed the outcome, boundaries, spec impact and checks
  above, and included the Windows test task (work-laptop preferred, rdp
  fallback). The owner then chose Opus 5.5 at low thinking for planning and at
  medium thinking for Plan Review. Planning confirmation grants no implementation
  authority.
- **Roadmap relationship:** standalone, by informed owner decision. The three
  active roadmaps (`cli-agent-actions`, `direct-integration-and-clean-branches`,
  `owner-configured-models-…`) do not cover release publication or source
  selection. The packet's mention of `openspec-and-governed-workflows` is out of
  date because that roadmap is archived. This change writes no roadmap status,
  sequencing, pointer or link.
- **Base:** `main` at `7b83bbb507916341a63657fdecc6095c12d1d073` (= `origin/main`).
- **Boundaries:** no change to approval, publication order, immutability, tag or
  asset identity, attestation requirements, the Pi contract check or
  explicit-tag support. No DEV/PROD release channels.
  `pi-release-binding-mismatch` is unchanged.

### Improvement packets

- **Used:** [`harden-release-command`](../../../../improvements/archive/2026-10-16-harden-release-command/improvement.md),
  adopted whole and archived in this planning checkpoint. Its claims were
  rechecked at `7b83bbb5`: the line references still hold, and only its roadmap
  name is out of date.
- **Unrelated:** the other active bug packets, including those being planned in
  parallel sibling sessions, and all feature packets. None covers release
  behaviour. They are unchanged.
