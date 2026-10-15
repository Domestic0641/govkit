# Canonicalize OpenSpec preflight root identity

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Canonicalize OpenSpec preflight root identity
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

OpenSpec preflight can falsely report a repository-root conflict when the same
checkout is reached through different lexical paths, such as a direct path and
a symlink. Preflight should compare one canonical physical identity for every
repository root involved in qualification while continuing to reject genuinely
different roots.

## Current understanding and evidence

The current preflight resolves its selected project root lexically, compares
Doctor, Status, and Context roots with lexical `resolve()` results, and emits
the uncanonicalized output of `git rev-parse --show-toplevel` as
`repositoryIdentity`. Node `realpath()` is already used for executable identity
in the same utility, but not for repository-root identity.

The completed `make-governed-paseo-workspaces-predictable` change established
generic Git placement and added linked-worktree root behavior to the accepted
OpenSpec runtime contract. It did not canonicalize symlink aliases or add the
failure contract needed when a required root cannot be resolved. Its accepted
bootstrap and placement behavior is now the baseline that any future fix must
preserve.

This diagnosis comes from direct source and accepted-spec inspection. It has
not yet been confirmed by a new alias fixture on every supported platform;
platform-specific filesystem behavior remains a delivery-time limitation.

## Exploration, ideas, and options

The smallest complete fix is a bounded preflight helper that canonicalizes the
selected project root, Git top level, and each OpenSpec root before comparison
or publication. An inaccessible required root should produce a structured,
actionable failure rather than fall back to lexical equality.

Canonicalizing only the final `repositoryIdentity` would leave Doctor, Status,
and Context comparisons vulnerable. A general path-identity subsystem, inode
registry, cache, or case-folding framework would be disproportionate.

## Recommendation and likely value

Develop a fresh change against the current accepted generic-placement
requirement. Modify that existing requirement without losing its bootstrap,
worktree, or placement scenarios; add focused direct-root, aliased-root,
distinct-root, and canonicalization-failure coverage in the existing preflight
suite. This should eliminate false conflicts without weakening fail-closed root
qualification or adding a new subsystem.

## Related proposals and roadmap fit

The retired OpenSpec change
`canonicalize-openspec-preflight-root-identity` supplied the initial diagnosis
but predated the accepted generic-placement architecture. No active duplicate
improvement packet or credible active-roadmap owner was found. A future
standalone Change Initiate may adopt this packet after explicit authorization.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This packet does not authorize implementation, a new OpenSpec change, roadmap
adoption, publication, or lifecycle progression. It does not propose changing
OpenSpec store selection, branch or remote identity, workspace ownership,
Windows launcher rules, or generic Git placement authority. Future planning
must reinspect the then-current preflight and accepted specification rather
than reuse the retired plan verbatim.
