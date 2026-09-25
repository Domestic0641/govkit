## Why

OSGK can still amend a commit after review when its publication/dependency
checks pass, and governed work follows whichever branch and checkout an agent
happens to use. That can replace a reviewed identity, mix unrelated work into
the checkpoint, and leave the owner reconstructing Git state across Codex, Pi,
and Paseo.

This is Roadmap Item 7, **Preserve reviewed checkpoints and trial isolated
change work**, in
[`deterministic-governance-action-packets`](../../../../roadmaps/archive/2026-09-12-deterministic-governance-action-packets/roadmap.md).
The owner has waived completion of Item 5C for this initiation and its Plan
Review result only. The prerequisite is `waived`, not passed: Item 5C remains
Active and awaiting two Human Acceptance decisions. The resulting risk is
that this plan cannot rely on Item 5C's not-yet-accepted first-plan behavior;
affected assumptions and producer evidence remain provisional and must be
tested or reconsidered without implying Item 5C acceptance.

The owner's 2026-09-09 handoff confirms the outcome and authorizes this exact
planning sequence: bootstrap admission; attach the admitted scaffold to one
deterministic local change branch at verified `main`; create and validate the
schema-reported complete plan; make one local `initiate:` checkpoint; and enter
normal independent Plan Review automatically. It authorizes no implementation,
push, pull request, merge, repository-setting change, remote deletion,
historical cleanup, or force operation.

## What Changes

- Preserve the exact identity of every reviewed, published, referenced,
  accepted, handed-off, or otherwise relied-upon checkpoint. Keep the existing
  narrow safe-amend procedure only for an unpublished, dependency-free working
  `HEAD` that passes all of its existing safety checks.
- Use one coherent successor correction after a checkpoint becomes immutable.
  Repeat only checks invalidated by the correction instead of automatically
  restarting complete review or broad verification.
- Bind one stable, human-readable `change/<change-name>` branch to each
  governed change at Change Initiate. Record the change name, branch, trusted
  base, and initial tip in the first plan handoff. Rediscover live Git and
  OpenSpec state at each later entry; record only relied-upon checkpoints,
  consequential publication/integration/cleanup results, and abnormal recovery
  facts rather than maintaining a registry, hidden controller, or prose state
  database.
- Require a common detection-and-adoption procedure before workspace creation.
  It resolves the repository and worktree with supported Git commands, reuses
  an existing matching workspace, explicitly adopts an eligible tool-created
  branch or detached worktree, and prevents duplicate or nested worktrees.
- Keep the same governed branch through Initiate, Plan Review, Execute, Update,
  Change Review, and Completion across Codex, Pi, and Paseo. Harnesses manage
  routine branch/worktree mechanics; the owner normally supplies only the
  change name and lifecycle decision.
- Support a disposable cross-change composition workspace that tests exact
  candidate checkpoints without moving, merging, rebasing, or replacing either
  change's canonical branch. Record the inputs, combination procedure, result,
  limitations, and recovery state; the experiment grants neither change
  acceptance or completion.
- When a later real change is needed to demonstrate behavior required to accept
  an earlier OSGK change, keep one bounded deferred-acceptance observation on
  the earlier change. Select a suitable later change during ordinary
  qualification, record exact paired checkpoints, and leave the later change's
  lifecycle independent unless it genuinely depends on the earlier result.
  Keep a mere fixture, probe, example, or test application inside the change it
  verifies instead of manufacturing a second governed change.
- Add `Branch: <exact current branch name | none (detached HEAD at <commit>) |
  not applicable outside Git>` to the canonical ordinary Governance footer,
  after Change / roadmap and before Checkpoint / commit. The value is re-read
  at control return, reports location only, and changes neither authority nor
  the external-handoff presentation exception.
- Require a verified no-fast-forward integration boundary for governed-change
  branch integration when repository policy permits it. Squash and rebase
  integration cannot stand in for checkpoint-preserving integration. Pull
  requests and remote publication remain optional and separately authorized.
- Define a repository-qualified publication policy. Recommend
  publish-on-reliance: keep speculative work local, then push the exact bound
  branch before cross-machine review, handoff, pull-request use, remote-cited
  evidence, downstream reliance, and remote integration, and publish any cited
  successor without rewriting earlier remote checkpoints. Verify the explicit
  local-to-remote ref and resulting remote tip; stop on divergence and never
  force push. Whenever Change Initiate finds that no policy is declared—
  including the first governed change after installation—ask for the owner's
  preferred policy for that change and
  separately whether to preserve it under `Repository publication policy` in
  the project-owned portion of root `AGENTS.md`. A non-persisted choice remains
  change-scoped; a later Change Initiate asks again while no declaration
  exists. Neither choice grants credentials or unrelated external authority.
- Remove a successfully integrated temporary local worktree and branch only
  after exact cleanliness, containment, parent, integration, active-workspace,
  and ambiguity checks pass. Retain and report incomplete, dirty, untracked,
  unmerged, failed, or ambiguous state. Remote deletion remains a separate
  external effect.
- Use Git and OpenSpec as the live operational and lifecycle sources. Carry a
  refreshed branch/checkpoint/worktree snapshot in handoffs, and durably record
  only consequential results or exact recovery exceptions. Use completion-time
  cleanup and read-only entry inventories; reserve `git worktree prune` for
  inspected stale administrative records, not ordinary workspace or branch
  closure.
- Add one concise canonical human guide and configuration matrix covering Git,
  GitHub, Codex, Pi, Paseo, OSGK ownership, normal use, and recovery without
  exposing secrets or making the user the routine Git operator.
- Add focused Git fixtures and one genuine ordinary linked-worktree exercise
  for checkpoint preservation, successor correction, isolation, adoption,
  duplicate prevention, branch reporting, integration cleanup, and retained
  recovery state.

## Capabilities

### New Capabilities

None. This change composes ordinary Git and existing governed lifecycle
capabilities rather than creating a branch-management product.

### Modified Capabilities

- `governed-work`: Preserve relied-upon checkpoints, bind and detect one
  governed branch/worktree lineage, report the active branch, and own common
  composition, publication, integration, cleanup, disposition, and recovery
  safeguards.
- `governed-review`: Reconcile the one-working-commit rule so a hash remains
  provisional only before substantive review relies on it; preserve a reviewed
  baseline or result and correct it in one linked successor.
- `change-initiation`: Create or adopt the governed change branch at Initiate
  and hand the same exact lineage to Plan Review.
- `plan-review`: Review and correct a plan on its bound branch while preserving
  reviewed identities and repeating only affected checks.
- `change-update`: Keep corrections on the bound change branch and create a
  coherent successor when the controlling checkpoint is immutable.
- `change-execution`: Enter or resume the already-bound workspace without
  creating another branch or worktree and exclude unrelated active work.
- `change-review`: Review, remediate, and record acceptance on the same branch,
  preserving reviewed identities and affected-check-only rechecks.
- `change-completion`: Verify checkpoint-preserving integration and remove
  only conclusively safe temporary local state while retaining recovery state
  on failure or ambiguity.

## Impact

The primary owners are `.openspec-kit/GOVERNANCE.md` for the canonical footer;
`.openspec-kit/standards/operations-and-handoffs.md` for shared Git detection,
branch binding, checkpoint, integration, cleanup, and recovery rules; and the
thin `osgk-change-*` lifecycle skills for their local entry, continuity, and
handoff duties. Accepted specifications for the eight modified capabilities,
distribution projections, focused tests, and a project/kit guide under
`.openspec-kit/docs/` are directly affected.

The active advisory packet
[`governed-change-git-lineage`](../../../improvements/archive/2026-09-15-governed-change-git-lineage/improvement.md)
is evidence only and is not adopted wholesale or dispositioned by this
roadmap-linked initiation. The two retained merged improvement branches and
GitHub's disabled automatic head-branch deletion setting are current problem
evidence; this change does not delete historical branches or alter repository
settings.

The bounded result is not GitFlow, a branch registry, a lock service, a daemon,
mandatory pull requests or publication, automatic rebasing or conflict
resolution, a stale-branch garbage collector, historical rewriting, a full
Git/harness version matrix, or unrelated CLI implementation.

## Evidence and Acceptance Plan

### Automated Evidence 1: Relied-upon checkpoints keep their exact identities

Use a focused temporary Git fixture to distinguish an unpublished,
dependency-free amendable `HEAD` from reviewed, published, referenced,
accepted, handed-off, and dependent checkpoints. Verify that the first can use
the existing safe-amend path only when every predicate passes, while each
relied-upon identity remains reachable and receives one linked successor. Cover
the concrete boundary between a hash merely narrated before review and the
same identity used as the substantive review baseline or result.

### Automated Evidence 2: One change keeps one detected and adopted lineage

Exercise repository-root resolution, `.git` file handling, stable
`git worktree list --porcelain -z` parsing, detached and branch-backed entry,
existing-workspace adoption, duplicate-worktree refusal, current-tip updates,
and final branch reporting. Distinguish initial creation, first publication,
and resumption. Cover no upstream, an inappropriate default-branch upstream,
remote-only resumption, and an unavailable unpublished checkpoint. Verify that
another agent, phase, correction, or resumed session does not create another
branch or reconstruct an established change from the default branch.

### Automated Evidence 3: Isolation excludes unrelated active work

Create unrelated tracked and untracked dirt in a separate checkout, perform a
governed planning/delivery fixture in the intended linked worktree, and verify
exact staging, validation, and handoff contain only change-owned paths.

### Automated Evidence 4: Cross-change trials preserve both governed lineages

Create two exact candidate tips and combine them only in a disposable detached
composition worktree. Verify that neither governed branch moves, the evidence
records both changes, tips, common base, combination procedure, conflicts or
dirt, and result, and cleanup occurs only for a clean reproducible experiment.
Cover both optional compatibility evidence and a bounded deferred observation
in which the earlier change remains unaccepted until a suitable later real
change demonstrates the named behavior without acquiring a reciprocal plan
dependency. A failed or ambiguous experiment must retain and report
recoverable state.

### Automated Evidence 5: Integration cleans only conclusively safe local state

Exercise a genuine ordinary linked worktree and focused fixtures that preserve
accepted checkpoint **A**, create authorized completion descendant **C**, and
produce no-fast-forward merge **M** whose parents are qualified target **T**
and **C**. Verify the authorized **A..C** effects, **C** containment, clean
worktree removal, and merged local-branch deletion. Cover
dirty, untracked, unmerged, failed, branch-in-use, and ambiguous Git-operation
states and verify they are retained with complete recovery facts and no force
cleanup.

### Automated Evidence 6: Canonical and distributed contracts remain coherent

Run strict OpenSpec validation, archive-applicability comparison for every
delta including the reconciled `governed-review`, Plan Review, and Completion
owners, distribution/integration checks, footer ownership checks, focused
Codex/Pi/Paseo and Linux/Windows cases with materially different behavior, link
checks, and `git diff --check`. Qualify exact installed versions and do not
generalize issue reports or documentation examples beyond their tested
conditions.

### Automated Evidence 7: Publication and closure are deliberate

Use disposable remotes to verify local-only and reliance-triggered behavior,
first publication without an upstream, inappropriate-upstream handling under
exact authority, explicit same-named ref mapping, remote-only resumption,
unavailable-unpublished reporting, expected-predecessor and resulting-tip
checks, successor publication without rewrite, divergence refusal, policy-authorized remote
deletion, retained remote state without authority, disposition reconciliation,
and dry-run-first pruning limited to stale worktree administration records.

### Human Acceptance 1: The owner can operate a change without routine Git administration

After independent Change Review, the owner starts or resumes one representative
governed change by naming the change and making the lifecycle decision, then
confirms that branch selection, worktree placement, handoff, and successful
local cleanup required no routine Git commands from them. The observation must
also show the final Governance footer's exact `Branch` value is understandable
as location rather than authority or trusted-checkpoint proof.

### Human Acceptance 2: The guide makes configuration and recovery decisions clear

After independent Change Review, the owner uses the canonical guide and its
compact matrix to distinguish required, recommended, and optional Git, GitHub,
Codex, Pi, Paseo, and OSGK configuration. The owner confirms they can identify
when publication, a pull request, conflict reconciliation, dirty recovery,
remote deletion, or repository settings require a decision and can inspect a
retained change without becoming responsible for normal branch administration.
