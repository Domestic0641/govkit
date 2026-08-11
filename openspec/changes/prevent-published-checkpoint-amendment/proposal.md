## Why

A governed workflow amended an initiation checkpoint seconds after VS Code
Sync had published it. The next Sync merged the obsolete published history back
into the completed result, demonstrating that the current instruction to check
for publication does not define sufficiently fresh evidence or race recovery.

## What Changes

- Preserve the one-durable-commit rule while a working commit is not currently
  reachable from the one declared, freshly observed publishing remote and is
  otherwise safe to amend.
- Require one conservative publishing-remote classification and refresh
  immediately before every amendment, and record the ref-containment
  observation used for the decision.
- Treat positive, unavailable, ambiguous, or stale publication evidence as
  unsafe to amend and use the existing stop-and-consolidated-successor route.
- Add an immediate cheap post-amendment observation for the narrow race where
  another process in the same repository publishes the predecessor between the
  pre-check and amendment; when detected, stop with the exact divergence and
  recovery boundary without moving refs, merging, or rewriting history.
- Keep fast-forward-only pull behavior only as a concise defense-in-depth note
  in the canonical Operations mechanics; do not place internal amendment
  safety in onboarding or the Kit README.
- Add representative temporary-remote proof for common unambiguous topology,
  differing fetch/push endpoints, restricted refspecs, multiple remotes,
  ancestor containment, unavailable state, prior publication followed by ref
  movement, and publication during amendment.
- Make every owner-approved new or enhanced improvement packet a thin consumer
  of the shared checkpoint framework, creating one local `improvement:` commit
  after fidelity verification while retaining its distinct new-commit rule and
  every remote and lifecycle gate.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: Define conservative current-ref publication evidence and
  fail-closed race handling while preserving one-commit convergence and the
  existing consolidated-successor exception.

## Impact

This standalone change affects the shared checkpoint procedure in
`.openspec-kit/standards/operations-and-handoffs.md`, direct lifecycle skill
references only if clarification is necessary, and the Improvement Capture
skill and human guide. It does not add internal amendment mechanics to
installation/onboarding guidance or the Kit README. It affects the accepted
`governed-review` contract, and focused tests. It introduces no
checkpoint helper, hook, controller, hidden state, automatic Git configuration,
history rewrite, push, publication, branch-protection change, or roadmap
effect. The separately active `add-proportional-improvement-review` plan owns
proposal-quality review; this plan owns the distinct post-approval local
checkpoint and does not duplicate that review behavior.

## Protected Meaning and Authorized Sequence

The owner confirmed that one governed workflow run should still converge into
one durable commit when its working commit is not currently reachable from the
one declared, freshly observed publishing remote. A default-branch commit is
not immutable merely because it exists. Current publication, ambiguous or
unavailable evidence, or another amendment-safety failure instead finalizes
the predecessor and selects the existing one-consolidated-successor exception.
A cheap post-amendment observation must detect a same-repository publication
race and stop without automatic ref recovery. Current refs cannot prove that a
commit was never published historically, and the plan must say so explicitly.

The owner additionally confirmed that a locally created or enhanced
improvement packet is not durably captured until its settled, approved, and
fidelity-verified packet paths are committed. Before approval, the capture
confirmation must disclose the local commit effect and proposed
`improvement: <short description>` message. Each approved capture operation
creates one new local checkpoint; later enhancement never rewrites the earlier
packet checkpoint. A mismatch, unavailable Git repository or identity, failed
commit, or inseparable overlap stops with exact uncommitted state. This local
commit grants no branch, push, draft-PR, merge, roadmap, change,
implementation, or other external authority. When the separate proportional-
review change is active, its reviewed result remains the settled content that
this checkpoint preserves; this rule does not depend on that change being
delivered first.

There is no active roadmap. This is a legitimate standalone reliability
correction following the observed Sync incident. It has no strategic sequence,
dependency, or roadmap lifecycle effect. The owner authorized Change Initiate
and its automatic Plan Review only. Implementation, Git configuration changes,
remote mutation, push, publication, acceptance, completion, and archive remain
unauthorized.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Unpublished proof is fresh and remote-aware

- **Check:** Exercise the checkpoint decision against disposable repositories
  and bare remotes, covering local-only state, one common publishing remote,
  ancestor containment, differing fetch/push endpoints, restricted refspecs,
  multiple remotes, unavailable state, and a formerly published commit whose
  ref moved or was deleted.
- **Expected result:** Only the local-only and unambiguous current-ref-safe
  cases may amend. Positive or unreliable current evidence preserves the
  predecessor and returns the consolidated-successor route. The formerly
  published case records that current refs cannot establish historical
  non-publication and makes no stronger claim.

#### Automated Evidence 2: Publication races stop without automatic recovery

- **Check:** In a disposable repository, publish the predecessor from the same
  repository after the pre-amendment observation but before the post-amendment
  observation.
- **Expected result:** The post-check detects the local remote-tracking ref
  change and stops with the predecessor, provisional amended commit, intended
  tree, and qualified recovery route. It creates no successor, merge, ref move,
  push, or rewrite automatically.

#### Automated Evidence 3: One-commit convergence remains the normal path

- **Check:** Run structural and representative tests over Operations and every
  direct lifecycle consumer, including automatic Plan and Change Review.
- **Expected result:** A current-ref-safe working commit still absorbs same-run
  review and corrections by amendment; successor creation remains an exception
  rather than one commit per correction.

#### Automated Evidence 4: Source and guidance remain coherent

- **Check:** Run focused tests, the supported source suite, strict OpenSpec
  validation, documentation link and structure checks, and `git diff --check`.
- **Expected result:** All checks pass with one checkpoint owner, no conflicting
  default-branch immutability rule, and no claim that the Kit automatically
  changes Git configuration or prevents all concurrent races.

#### Automated Evidence 5: Approved improvement captures receive exact local checkpoints

- **Check:** Exercise representative new-packet and enhancement captures,
  including separable unrelated dirt, an unresolved fidelity mismatch, and a
  later authorized enhancement, then inspect staged paths, commit messages,
  history, and remote state.
- **Expected result:** Each verified approved capture creates one new local
  `improvement:` commit containing only its packet paths; unrelated paths stay
  unstaged, a mismatch stops uncommitted, a later enhancement creates a new
  commit rather than amending its predecessor, and no branch, push, draft PR,
  merge, promotion, or lifecycle effect occurs.

### Human Acceptance

#### Human Acceptance 1: Unsafe amendment failure is understandable and actionable

- **Observation or decision:** After independent Change Review, inspect the
  representative published and publication-race results and the user-facing
  guidance.
- **Expected result:** The owner confirms that the output clearly explains why
  amendment was refused or stopped after a detected race, preserves the
  one-commit goal where safe, and identifies the qualified recovery and
  fast-forward-only Sync guidance without implying a push or configuration
  change. The owner also confirms that local improvement checkpoints are
  visible and clearly separated from every remote or lifecycle effect.
- **Timing:** After independent review and any authorized remediation.
