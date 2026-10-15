# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Merge approved work directly without pull requests
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

The owner finds that sending approved improvements, roadmap revisions and other
governed work through pull requests adds a burdensome extra step. Each
improvement capture needs a capture approval, a separate push and draft-PR
approval, and then a manual merge on GitHub.

The desired outcome is that one owner approval of the governed result covers
its integration into the default branch. Where the repository permits it, the
kit should merge directly, with no pull request.

## Current understanding and evidence

- In this repository, `github-repository-policy.mjs` reports
  `direct-eligible` for `main` (inspected 2026-10-15). It found no active
  rules, no branch protection and merge commits allowed. The repository does
  not require pull requests.
- The kit requires them anyway for improvement packets. The
  [Improvement Proposals standard](../../../.openspec-kit/standards/improvement-proposals.md)
  says: "Every Kit packet uses a dedicated branch and draft pull request". It
  also says capture approval never authorizes a remote action, and that merge
  needs separate approval.
- Roadmap publication and change completion already define a direct route for
  `direct-eligible` repositories in
  [Operations and Handoffs](../../../.openspec-kit/standards/operations-and-handoffs.md#publish-reviewed-roadmap-only-work).
  Even so, roadmap work has still gone through pull requests (for example #119).
  This suggests that the direct route is hard to find, or that it needs more
  separate approvals than an owner expects.
- Recent history (#109–#123) is almost entirely improvement and roadmap PRs,
  each merged manually.
- Background: the archived change `complete-capture-with-draft-pr-approval`
  (2026-09-02) is part of how the draft-PR route was built into capture.

## Exploration, ideas, and options

1. **Opt-in direct integration (recommended).** Add a project-owned setting
   next to `Repository publication policy` in root `AGENTS.md`. When it is
   selected and the policy report is `direct-eligible`, one owner approval
   covers the whole sequence: write, `improvement:` or `roadmap:` checkpoint,
   non-force merge into the fresh default tip, push, and read-back.
2. **Auto-merged PR fallback.** When the repository requires pull requests, the
   same single approval creates the PR and merges it with an allowed merge
   commit. The owner takes no separate GitHub step.
3. **Batch PRs.** This reduces the number of PRs but keeps the step. Rejected.
4. **Make direct merging the default for all consumers.** This would change
   behaviour for projects that never chose it. Rejected in favour of opt-in.

## Recommendation and likely value

Adopt options 1 and 2 together. This removes the per-item approval and the
GitHub step that cause the friction, while keeping the existing protections:
expected-tip checks, scoped-diff and tree verification, no force, and stopping
on drift or ambiguity. Forks and GitHub-only external advisors keep the
draft-PR route. Capture, Roadmap Develop and Change Complete should share one
integration rule instead of each defining its own.

## Related proposals and roadmap fit

- No duplicate active packet was found.
- Consolidated 2026-10-15:
  [`target-upgrade-pull-requests-to-default-branch`](../../archive/2026-10-15-target-upgrade-pull-requests-to-default-branch/improvement.md).
  `./osgk` install and upgrade take both the preparation base and the pull
  request target from the current branch (`resolveGitHubTopology()` in
  `.openspec-kit/bin/osgk-updater.mjs`). Run from a feature branch, the upgrade
  carried unrelated feature commits and targeted that branch. The shared
  integration rule must start from and target the verified default-branch tip,
  without changing the operator's branch or working tree.
- Candidate fit: roadmap `openspec-and-governed-workflows`. Not assigned.

## Optional supporting material

- Detailed evidence: inline above
- Extended research: none
- Optional sanitized references: none

## Boundaries and limitations

- Advisory only. Capturing this packet changes no current publication rule.
- It must not bypass repository protection, change repository settings, or
  infer direct-merge authority from repository settings alone.
- How the setting composes with the existing `manual`, `balanced` and `always`
  cadences is still unresolved.
