# Target upgrade pull requests to the default branch

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Target upgrade pull requests to the default branch
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The OSGK installer and upgrader use the currently checked-out branch as both
the preparation base and the pull request target. Running an upgrade from a
feature branch can therefore create an upgrade branch that contains unrelated
feature commits and open its pull request against that feature branch.

Installation and upgrade pull requests should instead start from and target
the repository's configured default branch. The result should contain only the
managed installation or upgrade change, regardless of the operator's current
branch.

## Current understanding and evidence

In OSGK v1.13.0, `resolveGitHubTopology()` reads `git branch --show-current`
and returns that branch as `topology.base`. `prepareUpgrade()` and
`prepareInstall()` create their temporary branches from the current `HEAD`,
and `publishPrepared()` passes `topology.base` to `gh pr create --base`.
As a result, the current branch controls both the upgrade commit's ancestry
and the pull request target.

A project upgrade run from a feature branch reproduced the defect. The
resulting upgrade pull request targeted that feature branch. Its upgrade commit
had the feature tip as its parent, and comparing the upgrade head with the
repository's default branch included 68 unrelated feature commits. Merely
retargeting the pull request would therefore have exposed the unrelated work
rather than repairing the upgrade lineage.

This evidence establishes the defect for one GitHub-hosted repository and the
v1.13.0 updater implementation. Focused tests should define the complete
supported behavior before implementation.

## Exploration, ideas, and options

The smallest safe correction is to reject installation or upgrade unless the
current branch is the default branch. That would prevent the observed bad pull
request, but it would preserve avoidable operator work and could still rely on
a stale local default branch.

The preferred correction is to resolve the canonical repository and its
configured default branch through the qualified GitHub topology, fetch that
branch, and use its verified remote tip as the preparation base. Publication
should target the same resolved default branch and verify that the resulting
pull request reports that base. The operator's current branch and working tree
should remain unchanged.

Focused coverage should prove that, when invoked from a feature branch:

- the prepared commit descends directly from the fetched default-branch tip;
- feature-only commits and files are absent from the proposed pull request;
- the pull request targets the configured default branch even when its name is
  not `main`;
- installation and upgrade follow the same rule; and
- missing, ambiguous, stale, or unverifiable default-branch topology fails
  closed before publication.

## Recommendation and likely value

Resolve the default branch as part of the updater's qualified GitHub topology,
then use its verified remote checkpoint for preparation, publication, and
post-publication verification. This fixes both causes of the defect: incorrect
commit ancestry and incorrect pull request targeting.

The correction would prevent unrelated feature work from entering OSGK pull
requests, make upgrade diffs reviewable, and remove the need for operators to
manually switch branches before running the supported workflow.

## Related proposals and roadmap fit

No matching active proposal or open draft pull request was found in the
Governance Kit repository. `variant-upgrades` concerns assessment and migration
of unsupported or damaged installed states; it does not address the base or
target of a normal supported installation or upgrade pull request.

No roadmap relationship is established by this packet.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not prescribe a specific GitHub API command or credential
mechanism. It does not authorize implementation, changes to repository
settings, publication, merging, release work, or modification of the observed
project pull request. It does not broaden installation or upgrade support for
unrecognized or damaged managed state.
