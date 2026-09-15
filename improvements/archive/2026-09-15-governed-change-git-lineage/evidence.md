# Detailed evidence for governed change Git lineage

Recording this evidence grants no roadmap, change, implementation, or other
lifecycle authority.

## Direct observations

### OpenSpec Governance Kit

Observed in `Domestic0641/openspec-governance-kit` on 2026-09-04:

- GitHub reports `main` as the default branch and
  `delete_branch_on_merge=false`.
- The inspected canonical checkout was at
  `4d460c5eb5212cb32d1a488caee9252d6d897718`, matching `origin/main` before
  capture. Unrelated untracked build output was present and excluded from this
  investigation and packet.
- The recent first-parent history included:
  - `4d460c5 execute:make-preview-mode-optional`
  - `f74044f execute:clarify-install-and-upgrade-paths`
  - `40af9bb execute:centralize-installation-guidance`
  - `b9d6157 update:centralize-user-installation-guidance`
  - `7b3bc8d execute:document-compatible-harness-setup`
- Nearby history also contained the merge boundary for pull request 24,
  followed by many later `execute:`, `update:`, and evidence commits directly
  on `main`. This demonstrates that branches and merge commits are already
  used selectively but do not yet bound the complete lifecycle of one change.
- GitHub listed retained remote branches including improvement, initiation,
  execution, evaluation, and change branches. The local repository contained
  many corresponding branches and linked worktrees, including already-merged
  improvement work. Exact counts are time-sensitive; the stable observation is
  that cleanup is not automatic and stale operational containers are already
  user-visible.
- No open pull request matched `governed-change-git-lineage`, and no active
  packet in either improvement class had that slug or an equivalent result.

Relevant current contracts:

- `.openspec-kit/standards/operations-and-handoffs.md` says overlap management
  must not create a repository-wide lock, branch inventory, hidden state file,
  controller, or default managed worktree. The surrounding requirement is
  proportional overlap resolution, supporting the interpretation that the
  prohibition targets a coordination subsystem rather than all use of an
  ordinary linked worktree.
- The same standard makes one lifecycle-prefixed working commit the normal
  checkpoint for a governed workflow run. It permits amendment only for an
  unpublished, dependency-free, reliable `HEAD`; published, depended-on, or
  otherwise unsafe commits are preserved and followed by a linked successor.
  It explicitly says checkpoint authority grants no branch, push, merge, or
  publication effect.
- `.agents/skills/osgk-change-execute/SKILL.md` creates the `execute:` working
  commit and hands the frozen result to Change Review.
- `.agents/skills/osgk-change-review/SKILL.md` normally amends review records
  into a safe `execute:` working commit and preserves its identity.
- `.agents/skills/osgk-change-update/SKILL.md` similarly distinguishes a safe
  amend from an immutable predecessor and consolidated successor.
- `.agents/skills/osgk-change-complete/SKILL.md` owns accepted-spec sync,
  archive, roadmap effects, links, evidence, and a `complete:` checkpoint. It
  excludes implementation, planning revision, push, publication, deployment,
  and release, and stops after the completion checkpoint. It currently has no
  branch-integration contract.
- Accepted specifications for governed work, initiation, update, execution,
  review, and completion encode those same checkpoint and ownership
  expectations. Branch creation, worktree handoff, integration-base drift,
  merge semantics, and successful cleanup are not currently complete
  lifecycle responsibilities.

### Dagster ETL

Observed read-only in `Domestic0641/dagster-etl` on 2026-09-04:

- GitHub reports `master` as the default branch and
  `delete_branch_on_merge=false`.
- The repository has three active OpenSpec changes:
  - `enable-repeatable-vps-rdp-data-refresh`
  - `minimum-viable-data-governance`
  - `package-reporting-model-power-bi-release`
- GitHub listed only `master` and the recent
  `osgk/upgrade-1.9.15-945d77` remote topic branch.
- The current remote `master` history included, in order, multiple Power BI
  and RDP lifecycle commits such as:
  - `update: sequence personal workspace publication gate`
  - `update: add personal workspace publication HA gate`
  - `update: require paired PBIT HA inspection`
  - `execute: accept refreshed-model parity corrections`
  - `review: verify Arbor snapshot and Student Email rebuild`
  - `execute: record cached Student Email materialization`
  - `review: approve Arbor snapshot classification`
  - `update: plan Arbor snapshot classification`
  - `review: verify Student snapshot reconstruction`
  - `execute: record Student snapshot reconstruction evidence`
  - `update: plan cross-environment Student reconstruction`
  - further `execute:` and `update:` commits restoring reporting-model and
    contact-information behavior
- The local checkout lagged the remote by 25 commits, so the remote GitHub API
  rather than the stale local branch supplied the current-history evidence.

These observations do not claim that every listed commit is incorrectly
attributed or that branch isolation would have prevented defects. They show
that several governed work streams share one linear integration history and
that a reader cannot use the Git graph itself to select the full lineage of
one OpenSpec change.

### Existing isolated-updater precedent

The accepted `simplify-toolkit-setup-and-upgrade` design and current updater
provide a close architectural precedent:

- `.openspec-kit/docs/install-or-upgrade.md` says installation and upgrade
  prepare an isolated branch and worktree without changing the active branch.
- `.openspec-kit/bin/osgk-updater.mjs` creates a collision-free branch and
  temporary linked worktree, applies the transformation there, stages exact
  paths, creates a commit, and returns branch/worktree recovery details on
  failure.
- Local preparation is separate from the optional exact push and pull-request
  effect.
- The accepted toolkit-upgrade specification requires equivalent Bash and
  Windows preparation and treats a retained worktree as recovery evidence.
- Delivery evidence for the change records successful linked-worktree and
  active-checkout-isolation checks.

The updater is not itself a governed-change workspace manager, and its
one-commit operation does not prove the complete multi-phase lifecycle. It
does establish that ordinary Git branch/worktree isolation, cross-platform
entry points, exact staging, separate remote authority, and fail-safe retained
state are accepted OSGK architectural patterns.

## Provenance

Local evidence was gathered with read-only Git status, log, branch, worktree,
file search, and content inspection in the canonical OSGK repository and the
available Dagster ETL checkout. Current remote identity, settings, branches,
pull requests, and Dagster history were checked through read-only GitHub CLI
queries against the named repositories. No fetch, push, repository-setting
mutation, merge, or Dagster file mutation was performed.

External sources inspected on 2026-09-04:

- Git, `git-worktree` documentation:
  https://git-scm.com/docs/git-worktree
  - establishes that one repository can have multiple linked working trees,
    that `git worktree add` can create or attach a branch, and that a completed
    clean linked worktree can be removed;
  - warns that linked worktrees have administrative state, can become stale if
    moved or removed incorrectly, and may require `repair` or `prune`.
- Git, `git-merge` documentation:
  https://git-scm.com/docs/git-merge
  - establishes that `--no-ff` creates a merge commit even when a fast-forward
    would be possible;
  - establishes that conflicts leave explicit merge state and may be aborted,
    supporting a fail-closed rather than automatic-conflict-resolution rule.
- GitHub, pull request merge documentation:
  https://docs.github.com/en/pull-requests/reference/pull-request-merges
  - establishes that merge-commit integration preserves topic-branch commits
    and adds an explicit merge point;
  - distinguishes squash, which combines commits, and rebase-and-merge, which
    rewrites commits onto the base without a merge boundary.
- GitHub, pull request merge configuration:
  https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges
  - establishes that merge methods and automatic branch deletion are
    repository-configurable, so the Kit must qualify rather than assume them.

These external sources establish Git and GitHub mechanics. They do not prove
local workflow value or authorize repository configuration.

## Reproduction or comparison

A future authorized change can reproduce the history comparison without
private data:

1. In a fixture repository, create a default branch with two stable plans.
2. Execute lifecycle checkpoints for two changes directly on the default
   branch and inspect ordinary and first-parent logs.
3. Repeat with one `change/<name>` branch and linked worktree per change.
4. Integrate each with `--no-ff` and compare selection of one change's commits,
   first-parent readability, unchanged active checkout, and recovery state.
5. Advance the integration branch with disjoint, overlapping, semantic-only,
   and textual-conflict cases and verify the planned fail-closed distinctions.
6. Run equivalent entry, worktree, cleanup, and failure tests on supported
   Linux and Windows environments and through the supported Codex, Pi, and
   Paseo harness paths.

This is a proposed proof outline, not a completed experiment or authority to
run one.

## Limitations

- Commit subjects are evidence of history shape, not a complete semantic map
  of which change each commit belongs to.
- Branch and worktree inventories are snapshots and will change.
- The investigation did not mutate or execute the Dagster ETL project.
- It did not test simultaneous agents, Windows filesystem locking, environment
  installation in multiple worktrees, IDE behavior, submodules, or harness
  current-directory transitions.
- It did not inspect or change repository branch protection, merge-method
  settings, CI requirements, or credentials.
- Git merge cleanliness cannot by itself establish semantic compatibility with
  a newer base. The recommendation therefore retains Governance review and
  evidence judgment rather than treating `git merge-tree` or exit status as
  sufficient proof.
- The evidence supports an Execute-onward pilot. It does not establish that
  planning should eventually move off the default branch.
