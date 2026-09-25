## Context

See [proposal.md](proposal.md) for the problem, Roadmap Item 7 relationship,
and the exact Item 5C waiver. The verified default branch and remote
`origin/main` were both
`4db9632ef445f1e77ba1bfa8ab3da1a6d2331385` at initiation. The initiating
checkout was clean on the already-merged improvement tip `74fa1bd`; its tracked
tree matched `main`, so the admitted scaffold was attached to
`change/preserve-reviewed-checkpoints-and-trial-isolated-change-work` at the
verified default-branch checkpoint without creating a nested worktree.

Current Operations already permits amendment only for an unpublished,
dependency-free, scope-clean working `HEAD`; a published, dependent, non-HEAD,
or otherwise unsafe commit receives a linked successor. It does not yet treat
review or later reliance itself as an immutable boundary, bind a branch to a
change, or own integration and cleanup. The canonical footer also does not
report the active branch.

Current local evidence includes Git 2.43.0, OpenSpec 1.8.0, Pi 0.84.4, Paseo
0.6.1, numerous linked worktrees, and two retained remote improvement branches
whose tips are already merged. GitHub reports `main`, merge/squash/rebase
methods enabled, and `delete_branch_on_merge=false`. These snapshots establish
the current problem and a usable local pilot; they are not universal version
claims or authority to alter settings or historical state.

External primary sources inspected on 2026-09-09:

- [Git worktree documentation](https://git-scm.com/docs/git-worktree) defines
  linked-worktree behavior, the stable `--porcelain -z` format, branch checkout
  protection, ordinary removal, and dirty-removal refusal. It establishes Git
  mechanics, not OSGK policy.
- [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)
  treats a short descriptive branch as the space for one unrelated change,
  accepts successor commits after review feedback, and deletes the branch
  after merge without deleting integrated history. It is a collaboration
  model, not an OSGK authority source.
- [GitHub pull-request merge documentation](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/merging-a-pull-request)
  distinguishes merge-commit integration from squash and rebase and notes
  that ordinary PR merge uses no-fast-forward semantics except squash/rebase.
  Repository protection and merge settings can still prohibit the route.
- [GitHub automatic branch deletion](https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches)
  is an administrator-controlled repository option and can be blocked by
  protection/rules. It supports an optional policy route, not automatic OSGK
  configuration.
- [Official OpenAI Codex worktree documentation](https://learn.chatgpt.com/docs/environments/git-worktrees)
  says managed worktrees normally start detached, Handoff performs the Git
  steps between Worktree and Local, one branch cannot be checked out in two
  worktrees, `.worktreeinclude` copies selected ignored local files, permanent
  worktrees are not auto-deleted, and managed cleanup snapshots work. These
  are current product statements, not guarantees for old clients or arbitrary
  command-line worktrees.
- [Paseo worktree documentation](https://paseo.sh/docs/worktrees) describes
  branch-off and existing-branch modes, recommends an explicit fetched
  `origin/main` base, runs committed `paseo.json` setup/teardown in the
  workspace, and archives/removes a workspace after its last use. The local
  installed 0.6.1 must be qualified against any behavior used in delivery;
  current documentation does not retroactively prove it.
- Pi issue [#2489](https://github.com/earendil-works/pi/issues/2489) reports
  that extension-driven `process.chdir()` left the LLM bash tool on a stale
  working directory and was closed as not planned. Pi issue
  [#2992](https://github.com/earendil-works/pi/issues/2992) reports that Pi
  0.65.0 froze session cwd for footer, branch display, bash, and autocomplete.
  These reports establish credible failure modes in named versions, not
  universal behavior in installed Pi 0.84.4; direct version-qualified proof is
  required before relying on mid-session movement.

The active
[`governed-change-git-lineage`](../../../improvements/archive/2026-09-15-governed-change-git-lineage/improvement.md)
packet supplied the initial Execute-onward recommendation, cleanup risks, and
updater precedent. This plan keeps that evidence but rejects the recommended
start boundary because it would leave the first plan/review checkpoint outside
the promised lineage. The packet remains active advisory evidence and is not
dispositioned.

## Goals / Non-Goals

**Goals:**

- Make every meaningful review or later-reliance checkpoint inspectable by its
  exact commit identity and keep later corrections in coherent successors.
- Give one governed change one deterministic branch and one understandable
  lineage from Initiate through verified integration.
- Let Codex, Pi, and Paseo detect, adopt, resume, hand off, and complete that
  lineage without routine human Git administration.
- Let exact checkpoints from two governed changes be composed for temporary
  compatibility or acceptance-evidence trials without conflating their
  branches, lifecycle states, or integration results.
- Keep unrelated active work outside the change workspace and preserve dirty or
  ambiguous recovery state.
- Keep branch reporting canonical, minimal, and visibly separate from
  authority and checkpoint trust.

**Non-Goals:**

- A general branch/worktree manager, GitFlow, registry, lock or coordination
  service, mandatory remote, PR automation, automatic conflict resolution or
  rebase, repository-wide garbage collection, historical cleanup/rewrite, or
  unrelated CLI work.
- A mandatory worktree-path footer field. Branch plus checkpoint identifies
  the ordinary location; detailed recovery handoffs can report a path.
- Claims of universal harness/version parity. Delivery qualifies the versions
  and materially distinct environments it actually exercises.

## Decisions

### 1. Reliance, not merely publication, ends amendment eligibility

Keep the existing safe-amend predicates as the narrow positive rule. A working
commit remains amendable only when it is the expected unpublished,
dependency-free `HEAD`, its base/tree/publication evidence are reliable, every
changed path is run-owned, and all existing safety checks pass.

Add an objective negative rule: merely narrating a provisional hash before
substantive review does not end amendment eligibility, but the exact identity
becomes immutable when it is used as a substantive review baseline or result,
or by evidence, acceptance, handoff, downstream work, external
publication, or another explicit reliance decision. “Reviewed” includes a
review baseline or result even when no remote ref exists. Corrections are
consolidated in one linked successor per workflow run on the same change
branch. The correction packet names affected assumptions and evidence; only
invalidated checks repeat.

Alternative: use publication/dependency alone. Rejected because a local review
or handoff can rely on a commit before publication. Alternative: make every
commit immutable. Rejected because it discards the existing safe same-run
amendment and creates noisy correction commits without added reliability.

### 2. Bind the branch at Change Initiate

The canonical branch becomes bound when Change Initiate, after bootstrap and
ordinary admission, verifies the current default checkpoint and either creates
`change/<change-name>` or explicitly adopts one exact compatible branch and
worktree. Binding records the change name, branch, trusted base, current tip,
and lifecycle state (local, published, integrated, retained for recovery, or
cleanup-eligible) in existing plan/review/evidence/handoff records as those
facts become relevant. Git remains the live location source; there is no
registry.

Three credible boundaries were compared:

1. **Initiate binding (selected).** It includes the first plan and review
   checkpoint, matches GitHub's branch-before-change model and Paseo's
   branch-backed creation, and lets a detached Codex worktree attach the branch
   once authorized. Active-plan discovery must inspect active changes and Git
   worktrees/branches rather than default-branch files alone. Cross-machine
   resumption requires separately authorized publication because no local-only
   topology can make commits exist on another machine.
2. **Execute binding.** It keeps active plans on the default branch and needs
   the least change to existing planning. It is rejected because the first
   reviewed checkpoint is outside the governed lineage, planning continues to
   interleave on the default branch, and the required branch-before-change and
   exact review-boundary outcome remains incomplete.
3. **Early harness workspace, later canonical binding.** It accommodates
   detached Codex worktrees but makes tool workspace identity and governed
   lineage diverge until a later gate. It is rejected because adoption and
   resumption become ambiguous, duplicate-worktree risk increases, and it adds
   machinery without preserving more evidence.

Initiate binding therefore adds one thin detection/adoption duty to Initiate
and corresponding continuity checks to later lifecycle owners. It does not
make the branch authoritative for lifecycle state or grant mutation.

### 3. Detect before create and adopt explicitly

The common procedure runs from the actual current working directory:

1. Resolve `git rev-parse --show-toplevel`, `--git-common-dir`, `--git-dir`,
   current `HEAD`, symbolic branch or detached state, and porcelain status.
2. Parse `git worktree list --porcelain -z` as NUL-delimited stable records.
3. Compare repository/common-dir identity, expected change branch, trusted
   base, current tip, path, attachment, cleanliness, lock/prunable state, and
   active Git operations.
4. Reuse exactly one matching workspace. Explicitly adopt a compatible current
   branch or detached worktree only within current lifecycle authority. Stop
   on duplicates, a branch checked out elsewhere, mismatched bases/tips,
   dirty/ambiguous ownership, missing worktrees, or unresolved operations.
5. Create a worktree only when no compatible current or existing workspace
   exists and current lifecycle authority owns that effect. Re-read the same
   facts before consequential commands and final handoff.

No rule assumes `.git` is a directory or uses a guessed parent checkout.

### 4. Compose each harness without transferring governance

Keep universal Git identity, lineage, authority, and safety in Operations.
Keep isolated-review role, model, packet, and tool restrictions in the
isolated-agent profile and review standards. Put only version-sensitive
workspace/session adapters and their concurrent or nested use in one harness
workspace standard. Paseo may host Codex or Pi; these are not mutually
exclusive alternatives.

- **Codex:** Treat a managed worktree as detached until Git proves otherwise.
  Attach the governed branch in that worktree only when authorized and not
  checked out elsewhere. Use Handoff when the branch must move to Local.
  `.worktreeinclude` is optional for selected ignored setup files; tracked
  credentials or broad secret copying are prohibited. Codex-managed snapshot
  cleanup does not replace OSGK integration/cleanup proof.
- **Paseo:** Prefer branch-off from the freshly fetched explicit
  `origin/<default>` only when initially creating the governed branch. For an
  established change, search existing workspaces first and use checkout-branch
  at the qualified published change checkpoint. If that checkpoint is
  unavailable because it was never published, stop and report that limitation;
  never recreate the change from the default branch. Add committed `paseo.json`
  setup/teardown only when this project actually needs dependencies or ignored
  local files, and never copy credentials into tracked content. Paseo archive
  cleanup is used only after OSGK's retention predicates pass.
- **Pi:** Start a fresh session in the target worktree or resume a session
  already rooted there. Do not depend on `process.chdir()` or an extension
  mid-session move unless the installed version is directly shown to update
  agent commands, Git identity, autocomplete, and displayed branch together.
- **All:** Harness state reports placement but does not grant lifecycle
  authority, replace Git facts, or make an arbitrary tool branch canonical.

### 5. Keep one canonical footer field

`.openspec-kit/GOVERNANCE.md` owns the exact ordinary footer schema. Insert:

`Branch: <exact current branch name | none (detached HEAD at <commit>) | not applicable outside Git>`

after Change / roadmap and before Checkpoint / commit. Every ordinary consumer
invokes the canonical schema without copying a footer definition. The value is
re-read at return, reports location only, and does not establish authority,
branch binding, or checkpoint trust. The external-handoff-only exception stays
unchanged. Recovery handoffs may additionally report the worktree path.

### 6. Integrate with a no-fast-forward boundary and retain uncertainty

Name four distinct identities. **A** is the reviewed-and-accepted delivery
checkpoint and remains unchanged. **C** is its descendant containing only the
authorized Completion effects. **T** is the qualified integration target.
**M** is the merge commit whose exact first parent is **T** and second parent
is **C**. The **A..C** range is recorded and verified rather than treating the
accepted and completion checkpoints as interchangeable.

Before any Completion mutation, qualify every available integration-policy,
target, overlap, authority, dependency, and evidence guard. Recheck relevant
current facts immediately before integration. A known inability to integrate
stops before specification synchronization or archive mutation. Record actual
integration and cleanup results in durable completion evidence without
amending **A** or deleting their only durable evidence.

For governed change integration, **M**
preserves the branch commits and creates the understandable boundary. Local
integration may use ordinary `git merge --no-ff`; a GitHub PR may use the
merge-commit method. Squash/rebase replace commit identities and cannot satisfy
this contract. The requirement does not change repository settings or apply to
unrelated branches.

Before integration, compare default-branch advancement with changed paths,
accepted specs, roadmap state, dependencies, assumptions, behavior, and
evidence. A clean textual merge is not enough. Disjoint advancement whose
semantics and evidence are demonstrably unaffected may proceed with focused
integrated validation. Conflict, overlap, or semantic uncertainty retains the
workspace and routes only affected correction/review/proof through existing
lifecycle owners; no automatic merge-from-main or rebase is introduced.

### 7. Clean only after exact success; otherwise retain

Local cleanup requires all of: completion tip **C** and preserved accepted
checkpoint **A** present in the intended merge; authorized **A..C** effects;
exact target, tree, and parents; clean worktree; no untracked recovery
artifacts; no other active workspace need; no unresolved Git operation; and
ordinary non-force removal/deletion eligibility. Then remove the linked
worktree through Git and delete the merged local branch. Deleting the branch
does not delete commits reachable from the integration result.

Remote branch deletion is separate. Explicit authority or an already-qualified
automatic-deletion policy may permit it; otherwise retain and report it. Any
failure/ambiguity retains the local containers and reports branch, tip,
cleanliness, publication, failed action, path when useful, and recovery owner.
The two existing retained merged improvement branches are evidence only and
remain untouched.

### 8. Use focused fixtures plus one genuine linked worktree

The least elaborate faithful proof is a small temporary Git fixture suite plus
one ordinary linked-worktree use in this repository or a disposable clone.
Fixtures cover deterministic graph/state cases; the genuine use catches real
`.git`-file, path, command-cwd, branch attachment, and cleanup behavior. This
does not require a controlled scored experiment or durable proof service, so no
Proof Method Gate is triggered.

Windows cases cover materially distinct path separators, file locks, and
removal timing. Linux covers the primary real use. Codex, Pi, and Paseo cases
cover their distinct entry/resumption semantics; no Cartesian version matrix
is planned. External documentation establishes candidate behavior, while
installed-version checks and the genuine exercise establish local
applicability.

### 9. Compose changes without combining their governed identities

When two changes must be exercised together before either ordinary integration
boundary, keep each change on its own bound branch and pin both candidate tips.
Create a disposable detached composition worktree from a recorded trusted base
and combine only those exact commits there. The composition may use an
uncommitted merge, temporary merge commit, or cherry-pick sequence selected for
the test, but it must not move, merge, rebase, rewrite, publish, or replace
either canonical branch. A test-only branch is permitted only when the verified
tool requires one; it remains an explicitly non-governed disposable artifact
and must not be mistaken for either change branch.

Record both change names, branch tips, trusted/common base, composition method
and order, conflicts, dirt, test commands and result, limitations, publication
state, and recovery owner. Optional compatibility evidence does not establish
independent correctness, acceptance, completion, or integration for either
change. Clean reproducible composition state may be removed after confirming
that neither governed ref moved and no recovery artifact remains; failed,
dirty, unresolved, or ambiguous state is retained and reported.

For the uncommon OSGK case where a later real change must demonstrate an
acceptance criterion of Change A, Change A records one bounded deferred
observation: the behavior to observe, why a later change is necessary, and the
selection conditions for a suitable consumer. Change A may reach review with
that obligation outstanding, but remains unaccepted and cannot complete. A
later Change B is selected during its ordinary qualification, acknowledges the
observation in its evidence scope, and otherwise keeps an independent plan and
lifecycle unless B genuinely depends on A. The composed result is returned to
Change A's Review for the bounded acceptance decision and does not accept
Change B. If A receives a successor correction, repeat only the invalidated
composition and acceptance checks against the new exact tip. Do not add a
dependency registry, scheduler, reciprocal plan dependency, or automatic
future-change discovery.

If the second body of work has no independently valuable governed outcome and
exists only as a fixture, example, probe, or test application for Change A, it
belongs in Change A's delivery and evidence scope. If the outcomes cannot be
reviewed, accepted, integrated, or reverted meaningfully on their own, plan one
combined change rather than manufacturing an interdependent pair.

### 10. Publish on reliance and close every branch deliberately

Remote publication remains optional until the repository adopts a policy.
Support local-only, publish-on-reliance, and pull-request collaboration modes;
recommend publish-on-reliance for OSGK. Under that policy, speculative working
commits remain local. Publish the exact governed branch before any
cross-machine review or handoff, pull request, remote-cited evidence,
downstream reliance, or remote integration, and publish a later successor when
that successor becomes the relied-upon tip. A local-only same-machine review
does not require publication.

Each push names the explicit local and remote refs, verifies the expected
remote predecessor and resulting tip, and records publication state. Remote
divergence, a mismatched ref, or unavailable authority stops the push. Never
force push or replace an earlier relied-upon remote checkpoint. An accepted
repository publication policy supplies standing authority for its exact
routine effects; absent that policy, each push remains separately authorized.

Use one deterministic declaration location: a `Repository publication policy`
heading in the project-owned portion of root `AGENTS.md`, outside the managed
OSGK block. Whenever Change Initiate finds that declaration absent—including
on the first governed change after installation—ask for the owner's preferred
policy for the current change and ask separately whether to write the
preference there as standing repository policy. If persistence is declined,
retain the choice only for the current change and ask again on a later Change
Initiate while the declaration remains absent. This absence-driven rule needs
no installation flag or hidden record. Installation itself does not silently
select or write a policy. A policy selection does not establish credentials or
authorize effects beyond its expressly accepted scope.

Initial creation, first publication, and resumption are distinct cases within
this procedure. Initial creation uses the qualified base and does not imply
publication. First publication resolves the authorized repository and
same-named destination independently of an absent or inappropriate upstream,
configures only that qualified association when needed, and uses the existing
exact-ref non-force verification. Resumption reuses a matching workspace or
materializes the established branch at its qualified published checkpoint. An
unavailable unpublished checkpoint is reported as such and is never replaced
by a new branch from the default branch.

At entry and resumption, rediscover bound branches, worktrees, remote refs, and
current OpenSpec state rather than relying on copied disposition labels.
Successful completion performs the existing exact integration
and local cleanup checks, then deletes the remote branch only under explicit
authority or the accepted repository policy, including qualified GitHub
automatic head-branch deletion. Verify deletion. `git worktree prune` is only
for inspected stale administrative records after a worktree directory is
already missing; use dry-run first, and never treat pruning as ordinary
worktree removal or branch closure. The inspection is not a registry, daemon,
garbage collector, or authority to delete historical state.

## Documentation Plan

### Canonical owner guide

- **Audience and need:** Owners and maintainers need a short explanation of a
  branch as one temporary named line of change work, a worktree as the separate
  folder an agent uses, why routine operation is automatic, when the branch is
  bound/reused/merged/deleted, why merged history remains after deletion, what
  the footer means, and when a human decision is genuinely required.
- **Owner and location:** Add one canonical guide under
  `.openspec-kit/docs/` and link it from `.openspec-kit/README.md` and the
  project documentation index where the current navigation design requires.
- **Treatment:** The guide owns the human journey and recovery inspection. It
  includes a compact matrix for required, recommended, and optional Git,
  GitHub, Codex, Pi, Paseo, and OSGK configuration. It warns against tracked
  secrets and copied credentials. It also explains optional cross-change
  compatibility trials, bounded deferred-acceptance observations, why the
  composition workspace is not another governed branch, and when a test-only
  fixture belongs inside one change instead. It also explains publication
  modes, push boundaries, branch dispositions, remote closure, and the
  difference between worktree removal and stale-record pruning.
- **Proof:** Link/navigation checks plus an owner acceptance walk-through that
  starts with a change name and distinguishes routine mechanics from decisions.

### Canonical operational and footer rules

- **Audience and need:** Governed agents need exact checkpoint, branch/worktree,
  integration, cleanup, recovery, and footer contracts before consequential
  commands or handoff.
- **Owner and location:** `.openspec-kit/standards/operations-and-handoffs.md`
  owns shared Git operations; `.openspec-kit/GOVERNANCE.md` owns the footer.
- **Treatment:** Materially revise those canonical owners. Lifecycle skills
  retain only their local timing, inputs, consequences, and links. Do not copy
  the footer schema or common detection procedure into consumers.
- **Proof:** Structural ownership tests, distribution projection checks,
  scenario fixtures, and review of every thin consumer.

### Harness configuration

- **Audience and need:** Users and agents need version-qualified setup and
  limitations for Codex, Pi, and Paseo.
- **Owner and location:** The same canonical guide owns the cross-harness
  matrix; project-specific `paseo.json` or `.worktreeinclude` is added only if
  delivery proves this repository needs it.
- **Treatment:** Link primary upstream docs; distinguish required OSGK behavior,
  recommended repository settings, and optional collaboration features. Do not
  duplicate full upstream manuals.
- **Proof:** Current-source link inspection, installed-version observations,
  and only the materially distinct focused harness cases.

### Harness workspace adapters

- **Audience and need:** Agents need a short version-qualified operating path
  for selecting or creating the governed workspace, continuing in the same
  session when supported, and returning one exact fresh-session handoff when it
  is not. They also need to understand that Paseo may host Codex or Pi and that
  agents on separate machines require publication before shared reliance.
- **Owner and location:** Add one agent-facing harness workspace standard.
  Operations retains universal Git safeguards; isolated-agent profiles retain
  reviewer semantics and tool restrictions; the owner guide summarizes the
  user journey and configuration choices.
- **Treatment:** Define the Change Initiate journey, capability detection,
  adoption, Codex Handoff, Pi fresh-session fallback, Paseo branch-off versus
  checkout-branch behavior, optional setup files, and the boundary that no
  harness grants governance authority. Do not add a runtime broker or promise
  unsupported transparent session movement.
- **Proof:** Links, structural ownership assertions, and focused text checks for
  nested/concurrent harness use and the fallback handoff.

## Risks / Trade-offs

- **Item 5C is not accepted** → Record `waived`, keep its two Human Acceptance
  decisions pending, and treat affected first-plan-control assumptions as
  provisional rather than delegated proof.
- **Early branch binding reduces default-branch-only plan visibility** → Active
  work discovery inspects OpenSpec changes and Git worktree/branch state; a
  branch is not a semantic lock. Publication remains optional, so a local-only
  plan is not cross-machine visible until separately published.
- **More immutable checkpoints create more commits** → Consolidate one
  correction batch per workflow run and repeat only invalidated checks; do not
  create phase/agent/chat branches or commit-per-finding noise.
- **Harness versions differ from current docs** → Qualify installed versions
  before use and preserve limitations. Pi defaults to correct initial cwd;
  Paseo 0.6.1 is not assumed to implement current 0.7 documentation.
- **Cleanup can destroy recovery evidence** → Fail closed on dirt, untracked
  files, active workspace use, failed operations, or ambiguity; never use
  force deletion routinely.
- **No-fast-forward may conflict with repository policy** → Stop for a
  project-level decision or separately planned compatible topology; never
  silently squash/rebase or change settings.
- **Default branch can advance after acceptance** → Inspect semantic and
  evidence drift, not only textual conflicts, and route only affected work
  through existing lifecycle owners.
- **A composed trial can be mistaken for integration or acceptance** → Keep
  both canonical refs fixed, label the composition disposable and
  non-authoritative, record exact inputs, and leave each lifecycle gate
  independent while the earlier change owns any deferred observation.
- **Automatic publication or cleanup can create unintended external effects**
  → Require an accepted repository policy or exact authority, explicit refs,
  before/after verification, and fail-closed divergence handling; never force
  push or use pruning as branch deletion.
- **Branch metadata can become stale** → Treat Git as the live location source,
  refresh current tip/state in existing handoffs and records, and add no
  independent registry.

## Migration Plan

1. Update accepted specifications and canonical shared owners first, then thin
   lifecycle consumers and generated distribution projections.
2. Add the guide/navigation and only repository configuration proved necessary
   by the genuine worktree use.
3. Add focused fixtures and run the ordinary linked-worktree exercise without
   touching retained historical branches or GitHub settings.
4. Validate strict OpenSpec/archive applicability, distribution fidelity,
   focused and broader affected checks, links, and cross-platform differences.
5. Roll back by reverting the delivered change before acceptance, or by a
   separately governed successor after reliance. Never rewrite relied-upon
   checkpoints. Retain any dirty or ambiguous branch/worktree as recovery
   evidence and report its exact owner and next action.
