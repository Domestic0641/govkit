# Evidence

Observed in the Governance Kit source repository on 2026-10-15 against
`origin/main` at `c53be03847c049bd18800c00091153354ab69590`.

## Name-only duplicate blocking

- The shared creation procedure stops exact active, archived, branch or PR
  identity matches. For differently named opportunities it says: "Report
  materially similar differently named opportunities for owner judgment when
  observed; do not invent a semantic similarity classifier."
- The `improvement-reporting` requirement "Capture inspects related packets and
  recommends enhancement and roadmap fit" requires a recommendation, not a stop.
- `prevent-bounded-plan-review-correction-false-stability`,
  `prevent-first-plan-delta-reconciliation-false-passes` and
  `prevent-repeated-contract-closure-false-passes` were captured separately and
  later consolidated into `require-affected-contract-closure`.

## Adopted-but-active packets

- Roadmap Develop step 4: "adoption remains an owner decision" and "Leave
  deferred and unrelated packets unchanged."
- `roadmaps/cli-agent-actions/review.md`: two packets adopted and archived;
  "`optimize-harness-context-compaction` received a link-only repair; it and
  `add-bounded-cheap-classifier` remain active and separate."

## Side-branch dispositions

- Local branch `improvement/consolidate-reviewed-portfolio` (commit `d62525c1`,
  2026-09-22) is not merged into the default branch. It archived packets
  including `evaluate-luna-change-execution`, `variant-upgrades`,
  `prevent-thin-consumer-false-passes` and
  `target-upgrade-pull-requests-to-default-branch`.
- The default branch later archived several of the same packets again under
  `2026-10-15-*` (commit `85cb936c`). Other packets appear under both
  `2026-09-22-*` (branch) and `2026-09-25-*` (default branch) archive dates.
- `prevent-thin-consumer-false-passes` and
  `target-upgrade-pull-requests-to-default-branch` remain active on the default
  branch.
- The target catalog lists stale copies located only on that branch.

## Leftover branches and worktrees

- Local branches already contained in the default branch:
  `cross-platform-line-endings`, `documentation-family-authoring-in-planning`,
  `harden-release-command`, `improvement-portfolio-dispositions`,
  `retain-qualified-frames-within-workflows`,
  `windows-paseo-workspaces-and-session-handoffs`,
  `recover-completion-after-archive-interruptions` (all `improvement/*`).
- Several still have registered worktrees.
- The remote duplicate scan showed none of these on GitHub, so remote deletion
  already happens; local branch and worktree removal does not.

## Roadmap parallel

Roadmap Develop's placement section requires one roadmap-only worktree from a
verified published default base and, after review, a separately authorized
publication that merges the result to the default branch. No `roadmap/*`
branches remain in the repository.
