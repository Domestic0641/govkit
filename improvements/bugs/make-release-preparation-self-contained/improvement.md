# Make release preparation self-contained

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, release, publication, or other lifecycle authority.

- **Title:** Make release preparation self-contained
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

OSGK release preparation builds from the caller's working directory and
`HEAD`. If another branch is checked out, that branch becomes the release
source even when the operator intends to release canonical `main`. The
operator must recognize the mismatch and manually create or switch to a
suitable checkout.

A separate blocker appears when Pi-owned surfaces changed after the last
release. Candidate construction requires the Pi protocol tag, install
specification, and extension self-tag to equal the new candidate tag. All
three identities can remain consistently stale during normal development, so
the first actionable failure may occur only after release preparation begins.

The desired outcome is one self-contained release workflow with explicit DEV
and PROD channels. It should select and isolate the correct source, prepare any
release-specific identity binding, validate the candidate, and leave the
operator's current branch and working tree untouched.

## Current understanding and evidence

Direct repository evidence supports both failure modes:

- `scripts/release.mjs` calls `buildCandidate(process.cwd(), ...)`, and the
  bundle builder uses that repository's `HEAD` when no source commit is
  supplied. The command does not resolve the canonical default branch or
  create an isolated release checkout.
- Release guidance asks the operator to start from a clean reviewed source
  commit but does not make the command establish that state.
- Canonical `origin/main` at
  `99d7a8eb0a65c8ca216e3aa3f071a859024b3ed1` contains Pi changes introduced
  after `v1.11.0`, while the protocol and extension identities still name
  `v1.10.1`.
- Preparing `v1.12.0` from that commit stopped with
  `pi-release-binding-mismatch`. A bounded correction updating the three
  required identities produced a reproducible candidate, showing that stale
  binding—not bundle nondeterminism—caused the stop.
- The existing Pi guard is valuable and behaved as designed. The defect is
  that the workflow leaves source isolation and release-binding preparation to
  the operator, then detects omissions late.

The observations come from one release attempt and direct inspection of the
current scripts, tests, documentation, and Git history. They establish the
failure mechanisms but do not select a final DEV tag syntax or determine
whether a clone or linked worktree is the better isolation mechanism on every
supported platform.

## Exploration, ideas, and options

The preferred direction is an explicit release channel contract:

- **DEV:** May use canonical `main` or an explicitly selected branch or commit.
  The release must identify its exact source, use an unmistakable prerelease
  identity, never become the latest stable release, and remain distinguishable
  from PROD artifacts. A form such as `v1.12.0-dev.<short-commit>` is one
  possibility, but the final syntax should be checked against installer,
  compatibility, and GitHub release behavior before adoption.
- **PROD:** Must resolve and fetch the canonical repository's remote default
  branch and use its exact commit. The caller's branch must not influence the
  candidate. PROD retains stable semantic-version tags, immutable publication,
  and exact tuple approval.

For either channel, the workflow could create a temporary clone or linked
worktree and prepare required release-only identity bindings there. It would
then run the applicable tests, build twice, and report the exact source and
digests. Failed preparation should retain enough isolated state for diagnosis;
successful preparation should clean up disposable state when it is safe.

Only rejecting callers who are not on `main` is simpler to implement, but it
does not meet the desired outcome: it still requires manual branch or worktree
management and does not prepare Pi identity. Requiring every Pi change to
predict and bind itself to a future release version is also fragile when
several changes may accumulate before the version is chosen.

## Recommendation and likely value

Define one self-contained release-preparation capability with explicit DEV and
PROD modes. PROD should default to a freshly resolved canonical remote `main`
in an isolated checkout. DEV should require an explicit non-production source
when it is not based on `main`, and its output must remain a prerelease. After
source selection, the workflow should prepare and validate the candidate's Pi
identity as one release-specific operation rather than relying on unrelated
development changes to anticipate the tag.

Keep the existing fail-closed Pi binding check as final verification. Preserve
separate approvals for any release commit push and for immutable PROD
publication. Automated evidence should cover source selection from a
non-default caller branch, DEV branch/commit selection, PROD confinement to
remote `main`, Pi binding preparation, reproducible output, cleanup and
recoverable failure, and refusal to publish DEV output as stable. Native
Windows evidence is warranted if the chosen isolation mechanism changes
worktree or process behavior there.

This would remove branch switching and ad hoc identity edits from the normal
operator journey, prevent accidental production releases from topic branches,
and surface one auditable candidate tuple without weakening publication gates.

## Related proposals and roadmap fit

No active improvement packet duplicates this release-preparation problem. The
active `deterministic-governance-action-packets` roadmap concerns governed
lifecycle transitions and does not credibly own release channels, source
isolation, or package identity preparation. This packet therefore has no
current roadmap relationship and creates none.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not choose the final DEV tag syntax, require a specific
clone or worktree implementation, redesign the installer, weaken source or Pi
identity checks, automatically push a release commit, publish a release, or
promote DEV artifacts to PROD. It does not make the local `v1.12.0` correction
or candidate canonical. Roadmap adoption, an OpenSpec change, implementation,
release approval, and every external effect require their owning workflows and
separate authority.
