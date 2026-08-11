## Why

A governed workflow amended an initiation checkpoint seconds after VS Code
Sync had published it. The next Sync merged the obsolete published history back
into the completed result, demonstrating that the current instruction to check
for publication does not define sufficiently fresh evidence or race recovery.

## What Changes

- Preserve the one-durable-commit rule while a working commit is demonstrably
  unpublished and otherwise safe to amend.
- Require a fresh remote-aware publication check immediately before every
  amendment and record the refs and observation used for the decision.
- Treat positive, unavailable, ambiguous, or stale publication evidence as
  unsafe to amend and use the existing stop-and-consolidated-successor route.
- Add an immediate post-amendment check for the narrow race where another
  process publishes the predecessor between the pre-check and amendment; when
  detected, preserve the published commit and reconstruct the intended final
  tree as its one linked successor without a merge or remote rewrite.
- Recommend fast-forward-only pull behavior as a user-side final guard so an
  editor Sync stops on divergence instead of creating an automatic merge. The
  Kit will not mutate Git configuration automatically.
- Add representative temporary-remote proof for unpublished amendment,
  already-published refusal, unavailable-state refusal, and the publish-during-
  amendment recovery route.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: Define remote-aware unpublished proof and race recovery
  while preserving one-commit convergence and the existing consolidated-
  successor exception.

## Impact

This standalone change affects the shared checkpoint procedure in
`.openspec-kit/standards/operations-and-handoffs.md`, direct lifecycle skill
references only if clarification is necessary, user-facing Git safety guidance,
the accepted `governed-review` contract, and focused tests. It introduces no
checkpoint helper, hook, controller, hidden state, automatic Git configuration,
history rewrite, push, publication, branch-protection change, or roadmap
effect. The separately active `add-proportional-improvement-review` plan is
unrelated and remains untouched.

## Protected Meaning and Authorized Sequence

The owner confirmed that one governed workflow run should still converge into
one durable commit whenever its working commit is provably unpublished. A
default-branch commit is not immutable merely because it exists. Publication
or unreliable publication evidence instead finalizes the predecessor and
selects the existing one-consolidated-successor exception. A post-amendment
race check must detect publication of the predecessor during the check/amend
window and restore a fast-forwardable successor topology without merging or
rewriting shared history.

There is no active roadmap. This is a legitimate standalone reliability
correction following the observed Sync incident. It has no strategic sequence,
dependency, or roadmap lifecycle effect. The owner authorized Change Initiate
and its automatic Plan Review only. Implementation, Git configuration changes,
remote mutation, push, publication, acceptance, completion, and archive remain
unauthorized.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Unpublished proof is fresh and remote-aware

- **Check:** Exercise the checkpoint decision against a disposable repository
  and bare remote, covering a local-only working commit, a remotely reachable
  working commit, and unavailable or ambiguous remote evidence.
- **Expected result:** Only the demonstrably unpublished case may amend. Every
  positive or unreliable case preserves the predecessor and returns the
  consolidated-successor route with recorded evidence.

#### Automated Evidence 2: Publication races recover without a merge

- **Check:** In a disposable repository, publish the predecessor after the
  pre-amendment observation but before the post-amendment observation, then
  exercise the specified recovery.
- **Expected result:** The final local branch is a fast-forward descendant of
  the published predecessor, contains the intended final tree in one linked
  successor, creates no merge commit, and rewrites no remote ref.

#### Automated Evidence 3: One-commit convergence remains the normal path

- **Check:** Run structural and representative tests over Operations and every
  direct lifecycle consumer, including automatic Plan and Change Review.
- **Expected result:** A provably unpublished safe working commit still absorbs
  same-run review and corrections by amendment; successor creation remains an
  exception rather than one commit per correction.

#### Automated Evidence 4: Source and guidance remain coherent

- **Check:** Run focused tests, the supported source suite, strict OpenSpec
  validation, documentation link and structure checks, and `git diff --check`.
- **Expected result:** All checks pass with one checkpoint owner, no conflicting
  default-branch immutability rule, and no claim that the Kit automatically
  changes Git configuration or prevents all concurrent races.

### Human Acceptance

#### Human Acceptance 1: Unsafe amendment failure is understandable and actionable

- **Observation or decision:** After independent Change Review, inspect the
  representative published and publication-race results and the user-facing
  guidance.
- **Expected result:** The owner confirms that the output clearly explains why
  amendment was refused or recovered, preserves the one-commit goal where
  safe, and identifies the consolidated successor and fast-forward-only Sync
  guidance without implying a push or configuration change.
- **Timing:** After independent review and any authorized remediation.
